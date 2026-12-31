import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshoptSimplifier } from './meshopt_simplifier.js';

// ---------------------------------------------------------------------------
// Draw-call batching for Blood Sands.
//  * batchStaticScene: merges static Mesh siblings that share a parent and an
//    identical material into one mesh (world-space within that parent). Moving
//    nodes (gates, sky, flame flicker groups, actors, fx) are excluded.
//  * batchRigidParts: merges rigid Mesh siblings attached to character bones by
//    material, baking each part's colour into vertex colours when the materials
//    only differ by colour, so armour plates collapse to a few draws.
//  * mergeSkinnedParts: merges the sub-meshes of one skinned character (same
//    skeleton) into a single skinned mesh with vertex-baked albedo.
// ---------------------------------------------------------------------------


// Convert an attribute to Float32 (dequantizing normalized integers) so parts can merge.
function toFloatAttr(attr, forceItemSize) {
  const itemSize = forceItemSize || attr.itemSize;
  const n = attr.count;
  const out = new Float32Array(n * itemSize);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < itemSize; k++) {
      let v = 0;
      if (k < attr.itemSize) {
        v = k === 0 ? attr.getX(i) : k === 1 ? attr.getY(i) : k === 2 ? attr.getZ(i) : attr.getW(i);
      }
      out[i * itemSize + k] = v;
    }
  }
  return new T.BufferAttribute(out, itemSize);
}

const stats = { staticMerged: 0, staticRemoved: 0, rigidMerged: 0, rigidRemoved: 0, skinnedMerged: 0, skinnedRemoved: 0, skipped: {} };
function skip(reason) {
  stats.skipped[reason] = (stats.skipped[reason] || 0) + 1;
}

function isPlainMesh(o) {
  return o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && !o.isBatchedMesh;
}

function compatibleKey(g) {
  const names = Object.keys(g.attributes).sort();
  return names.map((n) => n + ':' + g.attributes[n].itemSize + ':' + g.attributes[n].normalized).join(',') + (g.index ? '|i' : '|n');
}

function materialKey(m) {
  return m.uuid;
}

// Merge a list of meshes (children of the same parent) into one mesh.
function mergeMeshList(list, parent, opts = {}) {
  if (list.length < 2) return null;
  const geos = [];
  const material = opts.material || list[0].material;
  let castShadow = false,
    receiveShadow = false;
  for (const m of list) {
    m.updateMatrix();
    let g = m.geometry.clone();
    if (!g.index) g = g.toNonIndexed();
    // Drop attributes that are not needed and would break merges? Keep all; compatibility checked by caller.
    g.applyMatrix4(m.matrix);
    if (opts.bakeColor) {
      const n = g.attributes.position.count;
      const src = g.attributes.color;
      const arr = new Float32Array(n * 3);
      const c = m.material.color || new T.Color(1, 1, 1);
      for (let i = 0; i < n; i++) {
        const vr = src ? src.getX(i) : 1,
          vg = src ? src.getY(i) : 1,
          vb = src ? src.getZ(i) : 1;
        arr[i * 3] = vr * c.r;
        arr[i * 3 + 1] = vg * c.g;
        arr[i * 3 + 2] = vb * c.b;
      }
      g.setAttribute('color', new T.BufferAttribute(arr, 3));
    }
    if (opts.stripVertexColor && g.attributes.color) g.deleteAttribute('color');
    geos.push(g);
    castShadow = castShadow || m.castShadow;
    receiveShadow = receiveShadow || m.receiveShadow;
  }
  // Normalise attribute sets: three's merge requires identical attribute names.
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) {
    skip('mergeFailed');
    return null;
  }
  const mesh = new T.Mesh(merged, material);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  mesh.renderOrder = list[0].renderOrder;
  mesh.name = 'batched';
  mesh.userData.batched = true;
  parent.add(mesh);
  for (const m of list) {
    parent.remove(m);
  }
  return mesh;
}

function groupBy(list, keyFn) {
  const map = new Map();
  for (const m of list) {
    const k = keyFn(m);
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(m);
  }
  return map;
}

function ancestorExcluded(o, excluded) {
  let c = o;
  while (c) {
    if (excluded.has(c)) return true;
    c = c.parent;
  }
  return false;
}

