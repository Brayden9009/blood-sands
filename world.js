import { batchStaticScene, batchStats, instanceRepeatedProps, prepareLowPropLods, applyLowPropBudget } from './batch';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { asset } from './asset';
import { geometry, lightField } from './lighting';
import { INTRO_LENGTH } from './opening';
import { cinema } from './cinema';
import { map, loft, oldStone, linen, dead, person, attachNormalAndRoughness, arenaSand, romanMetal, makeRomanArmorMat } from './surfaces';
import { loadGLB } from './glb';

import * as T from 'three';
import {
  place,
  group,
  shape,
  mesh,
  box,
  lump,
  ball,
  cyl,
  PI,
  tau,
  sin,
  cos,
  r,
  ramp,
  max,
  min,
  mix,
  abs,
  red,
  brass,
  gold,
  hide,
  iron,
  dark,
  bake,
} from './models';
export function canvasTex(size, fn) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  fn(c.getContext('2d'), size);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}
const soft = canvasTex(128, (c, n) => {
  let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'white');
  g.addColorStop(0.32, '#ffffff77');
  g.addColorStop(0.68, '#ffffff18');
  g.addColorStop(1, '#ffffff00');
  c.fillStyle = g;
  c.fillRect(0, 0, n, n);
});
export function glow(p, x, y, z, size, color, opacity = 0.9) {
  const m = place(
    p,
    new T.Sprite(
      new T.SpriteMaterial({
        map: soft,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
    x,
    y,
    z,
  );
  m.scale.setScalar(size);
  return m;
}
const quad = new T.PlaneGeometry();
export function mark(p, x, y, z, w, h, map = soft, color = 0x190904, opacity = 0.94) {
  const m = place(
    p,
    new T.Mesh(quad, new T.MeshBasicMaterial({ map, color, transparent: true, opacity, depthWrite: false })),
    x,
    y,
    z,
  );
  m.rotation.x = -PI * 0.5;
  m.scale.set(w, h, 1);
  return m;
}
const bloodTex = canvasTex(256, (c) => {
  c.fillStyle = '#fff';
  for (let i = 0; i < 310; i++) {
    let a = r() * tau,
      d = r() ** 2 * 120;
    c.beginPath();
    c.ellipse(
      128 + sin(a) * d,
      128 + cos(a) * d,
      1 + r() * 15 * (1 - d / 117) ** 4,
      1 + r() * 17 * (1 - d / 128) ** 2,
      a,
      0,
      tau,
    );
    c.fill();
  }
});
const bloodMat = lightField(
  new T.MeshStandardMaterial({
    map: bloodTex,
    color: 0x420403,
    emissive: 0x1a0101,
    roughness: 0.62,
    metalness: 0.0,
    transparent: true,
    opacity: 0.86,
    depthWrite: false,
    envMapIntensity: 0.0,
  }),
);
export function blood(p, x, z, w) {
  const m = place(p, new T.Mesh(quad, bloodMat), x, 0.014, z);
  m.rotation.set(-PI * 0.5, 0, r() * tau);
  m.scale.set(w, w * 0.86, 1);
  m.receiveShadow = true;
  return m;
}
function wreath(ctx, x, y, d, col) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = ctx.strokeStyle = col;
  ctx.lineWidth = d * 0.026;
  for (let j = 0; j < 2; j++) {
    ctx.beginPath();
    ctx.arc(0, 0, d, 1.47, 3.92);
    ctx.stroke();
    for (let i = 0; i < 13; i++)
      for (let s of [-1, 1]) {
        let a = 1.7 + i * 0.174;
        ctx.beginPath();
        ctx.ellipse(
          cos(a) * d * (1 + s * 0.086),
          sin(a) * d * (1 + s * 0.086),
          d * 0.049,
          d * 0.141,
          a - s * 0.53,
          0,
          tau,
        );
        ctx.fill();
      }
    ctx.scale(-1, 1);
  }
  ctx.restore();
}
const banner = canvasTex(512, (c) => {
  const gradient = c.createLinearGradient(0, 0, 512, 0);
  for (let i = 0; i <= 10; i++) gradient.addColorStop(i * 0.1, i % 2 ? '#5c0c09' : '#2e0505');
  c.fillStyle = gradient;
  c.fillRect(0, 0, 512, 512);
  // Soot & smoke grime toward the bottom hem
  const grime = c.createLinearGradient(0, 0, 0, 512);
  grime.addColorStop(0, 'rgba(10,6,5,0.18)');
  grime.addColorStop(0.7, 'rgba(10,6,5,0.12)');
  grime.addColorStop(1, 'rgba(8,4,3,0.72)');
  c.fillStyle = grime;
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = '#a87d3e';
  for (let x of [14, 30, 475, 490]) c.fillRect(x, 0, 7, 512);
  c.fillRect(0, 480, 512, 8);
  c.font = 'bold 100px serif';
  c.textAlign = 'center';
  c.fillText('SPQR', 256, 170);
  wreath(c, 256, 295, 139, '#f2b65c');
  c.save();
  c.translate(256, 300);
  c.rotate(PI / 4);
  c.fillRect(-45, -45, 90, 90);
  c.restore();
});
const lines = canvasTex(1536, (c, n) => {
  c.translate(n / 2, n / 2);
  c.strokeStyle = c.fillStyle = '#652a10';
  for (let i of [218, 226, 560, 592, 602, 701]) {
    c.beginPath();
    c.lineWidth = i == 560 ? 9 : 3;
    c.arc(0, 0, i, 0, tau);
    c.stroke();
  }
  wreath(c, 0, 0, 158, '#652a10');
  c.font = 'bold 78px serif';
  c.textAlign = 'center';
  c.fillText('SPQR', 0, 20);
  for (let i = 0; i < 96; i++) {
    c.rotate(PI / 48);
    c.fillRect(-7, 567, 14, 17);
    if (i % 6 === 0) {
      c.beginPath();
      c.moveTo(-22, 550);
      c.lineTo(0, 482);
      c.lineTo(22, 550);
      c.fill();
    }
  }
  c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 28000; i++) c.fillRect(r() * n - n / 2, r() * n - n / 2, 1 + r() * 13, 1 + r() * 6);
});
function instance(scene, geo, mat, n, fn) {
  let m = place(scene, new T.InstancedMesh(geo, mat, n)),
    obj = new T.Object3D();
  for (let i = 0; i < n; i++) {
    fn(obj, i, m);
    obj.updateMatrix();
    m.setMatrixAt(i, obj.matrix);
  }
  return m;
}
function masonry(s) {
  // Richer Roman travertine block color variation
  const stone = [0xcab094, 0xd4bc9e, 0xbba48c, 0xdcc7a8, 0xa28c78, 0xc3a88a],
    pick = () => stone[Math.floor(r() * stone.length)];
  const width = 2 * 16.6 * Math.tan(PI / 32),
    p = new T.Group();
  for (let i = 0; i < 5; i++) {
    let n = i % 2 ? 3 : 2;
    for (let j = 0; j < n; j++)
      box(
        p,
        pick(),
        width * ((j + 0.5) / n - 0.5),
        i * 0.65 + 0.325,
        (j % 2 ? 0.014 : -0.012) * (i % 2 ? 1 : -1),
        width / n + 0.012,
        0.654,
        1.14,
      );
  }
  // Stepped stone plinth + beveled cornice moldings + recessed relief band
  for (let [y, h, d, col] of [
    [0.14, 0.28, 1.62, 0x9c8269],
    [0.36, 0.18, 1.38, 0xb3977b],
    [0.52, 0.09, 1.24, 0xc4a98c],
    [2.86, 0.18, 1.32, 0xa98d70],
    [3.12, 0.26, 1.56, 0xc1a588],
    [3.34, 0.14, 1.74, 0xd4bc9f],
    [3.44, 0.08, 1.82, 0xb69a7c],
  ])
    box(p, col, 0, y, 0, width + 0.11, h, d);
  // Engaged Roman pilaster rib at segment edge for rhythmic shadow relief on the arena wall
  box(p, 0xb59a7d, -width * 0.48, 1.68, 0.54, 0.34, 2.65, 0.26);
  box(p, 0xc9af92, -width * 0.48, 2.95, 0.58, 0.44, 0.2, 0.34);
  box(p, 0xa1866b, -width * 0.48, 0.44, 0.58, 0.44, 0.22, 0.34);
  for (let j = 0; j < 6; j++)
    box(p, pick(), 0, 3.2 + j * 0.57, -1 - j * 1.06, width + 0.22 + j * 0.215, 1, 1.09);
  const wall = bake(p);
  const n = 32,
    around = (rad, count) => (o, i) => {
      let a = (i * tau) / count;
      o.position.set(sin(a) * rad, 0, -cos(a) * rad);
      o.rotation.y = -a;
    };
  const m = oldStone;
  const wallInst = instance(s, wall, m, n, around(16.6, n));
  wallInst.receiveShadow = true;
  wallInst.castShadow = true;

  let w = 2 * 24 * Math.tan(PI / n);
  for (let tier = 0; tier < 2; tier++) {
    let y = 6.55 + tier * 4.6;
    box(p, 0x5c4433, 0, y - 0.14, 0, w + 0.31, 0.78, 2.2);
    for (let j = 0; j < 2; j++) {
      let x = (j - 0.5) * w;
      box(p, pick(), x, y + 1.39, 0, 1.36, 2.8, 1.7);
      let g = new T.Shape();
      g.moveTo(0, 4.34);
      g.lineTo(w / 2 - 0.66, 4.34);
      g.lineTo(w / 2 - 0.66, 2.52);
      g.absarc(0, 2.52, w / 2 - 0.66, 0, PI / 2, false);
      g.lineTo(0, 4.34);
      let geo = new T.ExtrudeGeometry(g, { depth: 1.7, bevelEnabled: false, curveSegments: 6 });
      let part = mesh(p, geo, pick(), 0, y, -0.85);
      if (j) ((part.rotation.y = PI), (part.position.z = 0.85));
    }
    cyl(p, 0xb88f6c, -w / 2, y + 1.99, 1.02, 0.39, 0.47, 3.92, 9);
    for (let h of [0.18, 0.5, 3.67, 3.95]) box(p, pick(), -w / 2, y + h, 1, 1.1, 0.25, 1.12);
    for (let j = 0; j < 13; j++) {
      let a = ((j + 0.5) * PI) / 13;
      box(
        p,
        pick(),
        1.88 * cos(a),
        y + 2.48 + 1.88 * sin(a),
        0.97,
        0.59,
        j == 6 ? 0.68 : 0.43,
        0.33,
      ).rotation.z = a - PI / 2;
    }
    for (let h of [4.24, 4.53]) box(p, 0xcab9a4, 0, y + h, 0, w + 0.34, 0.23, h > 4.3 ? 2.92 : 2.58);
  }
  for (let j = 0; j < 4; j++) box(p, pick(), ((j - 1.5) * w) / 4, 16.35, 0, 0.93, 0.86, 1.4);
  instance(s, bake(p), m, n, around(24, n));

  // Deep dark recessed shadow-vault backing behind lower & middle Colosseum arches (matching cover.webp!)
  const vaultMat = new T.MeshStandardMaterial({
    color: 0x0b0807,
    roughness: 0.98,
    metalness: 0.0,
    side: T.BackSide,
    envMapIntensity: 0.15,
  });
  const vaultRing = new T.Mesh(new T.CylinderGeometry(25.35, 25.35, 9.2, 48, 1, true), vaultMat);
  vaultRing.position.y = 10.65;
  s.add(vaultRing);

  // Red standards at both elevations and iron portcullises
  const std = lightField(
    new T.MeshStandardMaterial({
      map: banner,
      side: T.DoubleSide,
      roughness: 0.86,
      metalness: 0.04,
      envMapIntensity: 0.7,
    }),
  );
  attachNormalAndRoughness(std, linen, {
    strength: 1.7,
    normalScale: 0.65,
    roughMin: 0.74,
    roughMax: 0.95,
  });
  const wind = { value: 0 };
  const prevCompile = std.onBeforeCompile;
  std.onBeforeCompile = (shader, renderer) => {
    prevCompile.call(std, shader, renderer);
    shader.uniforms.wind = wind;
    shader.vertexShader =
      'uniform float wind;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float hem=1.-uv.y;
      float ripple=sin(uv.x*26.+hem*1.8+wind*1.32);
      transformed.z+=.048*ripple+hem*(.17+.124*sin(wind*2.1-4.2*hem+2.*uv.x+modelMatrix[3].x));
      transformed.y+=.049*ripple*hem*hem;
    `,
      );
  };
  for (let i = 0; i < 16; i++) {
    let a = (i * tau) / 16 + PI / 32,
      stand = group(s, sin(a) * 21.93, 10.78, -cos(a) * 21.93);
    stand.rotation.y = -a;
    let flag = mesh(stand, new T.PlaneGeometry(2.32, 4.72, 36, 12), std, 0, 0, 0);
    flag.castShadow = false;

    box(stand, brass, 0, 2.42, 0, 2.9, 0.11, 0.13).castShadow = false;
    if (i % 2) {
      let wallFlag = mesh(stand, new T.PlaneGeometry(1.61, 2.68, 28, 12), std, 0, -8.85, 6.21);
      wallFlag.castShadow = false;
    }
  }
  const portcullises = [];
  for (let i = 0; i < 4; i++) {
    let a = (i * PI) / 2 + PI / 4;
    let door = group(s, sin(a) * 15.74, 0, -cos(a) * 15.74);
    door.rotation.y = -a;
    // Deep recessed dark tunnel behind each gate
    box(door, 0x090504, 0, 1.6, -0.35, 3.7, 3.25, 0.16);
    for (let x of [-2, 2])
      for (let k = 0; k < 6; k++) box(door, pick(), x, 0.28 + k * 0.574, 0.22, 0.55, 0.55, 0.67);
    box(door, pick(), 0, 3.46, 0.22, 4.7, 0.37, 0.93);
    const doorMesh = mesh(door, bake(door), m, 0, 0, 0);
    doorMesh.castShadow = false;
    doorMesh.receiveShadow = true;
    // Movable iron portcullis grille (lifts smoothly during cutscene outbreak)
    const grille = group(door, 0, 0, 0);
    for (let j = -6; j <= 6; j++) {
      const bar = box(grille, iron, j * 0.27, 1.6, 0.09, 0.106, 3.25, 0.13);
      bar.castShadow = true;
    }
    for (let j of [0.56, 1.6, 2.64]) {
      const cross = box(grille, iron, 0, j, 0.16, 3.78, 0.13, 0.13);
      cross.castShadow = true;
    }
    portcullises.push(grille);
  }
  return { wind, portcullises };
}
function audience(scene) {
  const p = new T.Group();
  mesh(
    p,
    loft(
      [
        [-0.29, 0.175, 0.127],
        [-0.13, 0.161, 0.129],
        [0.071, 0.217, 0.16],
        [0.187, 0.244, 0.153],
        [0.24, 0.214, 0.117],
        [0.29, 0.082, 0.082],
      ],
      10,
    ),
    0xffffff,
    0,
    1,
    0,
  );
  mesh(
    p,
    loft(
      [
        [-0.221, 0.298, 0.203],
        [-0.134, 0.286, 0.198],
        [0.021, 0.225, 0.18],
        [0.15, 0.184, 0.14],
      ],
      12,
      (pt, a, j) => {
        pt[2] += 0.016 * sin(a * 5 + j * 0.43);
        pt[1] += 0.024 * sin(a * 4);
      },
    ),
    0xe7daca,
    0,
    0.661,
    0,
  );
  cyl(p, 0x6a4732, 0, 0.787, 0, 0.214, 0.21, 0.08, 6);
  for (let s of [-1, 1]) {
    cyl(p, 0xf5b579, 0.127 * s, 0.31, 0, 0.097, 0.065, 0.61, 8);
    mesh(
      p,
      loft(
        [
          [-0.067, 0.074, 0.13],
          [0.014, 0.087, 0.14],
          [0.109, 0.055, 0.064, -0.05],
        ],
        7,
      ),
      0x513424,
      0.127 * s,
      0.068,
      0.032,
    );
  }
  mesh(
    p,
    loft(
      [
        [-0.143, 0.063, 0.064, 0.05],
        [-0.087, 0.091, 0.104, 0.028],
        [0.008, 0.108, 0.124, 0.016],
        [0.061, 0.119, 0.145],
        [0.136, 0.09, 0.108],
        [0.159, 0.029, 0.042],
      ],
      10,
    ),
    0xfac391,
    0,
    1.413,
    0.014,
  );
  lump(p, 0x3e271e, 0, 1.49, -0.035, 0.127, 0.101, 0.137);
  for (let s of [-1, 1]) {
    mesh(
      p,
      loft(
        [
          [-0.38, 0.05, 0.056],
          [-0.261, 0.108, 0.092],
          [-0.073, 0.077, 0.075],
          [0.093, 0.067, 0.072],
          [0.343, 0.043, 0.041],
        ],
        7,
      ),
      0xffdebe,
      s * 0.337,
      1.485,
      0.132,
    ).rotation.set(0.31, 0, -s * 0.38);
    mesh(
      p,
      loft(
        [
          [-0.09, 0.037, 0.035],
          [0.012, 0.066, 0.043],
          [0.084, 0.04, 0.024],
        ],
        6,
      ),
      0xffdebe,
      s * 0.463,
      1.836,
      0.241,
    ).rotation.z = -s * 0.29;
  }
  for (let x of [-0.047, 0.047]) box(p, 0x55200a, x, 1.433, 0.152, 0.031, 0.016, 0.012);
  const tags = [];
  for (const part of p.children) {
    const col = part.material.color.getHex();
    const tag =
      col === 0x55200a
        ? 3
        : col === 0xfac391
          ? 4
          : col === 0xffffff
            ? 5
            : Math.abs(part.position.x) > 0.31
              ? 2
              : part.position.y < 0.5
                ? Math.sign(part.position.x)
                : 0;
    for (let i = 0; i < part.geometry.attributes.position.count; i++) tags.push(tag);
  }
  let body = bake(p),
    spots = [];
  body.setAttribute('limb', new T.Float32BufferAttribute(tags, 1));
  for (let j = 0; j < 6; j++) {
    let n = 116 + 8 * j;
    for (let i = 0; i < n; i++) {
      let a = (tau * (i + (j % 2) * 0.5)) / n;
      if (!j && (i < 3 || i > n - 2)) continue;
      spots.push({ a, rad: 17.38 + j * 1.05, y: 3.71 + j * 0.57, q: r(), j });
    }
  }
  const tunicPalette = [
    0x3a2b22, 0x4f2018, 0x252220, 0x54402b, 0x293038, 0x5a3021,
    0x32261f, 0x411915, 0x3d3726, 0x2e2329, 0x4b3326, 0x372c28,
  ];
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.65,
  });
  const crowd = group(scene);
  const sections = Array.from({ length: 16 }, () => []);
  spots.forEach((seat, id) => sections[Math.floor((seat.a / tau) * 16)].push({ ...seat, id }));
  for (const seats of sections) {
    const sector = instance(crowd, body, mat, seats.length, (o, i, m) => {
      let { a, rad, y, q, id } = seats[i];
      o.position.set(sin(a) * rad, y - 0.04 + (q - 0.5) * 0.14, -cos(a) * rad);
      o.rotation.set((q - 0.5) * 0.1, -a + sin(i * 7.58) * 0.48, sin(id * 3.17) * 0.08);
      o.scale.set(0.80 + abs(sin(id * 2.31)) * 0.28, 0.80 + q * 0.30, 0.82 + abs(cos(id * 1.93)) * 0.22);
      m.setColorAt(i, new T.Color(tunicPalette[(id * 5 + Math.floor(q * 11)) % tunicPalette.length]));
    });
    sector.computeBoundingSphere();
    sector.boundingSphere.radius += 1.3;
  }
  let clock = { value: 0 };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.t = clock;
    shader.uniforms.person = { value: person };
    shader.uniforms.dead = { value: dead };
    shader.uniforms.linen = { value: linen };
    shader.fragmentShader =
      'varying vec4 detail;varying vec3 vTierPos;uniform sampler2D person, dead, linen;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
   #include <color_fragment>
   if(abs(detail.z-4.)<.1)diffuseColor.rgb=mix(texture2D(person,detail.xy).rgb,texture2D(dead,detail.xy).rgb,detail.w);
   if(abs(detail.z-2.)<.1||abs(detail.z)==1.)diffuseColor.rgb=mix(vec3(.38,.20,.115),vec3(.11,.086,.074),detail.w)*(.48+.50*detail.y);
   if(abs(detail.z-5.)<.1)diffuseColor.rgb=(vec3(.03)+diffuseColor.rgb)*texture2D(linen,detail.xy).rgb*1.12;
   float tierShade=mix(0.76,0.20,smoothstep(3.6,6.3,vTierPos.y));
   float overhang=mix(0.46,0.92,smoothstep(-14.0,10.0,vTierPos.x+vTierPos.z*0.35));
   diffuseColor.rgb*=tierShade*overhang;
  `,
      );
    shader.vertexShader =
      'uniform float t;attribute float limb;varying vec4 detail;varying vec3 vTierPos;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
   vec3 transformed=position;
   vec3 pos=instanceMatrix[3].xyz;
   vTierPos=pos;
   float q=fract(733.31*sin(dot(pos.xz,vec2(21.6,31.9))));
   float q2=fract(419.77*sin(dot(pos.xz,vec2(47.2,13.4))));
   float infection=27.12+length(pos.xz-vec2(1.5,-17))*.148+q*.43;
   float bitten=smoothstep(infection,infection+.35,t);
   detail=vec4(clamp(vec2(position.x*2.97+.5,(position.y-1.27)*3.23),.025,.974),limb,bitten);
   if(limb==5.)detail.xy=clamp(vec2(.5+position.x*1.76,(position.y-.7)*1.5),.035,.96);
   float twitch=sin(6.*t+q*42.);
   float lunge=smoothstep(infection-.4,infection,t)-smoothstep(infection,infection+.38,t);
   transformed.x+=lunge*position.y*.46*sign(pos.x);
   if(limb==2.){
     float side=sign(position.x);
     float armStyle=step(0.55,q)+step(0.80,q2)*(side>0.?1.:0.);
     float tuck=mix(0.66,0.86,min(1.,armStyle));
     transformed.x*=tuck;
     float phase=q*22.+side*q2*6.;
     float calmRaise=armStyle>0.5?(0.55+0.35*sin(t*3.1+phase)+q*0.55):(-0.42+0.14*sin(t*2.4+phase));
     float raise=mix(calmRaise,0.95+0.26*sin(3.8*t+phase),bitten);
     vec2 arm=position.yz-vec2(1.15,.013);
     transformed.y+=(cos(raise)-1.)*arm.x-sin(raise)*arm.y;
     transformed.z+=sin(raise)*arm.x+(cos(raise)-1.)*arm.y;
   }
   transformed.y+=smoothstep(.07,1.,position.y)*(.042*twitch+.04*sin(t*13.+q*19.)*bitten);
   transformed.x+=.054*position.y*twitch;
   transformed.y+=.026*limb*sin(q*18.)*smoothstep(1.35,1.65,position.y);
   transformed.y-=.16*smoothstep(1.,1.55,position.y)*bitten;
   transformed.z+=.166*bitten*position.y;
   float progress=t>=${INTRO_LENGTH}.?0.:max(0.,t-33.61-q*6.21-(pos.y-3.5)*.14);
   float leap=clamp(progress*.8,0.,1.);
   float run=max(progress-1.25,0.);
   float scale=length(instanceMatrix[0].xyz);
   if(progress>0. && q>.22){
    float stride=sin(t*11.+q*28.);
    transformed.z+=(leap*(length(pos.xz)-13.45-q*1.7)+run*.94)/scale;
    transformed.y+=(sin(leap*3.14)*2.25-leap*leap*pos.y)/scale;
    if(abs(limb)==1.)transformed.z+=limb*(.32*stride+.24*sin(leap*3.14));
    transformed.y+=max(0.,stride*limb)*.12*float(abs(limb)==1.);
   }
   vColor.xyz=mix(vColor.xyz,vec3(.086,.081,.064)*(.5+q)+vColor.xyz*.18,bitten)+vec3(.87,.055,.014)*max(0.,1.-abs(t-infection-.14)*2.);
   vec4 actual=instanceMatrix*vec4(transformed,1.);
   if(progress>0. && distance(actual.xz,cameraPosition.xz)<2.35)transformed.y-=42.;
   if(limb==3.&&bitten>.5)vColor.xyz=vec3(2.,.39,.024);
  `,
      );
  };
  lightField(mat);
  // Give gameplay spectators varied Roman tunic colors and heights instead of uniform grey blobs.
  const survivors = instance(scene, body, mat, 148, (o, i, m) => {
    let a = (tau * i) / 148 + 0.045 * sin(i * 5.2),
      j = 1 + (i % 4);
    o.position.set(sin(a) * (17.28 + j * 1.05), 3.64 + j * 0.57, -cos(a) * (17.28 + j * 1.05));
    o.rotation.y = -a + 0.6 * sin(i * 1.5);
    o.scale.set(0.86 + 0.14 * abs(sin(i * 3.7)), 0.88 + 0.14 * abs(cos(i * 5.1)), 0.88 + 0.12 * abs(sin(i * 2.3)));
    m.setColorAt(i, new T.Color(tunicPalette[(i * 3 + j) % tunicPalette.length]));
  });
  return { clock, crowd, survivors };
}
// Stage environment maps after the first-visible character and shield materials.
// The mandatory maps are local, so installing the offline edition needs no CDN.
const sky = map('sky'),
  sand = map('sand', 6);
let coast;
export function preloadTerrain() {
  if (!coast) {
    const albedo = map('coast-Diffuse', 10);
    const relief = map('coast-nor_gl', 10);
    const arm = map('coast-arm', 10);
    relief.colorSpace = arm.colorSpace = T.NoColorSpace;
    coast = { albedo, relief, arm };
  }
  return coast;
}
export function world(canvas) {
  const probeCanvas = document.createElement('canvas');
  const probe = probeCanvas.getContext('webgl2');
  if (!probe) {
    const hasWebGL1 = !!(probeCanvas.getContext('webgl') || probeCanvas.getContext('experimental-webgl'));
    const err = new Error(
      hasWebGL1
        ? 'Your browser only exposed WebGL 1, but Blood Sands requires WebGL 2. Enable Hardware Acceleration in Chrome/Edge settings or update your graphics driver.'
        : 'WebGL is disabled or unavailable in this browser. Enable Hardware Acceleration in Chrome/Edge settings (chrome://settings/system) and reload.'
    );
    err.code = hasWebGL1 ? 'WEBGL1_ONLY' : 'NO_WEBGL';
    throw err;
  }
  const ext = probe.getExtension('WEBGL_debug_renderer_info');
  const probeGpu = ext ? String(probe.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : '';
  const lowPower = /swiftshader|llvmpipe|mesa|microsoft basic|intel|uhd|iris|hd graphics|radeon\(tm\) graphics|vega [3-8]|mali|adreno|powervr/i.test(probeGpu);
  probe.getExtension('WEBGL_lose_context')?.loseContext();
  const renderer = new T.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: 'high-performance' });
  renderer.outputColorSpace = T.SRGBColorSpace;
  const gl = renderer.getContext(),
    info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
  const software = /swiftshader|llvmpipe|microsoft basic/i.test(gpuName);
  const weakGpu = software || /intel|uhd|iris|hd graphics|radeon\(tm\) graphics|vega [3-8]|mali|adreno|powervr|apple gpu/i.test(gpuName);
  canvas.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
    window.dispatchEvent(new CustomEvent('bloodsands:contextlost'));
  }, false);
  canvas.addEventListener('webglcontextrestored', () => {
    window.dispatchEvent(new CustomEvent('bloodsands:contextrestored'));
  }, false);
  renderer.shadowMap.enabled = !software;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const camera = new T.PerspectiveCamera(49, 1, 0.06, 143),
    scene = new T.Scene();
  scene.background = new T.Color(0x2c1b12);
  // Warm golden-amber sunlit Colosseum haze (replaces flat grey-blue wash)
  scene.fog = new T.FogExp2(0x9b7956, 0.0138);
  const { albedo, relief, arm } = preloadTerrain();
  const cameraFX = cinema(renderer, camera, scene, software);

  // Real PMREMGenerator prefiltered HDRI environment map (Poly Haven kiara_8_sunset, CC0) with sky fallback
  sky.wrapT = T.ClampToEdgeWrapping;
  {
    const pmrem = new T.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const bindFallback = () => {
      if (!sky.image || !sky.image.width) return;
      const envSrc = sky.clone();
      envSrc.image = sky.image;
      envSrc.repeat.set(1, 1);
      envSrc.colorSpace = T.SRGBColorSpace;
      envSrc.mapping = T.EquirectangularReflectionMapping;
      envSrc.needsUpdate = true;
      const envRT = pmrem.fromEquirectangular(envSrc);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 1.1;
      scene.environmentRotation.y = 1.77;
      envSrc.dispose();
      pmrem.dispose();
    };
    const rgbe = new RGBELoader();
    rgbe.load(
      asset('env-sunset-512.hdr'),
      (hdrTex) => {
        hdrTex.mapping = T.EquirectangularReflectionMapping;
        const envRT = pmrem.fromEquirectangular(hdrTex);
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.96;
        scene.environmentRotation.y = 1.77;
        hdrTex.dispose();
        pmrem.dispose();
      },
      undefined,
      () => bindFallback(),
    );
  }
  const skyMesh = mesh(
    scene,
    new T.SphereGeometry(85, 64, 32),
    new T.MeshBasicMaterial({ map: sky, side: T.BackSide, fog: false }),
    0,
    43,
    0,
  );
  skyMesh.castShadow = false;
  skyMesh.userData.noBatch = true;
  skyMesh.rotation.y = 1.77;
  // Moody smoky burnt-amber Colosseum sunset sky matching cover.webp
  skyMesh.material.color.setRGB(1.18, 0.78, 0.48);

  // Real Poly Haven CC0 gravelly_sand scanned PBR arena floor (NO flat orange soup, NO blurry SPQR text!)
  let floor = mesh(
    scene,
    new T.PlaneGeometry(35, 35),
    new T.MeshStandardMaterial({
      map: arenaSand.diff,
      color: 0xb59a7e,
      normalMap: arenaSand.nor,
      normalScale: new T.Vector2(1.42, 1.42),
      roughnessMap: arenaSand.arm,
      aoMap: arenaSand.arm,
      aoMapIntensity: 0.88,
      roughness: 0.96,
      metalness: 0.02,
      envMapIntensity: 0.52,
    }),
    0,
    0,
    0,
  );
  floor.rotation.x = -PI / 2;
  floor.castShadow = false;
  floor.material.onBeforeCompile = (shader) => {
    shader.uniforms.coarse = { value: albedo };
    shader.fragmentShader =
      'uniform sampler2D coarse;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
   vec2 ground=(vMapUv/11.-.5)*35.;
   float rDist=length(ground);
   float edge=smoothstep(8.2,15.85,rDist);
   float wallShadow=smoothstep(13.2,15.95,rDist);
   // Subtle wheel ruts & trampled arena dirt variation (no painted text)
   float ruts=smoothstep(.35,.95,sin(rDist*2.6+sin(atan(ground.y,ground.x)*6.)*.7));
   vec3 macroDirt=texture2D(coarse,ground*.055+vec2(.31,.19)).rgb;
   outgoingLight*=clamp(.64+macroDirt*vec3(1.12,1.04,.94),.48,1.24);
   outgoingLight*=1.-.08*ruts;
   outgoingLight*=mix(vec3(1.06,.98,.90),vec3(.52,.56,.68),edge*.82);
   // Deep grounded AO where sand meets Colosseum wall base.
   outgoingLight*=1.-.44*wallShadow;
   #include <opaque_fragment>
  `,
      );
  };
  for (let i = 0; i < 9; i++) {
    let a = i * 2.41;
    blood(scene, sin(a) * 12, cos(a) * 12, 1 + r() * 2.6);
  }

  // AAA Ryse: Son of Rome / cover.webp high-contrast lighting: deep cool charcoal shadows vs scorching amber sun
  scene.fog = new T.FogExp2(0x1b130f, 0.0115);
  const hemi = new T.HemisphereLight(0x6480a6, 0x54341e, 0.54);
  scene.add(hemi);
  const sun = place(scene, new T.DirectionalLight(0xffb866, 6.2), -18, 9.5, -16);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, bottom: -16, top: 16, near: 0.5, far: 54 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.024;
  sun.shadow.bias = -0.0002;
  sun.shadow.radius = 2.5;
  scene.add(sun.target);
  // Cool steel-blue shadow-side rim light for metallic bronze/steel edge separation
  const rimLight = place(scene, new T.DirectionalLight(0x6b92c8, 0.92), 12, 7, 13);
  // Restrained front-side character fill so enemies remain readable in wall shadows across all weather modes
  const fillLight = place(scene, new T.DirectionalLight(0xd8c8b4, 0.62), 6, 8, 15);

  const { wind, portcullises } = masonry(scene);
  const { clock: crowdTime, crowd, survivors } = audience(scene);
  placeScannedArenaProps(scene);

  // Arena pebbles, weathered wall-base rubble & drifted sand mounds to eliminate the stark wall-to-floor seam.
  let seed = 1443;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const rockMat = lightField(
    new T.MeshStandardMaterial({
      color: 0xbba48c,
      roughness: 0.92,
      metalness: 0.02,
      envMapIntensity: 0.65,
    }),
  );
  const clusters = Array.from({ length: 137 }, () => {
    let angle = tau * rand(),
      dist = rand() ** 0.42 * 15.75;
    return [sin(angle) * dist, cos(angle) * dist, rand() * 0.089 + 0.014];
  });
  for (let variant = 0; variant < 5; variant++) {
    const m = instance(scene, geometry('rock' + variant), rockMat, weakGpu ? 160 : 420, (o, i, m) => {
      const [x, z, scale] = clusters[i % clusters.length];
      const size = scale * (0.12 + rand() ** 4) * (0.52 + 0.72 * ramp(Math.hypot(x, z), 8, 14));
      o.position.set(x + (rand() - 0.5) * 1.82, -0.001, z + (rand() - 0.5) * 1.82);
      o.rotation.set(rand() * 0.4, rand() * tau, 0);
      o.scale.set(size * (0.52 + 0.7 * rand()), size * 0.72, size);
      m.setColorAt(i, new T.Color([0x978672, 0x695c50, 0xd9be93, 0xf2dbb0][i % 4]));
    });
    m.receiveShadow = true;
  }

  // Drifted sand berms along the Colosseum perimeter wall base (skipping the 4 portcullis gates).
  const moundMat = lightField(
    new T.MeshStandardMaterial({
      map: sand,
      color: 0xc9a984,
      normalMap: relief,
      normalScale: new T.Vector2(0.75, 0.75),
      roughness: 0.95,
      metalness: 0.0,
    }),
  );
  const moundGeo = new T.SphereGeometry(1, 14, 8, 0, tau, 0, PI * 0.5);
  const moundSpots = [];
  for (let i = 0; i < 44; i++) {
    const a = (i * tau) / 44 + (rand() - 0.5) * 0.06;
    // Keep clear of the 4 gates at PI/4, 3*PI/4, 5*PI/4, 7*PI/4
    const gateDelta = abs(((a - PI / 4 + tau) % (PI / 2)) - PI / 4);
    if (gateDelta > 0.58) continue;
    moundSpots.push(a);
  }
  const mounds = instance(scene, moundGeo, moundMat, moundSpots.length, (o, i, m) => {
    const a = moundSpots[i];
    const rad = 15.65 + (rand() - 0.5) * 0.35;
    o.position.set(sin(a) * rad, -0.02, -cos(a) * rad);
    o.rotation.y = -a + (rand() - 0.5) * 0.3;
    o.scale.set(1.1 + rand() * 1.15, 0.16 + rand() * 0.2, 0.55 + rand() * 0.45);
    m.setColorAt(i, new T.Color([0xc7a882, 0xb89872, 0xd4b790][i % 3]));
  });
  mounds.receiveShadow = true;

  // Weathered broken masonry blocks & rubble nestled along the arena wall base.
  const rubbleSpots = [];
  for (let i = 0; i < 72; i++) {
    const a = rand() * tau;
    const gateDelta = abs(((a - PI / 4 + tau) % (PI / 2)) - PI / 4);
    if (gateDelta > 0.56) continue;
    rubbleSpots.push(a);
  }
  const rubble = instance(scene, geometry('rock0'), oldStone, rubbleSpots.length, (o, i, m) => {
    const a = rubbleSpots[i];
    const rad = 15.1 + rand() * 0.72;
    const s = 0.08 + rand() * 0.19;
    o.position.set(sin(a) * rad, s * 0.35, -cos(a) * rad);
    o.rotation.set(rand() * 0.6, rand() * tau, rand() * 0.5);
    o.scale.set(s * (0.9 + rand() * 0.9), s * (0.55 + rand() * 0.6), s * (0.8 + rand() * 0.7));
    m.setColorAt(i, new T.Color([0xb79f85, 0x9b846d, 0xcab498, 0x85715d][i % 4]));
  });
  rubble.receiveShadow = true;
  rubble.castShadow = !software;

  lightField(floor.material);

  // Custom GLSL animated volumetric fire + rising dark smoke wisps (ZERO flat orange triangles!)
  const flames = [];
  const fireUniforms = { uTime: { value: 0 } };
  const fireMat = new T.ShaderMaterial({
    uniforms: fireUniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      varying float vPhase;
      attribute float phase;
      void main(){
        vUv=uv;
        vPhase=phase;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vPhase;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
      }
      float fbm(vec2 p){
        float v=0., a=.5;
        for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.05; a*=.5; }
        return v;
      }
      void main(){
        vec2 uv=vUv;
        float t=uTime*3.6+vPhase*17.3;
        float sway=sin(uv.y*5.5-t*1.4)*0.11*uv.y;
        float x=(uv.x-0.5+sway)*2.15;
        float n=fbm(vec2(uv.x*3.6+vPhase, uv.y*4.2-t));
        float shape=1.0 - (x*x)/(0.42*(1.08-uv.y)+0.04) - uv.y*0.82 + (n-0.46)*0.78;
        float mask=smoothstep(0.08, 0.58, shape)*smoothstep(0.0, 0.16, uv.y)*smoothstep(1.0, 0.72, uv.y);
        if(mask<0.01) discard;
        vec3 core=vec3(2.4, 1.95, 1.05);
        vec3 mid=vec3(1.65, 0.62, 0.08);
        vec3 tip=vec3(0.75, 0.10, 0.02);
        vec3 col=mix(tip, mid, smoothstep(0.15, 0.62, shape));
        col=mix(col, core, smoothstep(0.58, 0.95, shape)*(1.-uv.y*0.75));
        gl_FragColor=vec4(col*mask, mask*0.92);
      }
    `,
  });
  function makeFireMesh(w, h, phaseVal) {
    const g = new T.Group();
    for (const rotY of [0, PI / 3, (2 * PI) / 3]) {
      const geo = new T.PlaneGeometry(w, h);
      const ph = new Float32Array(geo.attributes.position.count).fill(phaseVal);
      geo.setAttribute('phase', new T.BufferAttribute(ph, 1));
      const m = new T.Mesh(geo, fireMat);
      m.rotation.y = rotY;
      g.add(m);
    }
    return g;
  }

  // Dark rising smoke wisps for braziers & burning upper Colosseum arches (matching cover.webp!)
  const smokeTex = canvasTex(128, (c, n) => {
    const g = c.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(18,14,12,0.58)');
    g.addColorStop(0.5, 'rgba(24,18,15,0.28)');
    g.addColorStop(1, 'rgba(18,14,12,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, n, n);
  });
  const smokeSprites = [];

  const torchPositions = [];
  for (let j = 0; j < 16; j++) {
    let t = ((j + 0.5) * tau) / 16,
      x = sin(t) * 15.53,
      z = cos(t) * 15.53;
    torchPositions.push(new T.Vector3(x, 2.95, z));
    let p = group(scene, x, 0, z);
    cyl(p, iron, 0, 1.75, 0, 0.088, 0.11, 1.45, 8);
    cyl(p, iron, 0, 2.43, 0, 0.30, 0.13, 0.42, 10);
    cyl(p, brass, 0, 2.62, 0, 0.315, 0.315, 0.045, 10);
    const fMesh = place(p, makeFireMesh(0.76, 1.05, j * 0.63), 0, 3.06, 0);
    const halo = glow(p, -x * 0.02, 2.92, -z * 0.02, 1.9, 0xff7422, 0.28);
    flames.push([fMesh, halo]);
    // Rising dark smoke wisp above every other brazier
    if (j % 2 === 0) {
      const sm = new T.Sprite(new T.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0.42, depthWrite: false }));
      sm.position.set(x, 3.9, z);
      sm.scale.setScalar(1.65);
      scene.add(sm);
      smokeSprites.push({ sp: sm, bx: x, by: 3.7, bz: z, ph: j * 0.71, rise: 2.2, baseScale: 1.5 });
    }
  }

  // Dramatic burning fires & billowing dark smoke plumes from upper Colosseum arches (cover.webp!)
  for (let k = 0; k < 6; k++) {
    const a = (k * tau) / 6 + 0.38;
    const fx = sin(a) * 23.2,
      fz = -cos(a) * 23.2,
      fy = k % 2 === 0 ? 7.6 : 12.1;
    const bigFire = place(scene, makeFireMesh(1.9, 2.7, k * 1.37 + 5), fx, fy + 1.1, fz);
    const bigHalo = glow(scene, fx, fy + 0.9, fz, 4.6, 0xff6818, 0.36);
    flames.push([bigFire, bigHalo]);
    for (let s = 0; s < 2; s++) {
      const sm = new T.Sprite(new T.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0.54, depthWrite: false }));
      sm.position.set(fx, fy + 2.5 + s * 2.2, fz);
      sm.scale.setScalar(4.2 + s * 1.8);
      scene.add(sm);
      smokeSprites.push({ sp: sm, bx: fx, by: fy + 2.1, bz: fz, ph: k * 0.53 + s * 0.5, rise: 5.5, baseScale: 3.8 });
    }
  }

  // Soft drifting warm atmospheric dust/smoke haze across upper Colosseum arches & spectator tiers
  const hazeTex = canvasTex(128, (c, n) => {
    const g = c.createRadialGradient(64, 64, 6, 64, 64, 62);
    g.addColorStop(0, 'rgba(138,104,74,0.34)');
    g.addColorStop(0.5, 'rgba(92,68,48,0.16)');
    g.addColorStop(1, 'rgba(54,40,30,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, n, n);
  });
  for (let h = 0; h < 14; h++) {
    const ang = (h * tau) / 14 + 0.19;
    const rad = 18.8 + (h % 3) * 1.1;
    const hx = sin(ang) * rad,
      hz = -cos(ang) * rad,
      hy = 6.2 + (h % 3) * 1.45;
    const hm = new T.Sprite(
      new T.SpriteMaterial({
        map: hazeTex,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      }),
    );
    hm.position.set(hx, hy, hz);
    hm.scale.set(8.5 + (h % 3) * 2.2, 4.2 + (h % 2) * 1.2, 1);
    scene.add(hm);
    smokeSprites.push({
      sp: hm,
      bx: hx,
      by: hy,
      bz: hz,
      ph: h * 0.37,
      rise: 1.4,
      baseScale: 7.4 + (h % 3) * 1.6,
      isHaze: true,
    });
  }

  // Grounded Roman battle debris: fallen weathered bronze shields & broken wooden spears on the sand
  const spearWoodMat = lightField(new T.MeshStandardMaterial({ color: 0x3f2818, roughness: 0.92, metalness: 0.02 }));
  const fallenShieldMat = makeRomanArmorMat(0x5d3d28, 0.62, 0.54);
  for (let d = 0; d < 10; d++) {
    const a = d * 0.628 + 0.25;
    const rad = 11.4 + (d % 3) * 1.35;
    const dx = sin(a) * rad, dz = cos(a) * rad;
    if (d % 2 === 0) {
      // Fallen battered bronze gladiator shield half-buried in sand
      const sh = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.04, 18), fallenShieldMat);
      sh.position.set(dx, 0.025, dz);
      sh.rotation.set(0.14 * sin(d), a, 0.12 * cos(d));
      sh.castShadow = sh.receiveShadow = true;
      scene.add(sh);
    } else {
      // Broken wooden Roman spear with iron tip
      const sp = group(scene, dx, 0.035, dz);
      sp.rotation.set(0.04, a + 1.1, PI / 2 - 0.03);
      cyl(sp, spearWoodMat, 0, 0, 0, 0.022, 0.025, 1.65, 7);
      const tip = new T.Mesh(new T.ConeGeometry(0.042, 0.22, 6), iron);
      tip.position.y = 0.92;
      tip.castShadow = true;
      sp.add(tip);
    }
  }

  // Warm flickering local PointLights placed around the arena rim for warm masonry bounce (2 on SW, 4 on HW)
  const torchLights = [];
  const torchLightCount = software ? 2 : 4;
  for (let k = 0; k < torchLightCount; k++) {
    const pl = new T.PointLight(0xff7d2c, 4.2, 13.5, 1.8);
    scene.add(pl);
    torchLights.push(pl);
  }

  // Rising glowing torch embers
  const emberCount = software ? 64 : 160;
  const emberBase = new Float32Array(emberCount * 4); // x, z, phase, speed
  const emberPos = new Float32Array(emberCount * 3);
  for (let i = 0; i < emberCount; i++) {
    const tp = torchPositions[i % torchPositions.length];
    emberBase[i * 4] = tp.x + (r() - 0.5) * 0.35;
    emberBase[i * 4 + 1] = tp.z + (r() - 0.5) * 0.35;
    emberBase[i * 4 + 2] = r();
    emberBase[i * 4 + 3] = 0.22 + r() * 0.26;
  }
  const emberGeo = new T.BufferGeometry();
  emberGeo.setAttribute('position', new T.BufferAttribute(emberPos, 3));
  const embers = place(
    scene,
    new T.Points(
      emberGeo,
      new T.PointsMaterial({
        size: 0.068,
        color: 0xffa63d,
        transparent: true,
        opacity: 0.85,
        map: soft,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
  );
  embers.frustumCulled = false;

  const dust = new T.BufferGeometry(),
    ps = [];
  for (let i = 0; i < 960; i++) ps.push(r() * 32 - 16, r() * 14, r() * 32 - 16);
  dust.setAttribute('position', new T.Float32BufferAttribute(ps, 3));
  const specks = place(
    scene,
    new T.Points(
      dust,
      new T.PointsMaterial({
        size: 0.042,
        color: 0xffdca0,
        transparent: true,
        opacity: 0.72,
        map: soft,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
  );


  // Slanted volumetric sunbeam shafts cutting diagonally from upper Colosseum sun-side arches
  const beamMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: {
      uColor: { value: new T.Color(0xffc97a) },
      uOpacity: { value: 0.11 },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      void main() {
        float dx = (vUv.x - 0.5) * 2.0;
        float edge = exp(-dx * dx * 4.5);
        float vertical = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.2, vUv.y);
        float shimmer = 0.9 + 0.1 * sin(vUv.x * 9.0 + uTime * 0.4);
        float a = edge * vertical * shimmer * uOpacity;
        gl_FragColor = vec4(uColor, a);
      }
    `,
  });
  const beams = [];
  for (let i = 0; i < 4; i++) {
    const bm = new T.Mesh(new T.PlaneGeometry(4.2, 13.5), beamMat);
    bm.position.set(-12.5 + i * 3.8, 12.6, -12.8 + i * 1.8);
    bm.rotation.set(0.32, 0.72, -0.54);
    bm.renderOrder = 3;
    bm.castShadow = false;
    scene.add(bm);
    beams.push(bm);
  }

  // 3 Switchable Atmosphere / Weather Presets
  const weatherNames = ['Golden Hour', 'Blood Dusk', 'Ash Storm'];
  const weatherPresets = [
    {
      // 0: Golden Hour (signature half-lit Colosseum scorching sun vs cool charcoal shadow)
      sky: new T.Color(1.18, 0.78, 0.48),
      sunColor: new T.Color(0xffbd70),
      sunInt: 6.4,
      rimColor: new T.Color(0x78a0d6),
      rimInt: 1.12,
      fillColor: new T.Color(0xe4d4be),
      fillInt: 0.82,
      hemiSky: new T.Color(0x7e9ac0),
      hemiGround: new T.Color(0x765034),
      hemiInt: 0.90,
      fogColor: new T.Color(0x1b130f),
      fogDensity: 0.0115,
      torchInt: 3.8,
      torchDist: 14,
      beamColor: new T.Color(0xffc97a),
      beamOp: 0.055,
      speckColor: new T.Color(0xffdca0),
      speckSize: 0.045,
      speckOp: 0.72,
      emberColor: new T.Color(0xffa63d),
      emberOp: 0.85,
      windSpeed: 1.0,
    },
    {
      // 1: Blood Dusk (dramatic crimson-amber twilight with clear hero/enemy/sand separation)
      sky: new T.Color(1.22, 0.56, 0.42),
      sunColor: new T.Color(0xff9460),
      sunInt: 5.5,
      rimColor: new T.Color(0x90a4e8),
      rimInt: 1.58,
      fillColor: new T.Color(0xedd2bc),
      fillInt: 1.08,
      hemiSky: new T.Color(0x9c7c9e),
      hemiGround: new T.Color(0x7e4f3e),
      hemiInt: 1.08,
      fogColor: new T.Color(0x2c181a),
      fogDensity: 0.0115,
      torchInt: 8.6,
      torchDist: 19,
      beamColor: new T.Color(0xff5c30),
      beamOp: 0.04,
      speckColor: new T.Color(0xff6b38),
      speckSize: 0.056,
      speckOp: 0.86,
      emberColor: new T.Color(0xff4a14),
      emberOp: 0.98,
      windSpeed: 1.35,
    },
    {
      // 2: Ash Storm (moody smoky overcast slate, crisp readability in drifting ash & embers)
      sky: new T.Color(0.62, 0.68, 0.74),
      sunColor: new T.Color(0xd2dde8),
      sunInt: 3.9,
      rimColor: new T.Color(0xa0c4e8),
      rimInt: 1.42,
      fillColor: new T.Color(0xc8d8e8),
      fillInt: 0.98,
      hemiSky: new T.Color(0x8ea0b6),
      hemiGround: new T.Color(0x56514d),
      hemiInt: 1.10,
      fogColor: new T.Color(0x252a30),
      fogDensity: 0.0162,
      torchInt: 6.4,
      torchDist: 16,
      beamColor: new T.Color(0xb8c6d4),
      beamOp: 0.025,
      speckColor: new T.Color(0xd8d4cc),
      speckSize: 0.082,
      speckOp: 0.92,
      emberColor: new T.Color(0xff8430),
      emberOp: 0.92,
      windSpeed: 2.35,
    },
  ];
  let weatherIdx = 0;
  let weatherTorchInt = 3.8;
  let weatherWind = 1.0;
  let gateLift = 0;
  let targetGateLift = 0;
  function setWeather(idx, immediate = false) {
    weatherIdx = ((idx % weatherPresets.length) + weatherPresets.length) % weatherPresets.length;
    if (immediate) applyWeather(1);
    return weatherNames[weatherIdx];
  }
  function getWeather() {
    return { index: weatherIdx, name: weatherNames[weatherIdx] };
  }
  function setGateLift(lift, immediate = false) {
    targetGateLift = min(1, max(0, lift));
    if (immediate) {
      gateLift = targetGateLift;
      for (const g of portcullises) g.position.y = gateLift * 2.95;
    }
  }
  function applyWeather(k) {
    const p = weatherPresets[weatherIdx];
    skyMesh.material.color.lerp(p.sky, k);
    sun.color.lerp(p.sunColor, k);
    sun.intensity = mix(sun.intensity, p.sunInt, k);
    rimLight.color.lerp(p.rimColor, k);
    rimLight.intensity = mix(rimLight.intensity, p.rimInt, k);
    fillLight.color.lerp(p.fillColor, k);
    fillLight.intensity = mix(fillLight.intensity, p.fillInt, k);
    hemi.color.lerp(p.hemiSky, k);
    hemi.groundColor.lerp(p.hemiGround, k);
    hemi.intensity = mix(hemi.intensity, p.hemiInt, k);
    scene.fog.color.lerp(p.fogColor, k);
    scene.fog.density = mix(scene.fog.density, p.fogDensity, k);
    weatherTorchInt = mix(weatherTorchInt, p.torchInt, k);
    for (const pl of torchLights) pl.distance = mix(pl.distance, p.torchDist, k);
    beamMat.uniforms.uColor.value.lerp(p.beamColor, k);
    beamMat.uniforms.uOpacity.value = mix(beamMat.uniforms.uOpacity.value, p.beamOp, k);
    specks.material.color.lerp(p.speckColor, k);
    specks.material.size = mix(specks.material.size, p.speckSize, k);
    specks.material.opacity = mix(specks.material.opacity, p.speckOp, k);
    embers.material.color.lerp(p.emberColor, k);
    embers.material.opacity = mix(embers.material.opacity, p.emberOp, k);
    weatherWind = mix(weatherWind, p.windSpeed, k);
  }

  function render(t, focus) {
    applyWeather(0.08);
    beamMat.uniforms.uTime.value = t;
    if (abs(gateLift - targetGateLift) > 0.001) {
      gateLift = mix(gateLift, targetGateLift, 0.16);
      for (const g of portcullises) g.position.y = gateLift * 2.95;
    }
    wind.value = crowdTime.value = t;
    crowd.visible = t < INTRO_LENGTH;
    for (const section of crowd.children) section.frustumCulled = t < 33.5;
    // The remaining spectators huddle behind the parapet. Only the actors in the wave are attackable.
    survivors.visible = t >= INTRO_LENGTH;
    if (window.__bloodSandsZombieLod === 2) applyLowGlowBudget(true);

    specks.position.set(sin(t * 0.31 * weatherWind) * (2.0 * weatherWind), sin(t * weatherWind) * 0.45, cos(t * 0.4 * weatherWind) * weatherWind);
    fireUniforms.uTime.value = t;
    flames.forEach(([f, g], i) => {
      const flick = 0.98 + 0.14 * sin(t * 16 + i * 6) + 0.07 * sin(t * 29 + i * 2.3);
      f.scale.y = flick;
      g.material.opacity = 0.22 + flick * 0.11;
    });
    for (let i = 0; i < smokeSprites.length; i++) {
      const s = smokeSprites[i];
      if (s.isHaze) {
        const drift = t * 0.14 * weatherWind + s.ph * 6.28;
        s.sp.position.set(
          s.bx + sin(drift) * 1.8,
          s.by + sin(drift * 0.7) * 0.55,
          s.bz + cos(drift * 0.85) * 1.5,
        );
        s.sp.scale.set(s.baseScale * (1.05 + 0.12 * sin(drift)), s.baseScale * 0.48, 1);
        s.sp.material.opacity = (weatherWind > 1.4 ? 0.42 : 0.28) + 0.06 * sin(drift * 1.3);
      } else {
        const life = (t * 0.16 + s.ph) % 1;
        s.sp.position.set(s.bx + sin(t * 0.9 + i) * 0.55 * life, s.by + life * s.rise, s.bz + cos(t * 0.8 + i) * 0.45 * life);
        s.sp.scale.setScalar(s.baseScale * (0.65 + life * 1.15));
        s.sp.material.opacity = Math.sin(life * PI) * 0.52;
      }
    }

    // Place the 4 warm torch PointLights at the 4 torches closest to the camera's look target
    if (torchLights.length) {
      const sorted = torchPositions
        .map((tp, idx) => ({ tp, idx, d: tp.distanceToSquared(focus) }))
        .sort((a, b) => a.d - b.d);
      for (let k = 0; k < torchLights.length; k++) {
        const { tp, idx } = sorted[k];
        const pl = torchLights[k];
        pl.position.set(tp.x * 0.94, 3.05, tp.z * 0.94);
        pl.intensity = weatherTorchInt + (weatherTorchInt * 0.32) * sin(t * 19 + idx * 4.7) + (weatherTorchInt * 0.15) * sin(t * 37 + idx);
      }
    }

    // Animate rising torch embers
    const ep = emberGeo.attributes.position.array;
    for (let i = 0; i < emberCount; i++) {
      const bx = emberBase[i * 4],
        bz = emberBase[i * 4 + 1],
        ph = emberBase[i * 4 + 2],
        sp = emberBase[i * 4 + 3];
      const life = (t * sp + ph) % 1;
      ep[i * 3] = bx + sin(t * 3.1 + i) * 0.22 * life;
      ep[i * 3 + 1] = 2.85 + life * 2.4;
      ep[i * 3 + 2] = bz + cos(t * 2.7 + i * 1.3) * 0.22 * life;
    }
    emberGeo.attributes.position.needsUpdate = true;

    skyMesh.position.y = camera.position.y;
    skyMesh.position.x = camera.position.x;
    skyMesh.position.z = camera.position.z;
    sun.target.position.copy(focus);
    sun.position.set(focus.x - 18, 9.5, focus.z - 16);
    cameraFX.render(t);
  }
  let quality = software ? 0.72 : weakGpu ? 0.85 : 1;
  let maxDpr = weakGpu ? 1.0 : 1.5;
  function size(q = quality, dprCap = maxDpr) {
    quality = q;
    maxDpr = dprCap;
    camera.aspect = innerWidth / innerHeight;
    renderer.setPixelRatio(
      min(software ? 1 : devicePixelRatio, maxDpr, Math.sqrt(3200000 / max(1, innerWidth * innerHeight))) * q,
    );
    renderer.setSize(innerWidth, innerHeight, false);
    camera.updateProjectionMatrix();
  }
  function applyLowGlowBudget(low) {
    const torches = [];
    scene.traverse((o) => {
      if (!o.isSprite) return;
      const hex = o.material && o.material.color ? o.material.color.getHexString() : '';
      if (hex === 'ff7422' && o.scale.x > 1.5 && o.scale.x < 2.4) torches.push(o);
      else if (hex === 'ffaa44' && o.scale.x < 1.2) {
        if (o.userData.glowBaseVisible == null) o.userData.glowBaseVisible = o.visible;
        o.visible = low ? false : o.userData.glowBaseVisible;
      }
    });
    torches.forEach((o, i) => {
      if (o.userData.glowBaseVisible == null) o.userData.glowBaseVisible = o.visible;
      o.visible = low ? i < 6 : o.userData.glowBaseVisible;
    });
    scene.traverse((o) => {
      if (!o.isSprite) return;
      const hex = o.material && o.material.color ? o.material.color.getHexString() : '';
      if (hex === 'ff6818' || hex === 'ffa71a') {
        if (o.userData.glowBaseVisible == null) o.userData.glowBaseVisible = o.visible;
        o.visible = low ? false : o.userData.glowBaseVisible;
      }
    });
  }
  function setQualityTier(tier) {
    const low = tier === 'low';
    const med = tier === 'medium';
    if (typeof window !== 'undefined') window.__bloodSandsZombieLod = low ? 2 : med ? 1 : 0;
    cameraFX.setTier(low ? 0 : med ? 1 : 2);
    renderer.shadowMap.enabled = !software && !low;
    if (renderer.shadowMap.enabled) {
      const smSize = med ? 1024 : 2048;
      if (sun.shadow.mapSize.x !== smSize) {
        sun.shadow.mapSize.set(smSize, smSize);
        if (sun.shadow.map) {
          sun.shadow.map.dispose();
          sun.shadow.map = null;
        }
      }
      renderer.shadowMap.needsUpdate = true;
    }
    for (const bm of beams) bm.visible = !low;
    crowd.visible = !low;
    survivors.count = low ? 12 : med ? 96 : 148;
    specks.visible = !low;
    embers.visible = !low;
    for (const s of smokeSprites) s.sp.visible = !low;
    applyLowGlowBudget(low);
    applyLowPropBudget(scene, low);
    if (low) size(software ? 0.72 : 0.88, 1.0);
    else if (med) size(0.90, 1.25);
    else size(1.0, 1.5);
  }
  size();
  addEventListener('resize', () => size());
  return { scene, camera, render, size, setQualityTier, renderer, software, weakGpu, gpuName, mask: soft, still: cameraFX.still, setWeather, getWeather, setGateLift, weatherNames };
}


