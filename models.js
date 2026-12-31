import { geometry, lightField } from './lighting';
import { loft, vest, horsehair, flesh, makeCape, undead, romanMetal, makeRomanLinenMat, makeRomanLeatherMat, makeRomanArmorMat } from './surfaces';
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { loadGLB } from './glb';
import { batchRigidParts, mergeSkinnedParts } from './batch';
import { map as loadSurfaceMap } from './surfaces';
export const { sin, cos, PI, abs, min, max, random: r } = Math;
export const tau = 2 * PI,
  clamp = (x) => min(1, max(0, x)),
  mix = (a, b, p) => a + (b - a) * p;
export function ramp(t, a, b) {
  let q = clamp((t - a) / (b - a));
  return q * q * (3 - 2 * q);
}
export function place(parent, m, x = 0, y = 0, z = 0) {
  parent.add(m);
  m.position.set(x, y, z);
  return m;
}
export const group = (p, ...a) => place(p, new T.Group(), ...a);
const materials = new Map();
export function mat(c) {
  if (c.isMaterial) return c;
  if (!materials.has(c))
    materials.set(
      c,
      lightField(
        new T.MeshStandardMaterial({
          color: c,
          roughness: 0.78,
          metalness: 0.04,
          envMapIntensity: 0.9,
        }),
      ),
    );
  return materials.get(c);
}
export const metal = (c, roughness = 0.28, metalness = 0.86) =>
  lightField(
    new T.MeshPhysicalMaterial({
      color: c,
      metalness,
      roughness,
      clearcoat: 0.36,
      clearcoatRoughness: 0.24,
      envMapIntensity: 1.55,
    }),
  );
export const brass = makeRomanArmorMat(0x7c5a36, 0.80, 0.42),
  gold = metal(0xb08642, 0.40, 0.84),
  iron = makeRomanArmorMat(0x3a3430, 0.84, 0.44),
  dark = 0x1c1212,
  hide = 0x452014,
  red = 0x9c0e0e,
  black = 0x0b0707;
const cube = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 18, 12),
  rivet = new T.SphereGeometry(1, 9, 6),
  lo = new T.IcosahedronGeometry(1, 0);
export function mesh(p, g, c, x, y, z) {
  const m = place(p, new T.Mesh(g, mat(c)), x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
export function shape(p, g, c, x, y, z, w, h, d) {
  let m = mesh(p, g, c, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
export const box = (p, c, ...args) => shape(p, cube, c, ...args);
export const ball = (p, c, ...args) =>
  shape(p, max(args[3], args[4], args[5]) < 0.065 ? rivet : sphere, c, ...args);
export const lump = (p, c, ...args) => shape(p, lo, c, ...args);
export const cyl = (p, c, x, y, z, top, base, h, n = 10) =>
  mesh(p, new T.CylinderGeometry(top, base, h, n), c, x, y, z);
// Bake rigid parts together per joint, preserving per-face colors.
export function bake(p) {
  const gs = [];
  for (const child of [...p.children]) {
    if (!child.isMesh) continue;
    child.updateMatrix();
    let g = child.geometry.clone().applyMatrix4(child.matrix);
    if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
    if (!g.attributes.uv)
      g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    let col = child.material.color,
      a = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) col.toArray(a, i);
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    g.setAttribute(
      'alloy',
      new T.BufferAttribute(
        new Float32Array(a.length / 3).fill([brass, iron, gold].includes(child.material) ? 1 : 0),
        1,
      ),
    );
    gs.push(g);
    p.remove(child);
  }
  return mergeGeometries(gs);
}
function join(p) {
  return mesh(p, bake(p), flesh, 0, 0, 0);
}
const eye = new T.MeshBasicMaterial({ color: 0xff6b16 }),
  white = new T.MeshBasicMaterial({ color: 0xffcc6e });

function helmet(head) {
  // Sculpted Roman galea dome, brow ridge, flanged neck guard, and recessed dark interior.
  ball(head, brass, 0, 0.078, -0.016, 0.222, 0.246, 0.238);
  cyl(head, iron, 0, 0.075, 0, 0.236, 0.254, 0.084, 36);
  cyl(head, gold, 0, 0.062, 0, 0.256, 0.26, 0.022, 36);
  // Swept brow visor peak & rear neck-guard flange
  const brim = cyl(head, brass, 0, 0.028, -0.012, 0.238, 0.285, 0.042, 36);
  brim.scale.z = 1.08;
  const neckGuard = box(head, brass, 0, -0.075, -0.205, 0.28, 0.125, 0.07);
  neckGuard.rotation.x = 0.42;
  const neckTrim = box(head, gold, 0, -0.132, -0.232, 0.295, 0.022, 0.045);
  neckTrim.rotation.x = 0.42;
  // Recessed dark shadow interior & nasal guard
  ball(head, black, 0, -0.059, 0.032, 0.194, 0.196, 0.192);
  box(head, gold, 0, -0.025, 0.234, 0.042, 0.165, 0.042);
  box(head, brass, 0, 0.044, 0.225, 0.23, 0.028, 0.048);
  for (let s of [-1, 1]) {
    let cheek = group(head, s * 0.132, -0.115, 0.134);
    cheek.rotation.y = s * 0.53;
    cheek.rotation.z = -s * 0.18;
    mesh(
      cheek,
      loft(
        [
          [-0.138, 0.039, 0.012, 0.054],
          [-0.093, 0.07, 0.036, 0.037],
          [-0.016, 0.088, 0.048, 0.022],
          [0.09, 0.089, 0.05],
          [0.134, 0.065, 0.032],
        ],
        16,
      ),
      brass,
      0,
      0,
      0,
    );
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 3; k++)
        ball(
          cheek,
          black,
          (k - 1) * 0.032,
          0.042 - j * 0.036,
          0.062 - 0.006 * (k - 1) ** 2 + j * 0.004,
          0.012,
          0.014,
          0.01,
        );
    box(cheek, gold, -s * 0.076, 0, 0.034, 0.016, 0.268, 0.016);
    ball(cheek, gold, s * 0.052, 0.098, 0.028, 0.033, 0.033, 0.025);
    join(cheek);
    ball(head, brass, s * 0.202, -0.022, -0.006, 0.064, 0.08, 0.074);
    for (let i = 1; i < 6; i++)
      ball(head, gold, sin(i * 0.38) * s * 0.246, 0.092, cos(i * 0.38) * 0.246, 0.017, 0.017, 0.017);
  }
  for (let i = 0; i < 19; i++) {
    let a = i * 0.123 - 1.42,
      y = cos(a) * 0.28 + 0.064,
      z = sin(a) * 0.264 - 0.019;
    box(head, gold, 0, y, z, 0.098, 0.106, 0.058).rotation.x = a;
    if (i % 2) for (let s of [-1, 1]) ball(head, brass, s * 0.054, y, z, 0.017, 0.017, 0.017);
  }
  // Embossed laurel wreath relief along helmet brow
  for (let s of [-1, 1])
    for (let i = 0; i < 9; i++) {
      let a = s * (i + 0.45) * 0.175;
      let leaf = ball(head, gold, 0.204 * sin(a), 0.155, 0.219 * cos(a) - 0.014, 0.02, 0.049, 0.017);
      leaf.rotation.z = s * 0.72;
      leaf.rotation.y = a;
    }
}

const swordHilt = lightField(
  new T.MeshPhysicalMaterial({
    color: 0xd49b57,
    metalness: 0.88,
    roughness: 0.28,
    clearcoat: 0.4,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.65,
  }),
);
const swordSteel = lightField(
  new T.MeshPhysicalMaterial({
    color: 0xdfd8cc,
    metalness: 0.86,
    roughness: 0.24,
    clearcoat: 0.42,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.32,
  }),
);
const swordFuller = lightField(
  new T.MeshStandardMaterial({
    color: 0x3b3835,
    metalness: 0.82,
    roughness: 0.44,
    envMapIntensity: 1.2,
  }),
);

export function blade(hand, customSteel = null) {
  const bMat = customSteel || swordSteel;
  const h = group(hand, 0, -0.347, 0);
  // Leather-wrapped ribbed grip + ornate pommel cap
  cyl(h, hide, 0, 0, 0, 0.036, 0.036, 0.32, 14);
  ball(h, gold, 0, -0.185, 0, 0.06, 0.056, 0.06);
  cyl(h, brass, 0, -0.148, 0, 0.044, 0.05, 0.024, 16);
  ball(h, swordHilt, 0, 0.174, 0, 0.196, 0.072, 0.074);
  for (let sign of [-1, 1]) {
    ball(h, swordHilt, 0, 0.168, sign * 0.068, 0.045, 0.04, 0.014);
    ball(h, hide, 0, 0.168, sign * 0.079, 0.03, 0.027, 0.008);
    ball(h, brass, 0, 0.168, sign * 0.086, 0.02, 0.018, 0.009);
    // Crossguard wing finials
    ball(h, gold, sign * 0.188, 0.204, 0, 0.032, 0.032, 0.048);
  }
  box(h, swordHilt, 0, 0.204, 0, 0.375, 0.042, 0.094);
  const g = new T.BufferGeometry();
  g.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [
        -0.1, 0.22, 0, 0, 0.22, 0.044, 0.1, 0.22, 0, 0, 0.22, -0.044, -0.078, 1.12, 0, 0, 1.12, 0.026,
        0.078, 1.12, 0, 0, 1.12, -0.026, 0, 1.4, 0,
      ],
      3,
    ),
  );
  g.setIndex([
    0, 1, 4, 1, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 6, 3, 7, 6, 3, 0, 7, 0, 4, 7, 4, 5, 8, 5, 6, 8, 6, 7, 8, 7, 4,
    8,
  ]);
  g.computeVertexNormals();
  for (let sign of [-1, 1]) {
    // Dark recessed blood-groove fuller along forged blade spine
    const ridge = box(h, swordFuller, 0, 0.63, 0.038 * sign, 0.022, 0.74, 0.005);
    ridge.rotation.x = -sign * 0.017;
    for (let side of [-1, 1]) {
      let edge = box(h, bMat, 0.05 * side, 0.265, 0.027 * sign, 0.042, 0.01, 0.005);
      edge.rotation.y = side * sign * 0.41;
    }
  }
  for (let i = 0; i < 8; i++) cyl(h, brass, 0, -0.13 + i * 0.038, 0, 0.038, 0.038, 0.006, 16);
  mesh(h, g, bMat, 0, 0, 0);
  const bladeBase = new T.Object3D();
  bladeBase.position.set(0, 0.28, 0);
  const bladeTip = new T.Object3D();
  bladeTip.position.set(0, 1.38, 0);
  h.add(bladeBase, bladeTip);
  h.userData.bladeBase = bladeBase;
  h.userData.bladeTip = bladeTip;
  h.userData.bladeMat = bMat;
  return h;
}

