// Packs the whole game (code, styles, fonts, audio, 3D assets, licences) into one double-clickable HTML file.
const fs = require('node:fs');
const path = require('node:path');
const read = (f) => fs.readFileSync('public/' + f, 'utf8');
const TYPE = { webp: 'image/webp', woff2: 'font/woff2', mp3: 'audio/mpeg' };
const inline = (f) => 'data:' + (TYPE[f.split('.').pop()] || 'application/octet-stream') + ';base64,' + fs.readFileSync('public/' + f).toString('base64');
const assets = {};
for (const f of ['battle.mp3', 'intro.mp3', 'snarl.mp3', 'slash.mp3', ...fs.readdirSync('public/assets').sort().map((f) => 'assets/' + f)]) assets[f] = inline(f);
const style = read('style.css').replace(/url\(([^)]+)\)/g, (_, f) => 'url(' + inline(f) + ')');
const credits = fs.readdirSync('public').filter((f) => f.endsWith('license.txt')).map(read).join('\n---\n');
const code = 'window.bloodSandsAssets=' + JSON.stringify(assets) + ';\n' + read('game.js');
const html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + style + '</style>')
  .replace('<script src="game.js" defer></script>', () => '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script><script type="text/plain" id="licenses">' + credits + '</script>');
fs.writeFileSync('Blood Sands.html', html);
// the same build as a static site, for hosting
fs.rmSync('web', { recursive: true, force: true });
fs.cpSync('public', 'web', { recursive: true });
console.log('Wrote Blood Sands.html (' + (html.length / 1048576).toFixed(2) + ' MB) and web/');
