// A coarse physical sheet drives a denser pleated render mesh. The collar is pinned.
// All constraints run in cape space so an instantaneous change of course cannot stretch the hem.
export function mantle(mesh, n, h, rag) {
  const cols = 10,
    rows = 12,
    nodes = [],
    links = [];
  const index = (x, y) => x + y * (cols + 1);
  const point = (x, y) => nodes[index(x, y)];
  for (let y = 0; y <= rows; y++)
    for (let x = 0; x <= cols; x++) {
      const u = x / cols - 0.5,
        v = y / rows;
      const base = [
        u * (0.51 + 0.68 * v),
        -v * 1.22 + 0.117 * u * u * v,
        -0.049 + 0.043 * Math.sin(x * 2.56 + v),
      ];
      nodes.push({ x: base.slice(), old: base.slice(), base, u, v });
      function link(dx, dy, k) {
        if (x < dx || y < dy || x - dx > cols) return;
        const a = point(x, y),
          b = point(x - dx, y - dy);
        links.push([a, b, Math.hypot(...base.map((c, i) => c - b.base[i])), k]);
      }
      link(1, 0, 0.84);
      link(0, 1, 0.98);
      link(1, 1, 0.28);
      if (x < cols && y > 0) link(-1, 1, 0.28);
      link(0, 2, 0.36);
    }
  let last = -1,
    bank = 0,
    windClock = 0,
    oldSpeed = 0;
  const dt = 1 / 90;
  function integrate(t, speed, twist) {
    const surge = (speed - oldSpeed) * 95;
    oldSpeed += 0.14 * (speed - oldSpeed);
    for (const { x, old, base, u, v } of nodes) {
      if (!v) continue;
      const gust = Math.sin(t * 4.25 - 3.3 * v + 1.7 * u) + 0.65 * Math.sin(8.6 * t - 6.1 * v - 4.4 * u);
      const acc = [
        0.96 * gust + twist * (22 + v * 15),
        -5.4 + speed * 3.7 + gust * 0.59,
        -0.65 + gust * 1.59 - speed * 8.6 - surge * 0.62,
      ];
      for (let j = 0; j < 3; j++) {
        let cur = x[j];
        x[j] += (x[j] - old[j]) * 0.957 + dt * dt * (acc[j] + (base[j] - x[j]) * (j === 2 ? 17 : 35));
        old[j] = cur;
      }
    }
    for (let pass = 0; pass < 4; pass++) {
      for (const [a, b, rest, k] of links) {
        let l = 0;
        for (let j = 0; j < 3; j++) l += (a.x[j] - b.x[j]) ** 2;
        const f = k * (1 - rest / Math.sqrt(l + 1e-9)) * (b.v ? 0.5 : 1);
        for (let j = 0; j < 3; j++) {
          const d = (a.x[j] - b.x[j]) * f;
          a.x[j] -= d;
          if (b.v) b.x[j] += d;
        }
      }
      for (const a of nodes) if (a.v) a.x[2] = Math.min(0.026 + 0.19 * a.v, a.x[2]);
    }
  }
  return (t, run, turn) => {
    if (last < 0 || last > t || t - last > 0.28) {
      for (const a of nodes) {
        a.x = a.base.slice();
        a.old = a.x.slice();
      }
      windClock = t - 0.11;
      bank = 0.11;
      oldSpeed = run;
    } else bank += t - last;
    last = t;
    while (bank >= dt) {
      windClock += dt;
      integrate(windClock, run, turn);
      bank -= dt;
    }
    let p = mesh.attributes.position;
    for (let j = 0; j <= h; j++)
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * cols,
          y = (j / h) * rows,
          u = Math.min(cols - 1, Math.floor(x)),
          v = Math.min(rows - 1, Math.floor(y));
        const a = point(u, v).x,
          b = point(u + 1, v).x,
          c = point(u, v + 1).x,
          d = point(u + 1, v + 1).x;
        const interp = (k) =>
          (a[k] * (1 - x + u) + b[k] * (x - u)) * (1 - y + v) +
          (c[k] * (1 - x + u) + d[k] * (x - u)) * (y - v);
        const fold =
          Math.cos(i * 0.97 - y * 0.11 + 0.43 * Math.cos(t * 4 - y * 0.37)) * (0.018 + (0.011 * j) / h);
        p.setXYZ(j * (n + 1) + i, interp(0), interp(1) - rag[i] * (j / h) ** 8, interp(2) + fold);
      }
    p.needsUpdate = true;
    mesh.computeVertexNormals();
  };
}