function face(head, skin, infected, hair, variant) {
  undead(head, skin, variant, infected);
  const detail = group(head);
  for (let s of [-1, 1])
    ball(detail, infected ? 0x523c2d : skin, s * 0.165, -0.012, -0.012, 0.034, 0.061, 0.033);
  if (hair && !infected) {
    ball(detail, hair, 0, 0.17, -0.067, 0.191, 0.117, 0.195);
    for (let i = 0; i < 20; i++)
      ball(
        detail,
        hair,
        sin(i * 0.32) * 0.143,
        0.153,
        cos(i * 0.32) * 0.158 - 0.053,
        0.051,
        0.058 + r() * 0.047,
        0.064,
      );
  }
  // Recessed dark orbital sockets on zombies for deeper, more menacing read
  if (infected) {
    for (let s of [-1, 1]) ball(detail, black, s * 0.08, 0.039, 0.132, 0.036, 0.022, 0.014);
  }
  join(detail);

  if (infected)
    for (let s of [-1, 1]) {
      ball(head, eye, s * 0.081, 0.039, 0.144, 0.02, 0.01, 0.008).name = 'eye';
      ball(head, white, s * 0.081, 0.039, 0.15, 0.008, 0.007, 0.005).name = 'eye';
    }
}

export function actor(scene, type = 0, variant = 0) {
  // 0 risen, 1 gladiator, 2 unbitten spectator, 3 brute, 4 runner
  let hero = type == 1,
    human = type == 2,
    brute = type == 3,
    armored = hero || brute || variant === 3,
    skin = hero ? 0xb46742 : human ? 0xd3986c : [0x6e5844, 0x7a6553, 0x543e36, 0x614e41][variant % 4],
    cloth = hero ? red : human ? 0xe2c499 : [0x4c3830, 0x3f5466, 0x84241b, 0x2d2323][variant % 4];
  const root = group(scene),
    pelvis = group(root, 0, 1.01),
    body = group(pelvis),
    head = group(body, 0, 0.867, 0.025),
    arms = [],
    legs = [];
  const a = { root, pelvis, body, head, arms, legs, hero, type, phase: r() * tau };
  root.userData.actor = true;
  root.scale.setScalar(hero ? 1.05 : brute ? 1.34 : type == 4 ? 0.87 : 1);
  if (hero) {
    helmet(head);
    join(head);
    horsehair(head);
  } else face(head, skin, !human, human ? 0x372220 : variant % 2 ? 0x251d18 : null, variant);
  head.scale.setScalar(hero ? 0.76 : 0.68);
  cyl(body, skin, 0, 0.715, 0, 0.093, 0.124, 0.234, 18);
  if (armored) {
    cyl(body, hero ? red : hide, 0, 0.707, -0.032, 0.186, 0.252, 0.088, 24).scale.z = 0.78;
    // Ornate cloak clasps & shoulder strap ridges
    for (let s of [-1, 1]) {
      ball(body, iron, s * 0.214, 0.625, 0.15, 0.06, 0.06, 0.03);
      ball(body, gold, s * 0.214, 0.625, 0.17, 0.045, 0.045, 0.026);
      // Cross-chest leather balteus strap & bronze rivets
      const strap = box(body, hide, s * 0.175, 0.675, 0.02, 0.078, 0.045, 0.27);
      strap.rotation.z = -s * 0.22;
      ball(body, brass, s * 0.18, 0.695, 0.09, 0.018, 0.018, 0.018);
    }
    if (hero) {
      // Diagonal sword-belt balteus across cuirass
      const baldric = box(body, hide, 0, 0.36, 0.185, 0.07, 0.64, 0.032);
      baldric.rotation.z = -0.62;
      for (let k = -2; k <= 2; k++)
        ball(body, gold, k * 0.07, 0.36 - k * 0.1, 0.205, 0.014, 0.014, 0.01);
    }
  } else if (!human) {
    // Tattered diagonal chest wrap / shoulder rags on zombies to break up silhouette
    const rag = box(body, cloth, 0, 0.42, 0.17, 0.085, 0.56, 0.03);
    rag.rotation.z = variant % 2 ? 0.55 : -0.55;
  }
  join(body);
  vest(body, armored, variant);

  // Embossed cingulum waist belt + gold lion medallion buckle + layered pteruges
  cyl(pelvis, hide, 0, 0.069, 0, 0.256, 0.264, 0.156, 20).scale.z = 0.78;
  if (armored) {
    cyl(pelvis, brass, 0, 0.135, 0, 0.258, 0.26, 0.02, 24).scale.z = 0.79;
    cyl(pelvis, brass, 0, 0.004, 0, 0.266, 0.268, 0.02, 24).scale.z = 0.79;
    for (let i = 0; i < 8; i++) {
      const ang = (i * tau) / 8;
      ball(pelvis, gold, sin(ang) * 0.262, 0.069, cos(ang) * 0.206, 0.024, 0.032, 0.014).rotation.y = ang;
    }
  }
  cyl(pelvis, cloth, 0, -0.114, 0, 0.242, 0.33, 0.292, 18).scale.z = 0.78;
  for (let i = 0; i < 14; i++) {
    let t = (i * tau) / 14,
      x = sin(t),
      z = cos(t);
    let h = hero ? 0.365 : human ? 0.51 : 0.21 + r() * 0.22;
    const strip = mesh(
      pelvis,
      loft(
        [
          [-h, 0.04, 0.014, 0.07],
          [-h + 0.025, 0.072, 0.016, 0.067],
          [-h * 0.63, 0.066, 0.019, 0.04],
          [-0.065, 0.059, 0.017, 0.009],
          [0, 0.055, 0.013, 0],
        ],
        8,
      ),
      armored ? hide : cloth,
      x * 0.253,
      0,
      z * 0.206,
    );
    strip.rotation.y = t;
    if (armored) {
      for (let y of [-0.028, -h * 0.48, -h + 0.045]) {
        const d = y < -0.2 ? 0.084 : y < -0.1 ? 0.058 : 0.028;
        const stud = ball(pelvis, y < -0.2 ? gold : brass, x * (0.253 + d), y, z * (0.206 + d), 0.017, 0.017, 0.009);
        stud.rotation.y = t;
      }
    }
  }
  ball(pelvis, armored ? gold : hide, 0, 0.07, 0.198, 0.074, 0.058, 0.028);
  if (armored) ball(pelvis, brass, 0, 0.07, 0.214, 0.045, 0.036, 0.018);
  join(pelvis);

  for (let s of [-1, 1]) {
    const arm = group(body, s * 0.294, 0.591, 0),
      elbow = group(arm, 0, -0.375, 0);
    arms.push({ arm, elbow, s });
    mesh(
      arm,
      loft(
        [
          [-0.408, 0.04, 0.055],
          [-0.373, 0.074, 0.082],
          [-0.301, 0.084, 0.096],
          [-0.223, 0.105, 0.125, 0.01],
          [-0.142, 0.114, 0.12],
          [-0.085, 0.142, 0.136],
          [0.004, 0.144, 0.13],
          [0.076, 0.106, 0.096],
          [0.112, 0.025, 0.034],
        ],
        12,
      ),
      skin,
      0,
      0,
      0,
    );
    if (!hero && !brute) arm.scale.set(0.79, 1, 0.79);
    if (armored && (s > 0 || brute)) {
      // Layered segmented gladiator pauldron (galerus / manica) with gold rim trim
      for (let j = 0; j < 3; j++) {
        let y = 0.05 - j * 0.092;
        ball(arm, iron, 0, y, 0, 0.184 - j * 0.013, 0.112, 0.198 - j * 0.016);
        cyl(arm, j === 0 ? gold : brass, 0, y - 0.014, 0, 0.188 - j * 0.013, 0.188 - j * 0.013, 0.017, 28);
      }
    } else if (hero && s < 0) {
      // Sculpted bronze shoulder cap + bicep leather strap on sword arm (matches title art)
      ball(arm, brass, 0, 0.058, 0, 0.158, 0.088, 0.165);
      cyl(arm, gold, 0, 0.038, 0, 0.162, 0.164, 0.015, 24);
      cyl(arm, hide, 0, -0.215, 0, 0.124, 0.126, 0.048, 18);
      cyl(arm, brass, 0, -0.215, 0, 0.129, 0.129, 0.012, 18);
    } else if (!human) {
      cyl(arm, hide, 0, -0.224, 0, 0.122, 0.123, 0.057);
    }
    join(arm);

    ball(elbow, skin, 0, 0, 0, 0.093, 0.12, 0.095);
    mesh(
      elbow,
      loft(
        [
          [-0.331, 0.059, 0.049],
          [-0.284, 0.064, 0.057],
          [-0.192, 0.078, 0.074],
          [-0.112, 0.105, 0.093],
          [-0.054, 0.098, 0.085],
          [0.017, 0.075, 0.075],
        ],
        12,
      ),
      armored ? hide : skin,
      0,
      0,
      0,
    );
    if (armored) {
      for (let j = 0; j < 4; j++)
        cyl(
          elbow,
          j === 1 || j === 3 ? gold : brass,
          0,
          -0.054 - 0.067 * j,
          0,
          0.122 - j * 0.009,
          0.117 - j * 0.009,
          0.025,
          16,
        );
    }
    const hand = mesh(elbow, geometry(hero ? 'grip' : 'hand'), skin, 0, 0, 0);
    hand.scale.x = s;
    hand.rotation.y = s * (hero ? 0.08 : 0.25);
    if (armored) {
      cyl(elbow, hide, 0, -0.282, 0, 0.081, 0.073, 0.068, 20);
      cyl(elbow, gold, 0, -0.302, 0, 0.077, 0.077, 0.011, 24);
    }
    join(elbow);
    if (hero && s == -1) {
      a.sword = blade(elbow);
      a.sword.position.set(0.036, -0.389, 0);
    }
    const leg = group(pelvis, 0.143 * s, -0.008, 0),
      knee = group(leg, 0, -0.447, 0);
    legs.push({ leg, knee, s });
    cyl(leg, skin, 0, -0.224, 0, 0.155, 0.118, 0.456, 14);
    if (armored) cyl(leg, hide, 0, -0.37, 0, 0.128, 0.124, 0.045, 14);
    join(leg);
    ball(knee, armored ? brass : skin, 0, 0, 0, 0.118, 0.119, 0.122);
    mesh(
      knee,
      loft(
        [
          [-0.45, 0.062, 0.072],
          [-0.344, 0.061, 0.067],
          [-0.251, 0.078, 0.091, -0.022],
          [-0.162, 0.106, 0.122, -0.024],
          [-0.091, 0.113, 0.124, -0.016],
          [0, 0.091, 0.095],
        ],
        12,
      ),
      armored ? brass : skin,
      0,
      0,
      0,
    );
    if (armored) {
      mesh(
        knee,
        loft(
          [
            [-0.273, 0.05, 0.018, 0.08],
            [-0.123, 0.097, 0.048, 0.092],
            [0.003, 0.116, 0.062, 0.088],
            [0.089, 0.114, 0.05, 0.076],
            [0.118, 0.074, 0.026, 0.068],
          ],
          16,
        ),
        iron,
        0,
        0,
        0,
      );
      // Gold knee-cop boss on greave
      ball(knee, gold, 0, 0.02, 0.128, 0.052, 0.056, 0.024);
    }
    for (let i = 0; i < 3; i++)
      cyl(
        knee,
        armored ? (i === 0 ? gold : brass) : hide,
        0,
        -0.155 - i * 0.093,
        0,
        0.133 - i * 0.012,
        0.129 - i * 0.012,
        0.041,
        14,
      );
    ball(knee, hide, 0, -0.436, 0.06, 0.096, 0.082, 0.183);
    cyl(knee, dark, 0, -0.49, 0.06, 0.095, 0.093, 0.049, 12).scale.z = 1.84;
    join(knee);
  }
  if (hero) {
    a.cape = group(body, 0, 0.69, -0.173);
    a.fabric = makeCape();
    a.cape.add(a.fabric);
  }
  // Attach real rigged 3D GLB character model (hot-swaps over procedural proxy as soon as decoded)
  attachRealCharacterGLB(a, hero, type, variant);
  a.getBladeWorldPoints = (baseOut, tipOut) => {
    const hb = a.glb?.heroBlade || a.sword;
    if (hb && hb.userData?.bladeBase && hb.userData?.bladeTip) {
      hb.updateWorldMatrix(true, false);
      hb.userData.bladeBase.getWorldPosition(baseOut);
      hb.userData.bladeTip.getWorldPosition(tipOut);
      return true;
    }
    return false;
  };
  return a;
}

