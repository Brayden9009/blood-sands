import { lightField } from './lighting';
import { mantle } from './cloth';
import * as T from 'three';
import { asset } from './asset';
const loader = new T.TextureLoader();
export function map(id, repeat = 1) {
  const m = loader.load(asset(id + '.webp'));
  m.colorSpace = T.SRGBColorSpace;
  m.wrapT = m.wrapS = T.RepeatWrapping;
  m.repeat.setScalar(repeat);
  m.anisotropy = 8;
  return m;
}

// Fast runtime Sobel height-to-normal + roughness variation generator from diffuse textures.
const generatedCache = new Map();
function buildNormalAndRoughness(img, strength, roughMin, roughMax, repeat) {
  const N = 256;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, N, N);
  const src = ctx.getImageData(0, 0, N, N).data;
  const h = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) {
    const k = i * 4;
    h[i] = (src[k] * 0.299 + src[k + 1] * 0.587 + src[k + 2] * 0.114) / 255;
  }
  const norm = new Uint8Array(N * N * 4);
  const rough = new Uint8Array(N * N * 4);
  const at = (x, y) => h[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const tl = at(x - 1, y - 1),
        tc = at(x, y - 1),
        tr = at(x + 1, y - 1);
      const ml = at(x - 1, y),
        mc = at(x, y),
        mr = at(x + 1, y);
      const bl = at(x - 1, y + 1),
        bc = at(x, y + 1),
        br = at(x + 1, y + 1);
      const dx = (tr + 2 * mr + br - (tl + 2 * ml + bl)) * strength;
      const dy = (bl + 2 * bc + br - (tl + 2 * tc + tr)) * strength;
      const inv = 127 / Math.hypot(dx, dy, 1);
      const k = (y * N + x) * 4;
      norm[k] = 128 - dx * inv;
      norm[k + 1] = 128 - dy * inv;
      norm[k + 2] = 128 + inv;
      norm[k + 3] = 255;
      // Crevices (low luminance) get rougher; raised highlights get slightly smoother.
      const rv = Math.round((roughMax - (roughMax - roughMin) * Math.min(1, Math.max(0, mc * 1.18))) * 255);
      rough[k] = rv;
      rough[k + 1] = rv;
      rough[k + 2] = rv;
      rough[k + 3] = 255;
    }
  }
  const makeTex = (bytes) => {
    const tex = new T.DataTexture(bytes, N, N);
    tex.colorSpace = T.NoColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.copy(repeat);
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.magFilter = T.LinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  };
  return { normalMap: makeTex(norm), roughnessMap: makeTex(rough) };
}

export function attachNormalAndRoughness(
  material,
  sourceTex,
  { strength = 2.0, normalScale = 0.85, roughMin = 0.45, roughMax = 0.92, useRoughness = true } = {},
) {
  const key = `${sourceTex.uuid}:${strength}:${roughMin}:${roughMax}`;
  const apply = () => {
    if (!sourceTex.image || !sourceTex.image.width) return false;
    let pair = generatedCache.get(key);
    if (!pair) {
      pair = buildNormalAndRoughness(sourceTex.image, strength, roughMin, roughMax, sourceTex.repeat);
      generatedCache.set(key, pair);
    }
    material.normalMap = pair.normalMap;
    material.normalScale = new T.Vector2(normalScale, normalScale);
    material.bumpMap = null;
    if (useRoughness) {
      material.roughnessMap = pair.roughnessMap;
      material.roughness = 1;
    }
    material.needsUpdate = true;
    return true;
  };
  if (!apply()) {
    const timer = setInterval(() => {
      if (apply()) clearInterval(timer);
    }, 60);
    setTimeout(() => clearInterval(timer), 15000);
  }
}

const bronze = map('bronze');
function linearMap(id, repeat = 1) {
  const m = loader.load(asset(id + '.webp'));
  m.colorSpace = T.NoColorSpace;
  m.wrapT = m.wrapS = T.RepeatWrapping;
  m.repeat.setScalar(repeat);
  m.anisotropy = 8;
  return m;
}
// Real Poly Haven CC0 sandstone_blocks_05 scanned PBR set (Diffuse + nor_gl + ARM)
const stone = map('colosseum-diff', 1.35),
  stoneNor = linearMap('colosseum-nor_gl', 1.35),
  stoneArm = linearMap('colosseum-arm', 1.35);
