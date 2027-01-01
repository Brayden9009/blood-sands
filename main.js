import { loadAll } from './src/assets';
import { createGame } from './src/game';
import { unlock, soundOff, pauseMusic, song, note } from './audio';
const $ = (id) => document.getElementById(id);
const home = $('home'),
  arena = $('arena'),
  hud = $('hud'),
  overlay = $('overlay'),
  modal = $('modal'),
  bars = $('bars'),
  pause = $('pauseBtn');
const qualityLabel = (q) => ({ auto: 'Auto', low: 'Low', medium: 'Medium', high: 'High' })[q] || 'Auto';
const save = {
  gold: 0,
  quality: 'auto',
  best: 0,
  vitality: 0,
  blade: 0,
  speed: 0,
  boots: 0,
  bashForce: 0,
  cleave: 0,
  bloodlust: 0,
  muted: false,
};
try {
  Object.assign(
    save,
    JSON.parse(localStorage.getItem('bloodsands.v2') || localStorage.getItem('bloodsands.v1') || '{}'),
  );
} catch {}
function persist() {
  try {
    localStorage.setItem('bloodsands.v2', JSON.stringify(save));
  } catch {}
  $('gold').textContent = save.gold.toLocaleString();
  $('best').textContent = save.best.toLocaleString();
  const hq = $('homeQuality');
  if (hq) hq.textContent = 'Graphics: ' + qualityLabel(save.quality);
}
persist();
function setBootStatus(pct, msg) {
  const bar = $('bootBar'), txt = $('bootText'), wrap = $('bootLoader');
  if (bar) bar.style.width = pct + '%';
  if (txt && msg) txt.textContent = msg;
  if (pct >= 100 && wrap) {
    wrap.classList.add('done');
    setTimeout(() => { wrap.hidden = true; }, 320);
  }
}
let assetsReady = false;
setBootStatus(8, 'Loading the Colosseum…');
const assetsJob = loadAll((done, total) => setBootStatus(8 + Math.round((done / total) * 90), 'Loading the Colosseum… ' + Math.round((done / total) * 100) + '%')).then(() => {
  assetsReady = true;
  setBootStatus(100, 'Ready');
});
assetsJob.catch((e) => { console.info(e); setBootStatus(100, ''); });
// The menu is usable straight away; remaining assets keep loading behind it.
setTimeout(() => { if (!assetsReady) $('bootLoader').hidden = true; }, 1500);
const icon = (id) => '<svg><use href="#' + id + '"/></svg>';
const button = (id, text, red = '') =>
  '<button class="' + red + '" data-act="' + id + '">' + text + '</button>';
const numeral = (n) =>
  ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'][n] || n;
function audio() {
  soundOff(save.muted);
  $('sound').innerHTML = icon(save.muted ? 'muted' : 'speaker');
  $('sound').setAttribute('aria-pressed', String(!save.muted));
}
audio();
if (!document.fullscreenEnabled) $('full').hidden = true;
document.addEventListener(
  'fullscreenchange',
  () => ($('full').innerHTML = icon(document.fullscreenElement ? 'contract' : 'expand')),
);
let exporting = false,
  game,
  screen = 'menu',
  dialog = '',
  previous = '',
  last,
  toast,
  joyX = 0,
  joyY = 0,
  pointer = false,
  rightHold = false,
  lookId = null,
  lookPX = 0,
  lookPY = 0,
  keys = {};