let cachedShieldTex = null;
function makeHeroShield() {
  if (!cachedShieldTex) cachedShieldTex = loadSurfaceMap('shield', 1);
  const g = new T.Group();
  const faceMat = lightField(
    new T.MeshPhysicalMaterial({
      map: cachedShieldTex,
      normalMap: romanMetal.nor,
      normalScale: new T.Vector2(0.85, 0.85),
      color: 0x7c5c46,
      roughness: 0.48,
      metalness: 0.38,
      clearcoat: 0.18,
      envMapIntensity: 1.15,
    }),
  );
  // Slightly domed Roman Parma/Clipeus battle shield
  const disc = new T.Mesh(new T.CylinderGeometry(0.38, 0.38, 0.042, 28), faceMat);
  disc.rotation.x = PI / 2;
  disc.castShadow = true;
  disc.receiveShadow = true;
  g.add(disc);
  const rim = new T.Mesh(new T.TorusGeometry(0.38, 0.026, 10, 28), brass);
  rim.castShadow = true;
  g.add(rim);
  const boss = new T.Mesh(new T.SphereGeometry(0.088, 16, 10), gold);
  boss.scale.set(1, 1, 0.55);
  boss.position.z = 0.026;
  boss.castShadow = true;
  g.add(boss);
  return g;
}

function findBone(root, names) {
  let found = null;
  root.traverse((o) => {
    if (found || !o.isBone) return;
    const n = o.name.toLowerCase();
    for (const target of names) {
      if (n === target || n.endsWith(':' + target) || n.endsWith('_' + target)) {
        found = o;
        return;
      }
    }
  });
  return found;
}

// Authentic desiccated ancient corpse flesh & blood-stained Roman linen rag palettes
const ROTTEN_SKIN_TINTS = [0xeee4d4, 0xe4dbca, 0xedd8c6, 0xdee4dc, 0xeae0cc];
const ROTTEN_RAG_TINTS = [0xdcc8aa, 0xc99678, 0xbeb098, 0xcf7860, 0xc4ab8c];

