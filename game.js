import { shadowRig } from './lighting';
import { createOpening, INTRO_LENGTH } from './opening';
import * as T from 'three';
import {
  actor,
  pose,
  mesh,
  group,
  place,
  clamp,
  min,
  max,
  abs,
  tau,
  PI,
  sin,
  cos,
  r,
  ramp,
  mix,
} from './models';
import { world, glow, mark, blood } from './world';
import { song, note, syncIntro } from './audio';

const vec = (...args) => new T.Vector3(...args),
  atan = Math.atan2;
const delta = (a, b) => atan(sin(a - b), cos(a - b));

// Richer Wave I frontline formation: Thralls, Plague Runners, Shielded Legionaries, and a looming Colosseum Brute
const wave1Front = [
  { type: 0, variant: 0, x: -3.2, z: -4.2 },
  { type: 5, variant: 1, x: -1.15, z: -4.8 }, // Undead Legionary (Scutum shield)
  { type: 4, variant: 0, x: 1.35, z: -3.7 },  // Plague Runner
  { type: 0, variant: 2, x: 3.35, z: -4.6 },
  { type: 5, variant: 0, x: -4.6, z: -6.4 },  // Undead Legionary
  { type: 4, variant: 1, x: 4.4, z: -6.2 },   // Plague Runner
  { type: 3, variant: 0, x: 0.2, z: -7.8 },   // Colosseum Brute / Executioner
  { type: 0, variant: 1, x: -2.4, z: -7.4 },
];

const $ = (id) => document.getElementById(id);

