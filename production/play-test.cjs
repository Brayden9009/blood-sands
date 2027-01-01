const {chromium}=require('playwright');
// Plays the packed game start to finish with synthetic input: death, retry, 5 waves, victory, endless, pause, quality.
// Usage: node production/play-test.cjs <low|medium|high>   (URL=... tests another build, CHROME=... picks the browser; otherwise run: npx playwright install chromium)
(async()=>{const URL_=process.env.URL||require('node:url').pathToFileURL(require('node:path').resolve('Blood Sands.html')).href,tier=process.argv[2]||'low';
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.setDefaultTimeout(15000);
p.on('console',m=>['error','warning'].includes(m.type())&&!/ReadPixels/.test(m.text())&&errs.push(m.text().slice(0,300)));p.on('pageerror',e=>errs.push('PAGE '+e.stack.slice(0,500)));p.on('requestfailed',r=>errs.push('REQ '+r.url().slice(0,80)));
await p.addInitScript(t=>{if(!localStorage.getItem('bloodsands.v2'))localStorage.setItem('bloodsands.v2',JSON.stringify({quality:t,muted:true}))},tier);
await p.goto(URL_);await p.click('[data-act=start]',{timeout:60000});await p.waitForFunction(()=>window.__bloodSands?.phase==='intro',null,{timeout:60000});
await p.evaluate(()=>{window.G=window.__bloodSands;window.D=G.debug;G._t=G.tick;G.tick=()=>{};D.perf.add=()=>{};const k=D.R;window.DR=k.draw;window.mx={calls:0,tris:0};
 window.K=(c,d)=>document.dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,bubbles:true}));
 window.run=(t,bot)=>{k.draw=()=>{};let i=0;const n=t*60;for(;i<n&&G.phase==='fight';i++){if(bot&&i%6===0)bot(i);G._t(1/60);if(i%600===0){k.draw=DR;D.paint(0);k.draw=()=>{};mx.calls=Math.max(mx.calls,D.R.stats.calls);mx.tris=Math.max(mx.tris,D.R.stats.triangles);}}k.draw=DR;return i/60;};
 let held={};const set=(c,v)=>{if(!!held[c]!==!!v){held[c]=v;K(c,v);}};
 window.bot=i=>{const near=D.enemies.filter(e=>!e.dead).map(e=>Math.hypot(e.x-D.pos.x,e.z-D.pos.z)).sort((a,b)=>a-b)[0]??99;set('KeyW',near>2.2);set('Space',near<3);if(G.state.rage>=100){set('KeyQ',1);set('KeyQ',0);}if(i%90===0){set('KeyE',1);set('KeyE',0);}if(i%200===0){set('ShiftLeft',1);set('ShiftLeft',0);}};});
await p.keyboard.press('Space');console.log('after skip',await p.evaluate(()=>G.phase));
console.log('idle death s',await p.evaluate(()=>run(120)),await p.evaluate(()=>[G.phase,G.state.hp,document.getElementById('modal').innerText.slice(0,60)]));
await p.click('[data-act=retry]');
console.log('retry',await p.evaluate(()=>[G.phase,G.state.hp,G.state.wave]));
for(let a=0;a<3;a++){const r=await p.evaluate(()=>{const t=run(500,bot);return [t,G.phase,G.state.wave,G.state.kills,G.state.hp,G.state.score,mx,document.getElementById('modal').innerText.slice(0,50)]});console.log('no-god run',JSON.stringify(r));if(r[2]>=5&&/Victory/i.test(r[7]))break;if(r[1]==='idle')await p.click('[data-act=retry]');}
if(!await p.evaluate(()=>/Victory/i.test(document.getElementById('modal').innerText))){await p.evaluate(()=>{D.setGodMode(1)});const r=await p.evaluate(()=>{const t=run(900,bot);return [t,G.phase,G.state.wave,G.state.kills,mx,document.getElementById('modal').innerText.slice(0,50)]});console.log('god run',JSON.stringify(r));}

await p.click('[data-act=endless]');console.log('endless',await p.evaluate(()=>{run(12,bot);return [G.phase,G.state.wave,D.enemies.length]}));
await p.evaluate(()=>{G.tick=G._t});await p.waitForTimeout(300);await p.keyboard.press('Escape');await p.waitForTimeout(200);console.log('pause',await p.evaluate(()=>document.getElementById('modal').innerText.replace(/\n/g,'|')));
await p.click('#modal [data-act=quality]');await p.waitForTimeout(200);await p.click('[data-act=resume]');await p.waitForTimeout(300);console.log('resumed',await p.evaluate(()=>[G.phase,G.getQuality(),document.getElementById('overlay').hidden]));
console.log('ERRS',errs.length,errs.slice(0,5));await b.close();if(errs.length)process.exit(1);})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