// Sculpted closed Roman gladiator gauntlet fist wrapped around the gladius leather grip (local Y = -0.16..+0.16)
function buildClosedGauntletFist(parent) {
  const leatherMat = hide;
  const plateMat = brass;
  const trimMat = gold;
  const g = new T.Group();
  // Palm & back-of-hand armored metacarpal block hugging the leather grip (r=0.036)
  const palm = box(g, leatherMat, 0.015, 0.0, -0.022, 0.088, 0.168, 0.068);
  palm.castShadow = true;
  const backPlate = box(g, plateMat, 0.018, 0.008, -0.056, 0.094, 0.155, 0.028);
  backPlate.castShadow = true;
  box(g, trimMat, 0.018, 0.072, -0.064, 0.098, 0.024, 0.02);
  // 4 curled articulated armored fingers wrapping tightly around the front (+Z) of the hilt
  const fy = [0.066, 0.022, -0.022, -0.064];
  const fRad = [0.022, 0.023, 0.022, 0.019];
  for (let i = 0; i < 4; i++) {
    const y = fy[i], r0 = fRad[i];
    // Knuckle ridge on back-side
    ball(g, plateMat, -0.034, y, -0.044, r0 * 1.15, r0 * 0.95, r0 * 1.05);
    // Proximal phalanx wrapping across -X / outer side of grip
    const seg1 = cyl(g, leatherMat, -0.056, y, 0.0, r0 * 0.92, r0 * 0.96, 0.078, 10);
    seg1.rotation.x = PI / 2;
    // Armored finger lames over the front (+Z) of the grip
    const seg2 = cyl(g, plateMat, -0.006, y, 0.052, r0 * 0.88, r0 * 0.92, 0.092, 10);
    seg2.rotation.z = PI / 2;
    // Curled fingertip tucking into the palm (+X side)
    ball(g, leatherMat, 0.044, y, 0.028, r0 * 0.9, r0 * 0.85, r0 * 0.92);
  }
  // Curled thumb locking over the top-front of the index/middle fingers
  const thumbBase = ball(g, leatherMat, 0.052, 0.056, -0.014, 0.034, 0.038, 0.032);
  thumbBase.castShadow = true;
  const thumbMid = cyl(g, plateMat, 0.042, 0.074, 0.034, 0.022, 0.025, 0.068, 10);
  thumbMid.rotation.set(PI * 0.35, 0, PI * 0.28);
  ball(g, leatherMat, -0.002, 0.072, 0.066, 0.024, 0.022, 0.022);
  parent.add(g);
  return g;
}

function makeRustedShackle(inv) {
  const g = new T.Group();
  const cuff = new T.Mesh(new T.TorusGeometry(0.058 * inv, 0.014 * inv, 8, 14), iron);
  cuff.rotation.x = PI / 2;
  cuff.castShadow = true;
  g.add(cuff);
  for (let k = 0; k < 2; k++) {
    const link = new T.Mesh(new T.TorusGeometry(0.024 * inv, 0.006 * inv, 6, 10), iron);
    link.position.set(0.068 * inv, -0.028 * (k + 1) * inv, 0);
    link.rotation.y = k * (PI / 2);
    g.add(link);
  }
  return g;
}

function makeRomanSkullcap(inv, isBrute) {
  const g = new T.Group();
  const helmMat = isBrute ? iron : brass;
  const dome = new T.Mesh(new T.SphereGeometry(0.125 * inv, 14, 10, 0, tau, 0, PI * 0.58), helmMat);
  dome.position.y = 0.03 * inv;
  dome.castShadow = true;
  g.add(dome);
  const rim = new T.Mesh(new T.TorusGeometry(0.126 * inv, 0.014 * inv, 8, 16), isBrute ? brass : iron);
  rim.rotation.x = PI / 2;
  rim.position.y = 0.022 * inv;
  g.add(rim);
  if (isBrute) {
    // Cracked Roman Secutor face-guard visor bars & rear neck flange
    const crest = new T.Mesh(new T.BoxGeometry(0.024 * inv, 0.075 * inv, 0.24 * inv), brass);
    crest.position.set(0, 0.14 * inv, -0.01 * inv);
    g.add(crest);
    const guard = new T.Mesh(new T.BoxGeometry(0.18 * inv, 0.07 * inv, 0.03 * inv), iron);
    guard.position.set(0, -0.02 * inv, -0.11 * inv);
    guard.rotation.x = 0.35;
    g.add(guard);
  }
  return g;
}

function makeBrutePauldron(inv) {
  const g = new T.Group();
  const plate = new T.Mesh(new T.SphereGeometry(0.16 * inv, 14, 10, 0, PI * 1.15, 0.15, PI * 0.55), iron);
  plate.rotation.set(0.2, 0.4, -0.45);
  plate.castShadow = true;
  g.add(plate);
  const trim = new T.Mesh(new T.TorusGeometry(0.155 * inv, 0.014 * inv, 8, 14, PI), brass);
  trim.rotation.set(0.2, 0.4, -0.45);
  g.add(trim);
  for (let i = 0; i < 3; i++) {
    const spike = new T.Mesh(new T.ConeGeometry(0.018 * inv, 0.065 * inv, 6), brass);
    spike.position.set((i - 1) * 0.055 * inv, 0.13 * inv, 0.04 * inv);
    spike.rotation.z = -(i - 1) * 0.35;
    g.add(spike);
  }
  return g;
}

function makeShoulderRag(inv, tint) {
  const mat = makeRomanLinenMat(tint);
  mat.side = T.DoubleSide;
  const g = new T.Group();
  const drape = new T.Mesh(new T.CylinderGeometry(0.18 * inv, 0.23 * inv, 0.28 * inv, 12, 1, true, -0.9, 2.4), mat);
  drape.position.set(0.02 * inv, 0.02 * inv, -0.02 * inv);
  drape.rotation.z = 0.18;
  drape.castShadow = true;
  g.add(drape);
  return g;
}


function makeLegionaryShield(inv) {
  const g = new T.Group();
  const scutumMat = makeRomanArmorMat(0x6e241b, 0.42, 0.62);
  scutumMat.side = T.DoubleSide;
  // Curved Roman rectangular Scutum shield
  const body = new T.Mesh(
    new T.CylinderGeometry(0.36 * inv, 0.36 * inv, 0.86 * inv, 14, 1, true, -0.78, 1.56),
    scutumMat,
  );
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);
  // Rusted bronze rim bars top & bottom
  for (const sy of [-0.42, 0.42]) {
    const rim = new T.Mesh(
      new T.CylinderGeometry(0.368 * inv, 0.368 * inv, 0.04 * inv, 14, 1, true, -0.79, 1.58),
      brass,
    );
    rim.position.y = sy * inv;
    g.add(rim);
  }
  // Iron umbo (central boss)
  const boss = new T.Mesh(new T.SphereGeometry(0.088 * inv, 12, 8), iron);
  boss.scale.set(1, 1.15, 0.52);
  boss.position.set(0, 0, 0.36 * inv);
  boss.castShadow = true;
  g.add(boss);
  return g;
}

function makeLegionaryHelmet(inv) {
  const g = new T.Group();
  const dome = new T.Mesh(new T.SphereGeometry(0.132 * inv, 16, 10, 0, tau, 0, PI * 0.6), brass);
  dome.position.y = 0.03 * inv;
  dome.castShadow = true;
  g.add(dome);
  // Brow guard & neck flange (Imperial Galea)
  const brow = new T.Mesh(new T.BoxGeometry(0.24 * inv, 0.025 * inv, 0.08 * inv), iron);
  brow.position.set(0, 0.04 * inv, 0.125 * inv);
  brow.rotation.x = 0.22;
  g.add(brow);
  const neck = new T.Mesh(new T.BoxGeometry(0.25 * inv, 0.085 * inv, 0.04 * inv), brass);
  neck.position.set(0, -0.02 * inv, -0.12 * inv);
  neck.rotation.x = 0.48;
  g.add(neck);
  // Cheek guards
  for (const s of [-1, 1]) {
    const cheek = new T.Mesh(new T.BoxGeometry(0.026 * inv, 0.11 * inv, 0.095 * inv), brass);
    cheek.position.set(s * 0.115 * inv, -0.03 * inv, 0.03 * inv);
    cheek.rotation.z = -s * 0.18;
    g.add(cheek);
  }
  return g;
}