export function createGame(canvas, events, save, input) {
  const {
    scene,
    camera,
    render,
    software,
    weakGpu,
    gpuName,
    size,
    setQualityTier,
    renderer,
    still,
    mask,
    setWeather,
    getWeather,
    setGateLift,
    weatherNames,
  } = world(canvas);
  const contacts = shadowRig(scene, mask, software);
  const cache = new Map(),
    actors = [],
    enemies = [],
    fx = [],
    sparkFx = [],
    dustFx = [],
    stains = [],
    arrows = [];

  function fighter(type, variant = 0) {
    let key = type + '-' + variant;
    const list = cache.get(key) || [];
    cache.set(key, list);
    let a = list.find((m) => !m.used);
    if (!a) {
      a = actor(scene, type, variant);
      a.shadow = mark(scene, 0, 0.017, 0, type === 3 ? 2.15 : 1.64, type === 3 ? 1.55 : 1.14, undefined, 0x161214, 0.72);
      if (type !== 1) {
        a.warning = mesh(
          scene,
          new T.RingGeometry(0.68, 0.78, 44),
          new T.MeshBasicMaterial({ color: 0xff4919, depthWrite: false, transparent: true, side: T.DoubleSide }),
          0,
          0.032,
          0,
        );
        a.warning.visible = false;
        a.warning.rotation.x = -PI / 2;
        a.warning.castShadow = false;
        if (type === 3) {
          // Secondary inner fiery warning ring for Brute Ground-Slam Shockwave
          a.slamRing = mesh(
            scene,
            new T.RingGeometry(0.15, 0.96, 48),
            new T.MeshBasicMaterial({
              color: 0xff6a1a,
              depthWrite: false,
              transparent: true,
              opacity: 0.28,
              blending: T.AdditiveBlending,
              side: T.DoubleSide,
            }),
            0,
            0.028,
            0,
          );
          a.slamRing.visible = false;
          a.slamRing.rotation.x = -PI / 2;
          a.slamRing.castShadow = false;
        }
      }
      list.push(a);
      actors.push(a);
    }
    a.used = true;
    a.root.visible = true;
    for (let part of a.head.children) part.visible = true;
    if (a.glb?.legionShield) a.glb.legionShield.visible = true;
    a.root.position.set(0, 0, 0);
    a.root.rotation.set(0, 0, 0);
    a.shadow.visible = false;
    return a;
  }

  function remove(a) {
    a.used = a.root.visible = a.shadow.visible = false;
    if (a.warning) a.warning.visible = false;
    if (a.slamRing) a.slamRing.visible = false;
  }

  const hero = fighter(1),
    pos = hero.root.position;
  const state = {},
    dummy = new T.Object3D(),
    tmpCol = new T.Color();
  let age = 0,
    elapsed = 0,
    shake = 0,
    slashing = 0,
    chain = 0,
    run = 0,
    dir = 1,
    dash = 0,
    immune = 0,
    spin = 0,
    hurting = 0,
    combo = 0,
    comboTime = 0,
    pending = 0,
    spawnDelay = 0,
    defeat = 0,
    intermission = -1,
    phase = 'idle',
    bashAnim = 0,
    bashCool = 0,
    blockBlend = 0,
    hitStop = 0,
    slowMo = 0,
    bossSlowMo = 0,
    fovPunch = 0,
    furyBuff = 0,
    blockHeldTime = 99,
    wasBlocking = false,
    riposteTimer = 0,
    riposteSwing = false,
    bufStrike = 0,
    bufBash = 0,
    bufDash = 0,
    lungeTime = 0;

  let targetAngle = PI,
    dashVec = vec(),
    lungeVec = vec(),
    cameraFocus = vec(),
    renderQuality = software ? 0.72 : weakGpu ? 0.88 : 1,
    qualityMode = ['auto', 'low', 'medium', 'high'].includes(save.quality) ? save.quality : 'auto',
    effectiveTier = 'low',
    CAMPAIGN_WAVES = 5,
    endless = false,
    runTime = 0,
    godMode = false;
  const qualityOrder = ['auto', 'low', 'medium', 'high'];
  function applyQualityMode(mode) {
    qualityMode = qualityOrder.includes(mode) ? mode : 'auto';
    save.quality = qualityMode;
    state.quality = qualityMode;
    if (qualityMode === 'low') {
      effectiveTier = 'low';
      renderQuality = software ? 0.72 : 0.88;
      setQualityTier('low');
    } else if (qualityMode === 'medium') {
      effectiveTier = 'medium';
      renderQuality = 0.9;
      setQualityTier('medium');
    } else if (qualityMode === 'high') {
      effectiveTier = 'high';
      renderQuality = 1.0;
      setQualityTier('high');
    } else {
      effectiveTier = weakGpu ? 'low' : 'high';
      renderQuality = software ? 0.72 : weakGpu ? 0.88 : 1.0;
      setQualityTier(effectiveTier);
    }
    state.tier = effectiveTier;
    return qualityMode;
  }
  applyQualityMode(qualityMode);
  const motion = vec(),
    toHero = vec();
  const metrics = {
    parries: 0,
    ripostes: 0,
    shieldBreaks: 0,
    craters: 0,
    pickupsDropped: 0,
    pickupsCollected: 0,
    bufferedFires: 0,
    bossSlowMos: 0,
  };

  // === 1. CRISP DIRECTIONAL BLOOD-MIST DROPLETS (replaces chunky sphere blobs!) ===
  const dropGeo = new T.OctahedronGeometry(1, 0);
  const droplets = new T.InstancedMesh(
    dropGeo,
    new T.MeshStandardMaterial({ roughness: 0.25, metalness: 0.08 }),
    420,
  );
  droplets.frustumCulled = false;
  droplets.count = 0;
  scene.add(droplets);

  function spray(p, n, color = 0x760705, speed = 3.6, height = 1.28) {
    for (let i = 0; i < n; i++) {
      let a = r() * tau,
        v = (0.35 + r() * 0.95) * speed;
      fx.push({
        x: p.x + (r() - 0.5) * 0.18,
        y: p.y + height + (r() - 0.5) * 0.24,
        z: p.z + (r() - 0.5) * 0.18,
        t: 0,
        life: 0.42 + r() * 0.36,
        dx: v * sin(a),
        dy: r() * speed * 0.95 + 0.65,
        dz: v * cos(a),
        c: color,
        // Sleek elongated droplet radius (0.004..0.011 instead of fat 0.025 spheres!)
        h: r() ** 1.8 * 0.007 + 0.004,
      });
    }
  }

  // === 2. HOT GOLDEN-ORANGE METALLIC CLASH SPARKS (additive elongated streaks) ===
  const sparkGeo = new T.CylinderGeometry(0.0022, 0.0075, 1, 5);
  const sparkMesh = new T.InstancedMesh(
    sparkGeo,
    new T.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    260,
  );
  sparkMesh.frustumCulled = false;
  sparkMesh.count = 0;
  scene.add(sparkMesh);

  function sparkBurst(p, n = 18, speed = 6.2, height = 1.24, color = 0xffcb5c) {
    for (let i = 0; i < n; i++) {
      let a = r() * tau,
        v = (0.45 + r() * 0.85) * speed;
      sparkFx.push({
        x: p.x + (r() - 0.5) * 0.14,
        y: p.y + height + (r() - 0.5) * 0.18,
        z: p.z + (r() - 0.5) * 0.14,
        t: 0,
        life: 0.18 + r() * 0.24,
        dx: v * sin(a),
        dy: r() * speed * 0.72 + 1.1,
        dz: v * cos(a),
        c: i % 3 === 0 ? 0xfff4cc : color,
        len: 0.14 + r() * 0.22,
      });
    }
  }

  // === 3. RISING ARENA SAND-DUST PUFFS (soft alpha billboards for dashes, slams, bashes) ===
  const dustMesh = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({
      map: mask,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      color: 0xc9a374,
    }),
    140,
  );
  dustMesh.frustumCulled = false;
  dustMesh.count = 0;
  scene.add(dustMesh);

  function dustBurst(p, n = 10, color = 0xc9a072, speed = 2.2) {
    for (let i = 0; i < n; i++) {
      let a = r() * tau,
        v = (0.3 + r() * 0.8) * speed;
      dustFx.push({
        x: p.x + (r() - 0.5) * 0.35,
        y: max(0.08, p.y + 0.12 + r() * 0.18),
        z: p.z + (r() - 0.5) * 0.35,
        t: 0,
        life: 0.55 + r() * 0.45,
        dx: v * sin(a),
        dy: 0.45 + r() * 0.9,
        dz: v * cos(a),
        s0: 0.28 + r() * 0.24,
        s1: 1.05 + r() * 0.65,
        c: color,
      });
    }
  }

  const vertical = vec(0, 1, 0),
    velocity = vec();

  function effects(dt) {
    // Update blood-mist droplets
    let count = 0;
    for (let i = fx.length - 1; i >= 0; i--) {
      let f = fx[i];
      f.t += dt;
      f.dy -= 15.5 * dt;
      f.x += f.dx * dt;
      f.y += f.dy * dt;
      f.z += f.dz * dt;
      if (f.y < 0 || f.t > f.life || count >= 420) {
        fx.splice(i, 1);
        continue;
      }
      const fade = 1 - f.t / f.life;
      dummy.position.set(f.x, f.y, f.z);
      velocity.set(f.dx, f.dy, f.dz);
      const spd = velocity.length();
      dummy.scale.set(f.h * fade, f.h * (2.6 + spd * 1.15) * fade, f.h * fade);
      dummy.quaternion.setFromUnitVectors(vertical, velocity.normalize());
      dummy.updateMatrix();
      droplets.setMatrixAt(count, dummy.matrix);
      droplets.setColorAt(count++, tmpCol.setHex(f.c));
    }
    droplets.count = count;
    droplets.instanceMatrix.needsUpdate = true;
    if (droplets.instanceColor) droplets.instanceColor.needsUpdate = true;

    // Update hot golden-orange clash sparks
    let sc = 0;
    for (let i = sparkFx.length - 1; i >= 0; i--) {
      let f = sparkFx[i];
      f.t += dt;
      f.dy -= 13.5 * dt;
      f.x += f.dx * dt;
      f.y += f.dy * dt;
      f.z += f.dz * dt;
      if (f.y < 0.02 || f.t > f.life || sc >= 260) {
        sparkFx.splice(i, 1);
        continue;
      }
      const fade = 1 - f.t / f.life;
      dummy.position.set(f.x, f.y, f.z);
      velocity.set(f.dx, f.dy, f.dz);
      dummy.scale.set(fade * 1.1, f.len * (0.6 + fade * 0.9), fade * 1.1);
      dummy.quaternion.setFromUnitVectors(vertical, velocity.normalize());
      dummy.updateMatrix();
      sparkMesh.setMatrixAt(sc, dummy.matrix);
      sparkMesh.setColorAt(sc++, tmpCol.setHex(f.c));
    }
    sparkMesh.count = sc;
    sparkMesh.instanceMatrix.needsUpdate = true;
    if (sparkMesh.instanceColor) sparkMesh.instanceColor.needsUpdate = true;

    // Update arena sand-dust puffs (camera-facing billboards)
    let dc = 0;
    for (let i = dustFx.length - 1; i >= 0; i--) {
      let f = dustFx[i];
      f.t += dt;
      f.dx *= Math.exp(-dt * 2.8);
      f.dz *= Math.exp(-dt * 2.8);
      f.x += f.dx * dt;
      f.y += f.dy * dt;
      f.z += f.dz * dt;
      if (f.t > f.life || dc >= 140) {
        dustFx.splice(i, 1);
        continue;
      }
      const q = f.t / f.life;
      const scVal = mix(f.s0, f.s1, q) * Math.sin(q * PI);
      dummy.position.set(f.x, f.y, f.z);
      dummy.quaternion.copy(camera.quaternion);
      dummy.scale.set(scVal, scVal, 1);
      dummy.updateMatrix();
      dustMesh.setMatrixAt(dc, dummy.matrix);
      dustMesh.setColorAt(dc++, tmpCol.setHex(f.c));
    }
    dustMesh.count = dc;
    dustMesh.instanceMatrix.needsUpdate = true;
    if (dustMesh.instanceColor) dustMesh.instanceColor.needsUpdate = true;

    // Update physical shattered shield splinters (tumble, bounce & settle on the arena sand)
    let splC = 0;
    for (let i = 0; i < splinters.length && splC < 260; i++) {
      const sp = splinters[i];
      if (!sp.settled) {
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.z += sp.vz * dt;
        sp.vy -= 14.5 * dt;
        sp.rx += sp.vrx * dt;
        sp.ry += sp.vry * dt;
        sp.rz += sp.vrz * dt;
        if (sp.y <= 0.035) {
          sp.y = 0.035;
          sp.vy = Math.abs(sp.vy) * 0.28;
          sp.vx *= 0.45;
          sp.vz *= 0.45;
          sp.vrx *= 0.4;
          sp.vry *= 0.4;
          sp.vrz *= 0.4;
          if (Math.hypot(sp.vx, sp.vz) < 0.18 && sp.vy < 0.25) {
            sp.settled = true;
            sp.rx = 0;
            sp.rz = 0;
          }
        }
      }
      dummy.position.set(sp.x, sp.y, sp.z);
      dummy.rotation.set(sp.rx, sp.ry, sp.rz);
      dummy.scale.set(sp.sx, 1, sp.sz);
      dummy.updateMatrix();
      splinterMesh.setMatrixAt(splC, dummy.matrix);
      splinterMesh.setColorAt(splC++, tmpCol.setHex(sp.c));
    }
    splinterMesh.count = splC;
    splinterMesh.instanceMatrix.needsUpdate = true;
    if (splinterMesh.instanceColor) splinterMesh.instanceColor.needsUpdate = true;
  }

  // === 4. PHYSICAL SHATTERED SHIELD SPLINTERS (tumble & stay scattered on the sand!) ===
  const splinterGeo = new T.BoxGeometry(0.11, 0.032, 0.34);
  const splinterMesh = new T.InstancedMesh(
    splinterGeo,
    new T.MeshStandardMaterial({ roughness: 0.72, metalness: 0.24 }),
    260,
  );
  splinterMesh.frustumCulled = false;
  splinterMesh.castShadow = true;
  splinterMesh.receiveShadow = true;
  splinterMesh.count = 0;
  scene.add(splinterMesh);
  const splinters = [];
  function splinterBurst(p, n = 16) {
    const woodAndBronze = [0x4c2b16, 0x61381d, 0x3b2110, 0x6f4a2a, 0x8a5b32, 0x5c2614];
    for (let i = 0; i < n; i++) {
      const a = r() * tau,
        sp = 2.6 + r() * 4.8;
      if (splinters.length >= 260) splinters.shift();
      splinters.push({
        x: p.x + (r() - 0.5) * 0.45,
        y: 0.85 + r() * 0.55,
        z: p.z + (r() - 0.5) * 0.45,
        vx: sin(a) * sp,
        vy: 2.2 + r() * 3.8,
        vz: cos(a) * sp,
        rx: r() * tau,
        ry: r() * tau,
        rz: r() * tau,
        vrx: (r() - 0.5) * 14,
        vry: (r() - 0.5) * 12,
        vrz: (r() - 0.5) * 14,
        sx: 0.65 + r() * 0.85,
        sz: 0.6 + r() * 0.9,
        c: woodAndBronze[i % woodAndBronze.length],
        settled: false,
      });
    }
  }

  // === 5. PERSISTENT BRUTE GROUND-SLAM SCORCH / CRATER IMPACT DECALS ===
  const craterTex = (() => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const c = cv.getContext('2d');
    const g = c.createRadialGradient(128, 128, 10, 128, 128, 122);
    g.addColorStop(0, 'rgba(14,8,5,0.92)');
    g.addColorStop(0.32, 'rgba(28,15,9,0.82)');
    g.addColorStop(0.62, 'rgba(48,26,14,0.52)');
    g.addColorStop(0.84, 'rgba(92,58,34,0.22)');
    g.addColorStop(1, 'rgba(40,22,12,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    // Radial cracked scorch fissures + faint ember rim
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2 + (k % 3) * 0.09;
      const len = 62 + (k % 4) * 15;
      c.strokeStyle = k % 3 === 0 ? 'rgba(195,78,22,0.34)' : 'rgba(10,5,3,0.68)';
      c.lineWidth = k % 3 === 0 ? 2.2 : 3.4;
      c.beginPath();
      c.moveTo(128 + Math.cos(a) * 12, 128 + Math.sin(a) * 12);
      c.lineTo(128 + Math.cos(a + 0.08) * (len * 0.55), 128 + Math.sin(a + 0.08) * (len * 0.55));
      c.lineTo(128 + Math.cos(a - 0.04) * len, 128 + Math.sin(a - 0.04) * len);
      c.stroke();
    }
    const tx = new T.CanvasTexture(cv);
    tx.colorSpace = T.SRGBColorSpace;
    return tx;
  })();
  const craterMat = new T.MeshBasicMaterial({
    map: craterTex,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const craters = [];
  function scorchCrater(x, z, radius = 3.2) {
    metrics.craters++;
    if (craters.length >= 16) {
      const old = craters.shift();
      old.position.set(x, 0.024, z);
      old.rotation.z = r() * tau;
      old.scale.set(radius * 2, radius * 2, 1);
      craters.push(old);
      return;
    }
    const m = new T.Mesh(new T.PlaneGeometry(1, 1), craterMat);
    m.rotation.set(-PI / 2, 0, r() * tau);
    m.position.set(x, 0.024, z);
    m.scale.set(radius * 2, radius * 2, 1);
    scene.add(m);
    craters.push(m);
  }

  // === 6. BATTLEFIELD PICKUPS (ROMAN HEALING CHALICES & GOLD COIN POUCHES) ===
  const pickups = [];
  const chaliceGoldMat = new T.MeshStandardMaterial({
    color: 0xe6b44c,
    roughness: 0.24,
    metalness: 0.88,
    emissive: 0x6b2c08,
    emissiveIntensity: 0.35,
  });
  const chaliceWineMat = new T.MeshStandardMaterial({
    color: 0xb81212,
    roughness: 0.18,
    metalness: 0.1,
    emissive: 0xe62018,
    emissiveIntensity: 0.85,
  });
  const pouchLeatherMat = new T.MeshStandardMaterial({
    color: 0x5c361c,
    roughness: 0.82,
    metalness: 0.06,
    emissive: 0x3b2208,
    emissiveIntensity: 0.25,
  });
  const auraGeo = new T.PlaneGeometry(1.45, 1.45);
  function makePickupMesh(kind) {
    const g = new T.Group();
    if (kind === 'chalice') {
      const foot = new T.Mesh(new T.CylinderGeometry(0.08, 0.16, 0.07, 12), chaliceGoldMat);
      foot.position.y = 0.04;
      const stem = new T.Mesh(new T.CylinderGeometry(0.036, 0.048, 0.22, 10), chaliceGoldMat);
      stem.position.y = 0.18;
      const cup = new T.Mesh(new T.CylinderGeometry(0.18, 0.09, 0.22, 14), chaliceGoldMat);
      cup.position.y = 0.38;
      const wine = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 0.04, 14), chaliceWineMat);
      wine.position.y = 0.47;
      g.add(foot, stem, cup, wine);
    } else {
      const bag = new T.Mesh(new T.SphereGeometry(0.19, 12, 10), pouchLeatherMat);
      bag.scale.set(1.05, 0.86, 1.05);
      bag.position.y = 0.16;
      const tie = new T.Mesh(new T.CylinderGeometry(0.09, 0.13, 0.1, 10), chaliceGoldMat);
      tie.position.y = 0.31;
      for (let k = 0; k < 4; k++) {
        const coin = new T.Mesh(new T.CylinderGeometry(0.065, 0.065, 0.022, 10), chaliceGoldMat);
        const a = (k * tau) / 4;
        coin.position.set(sin(a) * 0.18, 0.05 + (k % 2) * 0.02, cos(a) * 0.18);
        g.add(coin);
      }
      g.add(bag, tie);
    }
    const auraMat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      uniforms: {
        uColor: { value: new T.Color(kind === 'chalice' ? 0xff4a2a : 0xffc842) },
        uOpacity: { value: 0.72 },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `
        varying vec2 vUv;
        uniform vec3 uColor;
        uniform float uOpacity;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float core = exp(-d * d * 7.2) * 0.62;
          float halo = exp(-d * d * 2.2) * 0.36;
          float edge = smoothstep(1.0, 0.58, d);
          float alpha = (core + halo) * edge * uOpacity;
          vec3 col = mix(uColor, vec3(1.0, 0.94, 0.78), core * 0.45);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const aura = new T.Mesh(auraGeo, auraMat);
    aura.rotation.x = -PI / 2;
    aura.position.y = 0.025;
    g.add(aura);
    g.userData.aura = aura;
    return g;
  }

  function spawnPickup(kind, x, z, value) {
    const m = makePickupMesh(kind);
    m.position.set(x, 0.05, z);
    scene.add(m);
    pickups.push({ kind, x, z, value, mesh: m, age: 0, phase: r() * tau });
    metrics.pickupsDropped++;
  }

  function projectCallout(worldPos, text, kind = 'dmg') {
    if (!events.callout) return;
    camera.updateMatrixWorld();
    const v = worldPos.clone();
    v.y = max(1.55, v.y || 1.85);
    v.project(camera);
    if (v.z > 1) return;
    events.callout(text, kind, v);
  }

  function stain(x, z, w) {
    if (stains.length >= 44) {
      let m = stains.shift();
      m.position.set(x, 0.014, z);
      m.scale.set(w, w * 0.8, 1);
      stains.push(m);
    } else stains.push(blood(scene, x, z, w));
  }

  // Imprints are stamped in world space at successive planted steps.
  const soles = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map: mask,
      transparent: true,
      opacity: 0.64,
      depthWrite: false,
      color: 0x392419,
    }),
    216,
  );
  soles.count = 0;
  soles.frustumCulled = false;
  scene.add(soles);
  let track = 0,
    lastFoot = 0;
  const stamp = new T.Object3D(),
    heel = vec();
  stamp.rotation.order = 'YXZ';

  function footprint() {
    const side = Math.floor((elapsed * 12 + hero.phase) / PI);
    if (lastFoot === side) return;
    lastFoot = side;
    if (!run || !motion.lengthSq() || spin) return;
    const yaw = atan(motion.x, motion.z),
      sign = side % 2 ? 1 : -1;
    heel.set(
      pos.x + sign * 0.156 * cos(yaw) - motion.x * 0.2,
      0.011,
      pos.z - sign * 0.156 * sin(yaw) - motion.z * 0.2,
    );
    if (!dash) dustBurst(heel, 2, 0xb89368, 0.6);
    for (let j = 0; j < 3; j++) {
      const d = (j - 1) * 0.123;
      stamp.position.set(heel.x + d * sin(yaw), 0.011, heel.z + d * cos(yaw));
      stamp.rotation.set(-PI / 2, yaw + sign * 0.11, 0);
      stamp.scale.set(j === 1 ? 0.14 : 0.213, j === 2 ? 0.24 : 0.16, 1);
      stamp.updateMatrix();
      soles.setMatrixAt(track++ % 216, stamp.matrix);
      soles.count = min(216, track);
    }
    soles.instanceMatrix.needsUpdate = true;
  }

  // === SLEEK FEATHERED GLSL CRESCENT SWORD SLASH-ARC RIBBON (Zero hard rectangular edges!) ===
  function makeSlashRibbon(rIn, rOut, arc, colorHex) {
    const g = new T.RingGeometry(rIn, rOut, 48, 1, 0, arc);
    const segs = 49;
    const uvAttr = g.attributes.uv;
    for (let i = 0; i < g.attributes.position.count; i++) {
      let a = (i % segs) / (segs - 1),
        inner = i < segs;
      let p = g.attributes.position;
      let scale = inner ? 1 + 0.38 * (1 - a) ** 1.4 : 1;
      p.setXYZ(i, p.getX(i) * scale, p.getY(i) * scale, 0.28 * a - 0.14);
      uvAttr.setXY(i, a, inner ? 0 : 1);
    }
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: {
        uColor: { value: new T.Color(colorHex) },
        uOpacity: { value: 0 },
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
        void main() {
          // Smooth angular taper: razor-soft tail -> bright crescent -> feathered leading edge
          float tail = smoothstep(0.0, 0.65, vUv.x);
          float tip = smoothstep(1.0, 0.84, vUv.x);
          // Smooth radial feather: glowing blade edge near vUv.y = 0.82, soft falloff both sides
          float radial = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
          float hotCore = pow(smoothstep(0.55, 0.92, vUv.y) * smoothstep(0.4, 0.95, vUv.x), 2.0);
          float alpha = tail * tip * radial * uOpacity;
          vec3 col = mix(uColor, vec3(1.0, 0.97, 0.88), hotCore * 0.65);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const m = mesh(scene, g, mat, 0, 0, 0);
    m.castShadow = false;
    m.visible = false;
    return m;
  }

  // === WORLD-SPACE BLADE-SAMPLED SLASH TRAIL RIBBON (thin, tapered, hugs actual gladius) ===
  const MAX_TRAIL_PTS = 24;
  const trailPts = [];
  const trailPosArr = new Float32Array(MAX_TRAIL_PTS * 2 * 3);
  const trailUvArr = new Float32Array(MAX_TRAIL_PTS * 2 * 2);
  const trailIdxArr = [];
  for (let i = 0; i < MAX_TRAIL_PTS - 1; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    trailIdxArr.push(a, b, c, b, d, c);
  }
  const bladeTrailGeo = new T.BufferGeometry();
  const trailPosAttr = new T.BufferAttribute(trailPosArr, 3);
  trailPosAttr.setUsage(T.DynamicDrawUsage);
  const trailUvAttr = new T.BufferAttribute(trailUvArr, 2);
  trailUvAttr.setUsage(T.DynamicDrawUsage);
  bladeTrailGeo.setAttribute('position', trailPosAttr);
  bladeTrailGeo.setAttribute('uv', trailUvAttr);
  bladeTrailGeo.setIndex(trailIdxArr);
  bladeTrailGeo.setDrawRange(0, 0);

  const bladeTrailMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: {
      uColor: { value: new T.Color(0xfff0d4) },
      uEdgeColor: { value: new T.Color(0xffffff) },
      uOpacity: { value: 0 },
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
      uniform vec3 uEdgeColor;
      uniform float uOpacity;
      void main() {
        // vUv.x: 0 (oldest tail) -> 1 (current blade). vUv.y: 0 (inner blade) -> 1 (razor outer tip)
        float along = pow(smoothstep(0.0, 0.88, vUv.x), 1.45) * smoothstep(1.0, 0.92, vUv.x);
        float across = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float hotEdge = pow(smoothstep(0.62, 0.96, vUv.y) * smoothstep(0.30, 0.98, vUv.x), 1.6);
        float alpha = clamp(along * across * uOpacity, 0.0, 0.92);
        vec3 col = mix(uColor, uEdgeColor, hotEdge * 0.82);
        gl_FragColor = vec4(col * (0.85 + hotEdge * 0.45), alpha);
      }
    `,
  });
  const bladeTrail = new T.Mesh(bladeTrailGeo, bladeTrailMat);
  bladeTrail.frustumCulled = false;
  bladeTrail.castShadow = false;
  bladeTrail.visible = false;
  scene.add(bladeTrail);
  let trailFade = 0;
  let trailMode = 0; // 0 = normal, 1 = heavy, 2 = riposte
  const tmpBladeBase = new T.Vector3();
  const tmpBladeTip = new T.Vector3();
  const tmpBladeInner = new T.Vector3();

  // Shield Bash Shockwave Crescent
  const bashWave = makeSlashRibbon(0.75, 1.72, 1.85, 0xffc858);

  const flash = place(scene, new T.PointLight(0xffac3c, 0.001, 6.5));
  function makeShockRing(colorHex) {
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { uColor: { value: new T.Color(colorHex) }, uOpacity: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `
        varying vec2 vUv; uniform vec3 uColor; uniform float uOpacity;
        void main(){
          float d = length(vUv - 0.5) * 2.0;
          float band = exp(-pow((d - 0.86) * 9.5, 2.0));
          float glow = exp(-pow((d - 0.74) * 4.5, 2.0)) * 0.35;
          gl_FragColor = vec4(uColor, (band + glow) * uOpacity * smoothstep(1.0, 0.94, d));
        }
      `,
    });
    const m = mesh(scene, new T.PlaneGeometry(2, 2), mat, 0, 0, 0);
    m.rotation.x = -PI / 2;
    m.castShadow = false;
    m.visible = false;
    return m;
  }
  const ring = makeShockRing(0xffb838);
  const ringInner = makeShockRing(0xff4214);

  const halo = glow(scene, 0, 0, 0, 2.5, 0xffa71a, 0);

  function spawn(type, variant, x, z, jump = 0) {
    let a = fighter(type, variant),
      p = a.root.position;
    p.set(x, 0, z);
    const brute = type === 3,
      fast = type === 4,
      legionary = type === 5;
    let life = (brute ? 230 : legionary ? 78 : fast ? 34 : 48) + (state.wave - 1) * (brute ? 24 : legionary ? 9 : 5);
    const e = {
      a,
      p,
      hp: life,
      maxHp: life,
      type,
      life,
      brute,
      fast,
      legionary,
      shieldHp: legionary ? 55 + (state.wave - 1) * 8 : 0,
      stagger: 0,
      slam: 0,
      slamCool: brute ? 3.2 + r() * 1.4 : 0,
      angle: atan(pos.x - x, pos.z - z),
      v: vec(),
      cool: r() * 0.5,
      hit: 0,
      dead: 0,
      bite: 0,
      leap: jump,
      origin: p.clone(),
      pace: (brute ? 0.92 : fast ? 2.95 : legionary ? 1.18 : 1.12 + r() * 0.36) + min(0.95, state.wave * 0.08),
    };
    a.root.rotation.y = e.angle;
    enemies.push(e);
    return e;
  }

  const opening = createOpening({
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
  });

  function prepare() {
    for (let a of actors) if (a !== hero) remove(a);
    for (let a of arrows) a.hidden = true;
    enemies.length = 0;
    fx.length = 0;
    sparkFx.length = 0;
    dustFx.length = 0;
    for (let m of stains) {
      scene.remove(m);
      m.material.dispose();
    }
    stains.length = 0;
    for (let c of craters) scene.remove(c);
    craters.length = 0;
    splinters.length = 0;
    splinterMesh.count = 0;
    for (let pk of pickups) scene.remove(pk.mesh);
    pickups.length = 0;
    Object.keys(metrics).forEach((k) => (metrics[k] = 0));
    age =
      elapsed =
      shake =
      slashing =
      chain =
      run =
      dash =
      immune =
      spin =
      hurting =
      combo =
      comboTime =
      pending =
      defeat =
      bashAnim =
      bashCool =
      blockBlend =
      hitStop =
      slowMo =
      bossSlowMo =
      fovPunch =
      furyBuff =
      riposteTimer =
      bufStrike =
      bufBash =
      bufDash =
      lungeTime =
        0;
    blockHeldTime = 99;
    wasBlocking = riposteSwing = false;
    intermission = -1;
    endless = false;
    runTime = 0;
    dir = 1;
    targetAngle = PI;
    pos.set(0, 0, 0);
    hero.root.rotation.y = PI;
    track = soles.count = lastFoot = 0;
    cameraFocus.copy(pos);
    drift.set(0, 0, 0);
    wide = sprint = 0;
    camera.userData.rush = 0;
    flash.intensity = 0.001;
    bladeTrail.visible = bashWave.visible = ring.visible = ringInner.visible = false;
    trailPts.length = 0;
    trailFade = 0;
    halo.material.opacity = 0;
    $('damage').style.opacity = 0;
    Object.assign(state, {
      hp: 100 + save.vitality * 25,
      score: 0,
      kills: 0,
      wave: 1,
      rage: 0,
      cool: 0,
      bashCool: 0,
      combo: 0,
      blocking: false,
      boss: null,
      weather: getWeather().name,
      goalWave: CAMPAIGN_WAVES,
      tier: effectiveTier,
      gpuName,
    });
    // Spawn Wave I frontline multi-archetype horde
    for (let cfg of wave1Front) {
      spawn(cfg.type, cfg.variant, cfg.x, cfg.z);
      stain(cfg.x, cfg.z - 0.35, 2.2);
    }
    // Additional gate reinforcements for Wave I
    pending = 10;
    spawnDelay = 1.6;
    opening.setup();
    phase = 'intro';
    intro(0, 0);
  }

  function frame(x, y, z, tx, ty, tz, fov = 47, shudder = 0) {
    camera.position.set(x + (r() - 0.5) * shudder, y + (r() - 0.5) * shudder, z);
    camera.lookAt(tx, ty, tz);
    camera.fov = fov + min(43, max(0, 1.29 - camera.aspect) * 47);
    camera.updateProjectionMatrix();
  }

  const drift = vec();
  let wide = 0,
    sprint = 0;
  function playCamera(q = 1) {
    const portrait = camera.aspect < 0.86;
    const p = cameraFocus;
    const bend = portrait ? 0 : wide;
    let h = portrait ? 7.2 : 2.48 + bend * 0.82;
    let z = portrait ? 5.4 : 4.05 + bend * 0.58;
    let x = p.x + 0.25 * drift.x;
    x -= p.x * 0.078 * ramp(Math.hypot(x, p.z + z), 12.55, 16.4);
    const limit = Math.sqrt(max(0, 13.94 ** 2 - x ** 2)) - p.z;
    if (z > limit) {
      h = Math.hypot(h, Math.sqrt(max(0, z * z - limit * limit)));
      z = limit;
    }
    const step = elapsed * 12 + hero.phase;
    const bob = 0.024 * run * Math.sin(step * 2);
    const sway = 0.035 * run * Math.cos(step);
    frame(
      x + sway,
      mix(2.12, h, q) + bob,
      p.z + mix(3.57, z, q),
      p.x + 0.58 * drift.x,
      mix(1.35, portrait ? 0.73 : 1.15, q),
      p.z - 1.14 + 0.61 * drift.z,
      mix(47, portrait ? 48 : 52 + 2.5 * bend + 3.5 * sprint + fovPunch, q),
      shake * 0.68,
    );
    camera.rotation.z += sway * 0.087;
    camera.userData.rush = sprint;
  }

  function intro(t, dt) {
    opening.animate(t, dt);
    canvas.style.opacity = 1 - ramp(t, 41.58, 41.96);
    $('location').style.opacity = 1 - ramp(t, 6.4, 7.62);
    draw(t, Math.min(dt, 0.1));
  }

  function start() {
    phase = 'fight';
    age = INTRO_LENGTH;
    elapsed = 0;
    opening.finish();
    canvas.style.opacity = 1;
    fx.length = 0;
    sparkFx.length = 0;
    dustFx.length = 0;
    for (let e of enemies) {
      e.a.root.visible = true;
      e.p.copy(e.origin);
      e.angle = atan(pos.x - e.p.x, pos.z - e.p.z);
      e.a.root.rotation.y = e.angle;
    }
    song('battle');
    events.ready();
    events.say('Wave I', 'Survive the Colosseum horde');
  }

  function draw(t, dt) {
    for (let a of actors)
      if (a.used) {
        let p = a.root.position;
        a.shadow.visible = a.root.visible && p.y < 0.16 && p.y > -0.38;
        a.shadow.position.set(p.x, 0.017, p.z);
      }
    contacts(actors);
    effects(dt);
    render(t, pos);
  }

  function boundary(p) {
    let d = Math.hypot(p.x, p.z);
    if (d > 14.5) {
      p.x *= 14.5 / d;
      p.z *= 14.5 / d;
    }
    p.z = min(12.1, p.z);
  }

  function shatterLegionShield(e) {
    if (!e.legionary || e.shieldHp <= 0) return;
    e.shieldHp = 0;
    e.stagger = 1.65;
    metrics.shieldBreaks++;
    if (e.a.glb?.legionShield) e.a.glb.legionShield.visible = false;
    splinterBurst(e.p, 18);
    sparkBurst(e.p, 30, 8.0, 1.15, 0xffd268);
    dustBurst(e.p, 9, 0xb88b5a, 2.6);
    note('shatter', 1.4, 0.95);
    hitStop = max(hitStop, 0.055);
    shake = max(shake, 0.26);
    projectCallout(vec(e.p.x, 2.05, e.p.z), 'SHIELD BREAK!', 'break');
  }

  function damage(e, amount, force, heavy = false, bypassShield = false, isCrit = false) {
    // Check Undead Legionary Scutum shield block on frontal light strikes
    if (e.legionary && e.shieldHp > 0 && !bypassShield) {
      const toHeroAng = atan(pos.x - e.p.x, pos.z - e.p.z);
      const frontal = abs(delta(e.angle, toHeroAng)) < 1.25;
      if (frontal) {
        if (heavy) {
          shatterLegionShield(e);
        } else {
          e.shieldHp -= amount * 0.45;
          e.hp -= amount * 0.25;
          e.hit = 0.16;
          e.v.copy(e.p).sub(pos).normalize().multiplyScalar(force * 0.45);
          sparkBurst(e.p, 16, 6.4, 1.2, 0xffe07a);
          note('clang', 1.15, 0.95 + r() * 0.18);
          hitStop = max(hitStop, 0.035);
          shake = max(shake, 0.11);
          if (e.shieldHp <= 0) shatterLegionShield(e);
          return;
        }
      }
    }

    const mult = e.stagger > 0 ? 1.5 : 1.0;
    const finalDmg = Math.round(amount * mult);
    e.hp -= finalDmg;
    e.hit = 0.30;
    const dmgPt = vec(e.p.x + (r() - 0.5) * 0.35, e.brute ? 2.35 : 1.82, e.p.z);
    if (isCrit) {
      projectCallout(dmgPt, finalDmg + ' CRIT!', 'crit');
      note('crit', 1.45, 0.95);
      hitStop = max(hitStop, 0.065);
      fovPunch = max(fovPunch, 2.6);
    } else if (heavy && finalDmg >= 55) {
      projectCallout(dmgPt, String(finalDmg), 'heavy');
    } else {
      projectCallout(dmgPt, String(finalDmg), 'dmg');
    }
    e.bite = 0;
    e.slam = 0;
    if (e.a.slamRing) e.a.slamRing.visible = false;
    e.cool = 0.46;
    e.v.copy(e.p).sub(pos).normalize().multiplyScalar(force);
    spray(e.p, e.hp <= 0 ? 32 : 16, 0x760705, heavy ? 4.8 : 3.6, 1.28);
    sparkBurst(e.p, heavy ? 16 : 8, heavy ? 7.2 : 5.0, 1.26, heavy ? 0xffa630 : 0xffd272);
    if (heavy) {
      dustBurst(e.p, 5, 0xbe9568, 1.9);
      hitStop = max(hitStop, 0.045);
    }
    shake = max(shake, heavy ? 0.22 : 0.13);

    if (e.hp > 0) return;
    e.dead = 0.001;
    e.a.warning.visible = false;
    if (e.a.slamRing) e.a.slamRing.visible = false;
    stain(e.p.x, e.p.z, e.brute ? 3.4 : 2.5);
    combo = comboTime > 0 ? combo + 1 : 1;
    comboTime = 4.0;
    const scoreMult = min(10, combo);
    let points = (e.brute ? 400 : e.legionary ? 200 : e.fast ? 150 : 100) * scoreMult;
    state.kills++;
    state.score += points;
    state.rage = min(100, state.rage + (e.brute ? 45 : e.legionary ? 22 : 16) + min(10, combo));
    save.gold += (e.brute ? 45 : e.legionary ? 20 : e.fast ? 15 : 10) + (combo >= 5 ? 5 : 0);
    // Bloodlust Lifesteal Armory upgrade heals on every 3rd combo kill
    if (save.bloodlust > 0 && combo % 3 === 0) {
      state.hp = min(100 + save.vitality * 25, state.hp + save.bloodlust * 3);
    }
    // Battlefield Drops: Roman Healing Chalices & Gold Coin Pouches
    const maxHp = 100 + save.vitality * 25;
    if (e.brute) {
      spawnPickup('chalice', e.p.x + 0.45, e.p.z, 25);
      spawnPickup('gold', e.p.x - 0.45, e.p.z + 0.2, 45);
    } else if (state.kills % 8 === 0 || (combo >= 6 && state.hp < maxHp * 0.85 && state.kills % 3 === 0)) {
      spawnPickup('chalice', e.p.x, e.p.z, 25);
    } else if (state.kills % 5 === 0) {
      spawnPickup('gold', e.p.x, e.p.z, 25 + Math.floor(r() * 6) * 5);
    }

    // Dramatic Boss Kill / Final Wave Kill Slow-Mo (0.45s at 0.25x) + FOV Punch (+4 deg) + soaring spark shower
    const remainingAlive = enemies.filter((o) => !o.dead && o !== e).length;
    const isFinalWaveKill = pending === 0 && remainingAlive === 0;
    if (e.brute || isFinalWaveKill) {
      bossSlowMo = 0.45;
      fovPunch = 4.0;
      metrics.bossSlowMos++;
      hitStop = max(hitStop, 0.065);
      shake = max(shake, 0.38);
      sparkBurst(e.p, 48, 9.2, 1.45, 0xffb83c);
      sparkBurst(e.p, 26, 7.6, 1.85, 0xff5a1e);
      dustBurst(e.p, 16, 0xc99c6e, 3.6);
    }
    save.best = max(save.best, state.score);
    events.save();
    let v = e.p.clone();
    v.y = 1.98;
    v.project(camera);
    events.reward(points, combo, v);
  }

  function attack() {
    // Soft Combat Target Magnetism (Ryse / Arkham-style directional sticky combat within ~3.4m)
    const desiredAng = motion.lengthSq() > 0.04 ? atan(motion.x, motion.z) : hero.root.rotation.y;
    let near = null,
      bestScore = 999,
      nearDist = 999;
    for (let e of enemies) {
      if (e.dead || e.p.y > 0.65) continue;
      const d = e.p.distanceTo(pos);
      if (d > 4.4) continue;
      const ang = atan(e.p.x - pos.x, e.p.z - pos.z);
      const angDiff = abs(delta(desiredAng, ang));
      const score = d + angDiff * 1.15;
      if (score < bestScore) {
        bestScore = score;
        near = e;
        nearDist = d;
      }
    }
    if (near) {
      targetAngle = atan(near.p.x - pos.x, near.p.z - pos.z);
      // Smooth forward magnetism lunge when between 1.45m and 3.45m so strikes feel crisp & sticky
      if (nearDist > 1.45 && nearDist <= 3.45) {
        const step = min(nearDist - 1.32, 1.18);
        lungeVec.set(sin(targetAngle), 0, cos(targetAngle)).multiplyScalar(step / 0.11);
        lungeTime = 0.11;
      }
    } else if (motion.lengthSq()) {
      targetAngle = atan(motion.x, motion.z);
    }
    riposteSwing = riposteTimer > 0;
    if (riposteSwing) {
      riposteTimer = 0;
      metrics.ripostes++;
    }
    dir *= -1;
    slashing = 0.001;
    trailPts.length = 0;
    trailFade = 1;
    trailMode = riposteSwing ? 2 : ((chain > 0 && chain % 3 === 0) || furyBuff > 0) ? 1 : 0;
    chain++;
    note('slash', riposteSwing ? 1.05 : 0.68, (riposteSwing ? 0.76 : chain % 3 === 0 ? 0.84 : 1.0) + r() * 0.2);
  }

  function cut() {
    const isRiposte = riposteSwing;
    let heavy = isRiposte || chain % 3 === 0 || furyBuff > 0,
      any = false;
    const cleaveBonus = (save.cleave || 0) * 0.24;
    const reach = 2.74 + cleaveBonus + (isRiposte ? 0.55 : 0);
    const arc = (isRiposte ? 2.75 : heavy ? 2.35 : 1.78) + (save.cleave || 0) * 0.14;
    for (let e of enemies) {
      if (e.dead || e.p.y > 0.86) continue;
      let d = e.p.distanceTo(pos),
        ang = atan(e.p.x - pos.x, e.p.z - pos.z);
      if (d < reach + (e.brute ? 0.34 : 0) && (abs(delta(targetAngle, ang)) < arc || d < 0.95)) {
        if (isRiposte && e.legionary && e.shieldHp > 0) shatterLegionShield(e);
        const baseDmg =
          (28 + save.blade * 7) *
          (isRiposte ? 2.5 : heavy ? 1.62 : 1) *
          (furyBuff > 0 ? 1.3 : 1);
        damage(e, baseDmg, isRiposte ? 11.2 : heavy ? 8.6 : 4.8, heavy, isRiposte, isRiposte);
        any = true;
      }
    }
    if (any) note('boom', isRiposte ? 2.1 : heavy ? 1.75 : 1.38, isRiposte ? 0.92 : heavy ? 1.25 : 1.68);
  }

  // === SHIELD BASH (E key) ===
  function triggerBash() {
    bashAnim = 0.001;
    bashCool = max(0.65, 1.45 - (save.bashForce || 0) * 0.14);
    if (motion.lengthSq()) targetAngle = atan(motion.x, motion.z);
    note('bash', 1.45, 0.95);
    const fwd = vec(sin(targetAngle), 0, cos(targetAngle));
    const impactPt = pos.clone().addScaledVector(fwd, 1.35);
    sparkBurst(impactPt, 24, 7.2, 1.15, 0xffd062);
    dustBurst(impactPt, 10, 0xc9a072, 2.8);
    shake = max(shake, 0.24);
    let hitAny = false;
    const force = 9.8 + (save.bashForce || 0) * 1.8;
    const dmg = 22 + (save.bashForce || 0) * 9;
    for (let e of enemies) {
      if (e.dead || e.p.y > 0.8) continue;
      const d = e.p.distanceTo(pos);
      const ang = atan(e.p.x - pos.x, e.p.z - pos.z);
      if (d < 3.15 + (e.brute ? 0.3 : 0) && (abs(delta(targetAngle, ang)) < 1.35 || d < 1.1)) {
        if (e.legionary && e.shieldHp > 0) shatterLegionShield(e);
        e.stagger = max(e.stagger, 1.35);
        damage(e, dmg, force, true, true);
        hitAny = true;
      }
    }
    if (hitAny) {
      hitStop = max(hitStop, 0.045);
      note('clang', 1.2, 0.78);
    }
  }

  function hurt(e, baseDmg = null) {
    if (immune > 0 || defeat) return;
    const dmg = baseDmg ?? (e.brute ? 26 : e.legionary ? 16 : 13);
    // Check Perfect Parry (<= 220ms) & Shield Block (hold RMB or C)
    if (input.block && !slashing && !dash && !spin) {
      const attAng = atan(e.p.x - pos.x, e.p.z - pos.z);
      if (abs(delta(hero.root.rotation.y, attAng)) < 1.65) {
        const blkPt = pos.clone().addScaledVector(vec(sin(hero.root.rotation.y), 0, cos(hero.root.rotation.y)), 0.78);
        if (blockHeldTime <= 0.22) {
          // === PERFECT PARRY! ===
          metrics.parries++;
          state.rage = min(100, state.rage + 22);
          state.cool = 0;
          bashCool = 0;
          riposteTimer = 2.5;
          immune = 0.42;
          hitStop = max(hitStop, 0.08);
          fovPunch = max(fovPunch, 2.2);
          shake = max(shake, 0.28);
          // Stagger ALL enemies within 3.2m!
          for (let other of enemies) {
            if (!other.dead && other.p.distanceTo(pos) <= 3.2) {
              other.stagger = max(other.stagger, 1.85);
              other.bite = 0;
              other.slam = 0;
              if (other.a.slamRing) other.a.slamRing.visible = false;
              other.v.copy(other.p).sub(pos).normalize().multiplyScalar(7.4);
            }
          }
          sparkBurst(blkPt, 44, 9.2, 1.32, 0xfff099);
          sparkBurst(blkPt, 18, 6.5, 1.25, 0xffaa28);
          dustBurst(blkPt, 8, 0xd8b282, 2.4);
          note('parry', 1.65, 1.0);
          projectCallout(vec(pos.x, 2.15, pos.z), 'PARRY!', 'parry');
          return;
        }
        const chip = Math.max(1, Math.round(dmg * 0.15));
        state.hp = max(1, state.hp - chip);
        state.rage = min(100, state.rage + 12);
        immune = 0.28;
        hitStop = max(hitStop, 0.045);
        shake = max(shake, 0.18);
        e.v.copy(e.p).sub(pos).normalize().multiplyScalar(5.5);
        e.stagger = max(e.stagger, 0.45);
        sparkBurst(blkPt, 24, 7.6, 1.25, 0xffe27a);
        note('clang', 1.4, 1.05 + r() * 0.15);
        return;
      }
    }
    if (!godMode) state.hp = max(0, state.hp - dmg);
    hurting = 0.39;
    immune = 0.72;
    shake = 0.34;
    note('hurt', 1.43);
    spray(pos, 18, 0x760705, 3.4, 1.22);
    pos.addScaledVector(toHero, 0.28);
    if (!state.hp) {
      defeat = 0.001;
      song(null);
      note('boom', 2.2, 0.64);
    }
  }

  function advance(dt) {
    const s = state;
    if (intermission >= 0) {
      intermission -= dt;
      if (intermission <= 0) {
        intermission = -1;
        s.wave++;
        pending = s.wave === CAMPAIGN_WAVES && !endless ? 10 : 10 + s.wave * 4;
        spawnDelay = 0.18;
        if (s.wave === CAMPAIGN_WAVES && !endless) {
          // Spawn the Colosseum Executioner Final Boss immediately at the north gate
          spawn(3, 0, 0, -13.5, 0);
          events.say('Final Wave', 'Defeat the Colosseum Executioner!', 3200);
        } else {
          events.say(
            'Wave ' + events.numeral(s.wave) + (endless ? '' : ' of ' + events.numeral(CAMPAIGN_WAVES)),
            s.wave % 3 === 0 ? 'Executioners & Shield Wall' : s.wave === 2 ? 'The Horde Swells' : 'Unrelenting Dead',
          );
        }
      }
    } else if (pending) {
      spawnDelay -= dt;
      const cap = min(14 + s.wave * 2, 22);
      if (spawnDelay <= 0 && enemies.length < cap) {
        // Pour from the 4 open Colosseum portcullis gates!
        const gateAngles = [PI / 4, (3 * PI) / 4, (5 * PI) / 4, (7 * PI) / 4];
        let gA = gateAngles[pending % 4],
          x = 0,
          z = 0;
        for (let i = 0; i < 4; i++) {
          const candA = gateAngles[(pending + i) % 4] + (r() - 0.5) * 0.16;
          x = sin(candA) * 14.9;
          z = -cos(candA) * 14.9;
          if (Math.hypot(x - pos.x, z - pos.z) > 6.5) break;
        }
        // Rich archetype mix across all waves
        let type = 0;
        const activeBrutes = enemies.filter((e) => !e.dead && e.brute).length;
        if (s.wave >= 2 && pending % 9 === 1 && activeBrutes < min(2, Math.floor(s.wave / 2))) type = 3;
        else if (pending % 4 === 0) type = 5; // Undead Legionary
        else if (pending % 3 === 0) type = 4; // Plague Runner
        else type = 0; // Arena Thrall
        spawn(type, Math.floor(r() * 3), x, z, 0);
        dustBurst(vec(x, 0.1, z), 5, 0xb88f64, 1.8);
        pending--;
        spawnDelay = max(0.32, 0.92 - s.wave * 0.06);
      }
    } else if (!enemies.length) {
      if (s.wave === CAMPAIGN_WAVES && !endless) {
        const goldBonus = 250;
        save.gold += goldBonus;
        if (s.score > save.best) save.best = s.score;
        events.save();
        song(null);
        note('gold', 1.4, 1.0);
        phase = 'idle';
        events.victory?.({
          wave: s.wave,
          score: s.score,
          kills: s.kills,
          time: runTime,
          goldBonus,
        });
        return;
      }
      intermission = 3.8;
      s.hp = min(100 + save.vitality * 25, s.hp + 25);
      save.gold += 35;
      events.save();
      const nextHint = s.wave + 1 === CAMPAIGN_WAVES && !endless
        ? '+35 gold   •   +25 health   •   Final Boss approaches!'
        : '+35 gold   •   +25 health   •   Visit the armory';
      events.say('Wave ' + events.numeral(s.wave) + ' cleared', nextHint, 3100);
    }
  }

  function play(dt, paint = true) {
    // Micro hit-stop freeze frame (renders smoothly while freezing combat simulation for 35-55ms)
    if (hitStop > 0) {
      hitStop = max(0, hitStop - dt);
      if (paint) {
        playCamera();
        draw(INTRO_LENGTH + elapsed, dt * 0.15);
        events.hud();
      }
      return;
    }

    // Dramatic Boss Kill / Wave-Final Slow-Mo (0.45s at 0.25x) & Fury Shockwave Slow-Mo
    const rawDt = dt;
    if (bossSlowMo > 0) {
      bossSlowMo = max(0, bossSlowMo - rawDt);
      dt *= 0.25;
    } else if (slowMo > 0) {
      slowMo = max(0, slowMo - rawDt);
      dt *= 0.35;
    }
    fovPunch = max(0, fovPunch - rawDt * 7.5);

    elapsed += dt;
    runTime += dt;
    if (defeat) {
      defeat += dt;
      pose(hero, elapsed, { fall: ramp(defeat, 0, 0.74) });
      if (defeat > 1.16) {
        phase = 'idle';
        events.death();
      }
      if (paint) draw(INTRO_LENGTH + elapsed, dt);
      return;
    }

    let s = state;
    comboTime -= dt;
    if (comboTime <= 0) combo = 0;
    immune -= dt;
    hurting -= dt;
    furyBuff = max(0, furyBuff - dt);
    riposteTimer = max(0, riposteTimer - dt);
    shake = max(0, shake - dt * 0.95);
    s.cool = max(0, s.cool - dt);
    bashCool = max(0, bashCool - dt);
    dash = max(0, dash - dt);
    spin = max(0, spin - dt);
    bufStrike = max(0, bufStrike - dt);
    bufBash = max(0, bufBash - dt);
    bufDash = max(0, bufDash - dt);

    // Zero-Lag 160ms Input Buffering: capture presses during active swings/bashes so combos never drop!
    if (input.tap) {
      bufStrike = 0.16;
      input.tap = false;
    }
    if (input.bash) {
      bufBash = 0.16;
      input.bash = false;
    }
    if (input.dash) {
      bufDash = 0.16;
      input.dash = false;
    }

    motion.set(input.x(), 0, input.z()).clampLength(0, 1);
    let moving = motion.length();

    // Track Perfect Parry window (0..0.22s from raising block)
    const canBlock = !slashing && !dash && !spin && !bashAnim;
    if (input.block && canBlock) {
      if (!wasBlocking) blockHeldTime = 0;
      else blockHeldTime += rawDt;
      wasBlocking = true;
    } else {
      wasBlocking = false;
      blockHeldTime = 99;
    }

    // Shield Bash (E key, with input buffer)
    if (bufBash > 0 && bashCool <= 0 && !spin && !dash && (!slashing || slashing > 0.72)) {
      if (slashing > 0) metrics.bufferedFires++;
      slashing = 0;
      bufBash = 0;
      triggerBash();
    }
    if (bashAnim > 0) {
      bashAnim += dt / 0.34;
      if (bashAnim >= 1) bashAnim = 0;
    }

    // Dash (Shift, with input buffer & smooth recovery cancel)
    if (bufDash > 0 && s.cool <= 0 && !spin && (!slashing || slashing > 0.65)) {
      if (slashing > 0) metrics.bufferedFires++;
      slashing = 0;
      bufDash = 0;
      dash = 0.23;
      immune = 0.42;
      s.cool = max(0.65, 1.65 - 0.17 * save.boots);
      dashVec.copy(motion).normalize();
      if (!moving) dashVec.set(sin(targetAngle), 0, cos(targetAngle));
      dustBurst(pos, 10, 0xc9a072, 2.4);
      note('dash');
    }

    // Fury Shockwave (Q)
    if (input.fury && s.rage >= 100) {
      s.rage = 0;
      spin = 0.72;
      immune = 1.15;
      slowMo = 0.22;
      furyBuff = 4.5;
      shake = 0.44;
      note('boom', 3.0, 0.62);
      for (let e of enemies) {
        if (!e.dead && e.p.distanceTo(pos) < 7.2) {
          if (e.legionary && e.shieldHp > 0) shatterLegionShield(e);
          damage(e, 165 + save.blade * 20, 14.5, true, true);
        }
      }
      sparkBurst(pos, 55, 9.2, 0.95, 0xffb838);
      dustBurst(pos, 22, 0xd4a674, 4.2);
    }
    input.fury = false;

    const isBlocking = !!(input.block && canBlock);
    blockBlend = mix(blockBlend, isBlocking ? 1 : 0, min(1, dt * 16));

    if (dash) {
      pos.addScaledVector(dashVec, dt * 16.4);
      dustBurst(pos, 2, 0xc9a072, 1.2);
    } else if (lungeTime > 0) {
      lungeTime = max(0, lungeTime - dt);
      pos.addScaledVector(lungeVec, dt);
    } else {
      const moveSpeed = slashing ? 3.35 : isBlocking ? 2.85 : 4.75;
      pos.addScaledVector(motion, dt * moveSpeed);
    }
    boundary(pos);

    if (!slashing && !spin && !dash && !bashAnim && (bufStrike > 0 || input.strike)) {
      if (bufStrike > 0 && !input.strike) metrics.bufferedFires++;
      bufStrike = 0;
      attack();
    }
    if (slashing) {
      let last = slashing;
      slashing += dt / max(0.26, 0.48 - save.speed * 0.042);
      if (last < 0.39 && slashing >= 0.39) cut();
      if (slashing >= 1) {
        slashing = 0;
        riposteSwing = false;
      }
    } else if (moving) {
      targetAngle = atan(motion.x, motion.z);
    }

    hero.root.rotation.y += delta(targetAngle, hero.root.rotation.y) * min(1, dt * (slashing ? 28 : 19));
    run = mix(run, moving, min(1, dt * 14));

    pose(hero, elapsed, {
      move: run,
      swing: slashing,
      dir,
      spin: (spin * tau) / 0.72,
      hit: max(0, hurting) * 2,
      lean: dash ? 0.62 : 0,
      block: blockBlend,
      bash: sin(bashAnim * PI),
      riposte: riposteTimer > 0 || riposteSwing ? 1 : 0,
    });
    footprint();

    // Dynamic lighting & forged-steel slash trails
    const heavySlash = riposteSwing || chain % 3 === 0 || furyBuff > 0;
    flash.position.copy(pos);
    flash.position.y = 1.64;
    flash.intensity =
      0.001 +
      spin * 38 +
      (bashAnim > 0 ? sin(bashAnim * PI) * 14 : 0) +
      Math.max(0, 1 - Math.abs(slashing - 0.44) * 5.5) * (heavySlash ? 8.5 : 4.5);
    halo.position.copy(pos);
    halo.position.y = 1.05;
    halo.material.opacity = spin ? spin * 1.15 : furyBuff > 0 ? 0.16 : 0.036 * (s.rage === 100);

    const sampling = slashing > 0.16 && slashing < 0.86;
    if (sampling && hero.getBladeWorldPoints && hero.getBladeWorldPoints(tmpBladeBase, tmpBladeTip)) {
      // Sample only the outer 44% of the steel blade so the ribbon is thin, soft & attached to the blade
      tmpBladeInner.lerpVectors(tmpBladeBase, tmpBladeTip, 0.56);
      const prev = trailPts.length ? trailPts[trailPts.length - 1] : null;
      if (prev) {
        const stepDist = prev.tip.distanceTo(tmpBladeTip);
        if (stepDist > 0.07) {
          // Arc-preserving spherical subdivision around hero pivot so the trail stays curved even at low FPS
          const pivot = vec(pos.x, pos.y + 1.25, pos.z);
          const sub = min(6, Math.ceil(stepDist / 0.09));
          const rIn0 = prev.inner.distanceTo(pivot), rIn1 = tmpBladeInner.distanceTo(pivot);
          const rTip0 = prev.tip.distanceTo(pivot), rTip1 = tmpBladeTip.distanceTo(pivot);
          const dIn0 = prev.inner.clone().sub(pivot).normalize(), dIn1 = tmpBladeInner.clone().sub(pivot).normalize();
          const dTip0 = prev.tip.clone().sub(pivot).normalize(), dTip1 = tmpBladeTip.clone().sub(pivot).normalize();
          for (let k = 1; k < sub; k++) {
            const f = k / sub;
            const sIn = dIn0.clone().lerp(dIn1, f).normalize().multiplyScalar(mix(rIn0, rIn1, f)).add(pivot);
            const sTip = dTip0.clone().lerp(dTip1, f).normalize().multiplyScalar(mix(rTip0, rTip1, f)).add(pivot);
            trailPts.push({ inner: sIn, tip: sTip });
          }
        }
      }
      trailPts.push({ inner: tmpBladeInner.clone(), tip: tmpBladeTip.clone() });
      while (trailPts.length > MAX_TRAIL_PTS) trailPts.shift();
      trailFade = 1;
    } else if (trailPts.length > 0) {
      trailFade = max(0, trailFade - dt * 9.5);
      if (trailPts.length > 2) trailPts.shift();
      if (trailFade <= 0.01) trailPts.length = 0;
    }

    if (trailPts.length >= 2 && trailFade > 0.01) {
      bladeTrail.visible = true;
      const n = trailPts.length;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const pt = trailPts[i];
        // Taper ribbon width toward the oldest tail so it ends in a fine point
        const taper = mix(0.72, 0.0, Math.pow(u, 0.7));
        const ix = mix(pt.inner.x, pt.tip.x, taper);
        const iy = mix(pt.inner.y, pt.tip.y, taper);
        const iz = mix(pt.inner.z, pt.tip.z, taper);
        const vi = i * 6;
        trailPosArr[vi] = ix;
        trailPosArr[vi + 1] = iy;
        trailPosArr[vi + 2] = iz;
        trailPosArr[vi + 3] = pt.tip.x;
        trailPosArr[vi + 4] = pt.tip.y;
        trailPosArr[vi + 5] = pt.tip.z;
        const ui = i * 4;
        trailUvArr[ui] = u;
        trailUvArr[ui + 1] = 0;
        trailUvArr[ui + 2] = u;
        trailUvArr[ui + 3] = 1;
      }
      trailPosAttr.needsUpdate = true;
      trailUvAttr.needsUpdate = true;
      bladeTrailGeo.setDrawRange(0, (n - 1) * 6);
      if (trailMode === 2) {
        // Critical Riposte: blazing crimson-gold edge, distinct yet sleek
        bladeTrailMat.uniforms.uColor.value.setHex(0xff5212);
        bladeTrailMat.uniforms.uEdgeColor.value.setHex(0xffe896);
        bladeTrailMat.uniforms.uOpacity.value = 0.88 * trailFade;
      } else if (trailMode === 1) {
        // Heavy 3rd-combo swing: warm Roman gold gleam
        bladeTrailMat.uniforms.uColor.value.setHex(0xf2b85c);
        bladeTrailMat.uniforms.uEdgeColor.value.setHex(0xfff4d6);
        bladeTrailMat.uniforms.uOpacity.value = 0.70 * trailFade;
      } else {
        // Standard swing: sleek soft silver-ivory steel motion arc
        bladeTrailMat.uniforms.uColor.value.setHex(0xe8e2d6);
        bladeTrailMat.uniforms.uEdgeColor.value.setHex(0xffffff);
        bladeTrailMat.uniforms.uOpacity.value = 0.76 * trailFade;
      }
    } else {
      bladeTrail.visible = false;
    }

    // Shield Bash shockwave visual
    bashWave.visible = bashAnim > 0.05 && bashAnim < 0.88;
    if (bashWave.visible) {
      const q = bashAnim;
      bashWave.position.set(pos.x, 1.1, pos.z);
      bashWave.rotation.order = 'YXZ';
      bashWave.rotation.set(-PI / 2, hero.root.rotation.y - 0.92, 0);
      bashWave.scale.setScalar(0.75 + q * 1.45);
      bashWave.material.uniforms.uOpacity.value = (1 - q) * 0.95;
    }

    // Fury double shockwave rings
    ring.visible = ringInner.visible = spin > 0;
    if (spin > 0) {
      const prog = 1 - spin / 0.72;
      ring.position.set(pos.x, 0.18, pos.z);
      ring.scale.setScalar(7.2 * prog ** 0.54);
      ring.material.uniforms.uOpacity.value = spin * 1.15;
      ringInner.position.set(pos.x, 0.22, pos.z);
      ringInner.scale.setScalar(5.8 * prog ** 0.68);
      ringInner.material.uniforms.uOpacity.value = spin * 0.85;
    }

    // Update Enemies + Brute Boss Ground-Slam + Boss HUD tracking
    let threats = 0;
    let activeBoss = null;
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i],
        { p, a, v } = e;
      if (e.dead) {
        e.dead += dt;
        p.addScaledVector(v, dt);
        v.multiplyScalar(Math.exp(-dt * 6));
        boundary(p);
        pose(a, elapsed, { fall: ramp(e.dead, 0, 0.38) });
        p.y = -0.72 * ramp(e.dead, 0.84, 1.62);
        if (e.dead > 1.62) {
          remove(a);
          enemies.splice(i, 1);
        }
        continue;
      }
      if (e.brute && s.wave >= CAMPAIGN_WAVES && !endless && (!activeBoss || e.hp > activeBoss.hp)) {
        activeBoss = { name: 'Colosseum Executioner', hp: Math.ceil(e.hp), maxHp: e.maxHp };
      }
      if (e.leap > 0) {
        e.leap = max(0, e.leap - dt);
        let q = 1 - e.leap / 1.01;
        p.copy(e.origin).multiplyScalar(1.05 - q * 0.22);
        p.y = 3.75 * (1 - q * q) + 1.3 * sin(q * PI);
        pose(a, elapsed, { jump: sin(q * PI) });
        if (!e.leap) {
          dustBurst(p, 10, 0xba804e, 2.2);
          note('boom', 0.84);
        }
        continue;
      }

      e.hit = max(0, e.hit - dt);
      e.stagger = max(0, e.stagger - dt);
      e.cool -= dt;
      if (e.brute) e.slamCool = max(0, e.slamCool - dt);

      p.addScaledVector(v, dt);
      v.multiplyScalar(Math.exp(-dt * 7));
      toHero.copy(pos).sub(p);
      let d = toHero.length(),
        isMoving = 0;
      toHero.normalize();
      let facing = atan(toHero.x, toHero.z);
      if (e.bite <= 0 && e.slam <= 0 && e.stagger <= 0) {
        e.angle += delta(facing, e.angle) * min(1, dt * 7.8);
      }
      a.root.rotation.y = e.angle;

      const reach = e.brute ? 1.85 : e.legionary ? 1.44 : 1.32;

      // Colosseum Brute Telegraphed Ground-Slam Shockwave!
      if (e.brute && e.slam > 0) {
        const prevSlam = e.slam;
        e.slam += dt / 0.96;
        if (prevSlam < 0.78 && e.slam >= 0.78) {
          // Execute ground slam AoE + persistent scorched impact crater!
          scorchCrater(p.x, p.z, 3.15);
          note('slam', 2.4, 0.88);
          dustBurst(p, 20, 0xc89a6a, 4.6);
          sparkBurst(p, 34, 7.6, 0.4, 0xff6e24);
          shake = max(shake, 0.38);
          if (d < 3.45) hurt(e, 34);
        }
        if (e.slam >= 1) {
          e.slam = 0;
          e.slamCool = 4.5 + r() * 1.6;
        }
      } else if (e.brute && e.stagger <= 0 && e.bite <= 0 && e.slamCool <= 0 && d < 3.35) {
        e.slam = 0.001;
        note('snarl', 0.95, 0.62);
      } else if (e.bite > 0) {
        let was = e.bite;
        e.bite += dt / (e.fast ? 0.54 : e.legionary ? 0.78 : 0.84);
        if (was < 0.6 && e.bite >= 0.6 && d < reach + 0.35 && abs(delta(facing, e.angle)) < 1.5) hurt(e);
        if (e.bite >= 1) e.bite = 0;
      } else if (e.stagger <= 0 && d < reach && e.cool <= 0) {
        e.bite = 0.001;
        e.cool = e.fast ? 1.15 : 1.52;
        if (r() < 0.4) note('snarl', 0.35, 0.9 + r() * 0.28);
      } else if (e.stagger <= 0 && d > reach * 0.78 && !e.hit) {
        p.addScaledVector(toHero, e.pace * dt);
        isMoving = 1;
      }

      if (d < 0.86 && !dash) p.addScaledVector(toHero, d - 0.86);
      for (let j = 0; j < i; j++) {
        let other = enemies[j];
        if (other.dead || other.leap) continue;
        let x = p.x - other.p.x,
          z = p.z - other.p.z,
          dist = Math.hypot(x, z),
          gap = e.brute || other.brute ? 1.06 : 0.8;
        if (dist < gap && dist > 0.001) {
          let k = ((gap - dist) * 0.5) / dist;
          p.x += x * k;
          p.z += z * k;
          other.p.x -= x * k;
          other.p.z -= z * k;
        }
      }
      boundary(p);

      // Telegraphed attack / ground-slam warning rings
      if (e.brute && e.slam > 0 && e.slam < 0.82) {
        a.warning.visible = true;
        a.warning.position.set(p.x, 0.036, p.z);
        a.warning.scale.setScalar(3.45 * (0.35 + e.slam * 0.82));
        if (a.slamRing) {
          a.slamRing.visible = true;
          a.slamRing.position.set(p.x, 0.03, p.z);
          a.slamRing.scale.setScalar(3.45 * e.slam);
          a.slamRing.material.opacity = 0.22 + 0.35 * sin(e.slam * PI);
        }
      } else {
        a.warning.visible = e.bite > 0 && e.bite < 0.67;
        a.warning.position.set(p.x, 0.035, p.z);
        a.warning.scale.setScalar(reach * (0.41 + e.bite * 0.64));
        if (a.slamRing) a.slamRing.visible = false;
      }

      pose(a, elapsed, {
        move: isMoving * (e.fast ? 0.98 : 0.64),
        hit: max(e.hit * 4, e.stagger > 0 ? 0.55 : 0),
        attack: e.slam > 0 ? sin(e.slam * PI) : sin(e.bite * PI),
        lean: e.fast ? 0.24 : e.slam > 0 ? 0.3 * sin(e.slam * PI) : 0,
      });

      let screen = vec(p.x, 1, p.z).project(camera);
      if (abs(screen.x) > 0.98 || abs(screen.y) > 0.96 || screen.z > 1) {
        let el = arrows[threats];
        if (!el) {
          el = document.createElement('span');
          el.className = 'threat';
          el.textContent = '▴';
          $('hud').appendChild(el);
          arrows.push(el);
        }
        let ang = atan(p.x - pos.x, p.z - pos.z);
        el.hidden = false;
        el.style.cssText =
          'left:' +
          (50 + 46 * sin(ang)) +
          '%;top:' +
          (50 - 39 * cos(ang)) +
          '%;transform:translate(-50%,-50%) rotate(' +
          ang +
          'rad);opacity:' +
          (d < 5 ? 1 : 0.51);
        threats++;
      }
    }
    for (let i = threats; i < arrows.length; i++) arrows[i].hidden = true;

    // Update Battlefield Pickups (Healing Chalices & Gold Pouches) with smooth 2.4m magnetic pull
    for (let i = pickups.length - 1; i >= 0; i--) {
      const pk = pickups[i];
      pk.age += dt;
      const dx = pos.x - pk.x,
        dz = pos.z - pk.z;
      const pd = Math.hypot(dx, dz);
      if (pd < 2.4 && pd > 0.01) {
        const pull = min(pd, dt * (6.2 + (2.4 - pd) * 3.8));
        pk.x += (dx / pd) * pull;
        pk.z += (dz / pd) * pull;
      }
      pk.mesh.position.set(pk.x, 0.1 + 0.08 * sin(elapsed * 4.2 + pk.phase), pk.z);
      pk.mesh.rotation.y = elapsed * 2.2 + pk.phase;
      if (pk.mesh.userData.aura) {
        const pulse = sin(elapsed * 5.2 + pk.phase);
        pk.mesh.userData.aura.position.y = -pk.mesh.position.y + 0.026;
        pk.mesh.userData.aura.scale.setScalar(0.95 + 0.10 * pulse);
        if (pk.mesh.userData.aura.material?.uniforms?.uOpacity) {
          pk.mesh.userData.aura.material.uniforms.uOpacity.value = 0.66 + 0.14 * pulse;
        }
      }
      if (pd < 0.95) {
        scene.remove(pk.mesh);
        pickups.splice(i, 1);
        metrics.pickupsCollected++;
        if (pk.kind === 'chalice') {
          const maxHp = 100 + save.vitality * 25;
          s.hp = min(maxHp, s.hp + pk.value);
          note('pickup', 1.35, 1.05);
          sparkBurst(pos, 18, 5.2, 1.15, 0xff5a38);
          projectCallout(vec(pos.x, 2.05, pos.z), '+' + pk.value + ' HP', 'heal');
        } else {
          save.gold += pk.value;
          events.save();
          note('gold', 1.25, 1.0);
          sparkBurst(pos, 16, 4.8, 1.1, 0xffd24c);
          projectCallout(vec(pos.x, 2.05, pos.z), '+' + pk.value + ' GOLD', 'gold');
        }
      } else if (pk.age > 28) {
        scene.remove(pk.mesh);
        pickups.splice(i, 1);
      }
    }

    s.bashCool = bashCool;
    s.combo = combo;
    s.blocking = isBlocking;
    s.riposte = riposteTimer > 0;
    s.boss = activeBoss;
    s.weather = getWeather().name;

    $('damage').style.opacity = max(0, hurting * 1.99) + (s.hp <= 25 ? 0.18 : 0);
    const behind = enemies.some((e) => !e.dead && e.p.z > pos.z - 0.67 && e.p.distanceToSquared(pos) < 25);
    wide = mix(wide, behind ? 1 : 0, 1 - Math.exp(-dt * (behind ? 6 : 2)));
    sprint = mix(sprint, dash ? 1 : 0, 1 - Math.exp(-dt * 13));
    drift.lerp(motion, 1 - Math.exp(-dt * 5.3));
    cameraFocus.lerp(pos, 1 - Math.exp(-dt * 12));
    if (paint) {
      playCamera();
      draw(INTRO_LENGTH + elapsed, dt);
      events.hud();
    }
    if (!defeat) advance(dt);
  }

  let frames = 0,
    duration = 0;
  function tick(dt) {
    if (phase === 'idle') return;
    if (phase === 'intro') {
      age += dt;
      syncIntro(age);
      if (age >= INTRO_LENGTH) start();
      else intro(age, min(dt, 0.7));
    } else {
      let steps = max(1, min(4, Math.ceil(dt / 0.05)));
      for (let i = 1; i <= steps && phase === 'fight'; i++) play(min(dt, 0.213) / steps, i === steps);
    }
    frames++;
    duration += dt;
    if (duration > 2.7) {
      if (qualityMode === 'auto') {
        let fps = frames / duration;
        const floor = software ? 0.58 : 0.68;
        const ceil = software ? 0.82 : weakGpu ? 0.92 : 1.0;
        if (fps < 28 && renderQuality > floor + 0.02) {
          renderQuality = max(floor, renderQuality * 0.88);
          size(renderQuality);
        } else if (fps > 45 && renderQuality < ceil - 0.02) {
          renderQuality = min(ceil, renderQuality + 0.08);
          size(renderQuality);
        }
      }
      duration = frames = 0;
    }
  }

  return {
    state,
    prepare,
    tick,
    start,
    cycleWeather(immediate = false) {
      const next = (getWeather().index + 1) % weatherNames.length;
      const name = setWeather(next, immediate);
      state.weather = name;
      return name;
    },
    setWeather(idx, immediate = false) {
      const name = setWeather(idx, immediate);
      state.weather = name;
      return name;
    },
    setQuality(mode) {
      const q = applyQualityMode(mode);
      events.save();
      return q;
    },
    cycleQuality() {
      const next = qualityOrder[(qualityOrder.indexOf(qualityMode) + 1) % qualityOrder.length];
      const q = applyQualityMode(next);
      events.save();
      return q;
    },
    getQuality() {
      return qualityMode;
    },
    getEffectiveTier() {
      return effectiveTier;
    },
    continueEndless() {
      endless = true;
      state.goalWave = 0;
      phase = 'fight';
      intermission = 0.8;
      song('battle');
    },
    photo(progress) {
      return still(phase === 'intro' ? age : INTRO_LENGTH + elapsed, progress);
    },
    stop() {
      if (phase === 'intro') opening.finish();
      phase = 'idle';
    },
    get phase() {
      return phase;
    },
    debug: {
      metrics,
      get enemies() {
        return enemies;
      },
      get pickups() {
        return pickups;
      },
      get craters() {
        return craters;
      },
      get splinters() {
        return splinters;
      },
      get heroPos() {
        return pos;
      },
      get riposteTimer() {
        return riposteTimer;
      },
      get bossSlowMo() {
        return bossSlowMo;
      },
      spawnPickup,
      scorchCrater,
      petalStats: () => opening.petalStats(),
      scene, camera, hero, bladeTrail,
      get slashing() { return slashing; },
      get age() { return age; },
      setGodMode(v) {
        godMode = !!v;
      },
      jumpToWave(w) {
        for (const e of enemies) remove(e.a);
        enemies.length = 0;
        pending = 0;
        intermission = -1;
        state.wave = max(1, w - 1);
        intermission = 0.05;
      },
      clearActiveWave() {
        for (const e of enemies) {
          if (!e.dead) {
            e.hp = 0;
            e.dead = 1.7;
            state.kills++;
            state.score += e.brute ? 500 : 100;
          }
        }
        pending = 0;
      },
      renderInfo() {
        return {
          calls: (renderer.userData?.sceneCalls ?? renderer.info.render.calls),
          triangles: (renderer.userData?.sceneTriangles ?? renderer.info.render.triangles),
          geometries: renderer.info.memory.geometries,
          textures: renderer.info.memory.textures,
          quality: qualityMode,
          effectiveTier,
          pixelRatio: renderer.getPixelRatio(),
          shadowMapEnabled: renderer.shadowMap.enabled,
          software: !!software,
          weakGpu: !!weakGpu,
          gpuName,
        };
      },
    },
  };
}
