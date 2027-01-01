import * as T from 'three';
import { A } from './assets';
import { SLOTS, TEXW } from './anim';
import * as G from './glsl';
const { sin, cos, min, max, PI, random, atan2 } = Math;

const canvasTex = (w, h, paint) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  return t;
};
const rng = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
function decalAtlas() {
  return canvasTex(1024, 256, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    const r = rng(77);
    const dot = (x, y, s, a) => {
      const q = g.createRadialGradient(x, y, 0, x, y, s);
      q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(0.72, `rgba(255,255,255,${a * 0.85})`); q.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = q; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    };
    for (let k = 0; k < 2; k++) {
      g.save(); g.beginPath(); g.rect(k * 256, 0, 256, 256); g.clip();
      const cx = k * 256 + 128;
      for (let i = 0; i < (k ? 9 : 26); i++) { const a = r() * 7, d = r() * (k ? 22 : 46); dot(cx + cos(a) * d, 128 + sin(a) * d, 12 + r() * (k ? 16 : 30), 0.75); }
      for (let i = 0; i < 90; i++) { // flung droplets and streaks
        const a = k ? -0.6 + r() * 1.2 : r() * 7, d = 40 + r() * r() * 84, s = 1.2 + r() * 5 * (1 - d / 150);
        for (let j = 0; j < 4; j++) dot(cx + cos(a) * (d - j * s), 128 + sin(a) * (d - j * s), s, 0.7);
      }
      g.restore();
    }
    // bare footprint
    g.save(); g.translate(640, 128); g.filter = 'blur(5px)'; g.fillStyle = '#fff';
    g.beginPath(); g.ellipse(0, 52, 24, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(6, 0, 16, 46, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(-2, -46, 33, 30, 0.2, 0, 7); g.fill();
    for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-28 + i * 14, -86 + i * i * 1.6, 9 - i * 0.7, 0, 7); g.fill(); }
    g.restore();
    const q = g.createRadialGradient(896, 128, 0, 896, 128, 126);
    q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.35, 'rgba(255,255,255,.62)'); q.addColorStop(0.7, 'rgba(255,255,255,.16)'); q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q; g.fillRect(768, 0, 256, 256);
  });
}
function fxAtlas() {
  return canvasTex(256, 128, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 256, 128);
    let q = g.createRadialGradient(64, 64, 0, 64, 64, 60);
    q.addColorStop(0, '#fff'); q.addColorStop(0.45, '#ddd'); q.addColorStop(1, '#000');
    g.fillStyle = q; g.fillRect(0, 0, 128, 128);
    const r = rng(5);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 46; i++) {
      const a = r() * 7, d = r() * 30, s = 10 + r() * 20, x = 192 + cos(a) * d, y = 64 + sin(a) * d;
      q = g.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, 'rgba(255,255,255,.13)'); q.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = q; g.fillRect(128, 0, 128, 128);
    }
  });
}

export const TIERS = {
  low: { aniso: 3, ratio: 1, cap: 1280 * 720, shadow: 1024, taps: 1, soft: 1, crowd: 2200, lod0: 0, motes: 110, post: 0 },
  medium: { aniso: 4, ratio: 1, cap: 1600 * 900, shadow: 1536, taps: 5, soft: 2.2, crowd: 3200, lod0: 6, motes: 260, post: 1, vol: 8, ao: 0, samples: 4 },
  high: { aniso: 8, ratio: 1.5, cap: 2560 * 1440, shadow: 2048, taps: 10, soft: 2.6, crowd: 3600, lod0: 18, motes: 420, post: 1, vol: 18, ao: 9, samples: 4 },
};
export const WEATHER = [
  { name: 'Golden Hour', sun: [1.5, 1.25, 0.96], ind: [0.84, 0.86, 0.92], sky: [1, 1, 1], haze: [0.5, 0.43, 0.36, 0.0035], expo: 1.55, vol: 1 },
  { name: 'Dusk', sun: [1.3, 0.7, 0.38], ind: [0.52, 0.52, 0.74], sky: [0.95, 0.56, 0.48], haze: [0.36, 0.2, 0.16, 0.0065], expo: 1.55, vol: 1.5 },
  { name: 'Ash', sun: [0.4, 0.34, 0.28], ind: [0.66, 0.66, 0.7], sky: [0.52, 0.5, 0.5], haze: [0.3, 0.27, 0.25, 0.017], expo: 1.6, vol: 1.1 },
];

