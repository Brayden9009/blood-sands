// Particles and ground decals: fixed pools, no allocation during play.
const { random: r, sin, cos, min, max, PI } = Math;
export function createFX(R) {
  const P = [], D = [], F = R.fx, K = R.decal;
  let di = 0, fi = 0;
  const SPLAT = 150, FOOT = 50; // the rest of the pool holds per-frame contact shadows and warnings
  const add = (kind, x, y, z, vx, vy, vz, size, life, c, a, o = {}) => {
    if (P.length >= F.max) P.shift();
    P.push({ kind, x, y, z, vx, vy, vz, size, life, age: 0, c, a, g: 9.8, drag: 0.4, grow: 0, ...o });
  };
  const put = (i, x, z, rot, size, cell, alpha, fresh, aspect) => {
    K.A.array.set([x, z, rot, size], i * 4);
    K.B.array.set([cell, alpha, fresh, aspect], i * 4);
  };
  const fx = {
    blood(x, y, z, dx, dz, n, pow = 1) {
      for (let i = 0; i < n; i++) {
        const s = (1.4 + r() * 3.6) * pow, a = (r() - 0.5) * 1.5, c = cos(a), d = sin(a);
        add(0, x, y + (r() - 0.5) * 0.3, z, (dx * c - dz * d) * s, 0.6 + r() * 2.6 * pow, (dz * c + dx * d) * s, 0.012 + r() * r() * 0.05, 1.2, [0.16, 0.006, 0.004], 1, { drag: 0.9, drop: r() < 0.28 });
      }
      add(2, x, y, z, dx * 1.2, 0.2, dz * 1.2, 0.3, 0.34, [0.2, 0.012, 0.008], 0.5, { g: 1, drag: 3, grow: 2.2 }); // fine mist
    },
    sparks(x, y, z, n, pow = 1, c = [3.2, 1.7, 0.55]) {
      for (let i = 0; i < n; i++) {
        const a = r() * 2 * PI, e = r() * 1.5 - 0.3, s = (2 + r() * 6) * pow;
        add(1, x, y, z, cos(a) * s, (0.5 + e) * s * 0.7, sin(a) * s, 0.008 + r() * 0.012, 0.18 + r() * 0.4, c, 1, { drag: 1.6 });
      }
    },
    dust(x, z, n, pow = 1, y = 0.1) {
      for (let i = 0; i < n; i++) {
        const a = r() * 2 * PI, s = r() * 1.5 * pow;
        add(2, x + cos(a) * 0.15, y + r() * 0.12, z + sin(a) * 0.15, cos(a) * s, 0.15 + r() * 0.6 * pow, sin(a) * s, 0.22 + r() * 0.3, 0.7 + r() * 0.9, [0.42, 0.34, 0.25], 0.26, { g: 0.1, drag: 2.4, grow: 1.1 });
      }
    },
    grit(x, z, n, pow = 1) {
      for (let i = 0; i < n; i++) {
        const a = r() * 2 * PI, s = (0.6 + r() * 2.2) * pow;
        add(0, x, 0.05, z, cos(a) * s, 1 + r() * 2.2 * pow, sin(a) * s, 0.008 + r() * 0.018, 0.9, [0.4, 0.31, 0.22], 1, { drag: 0.6 });
      }
    },
    ash() {
      const c = R.cam.position, a = r() * 7, d = r() * 9;
      add(2, c.x + cos(a) * d, 4 + r() * 3, c.z + sin(a) * d, (r() - 0.5) * 0.7, -0.5 - r() * 0.4, 0.4 + r() * 0.5, 0.018 + r() * 0.03, 7, [0.55, 0.53, 0.5], 1.4, { g: 0, drag: 0, flutter: 1 });
    },
    splat(x, z, size, cell = 0, rot = r() * 7, grow = 0, alpha = 1) {
      const d = D[di] = { x, z, size, cell, rot, t: 0, grow, alpha, i: di };
      di = (di + 1) % SPLAT;
      return d;
    },
    foot(x, z, rot, left, wet) { put(SPLAT + fi, x, z, rot, 0.33, wet > 0.1 ? 2 : 2, 0.9, 1, left ? -0.42 : 0.42); fi = (fi + 1) % FOOT; },
    clear() { P.length = D.length = 0; di = fi = 0; K.B.array.fill(0); },
    // dark: [{x,z,size,a}] soft contact shadows; rings: [{x,z,size,a}] attack tells
    update(dt, dark, rings) {
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        p.age += dt;
        const k = Math.exp(-p.drag * dt);
        p.vx *= k; p.vz *= k; p.vy = p.vy * k - p.g * dt;
        if (p.flutter) p.vx += sin(p.age * 3 + p.z) * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        p.size += p.grow * dt;
        if (p.y < 0.015 && p.kind !== 2) {
          if (p.kind === 0) { if (p.drop) fx.splat(p.x, p.z, 0.12 + r() * 0.2, 1, Math.atan2(p.vz, p.vx)); p.age = 99; }
          else { p.y = 0.015; p.vy *= -0.4; }
        }
        if (p.age > p.life) { P[i] = P[P.length - 1]; P.pop(); }
      }
      F.geo.instanceCount = P.length;
      P.forEach((p, i) => {
        const f = p.age / p.life, j = i * 4, a = p.kind === 2 ? p.a * min(1, f * 8) * (1 - f) * (1 - f) : p.kind === 1 ? 1 - f * f : 1, st = p.kind === 1 ? 0.02 : p.kind === 0 ? 0.016 : 0;
        F.A.array[j] = p.x; F.A.array[j + 1] = p.y; F.A.array[j + 2] = p.z; F.A.array[j + 3] = p.size;
        F.B.array[j] = p.c[0]; F.B.array[j + 1] = p.c[1]; F.B.array[j + 2] = p.c[2]; F.B.array[j + 3] = a;
        F.C.array[j] = p.vx * st; F.C.array[j + 1] = p.vy * st; F.C.array[j + 2] = p.vz * st; F.C.array[j + 3] = p.kind;
      });
      if (P.length) F.A.needsUpdate = F.B.needsUpdate = F.C.needsUpdate = true;
      for (const d of D) {
        d.t += dt;
        const g = d.grow ? 0.35 + 0.65 * (1 - Math.exp(-d.t / d.grow)) : 1;
        put(d.i, d.x, d.z, d.rot, d.size * g, d.cell, d.alpha, max(0.25, 1 - d.t / 25), 1);
      }
      let o = SPLAT + FOOT;
      for (const s of dark) if (o < K.max) put(o++, s.x, s.z, 0, s.size, 3, s.a, 0, 1);
      for (const s of rings) if (o < K.max) put(o++, s.x, s.z, 0, s.size, 3, s.a, 1, 1);
      for (; o < K.max; o++) K.B.array[o * 4 + 1] = 0;
      K.A.needsUpdate = K.B.needsUpdate = true;
    },
  };
  return fx;
}