/**
 * Merge static meshes among the children of each node.
 * excluded: Set of Object3D whose whole subtree must not be touched.
 * dynamicNodes: Set of Object3D that move themselves (their children may still be merged among themselves).
 */
export function batchStaticScene(scene, excluded, opts = {}) {
  scene.updateMatrixWorld(true);
  const parents = [];
  scene.traverse((o) => {
    if (o.isMesh || o.isSprite || o.isPoints) return;
    parents.push(o);
  });
  for (const parent of parents) {
    if (ancestorExcluded(parent, excluded)) continue;
    const kids = parent.children.filter(
      (c) =>
        isPlainMesh(c) &&
        c.visible &&
        c.children.length === 0 &&
        !excluded.has(c) &&
        !Array.isArray(c.material) &&
        !c.morphTargetInfluences &&
        c.geometry.drawRange.count === Infinity &&
        !(opts.filter && !opts.filter(c)),
    );
    if (kids.length < 2) continue;
    const groups = groupBy(
      kids,
      (m) =>
        materialKey(m.material) +
        '|' +
        compatibleKey(m.geometry) +
        '|' +
        m.renderOrder +
        '|' +
        (m.layers.mask || 0) +
        '|' +
        (m.customDepthMaterial ? 1 : 0),
    );
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const merged = mergeMeshList(list, parent);
      if (merged) {
        stats.staticMerged++;
        stats.staticRemoved += list.length;
      }
    }
  }
  return stats;
}

// Colour-only material signature: everything except colour.
function materialSignatureNoColor(m) {
  const tex = (t) => (t ? t.uuid : '-');
  return [
    m.type,
    tex(m.map),
    tex(m.normalMap),
    tex(m.roughnessMap),
    tex(m.metalnessMap),
    tex(m.aoMap),
    tex(m.emissiveMap),
    m.roughness,
    m.metalness,
    m.emissive ? m.emissive.getHexString() : '',
    m.emissiveIntensity,
    m.transparent,
    m.opacity,
    m.side,
    m.depthWrite,
    m.blending,
    m.alphaTest,
    m.envMapIntensity,
    m.clearcoat,
    m.clearcoatRoughness,
    m.flatShading,
    m.vertexColors,
    m.customProgramCacheKey ? m.customProgramCacheKey() : '',
  ].join('|');
}

const bakedMaterialCache = new Map();
function vertexColorMaterial(src) {
  const key = materialSignatureNoColor(src);
  if (bakedMaterialCache.has(key)) return bakedMaterialCache.get(key);
  const m = src.clone();
  m.color.setRGB(1, 1, 1);
  m.vertexColors = true;
  m.needsUpdate = true;
  m.onBeforeCompile = src.onBeforeCompile;
  m.customProgramCacheKey = src.customProgramCacheKey;
  bakedMaterialCache.set(key, m);
  return m;
}

/**
 * Merge rigid meshes attached to bones/groups inside a character.
 * Only merges leaf meshes. Materials identical -> plain merge. Materials that
 * differ only by colour -> merge with baked vertex colours.
 */
export function batchRigidParts(root, opts = {}) {
  root.updateMatrixWorld(true);
  const nodes = [];
  root.traverse((o) => nodes.push(o));
  for (const parent of nodes) {
    const kids = parent.children.filter(
      (c) =>
        isPlainMesh(c) &&
        c.children.length === 0 &&
        !Array.isArray(c.material) &&
        !c.morphTargetInfluences &&
        c.visible &&
        !(opts.exclude && opts.exclude(c)),
    );
    if (kids.length < 2) continue;
    // Pass 1: identical material
    const same = groupBy(kids, (m) => materialKey(m.material) + '|' + compatibleKey(m.geometry) + '|' + m.renderOrder);
    const leftovers = [];
    for (const list of same.values()) {
      if (list.length >= 2) {
        const merged = mergeMeshList(list, parent);
        if (merged) {
          stats.rigidMerged++;
          stats.rigidRemoved += list.length;
          continue;
        }
      }
      leftovers.push(...list);
    }
    if (opts.bakeColors === false || leftovers.length < 2) continue;
    // Pass 2: same material parameters except colour -> bake colour into vertex colours.
    const bySig = groupBy(leftovers, (m) => {
      const attrs = Object.keys(m.geometry.attributes)
        .filter((n) => n !== 'color')
        .sort()
        .join(',');
      return materialSignatureNoColor(m.material) + '|' + attrs + '|' + (m.geometry.index ? 'i' : 'n') + '|' + m.renderOrder;
    });
    for (const list of bySig.values()) {
      if (list.length < 2) continue;
      // vertex colour attribute must be vec3 or absent; skip vec4 colours
      if (list.some((m) => m.geometry.attributes.color && m.geometry.attributes.color.itemSize !== 3)) continue;
      const merged = mergeMeshList(list, parent, { bakeColor: true, material: vertexColorMaterial(list[0].material) });
      if (merged) {
        stats.rigidMerged++;
        stats.rigidRemoved += list.length;
      }
    }
  }
  return stats;
}