function placeScannedArenaProps(scene) {
  const propLoads = [];
  const prep = (gltf, targetH) => {
    const src = gltf.scene;
    src.updateMatrixWorld(true);
    const b0 = new T.Box3().setFromObject(src);
    const sz = new T.Vector3();
    b0.getSize(sz);
    const sc = targetH / max(0.001, sz.y);
    return { src, sc, minY: b0.min.y * sc };
  };

  // 1. Roman Marble Busts (Poly Haven marble_bust_01) on stone pedestals flanking the 4 gates
  propLoads.push(loadGLB('prop-bust.glb')
    .then((gltf) => {
      const { src, sc, minY } = prep(gltf, 0.92);
      for (let i = 0; i < 4; i++) {
        const gateA = (i * PI) / 2 + PI / 4;
        for (const side of [-1, 1]) {
          const a = gateA + side * 0.175;
          const rad = 15.58;
          const px = sin(a) * rad,
            pz = -cos(a) * rad;
          const ped = group(scene, px, 0, pz);
          ped.rotation.y = -a + PI; // face inward toward arena center
          // Carved travertine plinth (dedicated non-vertexColor clone of oldStone so lighting is warm & crisp)
          if (!scene.userData.pedMat) {
            const pm = oldStone.clone();
            pm.vertexColors = false;
            pm.color = new T.Color(0xd2baa0);
            pm.needsUpdate = true;
            scene.userData.pedMat = pm;
          }
          const pm = scene.userData.pedMat;
          mesh(ped, new T.BoxGeometry(0.78, 0.16, 0.78), pm, 0, 0.08, 0);
          mesh(ped, new T.BoxGeometry(0.62, 1.12, 0.62), pm, 0, 0.72, 0);
          mesh(ped, new T.BoxGeometry(0.76, 0.14, 0.76), pm, 0, 1.35, 0);
          const bust = src.clone(true);
          bust.scale.setScalar(sc);
          bust.position.y = 1.42 - minY;
          bust.traverse((o) => {
            if (o.isMesh) {
              o.castShadow = true;
              o.receiveShadow = true;
            }
          });
          ped.add(bust);
        }
      }
    })
    .catch((e) => console.error('prop-bust load error:', e)));

  // 2. Antique Iron Lanterns (Poly Haven Lantern_01) beside the 4 gates with warm glow
  propLoads.push(loadGLB('prop-lantern.glb')
    .then((gltf) => {
      const { src, sc, minY } = prep(gltf, 0.62);
      for (let i = 0; i < 4; i++) {
        const gateA = (i * PI) / 2 + PI / 4;
        for (const side of [-1, 1]) {
          const a = gateA + side * 0.225;
          const rad = 15.62;
          const px = sin(a) * rad,
            pz = -cos(a) * rad;
          const post = group(scene, px, 0, pz);
          post.rotation.y = -a + PI;
          const lant = src.clone(true);
          lant.scale.setScalar(sc);
          lant.position.y = 0.02 - minY;
          lant.traverse((o) => {
            if (o.isMesh) {
              o.castShadow = true;
              o.receiveShadow = true;
            }
          });
          post.add(lant);
          glow(post, 0, 0.34, 0, 0.95, 0xffaa44, 0.62);
        }
      }
    })
    .catch((e) => console.error('prop-lantern load error:', e)));

  // 3. Photogrammetry-scanned Stone Boulders (Poly Haven boulder_01) along the wall-to-sand seam
  propLoads.push(loadGLB('prop-boulder.glb')
    .then((gltf) => {
      const { src, sc, minY } = prep(gltf, 0.78);
      let bSeed = 9137;
      const br = () => (bSeed = (Math.imul(bSeed, 1664525) + 1013904223) >>> 0) / 4294967296;
      for (let i = 0; i < 16; i++) {
        const a = (i * tau) / 16 + (br() - 0.5) * 0.08;
        const gateDelta = abs(((a - PI / 4 + tau) % (PI / 2)) - PI / 4);
        if (gateDelta > 0.5) continue; // keep gate lanes clear
        const rad = 15.55 + (br() - 0.5) * 0.25;
        const b = src.clone(true);
        const k = 0.72 + br() * 0.62;
        b.scale.set(sc * k * (0.9 + br() * 0.3), sc * k * (0.7 + br() * 0.3), sc * k);
        b.position.set(sin(a) * rad, -0.14 - minY * k * 0.7, -cos(a) * rad);
        b.rotation.set((br() - 0.5) * 0.25, br() * tau, (br() - 0.5) * 0.25);
        b.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = true;
            o.receiveShadow = true;
          }
        });
        scene.add(b);
      }
    })
    .catch((e) => console.error('prop-boulder load error:', e)));
  Promise.allSettled(propLoads).then(() => {
    setTimeout(() => {
      try {
        scene.updateMatrixWorld(true);
        const excluded = new Set();
        scene.traverse((o) => {
          if (o.userData && (o.userData.noBatch || o.userData.actor)) excluded.add(o);
        });
        batchStaticScene(scene, excluded);
        instanceRepeatedProps(scene, ['marble_bust_01', 'Lantern_01', 'Lantern_01_glass', 'boulder_01']);
        prepareLowPropLods(scene).then(() => {
          const lowNow = window.__bloodSandsZombieLod === 2;
          applyLowPropBudget(scene, lowNow);
          applyLowGlowBudget(lowNow);
        }).catch((err) => console.warn('low prop lod skipped', err));
        applyLowGlowBudget(window.__bloodSandsZombieLod === 2);
        if (typeof window !== 'undefined') window.__bloodSandsBatch = batchStats();
      } catch (err) {
        console.warn('static batch skipped', err);
      }
    }, 0);
  });
}