stoneArm.channel = 0;

// Poly Haven CC0 scanned PBR sets for arena ground & authentic AD 80 Roman materials
export const arenaSand = {
  diff: map('arena-sand-diff', 11),
  nor: linearMap('arena-sand-nor_gl', 11),
  arm: linearMap('arena-sand-arm', 11),
};
export const romanMetal = {
  diff: map('roman-metal-diff', 2.4),
  nor: linearMap('roman-metal-nor_gl', 2.4),
  arm: linearMap('roman-metal-arm', 2.4),
};
export const romanLinen = {
  diff: map('roman-linen-diff', 3.5),
  nor: linearMap('roman-linen-nor_gl', 3.5),
  arm: linearMap('roman-linen-arm', 3.5),
};
export const romanLeather = {
  diff: map('roman-leather-diff', 2.8),
  nor: linearMap('roman-leather-nor_gl', 2.8),
  arm: linearMap('roman-leather-arm', 2.8),
};

export function makeRomanLinenMat(tint = 0x7c6750) {
  return lightField(
    new T.MeshStandardMaterial({
      map: romanLinen.diff,
      normalMap: romanLinen.nor,
      normalScale: new T.Vector2(1.25, 1.25),
      roughnessMap: romanLinen.arm,
      aoMap: romanLinen.arm,
      aoMapIntensity: 0.72,
      roughness: 0.96,
      metalness: 0.02,
      color: tint,
      envMapIntensity: 0.6,
    }),
  );
}

export function makeRomanLeatherMat(tint = 0x5c3e2a) {
  return lightField(
    new T.MeshStandardMaterial({
      map: romanLeather.diff,
      normalMap: romanLeather.nor,
      normalScale: new T.Vector2(1.15, 1.15),
      roughnessMap: romanLeather.arm,
      aoMap: romanLeather.arm,
      aoMapIntensity: 0.68,
      roughness: 0.86,
      metalness: 0.05,
      color: tint,
      envMapIntensity: 0.72,
    }),
  );
}

export function makeRomanArmorMat(tint = 0x5a4633, metalness = 0.82, roughness = 0.42) {
  return lightField(
    new T.MeshPhysicalMaterial({
      map: romanMetal.diff,
      normalMap: romanMetal.nor,
      normalScale: new T.Vector2(1.25, 1.25),
      roughnessMap: romanMetal.arm,
      aoMap: romanMetal.arm,
      aoMapIntensity: 0.65,
      roughness,
      metalness,
      clearcoat: 0.22,
      clearcoatRoughness: 0.36,
      color: tint,
      envMapIntensity: 1.35,
    }),
  );
}


