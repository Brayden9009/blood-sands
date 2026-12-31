import * as T from 'three';
import { clamp, ramp, mix, sin, cos, PI, tau, group, place, pose, blade, brass, cyl } from './models';
import { map, mortality, attachNormalAndRoughness } from './surfaces';
import { lightField } from './lighting';
import { note } from './audio';

export const INTRO_LENGTH = 42;
const v = (...args) => new T.Vector3(...args);
const shieldMap = map('shield');

// Smooth cubic ease-in-out and quadratic Bezier interpolation for AAA trailer camera choreography
const ease = (x) => {
  const c = clamp(x);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const bezier = (a, b, c, t) => {
  const u = 1 - t;
  return u * u * a + 2 * u * t * b + t * t * c;
};

// A convex shield with a raised central boss, radial UVs and a rolled bronze edge.
function makeShield(parent) {
  const root = group(parent);
  const g = new T.RingGeometry(0.00001, 0.52, 96, 24),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const radius = Math.hypot(p.getX(i), p.getY(i)) / 0.52;
    p.setZ(i, 0.054 * (1 - radius ** 2) + 0.13 * Math.sqrt(Math.max(0, 1 - (radius / 0.35) ** 2)));
  }
  g.computeVertexNormals();
  const disc = place(
    root,
    new T.Mesh(
      g,
      (() => {
        const sm = lightField(
          new T.MeshPhysicalMaterial({
            map: shieldMap,
            metalness: 0.68,
            roughness: 0.34,
            clearcoat: 0.36,
            clearcoatRoughness: 0.24,
            emissiveMap: shieldMap,
            emissive: 0x1e160f,
            envMapIntensity: 1.5,
            side: T.DoubleSide,
          }),
        );
        attachNormalAndRoughness(sm, shieldMap, {
          strength: 2.3,
          normalScale: 0.85,
          roughMin: 0.2,
          roughMax: 0.56,
        });
        return sm;
      })(),
    ),
  );
  disc.castShadow = disc.receiveShadow = true;
  const rim = place(root, new T.Mesh(new T.TorusGeometry(0.513, 0.018, 8, 72), brass));
  rim.castShadow = true;
  cyl(root, 0x381e12, 0, 0, -0.05, 0.021, 0.021, 0.54, 10);
  return root;
}