const touch = matchMedia('(pointer:coarse),(max-width:700px)');
// Capturing is illegal while the pointer is locked, and events already arrive here then.
function capture(el, e) {
  if (document.pointerLockElement) return;
  try { el.setPointerCapture(e.pointerId); } catch {}
}
let lookX = 0, lookY = 0;
const canLock = !matchMedia('(pointer:coarse)').matches && 'requestPointerLock' in Element.prototype;
function grab() {
  const c = arena.querySelector('canvas');
  if (!canLock || !c || document.pointerLockElement === c || screen !== 'game' || dialog) return;
  try { c.requestPointerLock()?.catch?.((e) => { if (e?.name !== 'SecurityError' || !everLocked) freeLook = true; }); } catch { freeLook = true; }
}
let freeLook = false, everLocked = false; // freeLook: capture refused (embedded page, old browser), so steer with the visible cursor
function release() {
  if (document.pointerLockElement) document.exitPointerLock();
}
document.addEventListener('pointerlockerror', () => { if (!everLocked) freeLook = true; });
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement) { everLocked = true; freeLook = false; }
  // Esc leaves mouse-look first in every browser, so treat that as the pause key too.
  if (!document.pointerLockElement && screen === 'game' && !dialog && !document.hidden) open('pause');
});
const input = {
  look() {
    const v = [lookX, lookY];
    lookX = lookY = 0;
    return v;
  },
  x: () => joyX + Number(!!(keys.KeyD || keys.ArrowRight)) - Number(!!(keys.KeyA || keys.ArrowLeft)),
  z: () => joyY + Number(!!(keys.KeyS || keys.ArrowDown)) - Number(!!(keys.KeyW || keys.ArrowUp)),
  get strike() {
    return pointer || keys.Space;
  },
  get block() {
    return rightHold || !!keys.KeyC;
  },
};
function clear() {
  keys = {};
  pointer = rightHold = input.dash = input.fury = input.bash = input.tap = false;
  joyX = joyY = lookX = lookY = 0;
  lookId = null;
  $('joystick').firstChild.style.transform = '';
}
function say(line, small = '', ms = 2180) {
  let a = $('announce');
  a.innerHTML = line + (small ? '<small>' + small + '</small>' : '');
  a.style.opacity = 1;
  clearTimeout(toast);
  toast = setTimeout(() => {
    a.style.opacity = 0;
  }, ms);
}
function hudUpdate() {
  let { hp, score, wave, rage, cool, bashCool, combo, blocking, riposte, boss, weather } = game.state;
  const gw = game.state.goalWave; $('wave').textContent = gw ? ('Wave ' + numeral(wave) + ' / ' + numeral(gw)) : ('Wave ' + numeral(wave));
  $('score').textContent = score.toLocaleString();
  $('money').textContent = save.gold;
  $('life').textContent = hp;
  $('hp').style.width = (100 * hp) / (100 + 25 * save.vitality) + '%';
  $('power').style.width = rage + '%';
  $('roll').style.opacity = $('dodge').style.opacity = cool > 0 ? 0.34 : 1;
  if ($('bashKey')) $('bashKey').style.opacity = bashCool > 0 ? 0.34 : 1;
  if ($('blockKey')) {
    $('blockKey').classList.toggle('active', !!blocking);
    $('blockKey').classList.toggle('riposte', !!riposte);
  }
  $('burst').style.opacity = $('fury').style.opacity = rage < 100 ? 0.49 : 1;
  $('burst').classList.toggle('ready', rage === 100);
  $('fury').classList.toggle('ready', rage === 100);
  if ($('bossbar')) {
    $('bossbar').hidden = !boss;
    if (boss) {
      $('bossname').textContent = boss.name;
      $('bosshp').style.width = Math.max(0, (100 * boss.hp) / boss.maxHp) + '%';
    }
  }
  if ($('combo')) {
    $('combo').hidden = !combo || combo < 2;
    if (combo >= 2) $('comboNum').textContent = combo + '×';
  }
  if ($('weatherTag') && weather) $('weatherTag').textContent = weather;
}
const events = {
  hud: hudUpdate,
  numeral,
  say,
  save: persist,
  ready() {
    clear();
    bars.hidden = true;
    screen = 'game';
    hud.hidden = false;
    hudUpdate();
    focusArena();
    if (navigator.userActivation?.isActive) grab();
  },
  reward(score, combo, p) {
    let d = document.createElement('span');
    d.className = 'reward';
    d.style.left = 50 + 47 * p.x + '%';
    d.style.top = 50 - 45 * p.y + '%';
    d.textContent = '+' + score + (combo > 1 ? ' ×' + combo : '');
    hud.appendChild(d);
    setTimeout(() => d.remove(), 900);
  },
  callout(text, kind, p) {
    let d = document.createElement('span');
    const k = kind || 'dmg';
    d.className = 'callout ' + k;
    const now = performance.now();
    // Stagger callouts fired within 350ms so PARRY! / CRIT! / SHIELD BREAK! never overlap
    const active = hud.querySelectorAll('.callout').length;
    const staggerY = (active % 4) * 3.6;
    const lx = Math.max(10, Math.min(90, 50 + 46 * p.x));
    const ly = Math.max(14, Math.min(80, 50 - 44 * p.y - staggerY));
    d.style.left = lx + '%';
    d.style.top = ly + '%';
    d.textContent = text;
    hud.appendChild(d);
    const ms = k === 'parry' || k === 'crit' || k === 'break' ? 1600 : k === 'heal' || k === 'gold' ? 1350 : 1100;
    const removeWhenLive = () => {
      if (document.body.classList.contains('paused')) setTimeout(removeWhenLive, 200);
      else d.remove();
    };
    setTimeout(removeWhenLive, ms);
  },
  death() {
    screen = 'over';
    pause.hidden = true;
    open('over');
  },
  victory(summary) {
    screen = 'victory';
    pause.hidden = true;
    open('victory', summary);
  },
};
function focusArena() {
  const c = arena.querySelector('canvas');
  if (c) {
    if (!c.hasAttribute('tabindex')) c.tabIndex = 0;
    try { c.focus({ preventScroll: true }); } catch {}
  }
}
window.addEventListener('bloodsands:contextlost', () => {
  open('error', 'Graphics context was lost (GPU reset or low memory). Reload the page or switch Graphics to Low.');
});
let starting = false;
function start(skip) {
  if (starting) return;
  clear();
  dialog = '';
  overlay.hidden = true;
  const finishStart = () => {
    starting = false;
    const bl = $('bootLoader');
    if (bl) bl.hidden = true;
    screen = 'intro';
    home.hidden = hud.hidden = true;
    arena.hidden = bars.hidden = pause.hidden = false;
    game.prepare();
    if (skip) game.start();
    else song('intro');
    focusArena();
    last = performance.now();
  };
  if (!game) {
    starting = true;
    const bl = $('bootLoader'), bt = $('bootText');
    bl.classList.remove('done');
    bl.hidden = false;
    if (assetsReady) { bt.textContent = 'Opening the gates…'; $('bootBar').style.width = '96%'; }
    assetsJob
      .then(() => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 24))))
      .then(() => {
        bl.classList.remove('done');
        bl.hidden = false;
        const canvas = document.createElement('canvas');
        canvas.tabIndex = 0;
        arena.prepend(canvas);
        try {
          game = createGame(canvas, events, save, input);
          window.__bloodSands = game;
        } catch (err) {
          canvas.remove();
          throw err;
        }
        finishStart();
      })
      .catch((err) => {
        console.info(err);
        starting = false;
        bl.hidden = true;
        open('error', err?.message || '');
      });
    return;
  }
  finishStart();
}
function menu() {
  release();
  game?.stop();
  song(null);
  clear();
  screen = 'menu';
  home.hidden = false;
  pause.hidden = arena.hidden = overlay.hidden = true;
  dialog = '';
}
function resume() {
  document.body.classList.remove('paused');
  dialog = '';
  overlay.hidden = true;
  last = performance.now();
  clear();
  pauseMusic(false);
  focusArena();
  grab();
}
const upgrades = [
  ['blade', 'Gladius', 'swords', '+7 damage per strike', 60],
  ['vitality', 'Vitality', 'heart', '+25 maximum health', 50],
  ['speed', 'Sword mastery', 'bolt', 'Faster sword combos', 85],
  ['boots', 'Mercury’s sandals', 'dash', 'Shorter dash cooldown', 45],
  ['bashForce', 'Shield Bash Force', 'shield', 'Stronger bash, shatter & shorter cooldown', 70],
  ['cleave', 'Gladius Cleave Arc', 'swords', 'Wider & longer sweeping sword arc', 75],
  ['bloodlust', 'Bloodlust', 'heart', 'Restore health on every 3rd combo kill', 90],
];
function shop() {
  let html = '<div class="money">' + icon('coin') + save.gold + ' gold</div>';
  for (let [key, title, symbol, desc, price] of upgrades) {
    let level = save[key],
      cost = price * (level + 1);
    html +=
      '<div class="row">' +
      icon(symbol) +
      '<div>' +
      title +
      ' &nbsp; ' +
      level +
      '/5<small>' +
      desc +
      '</small></div><button data-buy="' +
      key +
      '" ' +
      (level === 5 || cost > save.gold ? 'disabled' : '') +
      '>' +
      (level === 5 ? 'Max' : icon('coin') + cost) +
      '</button></div>';
  }
  return (
    html +
    '<p>Gold and upgrades carry over to every run on this device.</p><nav>' +
    button('back', 'Back') +
    '</nav>'
  );
}
function buy(name) {
  let u = upgrades.find((v) => v[0] === name);
  if (!u || save[name] >= 5) return;
  let cost = u[4] * (save[name] + 1);
  if (cost > save.gold) return;
  save.gold -= cost;
  save[name]++;
  if (name === 'vitality' && screen === 'game') game.state.hp += 25;
  note('gold');
  persist();
  if (screen === 'game') hudUpdate();
  open('shop');
}
function open(what, detail = '') {
  release();
  document.body.classList.toggle('paused', what === 'pause');
  clear();
  pauseMusic(true);
  if (what === 'help' || what === 'shop') {
    if (dialog !== what) previous = dialog;
  }
  dialog = what;
  overlay.hidden = false;
  let title, html;
  if (what === 'shop') {
    title = 'Armory';
    html = shop();
  }
  if (what === 'help') {
    title = 'How to play';
    let rows = touch.matches
      ? [
          ['Move', 'Left stick'],
          ['Look', 'Drag the screen'],
          ['Strike', 'Hold swords'],
          ['Dash', 'Double arrow'],
          ['Fury', 'Lightning'],
          ['Armory', 'Pause menu'],
        ]
      : [
          ['Move', 'WASD / Arrows'],
          ['Look', 'Mouse (click to capture)'],
          ['Strike', 'Hold LMB / Space'],
          ['Shield Bash', 'E (Shatters shields)'],
          ['Shield Block', 'Hold RMB / C'],
          ['Dodge roll', 'Shift'],
          ['Fury Shockwave', 'Q'],
          ['Atmosphere', 'T (Golden / Dusk / Ash)'],
          ['Hide HUD', 'F'],
        ];
    html =
      '<p>Stay alive as long as you can. Your sword seeks the nearest enemy you face. Every third swing hits harder.</p>' +
      rows.map(([a, b]) => '<div class="row">' + a + '<kbd>' + b + '</kbd></div>').join('') +
      '<p><b>Goal:</b> Survive 5 waves and defeat the Colosseum Executioner to win. Roll clear of the Executioner’s red ground slam, and chain kills for up to 10× score.</p><p class="credits">Characters: MakeHuman community (CC0). Textures & sky: Poly Haven (CC0). Motion capture: mocap.cs.cmu.edu, funded by NSF EIA-0196217. Full licence list ships with the game.</p><nav>' +
      button('back', 'Got it', 'red') +
      '</nav>';
  }
  if (what === 'pause') {
    title = 'Paused';
    html =
      '<nav>' +
      button('resume', 'Resume', 'red') +
      (screen === 'game' ? button('shop', icon('shield') + ' Armory') : '') +
      (screen === 'game' ? button('weather', 'Atmosphere: ' + (game?.state?.weather || 'Golden Hour')) : '') +
      button('quality', 'Graphics: ' + qualityLabel(game?.getQuality?.() || save.quality)) +
      button('photo', 'Save 4K Photo') +
      button('help', 'How to Play') +
      button('menu', 'Main Menu') +
      '</nav>';
  }
  if (what === 'over') {
    title = 'You fell';
    let { wave, kills, score } = game.state;
    html =
      '<div class="values"><div>Wave<b>' +
      numeral(wave) +
      '</b></div><div>Score<b>' +
      score.toLocaleString() +
      '</b></div><div>Kills<b>' +
      kills +
      '</b></div></div><nav>' +
      button('retry', icon('swords') + 'Fight again', 'red') +
      button('shop', icon('shield') + ' Armory') +
      button('menu', 'Main menu') +
      '</nav>';
  }
  if (what === 'victory') {
    const sum = detail && typeof detail === 'object' ? detail : {};
    const secs = Math.max(0, Math.round(sum.time || 0));
    const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, '0');
    title = 'Victory — Champion of Rome';
    html =
      '<p>You survived all 5 waves and slew the Colosseum Executioner! (+' + (sum.goldBonus || 250) + ' Gold Bonus)</p>' +
      '<div class="values"><div>Score<b>' + (sum.score || 0).toLocaleString() +
      '</b></div><div>Kills<b>' + (sum.kills || 0) +
      '</b></div><div>Time<b>' + mm + ':' + ss +
      '</b></div></div><nav>' +
      button('retry', icon('swords') + 'Play Again', 'red') +
      button('endless', 'Continue Endless Mode') +
      button('shop', icon('shield') + ' Armory') +
      button('menu', 'Main Menu') +
      '</nav>';
  }
  if (what === 'error') {
    title = '3D Graphics Unavailable';
    const msg = typeof detail === 'string' && detail
      ? detail
      : 'Blood Sands needs WebGL 2 to render 3D graphics.';
    html =
      '<p>' + msg + '</p>' +
      '<p style="text-align:left;font-size:.9em;opacity:.92"><b>How to fix in Chrome or Edge:</b><br>' +
      '1. Open <b>chrome://settings/system</b> (or <b>edge://settings/system</b>) and turn ON <b>Use graphics acceleration when available</b>, then restart the browser.<br>' +
      '2. Make sure you opened <b>Blood Sands.html</b> in Chrome or Edge (not Notepad).<br>' +
      '3. Update your Windows display driver if WebGL 2 is still blocked.</p><nav>' +
      button('menu', 'Back') +
      '</nav>';
  }
  let scroll = modal.scrollTop;
  modal.innerHTML =
    (what === 'over' || what === 'victory'
      ? ''
      : '<button data-act="back" class="x" aria-label="Close">' + icon('close') + '</button>') +
    '<h2>' +
    title +
    '</h2>' +
    html;
  modal.scrollTop = what === 'shop' ? scroll : 0;
}
function back() {
  if (exporting) return;
  if (dialog === 'over' || dialog === 'victory') return;
  if (dialog === 'error') return menu();
  if ((dialog === 'help' || dialog === 'shop') && previous) open(previous);
  else resume();
}
async function act(id) {
  if (exporting) return;
  unlock();
  if (id !== 'sound') note('ui', 0.41);
  switch (id) {
    case 'photo': {
      exporting = true;
      modal.innerHTML = '<h2>4K Photo</h2><p>Rendering…</p>';
      try {
        await game.photo();
        open('pause');
      } catch (e) {
        console.warn(e);
        open('pause');
        modal.insertAdjacentHTML('afterbegin', '<p>This device could not render a 4K photo.</p>');
      } finally {
        exporting = false;
      }
      break;
    }
    case 'sound':
      save.muted = !save.muted;
      audio();
      persist();
      break;
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(() => {});
      break;
    case 'start':
      start(false);
      break;
    case 'skip':
      if (screen === 'intro') game.start();
      break;
    case 'retry':
      start(true);
      break;
    case 'endless':
      if (game) {
        dialog = '';
        overlay.hidden = true;
        screen = 'game';
        pause.hidden = false;
        game.continueEndless();
        focusArena();
        last = performance.now();
      }
      break;
    case 'resume':
      resume();
      break;
    case 'menu':
      menu();
      break;
    case 'weather': {
      if (game) {
        const w = game.cycleWeather(false);
        if (screen === 'game') say(w, 'Atmosphere', 1200);
        if (dialog === 'pause') open('pause');
      }
      break;
    }
    case 'quality': {
      const order = ['auto', 'low', 'medium', 'high'];
      const cur = game ? game.getQuality() : (save.quality || 'auto');
      const next = order[(order.indexOf(cur) + 1) % order.length];
      if (game) game.setQuality(next);
      else {
        save.quality = next;
        persist();
      }
      const hq = $('homeQuality');
      if (hq) hq.textContent = 'Graphics: ' + qualityLabel(next);
      if (screen === 'game') say('Graphics: ' + qualityLabel(next), 'Quality', 1100);
      if (dialog === 'pause') open('pause');
      break;
    }
    case 'back':
      back();
      break;
    default:
      open(id);
  }
}
document.addEventListener('click', (e) => {
  let b = e.target.closest('button');
  if (b === pause && (dialog || pause.hidden || !['intro', 'game'].includes(screen))) return;
  if (b?.dataset.act) {
    b.blur();
    act(b.dataset.act);
  }
  if (b?.dataset.buy) buy(b.dataset.buy);
  if (e.target === overlay) back();
});
document.addEventListener('keydown', (e) => {
  let k = e.code;
  // Space is always a combat input, even if a HUD button has focus.
  if (!dialog && (screen === 'game' || screen === 'intro') && k === 'Space') {
    e.preventDefault();
    if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
  }
  if (e.repeat) return;
  if (document.activeElement.tagName === 'BUTTON' && ['Space', 'Enter'].includes(k)) return;
  if (exporting) return;
  if (k === 'Escape') {
    if (dialog) back();
    else if (screen === 'game' || screen === 'intro') open('pause');
    return;
  }
  if (dialog) return;
  if (k === 'KeyM') act('sound');
  if (k === 'KeyF') { document.body.classList.toggle('film'); }
  if (screen === 'intro' && (k === 'Space' || k === 'Enter')) act('skip');
  else if (screen === 'menu' && k === 'Enter') act('start');
  else if (screen === 'game') {
    e.preventDefault();
    keys[k] = true;
    if (k === 'Space') input.tap = true;
    if (k === 'KeyE') input.bash = true;
    if (k.startsWith('Shift')) input.dash = true;
    if (k === 'KeyQ') input.fury = true;
    if (k === 'KeyT' && game) {
      const w = game.cycleWeather(false);
      say(w, 'Atmosphere', 1200);
    }
  }
});
document.addEventListener('keyup', (e) => (keys[e.code] = false));
document.addEventListener('contextmenu', (e) => {
  if (screen === 'game') e.preventDefault();
});
arena.addEventListener('pointerdown', (e) => {
  if (dialog || screen !== 'game' || e.target.closest('#joystick') || e.target.closest('#weatherTag')) return;
  let id = e.target.closest('button')?.id;
  if (e.button === 2) {
    rightHold = true;
    capture(arena, e);
    input.blockId = e.pointerId;
  } else if (id === 'roll') input.dash = true;
  else if (id === 'burst') input.fury = true;
  else if (id === 'bashBtn') input.bash = true;
  else if (id === 'blockBtn') {
    rightHold = true;
    capture(arena, e);
    input.blockId = e.pointerId;
  }
  else if (e.pointerType !== 'mouse' && id !== 'attack') {
    if (e.target.closest('button')) return;
    lookId = e.pointerId; // drag anywhere else to look around
    lookPX = e.clientX;
    lookPY = e.clientY;
    capture(arena, e);
  } else {
    if (e.pointerType === 'mouse') grab();
    pointer = input.tap = true;
    capture(arena, e);
    input.attackId = e.pointerId;
  }
});
arena.addEventListener('pointermove', (e) => {
  if (dialog || screen !== 'game') return;
  if (e.pointerType === 'mouse') {
    if (document.pointerLockElement || freeLook || (e.buttons & 2)) {
      lookX += Math.max(-120, Math.min(120, e.movementX)) * 0.0024;
      lookY += Math.max(-120, Math.min(120, e.movementY)) * 0.0019;
    }
  } else if (e.pointerId === lookId) {
    lookX += (e.clientX - lookPX) * 0.0062;
    lookY += (e.clientY - lookPY) * 0.0042;
    lookPX = e.clientX;
    lookPY = e.clientY;
  }
});
for (let ev of ['pointerup', 'pointercancel', 'lostpointercapture'])
  arena.addEventListener(ev, (e) => {
    if (input.attackId === e.pointerId) pointer = false;
    if (input.blockId === e.pointerId) rightHold = false;
    if (lookId === e.pointerId) lookId = null;
  });
let stick = $('joystick');
function joy(e) {
  let rect = stick.getBoundingClientRect(),
    dx = e.clientX - rect.left - rect.width / 2,
    dy = e.clientY - rect.top - rect.height / 2;
  let scale = Math.max(rect.width * 0.32, Math.hypot(dx, dy));
  joyX = dx / scale;
  joyY = dy / scale;
  stick.firstChild.style.transform = 'translate(' + joyX * 78 + '%,' + joyY * 78 + '%)';
}
stick.onpointerdown = (e) => {
  capture(stick, e);
  joy(e);
};
stick.onpointermove = (e) => {
  if (stick.hasPointerCapture(e.pointerId)) joy(e);
};
stick.onlostpointercapture = () => {
  joyX = joyY = 0;
  stick.firstChild.style.transform = '';
};
// Discard held inputs on focus loss without changing the player's menu state.
window.addEventListener('blur', clear);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clear();
  else last = performance.now();
  if (screen === 'intro' || screen === 'game') pauseMusic(document.hidden || !!dialog);
});
function loop(t) {
  if (!document.hidden && !dialog && game && screen !== 'menu' && screen !== 'over')
    game.tick(Math.max(0, (t - last) / 1000));
  last = t;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