export const oldStone = new T.MeshStandardMaterial({
  map: stone,
  normalMap: stoneNor,
  normalScale: new T.Vector2(1.35, 1.35),
  aoMap: stoneArm,
  aoMapIntensity: 0.68,
  roughnessMap: stoneArm,
  roughness: 0.95,
  metalnessMap: stoneArm,
  metalness: 0.04,
  vertexColors: true,
  envMapIntensity: 0.82,
});
// Localized Colosseum stone weathering: warm travertine variation + dusty/damp dark base near the sand.
oldStone.onBeforeCompile = (s) => {
  s.vertexShader =
    'varying vec3 stoneWorld;\n' +
    s.vertexShader.replace(
      '#include <project_vertex>',
      `
   #include <project_vertex>
   vec4 sw=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    sw=instanceMatrix*sw;
   #endif
   stoneWorld=(modelMatrix*sw).xyz;
  `,
    );
  s.fragmentShader =
    'varying vec3 stoneWorld;\n' +
    s.fragmentShader
      .replace(
        '#include <color_fragment>',
        `
   #include <color_fragment>
   float macro=sin(stoneWorld.x*.43+stoneWorld.z*.37)*cos(stoneWorld.y*.55-stoneWorld.x*.29);
   float baseDust=1.-smoothstep(0.,1.55,stoneWorld.y);
   float baseDamp=1.-smoothstep(0.,.55,stoneWorld.y);
   float ledgeGrime=smoothstep(2.65,3.25,stoneWorld.y)*(1.-smoothstep(3.25,3.65,stoneWorld.y));
   // Gritty weathered Roman travertine: soot streaks, darkened crevices & damp sand base.
   float streak=smoothstep(.25,.92,sin(stoneWorld.x*2.1-stoneWorld.z*1.9+sin(stoneWorld.y*.45)));
   diffuseColor.rgb*=mix(vec3(.62,.56,.49),vec3(.88,.80,.70),macro*.5+.5);
   diffuseColor.rgb*=1.-.22*streak*(1.-smoothstep(0.,14.,stoneWorld.y));
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.56,.44),baseDust*.68);
   diffuseColor.rgb*=1.-.36*baseDamp-.18*ledgeGrime;
  `,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+baseDust*.08-baseDamp*.12,.52,.98);
  `,
      );
};

export const flesh = new T.MeshPhysicalMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  metalness: 0.05,
  roughness: 0.68,
  clearcoat: 0.16,
  clearcoatRoughness: 0.42,
  envMapIntensity: 1.35,
});
// World-independent texture coordinates keep patina fixed to each moving piece of armor.
flesh.onBeforeCompile = (s) => {
  s.uniforms.patina = { value: bronze };
  s.uniforms.pores = { value: stone };
  s.vertexShader =
    'attribute float alloy; varying vec3 part; varying float metal;\n' +
    s.vertexShader.replace(
      '#include <begin_vertex>',
      `
 #include <begin_vertex>
 part=position;
 metal=alloy;
 `,
    );
  s.fragmentShader =
    'uniform sampler2D patina;uniform sampler2D pores;varying vec3 part;varying float metal;\n' +
    s.fragmentShader
      .replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 vec2 uvMetal=(part.xy+vec2(0.82,-0.54)*part.z)*2.6;
 vec3 grain=texture2D(pores,uvMetal*.72).rgb;
 vec3 scratches=texture2D(patina,uvMetal).rgb;
 float wear=smoothstep(.42,.82,scratches.r);
 vec3 skinMod=vec3(clamp(grain.r*1.65,.48,1.22));
 vec3 metalMod=mix(.22+scratches*vec3(2.8,3.0,3.4),vec3(1.22,1.14,.98),wear*.45);
 diffuseColor.rgb*=mix(skinMod,metalMod,metal);
 `,
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `
 #include <metalnessmap_fragment>
 metalnessFactor=metal*(.72+.22*scratches.r);
 roughnessFactor=mix(.64-.10*grain.r,.38-.22*scratches.r,metal);
 `,
      )
      .replace(
        '#include <opaque_fragment>',
        `
 float viewDot=abs(dot(normal,normalize(vViewPosition)));
 float edge=pow(1.-viewDot,2.65);
 vec3 worldN=inverseTransformDirection(normal,viewMatrix);
 vec3 sunDir=normalize(vec3(-13.5,11.2,-12.));
 float lightSide=dot(worldN,sunDir);
 vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 float skySpec=pow(max(0.,refl.y),3.5);
 float sunSpec=pow(max(0.,dot(refl,sunDir)),18.);
 outgoingLight*=.80+max(.0,worldN.y)*.28;
 // Warm subsurface wrap on skin & leather; crisp bronze/steel glints on armor.
 float wrap=pow(clamp(dot(-worldN,sunDir)+.35,0.,1.),2.6);
 outgoingLight+=vec3(.38,.12,.05)*wrap*(1.-metal)*diffuseColor.rgb;
 outgoingLight+=metal*mix(vec3(.02,.01,.005),vec3(.62,.52,.42),skySpec)*(scratches.r+.34);
 outgoingLight+=metal*vec3(1.15,.86,.52)*sunSpec*(.45+.55*scratches.r);
 outgoingLight+=vec3(1.0,.74,.44)*edge*max(0.,lightSide+.12)*(.42+.35*metal);
 #include <opaque_fragment>
 `,
      );
};