// Each petal rotates about its own stem and settles independently on the sand.
function petals(scene, camera) {
  const path = new T.Shape();
  path.moveTo(0, -0.055);
  path.bezierCurveTo(-0.115, 0.036, -0.033, 0.08, 0, 0.047);
  path.bezierCurveTo(0.051, 0.075, 0.078, 0.008, 0, -0.055);
  const geometry = new T.ShapeGeometry(path, 4);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getX(i) ** 2 * 7);
  geometry.computeVertexNormals();
  const flowers = place(
    scene,
    new T.InstancedMesh(geometry, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.72 }), 245),
  );
  flowers.frustumCulled = false;
  const matrix = new T.Object3D();
  const seeds = Array.from({ length: flowers.count }, (_, i) => {
    flowers.setColorAt(i, new T.Color([0x9b0306, 0xe22919, 0x690412, 0xffbe4f, 0x99050b][i % 5]));
    return [Math.random() * tau, Math.random() * 6, Math.random() * 4.8, Math.random() * tau, Math.random()];
  });
  const statsMat = new T.Matrix4();
  const statsPos = new T.Vector3();
  const statsScale = new T.Vector3();
  const statsQuat = new T.Quaternion();
  const update = (t) => {
    flowers.visible = t >= 5 && t < 21.5;
    if (!flowers.visible) return;
    for (let i = 0; i < seeds.length; i++) {
      const [a, d, delay, phase, k] = seeds[i];
      const f = clamp((t - 5 - delay) / (4.4 + k * 3.5));
      const spin = phase + f * 15;
      const drift = d + (1 - f) * 5.5;
      matrix.position.set(
        drift * cos(a) + 0.65 * sin(spin * 0.54),
        0.026 + (1 - f) * 6.08 + 0.19 * sin(spin) * Math.sin(f * PI),
        drift * sin(a) + 0.45 * cos(spin * 0.72),
      );
      matrix.rotation.set(mix(spin, -PI / 2, ramp(f, 0.91, 1)), (1 - f) * sin(spin), spin * 1.13);
      // Keep falling petals clear of the camera lens so none ever fills the frame
      const camDist = camera ? matrix.position.distanceTo(camera.position) : 99;
      const camFade = ramp(camDist, 1.45, 2.55);
      matrix.scale.setScalar(camFade <= 0.001 ? 0 : (0.35 + k * 0.51) * camFade);
      matrix.updateMatrix();
      flowers.setMatrixAt(i, matrix.matrix);
    }
    flowers.instanceMatrix.needsUpdate = true;
  };
  update.stats = () => {
    if (!flowers.visible) return { visible: false, count: flowers.count, nonZero: 0, minDist: null, within145: 0 };
    let nonZero = 0, within145 = 0, minDist = Infinity;
    for (let i = 0; i < flowers.count; i++) {
      flowers.getMatrixAt(i, statsMat);
      statsMat.decompose(statsPos, statsQuat, statsScale);
      const sc = Math.max(Math.abs(statsScale.x), Math.abs(statsScale.y), Math.abs(statsScale.z));
      if (sc > 0.001) {
        nonZero++;
        const d = camera ? statsPos.distanceTo(camera.position) : 999;
        if (d < minDist) minDist = d;
        if (d < 1.45) within145++;
      }
    }
    return { visible: true, count: flowers.count, nonZero, minDist: minDist === Infinity ? null : +minDist.toFixed(3), within145 };
  };
  return update;
}