function makeLegionaryCuirass(inv) {
  const g = new T.Group();
  const plateMat = makeRomanArmorMat(0x5a4c3e, 0.78, 0.44);
  const torso = new T.Mesh(new T.CylinderGeometry(0.205 * inv, 0.175 * inv, 0.38 * inv, 14), plateMat);
  torso.scale.set(1.06, 1, 0.76);
  torso.position.set(0, -0.02 * inv, 0.01 * inv);
  torso.castShadow = true;
  g.add(torso);
  for (const s of [-1, 1]) {
    const strap = new T.Mesh(new T.BoxGeometry(0.075 * inv, 0.035 * inv, 0.24 * inv), brass);
    strap.position.set(s * 0.13 * inv, 0.18 * inv, 0);
    g.add(strap);
  }
  return g;
}

function makeBruteCleaver(inv) {
  const g = new T.Group();
  const hilt = new T.Mesh(new T.CylinderGeometry(0.024 * inv, 0.028 * inv, 0.28 * inv, 8), hide);
  hilt.position.y = -0.08 * inv;
  g.add(hilt);
  const guard = new T.Mesh(new T.BoxGeometry(0.18 * inv, 0.045 * inv, 0.065 * inv), brass);
  guard.position.y = 0.06 * inv;
  g.add(guard);
  const steel = makeRomanArmorMat(0x6d655e, 0.86, 0.42);
  const bladeMesh = new T.Mesh(new T.BoxGeometry(0.115 * inv, 0.82 * inv, 0.024 * inv), steel);
  bladeMesh.position.y = 0.48 * inv;
  bladeMesh.castShadow = true;
  g.add(bladeMesh);
  const tip = new T.Mesh(new T.ConeGeometry(0.068 * inv, 0.22 * inv, 4), steel);
  tip.position.y = 0.99 * inv;
  tip.rotation.y = PI / 4;
  tip.scale.set(1, 1, 0.35);
  tip.castShadow = true;
  g.add(tip);
  return g;
}

const RUNNER_RAG_TINTS = [0x7e1c16, 0x691512, 0x8a241a];


// Ashen undead grade + subtle cool rim so zombies read as grey corpses against the warm sand.
const ASHEN_SKIN = new T.Color(0.50, 0.505, 0.50);
function addUndeadRim(material, strength = 0.42) {
  if (material.userData.undeadRim) return material;
  material.userData.undeadRim = true;
  const prev = material.onBeforeCompile;
  const prevKey = material.customProgramCacheKey.bind(material);
  material.customProgramCacheKey = () => prevKey() + '-undead-rim';
  material.onBeforeCompile = (shader, renderer) => {
    prev.call(material, shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      [
        '   {',
        '     float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.6);',
        '     outgoingLight += vec3(0.62, 0.70, 0.84) * rimF * ' + strength.toFixed(3) + ';',
        '   }',
        '   #include <opaque_fragment>',
      ].join('\n'),
    );
  };
  material.needsUpdate = true;
  return material;
}
function gradeUndeadMaterial(m, isSkin) {
  if (!m || !m.color) return;
  if (isSkin) {
    const lum = 0.299 * m.color.r + 0.587 * m.color.g + 0.114 * m.color.b;
    const target = ASHEN_SKIN.clone().multiplyScalar(Math.max(0.8, Math.min(1.2, lum / 0.42)));
    m.color.lerp(target, 0.7);
    if (m.emissive) {
      m.emissive.setRGB(0.10, 0.105, 0.115);
      m.emissiveIntensity = Math.min(m.emissiveIntensity ?? 0, 0.22);
      m.userData.baseEmissive = m.emissive.getHex();
      m.userData.baseEmissiveIntensity = m.emissiveIntensity;
    }
  }
  addUndeadRim(m, isSkin ? 0.46 : 0.3);
}
function undeadAlbedo(mesh) {
  const m = mesh.material;
  const c = m.color.clone();
  if (m.map && m.map.image && m.map.image.width) {
    try {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 16;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(m.map.image, 0, 0, 16, 16);
      const d = ctx.getImageData(0, 0, 16, 16).data;
      let r = 0, g = 0, b = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      const n = d.length / 4;
      const srgb = new T.Color();
      srgb.setRGB(r / n / 255, g / n / 255, b / n / 255, T.SRGBColorSpace);
      c.multiply(srgb);
    } catch {}
  }
  return c;
}
function optimizeCharacterDraws(a, model, hero, isBrute) {
  try {
    if (false && !hero && !isBrute) {
      const merged = mergeSkinnedParts(model, undeadAlbedo);
      if (merged) {
        merged.material.roughness = 0.8;
        merged.material.metalness = 0;
        addUndeadRim(merged.material, 0.46);
        if (a.glb && a.glb.flashMats) {
          a.glb.flashMats.push(merged.material);
          merged.material.userData.baseEmissive = merged.material.emissive.getHex();
          merged.material.userData.baseEmissiveIntensity = merged.material.emissiveIntensity;
        }
      }
    }
    batchRigidParts(a.root);
  } catch (err) {
    console.warn('character batch skipped', err);
  }
}


