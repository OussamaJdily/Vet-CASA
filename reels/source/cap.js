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
await p.route('**/api/orders*',r=>r.request().method()=='POST'?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({id:'MA-2214',total:6380,city:'Casablanca',eta:'24 to 48 h'})}):r.continue());
await p.addInitScript(SHIM);await p.goto('https://scoop-casablanca.vercel.app/',{waitUntil:'load'});
const step=(dt=16.667)=>p.evaluate(d=>window.__step(d),dt);
const run=async ms=>{for(let t=0;t<ms;t+=33)await step(33)};
await p.waitForTimeout(1500);if(which=='desk')await run(4100);else{await p.addStyleTag({content:'.hero-total{width:100%!important;display:flex!important;justify-content:space-between!important;align-items:center!important}.hero-total small{white-space:nowrap}.hero-total strong{white-space:nowrap}'});
 await run(3000);await p.evaluate(()=>{Element.prototype.setPointerCapture=()=>{};const e=document.querySelector('.hero-stage');for(const t of['pointerdown','pointerup'])e.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:215,clientY:300,pointerId:1}))});await run(1700)}await p.waitForTimeout(500);
const out=`cap/${which}`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});let n=0;
const shot=async()=>{await p.screenshot({path:`${out}/${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})};
const js=s=>p.evaluate(s);const click=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button')].filter(b=>b.innerText.includes(t)&&b.getBoundingClientRect().width).at(-1);if(!e)throw Error(t);e.click()},t);
const probe=async t=>console.log(which,n,t,await p.evaluate(t=>{const e=[...document.querySelectorAll('button')].filter(b=>b.innerText.includes(t)&&b.getBoundingClientRect().width).at(-1);const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2].map(Math.round).join()},t));
if(which=='main'){for(let i=0;i<300;i++){if(i==8||i==152){await click('Shuffle')}await step();await shot()}
 await js(`document.querySelectorAll('img').forEach(i=>{i.loading='eager'})`);await p.waitForTimeout(1500);
 const f=path([[0,0],[.1,0],[.55,860],[.85,900],[1.25,1650],[1.5,1690],[1.95,2400],[2.2,2430],[2.7,4170],[3,4220]]);
 for(let i=0;i<180;i++){await js(`window.scrollTo({top:${f(i/60)},behavior:'instant'})`);await step(40);await shot()}}
if(which=='desk'){await js(`document.querySelectorAll('img').forEach(i=>{i.loading='eager'})`);await p.waitForTimeout(1500);
 const pos=await js(`[...document.querySelectorAll('h2')].map(h=>h.innerText.replace(/\\n/g,' ')+':'+Math.round(h.getBoundingClientRect().top+scrollY))`);console.log(pos.join(' | '));
 const f=path([[0,0],[.75,0],[1.25,820],[1.4,850],[2.0,2560],[2.2,2600],[2.7,4430],[3,4460]]);
 for(let i=0;i<180;i++){if(i==0)await click('Shuffle');await js(`window.scrollTo({top:${f(i/60)},behavior:'instant'})`);await step(i<45?34:40);await shot()}}
if(which=='buy'){
 const type=async(sel,v)=>p.evaluate(([s,v])=>{const e=document.querySelector(s);const P=e.tagName=='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(P.prototype,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}))},[sel,v]);
 const F=[['.cform input[autocomplete=name]','Yasmine',72],['.cform input[autocomplete=tel]','0600000000',82],['.cform textarea','Maarif, Casablanca',92]];
 for(let i=0;i<190;i++){if(i==12){await probe('Add the look');await click('Add the look')}if(i==54){await probe('Checkout');await click('Checkout')}
  for(const[s,v,a]of F)if(i>=a&&i<=a+9)await type(s,v.slice(0,Math.ceil(v.length*(i-a+1)/9)));
  if(i==116){await probe('Place order');await click('Place order');await p.waitForTimeout(150)}await step(i<54?26:20);await shot()}}
console.log(which,'frames',n);await b.close()})()
