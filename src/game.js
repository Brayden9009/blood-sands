// Blood Sands: combat, waves, camera direction and the glue between simulation and renderer.
import * as T from 'three';
import { A } from './assets';
import { Char, SLOTS } from './anim';
import { createRenderer, TIERS, WEATHER } from './render';
import { createFX } from './fx';
import { song, note, syncIntro } from '../audio';
const { sin, cos, min, max, abs, PI, hypot, floor, round, exp } = Math;
const r = Math.random, tau = 2 * PI, atan = Math.atan2;
const delta = (a, b) => atan(sin(a - b), cos(a - b));
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
const ramp = (t, a, b) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const $ = (id) => document.getElementById(id);
const WAVES = 5, RADIUS = 17.6, GATE = 19, INTRO = 13.4;
const KIND = {
  0: { life: 48, grow: 5, pace: () => 1.35 + r() * 0.5, reach: 1.45, dur: 0.84, cool: 1.5, dmg: 13, pts: 100, gold: 10, rage: 16 },
  3: { life: 230, grow: 24, pace: () => 1.15, reach: 2.05, dur: 1.0, cool: 1.5, dmg: 26, pts: 400, gold: 45, rage: 45, brute: 1 },
  4: { life: 34, grow: 5, pace: () => 3.3, reach: 1.45, dur: 0.56, cool: 1.15, dmg: 13, pts: 150, gold: 15, rage: 16, fast: 1 },
  5: { life: 78, grow: 9, pace: () => 1.4, reach: 1.6, dur: 0.78, cool: 1.5, dmg: 16, pts: 200, gold: 20, rage: 22, legion: 1 },
};

function gpuInfo(gl) {
  const g = gl.getContext(), e = g.getExtension('WEBGL_debug_renderer_info');
  const name = String(e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER));
  const software = /swiftshader|llvmpipe|software|basic render/i.test(name);
  const strong = /\b(RTX|GTX 1[06-9]|GTX 9[78]|RX [5-9]\d{3}|Arc.{0,6}[AB]\d{3}|Apple M\d|Radeon Pro|Quadro)/i.test(name);
  const mobile = /mali|adreno|powervr|apple gpu/i.test(name);
  const mid = /(iris|xe|vega|radeon\(tm\) graphics|radeon graphics|[67][6-9]0M|8[0-9]0M|GTX|MX\d)/i.test(name);
  return { name, software, mobile, tier: strong ? 'high' : 'low', mid };
}