/**
 * Merge skinned sub-meshes of one character into a single skinned mesh.
 * colourOf(mesh) returns the linear albedo multiplier for that part.
 */
export function mergeSkinnedParts(model, colourOf) {
  const parts = [];
  model.traverse((o) => {
    if (o.isSkinnedMesh && !Array.isArray(o.material) && o.visible) parts.push(o);
  });
  if (parts.length < 2) return null;
  const skeleton = parts[0].skeleton;
  const parent = parts[0].parent;
  for (const p of parts) {
    const sameBones =
      p.skeleton === skeleton ||
      (p.skeleton && p.skeleton.bones.length === skeleton.bones.length && p.skeleton.bones.every((b, i) => b === skeleton.bones[i]));
    if (!sameBones || p.parent !== parent) {
      skip('skinnedDifferentSkeleton');
      return null;
    }
  }
  const geos = [];
  for (const p of parts) {
    let g = p.geometry.clone();
    if (!g.index) g = g.toNonIndexed();
    // Skinned parts share bind space; include the mesh's own local transform if not identity.
    p.updateMatrix();
    if (!p.matrix.equals(new T.Matrix4())) g.applyMatrix4(p.matrix);
    const n = g.attributes.position.count;
    if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2));
    for (const name of ['position', 'normal', 'uv', 'skinWeight']) {
      if (g.attributes[name]) g.setAttribute(name, toFloatAttr(g.attributes[name]));
    }
    if (g.attributes.skinIndex) {
      const si = g.attributes.skinIndex;
      const arr = new Uint16Array(si.count * 4);
      for (let i = 0; i < si.count; i++) {
        arr[i * 4] = si.getX(i);
        arr[i * 4 + 1] = si.getY(i);
        arr[i * 4 + 2] = si.getZ(i);
        arr[i * 4 + 3] = si.getW(i);
      }
      g.setAttribute('skinIndex', new T.BufferAttribute(arr, 4));
    }
    if (g.index && !(g.index.array instanceof Uint16Array) && !(g.index.array instanceof Uint32Array)) {
      g.setIndex(new T.BufferAttribute(Uint32Array.from(g.index.array), 1));
    }
    const src = g.attributes.color;
    const c = colourOf ? colourOf(p) : p.material.color;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (src ? src.getX(i) : 1) * c.r;
      arr[i * 3 + 1] = (src ? src.getY(i) : 1) * c.g;
      arr[i * 3 + 2] = (src ? src.getZ(i) : 1) * c.b;
    }
    g.setAttribute('color', new T.BufferAttribute(arr, 3));
    for (const name of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv', 'color', 'skinIndex', 'skinWeight'].includes(name)) g.deleteAttribute(name);
    }
    g.morphAttributes = {};
    g.clearGroups();
    geos.push(g);
  }
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) {
    skip('skinnedMergeFailed');
    return null;
  }
  const base = parts.find((p) => /skin/i.test(p.material.name || '')) || parts[0];
  const mat = base.material.clone();
  mat.color.setRGB(1, 1, 1);
  mat.vertexColors = true;
  mat.map = null;
  mat.needsUpdate = true;
  mat.onBeforeCompile = base.material.onBeforeCompile;
  mat.customProgramCacheKey = base.material.customProgramCacheKey;
  mat.name = 'MergedUndead';
  const mesh = new T.SkinnedMesh(merged, mat);
  mesh.name = 'MergedUndead';
  mesh.castShadow = parts.some((p) => p.castShadow);
  mesh.receiveShadow = parts.some((p) => p.receiveShadow);
  mesh.frustumCulled = false;
  mesh.position.copy(parts[0].position);
  mesh.quaternion.copy(parts[0].quaternion);
  mesh.scale.copy(parts[0].scale);
  // Reset local transform because it was baked into geometry above.
  if (!parts[0].matrix.equals(new T.Matrix4())) {
    mesh.position.set(0, 0, 0);
    mesh.quaternion.identity();
    mesh.scale.set(1, 1, 1);
  }
  parent.add(mesh);
  mesh.bind(skeleton, parts[0].bindMatrix);
  for (const p of parts) parent.remove(p);
  stats.skinnedMerged++;
  stats.skinnedRemoved += parts.length;
  mesh.userData.parts = parts.map((p) => p.name);
  return mesh;
}