// A lofted cross section allows taper, an offset axis and asymmetry.
export function loft(rows, segments = 16, form) {
  const points = [],
    uv = [],
    ix = [];
  for (let j = 0; j < rows.length; j++) {
    const [y, w, d = w, z = 0, x = 0] = rows[j];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments,
        a = (t - 0.5) * Math.PI * 2,
        px = Math.sin(a) * w,
        pz = Math.cos(a) * d;
      const point = [x + px, y, z + pz];
      if (form) form(point, a, j, t);
      points.push(...point);
      uv.push(t, j / (rows.length - 1));
      if (j > 0 && i < segments) {
        let k = j * (segments + 1) + i,
          l = k - segments - 1;
        ix.push(l, l + 1, k, l + 1, k + 1, k);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}

const linen = map('linen');

export function makeCape() {
  const n = 42,
    h = 19,
    g = new T.PlaneGeometry(1, 1, n, h);
  const capeMat = new T.MeshStandardMaterial({
    map: romanLinen.diff,
    normalMap: romanLinen.nor,
    normalScale: new T.Vector2(1.15, 1.15),
    roughnessMap: romanLinen.arm,
    roughness: 0.90,
    metalness: 0.03,
    color: 0x7c0e10,
    emissive: 0x160203,
    side: T.DoubleSide,
    vertexColors: true,
    envMapIntensity: 0.78,
  });
  attachNormalAndRoughness(capeMat, linen, {
    strength: 1.9,
    normalScale: 0.72,
    roughMin: 0.74,
    roughMax: 0.95,
  });
  lightField(capeMat);
  const cape = new T.Mesh(g, capeMat);
  const colors = [],
    rag = [];
  for (let j = 0; j <= h; j++) {
    for (let i = 0; i <= n; i++) {
      let hem = j === h - 1 || i === 1 || i === n - 1;
      let c = hem ? [1.35, 1.05, 0.38] : [1, 1, 1];
      let fold = 0.82 + 0.20 * Math.sin(i * 1.03) + (0.18 * j) / h;
      // Dusty weathered darkening near the tattered bottom edge
      let grime = j < 4 ? 0.68 + 0.08 * j : 1;
      colors.push(...c.map((a) => a * fold * grime));
      if (!j) rag.push(Math.random() * 0.095 + (i % 6 === 1 ? 0.045 : 0));
    }
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  cape.castShadow = cape.receiveShadow = true;
  cape.userData.wind = mantle(g, n, h, rag);
  cape.frustumCulled = false;
  return cape;
}

export function horsehair(head) {
  const vertices = [],
    indices = [],
    colors = [];
  // Swept ribbons build a thick brush with a frayed, tapered silhouette.
  for (let i = 0; i < 480; i++) {
    const f = i / 479,
      theta = -1.6 + 2.68 * f,
      x = (Math.random() - 0.5) * 0.132;
    const length = 0.22 + Math.random() * 0.095 + 0.26 * (1 - f) ** 2;
    const intensity = Math.random() * 0.58 + 0.28;
    const k = vertices.length / 3;
    for (let j = 0; j <= 5; j++) {
      let q = j / 5,
        a = theta - q * 0.7,
        rad = 0.278 + length * q;
      let y = 0.068 + rad * Math.cos(a) - q * q * 0.085,
        z = rad * Math.sin(a) - 0.03;
      let w = 0.0155 * (1.02 - q ** 3);
      for (let s of [-1, 1]) {
        vertices.push(
          x * (1 + q * 0.48) + s * w,
          y - s * w * Math.sin(a) * 0.74,
          z + s * w * Math.cos(a) * 0.74,
        );
        colors.push(intensity * (0.28 + 0.72 * q), 0.012 + 0.01 * q, 0.006);
      }
      if (j) {
        let b = k + j * 2;
        indices.push(b - 2, b - 1, b, b, b - 1, b + 1);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const crestMat = lightField(
    new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.46,
      metalness: 0.08,
      envMapIntensity: 0.9,
    }),
  );
  const m = new T.Mesh(g, crestMat);
  m.castShadow = true;
  head.add(m);
}

const dead = map('dead');
const corpse = new T.MeshStandardMaterial({
  map: dead,
  color: 0xf4f0d8,
  roughness: 0.7,
  metalness: 0.04,
  emissiveMap: dead,
  emissive: 0x352c23,
  envMapIntensity: 0.9,
});
attachNormalAndRoughness(corpse, dead, {
  strength: 2.1,
  normalScale: 0.78,
  roughMin: 0.52,
  roughMax: 0.88,
});

function deathMask() {
  // Define the cranium, inset sockets, cheekbones, nasal ridge and chin.
  let rows = [
    [-0.235, 0.017, 0.034, 0.109],
    [-0.214, 0.075, 0.082, 0.094],
    [-0.18, 0.112, 0.122, 0.066],
    [-0.138, 0.132, 0.13, 0.036],
    [-0.08, 0.145, 0.141, 0.024],
    [-0.04, 0.166, 0.164, 0.018],
    [0, 0.168, 0.166, 0.017],
    [0.031, 0.172, 0.167, 0.009],
    [0.057, 0.175, 0.181, 0.009],
    [0.089, 0.18, 0.2, -0.008],
    [0.148, 0.176, 0.197, -0.016],
    [0.204, 0.146, 0.168, -0.019],
    [0.248, 0.09, 0.111, -0.019],
    [0.262, 0.003, 0.003, -0.018],
  ];
  const g = loft(rows, 32, ([x, y, z]) => {}),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      a = Math.abs(g.attributes.uv.getX(i) - 0.5) * Math.PI * 2;
    const bump = (a, b, w, h) => Math.exp(-(((Math.abs(x) - a) / w) ** 2 + ((y - b) / h) ** 2));
    const depth =
      0.056 * bump(0, -0.033, 0.029, 0.079) -
      0.032 * bump(0.078, 0.038, 0.041, 0.038) +
      0.018 * bump(0.08, 0.075, 0.069, 0.031) +
      0.024 * bump(0.031, -0.114, 0.068, 0.072);
    p.setZ(i, z + depth * Math.max(0, Math.cos(a)));
    const f = Math.max(0, Math.min(1, (a - 1.09) / 0.62));
    const u = 0.5 + x * (1 - f) * 1.98 + f * x * 1.47;
    const v = Math.max(0.016, Math.min(0.98, y > 0.186 ? 1 - (y - 0.182) * 1.66 : 1 - (0.201 - y) / 0.439));
    g.attributes.uv.setXY(i, u, v * (1 - f) + f * (0.83 + y * 0.46));
  }
  g.computeVertexNormals();
  return g;
}
const skull = deathMask();
export function undead(head, skin, variant, infected) {
  const m = new T.Mesh(skull, infected ? corpse : alive);
  m.name = 'face';
  head.add(m);
  m.castShadow = m.receiveShadow = true;
  if (variant % 2 === 1) m.scale.set(0.96, 1.053, 1);
}
const person = map('mortal');
const alive = new T.MeshStandardMaterial({
  map: person,
  roughness: 0.66,
  metalness: 0.02,
  envMapIntensity: 0.85,
});
attachNormalAndRoughness(alive, person, {
  strength: 1.5,
  normalScale: 0.55,
  roughMin: 0.52,
  roughMax: 0.82,
});

const plate = map('plate');
const cuirass = new T.MeshPhysicalMaterial({
  map: plate,
  color: 0xd4b996,
  metalness: 0.82,
  roughness: 0.34,
  clearcoat: 0.34,
  clearcoatRoughness: 0.28,
  emissiveMap: plate,
  emissive: 0x1a140d,
  envMapIntensity: 1.48,
});
attachNormalAndRoughness(cuirass, plate, {
  strength: 2.6,
  normalScale: 0.92,
  roughMin: 0.18,
  roughMax: 0.52,
});

const toga = [0xefe5d2, 0xa8bccf, 0xcf8468, 0xe8d9b0].map((color) => {
  const m = new T.MeshStandardMaterial({
    map: linen,
    color,
    roughness: 0.9,
    metalness: 0.02,
    envMapIntensity: 0.65,
  });
  attachNormalAndRoughness(m, linen, {
    strength: 1.8,
    normalScale: 0.68,
    roughMin: 0.78,
    roughMax: 0.96,
  });
  return m;
});

export function vest(body, armored, variant) {
  const g = loft(
    [
      [-0.03, 0.21, 0.151],
      [0.136, 0.224, 0.179],
      [0.215, 0.219, 0.185],
      [0.29, 0.222, 0.181],
      [0.375, 0.251, 0.189],
      [0.441, 0.274, 0.213],
      [0.532, 0.305, 0.222],
      [0.615, 0.306, 0.201],
      [0.677, 0.275, 0.166],
      [0.724, 0.152, 0.133],
      [0.743, 0.096, 0.099],
    ],
    32,
    (pt, a, j) => {
      const fold = armored ? 0.005 : 0.014;
      pt[2] += (Math.sin(a * 9 + j * 0.6) + 0.3 * Math.cos(a * 21 - j * 2)) * fold;
      // Sculpted pectoral and abdominal ridges on armored cuirass
      if (armored && j === 6) pt[2] += 0.024 * Math.sin(a * 3) ** 2;
      if (armored && (j === 3 || j === 4)) pt[2] += 0.01 * Math.cos(a * 2) * Math.max(0, Math.cos(a));
    },
  );
  const attr = g.attributes.uv;
  for (let i = 0; i < attr.count; i++) {
    let a = (attr.getX(i) - 0.5) * Math.PI * 2;
    attr.setXY(i, 0.5 + 0.444 * Math.sin(a), 0.04 + attr.getY(i) * 0.91);
  }
  const m = new T.Mesh(g, armored ? cuirass : toga[variant % 4]);
  body.add(m);
  m.castShadow = m.receiveShadow = true;
}

export { skull, linen, dead, person, bronze, stone };
// Tileable microrelief and packed roughness/metalness from the same procedural height field.
export function detailMaps(material, kind) {
  const N = 256,
    n = N * N,
    h = new Float32Array(n),
    norm = new Uint8Array(4 * n),
    props = new Uint8Array(4 * n);
  const isSteel = kind === 'metal',
    isSkin = kind === 'skin';
  let seed = 103;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const k = y * N + x;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const grain = seed / 4294967296;
      const grooves = isSteel
        ? Math.sin(((y * 47 + x * 2) * Math.PI * 2) / N)
        : isSkin
          ? 0.12 * Math.cos((x * 2 * Math.PI) / 8)
          : 0.28 * Math.cos(((x + y * 2) * Math.PI) / 4);
      h[k] = grain * 0.55 + grooves * 0.31;
      props.set([255, 255 - Math.round(66 * grain), isSteel ? Math.floor(212 + grain * 42) : 0, 255], 4 * k);
    }
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const k = y * N + x;
      const dx = (h[y * N + ((x + 1) % N)] - h[k]) * 0.48,
        dy = (h[((y + 1) % N) * N + x] - h[k]) * 0.48;
      const l = 127 / Math.hypot(dx, dy, 1);
      norm.set([128 - l * dx, 128 - l * dy, 128 + l, 255], k * 4);
    }
  function data(bytes) {
    let m = new T.DataTexture(bytes, N, N);
    m.wrapS = m.wrapT = T.RepeatWrapping;
    m.minFilter = T.LinearMipmapLinearFilter;
    m.magFilter = T.LinearFilter;
    m.generateMipmaps = true;
    m.needsUpdate = true;
    return m;
  }
  material.normalMap = data(norm);
  material.normalScale = new T.Vector2(0.44, 0.44);
  material.roughnessMap = data(props);
  if (isSteel) material.metalnessMap = material.roughnessMap;
}

export function mortality(actor, risen) {
  for (const part of actor.head.children) {
    if (part.name === 'face') part.material = risen ? corpse : alive;
    if (part.name === 'eye') part.visible = risen;
  }
}

for (const material of [oldStone, flesh, cuirass, alive, corpse, ...toga]) lightField(material);
