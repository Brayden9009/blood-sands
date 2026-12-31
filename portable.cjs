const fs = require('node:fs');
const path = require('node:path');
const read = (file) => fs.readFileSync('public/' + file, 'utf8');
function inline(file) {
  const ext = file.split('.').pop();
  const type = {
    webp: 'image/webp',
    woff2: 'font/woff2',
    mp3: 'audio/mpeg',
    glb: 'model/gltf-binary',
    hdr: 'application/octet-stream',
  }[ext] || 'application/octet-stream';
  return 'data:' + type + ';base64,' + fs.readFileSync('public/' + file).toString('base64');
}
const ASSET_LIST = [
  'sand.webp',
  'sky.webp',
  'env-sunset-512.hdr',
  'coast-Diffuse.webp',
  'coast-arm.webp',
  'coast-nor_gl.webp',
  'colosseum-diff.webp',
  'colosseum-nor_gl.webp',
  'colosseum-arm.webp',
  'arena-sand-diff.webp',
  'arena-sand-nor_gl.webp',
  'arena-sand-arm.webp',
  'roman-metal-diff.webp',
  'roman-metal-nor_gl.webp',
  'roman-metal-arm.webp',
  'roman-linen-diff.webp',
  'roman-linen-nor_gl.webp',
  'roman-linen-arm.webp',
  'roman-leather-diff.webp',
  'roman-leather-nor_gl.webp',
  'roman-leather-arm.webp',
  'hero-gladiator.glb',
  'zombie-rotten.glb',
  'zombie-rotten-lod1.glb',
  'zombie-rotten-lod2.glb',
  'zombie-brute.glb',
  'prop-bust.glb',
  'prop-lantern.glb',
  'prop-boulder.glb',
  'shield.webp',
  'dead.webp',
  'mortal.webp',
  'linen.webp',
  'plate.webp',
  'bronze.webp',
  'battle.mp3',
  'intro.mp3',
  'snarl.mp3',
  'slash.mp3',
];
const assets = {};
for (const file of ASSET_LIST) assets[file] = inline(file);
const style = read('style.css').replace(/url\(([^)]+)\)/g, (_, file) => 'url(' + inline(file) + ')');
const credits = fs
  .readdirSync('public')
  .filter((f) => f.endsWith('license.txt'))
  .map(read)
  .join('\n---\n');
const code = 'window.bloodSandsAssets=' + JSON.stringify(assets) + ';\n' + read('game.js');
const html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + style + '</style>')
  .replace(
    '<script src="game.js" defer></script>',
    () =>
      '<script>' +
      code.replace(/<\/script/gi, '<\\/script') +
      '</script><script type="text/plain" id="licenses">' +
      credits +
      '</script>',
  );
fs.writeFileSync('Blood Sands.html', html);

// Also populate clean static web folder (web/) with zero file:// assumptions
const webDir = 'web';
fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });
for (const f of fs.readdirSync('public')) {
  fs.copyFileSync(path.join('public', f), path.join(webDir, f));
}
console.log('Wrote Blood Sands.html (' + (html.length / 1048576).toFixed(2) + ' MB) and web/ static folder.');