export function batchStats() {
  return stats;
}

// Instance repeated static props that sit under different parents (busts, lanterns, glass, boulders).
export function instanceRepeatedProps(scene, names) {
  scene.updateMatrixWorld(true);
  const groups = new Map();
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.visible) return;
    if (!names.includes(o.name) || Array.isArray(o.material) || o.children.length) return;
    const key = o.name + '|' + o.geometry.uuid + '|' + o.material.uuid;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(o);
  });
  let made = 0;
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const src = list[0];
    const inst = new T.InstancedMesh(src.geometry, src.material, list.length);
    inst.name = 'instanced-' + src.name;
    inst.castShadow = src.castShadow;
    inst.receiveShadow = src.receiveShadow;
    inst.frustumCulled = false;
    inst.renderOrder = src.renderOrder;
    list.forEach((m, i) => {
      inst.setMatrixAt(i, m.matrixWorld);
      m.visible = false;
    });
    inst.instanceMatrix.needsUpdate = true;
    scene.add(inst);
    made++;
  }
  return made;
}

// Low-only prop LODs. Original geometry stays on the mesh for Medium/High.
const lowPropLods = new WeakMap();
const LOW_PROP_RATIO = {
  'instanced-marble_bust_01': 0.16,
  'instanced-boulder_01': 0.16,
  'instanced-Lantern_01': 0.18,
  'instanced-Lantern_01_glass': 0.35,
};

function positionArray(geo) {
  const p = geo.attributes.position;
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    out[i * 3] = p.getX(i);
    out[i * 3 + 1] = p.getY(i);
    out[i * 3 + 2] = p.getZ(i);
  }
  return out;
}

function indexArray(geo) {
  if (geo.index) return geo.index.array instanceof Uint32Array ? geo.index.array : new Uint32Array(geo.index.array);
  const n = geo.attributes.position.count;
  const idx = new Uint32Array(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  return idx;
}

function simplifyGeometry(geo, ratio) {
  const indices = indexArray(geo);
  const positions = positionArray(geo);
  const target = Math.max(48, Math.floor(indices.length * ratio / 3) * 3);
  const [simplified] = MeshoptSimplifier.simplify(indices, positions, 3, target, 0.08, ['Permissive']);
  if (!simplified || simplified.length < 12 || simplified.length >= indices.length) return null;
  const out = geo.clone();
  out.setIndex(new T.BufferAttribute(simplified, 1));
  return out;
}

export async function prepareLowPropLods(scene) {
  await MeshoptSimplifier.ready;
  scene.traverse((o) => {
    if (!o.isInstancedMesh || lowPropLods.has(o)) return;
    const ratio = LOW_PROP_RATIO[o.name];
    if (!ratio) return;
    try {
      const low = simplifyGeometry(o.geometry, ratio);
      if (low) lowPropLods.set(o, { high: o.geometry, low });
    } catch (err) {
      console.warn('low prop lod skipped', o.name, err);
    }
  });
}

export function applyLowPropBudget(scene, low) {
  scene.traverse((o) => {
    const pair = lowPropLods.get(o);
    if (pair) o.geometry = low ? pair.low : pair.high;
    const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of mats) {
      if (m.name !== 'Lantern_01_brass' || !(m.transmission > 0 || m.userData.transmissionBase > 0)) continue;
      if (m.userData.transmissionBase == null) m.userData.transmissionBase = m.transmission;
      const next = low ? 0 : m.userData.transmissionBase;
      if (m.transmission !== next) {
        m.transmission = next;
        m.needsUpdate = true;
      }
    }
  });
}
