// Compact CPU skeletal animation: motion-capture clips, layered blending, hit flinches and a two-bone shield arm.
import { A } from './assets';
const { sin, cos, atan2, sqrt, min, max, acos, hypot } = Math;
export const SLOTS = 48, TEXW = 76; // 24 bones x 3 texels + 4 info texels

const qmul = (o, a, b) => {
  const [ax, ay, az, aw] = a, [bx, by, bz, bw] = b;
  o[0] = aw * bx + ax * bw + ay * bz - az * by;
  o[1] = aw * by - ax * bz + ay * bw + az * bx;
  o[2] = aw * bz + ax * by - ay * bx + az * bw;
  o[3] = aw * bw - ax * bx - ay * by - az * bz;
  return o;
};
const qrot = (o, q, x, y, z) => {
  const tx = 2 * (q[1] * z - q[2] * y), ty = 2 * (q[2] * x - q[0] * z), tz = 2 * (q[0] * y - q[1] * x);
  o[0] = x + q[3] * tx + q[1] * tz - q[2] * ty;
  o[1] = y + q[3] * ty + q[2] * tx - q[0] * tz;
  o[2] = z + q[3] * tz + q[0] * ty - q[1] * tx;
  return o;
};
const axis = (x, y, z, a) => {
  const s = sin(a / 2);
  return [x * s, y * s, z * s, cos(a / 2)];
};
const between = (a, b) => {
  const la = hypot(...a), lb = hypot(...b);
  const q = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0], la * lb + a[0] * b[0] + a[1] * b[1] + a[2] * b[2]];
  const l = hypot(...q) || 1;
  return q.map((v) => v / l);
};
const LEG = /pelvis|thigh|calf|foot|ball/;

class Rig {
  constructor(name) {
    const b = A.bin[name];
    this.name = name;
    this.bin = b;
    this.names = b.bones.map((x) => x[0]);
    this.n = b.bones.length;
    this.head = b.bones.map((x) => x[1]);
    this.par = b.bones.map((x) => (x[2] ? this.names.indexOf(x[2]) : -1));
    this.map = this.names.map((n) => b.anim.indexOf(n));
    this.m = b.anim.length;
    this.leg = b.anim.map((n) => (LEG.test(n) ? 1 : 0));
    this.id = Object.fromEntries(this.names.map((n, i) => [n, i]));
    this.order = [];
    const seen = new Set();
    const visit = (i) => {
      if (seen.has(i)) return;
      if (this.par[i] >= 0) visit(this.par[i]);
      seen.add(i);
      this.order.push(i);
    };
    this.names.forEach((_, i) => visit(i));
    this.pel = this.names.indexOf('pelvis');
    this.pts = b.pts || {};
  }
}
const rigs = {};
export const rig = (n) => (rigs[n] ??= new Rig(n));

