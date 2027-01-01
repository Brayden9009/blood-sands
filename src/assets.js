// Loads every binary mesh/animation pack and texture once, off the main thread where possible.
import * as T from 'three';
import { asset } from '../asset';

const TYPES = { int16: Int16Array, int8: Int8Array, uint8: Uint8Array, uint16: Uint16Array, uint32: Uint32Array, float32: Float32Array };
// name: [file, sRGB?, wrap?, mipmaps?]
const TEX = {};
for (const n of ['sand', 'podium', 'seat', 'red', 'wood', 'marble', 'metal']) {
  TEX[n + '_d'] = [1, 1, 1];
  TEX[n + '_n'] = [0, 1, 1];
}
for (const n of ['hero', 'z1', 'z2', 'z3', 'brute']) {
  TEX[n + '_col'] = [1, 0, 1];
  TEX[n + '_nor'] = [0, 0, 1];
  TEX[n + '_orm'] = [0, 0, 1];
}
for (const n of ['lm_floor', 'sun_floor', 'lm_atlas', 'sun_atlas']) TEX[n] = [0, 0, 0];
TEX.sky = [0, 1, 0];
TEX.crowd = [1, 0, 1];
const BINS = ['arena', 'hero', 'z1', 'z2', 'z3', 'brute'];

export const A = { tex: {}, bin: {}, env: null };
let job = null;
const subs = [];

async function blob(name) {
  const r = await fetch(asset('assets/' + name));
  if (!r.ok) throw new Error('Could not load ' + name);
  return r;
}
async function bitmap(name, small) {
  const b = await (await blob(name + '.webp')).blob();
  const o = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  const bmp = await createImageBitmap(b, o);
  if (!small) return bmp;
  const half = await createImageBitmap(bmp, { ...o, imageOrientation: 'none', resizeWidth: bmp.width >> 1, resizeHeight: bmp.height >> 1, resizeQuality: 'high' });
  bmp.close();
  return half;
}
async function bin(name) {
  const buf = await (await blob(name + '.bin')).arrayBuffer();
  const n = new Uint32Array(buf, 0, 1)[0];
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
  const base = 4 + n;
  const fix = (o) => {
    for (const k in o) {
      const v = o[k];
      if (Array.isArray(v) && v.length === 3 && TYPES[v[2]]) o[k] = new TYPES[v[2]](buf, base + v[0], v[1]);
      else if (v && typeof v === 'object') fix(v);
    }
  };
  fix(h);
  return h;
}
// 512x256 panorama of the finished, lit arena. Decoded to linear half-float with a hand built mip chain.
async function environment() {
  const b = await bitmap('env');
  const c = document.createElement('canvas');
  const w = (c.width = b.width), h = (c.height = b.height);
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(b, 0, 0);
  const px = g.getImageData(0, 0, w, h).data;
  let lv = new Float32Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    for (let k = 0; k < 3; k++) lv[i * 4 + k] = (px[i * 4 + k] / 255) ** 2 * 16;
    lv[i * 4 + 3] = 1;
  }
  // Irradiance as 9 spherical-harmonic coefficients (already divided by pi).
  const sh = Array.from({ length: 9 }, () => new T.Vector3());
  let wsum = 0;
  for (let y = 0; y < h; y += 2)
    for (let x = 0; x < w; x += 2) {
      const v = (y + 0.5) / h, u = (x + 0.5) / w, el = (v - 0.5) * Math.PI, ce = Math.cos(el);
      const d = envDir(u, v), i = (y * w + x) * 4, dw = ce;
      wsum += dw;
      const Y = [0.282095, 0.488603 * d.y, 0.488603 * d.z, 0.488603 * d.x, 1.092548 * d.x * d.y, 1.092548 * d.y * d.z, 0.315392 * (3 * d.z * d.z - 1), 1.092548 * d.x * d.z, 0.546274 * (d.x * d.x - d.y * d.y)];
      const L = [1, 2 / 3, 2 / 3, 2 / 3, 0.25, 0.25, 0.25, 0.25, 0.25];
      for (let k = 0; k < 9; k++) {
        const q = Y[k] * L[k] * dw;
        sh[k].x += lv[i] * q;
        sh[k].y += lv[i + 1] * q;
        sh[k].z += lv[i + 2] * q;
      }
    }
  sh.forEach((c) => c.multiplyScalar((4 * Math.PI) / wsum));
  const mips = [];
  let W = w, H = h;
  for (;;) {
    const half = new Uint16Array(W * H * 4);
    for (let i = 0; i < half.length; i++) half[i] = T.DataUtils.toHalfFloat(lv[i]);
    mips.push({ data: half, width: W, height: H });
    if (W === 1 && H === 1) break;
    const nw = Math.max(1, W >> 1), nh = Math.max(1, H >> 1), nx = new Float32Array(nw * nh * 4);
    for (let y = 0; y < nh; y++)
      for (let x = 0; x < nw; x++)
        for (let k = 0; k < 4; k++) {
          const y1 = Math.min(H - 1, y * 2 + 1), x1 = Math.min(W - 1, x * 2 + 1);
          nx[(y * nw + x) * 4 + k] = (lv[(y * 2 * W + x * 2) * 4 + k] + lv[(y * 2 * W + x1) * 4 + k] + lv[(y1 * W + x * 2) * 4 + k] + lv[(y1 * W + x1) * 4 + k]) / 4;
        }
    lv = nx;
    W = nw;
    H = nh;
  }
  const t = new T.DataTexture(mips[0].data, w, h, T.RGBAFormat, T.HalfFloatType);
  t.mipmaps = mips;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.wrapS = T.RepeatWrapping;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return { tex: t, sh };
}
// Blender equirect convention, expressed in three.js axes.
export function envDir(u, v) {
  const el = (v - 0.5) * Math.PI, a = (u - 0.5) * 2 * Math.PI, c = Math.cos(el);
  // blender: u = atan2(y,-x)/2pi + .5  ->  x = -cos a, y = sin a ; three z = -y
  return new T.Vector3(-Math.cos(a) * c, Math.sin(el), -Math.sin(a) * c);
}

export function loadAll(progress) {
  if (progress) subs.push(progress);
  return (job ??= (async () => {
    const small = matchMedia('(pointer:coarse)').matches || (navigator.deviceMemory && navigator.deviceMemory < 4);
    const names = Object.keys(TEX), total = names.length + BINS.length + 1;
    let done = 0;
    const tick = () => (done++, subs.forEach((f) => f(done, total)));
    await Promise.all([
      ...names.map(async (n) => {
        const [srgb, wrap, mip] = TEX[n];
        const t = new T.Texture(await bitmap(n, small && mip && n !== 'crowd'));
        t.flipY = false;
        t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
        if (wrap) t.wrapS = T.RepeatWrapping;
        if (wrap && mip) t.wrapT = T.RepeatWrapping;
        t.generateMipmaps = !!mip;
        t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter;
        t.premultiplyAlpha = false;
        t.needsUpdate = true;
        A.tex[n] = t;
        tick();
      }),
      ...BINS.map(async (n) => ((A.bin[n] = await bin(n)), tick())),
      environment().then((e) => ((A.env = e), tick())),
    ]);
    return A;
  })());
}
