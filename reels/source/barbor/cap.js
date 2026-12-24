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
await p.addInitScript(SHIM);await p.route('**/*',r=>r.request().method()=='GET'?r.continue():r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}));await p.goto('https://barbor-next.vercel.app/',{waitUntil:'load'});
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
if(which=='hero'){for(let i=0;i<100;i++){await step(24);await shot()}}
if(which=='photo'){await clip([[0,330],[1,760]],30)}
if(which=='serv'){const y=await top('CLASSIC HAIRCUT');await settle(y-420,y+100);console.log('serv',y);await clip([[0,y-420],[1,y-60]],30)}
if(which=='team'){const y=await top('YOUSSEF');await settle(y-560,y+900);console.log('team',y);await clip([[0,y-330],[1,y+390]],30)}
if(which=='price'){const y=await top('LOOK SHARP WITHOUT');await settle(y-100,y+600);console.log('price',y);await js(`document.querySelectorAll('*').forEach(e=>{if(/^\\d+\\s*DH$/.test((e.innerText||'').trim()))e.style.whiteSpace='nowrap'})`);await clip([[0,y+20],[1,y+330]],30)}
if(which=='gal'){const y=await top('SIGNATURE LOOKS');await settle(y-100,y+300);console.log('gal',y);await clip([[0,y+200],[1,y+1250]],30)}
if(which=='desk'){const a=await top('EXPERT GROOMING'),t=await top('SKILLED BARBERS');console.log('desk',a,t,H);await clip([[0,0],[.45,0],[1.1,760],[1.5,800],[2.3,a-120],[2.8,a-60],[3.6,t+130],[5,t+240]],150)}
if(which=='book'){const y=await top('FULL NAME');await walk(y-500);console.log('book',y,H);
 console.log(await js(`JSON.stringify([...document.querySelectorAll('form input,form select,form textarea,form button')].map(e=>[e.name||e.id,e.type,Math.round(e.getBoundingClientRect().top+scrollY)]))`));
 const F=[...'Karim B.'];const setv=(i,v)=>p.evaluate(([i,v])=>{const e=document.querySelectorAll('form input,form select,form textarea')[i];const P=e.tagName=='SELECT'?HTMLSelectElement:e.tagName=='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(P.prototype,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},[i,v]);
 const inf=await js(`[...document.querySelectorAll('form input,form select,form textarea')].map(e=>[e.type,e.name,[...(e.options||[])].map(o=>o.value)])`);console.log(JSON.stringify(inf));
 const f=path([[0,y-60],[.7,y-60],[1.6,y+215],[9,y+215]]);
 for(let i=0;i<110;i++){if(i<16&&i%2==0)await setv(0,F.slice(0,i/2+1).join(''));if(i==17)await setv(1,'+212 6 12 34 56 78');if(i==20)await setv(2,'karim@example.com');
  if(i==25)await setv(3,inf[3][2][1]);if(i==31)await setv(4,inf[4][2][1]);if(i==37)await setv(5,'2026-12-26');if(i==43)await setv(6,'Skin fade + beard, please');
  await sc(f(i/30));await step(33);await shot()}
 console.log('btn',await js(`JSON.stringify([...document.querySelectorAll('form button')].map(a=>a.getBoundingClientRect()))`))}
console.log(which,'frames',n);await b.close()})()
