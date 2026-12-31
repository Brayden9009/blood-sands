import { asset } from './asset';
let ctx,
  muted = false,
  master,
  active;
const data = {},
  songs = {};
export function soundOff(b) {
  muted = b;
  for (let s of Object.values(songs)) s.muted = b;
  if (master) master.gain.value = b ? 0 : 0.73;
}
export function unlock() {
  if (!ctx && window.AudioContext) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.73;
    master.connect(ctx.destination);
    for (let file of ['snarl', 'slash'])
      fetch(asset(file + '.mp3'))
        .then((r) => r.arrayBuffer())
        .then((b) => ctx.decodeAudioData(b))
        .then((track) => (data[file] = track))
        .catch(() => {});
  }
  if (ctx?.state === 'suspended') ctx.resume();
}
export function song(id) {
  if (active) active.pause();
  active = null;
  if (!id) return;
  const s = (songs[id] ??= new Audio(asset(id + '.mp3')));
  s.muted = muted;
  s.loop = id === 'battle';
  s.volume = s.loop ? 0.38 : 0.87;
  s.currentTime = 0;
  active = s;
  s.play().catch(() => {});
}
export function pauseMusic(pause) {
  if (pause) active?.pause();
  else active?.play().catch(() => {});
}
export function note(name = 'ui', vol = 1, rate = 1) {
  if (!ctx || muted) return;
  const t = ctx.currentTime,
    g = ctx.createGain();
  g.connect(master);
  if (data[name]) {
    let n = ctx.createBufferSource();
    n.buffer = data[name];
    n.playbackRate.value = rate;
    g.gain.value = vol;
    n.connect(g);
    n.start();
    return;
  }
  let [f, end, d, type] =
    {
      ui: [850, 355, 0.09, 'sine'],
      dash: [270, 38, 0.24, 'triangle'],
      hurt: [108, 36, 0.24, 'sawtooth'],
      boom: [120, 30, 0.68, 'triangle'],
      gold: [1280, 1840, 0.24, 'sine'],
      clang: [1640, 620, 0.16, 'triangle'],
      bash: [165, 42, 0.26, 'sawtooth'],
      shatter: [520, 95, 0.28, 'square'],
      slam: [92, 24, 0.55, 'sawtooth'],
      parry: [2320, 1280, 0.34, 'triangle'],
      crit: [620, 140, 0.26, 'sawtooth'],
      pickup: [980, 1520, 0.26, 'sine'],
    }[name] || [];
  if (!f) return;
  if (name === 'parry') {
    const hi = ctx.createOscillator(),
      hg = ctx.createGain();
    hi.type = 'sine';
    hi.frequency.setValueAtTime(3480 * rate, t);
    hi.frequency.exponentialRampToValueAtTime(1920 * rate, t + 0.32);
    hg.gain.setValueAtTime(0.18 * vol, t);
    hg.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    hi.connect(hg);
    hg.connect(master);
    hi.start();
    hi.stop(t + 0.36);
  }
  let n = ctx.createOscillator();
  n.type = type;
  n.frequency.setValueAtTime(f * rate, t);
  n.frequency.exponentialRampToValueAtTime(end * rate, t + d * 0.73);
  g.gain.setValueAtTime(0.25 * vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  n.connect(g);
  n.start();
  n.stop(t + d);
}

// Keep the herald and crowd aligned to the shot clock after a long GPU frame.
// When audio is blocked or has not buffered yet the simulation remains independent.
export function syncIntro(age) {
  if (!active || active !== songs.intro || active.readyState < 2 || active.paused || active.seeking) return;
  if (Math.abs(active.currentTime - age) > 0.23) active.currentTime = age;
}