export class Char {
  constructor(name, slot) {
    this.rig = rig(name);
    this.slot = slot;
    const r = this.rig;
    this.q = new Float32Array(r.m * 4);
    this.p = new Float32Array(3);
    this.wq = Array.from({ length: r.n }, () => [0, 0, 0, 1]);
    this.wp = Array.from({ length: r.n }, () => [0, 0, 0]);
    this.x = this.y = this.z = this.yaw = 0;
    this.scale = 1;
    this.phase = Math.random();
    this.gait = 'walkA';
    this.fast = 'run';
    this.speed = 0;
    this.move = 0;
    this.runMix = 0;
    this.act = null;
    this.prev = null;
    this.flinch = [0, 0]; // pitch, roll spring offsets (character space)
    this.flv = [0, 0];
    this.lean = 0;
    this.crouch = 0;
    this.shield = 0; // 0 carry, 1 guard, 2 bash thrust (fractional)
    this.noShield = false;
    this.gore = 0;
    this.flash = 0;
    this.fade = 0;
    this.time = Math.random() * 5;
    this.look = 0;
    this.reach = 0;
    this.hand = Math.random() < 0.5 ? 1 : -1;
  }
  // u: normalised clip time driven by the game, or null to self-advance at `rate`.
  play(clip, { rate = 1, fade = 0.1, hold = false, full = false, out = 0.16 } = {}) {
    if (this.act) this.prev = { ...this.act, w: this.act.w, dying: 1 };
    this.act = { c: this.rig.bin.clips[clip], name: clip, u: 0, rate, fade, hold, full, out, w: 0, driven: false };
    return this.act;
  }
  stop() {
    if (this.act) this.act.end = true;
  }
  sample(c, u, w, mask) {
    const f = min(c.n - 1.0001, max(0, u) * (c.n - 1)), i = f | 0, t = f - i, m = this.rig.m, Q = c.q, o = this.q;
    let a = i * m * 4, b = a + m * 4;
    for (let k = 0; k < m; k++, a += 4, b += 4) {
      const ww = mask ? w * (this.rig.leg[k] ? mask : 1) : w;
      if (ww <= 0) continue;
      const s = Q[a] * Q[b] + Q[a + 1] * Q[b + 1] + Q[a + 2] * Q[b + 2] + Q[a + 3] * Q[b + 3] < 0 ? -t : t;
      let x = Q[a] * (1 - t) + Q[b] * s, y = Q[a + 1] * (1 - t) + Q[b + 1] * s, z = Q[a + 2] * (1 - t) + Q[b + 2] * s, q = Q[a + 3] * (1 - t) + Q[b + 3] * s;
      const l = 1 / (hypot(x, y, z, q) || 1), j = k * 4;
      x *= l; y *= l; z *= l; q *= l;
      if (ww >= 0.999) {
        o[j] = x; o[j + 1] = y; o[j + 2] = z; o[j + 3] = q;
      } else {
        const g = o[j] * x + o[j + 1] * y + o[j + 2] * z + o[j + 3] * q < 0 ? -ww : ww, v = 1 - ww;
        o[j] = o[j] * v + x * g; o[j + 1] = o[j + 1] * v + y * g; o[j + 2] = o[j + 2] * v + z * g; o[j + 3] = o[j + 3] * v + q * g;
        const r = 1 / (hypot(o[j], o[j + 1], o[j + 2], o[j + 3]) || 1);
        o[j] *= r; o[j + 1] *= r; o[j + 2] *= r; o[j + 3] *= r;
      }
    }
    const pw = mask ? w * mask : w;
    for (let k = 0; k < 3; k++) {
      const v = c.p[i * 3 + k] * (1 - t) + c.p[i * 3 + 3 + k] * t;
      this.p[k] = pw >= 0.999 ? v : this.p[k] * (1 - pw) + v * pw;
    }
  }
  hit(fx, fz, k) {
    // world-space shove converted to character space
    const s = sin(this.yaw), c = cos(this.yaw);
    this.flv[0] += (fx * s + fz * c) * k * 9;
    this.flv[1] += (fx * c - fz * s) * k * 9;
  }
  update(dt) {
    const r = this.rig, C = r.bin.clips;
    this.time += dt;
    for (let i = 0; i < 2; i++) {
      this.flv[i] += (-this.flinch[i] * 190 - this.flv[i] * 15) * dt;
      this.flinch[i] = max(-0.9, min(0.9, this.flinch[i] + this.flv[i] * dt));
    }
    // ---- locomotion
    const idle = C.idle, slow = C[this.gait] || C.walk, fast = C[this.fast];
    const sp = this.speed / this.scale, k = 1 - Math.exp(-dt * 10);
    this.move += (min(1, sp / 0.45) - this.move) * k;
    this.runMix += (max(0, min(1, (sp - slow.speed * 1.35) / max(0.3, fast.speed * 0.62 - slow.speed * 1.35))) - this.runMix) * k;
    const ds = (slow.n - 1) / slow.fps, df = (fast.n - 1) / fast.fps, rm = this.runMix;
    const stride = slow.speed * ds * (1 - rm) + fast.speed * df * rm;
    this.phase = (this.phase + ((this.back ? -1 : 1) * max(sp, 0.2) * dt) / max(0.3, stride) + 1) % 1;
    this.sample(idle, ((this.time / ((idle.n - 1) / idle.fps)) * 0.5) % 1, 1);
    if (this.move > 0.01) {
      if (rm < 0.99) this.sample(slow, this.phase, this.move);
      if (rm > 0.01) this.sample(fast, (this.phase + (this.sync || 0)) % 1, this.move * rm);
    }
    // ---- action layer
    for (const key of ['prev', 'act']) {
      const a = this[key];
      if (!a) continue;
      if (!a.driven) a.u += (dt * a.rate * a.c.fps) / (a.c.n - 1);
      if (a.u >= 1 && !a.hold) a.end = true;
      a.u = min(1, a.u);
      a.w = a.dying || a.end ? max(0, a.w - dt / (a.dying ? 0.1 : a.out)) : min(1, a.w + dt / a.fade);
      const w = a.w * a.w * (3 - 2 * a.w);
      this.sample(a.c, a.u, w, a.full ? 0 : max(0.0001, 1 - this.move * 0.94));
      if (a.w <= 0 && (a.dying || a.end)) this[key] = null;
    }
    // ---- forward kinematics in world space
    const Y = [0, sin(this.yaw / 2), 0, cos(this.yaw / 2)], S = this.scale, tmp = [0, 0, 0], tq = [0, 0, 0, 1];
    const fl = axis(1, 0, 0, this.flinch[0] + this.lean), fr = axis(0, 0, 1, -this.flinch[1]);
    const bend = qmul([], fl, fr), sp1 = r.id.spine_02, hd = r.id.head;
    for (const i of r.order) {
      const p = r.par[i], a = r.map[i], W = this.wq[i], P = this.wp[i], H = r.head[i];
      if (p < 0 && i !== r.pel) {
        W[0] = W[2] = 0; W[1] = Y[1]; W[3] = Y[3];
        P[0] = this.x; P[1] = this.y; P[2] = this.z;
        continue;
      }
      const pq = i === r.pel ? Y : this.wq[p];
      if (a >= 0) {
        tq[0] = this.q[a * 4]; tq[1] = this.q[a * 4 + 1]; tq[2] = this.q[a * 4 + 2]; tq[3] = this.q[a * 4 + 3];
        if (i === sp1) qmul(W, pq, qmul([], bend, tq));
        else if (i === hd && this.look) qmul(W, pq, qmul([], axis(0, 1, 0, this.look), tq));
        else qmul(W, pq, tq);
      } else { W[0] = pq[0]; W[1] = pq[1]; W[2] = pq[2]; W[3] = pq[3]; }
      if (i === r.pel) {
        qrot(tmp, Y, this.p[0] * S, (this.p[1] - this.crouch) * S, this.p[2] * S);
        P[0] = this.x + tmp[0]; P[1] = this.y + tmp[1]; P[2] = this.z + tmp[2];
      } else {
        const h = r.head[p], pp = this.wp[p];
        qrot(tmp, pq, (H[0] - h[0]) * S, (H[1] - h[1]) * S, (H[2] - h[2]) * S);
        P[0] = pp[0] + tmp[0]; P[1] = pp[1] + tmp[1]; P[2] = pp[2] + tmp[2];
      }
    }
    if (this.crouch > 0.01) this.leg('l'), this.leg('r');
    if (r.id.shield != null && !this.loose) this.shieldArm(Y);
    else if (this.reach > 0.01) this.grope(Y);
  }
  // the dead reach for the living: both hands drift up and forward, layered over whatever the body is doing
  grope(Y) {
    const r = this.rig, S = this.scale, ch = this.wp[r.id.spine_03], k = this.reach, t = this.time;
    for (const [s, m] of [['l', 1], ['r', -1]]) {
      const h = this.wp[r.id['hand_' + s]], w = k * (m * this.hand > 0 ? 1 : 0.62);
      const o = qrot([], Y, (0.17 + 0.05 * sin(t * 1.7 + m)) * m * S, 0, (0.5 + 0.06 * sin(t * 2.3 + m * 2)) * S);
      const T = [ch[0] + o[0], ch[1] + (0.06 * m * this.hand - 0.04 + 0.07 * sin(t * 1.9 + m * 1.3)) * S, ch[2] + o[2]];
      const g = [0, 1, 2].map((i) => h[i] + (T[i] - h[i]) * w), old = this.wq[r.id['lowerarm_' + s]].slice();
      this.solve('upperarm_' + s, 'lowerarm_' + s, 'hand_' + s, g, qrot([], Y, 0.5 * m, -0.9, -0.2));
      const q = this.wq[r.id['lowerarm_' + s]], inv = [-old[0], -old[1], -old[2], old[3]], id = r.id['hand_' + s];
      this.wq[id] = qmul([], q, qmul([], inv, this.wq[id]));
    }
  }
  // keep feet planted when the pelvis drops into a guard stance
  leg(s) {
    const r = this.rig, c = this.crouch * this.scale;
    const t = this.wp[r.id['foot_' + s]];
    this.solve('thigh_' + s, 'calf_' + s, 'foot_' + s, [t[0], t[1] + c, t[2]], [sin(this.yaw), 0.1, cos(this.yaw)], ['ball_' + s]);
  }
  solve(a, b, c, T, pole, tail = []) {
    const r = this.rig, S = this.scale, ia = r.id[a], ib = r.id[b], ic = r.id[c], H = r.head, O = this.wp[ia];
    const l1 = hypot(H[ib][0] - H[ia][0], H[ib][1] - H[ia][1], H[ib][2] - H[ia][2]) * S, l2 = hypot(H[ic][0] - H[ib][0], H[ic][1] - H[ib][1], H[ic][2] - H[ib][2]) * S;
    let d = [T[0] - O[0], T[1] - O[1], T[2] - O[2]], L = hypot(...d) || 1e-4;
    d = d.map((v) => v / L);
    L = min(L, (l1 + l2) * 0.998);
    const pd = pole[0] * d[0] + pole[1] * d[1] + pole[2] * d[2];
    let n = [pole[0] - d[0] * pd, pole[1] - d[1] * pd, pole[2] - d[2] * pd];
    const nl = hypot(...n) || 1;
    n = n.map((v) => v / nl);
    const ca = max(-1, min(1, (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L))), sa = sqrt(1 - ca * ca);
    const e = [0, 1, 2].map((k) => O[k] + (d[k] * ca + n[k] * sa) * l1), h = [0, 1, 2].map((k) => O[k] + d[k] * L);
    const set = (i, j, from, to) => {
      const cur = qrot([], this.wq[i], H[j][0] - H[i][0], H[j][1] - H[i][1], H[j][2] - H[i][2]);
      this.wq[i] = qmul([], between(cur, [to[0] - from[0], to[1] - from[1], to[2] - from[2]]), this.wq[i]);
    };
    set(ia, ib, O, e);
    this.wp[ib] = e;
    set(ib, ic, e, h);
    const o = this.wp[ic].slice();
    this.wp[ic] = h;
    for (const t of tail) {
      const p = this.wp[r.id[t]];
      p[0] += h[0] - o[0]; p[1] += h[1] - o[1]; p[2] += h[2] - o[2];
    }
  }
  shieldArm(Y) {
    const r = this.rig, S = this.scale, g = min(1, this.shield), b = max(0, this.shield - 1), ch = this.wp[r.id.spine_03];
    const mix = (x, y, z) => x + (y - x) * g + (z - y) * b;
    const sway = sin(this.phase * 6.283) * 0.05 * this.move;
    const T = qrot([], Y, mix(0.4, 0.13, 0.05) * S, 0, (mix(0.2, 0.44, 0.66) + sway) * S);
    const t = [ch[0] + T[0], ch[1] + mix(-0.36, -0.06, 0.02) * S + sway * 0.4, ch[2] + T[2]];
    const pole = qrot([], Y, 0.9, -0.55, -0.35);
    this.solve('upperarm_l', 'lowerarm_l', 'hand_l', t, pole);
    const q = qmul([], Y, qmul([], axis(0, 1, 0, mix(0.72, 0.1, 0)), axis(1, 0, 0, mix(0.1, -0.12, -0.25))));
    const s = r.id.shield, hnd = r.id.hand_l, H = r.head;
    this.wq[hnd] = qmul([], q, between([H[hnd][0] - H[r.id.lowerarm_l][0], H[hnd][1] - H[r.id.lowerarm_l][1], H[hnd][2] - H[r.id.lowerarm_l][2]], [-0.9, 0.05, 0.25]));
    this.wq[s] = q;
    const o = qrot([], q, 0, -0.06 * S, 0.1 * S);
    this.wp[s] = [t[0] + o[0], t[1] + o[1], t[2] + o[2]];
  }
  point(name, out) {
    const r = this.rig, v = r.pts[name], i = r.id.hand_r, H = r.head[i], S = this.scale;
    qrot(out, this.wq[i], (v[0] - H[0]) * S, (v[1] - H[1]) * S, (v[2] - H[2]) * S);
    out[0] += this.wp[i][0]; out[1] += this.wp[i][1]; out[2] += this.wp[i][2];
    return out;
  }
  bone(n) {
    return this.wp[this.rig.id[n]];
  }
  write(data) {
    const r = this.rig, S = this.scale;
    let o = this.slot * TEXW * 4;
    for (let i = 0; i < r.n; i++, o += 12) {
      const q = this.wq[i], P = this.wp[i], H = r.head[i], s = this.noShield && i === r.id.shield ? 0 : S;
      const x = q[0], y = q[1], z = q[2], w = q[3];
      const a = (1 - 2 * (y * y + z * z)) * s, b = 2 * (x * y - z * w) * s, c = 2 * (x * z + y * w) * s;
      const d = 2 * (x * y + z * w) * s, e = (1 - 2 * (x * x + z * z)) * s, f = 2 * (y * z - x * w) * s;
      const g = 2 * (x * z - y * w) * s, h = 2 * (y * z + x * w) * s, k = (1 - 2 * (x * x + y * y)) * s;
      data[o] = a; data[o + 1] = b; data[o + 2] = c; data[o + 3] = P[0] - (a * H[0] + b * H[1] + c * H[2]);
      data[o + 4] = d; data[o + 5] = e; data[o + 6] = f; data[o + 7] = P[1] - (d * H[0] + e * H[1] + f * H[2]);
      data[o + 8] = g; data[o + 9] = h; data[o + 10] = k; data[o + 11] = P[2] - (g * H[0] + h * H[1] + k * H[2]);
    }
    o = (this.slot * TEXW + 72) * 4;
    data[o] = this.gore;
    data[o + 1] = this.flash;
    data[o + 2] = this.tint || 0;
    data[o + 3] = this.fade;
  }
}
