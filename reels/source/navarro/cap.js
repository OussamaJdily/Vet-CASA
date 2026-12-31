// deterministic capture: fake clock + stepped CSS animations. Orders are mocked, nothing is sent to the store.
const {chromium}=require('playwright'),fs=require('fs');const which=process.argv[2];
const SHIM=`(()=>{let T=1000,id=1,raf=new Map(),tm=new Map();const D0=Date.parse('2026-12-24T10:00:00Z');const RD=Date;
performance.now=()=>T;class D extends RD{constructor(...a){a.length?super(...a):super(D0+T)}static now(){return D0+T}}window.Date=D;
window.requestAnimationFrame=f=>{raf.set(id,f);return id++};window.cancelAnimationFrame=i=>raf.delete(i);
window.setTimeout=(f,d=0,...a)=>{tm.set(id,{f,at:T+(+d||0),a});return id++};window.setInterval=(f,d=0,...a)=>{tm.set(id,{f,at:T+Math.max(4,+d),a,every:Math.max(4,+d)});return id++};
window.clearTimeout=window.clearInterval=i=>tm.delete(i);const seen=new WeakSet();
window.__step=dt=>{T+=dt;for(const [i,t] of [...tm].sort((a,b)=>a[1].at-b[1].at))if(t.at<=T&&tm.has(i)){if(t.every)t.at=T+t.every;else tm.delete(i);try{typeof t.f=='function'&&t.f(...t.a)}catch(e){}}
const r=[...raf.values()];raf.clear();for(const f of r)try{f(T)}catch(e){console.error(e)}
for(const a of document.getAnimations()){if(!seen.has(a)){seen.add(a);a.pause();a.currentTime=a.currentTime||0;continue}
if(a.playState=='finished')continue;const e=a.effect.getComputedTiming().endTime;const n=(+a.currentTime||0)+dt;if(n>=e)a.finish();else a.currentTime=n}}})()`;
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const path=(keys)=>t=>{for(let i=1;i<keys.length;i++){const[a,ya]=keys[i-1],[b,yb]=keys[i];if(t<=b)return ya+(yb-ya)*eio(Math.max(0,(t-a)/(b-a)))}return keys.at(-1)[1]};
(async()=>{const b=await chromium.launch();const desk=which=='desk';
const p=await b.newPage({viewport:desk?{width:1440,height:900}:{width:430,height:880},deviceScaleFactor:desk?1.5:2.6});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(SHIM);await p.goto('https://navarro-mu.vercel.app/',{waitUntil:'load'});
const step=(dt=16.667)=>p.evaluate(d=>window.__step(d),dt);
const run=async ms=>{for(let t=0;t<ms;t+=33)await step(33)};
await p.waitForTimeout(1500);await run(400);if(which!='main')await run(4000);await p.waitForTimeout(500);
const out=`cap/${which}`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});let n=0;
const shot=async()=>{await p.screenshot({path:`${out}/${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})};
const js=s=>p.evaluate(s);const click=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button')].filter(b=>b.innerText.includes(t)&&b.getBoundingClientRect().width).at(-1);if(!e)throw Error(t);e.click()},t);
const probe=async t=>console.log(which,n,t,await p.evaluate(t=>{const e=[...document.querySelectorAll('button')].filter(b=>b.innerText.includes(t)&&b.getBoundingClientRect().width).at(-1);const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2].map(Math.round).join()},t));

await js(`document.querySelectorAll('img').forEach(i=>{i.loading='eager'})`);await p.waitForTimeout(which=='main'?300:1500);
const tops=await js(`[...document.querySelectorAll('h1,h2,h3')].map(h=>[h.innerText.replace(/\\n/g,' ').slice(0,20),Math.round(h.getBoundingClientRect().top+scrollY),h.offsetHeight]).concat([['H',document.documentElement.scrollHeight,0]])`);console.log(which,JSON.stringify(tops));
const sc=async y=>js(`window.scrollTo({top:${y},behavior:'instant'})`);
if(which=='probe'){for(const y of [0,300,700,2050,2400,2700,3000,3300,3600,3900,4200,6117]){for(let k=0;k<12;k++){await sc(y);await step(40)}await shot()}}
if(which=='main'){ // 100 frames of hero load, then the dive
 for(let i=0;i<100;i++){await step(24);await shot()}
 const f=path([[0,0],[.1,0],[.6,560],[.8,600],[1.2,1960],[1.3,2010],[1.65,2560],[1.8,2600],[2.1,3130],[2.25,3170],[2.6,3780],[2.8,3820],[3,4060]]);
 for(let i=0;i<180;i++){await sc(f(i/60));await step(30);await shot()}}
if(which=='desk'){const f=path([[0,0],[.5,0],[1.0,620],[1.1,660],[1.6,2060],[1.8,2100],[2.3,2820],[2.45,2860],[3,3560]]);for(let i=0;i<180;i++){await sc(f(i/60));await step(30);await shot()}}
if(which=='buy'){await js(`document.querySelectorAll('footer a').forEach(a=>{if(/EXAMPLE/i.test(a.innerText))a.style.visibility='hidden'})`);const H=tops.at(-1)[1]-880;const f=path([[0,H-1500],[.12,H-1480],[.75,H],[5,H]]);for(let i=0;i<110;i++){await sc(f(i/60));await step(32);await shot()}
 console.log('btn',await js(`JSON.stringify([...document.querySelectorAll('a')].filter(a=>/BOOK A SHOOT/.test(a.innerText)).map(a=>a.getBoundingClientRect()))`))}
console.log(which,'frames',n);await b.close()})()