// LOD1/LOD2 have no albedo and a 1x1 black normal, and the graded skin plus rim reads chalk white.
// Replace Skin_Grey with a plain ashen MeshStandardMaterial and borrow the full-detail LOD0 maps.
let rottenSkinMaps = null;
function readRottenSkinMaps(root) {
  let found = null;
  root.traverse((o) => {
    if (found || !o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (m && m.name === 'Skin_Grey' && m.map) {
        found = { map: m.map, normalMap: m.normalMap && m.normalMap.image && (m.normalMap.image.width || 0) > 2 ? m.normalMap : null };
      }
    }
  });
  return found;
}
function applyFreshRottenSkin(model, rig, maps) {
  const replaced = [];
  model.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const next = mats.map((old) => {
      if (!old || old.name !== 'Skin_Grey' || old.userData.freshAshen) return old;
      const m = new T.MeshStandardMaterial({ color: 0x6b6660, roughness: 0.85, metalness: 0 });
      m.name = 'Skin_Grey';
      m.userData.freshAshen = true;
      const map = (maps && maps.map) || old.map;
      if (map) m.map = map;
      const nm = (maps && maps.normalMap) || old.normalMap;
      if (nm && nm.image && (nm.image.width || 0) > 2) m.normalMap = nm;
      m.vertexColors = false;
      m.emissive = new T.Color(0x000000);
      m.emissiveIntensity = 0;
      m.userData.baseEmissive = 0x000000;
      m.userData.baseEmissiveIntensity = 0;
      replaced.push([old, m]);
      return m;
    });
    o.material = Array.isArray(o.material) ? next : next[0];
  });
  if (rig && rig.flashMats && replaced.length) {
    for (const [old, m] of replaced) {
      const i = rig.flashMats.indexOf(old);
      if (i >= 0) rig.flashMats[i] = m;
      else if (!rig.flashMats.includes(m)) rig.flashMats.push(m);
    }
  }
}
function freshenRottenSkin(model, rig) {
  if (rottenSkinMaps) {
    applyFreshRottenSkin(model, rig, rottenSkinMaps);
    return;
  }
  loadGLB('zombie-rotten.glb').then((gltf) => {
    rottenSkinMaps = readRottenSkinMaps(gltf.scene) || {};
    applyFreshRottenSkin(model, rig, rottenSkinMaps);
  }).catch(() => applyFreshRottenSkin(model, rig, null));
}
function attachRealCharacterGLB(a, hero, type, variant) {
  const isBrute = !hero && (type === 3 || type === 'brute');
  const isRunner = !hero && type === 4;
  const isLegionary = !hero && type === 5;
  const zLod = typeof window !== 'undefined' ? (window.__bloodSandsZombieLod ?? 2) : 2;
  const zombieFile = zLod === 0 ? 'zombie-rotten.glb' : zLod === 1 ? 'zombie-rotten-lod1.glb' : 'zombie-rotten-lod2.glb';
  const file = hero ? 'hero-gladiator.glb' : isBrute ? 'zombie-brute.glb' : zombieFile;
  const targetH = hero
    ? 1.84
    : isBrute
      ? 2.28
      : isLegionary
        ? 1.84
        : isRunner
          ? 1.66
          : 1.72 + (variant % 3) * 0.055;

  const holder = group(a.root, 0, 0, 0);
  a.glbHolder = holder;

  loadGLB(file)
    .then((gltf) => {
      const model = cloneSkeleton(gltf.scene);
      model.updateMatrixWorld(true);

      // Measure raw bounding box and normalize height so feet sit cleanly on y=0
      const box0 = new T.Box3().setFromObject(model);
      const rawH = max(0.01, box0.max.y - box0.min.y);
      const sc = targetH / rawH;
      model.scale.set(
        sc * (isRunner ? 0.90 : isLegionary ? 1.07 : 1),
        sc,
        sc * (isRunner ? 0.92 : isLegionary ? 1.07 : 1),
      );
      model.updateMatrixWorld(true);
      const box1 = new T.Box3().setFromObject(model);
      model.position.y -= box1.min.y;
      model.position.x -= (box1.min.x + box1.max.x) * 0.5;
      model.position.z -= (box1.min.z + box1.max.z) * 0.5;

      // Upgrade PBR materials & completely replace modern zombie clothes with AD 80 Roman materials
      model.traverse((o) => {
        if (!o.isMesh) return;
        o.castShadow = true;
        o.receiveShadow = true;
        o.frustumCulled = false;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        const cloned = mats.map((m) => {
          const mn = (m.name || '').toLowerCase();
          if (hero) {
            const cm = lightField(m.clone());
            cm.envMapIntensity = 1.65;
            if (cm.color) cm.color.multiplyScalar(1.22);
            if (typeof cm.roughness === 'number' && cm.metalness > 0.65) {
              cm.roughness = Math.max(0.30, cm.roughness);
            }
            if (cm.normalScale) cm.normalScale.set(1.25, 1.25);
            return cm;
          }
          if (mn.includes('eye')) {
            const cm = m.clone();
            cm.color.setHex(isBrute ? 0x3b0c02 : 0x2a0802);
            cm.emissive = new T.Color(isBrute ? 0xff4c0a : isRunner ? 0xff320a : isLegionary ? 0xd96818 : 0x992408);
            cm.emissiveIntensity = isBrute ? 2.6 : isRunner ? 2.1 : 1.45;
            return cm;
          }
          if (isBrute) {
            // Strip modern black tank top & jeans -> corroded Roman iron cuirass & aged leather
            if (mn.includes('tank')) {
              return makeRomanArmorMat(0x8e7258, 0.74, 0.42);
            }
            if (mn.includes('denim')) {
              return makeRomanLeatherMat(0x866448);
            }
            if (mn.includes('belt')) {
              return makeRomanLeatherMat(0x362216);
            }
            if (mn.includes('buckle')) {
              return makeRomanArmorMat(0x9e7434, 0.88, 0.34);
            }
            const cm = lightField(m.clone());
            cm.envMapIntensity = 0.78;
            if (mn.includes('skin')) {
              cm.color.multiply(new T.Color(0xe0d6c2));
              cm.emissive = new T.Color(0x241e19);
              cm.emissiveIntensity = 0.28;
              cm.userData.baseEmissive = 0x241e19;
              cm.userData.baseEmissiveIntensity = 0.28;
              cm.roughness = 0.78;
              if (cm.normalScale) cm.normalScale.set(1.5, 1.5);
            }
            return cm;
          }
          // Rotten undead: strip modern black gym shorts -> blood-stained tattered Roman linen
          if (mn.includes('short')) {
            if (isLegionary) return makeRomanLeatherMat(0x5b3422);
            if (isRunner) return makeRomanLinenMat(RUNNER_RAG_TINTS[variant % RUNNER_RAG_TINTS.length]);
            return makeRomanLinenMat(ROTTEN_RAG_TINTS[variant % ROTTEN_RAG_TINTS.length]);
          }
          const cm = lightField(m.clone());
          cm.envMapIntensity = 0.76;
          // LOD1/LOD2 ship 1x1 black normal maps (0,0,0), which decode to a bogus normal and blow the skin out to white.
          if (cm.normalMap && cm.normalMap.image && (cm.normalMap.image.width || 0) <= 2) {
            cm.normalMap = null;
          }
          // LOD1/LOD2 exports lost the base colour (0,0,0,0) and the albedo maps; restore the LOD0 look.
          if (cm.opacity < 0.05 || (cm.color.r + cm.color.g + cm.color.b) < 0.01) {
            cm.opacity = 1;
            cm.transparent = false;
            if (mn.includes('skin')) cm.color.setRGB(0.4508, 0.4452, 0.4072);
            else if (mn.includes('hair')) cm.color.setRGB(0.62, 0.58, 0.52);
            else if (mn.includes('eye')) cm.color.setRGB(0.55, 0.5, 0.42);
            else cm.color.setRGB(0.6, 0.56, 0.5);
          }
          if (mn.includes('skin')) {
            cm.color.multiply(new T.Color(ROTTEN_SKIN_TINTS[variant % ROTTEN_SKIN_TINTS.length]));
            cm.emissive = new T.Color(0x26201b);
            cm.emissiveIntensity = 0.28;
            cm.userData.baseEmissive = 0x26201b;
            cm.userData.baseEmissiveIntensity = 0.28;
            cm.roughness = 0.78;
            if (cm.normalScale) cm.normalScale.set(1.45, 1.45);
          }
          return cm;
        });
        o.material = Array.isArray(o.material) ? cloned : cloned[0];
      });

      holder.add(model);
      model.updateMatrixWorld(true);

      const mixer = new T.AnimationMixer(model);
      const actions = {};
      for (const clip of gltf.animations || []) {
        const act = mixer.clipAction(clip);
        actions[clip.name.toLowerCase()] = act;
      }

      const rig = {
        model,
        mixer,
        actions,
        current: null,
        lastT: null,
        isHero: hero,
        isBrute,
        bones: {},
        restRot: {},
      };

      const bNames = {
        hips: ['hips'],
        spine: ['spine'],
        spine1: ['spine01', 'spine1'],
        spine2: ['spine02', 'spine2', 'chest'],
        neck: ['neck'],
        head: ['head'],
        rShoulder: ['rightshoulder'],
        rArm: ['rightarm', 'rightupperarm'],
        rFore: ['rightforearm', 'rightlowerarm'],
        rHand: ['righthand'],
        lShoulder: ['leftshoulder'],
        lArm: ['leftarm', 'leftupperarm'],
        lFore: ['leftforearm', 'leftlowerarm'],
        lHand: ['lefthand'],
      };
      for (const [k, aliases] of Object.entries(bNames)) {
        const b = findBone(model, aliases);
        if (b) {
          rig.bones[k] = b;
          rig.restRot[k] = b.rotation.clone();
        }
      }

      if (hero) {
        // 1. Eliminate cartoon Pixar head completely & mount sculpted visored Roman Murmillo helmet
        if (rig.bones.head) {
          rig.bones.head.scale.setScalar(0.001);
        }
        const helmParent = rig.bones.neck || rig.bones.spine2;
        if (helmParent) {
          const ws = new T.Vector3();
          helmParent.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const helmMount = new T.Group();
          helmMount.scale.setScalar(inv * 0.60);
          helmMount.position.set(0, 0.11 * inv, 0.015 * inv);
          helmet(helmMount);
          helmParent.add(helmMount);
          rig.helmMount = helmMount;
        }
        // 2. Replace open GLB right hand with a sculpted closed Roman armored gauntlet fist gripping the gladius hilt
        if (rig.bones.rHand) {
          const handPos = rig.bones.rHand.position.clone();
          rig.bones.rHand.scale.setScalar(0.001);
          const fistParent = rig.bones.rFore || rig.bones.rHand;
          const ws = new T.Vector3();
          fistParent.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);

          // Articulated bronze-trimmed leather wrist vambrace cuff bridging forearm to fist cleanly
          const wristCuff = new T.Group();
          wristCuff.position.copy(handPos);
          wristCuff.scale.setScalar(inv * 0.78);
          cyl(wristCuff, hide, 0, -0.06, 0, 0.056, 0.068, 0.14, 14);
          cyl(wristCuff, brass, 0, -0.008, 0, 0.060, 0.062, 0.028, 14);
          cyl(wristCuff, gold, 0, -0.115, 0, 0.068, 0.071, 0.022, 14);
          fistParent.add(wristCuff);

          // Pivoting fist + gladius mount: closed fingers wrap directly around the leather grip (y=0)
          const swordMount = new T.Group();
          swordMount.position.copy(handPos);
          swordMount.position.y += 0.045 * inv;
          swordMount.scale.setScalar(inv * 0.76);
          swordMount.rotation.set(PI * 0.54, 0.18, -PI * 0.16);
          const heroSteel = swordSteel.clone();
          const heroBlade = blade(swordMount, heroSteel);
          // Center the gladius leather grip right at (0, 0, 0) inside the closed fist!
          heroBlade.position.set(0, 0, 0);
          buildClosedGauntletFist(swordMount);
          fistParent.add(swordMount);
          rig.swordMount = swordMount;
          rig.heroBlade = heroBlade;
          rig.bladeMat = heroSteel;
        }
        // 3. Attach Roman Parma shield cleanly to LeftHand (OUTSIDE the body, ZERO clipping!)
        const shieldParent = rig.bones.lHand || rig.bones.lFore;
        if (shieldParent) {
          const ws = new T.Vector3();
          shieldParent.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const shieldMount = makeHeroShield();
          shieldMount.scale.setScalar(inv * 0.82);
          shieldMount.position.set(0.11 * inv, 0.04 * inv, 0.09 * inv);
          shieldMount.rotation.set(0.12, PI * 0.48, 0.06);
          shieldParent.add(shieldMount);
          rig.shieldMount = shieldMount;
        }
        // 4. Mount flowing blood-crimson wool cape onto upper back (Spine02)
        if (rig.bones.spine2 && a.fabric) {
          const ws = new T.Vector3();
          rig.bones.spine2.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const capeMount = new T.Group();
          capeMount.scale.setScalar(inv * 1.06);
          capeMount.position.set(0, 0.14 * inv, -0.23 * inv);
          capeMount.add(a.fabric);
          rig.bones.spine2.add(capeMount);
          rig.capeMount = capeMount;
        }
        if (actions.walk) {
          actions.walk.play();
          actions.walk.setEffectiveWeight(0);
        }
        if (actions.run) {
          actions.run.play();
          actions.run.setEffectiveWeight(0);
        }
      } else {
        // Collect undead mesh materials for crisp warm emissive hit-flash on strike connect
        const flashMats = [];
        model.traverse((obj) => {
          if (obj.isMesh && obj.material && !obj.userData.isEmberEye) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              if (m.emissive && !flashMats.includes(m)) flashMats.push(m);
            }
          }
        });
        rig.flashMats = flashMats;
        // Attach authentic AD 80 Roman undead gear (shackles, tattered shoulder rags, battered helmets/pauldrons)
        if (rig.bones.lFore) {
          const ws = new T.Vector3();
          rig.bones.lFore.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const sh = makeRustedShackle(inv * (isBrute ? 1.35 : 0.92));
          sh.position.set(0, 0.18 * inv, 0);
          rig.bones.lFore.add(sh);
        }
        if (rig.bones.rFore && (isBrute || variant % 2 === 1)) {
          const ws = new T.Vector3();
          rig.bones.rFore.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const sh = makeRustedShackle(inv * (isBrute ? 1.35 : 0.92));
          sh.position.set(0, 0.18 * inv, 0);
          rig.bones.rFore.add(sh);
        }
        if (isBrute && rig.bones.lArm) {
          const ws = new T.Vector3();
          rig.bones.lArm.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const pld = makeBrutePauldron(inv * 1.18);
          pld.position.set(0.03 * inv, 0.04 * inv, 0);
          rig.bones.lArm.add(pld);
        }
        if (isBrute && rig.bones.rHand) {
          const ws = new T.Vector3();
          rig.bones.rHand.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const clv = makeBruteCleaver(inv * 1.05);
          clv.position.set(0.02 * inv, 0.06 * inv, 0.04 * inv);
          clv.rotation.set(PI * 0.44, 0, -PI * 0.12);
          rig.bones.rHand.add(clv);
        }
        if (isLegionary && rig.bones.spine2) {
          const ws = new T.Vector3();
          rig.bones.spine2.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          rig.bones.spine2.add(makeLegionaryCuirass(inv * 1.02));
        }
        if (isLegionary && (rig.bones.lFore || rig.bones.lHand)) {
          const sp = rig.bones.lFore || rig.bones.lHand;
          const ws = new T.Vector3();
          sp.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const scutum = makeLegionaryShield(inv * 0.94);
          scutum.position.set(0.08 * inv, 0.12 * inv, 0.12 * inv);
          scutum.rotation.set(0.18, PI * 0.42, 0.08);
          sp.add(scutum);
          rig.legionShield = scutum;
        }
        if (!isBrute && !isLegionary && rig.bones.spine2 && (isRunner || variant % 3 !== 2)) {
          const ws = new T.Vector3();
          rig.bones.spine2.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const ragTint = isRunner
            ? RUNNER_RAG_TINTS[variant % RUNNER_RAG_TINTS.length]
            : ROTTEN_RAG_TINTS[(variant + 2) % ROTTEN_RAG_TINTS.length];
          rig.bones.spine2.add(makeShoulderRag(inv, ragTint));
        }
        if (rig.bones.head && (isBrute || isLegionary || (!isRunner && variant % 2 === 0))) {
          const ws = new T.Vector3();
          rig.bones.head.getWorldScale(ws);
          const inv = 1 / max(0.0005, ws.x);
          const cap = isLegionary
            ? makeLegionaryHelmet(inv * 1.04)
            : makeRomanSkullcap(inv * (isBrute ? 1.15 : 0.96), isBrute);
          cap.position.set(0, 0.08 * inv, -0.01 * inv);
          rig.bones.head.add(cap);
        }

        if (actions.death) {
          actions.death.setLoop(T.LoopOnce, 1);
          actions.death.clampWhenFinished = true;
        }
        const idle = actions.idle || actions.walk || Object.values(actions)[0];
        if (idle) {
          idle.play();
          idle.time = (a.phase / tau) * (idle.getClip().duration || 1);
          rig.current = idle.getClip().name.toLowerCase();
        }
      }

      a.pelvis.visible = false;
      if (!hero) {
        model.traverse((o) => {
          if (!o.isMesh) return;
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) gradeUndeadMaterial(m, /skin/i.test(m.name || ''));
        });
        if (!isBrute) freshenRottenSkin(model, rig);
      }
      optimizeCharacterDraws(a, model, hero, isBrute);
      a.glb = rig;
    })
    .catch((err) => {
      console.error('Failed to load character GLB:', file, err);
    });
}
export function pose(
  a,
  t,
  {
    move = 0,
    hit = 0,
    fall = 0,
    celebrate = 0,
    swing = 0,
    dir = 1,
    attack = 0,
    jump = 0,
    spin = 0,
    lean = 0,
    block = 0,
    bash = 0,
    riposte = 0,
  } = {},
) {
  if (a.glb) {
    const rig = a.glb;
    const dt = rig.lastT == null || t < rig.lastT ? 0.016 : min(0.08, max(0, t - rig.lastT));
    rig.lastT = t;
    const breath = sin(t * 3.8 + a.phase);
    const cut = sin(swing * PI);
    const sweep = sin((swing - 0.46) * PI) * dir;

    if (rig.isHero) {
      const wAct = rig.actions.walk;
      const rAct = rig.actions.run;
      const spd = clamp(move);
      if (wAct && rAct) {
        const runW = ramp(spd, 0.35, 0.85);
        const walkW = clamp(spd * 2.2) * (1 - runW);
        wAct.setEffectiveWeight(walkW);
        rAct.setEffectiveWeight(runW);
        wAct.setEffectiveTimeScale(1.15);
        rAct.setEffectiveTimeScale(1.18);
      } else if (rAct) {
        rAct.setEffectiveWeight(spd);
      }
      rig.mixer.update(dt);

      // Keep cartoon head permanently hidden even after animation mixer updates
      if (rig.bones.head) rig.bones.head.scale.setScalar(0.001);

      a.glbHolder.rotation.set(-fall * 1.52, spin, 0);
      a.glbHolder.position.y = -fall * 0.12 - jump * 0.12;

      const B = rig.bones;
      const R = rig.restRot;
      if (B.spine1) {
        B.spine1.rotation.x += (0.06 + 0.11 * spd + lean * 0.42 - hit * 0.3) * 0.7;
        B.spine1.rotation.y += cut * sweep * 0.85;
      }
      if (B.spine2) {
        B.spine2.rotation.x += 0.03 * breath + lean * 0.24 - hit * 0.2;
        B.spine2.rotation.y += cut * sweep * 0.95;
      }
      if (rig.helmMount) {
        rig.helmMount.rotation.set(
          -0.05 + 0.04 * breath - 0.18 * celebrate + hit * 0.24,
          -cut * sweep * 0.45,
          0,
        );
      }
      // Natural heroic Roman combat-ready sword stance + skyward salute in cutscene
      if (B.rArm) {
        const swayX = sin(t * 9 + a.phase) * 0.14 * spd * (1 - cut);
        B.rArm.rotation.set(
          (R.rArm?.x || 0) - 0.48 + swayX - cut * 1.05 - celebrate * 1.58 - block * 0.2,
          (R.rArm?.y || 0) + 0.26 * (1 - celebrate * 0.9) + cut * sweep * 1.48 + bash * 0.32,
          (R.rArm?.z || 0) - 0.38 - cut * 0.24 + celebrate * 0.36,
        );
      }
      if (B.rFore) {
        B.rFore.rotation.set(
          (R.rFore?.x || 0) - 0.44 + cut * 0.32 - block * 0.26 + celebrate * 0.40,
          (R.rFore?.y || 0) - 0.16 * (1 - celebrate) - cut * 0.15,
          (R.rFore?.z || 0) + 0.06 * (1 - celebrate),
        );
      }
      if (rig.swordMount) {
        // Blend gladius from forward combat grip to heroic skyward salute (+Y pointing straight skyward!)
        const c = clamp(celebrate);
        rig.swordMount.rotation.set(
          PI * 0.54 * (1 - c) + 0.04 * c,
          0.18 * (1 - c) + 0.16 * c,
          -PI * 0.16 * (1 - c) - 0.36 * c,
        );
      }
      if (rig.bladeMat) {
        if (riposte > 0.01) {
          rig.bladeMat.emissive.setHex(0xff5e14);
          rig.bladeMat.emissiveIntensity = (0.75 + 0.42 * sin(t * 18)) * clamp(riposte);
        } else if (celebrate > 0.01) {
          // Subtle warm sunlit specular glint along the raised salute blade
          rig.bladeMat.emissive.setHex(0x886234);
          rig.bladeMat.emissiveIntensity = 0.12 * clamp(celebrate);
        } else {
          rig.bladeMat.emissiveIntensity = 0;
        }
      }
      if (B.spine2 && bash > 0.01) {
        B.spine2.rotation.y -= bash * 0.65;
        B.spine2.rotation.x += bash * 0.22;
      }
      // Left shield arm: clean outward guard, raises across chest on Block, slams forward on Shield Bash
      if (B.lArm) {
        B.lArm.rotation.set(
          (R.lArm?.x || 0) - 0.22 - cut * 0.16 - celebrate * 0.35 - block * 0.72 - bash * 1.08,
          (R.lArm?.y || 0) + 0.18 - block * 0.62 - bash * 0.26,
          (R.lArm?.z || 0) + 0.48 + celebrate * 0.22 - block * 0.24 - bash * 0.18,
        );
      }
      if (B.lFore) {
        B.lFore.rotation.set(
          (R.lFore?.x || 0) - 0.26 - block * 0.56 + bash * 0.38,
          (R.lFore?.y || 0) - 0.15 + block * 0.28,
          (R.lFore?.z || 0) + 0.12,
        );
      }
      if (a.fabric) a.fabric.userData.wind(t, move, cut * sweep);
      if (rig.capeMount) {
        rig.capeMount.rotation.set(
          0.16 + 0.32 * move + 0.06 * breath + cut * 0.15,
          0.06 * sin(t * 8 + a.phase) * move,
          0.05 * breath + cut * sweep * 0.3,
        );
      }
      return;
    }

    // Undead enemies: pick the right Mixamo animation clip and crossfade smoothly
    let want = 'idle';
    if (fall > 0.01) want = 'death';
    else if (hit > 0.18 && rig.actions.hit) want = 'hit';
    else if (attack > 0.08) want = a.variant % 2 && rig.actions.bite ? 'bite' : 'attack';
    else if ((move > 0.58 || (move > 0.12 && a.type === 4)) && rig.actions.run) want = 'run';
    else if (move > 0.05 && rig.actions.walk) want = 'walk';

    if (!rig.actions[want]) want = rig.actions.walk ? 'walk' : Object.keys(rig.actions)[0];

    if (want && want !== rig.current) {
      const prev = rig.current ? rig.actions[rig.current] : null;
      const next = rig.actions[want];
      if (next) {
        next.reset();
        next.setEffectiveWeight(1);
        next.play();
        if (prev && prev !== next) prev.crossFadeTo(next, want === 'death' ? 0.12 : 0.18, false);
        rig.current = want;
      }
    }

    const curAct = rig.current ? rig.actions[rig.current] : null;
    if (curAct) {
      if (rig.current === 'walk') curAct.setEffectiveTimeScale(0.85 + move * 0.55);
      else if (rig.current === 'run') curAct.setEffectiveTimeScale(a.type === 4 ? 1.22 : 1.0);
      else if (rig.current === 'attack' || rig.current === 'bite') curAct.setEffectiveTimeScale(1.25);
      else if (rig.current === 'death') curAct.setEffectiveTimeScale(1.35);
      else curAct.setEffectiveTimeScale(1.0);
    }

    rig.mixer.update(dt);
    if (rig.flashMats && rig.flashMats.length) {
      const fAmt = hit > 0.14 && fall <= 0.01 ? min(1, (hit - 0.14) * 1.6) : 0;
      for (let i = 0; i < rig.flashMats.length; i++) {
        const fm = rig.flashMats[i];
        const baseInt = fm.userData?.baseEmissiveIntensity || 0;
        const baseHex = fm.userData?.baseEmissive ?? 0x000000;
        if (fAmt > 0.01) {
          fm.emissive.setHex(baseHex);
          fm.emissive.lerp(new T.Color(0x8c3b1a), fAmt * 0.35);
          fm.emissiveIntensity = baseInt + fAmt * 0.075;
        } else {
          if (fm.emissiveIntensity !== baseInt || fm.emissive.getHex() !== baseHex) {
            fm.emissive.setHex(baseHex);
            fm.emissiveIntensity = baseInt;
          }
        }
      }
    }
    a.glbHolder.rotation.set(lean * 0.32 - jump * 0.25, 0, 0);
    a.glbHolder.position.y = 0;
    return;
  }
  const { pelvis: p, body: b, head: h, legs, arms, hero } = a;
  let walk = sin(t * (hero ? 12 : a.type == 4 ? 13 : 8) + a.phase) * move,
    breath = sin(t * 3.8 + a.phase);
  let cut = sin(swing * PI),
    sweep = sin((swing - 0.46) * PI) * dir;
  p.position.y = 1.009 - abs(walk) * 0.057 - fall * 0.761 - jump * 0.18;
  p.rotation.x = -fall * 1.57;
  b.position.y = breath * 0.009;
  b.rotation.set(
    (hero ? 0.055 + 0.165 * move : 0.22 + 0.08 * breath) + lean + attack * 0.35 - hit * 0.4 - fall * 0.15,
    walk * 0.17 + cut * sweep * 1.95 + spin,
    walk * 0.075,
  );
  h.rotation.set(
    -0.11 + 0.07 * breath - 0.24 * celebrate + hit * 0.34,
    -walk * 0.12 - sweep * cut,
    hero ? 0 : 0.14 * breath,
  );
  for (let { leg, knee, s } of legs) {
    leg.rotation.set(-0.15 + walk * s * 0.64 - jump * (0.54 + s * 0.47), 0, s * (0.137 + 0.11 * fall));
    knee.rotation.x = 0.24 + max(0, -walk * s) * 0.82 + jump * 0.67;
  }
  for (let { arm, elbow, s } of arms) {
    let raise = hero ? celebrate : 0;
    arm.rotation.order = 'YXZ';
    arm.rotation.set(
      hero
        ? walk * -s * 0.52 - 0.18
        : -1.38 + 0.32 * sin(t * 4 + a.phase + s) - walk * 0.42 * s - attack * 0.53 + fall * 1.22,
      0,
      s * (0.227 + fall * 0.77 + raise * 2.26 + jump * 0.96),
    );
    elbow.rotation.z = 0;
    elbow.rotation.x = hero ? -0.61 - 0.15 * walk * s : -0.29 + 0.25 * breath;
    if (hero && s < 0) {
      arm.rotation.x = mix(arm.rotation.x, -1.18, cut);
      arm.rotation.y = mix(-0.27, sweep * 1.61, cut);
      arm.rotation.z -= 0.28;
      elbow.rotation.x += 0.37 * cut;
      let theta = spin + mix(-1.31, dir * (ramp(swing, 0.13, 0.73) * 3.9 - 1.95), min(cut * 2, 1));
      let axis = new T.Vector3(
        sin(theta) * (1 - 0.66 * celebrate),
        0.22 + 0.06 * breath + 0.36 * cut * sweep + celebrate * 1.34,
        cos(theta) * (1 - celebrate),
      ).normalize();
      a.sword.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        axis
          .applyQuaternion(a.root.quaternion)
          .applyQuaternion(elbow.getWorldQuaternion(new T.Quaternion()).invert()),
      );
    }
  }
  if (hero) a.fabric.userData.wind(t, move, cut * sweep);
  if (hero)
    a.cape.rotation.set(
      0.35 + 0.33 * move + 0.077 * breath + cut * 0.14,
      0.08 * walk,
      0.085 * breath + cut * sweep * 0.5,
    );
}