export function createGame(canvas, events, save, input) {
  const probe = document.createElement('canvas').getContext('webgl2');
  if (!probe) throw new Error('Blood Sands needs WebGL 2, and this browser has it switched off or unavailable.');
  probe.getExtension('WEBGL_lose_context')?.loseContext();
  const R = createRenderer(canvas, 'low');
  const gpu = gpuInfo(R.gl), cam = R.cam, fx = createFX(R);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); dispatchEvent(new Event('bloodsands:contextlost')); });

  // ------------------------------------------------------------------ quality: start from the GPU name, then trust measured frame times
  let quality = TIERS[save.quality] ? save.quality : 'auto', tier = 'low', ceiling = 'high';
  const setTier = (t) => { tier = t; R.setTier(t); state.tier = t; perf.reset(0.8); };
  const perf = {
    n: 0, t: 0, skip: 0, good: 0, avg: 16,
    reset(s = 0) { this.n = this.t = this.good = 0; this.skip = s; },
    add(dt) {
      if (this.skip > 0) { this.skip -= dt; return; }
      if (dt > 0.5) return;
      this.n++; this.t += dt;
      if (this.t < 1.1) return;
      const ms = (this.avg = (this.t / this.n) * 1000), s = R.scale;
      this.n = this.t = 0;
      if (ms > 20.5) {
        this.good = 0;
        if (quality === 'auto' && tier !== 'low' && ms > 24) { ceiling = tier === 'high' ? 'medium' : 'low'; R.setScale(1); setTier(ceiling); }
        else if (s > 0.5) { R.setScale(max(0.5, s * clamp(Math.sqrt(17 / ms), 0.72, 0.94))); this.skip = 0.3; }
      } else if (ms < 17.6) {
        if (++this.good < 3) return;
        this.good = 0;
        if (s < 1) { R.setScale(min(1, s + 0.07)); this.skip = 0.3; }
        else if (quality === 'auto' && !gpu.mobile && !gpu.software && tier === 'low' && ceiling !== 'low' && gpu.mid) { ceiling = 'medium'; setTier('medium'); }
      }
    },
  };
  function setQuality(q) {
    quality = save.quality = TIERS[q] ? q : 'auto';
    ceiling = 'high';
    R.setScale(1);
    setTier(quality === 'auto' ? gpu.tier : quality);
    events.save();
    return quality;
  }

  // ------------------------------------------------------------------ state
  const state = { hp: 100, score: 0, kills: 0, wave: 1, rage: 0, cool: 0, bashCool: 0, combo: 0, blocking: false, riposte: false, boss: null, weather: WEATHER[0].name, goalWave: WAVES, tier, gpuName: gpu.name, quality };
  const free = Array.from({ length: SLOTS - 1 }, (_, i) => SLOTS - 1 - i);
  const hero = new Char('hero', 0);
  hero.gait = 'walk'; hero.scale = 1.02;
  const pos = { x: 0, z: 0 }, motion = { x: 0, z: 0, l: 0 }, enemies = [], pickups = [], arrows = [], trail = [];
  const metrics = { parries: 0, ripostes: 0, bossSlowMos: 0, pickupsCollected: 0, hits: 0 };
  let phase = 'idle', age = 0, elapsed = 0, runTime = 0, endless = false, god = false;
  let shake, slash, chain, run, dash, immune, spin, hurting, combo, comboTime, pending, defeat, bash, bashCool, hitStop, slowMo, fovPunch, furyBuff, riposte, riposteSwing, heavySwing, blockTime, wasBlock, intermission, spawnDelay, lungeT, trailA, target, attackers, cheer, stepT, outro, hold;
  const buf = { s: 0, b: 0, d: 0 }, lunge = { x: 0, z: 0 }, dashV = { x: 0, z: 0 };
  const view = { yaw: 0, pitch: 0.2, dist: 3.8, x: 0, y: 1.5, z: 0, idle: 9, side: 0.42, roll: 0 };
  const maxHp = () => 100 + save.vitality * 25;
  const dir = (a) => ({ x: sin(a), z: cos(a) });
  const V = new T.Vector3(), W2 = new T.Vector3();

  function spawn(type, x, z, o = {}) {
    if (!free.length) return null;
    const k = KIND[type], rig = type === 3 ? 'brute' : type === 5 ? 'z3' : type === 4 ? 'z2' : r() < 0.6 ? 'z1' : 'z2';
    const c = new Char(rig, free.pop()), life = k.life + 8 + (state.wave - 1) * k.grow * 1.6;
    c.scale = (k.brute ? 1.04 : k.fast ? 0.95 : 0.95 + r() * 0.1) * (o.boss ? 1.1 : 1);
    c.gait = k.brute ? 'walkC' : ['walkA', 'walkB', 'walkC'][floor(r() * 3)];
    c.tint = r(); c.gore = r() * 0.35;
    const e = { c, k, type, x, z, hp: life * (o.boss ? 1.6 : 1), maxHp: life * (o.boss ? 1.6 : 1), boss: !!o.boss, shield: k.legion ? 55 + (state.wave - 1) * 8 : 0, stagger: 0, slam: 0, slamCool: 2.6 + r() * 1.4, yaw: atan(-x, -z), vx: 0, vz: 0, cool: 0.3 + r() * 0.6, hit: 0, dead: 0, bite: 0, pace: k.pace() + min(0.95, state.wave * 0.1), orbit: r() < 0.5 ? -1 : 1, gate: hypot(x, z) > RADIUS, growl: 2 + r() * 8 };
    c.x = x; c.z = z; c.yaw = e.yaw;
    enemies.push(e);
    return e;
  }
  const drop = (e) => { free.push(e.c.slot); enemies.splice(enemies.indexOf(e), 1); };

  function reset() {
    while (enemies.length) drop(enemies[0]);
    while (pickups.length) R.unprop(pickups.pop().mesh);
    arrows.forEach((a) => (a.hidden = true));
    fx.clear();
    trail.length = 0;
    shake = slash = chain = run = dash = immune = spin = hurting = combo = comboTime = defeat = bash = bashCool = hitStop = slowMo = fovPunch = furyBuff = riposte = lungeT = trailA = attackers = stepT = outro = hold = 0;
    buf.s = buf.b = buf.d = 0;
    riposteSwing = heavySwing = wasBlock = false;
    blockTime = 99; intermission = -1; cheer = 0.35; target = PI;
    endless = false; runTime = elapsed = 0;
    pos.x = pos.z = 0;
    hero.yaw = PI; hero.act = hero.prev = null; hero.shield = 0; hero.crouch = hero.lean = hero.gore = hero.flash = 0; hero.speed = 0; hero.loose = false; hero.flinch = [0, 0]; hero.flv = [0, 0];
    Object.assign(view, { yaw: PI, pitch: 0.12, x: 0, y: 1.5, z: 0, idle: 9, dist: 3.8 });
    $('damage').style.opacity = 0;
    Object.assign(state, { hp: maxHp(), score: 0, kills: 0, wave: 1, rage: 0, cool: 0, bashCool: 0, combo: 0, blocking: false, riposte: false, boss: null, goalWave: WAVES, quality });
  }
  function prepare() {
    reset();
    age = 0;
    pending = 10; spawnDelay = 2.2;
    // the first rank waits across the sand
    for (const [t, x, z] of [[0, -1.6, -11.5], [5, 1.9, -12.4], [0, 4.6, -11], [0, -5, -12], [4, 0.3, -15], [0, -8.5, -9.5], [0, 8.4, -9.4], [5, -3, -14.6]]) spawn(t, x, z);
    phase = 'intro';
    canvas.style.opacity = 1;
    $('location').style.opacity = 1;
    perf.reset(1);
    intro(0);
  }
  function start() {
    if (phase !== 'intro') return;
    phase = 'fight';
    pos.x = pos.z = 0; hero.yaw = target = PI; hero.x = hero.z = 0;
    view.yaw = PI; view.x = 0; view.z = 0;
    canvas.style.opacity = 1;
    song('battle');
    events.ready();
    events.say('Wave I', 'Survive the Colosseum horde');
  }

  // ------------------------------------------------------------------ helpers
  const ndc = (x, y, z) => V.set(x, y, z).project(cam);
  const callout = (x, y, z, t, k) => { const p = ndc(x, y, z); if (p.z < 1) events.callout(t, k, { x: p.x, y: p.y }); };
  function bound(o, rad = RADIUS) {
    const d = hypot(o.x, o.z);
    if (d > rad) { o.x *= rad / d; o.z *= rad / d; }
  }
  const dist = (e) => hypot(e.x - pos.x, e.z - pos.z);
  function breakShield(e) {
    if (!e.shield) return;
    e.shield = 0; e.c.noShield = true; e.c.loose = true;
    e.stagger = max(e.stagger, 1.1);
    const d = dir(e.yaw);
    fx.sparks(e.x + d.x * 0.5, 1.2, e.z + d.z * 0.5, 22, 1.1);
    fx.grit(e.x, e.z, 18, 1.6); fx.dust(e.x, e.z, 5, 1.2, 1);
    note('shatter', 1.5, 0.95);
    callout(e.x, 2.1, e.z, 'SHIELD BREAK!', 'break');
  }
  function damage(e, amount, force, heavy, bypass, crit) {
    const dx = e.x - pos.x, dz = e.z - pos.z, d = hypot(dx, dz) || 1, nx = dx / d, nz = dz / d, c = e.c;
    metrics.hits++;
    if (e.shield > 0 && !bypass && abs(delta(e.yaw, atan(-dx, -dz))) < 1.25) {
      if (heavy) breakShield(e);
      else {
        e.shield -= amount * 0.45; e.hp -= amount * 0.25; e.hit = 0.16; e.vx = nx * force * 0.45; e.vz = nz * force * 0.45;
        fx.sparks(e.x - nx * 0.5, 1.25, e.z - nz * 0.5, 14, 0.9);
        note('clang', 1.15, 0.95 + r() * 0.18);
        hitStop = max(hitStop, 0.035); shake = max(shake, 0.12); c.hit(nx, nz, 0.35);
        if (e.shield <= 0) breakShield(e);
        if (e.hp > 0) return;
      }
    }
    const dmg = round(amount * (e.stagger > 0 ? 1.5 : 1)), top = (e.k.brute ? 1.5 : 1.25) * c.scale;
    e.hp -= dmg; e.hit = 0.3; e.cool = max(e.cool, 0.46);
    c.gore = min(1, c.gore + (e.k.brute ? 0.07 : heavy ? 0.4 : 0.24)); c.flash = 0.35;
    c.hit(nx, nz, e.k.brute ? 0.3 : heavy ? 0.95 : 0.62);
    if (crit || (heavy && dmg >= 55)) callout(e.x + (r() - 0.5) * 0.35, e.k.brute ? 2.35 : 1.82, e.z, crit ? dmg + ' CRIT!' : String(dmg), crit ? 'crit' : heavy && dmg >= 55 ? 'heavy' : 'dmg');
    if (crit) { note('crit', 1.45, 0.95); fovPunch = max(fovPunch, 2.6); }
    if (bypass || crit || (e.k.brute ? heavy && r() < 0.5 : heavy || e.bite < 0.34 || r() < 0.4)) { // committed attackers can trade through light cuts
       if (e.bite > 0 || e.slam > 0) c.stop(); e.bite = e.slam = 0; }
    const f = e.k.brute ? force * 0.35 : force;
    e.vx = nx * f; e.vz = nz * f;
    fx.blood(e.x - nx * 0.12, top, e.z - nz * 0.12, nx, nz, e.hp <= 0 ? 34 : heavy ? 26 : 16, heavy ? 1.25 : 1);
    hitStop = max(hitStop, crit ? 0.085 : heavy ? 0.062 : 0.034);
    shake = max(shake, heavy ? 0.24 : 0.13);
    if (e.hp > 0) return;
    // ---- death
    e.dead = 0.001;
    c.loose = true;
    const facing = abs(delta(e.yaw, atan(dx, dz))) < 1.5; // struck from behind: fall forward
    c.play(facing && r() < 0.8 ? 'deathB' : r() < 0.75 ? 'deathA' : 'deathB', { full: true, hold: true, fade: 0.09, rate: 0.95 + r() * 0.3 });
    fx.splat(e.x + nx * 0.5, e.z + nz * 0.5, e.k.brute ? 2.6 : 1.5 + r() * 0.5, 0, r() * 7, 2.4);
    combo = comboTime > 0 ? combo + 1 : 1; comboTime = 4;
    const pts = e.k.pts * min(10, combo) * (e.boss ? 3 : 1);
    state.kills++; state.score += pts;
    state.rage = min(100, state.rage + e.k.rage + min(10, combo));
    save.gold += e.k.gold + (combo >= 5 ? 5 : 0);
    cheer = min(1, cheer + 0.16 + combo * 0.03);
    if (save.bloodlust > 0 && combo % 3 === 0) state.hp = min(maxHp(), state.hp + save.bloodlust * 3);
    if (e.k.brute) { pickup('chalice', e.x + 0.6, e.z, 25); pickup('gold', e.x - 0.6, e.z + 0.2, 45); }
    else if (state.kills % 8 === 0 || (combo >= 6 && state.hp < maxHp() * 0.85 && state.kills % 3 === 0)) pickup('chalice', e.x, e.z, 25);
    else if (state.kills % 5 === 0) pickup('gold', e.x, e.z, 25 + floor(r() * 6) * 5);
    if (e.k.brute || (pending === 0 && !enemies.some((o) => !o.dead))) {
      slowMo = e.boss ? 1.1 : 0.5; fovPunch = 4; hitStop = max(hitStop, 0.09); shake = max(shake, 0.4); metrics.bossSlowMos++; cheer = 1;
      fx.dust(e.x, e.z, 14, 2); fx.blood(e.x, top, e.z, nx, nz, 30, 1.6);
    }
    save.best = max(save.best, state.score);
    events.save();
    const p = ndc(e.x, 1.98, e.z);
    if (p.z < 1) events.reward(pts, combo, { x: p.x, y: p.y });
  }
  function pickup(kind, x, z, value) {
    const o = { x, z };
    bound(o, RADIUS - 0.6);
    pickups.push({ kind, x: o.x, z: o.z, value, age: 0, phase: r() * 6, mesh: R.prop(kind) });
  }
  // the blade seeks whichever enemy best matches where the player is pushing or looking
  function pick(range) {
    const want = motion.l > 0.2 ? atan(motion.x, motion.z) : view.manual ? view.yaw : hero.yaw;
    let best = null, bs = 99;
    for (const e of enemies) {
      if (e.dead) continue;
      const d = dist(e);
      if (d > range) continue;
      const s = d + abs(delta(want, atan(e.x - pos.x, e.z - pos.z))) * 1.15;
      if (s < bs) { bs = s; best = e; }
    }
    return best;
  }
  function attack() {
    const e = pick(4.6);
    if (e) {
      const d = dist(e), want = e.k.brute ? 1.65 : 1.3;
      target = atan(e.x - pos.x, e.z - pos.z);
      if (d > want + 0.1) { const s = min(d - want, 1.9) / 0.17; lunge.x = sin(target) * s; lunge.z = cos(target) * s; lungeT = 0.17; }
    } else if (motion.l > 0.1) target = atan(motion.x, motion.z);
    riposteSwing = riposte > 0;
    if (riposteSwing) { riposte = 0; metrics.ripostes++; }
    chain++;
    heavySwing = riposteSwing || chain % 3 === 0 || furyBuff > 0;
    slash = 0.001; trail.length = 0;
    hero.play(riposteSwing ? 'atkC' : chain % 3 === 0 ? 'chop' : chain % 3 === 1 ? 'atkA' : 'atkB', { fade: 0.07, out: 0.2 }).driven = true;
    note('slash', heavySwing ? 1 : 0.68, (riposteSwing ? 0.76 : heavySwing ? 0.84 : 1) + r() * 0.2);
    fx.dust(pos.x, pos.z, 2, 0.6);
  }
  function cut() {
    const ex = (save.cleave || 0) * 0.24, reach = 2.55 + ex + (riposteSwing ? 0.55 : 0), arc = (riposteSwing ? 2.75 : heavySwing ? 2.2 : 1.5) + (save.cleave || 0) * 0.14;
    let any = false;
    for (const e of [...enemies]) {
      if (e.dead) continue;
      const d = dist(e), a = atan(e.x - pos.x, e.z - pos.z);
      if (d < reach + (e.k.brute ? 0.4 : 0) && (abs(delta(target, a)) < arc || d < 0.95)) {
        if (riposteSwing) breakShield(e);
        damage(e, (28 + save.blade * 7) * (riposteSwing ? 2.5 : heavySwing ? 1.62 : 1) * (furyBuff > 0 ? 1.3 : 1), riposteSwing ? 10 : heavySwing ? 7.6 : 4.2, heavySwing, riposteSwing, riposteSwing);
        any = true;
      }
    }
    if (any) note('boom', riposteSwing ? 2.1 : heavySwing ? 1.75 : 1.38, riposteSwing ? 0.92 : heavySwing ? 1.25 : 1.68);
  }
  function doBash() {
    bash = 0.001;
    bashCool = max(0.65, 1.45 - (save.bashForce || 0) * 0.14);
    const e = pick(3.4);
    target = e ? atan(e.x - pos.x, e.z - pos.z) : motion.l > 0.1 ? atan(motion.x, motion.z) : target;
    const f = dir(target);
    lunge.x = f.x * 5.5; lunge.z = f.z * 5.5; lungeT = 0.14;
    note('bash', 1.45, 0.95);
    fx.dust(pos.x, pos.z, 5, 1.4);
    let any = false;
    for (const e of [...enemies]) {
      if (e.dead) continue;
      const d = dist(e);
      if (d < 3.0 + (e.k.brute ? 0.3 : 0) && (abs(delta(target, atan(e.x - pos.x, e.z - pos.z))) < 1.3 || d < 1.1)) {
        breakShield(e);
        e.stagger = max(e.stagger, 1.35);
        damage(e, 22 + (save.bashForce || 0) * 9, 9.5 + (save.bashForce || 0) * 1.8, true, true);
        any = true;
      }
    }
    if (any) { fx.sparks(pos.x + f.x, 1.25, pos.z + f.z, 16, 1); note('clang', 1.2, 0.78); shake = max(shake, 0.28); }
  }
  function hurt(e, base) {
    if (immune > 0 || defeat || outro) return;
    const dmg = round((base ?? e.k.dmg) * (1.1 + state.wave * 0.08)), a = atan(e.x - pos.x, e.z - pos.z), f = dir(hero.yaw), nx = -sin(a), nz = -cos(a);
    if (input.block && !slash && !dash && !spin && abs(delta(hero.yaw, a)) < 1.65) {
      const bx = pos.x + f.x * 0.8, bz = pos.z + f.z * 0.8;
      if (blockTime <= 0.22) {
        metrics.parries++;
        state.rage = min(100, state.rage + 22); state.cool = 0; bashCool = 0; riposte = 2.5; immune = 0.42;
        hitStop = max(hitStop, 0.1); fovPunch = max(fovPunch, 2.4); shake = max(shake, 0.28); cheer = min(1, cheer + 0.3);
        for (const o of enemies) if (!o.dead && dist(o) <= 3.2) {
          const d = dist(o) || 1;
          o.stagger = max(o.stagger, 1.85); o.bite = o.slam = 0; o.c.stop();
          o.vx = ((o.x - pos.x) / d) * 6; o.vz = ((o.z - pos.z) / d) * 6; o.c.hit(o.vx / 6, o.vz / 6, 0.9);
        }
        fx.sparks(bx, 1.35, bz, 40, 1.25, [3.6, 2.6, 1.3]);
        note('parry', 1.65, 1);
        callout(pos.x, 2.15, pos.z, 'PARRY!', 'parry');
        return;
      }
      if (!god) state.hp = max(1, state.hp - max(1, round(dmg * 0.15)));
      state.rage = min(100, state.rage + 12);
      immune = 0.28; hitStop = max(hitStop, 0.045); shake = max(shake, 0.2);
      e.vx = sin(a) * 5; e.vz = cos(a) * 5; e.stagger = max(e.stagger, 0.45);
      hero.hit(nx, nz, 0.4);
      fx.sparks(bx, 1.3, bz, 18, 0.95);
      note('clang', 1.4, 1.05 + r() * 0.15);
      return;
    }
    if (!god) state.hp = max(0, state.hp - dmg);
    hurting = 0.39; immune = 0.72; shake = 0.36;
    hero.hit(nx, nz, 0.8); hero.gore = min(0.8, hero.gore + 0.09); hero.flash = 0.2;
    note('hurt', 1.43);
    fx.blood(pos.x, 1.3, pos.z, nx, nz, 16, 0.8);
    lunge.x = nx * 2.6; lunge.z = nz * 2.6; lungeT = 0.12;
    if (!state.hp) {
      defeat = 0.001; slowMo = 0.9;
      hero.loose = false; hero.yaw = a; target = a;
      hero.play('death', { full: true, hold: true, fade: 0.12 });
      hero.loose = true;
      fx.splat(pos.x, pos.z, 1.9, 0, 1, 3);
      arrows.forEach((x) => (x.hidden = true));
      song(null);
      note('boom', 2.2, 0.64);
    }
  }

  // ------------------------------------------------------------------ waves
  function advance(dt) {
    const s = state;
    if (outro) return;
    if (intermission >= 0) {
      intermission -= dt;
      if (intermission <= 0) {
        intermission = -1;
        s.wave++;
        const final = s.wave === WAVES && !endless;
        pending = final ? 10 : 10 + s.wave * 4;
        spawnDelay = 0.3;
        if (final) { spawn(3, 0, -GATE - 1.5, { boss: true }); events.say('Final Wave', 'Defeat the Colosseum Executioner!', 3200); note('snarl', 1, 0.5); cheer = 1; }
        else events.say('Wave ' + events.numeral(s.wave) + (endless ? '' : ' of ' + events.numeral(WAVES)), s.wave % 3 === 0 ? 'Executioners & Shield Wall' : s.wave === 2 ? 'The Horde Swells' : 'Unrelenting Dead');
      }
    } else if (pending) {
      spawnDelay -= dt;
      const live = enemies.filter((e) => !e.dead), cap = min(12 + s.wave * 2, tier === 'low' ? 16 : 22);
      if (spawnDelay <= 0 && live.length < cap) {
        let a = 0;
        for (let i = 0; i < 4; i++) { a = ((pending + i) % 4) * (PI / 2); if (hypot(sin(a) * GATE - pos.x, -cos(a) * GATE - pos.z) > 7) break; }
        let type = 0;
        if (s.wave >= 2 && pending % 9 === 1 && live.filter((e) => e.k.brute).length < min(2, floor(s.wave / 2))) type = 3;
        else if (pending % 4 === 0) type = 5;
        else if (pending % 3 === 0) type = 4;
        const off = (r() - 0.5) * 1.8, rad = GATE + 2.2 + r() * 1.6;
        spawn(type, sin(a) * rad + cos(a) * off, -cos(a) * rad + sin(a) * off);
        pending--;
        spawnDelay = max(0.32, 0.92 - s.wave * 0.06);
      }
    } else if (!enemies.some((e) => !e.dead)) {
      if (s.wave === WAVES && !endless) {
        save.gold += 250;
        save.best = max(save.best, s.score);
        events.save();
        song(null);
        outro = 0.001; cheer = 1;
        note('gold', 1.4, 1);
        return;
      }
      intermission = 3.8;
      cheer = 1;
      s.hp = min(maxHp(), s.hp + 25);
      save.gold += 35;
      events.save();
      events.say('Wave ' + events.numeral(s.wave) + ' cleared', '+35 gold   •   +25 health   •   ' + (s.wave + 1 === WAVES && !endless ? 'Final Boss approaches!' : 'Visit the armory'), 3100);
    }
  }

  // ------------------------------------------------------------------ enemies
  function think(e, dt) {
    const c = e.c, k = e.k;
    e.hit = max(0, e.hit - dt); e.stagger = max(0, e.stagger - dt); e.cool -= dt;
    c.flash = max(0, c.flash - dt * 2.4);
    e.x += e.vx * dt; e.z += e.vz * dt;
    const dr = exp(-dt * 7);
    e.vx *= dr; e.vz *= dr;
    const dx = pos.x - e.x, dz = pos.z - e.z, d = hypot(dx, dz) || 1, face = atan(dx, dz), reach = k.reach * (e.boss ? 1.12 : 1);
    let mx = 0, mz = 0, sp = 0, busy = e.bite > 0 || e.slam > 0;
    if (!busy && e.stagger <= 0) e.yaw += delta(face, e.yaw) * min(1, dt * (k.fast ? 9 : 5.5));
    if (k.brute) e.slamCool -= dt;
    if (phase !== 'fight' || defeat || outro) { /* hold */ }
    else if (e.slam > 0) {
      const was = e.slam;
      e.slam += dt / 1.15;
      if (e.slam < 0.6) e.yaw += delta(face, e.yaw) * min(1, dt * 2.5);
      if (c.act) c.act.u = e.slam;
      if (was < 0.78 && e.slam >= 0.78) {
        const f = dir(e.yaw), ix = e.x + f.x * 1.3, iz = e.z + f.z * 1.3;
        fx.splat(ix, iz, 3, 0, r() * 7, 0, 0.5).t = 40;
        note('slam', 2.4, 0.88);
        fx.dust(ix, iz, 20, 3); fx.grit(ix, iz, 34, 2); fx.sparks(ix, 0.2, iz, 14, 1);
        shake = max(shake, 0.45);
        if (hypot(ix - pos.x, iz - pos.z) < 2.9) hurt(e, 34);
      }
      if (e.slam >= 1) { e.slam = 0; c.stop(); e.slamCool = (e.boss ? 3.4 : 4.5) + r() * 1.6; }
    } else if (e.bite > 0) {
      const was = e.bite;
      e.bite += dt / (k.dur * max(0.85, 1.2 - state.wave * 0.06));
      if (e.bite < 0.5) { e.yaw += delta(face, e.yaw) * min(1, dt * 5); if (d > 1.1) { mx = dx / d; mz = dz / d; sp = 0.8; } }
      if (c.act) c.act.u = e.bite;
      if (was < 0.6 && e.bite >= 0.6 && d < reach + 0.4 && abs(delta(face, e.yaw)) < 1.2) hurt(e);
      if (e.bite >= 1) { e.bite = 0; c.stop(); attackers--; }
    } else if (e.stagger > 0 || e.hit > 0.1) { /* reeling */ }
    else if (k.brute && e.slamCool <= 0 && d < 3.5) {
      e.slam = 0.001; c.play('slam', { fade: 0.14, full: true }).driven = true; note('snarl', 0.95, 0.62);
    } else if (d < reach && e.cool <= 0 && attackers < 2 + state.wave) {
      e.bite = 0.001; e.cool = k.cool + r() * 0.5;
      c.play(r() < 0.5 ? 'atkA' : 'atkB', { fade: 0.12 }).driven = true;
      if (r() < 0.45) note('snarl', 0.35, 0.9 + r() * 0.28);
    } else if (d > reach * 0.82) {
      // wait a turn: the second rank circles instead of stacking up
      const crowd = attackers >= 2 + state.wave && d < 3.1 && !k.brute;
      if (e.gate && hypot(e.x, e.z) > RADIUS) { const h = hypot(e.x, e.z), ax = abs(e.x) > abs(e.z); mx = ax ? -e.x / h : 0; mz = ax ? 0 : -e.z / h; }
      else if (crowd) { mx = (-dz / d) * e.orbit + (dx / d) * (d > 2.6 ? 0.5 : -0.25); mz = (dx / d) * e.orbit + (dz / d) * (d > 2.6 ? 0.5 : -0.25); if (r() < dt * 0.3) e.orbit *= -1; }
      else { mx = dx / d; mz = dz / d; }
      sp = crowd ? 0.75 : e.pace * (d > 6 && !k.fast ? 1.45 : 1);
    }
    e.x += mx * sp * dt; e.z += mz * sp * dt;
    e.growl -= dt;
    if (e.growl < 0) { e.growl = 5 + r() * 9; if (d < 9) note('snarl', 0.16, 0.7 + r() * 0.4); }
    if (d < 0.9 && !dash) { e.x -= (dx / d) * (0.9 - d); e.z -= (dz / d) * (0.9 - d); }
    c.speed += (sp - c.speed) * min(1, dt * 9);
    c.lean += ((e.stagger > 0 ? -0.22 + sin(elapsed * 7 + e.orbit) * 0.1 : k.fast && sp > 1 ? 0.12 : 0) - c.lean) * min(1, dt * 7);
    if (c.rig.id.shield != null && !c.loose) c.shield += ((e.bite > 0 || e.stagger > 0 ? 0.1 : d < 6 ? 0.9 : 0.25) - c.shield) * min(1, dt * 6);
    if (c.rig.id.shield == null && !k.brute) c.reach += ((e.bite > 0 || e.stagger > 0 || e.hit > 0 ? 0 : k.fast ? 0.35 : 0.3 + 0.62 * ramp(d, 8, 2.5)) - c.reach) * min(1, dt * (e.bite > 0 ? 9 : 3));
    c.look = clamp(delta(face, e.yaw), -0.7, 0.7);
  }
  function crowdOut() {
    for (let i = 0; i < enemies.length; i++) {
      const a = enemies[i];
      if (a.dead) continue;
      for (let j = 0; j < i; j++) {
        const b = enemies[j];
        if (b.dead) continue;
        const x = a.x - b.x, z = a.z - b.z, d = hypot(x, z), gap = a.k.brute || b.k.brute ? 1.25 : 0.92;
        if (d < gap && d > 0.001) { const k = ((gap - d) * 0.5) / d; a.x += x * k; a.z += z * k; b.x -= x * k; b.z -= z * k; }
      }
    }
    for (const e of enemies) {
      const h = hypot(e.x, e.z);
      if (e.gate) { // inside a gate passage: stay between its walls until clear of the podium
        if (h < RADIUS - 0.2) e.gate = false;
        else if (abs(e.x) > abs(e.z)) e.z = clamp(e.z, -1.3, 1.3); else e.x = clamp(e.x, -1.3, 1.3);
      } else bound(e);
    }
  }

  // ------------------------------------------------------------------ simulation step
  function play(dt) {
    if (hitStop > 0) { hitStop = max(0, hitStop - dt); dt *= 0.06; }
    const raw = dt;
    if (slowMo > 0) { slowMo = max(0, slowMo - raw); dt *= 0.28; }
    fovPunch = max(0, fovPunch - raw * 7.5);
    shake = max(0, shake - raw * 0.95);
    cheer += ((defeat ? 0.9 : combo > 2 ? 0.55 : 0.22) - cheer) * min(1, raw * 0.35);
    elapsed += dt;
    const s = state;
    for (const k in buf) buf[k] = max(0, buf[k] - raw);
    if (input.tap) { buf.s = 0.2; input.tap = false; }
    if (input.bash) { buf.b = 0.2; input.bash = false; }
    if (input.dash) { buf.d = 0.2; input.dash = false; }
    // camera-relative stick
    let ix = clamp(input.x(), -1, 1), iz = clamp(input.z(), -1, 1), il = hypot(ix, iz);
    if (il > 1) { ix /= il; iz /= il; il = 1; }
    if (defeat || outro) ix = iz = il = 0;
    const cy = cos(view.yaw), sy = sin(view.yaw);
    motion.x = -ix * cy - iz * sy; motion.z = ix * sy - iz * cy; motion.l = il;
    attackers = enemies.filter((e) => !e.dead && e.bite > 0).length;

    if (defeat) {
      defeat += raw;
      if (defeat > 2.3) { phase = 'idle'; events.death(); return; }
    } else if (outro) {
      outro += raw;
      if (outro > 3.4) { phase = 'idle'; events.victory({ wave: s.wave, score: s.score, kills: s.kills, time: runTime, goldBonus: 250 }); return; }
    } else {
      runTime += dt;
      comboTime -= dt; if (comboTime <= 0) combo = 0;
      immune -= dt; hurting -= dt;
      furyBuff = max(0, furyBuff - dt); riposte = max(0, riposte - dt);
      s.cool = max(0, s.cool - dt); bashCool = max(0, bashCool - dt);
      const wasDash = dash;
      dash = max(0, dash - dt); spin = max(0, spin - dt);
      const canBlock = !slash && !dash && !spin && !bash, blocking = !!(input.block && canBlock);
      if (blocking) { blockTime = wasBlock ? blockTime + raw : 0; wasBlock = true; } else { wasBlock = false; blockTime = 99; }
      if (buf.b > 0 && bashCool <= 0 && !spin && !dash && (!slash || slash > 0.6)) { slash = 0; hero.stop(); buf.b = 0; doBash(); }
      if (bash > 0 && (bash += dt / 0.36) >= 1) bash = 0;
      if (buf.d > 0 && s.cool <= 0 && !spin && (!slash || slash > 0.5)) {
        slash = 0; buf.d = 0; dash = 0.52; immune = 0.48; s.cool = max(0.65, 1.65 - 0.17 * save.boots);
        const l = motion.l > 0.1 ? 1 / motion.l : 0;
        dashV.x = l ? motion.x * l : sin(hero.yaw); dashV.z = l ? motion.z * l : cos(hero.yaw);
        target = hero.yaw = atan(dashV.x, dashV.z);
        hero.play('roll', { full: true, fade: 0.05, out: 0.14, rate: 1.3 });
        fx.dust(pos.x, pos.z, 8, 1.6); note('dash');
      }
      if (input.fury && s.rage >= 100) {
        s.rage = 0; spin = 0.72; immune = 1.15; slowMo = 0.3; furyBuff = 4.5; shake = 0.5; cheer = 1; slash = 0;
        hero.play('atkC', { full: true, fade: 0.06, rate: 1.1 });
        note('boom', 3, 0.62);
        for (const e of [...enemies]) if (!e.dead && dist(e) < 7.2) { breakShield(e); damage(e, 165 + save.blade * 20, 12, true, true); }
        fx.dust(pos.x, pos.z, 34, 4.5); fx.grit(pos.x, pos.z, 50, 2.6); fx.sparks(pos.x, 0.9, pos.z, 30, 1.2);
        fx.splat(pos.x, pos.z, 4.5, 0, 0, 0, 0.35).t = 40;
      }
      input.fury = false;
      let vx = 0, vz = 0;
      if (dash) { const q = 11.2 * ramp(dash, 0, 0.3); vx = dashV.x * q; vz = dashV.z * q; }
      else if (wasDash) fx.dust(pos.x, pos.z, 3, 1);
      else {
        const sp = slash ? 1.7 : blocking ? 2.1 : bash ? 1 : 4.5;
        vx = motion.x * sp; vz = motion.z * sp;
      }
      // momentum: a body, not a cursor
      const kv = 1 - exp(-dt * (dash ? 30 : 9));
      hero.vx = mix(hero.vx || 0, vx, kv); hero.vz = mix(hero.vz || 0, vz, kv);
      pos.x += hero.vx * dt; pos.z += hero.vz * dt;
      if (lungeT > 0) { lungeT -= dt; pos.x += lunge.x * dt; pos.z += lunge.z * dt; }
      bound(pos);
      if (!slash && !spin && !dash && !bash && (buf.s > 0 || input.strike)) { buf.s = 0; attack(); }
      if (slash) {
        const was = slash;
        slash += dt / max(0.3, (heavySwing ? 0.62 : 0.52) - save.speed * 0.042);
        if (hero.act) hero.act.u = min(1, slash);
        if (was < 0.4 && slash >= 0.4) cut();
        if (slash >= 0.86 && buf.s > 0 || slash >= 1) { slash = 0; riposteSwing = false; hero.stop(); }
      } else if (blocking || (motion.l < 0.1 && wasBlock)) {
        const e = pick(7);
        if (e) target = atan(e.x - pos.x, e.z - pos.z); else if (view.manual) target = view.yaw;
      } else if (motion.l > 0.1 && !bash) target = atan(motion.x, motion.z);
      hero.yaw += delta(target, hero.yaw) * min(1, dt * (slash ? 20 : 11));
      if (spin > 0) hero.spin = (1 - spin / 0.72) * tau; else hero.spin = 0;
      const sp = hypot(hero.vx, hero.vz);
      hero.speed = dash ? 0 : sp;
      hero.back = blocking && hero.vx * sin(hero.yaw) + hero.vz * cos(hero.yaw) < -0.2;
      const q = 1 - exp(-dt * 16);
      hero.shield += ((bash ? 1 + sin(min(1, bash * 1.3) * PI) : blocking ? 1 : spin || slash ? 0.25 : 0) - hero.shield) * (bash ? 0.6 : q);
      hero.crouch += ((blocking ? 0.1 : bash ? 0.07 : 0) - hero.crouch) * q;
      hero.lean += ((bash ? 0.22 : blocking ? 0.1 : sp > 3 ? 0.07 : 0) - hero.lean) * q;
      hero.loose = dash > 0.1;
      const e = pick(8);
      hero.look += ((e && !slash && !dash ? clamp(delta(atan(e.x - pos.x, e.z - pos.z), hero.yaw), -0.75, 0.75) : 0) - hero.look) * min(1, dt * 6);
      s.blocking = blocking; s.riposte = riposte > 0;
      // footfalls
      const st = floor(hero.phase * 2);
      if (sp > 0.6 && !dash && st !== stepT) {
        stepT = st;
        const d = dir(hero.yaw), o = st ? 0.11 : -0.11;
        fx.foot(pos.x + d.z * o, pos.z - d.x * o, -hero.yaw + PI, st);
        if (sp > 3) fx.dust(pos.x, pos.z, 1, 0.5, 0.04);
      }
    }
    hero.flash = max(0, hero.flash - dt * 2);
    hero.x = pos.x; hero.z = pos.z;
    if (defeat || outro) { hero.speed *= exp(-dt * 8); hero.shield *= exp(-dt * 5); hero.crouch *= exp(-dt * 8); hero.lean *= exp(-dt * 8); }
    if (outro > 0.6 && !hero.act) { hero.play('chop', { rate: 0.4, hold: true, fade: 0.5 }); hero.act.stopAt = 0.3; }
    if (outro && hero.act && hero.act.u > 0.24) hero.act.u = 0.24; // sword raised to the crowd
    const keep = hero.yaw; hero.yaw += hero.spin || 0; hero.update(dt); hero.yaw = keep;

    // sword ribbon
    if ((slash > 0.2 && slash < 0.68) || (spin > 0.12 && !defeat)) {
      const b = [], t = []; hero.point('bladeBase', b); hero.point('bladeTip', t);
      for (let i = 0; i < 3; i++) b[i] = mix(b[i], t[i], 0.35);
      const l = trail.at(-1);
      if (l) { // arc-preserving subdivision keeps the sweep round at low frame rates
        const gap = hypot(t[0] - l[3], t[1] - l[4], t[2] - l[5]), n = min(6, floor(gap / 0.12)), cx = pos.x, cz = pos.z;
        for (let j = 1; j < n; j++) {
          const f = j / n, q = [];
          for (const [o, v] of [[0, b], [3, t]]) { const a0 = atan(l[o] - cx, l[o + 2] - cz), a1 = a0 + delta(atan(v[0] - cx, v[2] - cz), a0) * f, rr = mix(hypot(l[o] - cx, l[o + 2] - cz), hypot(v[0] - cx, v[2] - cz), f); q.push(cx + sin(a1) * rr, mix(l[o + 1], v[1], f), cz + cos(a1) * rr); }
          trail.push(q);
        }
      }
      trail.push([...b, ...t]);
      while (trail.length > R.TR) trail.shift();
      trailA = 1;
    } else if (trailA > 0) { trailA = max(0, trailA - dt * 8); trail.splice(0, 2); }

    // ---- enemies
    let boss = null;
    for (const e of [...enemies]) {
      const c = e.c;
      if (e.dead) {
        e.dead += dt;
        e.x += e.vx * dt; e.z += e.vz * dt;
        const k = exp(-dt * 5); e.vx *= k; e.vz *= k; c.speed = 0; c.flash = max(0, c.flash - dt * 2.4); c.lean = 0; c.look = 0; c.reach = 0;
        if (!e.gate) bound(e, RADIUS + 0.6);
        const corpses = enemies.filter((o) => o.dead).length;
        if (e.dead > 14 || (corpses > (tier === 'low' ? 7 : 14) && e.dead > 1.6)) e.sink = (e.sink || 0) + dt;
        c.y = -(e.sink || 0) * 0.3;
        if (e.sink > 1.5) { drop(e); continue; }
      } else {
        think(e, dt);
        if (e.boss) boss = { name: 'Colosseum Executioner', hp: Math.ceil(e.hp), maxHp: e.maxHp };
      }
    }
    crowdOut();
    for (const e of enemies) { const c = e.c; c.x = e.x; c.z = e.z; c.yaw = e.yaw; c.update(dt); }
    s.boss = boss;

    for (let i = pickups.length - 1; i >= 0; i--) {
      const p = pickups[i];
      p.age += dt;
      const dx = pos.x - p.x, dz = pos.z - p.z, d = hypot(dx, dz);
      if (d < 2.4 && d > 0.01 && !defeat) { const q = min(d, dt * (6.2 + (2.4 - d) * 3.8)); p.x += (dx / d) * q; p.z += (dz / d) * q; }
      p.mesh.position.set(p.x, p.kind === 'gold' ? 0.02 : 0.12 + 0.05 * sin(elapsed * 3 + p.phase), p.z);
      p.mesh.rotation.y = elapsed * (p.kind === 'gold' ? 0 : 1.1) + p.phase;
      if (d < 0.95 && !defeat) {
        if (p.kind === 'chalice') { s.hp = min(maxHp(), s.hp + p.value); note('pickup', 1.35, 1.05); callout(pos.x, 2.05, pos.z, '+' + p.value + ' HP', 'heal'); }
        else { save.gold += p.value; events.save(); note('gold', 1.25, 1); callout(pos.x, 2.05, pos.z, '+' + p.value + ' GOLD', 'gold'); }
        metrics.pickupsCollected++;
        R.unprop(p.mesh); pickups.splice(i, 1);
      } else if (p.age > 28) { R.unprop(p.mesh); pickups.splice(i, 1); }
    }
    s.bashCool = bashCool; s.combo = combo; s.weather = WEATHER[R.weather()].name;
    $('damage').style.opacity = max(0, hurting * 1.99) + (s.hp <= 25 && !defeat ? 0.18 : 0);
    if (!defeat) advance(dt);
  }

  // ------------------------------------------------------------------ camera
  function playCam(dt) {
    const portrait = cam.aspect < 0.86;
    view.idle += dt;
    const look = input.look?.() || [0, 0];
    if (look[0] || look[1]) { view.yaw -= look[0]; view.pitch = clamp(view.pitch + look[1], -0.12, 0.95); view.idle = 0; view.manual = true; }
    // without mouse look the camera drifts round behind the action on its own
    if (view.idle > (view.manual ? 2.2 : 0) && !defeat && !outro) {
      const e = pick(9), sp = hypot(hero.vx || 0, hero.vz || 0);
      if (view.idle > 6) view.manual = false;
      let want = null, rate = 0;
      if (e && (slash || wasBlock || sp < 1)) { want = atan(e.x - pos.x, e.z - pos.z); rate = 1.1; }
      else if (sp > 1.5) { want = atan(hero.vx, hero.vz); rate = abs(delta(want, view.yaw)) > 2.5 ? 0.15 : 0.6; }
      if (want != null) { const q = delta(want, view.yaw); if (abs(q) > 0.25) view.yaw += (q - Math.sign(q) * 0.25) * min(1, dt * rate); }
      view.pitch += (0.13 - view.pitch) * min(1, dt * 0.5);
    }
    if (outro) { view.yaw += dt * 0.35; view.pitch += (0.02 - view.pitch) * min(1, dt); view.dist += (3.4 - view.dist) * min(1, dt); }
    if (defeat) { view.yaw += dt * 0.16; view.pitch += (0.55 - view.pitch) * min(1, dt * 0.9); view.dist += (3.5 - view.dist) * min(1, dt); }
    const near = enemies.filter((e) => !e.dead && dist(e) < 6).length;
    if (!outro && !defeat) view.dist += ((portrait ? 6.4 : 3.45) + min(1.1, near * 0.15) + (enemies.some((e) => e.boss && !e.dead) ? 0.7 : 0) - view.dist) * min(1, dt * 1.5);
    const k = 1 - exp(-dt * 11), tx = pos.x, tz = pos.z;
    view.x += (tx - view.x) * k; view.z += (tz - view.z) * k;
    view.y += ((defeat ? 0.6 : outro ? 1.35 : 1.52) - view.y) * min(1, dt * 4);
    const f = dir(view.yaw), cp = cos(view.pitch), sp = sin(view.pitch), side = portrait || defeat || outro ? 0 : view.side;
    const px = view.x - f.z * side, pz = view.z + f.x * side;
    // stay inside the podium wall: pull in, and rise a little so the hero never fills the screen
    let D = view.dist;
    const lim = 18.25, bx = -f.x * cp, bz = -f.z * cp, B = px * bx + pz * bz, C = px * px + pz * pz - lim * lim, hitD = (-B + Math.sqrt(max(0, B * B - cp * cp * C))) / (cp * cp);
    const lift = clamp((D - hitD) / D);
    D = min(D, max(1.2, hitD));
    const t = elapsed, mv = hypot(hero.vx || 0, hero.vz || 0) / 4.5, sh = shake * shake * 1.3 + 0.0001;
    cam.position.set(px + bx * D, max(0.28, view.y + sp * D + lift * 1.3), pz + bz * D);
    cam.position.y += sin(hero.phase * tau * 2) * 0.016 * mv + sin(t * 0.9) * 0.008;
    V.set(px + f.x * 2, view.y - sp * 2 * 1 - lift * 0.5, pz + f.z * 2);
    cam.up.set(0, 1, 0);
    cam.lookAt(V);
    cam.rotateZ(sin(hero.phase * tau) * 0.0035 * mv + (r() - 0.5) * sh * 0.25);
    cam.rotateX((r() - 0.5) * sh * 0.34 + sin(t * 0.7) * 0.0015);
    cam.rotateY((r() - 0.5) * sh * 0.34 + cos(t * 0.53) * 0.0015);
    cam.fov = (portrait ? 62 : 56) + fovPunch * -0.9 + (dash ? 3 : 0) + mv * 1.5;
  }
  // three cinematic shots while the horn sounds, ending exactly on the gameplay camera
  function intro(dt) {
    age += dt;
    const t = age, s = (a, b) => ramp(t, a, b);
    for (const e of enemies) { e.c.look = 0; e.c.speed = t > 9 && e.z < -8.5 ? 0.5 : 0; if (e.c.speed) e.z += dt * 0.5; e.c.x = e.x; e.c.z = e.z; e.c.yaw = e.yaw = atan(-e.x, -e.z); if (t > 7.2) e.c.update(dt); else if (!e.c.wp[1][1]) e.c.update(0.01); }
    cheer = 0.6 + 0.3 * sin(t);
    let fov = 50;
    const walk = clamp((t - 3.6) / 4.6);
    pos.x = 0; pos.z = mix(20.5, 0, t < 3.6 ? 0 : t < 8.2 ? walk * 0.42 : 1);
    hero.yaw = PI; hero.speed = t > 3.6 && t < 8.1 ? 1.75 : 0;
    hero.x = pos.x; hero.z = pos.z;
    hero.shield += ((t > 11 ? 0.9 : 0) - hero.shield) * min(1, dt * 4);
    hero.crouch = 0.08 * s(11, 11.8);
    hero.update(dt);
    if (t < 3.9) { // crane down through the awnings
      const q = s(-1.5, 5.2), a = mix(2.5, 3.5, q);
      cam.position.set(sin(a) * mix(27, 15, q), mix(19.5, 6.5, q), cos(a) * mix(27, 15, q));
      cam.lookAt(mix(4, 0, q), mix(4, 2.2, q), mix(-6, 3, q)); fov = 58;
    } else if (t < 8.2) { // the gate: the champion walks out of the dark
      const q = (t - 3.9) / 4.3;
      cam.position.set(mix(1.5, 0.95, q), mix(0.55, 1.35, q), pos.z - mix(4.6, 2.3, q));
      cam.lookAt(0, mix(1.25, 1.5, q), pos.z); fov = 38;
    } else if (t < 10.4) { // what waits for him
      const q = (t - 8.2) / 2.2;
      cam.position.set(mix(-5.5, -3.6, q), 1.15, mix(-7.2, -7.8, q)); cam.lookAt(0.5, 1.25, -12.8); fov = 42;
    } else { // settle behind his shoulder
      const q = s(10.4, INTRO - 0.1), keep = phase;
      view.x = view.z = 0; view.yaw = PI + (1 - q) * 0.9; view.pitch = mix(0.0, 0.12, q); view.dist = mix(2.2, 3.8, q); view.y = 1.5;
      playCam(0); fov = mix(40, 56, q);
    }
    cam.fov = fov * (cam.aspect < 0.86 ? 1.3 : 1);
    $('location').style.opacity = 1 - ramp(t, 6.4, 7.6);
    const cutT = [3.9, 8.2, 10.4].reduce((m, c) => min(m, abs(t - c)), 9);
    canvas.style.opacity = min(ramp(t, 0, 0.9), 0.15 + 0.85 * ramp(cutT, 0, 0.12));
  }

  function threats() {
    let n = 0;
    if (phase === 'fight' && !defeat && !outro)
      for (const e of enemies) {
        if (e.dead || n > 7 || dist(e) > 9) continue;
        V.set(e.x, 1.1, e.z).applyMatrix4(cam.matrixWorldInverse);
        W2.copy(V).applyMatrix4(cam.projectionMatrix);
        if (V.z < 0 && abs(W2.x) < 0.98 && abs(W2.y) < 1.1) continue;
        let el = arrows[n];
        if (!el) { el = document.createElement('span'); el.className = 'threat'; el.textContent = '▴'; $('hud').appendChild(el); arrows.push(el); }
        const a = atan(V.x, -V.z), d = dist(e);
        el.hidden = false;
        el.style.cssText = `left:${50 + 46 * sin(a)}%;top:${50 - 39 * cos(a)}%;transform:translate(-50%,-50%) rotate(${a}rad);opacity:${d < 5 ? 1 : d < 11 ? 0.5 : 0.22}`;
        n++;
      }
    for (; n < arrows.length; n++) arrows[n].hidden = true;
  }
  const dark = [], rings = [];
  function paint(dt, opts) {
    dark.length = rings.length = 0;
    const blob = (c, big, dead) => {
      if (dead) { const p = c.bone('spine_02') || c.bone('pelvis'); dark.push({ x: p[0], z: p[2], size: 1.7 * big, a: 0.55 * clamp(1 + c.y * 3) }); return; }
      dark.push({ x: c.x, z: c.z, size: 1.35 * big, a: 0.42 });
      for (const f of ['foot_l', 'foot_r']) { const p = c.bone(f); if (p) dark.push({ x: p[0] + sin(c.yaw) * 0.06, z: p[2] + cos(c.yaw) * 0.06, size: 0.46 * big, a: 0.75 * clamp(1 - (p[1] - 0.1) * 3.2) }); }
    };
    blob(hero, 1, defeat > 0.9 || dash > 0.1);
    for (const e of enemies) {
      if (hypot(e.x - cam.position.x, e.z - cam.position.z) > 24 && dark.length > 40) continue;
      if (dark.length < 54) blob(e.c, e.k.brute ? 1.35 : 1, e.dead > 0.4);
      if (e.slam > 0 && e.slam < 0.8) { const f = dir(e.yaw); rings.push({ x: e.x + f.x * 1.3, z: e.z + f.z * 1.3, size: 5.6 * (0.35 + e.slam * 0.8), a: 0.4 }); }
    }
    if (R.weather() === 2 && dt > 0 && r() < dt * 26) fx.ash();
    fx.update(dt * (hitStop > 0 ? 0.1 : slowMo > 0 ? 0.35 : 1), dark, rings);
    const hot = riposteSwing ? [1.6, 0.55, 0.16] : heavySwing || spin > 0 ? [1.1, 0.72, 0.36] : [0.55, 0.56, 0.6];
    R.trail(trail, ...hot, 0.62 * trailA);
    R.uCheer.value = cheer;
    R.draw(dt, [hero, ...enemies.map((e) => e.c)], pos, { close: phase === 'intro' && tier !== 'low', ...opts });
  }

  function tick(dt) {
    if (phase === 'idle') return;
    perf.add(dt);
    if (phase === 'intro') {
      if (age + dt >= INTRO) start();
      else { intro(min(dt, 0.25)); syncIntro(age); paint(min(dt, 0.25)); return; }
    }
    const total = min(dt, 0.25), steps = max(1, min(6, Math.ceil(total / 0.034)));
    for (let i = 0; i < steps && phase === 'fight'; i++) play(total / steps);
    playCam(total);
    paint(total);
    threats();
    if (phase === 'fight') events.hud();
  }

  const names = WEATHER.length;
  setQuality(quality);
  R.warm();
  return {
    state, prepare, tick, start, setQuality,
    setWeather(i, now = false) { return (state.weather = R.setWeather(((i % names) + names) % names, now)); },
    cycleWeather(now = false) { return this.setWeather(R.weather() + 1, now); },
    cycleQuality() { const o = ['auto', 'low', 'medium', 'high']; return setQuality(o[(o.indexOf(quality) + 1) % 4]); },
    getQuality: () => quality,
    getEffectiveTier: () => tier,
    continueEndless() { endless = true; outro = 0; state.goalWave = 0; phase = 'fight'; intermission = 0.8; hero.stop(); view.idle = 9; song('battle'); },
    // repaint the current frame (after a resize or settings change while paused)
    repaint() { if (phase !== 'idle' || state.score) paint(0); },
    async photo(progress) {
      progress?.(1);
      const was = tier, sc = R.scale;
      TIERS.high.exact = min(3840, R.gl.capabilities.maxTextureSize, innerWidth >= innerHeight ? 3840 : 2160);
      try {
        R.setScale(1); R.setTier(was === 'high' ? 'medium' : was); R.setTier('high');
        paint(0);
        const blob = await new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error('capture failed'))), 'image/png'));
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'blood-sands-4k.png'; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 9000);
      } finally {
        delete TIERS.high.exact;
        R.setTier(was === 'high' ? 'medium' : 'high'); R.setTier(was); R.setScale(sc);
        paint(0); perf.reset(1);
      }
    },
    stop() { phase = 'idle'; canvas.style.opacity = 1; },
    get phase() { return phase; },
    debug: {
      metrics, view, hero, pos, R, perf, fx, enemies, pickups,
      spawn, spawnPickup: pickup, paint, damage,
      get age() { return age; }, set age(v) { age = v; }, get pending() { return pending; }, get slash() { return slash; },
      setGodMode(v) { god = !!v; },
      jumpToWave(w) { while (enemies.length) drop(enemies[0]); pending = 0; state.wave = max(0, w - 1); intermission = 0.05; },
      clearActiveWave() { for (const e of [...enemies]) if (!e.dead) damage(e, 9999, 3, true, true); pending = 0; },
      renderInfo: () => ({ calls: R.stats.calls, triangles: R.stats.triangles, quality, effectiveTier: tier, size: R.size, scale: R.scale, frameMs: perf.avg, gpuName: gpu.name, software: gpu.software }),
    },
  };
}
