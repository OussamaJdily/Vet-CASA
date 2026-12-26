// deterministic capture: fake clock + stepped CSS animations. Orders are mocked, nothing is sent to the store.
const {chromium}=require('playwright'),fs=require('fs');const which=process.argv[2];
const SHIM=`(()=>{let T=1000,id=1,raf=new Map(),tm=new Map();const D0=Date.parse('2026-12-24T10:00:00Z');const RD=Date;
performance.now=()=>T;class D extends RD{constructor(...a){a.length?super(...a):super(D0+T)}static now(){return D0+T}}window.Date=D;
window.requestAnimationFrame=f=>{raf.set(id,f);return id++};window.cancelAnimationFrame=i=>raf.delete(i);
window.setTimeout=(f,d=0,...a)=>{tm.set(id,{f,at:T+(+d||0),a});return id++};window.setInterval=(f,d=0,...a)=>{tm.set(id,{f,at:T+Math.max(4,+d),a,every:Math.max(4,+d)});return id++};
window.clearTimeout=window.clearInterval=i=>tm.delete(i);const seen=new WeakSet();
window.__step=dt=>{T+=dt;for(const [i,t] of [...tm].sort((a,b)=>a[1].at-b[1].at))if(t.at<=T&&tm.has(i)){if(t.every)t.at=T+t.every;else tm.delete(i);try{typeof t.f=='function'&&t.f(...t.a)}catch(e){}}
const r=[...raf.values()];raf.clear();for(const f of r)try{f(T)}catch(e){console.error(e)}
for(const a of document.getAnimations())try{if(a.timeline!==document.timeline)continue;if(!seen.has(a)){seen.add(a);a.pause();a.currentTime=a.currentTime||0;continue}
if(a.playState=='finished')continue;const e=a.effect.getComputedTiming().endTime;const n=(+a.currentTime||0)+dt;if(n>=e)a.finish();else a.currentTime=n}catch(e){}}})()`;
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const path=(keys)=>t=>{for(let i=1;i<keys.length;i++){const[a,ya]=keys[i-1],[b,yb]=keys[i];if(t<=b)return ya+(yb-ya)*eio(Math.max(0,(t-a)/(b-a)))}return keys.at(-1)[1]};
(async()=>{const b=await chromium.launch();const desk=which=='desk';
const p=await b.newPage({viewport:desk?{width:1440,height:900}:{width:430,height:880},deviceScaleFactor:desk?1.5:2.6});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(SHIM);await p.route('**/*',r=>r.request().method()=='GET'?r.continue():r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}));await p.goto('https://kringle-studio.vercel.app/',{waitUntil:'load'});
const step=(dt=16.667)=>p.evaluate(d=>window.__step(d),dt);
const run=async ms=>{for(let t=0;t<ms;t+=33)await step(33)};
await p.waitForTimeout(1500);await run(400);if(which!='hero')await run(4000);await p.waitForTimeout(500);
const out=`cap/${which}`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});let n=0;
const shot=async()=>{await p.screenshot({path:`${out}/${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})};
const js=s=>p.evaluate(s);const click=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button')].filter(b=>b.innerText.includes(t)&&b.getBoundingClientRect().width).at(-1);if(!e)throw Error(t);e.click()},t);
const probe=async t=>console.log(which,n,t,await p.evaluate(t=>{const e=[...document.querySelectorAll('button')].filter(b=>b.innerText.includes(t)&&b.getBoundingClientRect().width).at(-1);const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2].map(Math.round).join()},t));


const sc=y=>js(`window.scrollTo({top:${y},behavior:'instant'})`);
const H=await js('document.documentElement.scrollHeight');
const top=async t=>js(`(()=>{const h=[...document.querySelectorAll('h1,h2,h3,form')].find(e=>e.innerText.replace(/\\s/g,'').toUpperCase().includes(${JSON.stringify(t.replace(/\s/g,''))}));return h?Math.round(h.getBoundingClientRect().top+scrollY):-1})()`);
const walk=async to=>{for(let y=await js('scrollY');y<to;y+=600){await sc(y);await step(60);await p.waitForTimeout(60)}};
const settle=async(a,b)=>{await walk(a);for(let y=a;y<b+500;y+=200){await sc(y);for(let k=0;k<5;k++)await step(60);await p.waitForTimeout(80)}for(let y=b+500;y>=a;y-=300){await sc(y);for(let k=0;k<5;k++)await step(60);await p.waitForTimeout(40)}for(let k=0;k<25;k++)await step(60)};
const clip=async(k,n,dt=33)=>{const f=path(k);for(let i=0;i<n;i++){await sc(f(i/30));await step(dt);await shot()}};

const Y={neon:[1470,1600],maison:[2190,2400],femme:[2960,3190],lumen:[3620,3860]};
if(which=='hero'){for(let i=0;i<110;i++){await step(33);await shot()}}
if(Y[which]){const[a,b]=Y[which];await settle(a-300,b);await clip([[0,a],[1,b]],30)}
if(which=='foot'){await settle(H-2200,H-880);await clip([[0,H-1500],[.9,H-880],[9,H-880]],90);console.log('btn',await js(`JSON.stringify([...document.querySelectorAll('a')].filter(a=>/Start a project/.test(a.innerText)).map(a=>a.getBoundingClientRect()))`))}
if(which=='desk'){for(let i=0;i<50;i++){await step(33);await shot()}await clip([[0,0],[.7,1560],[1.1,1640],[1.8,2480],[2.1,2540],[2.8,3300],[9,3300]],90)}
console.log(which,'frames',n);await b.close()})()