export function createRenderer(canvas, tierName) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' });
  gl.outputColorSpace = T.LinearSRGBColorSpace; // shaders write display-ready colour themselves
  gl.autoClear = false;
  gl.info.autoReset = false;
  const cam = new T.PerspectiveCamera(55, 1, 0.12, 260);
  const scene = new T.Scene(), shadowScene = new T.Scene();
  scene.matrixWorldAutoUpdate = shadowScene.matrixWorldAutoUpdate = false;
  const sun = new T.Vector3(...A.bin.arena.meta.sun).normalize();
  const V3 = (a) => new T.Vector3(...a);
  const U = {
    uSun: { value: sun }, uSunCol: { value: V3(WEATHER[0].sun) }, uIndCol: { value: V3(WEATHER[0].ind) }, uHaze: { value: new T.Vector4(...WEATHER[0].haze) },
    uDirect: { value: 1 }, uExpo: { value: 1.5 }, uTime: { value: 0 }, tL0: { value: A.tex.lm_floor }, tS0: { value: A.tex.sun_floor },
    tSh: { value: null }, uShM: { value: new T.Matrix4() }, uShP: { value: new T.Vector3() },
  };
  const ENVU = { tEnv: { value: A.env.tex }, uSH: { value: A.env.sh } };
  const mat = (v, f, u = {}, o = {}) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: G.COMMON + v, fragmentShader: G.COMMON + G.COMMON_F + f, uniforms: { ...U, ...u }, ...o });
  const add = (geo, m, order = 0, s = scene) => {
    const o = new T.Mesh(geo, m);
    o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = order;
    s.add(o);
    return o;
  };
  const aniso = min(8, gl.capabilities.getMaxAnisotropy()), arenaMats = [], arenaTex = new Set();

  // ---------------------------------------------------------------- arena
  const AR = A.bin.arena, spec = {
    floor: ['sand', [1.0, 0.9, 0.76], [0.95, 1.15]], podium: ['podium', [1.02, 0.94, 0.84], [0.78, 1.25]], marble: ['marble', [0.98, 0.93, 0.86], [0.42, 0.8]], seat: ['seat', [0.94, 0.86, 0.75], [0.9, 1]],
    red: ['red', [1, 1, 1], [0.85, 1]], wood: ['wood', [1, 1, 1], [0.8, 1]], metal: ['metal', [0.75, 0.7, 0.66], [0.5, 1]], cloth: ['seat', [1, 1, 1], [1, 1]],
  };
  const attr = (a, n, norm) => new T.BufferAttribute(a, n, norm);
  for (const [name, [tx, tint, m]] of Object.entries(spec)) {
    const d = AR.meshes[name];
    if (!d) continue;
    const g = new T.BufferGeometry();
    g.setAttribute('position', attr(d.p, 3, true));
    g.setAttribute('normal', attr(d.n, 3, true));
    g.setAttribute('uv', attr(d.u0, 2, !(d.u0 instanceof Float32Array)));
    if (d.u1) g.setAttribute('uv1', attr(d.u1, 2, true));
    g.setIndex(attr(d.i, 1));
    for (const s of ['_d', '_n']) arenaTex.add(A.tex[tx + s]);
    const mm = mat(G.ARENA_V, G.ARENA_F, { uPS: { value: d.s }, tD: { value: A.tex[tx + '_d'] }, tN: { value: A.tex[tx + '_n'] }, tL: { value: A.tex.lm_atlas }, tS: { value: A.tex.sun_atlas }, uTint: { value: V3(tint) }, uMat: { value: new T.Vector2(...m) } }, { side: T.DoubleSide });
    if (name === 'floor') mm.defines = { FLOOR: 1 };
    if (name === 'cloth') mm.defines = { CLOTH: 1 };
    arenaMats.push(mm);
    add(g, mm, name === 'floor' ? 3 : 2);
  }
  // ---------------------------------------------------------------- sky
  {
    const g = new T.SphereGeometry(1, 24, 12);
    // align the photographed sun with the baked sun
    const ang = Math.atan2(-sun.z, -sun.x), want = (0.59497 - 0.5) * 2 * PI;
    add(g, mat(G.SKY_V, G.SKY_F, { tK: { value: A.tex.sky }, uRot: { value: want - ang }, uSkyCol: { value: V3([1, 1, 1]) } }, { side: T.BackSide, depthWrite: false, depthFunc: T.LessEqualDepth }), 5);
    U.uSkyCol = scene.children.at(-1).material.uniforms.uSkyCol;
  }
  const quad = () => {
    const g = new T.InstancedBufferGeometry();
    g.setAttribute('position', attr(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    return g;
  };
  const inst = (g, name, n, count, dyn) => {
    const a = new T.InstancedBufferAttribute(new Float32Array(n * count), n);
    if (dyn) a.setUsage(T.DynamicDrawUsage);
    g.setAttribute(name, a);
    return a;
  };
  // ---------------------------------------------------------------- crowd: 3,600 spectators, one draw call
  const uCheer = { value: 0.2 };
  let crowd;
  {
    const g = quad(), r = rng(4242), list = [], M = AR.meta;
    M.rows.forEach(([rad, y], i) => {
      const n = Math.floor((2 * PI * rad) / 0.68);
      for (let k = 0; k < n; k++) {
        const a = ((k + r() * 0.5) / n) * 2 * PI, aisle = ((a / (2 * PI)) * M.NP) % 2;
        if (min(aisle, 2 - aisle) < 0.13 || r() < 0.1 + 0.2 * (i > 9)) continue;
        list.push([a, rad + (r() - 0.5) * 0.16, y, M.rowv[i], r(), r() < 0.55 ? 0 : 1, Math.floor(r() * 4), 0.92 + r() * 0.14]);
      }
    });
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    const a = inst(g, 'iA', 4, list.length), b = inst(g, 'iB', 4, list.length);
    list.forEach((l, i) => { a.array.set(l.slice(0, 4), i * 4); b.array.set(l.slice(4), i * 4); });
    crowd = add(g, mat(G.CROWD_V, G.CROWD_F, { tD: { value: A.tex.crowd }, tL: { value: A.tex.lm_atlas }, tS: { value: A.tex.sun_atlas }, uCheer }, { side: T.DoubleSide }), 4);
    crowd.total = list.length;
  }
  // ---------------------------------------------------------------- characters (instanced per type, bones in one texture)
  const boneData = new Float32Array(TEXW * SLOTS * 4);
  const boneTex = new T.DataTexture(boneData, TEXW, SLOTS, T.RGBAFormat, T.FloatType);
  boneTex.needsUpdate = true;
  const batches = {};
  for (const who of ['hero', 'z1', 'z2', 'z3', 'brute']) {
    const B = A.bin[who], cap = who === 'hero' ? 1 : 24, tx = A.tex;
    tx[who + '_col'].anisotropy = tx[who + '_nor'].anisotropy = min(4, aniso);
    const m = mat(G.CHAR_V, G.CHAR_F, { ...ENVU, uPallor: { value: who === 'z2' ? 0.85 : who === 'z3' ? 0.8 : who === 'brute' ? 0.5 : 0 }, uPS: { value: 4 }, tB: { value: boneTex }, tC: { value: tx[who + '_col'] }, tM: { value: tx[who + '_nor'] }, tO: { value: tx[who + '_orm'] } }, { side: T.DoubleSide });
    const sm = mat(G.SHADOW_V, G.SHADOW_F, { uPS: { value: 4 }, tB: { value: boneTex } }, { side: T.DoubleSide, colorWrite: false });
    sm.fragmentShader = G.SHADOW_F;
    const geo = (d) => {
      const g = new T.InstancedBufferGeometry();
      g.setAttribute('position', attr(d.p, 3, true)); g.setAttribute('normal', attr(d.n, 3, true)); g.setAttribute('uv', attr(d.u0, 2, true));
      g.setAttribute('skinIndex', attr(d.si, 4)); g.setAttribute('skinWeight', attr(d.sw, 4, true)); g.setIndex(attr(d.i, 1));
      g.slots = inst(g, 'iSlot', 1, cap, true); g.instanceCount = 0;
      return g;
    };
    const g0 = geo(B.lod[0]), g1 = geo(B.lod[1]), gs = geo(B.lod[1]);
    batches[who] = { lod: [add(g0, m), add(g1, m)], sh: add(gs, sm, 0, shadowScene), r: B.height * 0.9 };
  }
  // ---------------------------------------------------------------- decals, particles, motes, sword trail
  const DEC = 260, decG = quad(), dA = inst(decG, 'iA', 4, DEC, true), dB = inst(decG, 'iB', 4, DEC, true);
  add(decG, mat(G.DECAL_V, G.DECAL_F, { tD: { value: decalAtlas() } }, { transparent: true, depthWrite: false, side: T.DoubleSide }), 6);
  decG.instanceCount = DEC;
  const PMAX = 420, fxG = quad(), pA = inst(fxG, 'iA', 4, PMAX, true), pB = inst(fxG, 'iB', 4, PMAX, true), pC = inst(fxG, 'iC', 4, PMAX, true);
  const premul = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, side: T.DoubleSide };
  add(fxG, mat(G.FX_V, G.FX_F, { tD: { value: fxAtlas() } }, premul), 8);
  const moG = new T.BufferGeometry(), uPx = { value: 720 };
  moG.setAttribute('position', attr(Float32Array.from({ length: 420 * 3 }, random), 3));
  const motes = new T.Points(moG, mat(G.MOTE_V, G.MOTE_F, { uPx }, premul));
  motes.frustumCulled = false; motes.renderOrder = 7; scene.add(motes);
  const TR = 40, trG = new T.BufferGeometry(), tp = attr(new Float32Array(TR * 6), 3).setUsage(T.DynamicDrawUsage), tu = attr(new Float32Array(TR * 4), 2).setUsage(T.DynamicDrawUsage), ti = [];
  for (let i = 0; i < TR - 1; i++) ti.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  trG.setAttribute('position', tp); trG.setAttribute('uv', tu); trG.setIndex(ti);
  const uTrail = { value: new T.Vector4(1, 1, 1, 0) };
  const trail = add(trG, mat(G.TRAIL_V, G.TRAIL_F, { uCol: uTrail }, premul), 9);
  // simple metallic props (pick-ups) reuse the lit character look through a tiny vertex-coloured shader
  const propM = mat(
    `in vec3 position,normal; uniform mat4 modelMatrix; out vec3 vN,vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }`,
    G.ENV + `in vec3 vN,vP; out vec4 o; uniform vec3 uTint; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); vec3 F=vec3(.95,.62,.24); float s=archSun(vP); vec3 c=ggx(N,V,uSun,F,.28)*uSunCol*5.*s+env(reflect(-V,N),.28)*envF(F,.28,max(dot(N,V),.02))*1.5+uTint; o=outc(haze(c,vP),1.); }`,
    { ...ENVU, uTint: { value: V3([0.05, 0.02, 0]) } }, { side: T.DoubleSide });
  const chalice = new T.LatheGeometry([[0, 0], [0.13, 0], [0.12, 0.02], [0.03, 0.05], [0.025, 0.13], [0.05, 0.16], [0.13, 0.2], [0.16, 0.3], [0.15, 0.36], [0.135, 0.36], [0.14, 0.3], [0, 0.22]].map((p) => new T.Vector2(...p)), 20);
  const coins = new T.InstancedMesh(new T.CylinderGeometry(0.09, 0.09, 0.018, 14), propM, 1);
  coins.dispose();
  const coinGeo = (() => { // small spill of aurei merged into one mesh
    const P = [], N = [], I = [], r = rng(9), c = new T.CylinderGeometry(0.075, 0.075, 0.016, 12), v = new T.Vector3(), m = new T.Matrix4();
    for (let k = 0; k < 14; k++) {
      const a = r() * 7, d = r() * 0.2;
      m.makeRotationFromEuler(new T.Euler((r() - 0.5) * 0.9, r() * 6, (r() - 0.5) * 0.9)).setPosition(cos(a) * d, 0.02 + (0.2 - d) * r() * 0.7, sin(a) * d);
      const o = P.length / 3, p = c.attributes.position, n = c.attributes.normal;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).transformDirection(m); N.push(v.x, v.y, v.z); }
      for (const i of c.index.array) I.push(i + o);
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', attr(new Float32Array(P), 3)); g.setAttribute('normal', attr(new Float32Array(N), 3)); g.setIndex(I); return g;
  })();

  // ---------------------------------------------------------------- shadows + post targets
  const shCam = new T.OrthographicCamera(-13, 13, 13, -13, 1, 70);
  shCam.matrixWorldAutoUpdate = true;
  let shRT, main, volRT, blooms = [], tier, tierKey, W = 1, H = 1, scale = 1;
  const rt = (w, h, o = {}) => new T.WebGLRenderTarget(max(1, w | 0), max(1, h | 0), { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o });
  const qScene = new T.Scene(), qCam = new T.Camera(), tri = new T.BufferGeometry();
  tri.setAttribute('position', attr(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const qm = new T.Mesh(tri); qm.frustumCulled = false; qScene.add(qm);
  const P = (f, u) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'precision highp float;' + G.QUAD_V, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
  const v2 = () => ({ value: new T.Vector2() }), nil = () => ({ value: null });
  const mDown = P(G.DOWN_F, { tA: nil(), uT: v2(), uK: { value: 0 } }), mUp = P(G.UP_F, { tA: nil(), tB: nil(), uT: v2() });
  const uNear = { value: cam.near }, uFar = { value: cam.far }, tDep = nil();
  const mVol = P(G.VOL_F, { ...U, tDep, uInv: { value: new T.Matrix4() }, uQ: { value: new T.Vector4() }, uPix: v2(), uNear, uFar });
  const mFin = P(G.FINAL_F, { ...U, tA: nil(), tBl: nil(), tV: nil(), tDep, uT: v2(), uTV: v2(), uFx: { value: new T.Vector4(0.5, 1, 1, 0.55) }, uNear, uFar, uSunS: { value: new T.Vector3() } });
  qCam.matrixWorldAutoUpdate = false;
  const pass = (m, target) => { qCam.matrixWorld.copy(cam.matrixWorld); qm.material = m; gl.setRenderTarget(target); gl.render(qScene, qCam); };

  function resize() {
    const cw = canvas.clientWidth || innerWidth, ch = canvas.clientHeight || innerHeight, dpr = min(devicePixelRatio || 1, tier.ratio);
    let w = cw * dpr, h = ch * dpr;
    const k = min(1, Math.sqrt(tier.cap / (w * h))) * scale;
    if (tier.exact) { w = tier.exact; h = (w * ch) / cw; }
    else { w *= k; h *= k; }
    w = max(160, Math.round(w)); h = max(90, Math.round(h));
    if (w === W && h === H && (main || !tier.post)) return;
    W = w; H = h;
    cam.aspect = cw / ch; uPx.value = h;
    gl.setPixelRatio(1);
    gl.setSize(W, H, false);
    freePost();
    if (tier.post) {
      const d = new T.DepthTexture(W, H, T.UnsignedIntType);
      main = rt(W, H, { depthBuffer: true, depthTexture: d, samples: tier.samples });
      volRT = rt(W / 2, H / 2);
      for (let i = 0, a = W / 2, b = H / 2; i < 5; i++, a /= 2, b /= 2) blooms.push([rt(a, b), rt(a, b)]);
    }
  }
  function freePost() {
    main?.depthTexture?.dispose(); main?.dispose(); volRT?.dispose();
    blooms.forEach((b) => b.forEach((x) => x.dispose()));
    main = volRT = null; blooms = [];
  }
  function setTier(name) {
    if (name === tierKey) return;
    tierKey = name; tier = TIERS[name];
    shRT?.depthTexture?.dispose(); shRT?.dispose();
    const d = new T.DepthTexture(tier.shadow, tier.shadow, T.UnsignedIntType);
    d.compareFunction = T.LessEqualCompare; d.minFilter = d.magFilter = T.LinearFilter;
    shRT = new T.WebGLRenderTarget(tier.shadow, tier.shadow, { depthTexture: d, depthBuffer: true, generateMipmaps: false });
    U.tSh.value = d;
    U.uShP.value.set(1 / tier.shadow, tier.taps, tier.soft);
    U.uDirect.value = tier.post ? 0 : 1;
    crowd.geometry.instanceCount = min(crowd.total, tier.crowd);
    moG.setDrawRange(0, tier.motes);
    const an = min(aniso, tier.aniso);
    for (const t of arenaTex) if (t.anisotropy !== an) { t.anisotropy = an; t.needsUpdate = true; }
    for (const m of arenaMats) if (!!m.defines.LITE === !!tier.post) { if (tier.post) delete m.defines.LITE; else m.defines.LITE = 1; m.needsUpdate = true; }
    W = H = 1; main = null;
    resize();
  }
  setTier(tierName);
  const fr = new T.Frustum(), pm = new T.Matrix4(), sph = new T.Sphere(), look = new T.Vector3(), target = [1, 1, 1];
  const stats = { calls: 0, triangles: 0 };
  let wx = 0, blend = 1, from = null;
  const props = new Set();

  return {
    gl, cam, scene, boneData, sun, stats, TR, uCheer,
    get size() { return [W, H]; }, get tier() { return tierKey; }, get scale() { return scale; },
    setTier, resize,
    setScale(s) { scale = s; resize(); },
    dispose() { gl.dispose(); },
    weather: () => wx,
    // upload every texture and compile every program behind the loading screen, so nothing hitches mid-fight
    warm() {
      for (const k in A.tex) gl.initTexture(A.tex[k]);
      const o = new T.Mesh(chalice, propM), hid = [];
      scene.add(o);
      scene.traverse((m) => { if (!m.visible) { m.visible = true; hid.push(m); } });
      gl.setRenderTarget(main || null);
      gl.compile(scene, cam);
      gl.compile(shadowScene, shCam);
      hid.forEach((m) => (m.visible = false));
      scene.remove(o);
      gl.setRenderTarget(null);
    },
    setWeather(i, now) { from = { s: U.uSunCol.value.clone(), i: U.uIndCol.value.clone(), k: U.uSkyCol.value.clone(), h: U.uHaze.value.clone(), e: U.uExpo.value, v: mFin.uniforms.uFx.value.z }; wx = i; blend = now ? 0.999 : 0; return WEATHER[i].name; },
    decal: { A: dA, B: dB, max: DEC }, fx: { A: pA, B: pB, C: pC, max: PMAX, geo: fxG },
    prop(kind) { const o = new T.Mesh(kind === 'chalice' ? chalice : coinGeo, propM); o.matrixWorldAutoUpdate = true; o.renderOrder = 1; scene.add(o); props.add(o); return o; },
    unprop(o) { scene.remove(o); props.delete(o); },
    trail(pts, r, g, b, a) {
      const n = min(pts.length, TR);
      trail.visible = n > 1 && a > 0.01;
      if (!trail.visible) return;
      for (let i = 0; i < n; i++) { tp.array.set(pts[pts.length - n + i], i * 6); tu.array.set([i / (n - 1), 0, i / (n - 1), 1], i * 4); }
      tp.needsUpdate = tu.needsUpdate = true;
      trG.setDrawRange(0, (n - 1) * 6);
      uTrail.value.set(r, g, b, a * (tier.post ? 1 : 0.55));
    },
    draw(dt, chars, focus, opts = {}) {
      U.uTime.value += dt;
      if (blend < 1) {
        blend = min(1, blend + dt / 1.6);
        const w = WEATHER[wx], k = blend * blend * (3 - 2 * blend), L = (v, a, b) => v.copy(a).lerp(look.set(...b), k);
        L(U.uSunCol.value, from.s, w.sun); L(U.uIndCol.value, from.i, w.ind); L(U.uSkyCol.value, from.k, w.sky);
        U.uHaze.value.copy(from.h).lerp(new T.Vector4(...w.haze), k);
        U.uExpo.value = from.e + (w.expo - from.e) * k; mFin.uniforms.uFx.value.z = from.v + (w.vol - from.v) * k;
      }
      resize();
      cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      for (const o of props) o.updateMatrixWorld(true);
      // instance lists
      pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      fr.setFromProjectionMatrix(pm);
      for (const k in batches) { const b = batches[k]; b.lod[0].geometry.instanceCount = b.lod[1].geometry.instanceCount = b.sh.geometry.instanceCount = 0; }
      const order = chars.map((c) => [c, (c.x - cam.position.x) ** 2 + (c.z - cam.position.z) ** 2]).sort((a, b) => a[1] - b[1]);
      let hi = tier.lod0;
      for (const [c, d] of order) {
        c.write(boneData);
        const b = batches[c.rig.name], g3 = b.sh.geometry;
        if ((c.x - focus.x) ** 2 + (c.z - focus.z) ** 2 < 210) g3.slots.array[g3.instanceCount++] = c.slot;
        sph.center.set(c.x, c.y + 0.9, c.z); sph.radius = b.r * c.scale;
        if (!fr.intersectsSphere(sph)) continue;
        const l = opts.close || (hi > 0 && d < 260) ? (hi--, 0) : 1, g = b.lod[l].geometry;
        g.slots.array[g.instanceCount++] = c.slot;
      }
      for (const k in batches) for (const o of [...batches[k].lod, batches[k].sh]) { const g = o.geometry; o.visible = g.instanceCount > 0; if (o.visible) g.slots.needsUpdate = true; }
      boneTex.needsUpdate = true;
      gl.info.reset();
      // character shadow map, texel snapped
      const st = 26 / tier.shadow;
      look.set(Math.round(focus.x / st) * st, 0.8, Math.round(focus.z / st) * st);
      shCam.position.copy(look).addScaledVector(sun, 34); shCam.lookAt(look); shCam.updateMatrixWorld(); shCam.updateProjectionMatrix();
      U.uShM.value.multiplyMatrices(shCam.projectionMatrix, shCam.matrixWorldInverse);
      const keep = U.tSh.value; U.tSh.value = null;
      gl.setRenderTarget(shRT); gl.clear(true, true, false); gl.render(shadowScene, shCam);
      U.tSh.value = keep;
      const out = opts.target || null;
      if (!tier.post) { gl.setRenderTarget(out); gl.clear(true, true, false); gl.render(scene, cam); stats.calls = gl.info.render.calls; stats.triangles = gl.info.render.triangles; return; }
      gl.setRenderTarget(main); gl.clear(true, true, false); gl.render(scene, cam);
      stats.triangles = gl.info.render.triangles;
      tDep.value = main.depthTexture;
      mVol.uniforms.uInv.value.copy(pm).invert(); mVol.uniforms.uQ.value.set(tier.vol, tier.ao, 0.55, 0); mVol.uniforms.uPix.value.set(W, H);
      pass(mVol, volRT);
      let src = main.texture, sw = W, sh = H;
      for (let i = 0; i < 5; i++) { mDown.uniforms.tA.value = src; mDown.uniforms.uT.value.set(1 / sw, 1 / sh); mDown.uniforms.uK.value = i ? 0 : 1.1; pass(mDown, blooms[i][0]); src = blooms[i][0].texture; sw = blooms[i][0].width; sh = blooms[i][0].height; }
      for (let i = 3; i >= 0; i--) { const a = i === 3 ? blooms[4][0] : blooms[i + 1][1]; mUp.uniforms.tA.value = a.texture; mUp.uniforms.tB.value = blooms[i][0].texture; mUp.uniforms.uT.value.set(1 / a.width, 1 / a.height); pass(mUp, blooms[i][1]); }
      const u = mFin.uniforms; u.tA.value = main.texture; u.tBl.value = blooms[0][1].texture; u.tV.value = volRT.texture; u.uT.value.set(1 / W, 1 / H); u.uTV.value.set(2 / W, 2 / H); u.uFx.value.y = tier.ao ? 0.9 : 0;
      pass(mFin, out);
      stats.calls = gl.info.render.calls;
    },
  };
}