export function createOpening({
  scene,
  camera,
  hero,
  enemies,
  fighter,
  remove,
  frame,
  playCamera,
  spray,
  dustBurst,
  sparkBurst,
  flash,
  setGateLift,
}) {
  const props = group(scene),
    shield = makeShield(props),
    sword = blade(props),
    shower = petals(props, camera);
  const extras = [];
  const point = v();
  const cast = (...args) => {
    const a = fighter(...args);
    extras.push(a);
    return a;
  };
  function setup() {
    props.visible = true;
    // Fallen arena weapons resting on the sunlit sand near the gladiator
    shield.position.set(2.35, 0.08, -1.55);
    shield.rotation.set(-PI / 2 + 0.14, 0.42, 0.25);
    sword.position.set(-1.35, 0.06, -1.85);
    sword.rotation.set(PI / 2, 0.35, 1.12);
    for (const args of [
      [0, 0],
      [2, 0],
      [0, 1],
      [2, 1],
      [0, 2],
    ]) {
      const ex = cast(...args);
      ex.root.visible = false;
      ex.root.position.set(0, 3.7, -17.3);
    }
    if (setGateLift) setGateLift(0, true);
  }
  function finish() {
    for (let a of extras) remove(a);
    extras.length = 0;
    for (let { a } of enemies) mortality(a, true);
    shower(0);
    props.visible = false;
    hero.root.visible = true;
    hero.root.position.set(0, 0, 0);
    hero.root.rotation.y = PI;
    camera.userData.shot = null;
    flash.intensity = 0.001;
    if (setGateLift) setGateLift(1, true);
  }
  function lens(x, y, z, tx, ty, tz, fov, aperture = 3, shake = 0) {
    frame(x, y, z, tx, ty, tz, fov, shake);
    camera.userData.shot = { focus: camera.position.distanceTo(point.set(tx, ty, tz)), aperture };
  }

  function stands(t, dt) {
    const [patient, man, infected, rescuer, turned] = extras;
    const bite = ramp(t, 22.8, 23.4) - ramp(t, 24.0, 24.7);
    const recoil = ramp(t, 23.2, 23.6) - ramp(t, 24.0, 25.1);
    const twist = ramp(t, 25.3, 26.2);
    const secondBite = ramp(t, 26.0, 26.7) - ramp(t, 27.3, 28.2);
    patient.root.position.set(-0.76 + bite * 0.61, 3.7, -17.34);
    patient.root.rotation.y = 1.34;
    pose(patient, t, { lean: bite * 0.25, attack: bite });
    for (let a of [man, infected]) {
      a.root.position.set(0.46 + 0.094 * recoil + 0.154 * secondBite, 3.7, -17.27 + 0.245 * secondBite);
      a.root.rotation.y = -0.43 + 1.87 * twist;
      pose(a, t, { lean: -0.14 - 0.16 * recoil + 0.22 * twist + 0.18 * secondBite, hit: recoil * 0.7 });
    }
    const reach = ramp(t, 24.0, 25.5),
      stagger = ramp(t, 26.6, 27.2);
    for (let a of [rescuer, turned]) {
      a.root.position.set(1.82 - 0.33 * reach + 0.11 * stagger - 0.052 * secondBite, 3.7, -17.19);
      a.root.rotation.y = -1.21 + 1.55 * ramp(t, 27.6, 28.8);
      pose(a, t, { lean: -0.13 + 0.15 * reach - 0.21 * secondBite, move: sin(PI * reach) * 0.75 });
    }
    patient.root.visible = t >= 21.5 && t < 32.2;
    man.root.visible = t >= 21.5 && t < 24.8;
    infected.root.visible = t >= 24.8 && t < 32.2;
    rescuer.root.visible = t >= 21.5 && t < 27.9;
    turned.root.visible = t >= 27.9 && t < 32.2;
    for (let [when, x] of [
      [23.3, 0.19],
      [26.6, 1.31],
    ]) {
      if (t >= when && t - dt < when) {
        spray(v(x, 3.7, -17.12), 28, 0x8f0b04, 2.6, 1.62);
        note('snarl', 0.88);
      }
    }
    // Framed cleanly against dark vaulted arches & roaring torch fires (smooth eased sweep, never bright flat cutouts)
    if (t < 27.5) {
      const q = ease((t - 21.5) / 6.0);
      const cx = bezier(-1.85, 0.65, 2.15, q);
      const cy = bezier(5.1, 5.45, 5.2, q);
      const cz = bezier(-14.1, -14.7, -14.25, q);
      const tx = mix(-0.15, 1.1, q);
      lens(cx, cy, cz, tx, 5.05, -17.3, mix(41, 36, q), 9, 0.055 * (bite + secondBite));
    } else {
      const q = ease((t - 27.5) / 4.5);
      const cx = bezier(2.15, 7.2, 6.4, q);
      const cy = bezier(5.2, 11.2, 4.6, q);
      const cz = bezier(-14.25, -4.5, 1.8, q);
      lens(cx, cy, cz, mix(1.0, 0.0, q), mix(5.05, 1.9, q), mix(-17.3, -9.5, q), mix(36, 56, q), 2.2, 0.025);
    }
  }

  function animate(t, dt) {
    const at = (k) => t >= k && t - dt < k;

    // Gate choreography: iron portcullis gates slam open at t = 32.0s!
    if (setGateLift) {
      const lift = t < 32.0 ? 0 : ease((t - 32.0) / 1.35);
      setGateLift(lift);
    }

    // Hero posture across the 4 trailer sequences
    const celebrate = ramp(t, 10.2, 11.6) - ramp(t, 14.8, 16.0);
    const turnToHorde = ease((t - 16.0) / 2.2);
    const heroYaw = mix(0.28, PI, turnToHorde);
    const brace = ease((t - 36.4) / 1.4);
    hero.root.visible = true;
    hero.root.position.set(0, 0, 0);
    hero.root.rotation.y = heroYaw;
    pose(hero, t, {
      celebrate: t < 16.5 ? celebrate : 0,
      move: t >= 16.0 && t < 18.2 ? sin(PI * turnToHorde) * 0.45 : 0,
      block: t >= 36.4 ? brace * 0.65 : 0,
      lean: t >= 36.4 ? brace * 0.14 : 0,
    });

    // Enemies choreography:
    // Indices 0..5: frontline undead pouring from the 4 open portcullis gates at t >= 32.0s
    // Indices 6+: secondary horde waves surging behind them
    const gateAngles = [PI / 4, (3 * PI) / 4, (5 * PI) / 4, (7 * PI) / 4];
    enemies.forEach((e, i) => {
      const { a, p, origin } = e;
      if (t < 32.0) {
        // During Shots 1-2, keep 3 fallen/stirring silhouettes far in the background mist for depth
        if (i < 3) {
          a.root.visible = t >= 9.0 && t < 21.5;
          const rise = ease((t - 16.8 - i * 0.45) / 2.4);
          p.set((i - 1) * 3.4, 0, -6.2 - (i % 2) * 1.4);
          a.root.rotation.y = Math.atan2(-p.x, -p.z);
          pose(a, t, { fall: 1 - rise, move: rise > 0.85 ? 0.35 : 0 });
        } else {
          a.root.visible = false;
        }
      } else {
        // Shot 4 (32.0..42.0s): Massive multi-archetype Roman undead horde surges through the slammed-open gates!
        const gateIdx = i % 4;
        const gAng = gateAngles[gateIdx];
        const delay = Math.floor(i / 4) * 0.55 + (i % 4) * 0.14;
        const q = clamp((t - 32.15 - delay) / 4.2);
        a.root.visible = q > 0.01;
        if (!a.root.visible) return;
        const eq = ease(q);
        const startX = sin(gAng) * 16.2 + (i % 3 - 1) * 0.65;
        const startZ = -cos(gAng) * 16.2 + (i % 2 - 0.5) * 0.65;
        const tx = mix(startX, origin.x, eq);
        const tz = mix(startZ, origin.z, eq);
        p.set(tx, 0, tz);
        a.root.rotation.y = Math.atan2(-tx, -tz);
        pose(a, t, { move: e.fast ? 0.96 : 0.72, lean: e.fast ? 0.22 : 0.08 });
      }
    });

    // Dust plumes & booming gate-slam SFX when portcullises slam open
    if (at(32.05)) {
      note('boom', 2.4, 0.52);
      for (const ga of gateAngles) {
        const gx = sin(ga) * 14.8,
          gz = -cos(ga) * 14.8;
        if (dustBurst) dustBurst(v(gx, 0.1, gz), 18, 0xc99c6e, 3.2);
        else spray(v(gx, 0, gz), 18, 0xc99c6e, 2.5, 0.25);
      }
    }
    if (at(33.2)) {
      note('snarl', 0.92, 0.78);
      for (const ga of [PI / 4, (7 * PI) / 4]) {
        if (dustBurst) dustBurst(v(sin(ga) * 12.2, 0.1, -cos(ga) * 12.2), 14, 0xba8d5f, 2.8);
      }
    }
    if (at(36.8)) note('slash', 0.75, 0.82);
    if (at(41.4)) note('boom', 2.1, 0.54);

    // === 4 SMOOTH EASED CINEMATIC CAMERA SEQUENCES ===
    if (t < 9.5) {
      // Shot 1 (0..9.5s): Dramatic sweeping high-to-low Colosseum descent through golden sunbeams & arch fires
      const q = ease(t / 9.5);
      const cx = bezier(10.8, 7.6, -2.4, q);
      const cy = bezier(15.6, 8.4, 1.95, q);
      const cz = bezier(11.4, 9.2, 5.2, q);
      const tx = bezier(-1.2, -0.4, 0.0, q);
      const ty = bezier(4.8, 2.6, 1.35, q);
      const tz = bezier(-6.0, -2.0, -0.4, q);
      lens(cx, cy, cz, tx, ty, tz, mix(60, 44, q), mix(1.4, 3.2, q));
    } else if (t < 16.5) {
      // Shot 2A (9.5..16.5s): Hero close-up slow-orbit reveal keeping full raised gladius in frame
      const q = ease((t - 9.5) / 7.0);
      const ang = mix(-0.46, 0.68, q);
      const rad = mix(4.05, 3.45, sin(q * PI));
      const cx = sin(ang) * rad;
      const cz = cos(ang) * rad;
      const cy = mix(1.52, 1.38, q) + 0.10 * sin(q * PI);
      // Warm front key-fill so the helmet visor, sun cuirass, and raised gauntlet read cleanly
      flash.position.set(cx * 0.68 + 0.35, 2.15, cz * 0.68 + 0.35);
      flash.intensity = 5.2;
      // Rack-focus keeping whole raised sword & Murmillo helmet framed cleanly
      lens(cx, cy, cz, -0.08 * celebrate, mix(1.52, 1.68, q), 0, mix(46, 42, q), mix(3.8, 2.8, q));
    } else if (t < 21.5) {
      flash.intensity = 0.001;
      // Shot 2B (16.5..21.5s): Low heroic pull-back as hero turns to face the rising dead in the mist
      const q = ease((t - 16.5) / 5.0);
      const cx = bezier(1.9, 0.5, -1.65, q);
      const cy = bezier(1.22, 1.05, 1.55, q);
      const cz = bezier(2.2, 3.1, 3.45, q);
      lens(cx, cy, cz, 0, mix(1.38, 1.15, q), mix(0, -3.5, q), mix(36, 48, q), mix(4.2, 2.2, q));
      if (at(17.4)) note('snarl', 0.78, 0.74);
    } else if (t < 32.0) {
      // Shot 3 (21.5..32.0s): Crowd plague outbreak framed against dark vaulted arches & roaring fires
      stands(t, dt);
    } else if (t < 36.4) {
      // Shot 4A (32.0..36.4s): Low dramatic angle facing the slammed-open dark portcullis gate as the horde pours out!
      const q = ease((t - 32.0) / 4.4);
      const cx = bezier(-1.5, 1.2, 2.6, q);
      const cy = bezier(1.35, 1.85, 2.35, q);
      const cz = bezier(-1.5, 1.2, 3.6, q);
      const tx = bezier(4.8, 2.2, 0.4, q);
      const ty = bezier(1.55, 1.35, 1.2, q);
      const tz = bezier(-12.5, -10.5, -8.2, q);
      const slamShake = (1 - ramp(t, 32.0, 33.4)) * 0.12;
      lens(cx, cy, cz, tx, ty, tz, mix(50, 46, q), 2.2, slamShake);
    } else if (t < 39.2) {
      // Shot 4B (36.4..39.2s): Hero braces his bronze shield & angles gladius as the horde closes in
      const q = ease((t - 36.4) / 2.8);
      const cx = bezier(-2.15, -1.65, -0.75, q);
      const cy = bezier(1.18, 1.42, 1.88, q);
      const cz = bezier(-1.85, 0.45, 2.85, q);
      lens(cx, cy, cz, 0, mix(1.42, 1.22, q), mix(0, -1.0, q), mix(40, 48, q), mix(4.8, 1.8, q));
    } else {
      // Shot 4C (39.2..42.0s): Seamless eased sweep directly into the live combat camera
      camera.userData.shot = { focus: 5.6, aperture: 1.1 };
      playCamera(ease((t - 39.2) / 2.8));
    }
    shower(t);
  }
  return { setup, animate, finish, petalStats: () => shower.stats() };
}
