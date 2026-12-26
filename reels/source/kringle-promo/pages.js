const {chromium}=require('playwright');const SHIM=`(()=>{let T=1000,id=1,raf=new Map(),tm=new Map();const D0=Date.parse('2026-12-24T10:00:00Z');const RD=Date;
performance.now=()=>T;class D extends RD{constructor(...a){a.length?super(...a):super(D0+T)}static now(){return D0+T}}window.Date=D;
window.requestAnimationFrame=f=>{raf.set(id,f);return id++};window.cancelAnimationFrame=i=>raf.delete(i);
window.setTimeout=(f,d=0,...a)=>{tm.set(id,{f,at:T+(+d||0),a});return id++};window.setInterval=(f,d=0,...a)=>{tm.set(id,{f,at:T+Math.max(4,+d),a,every:Math.max(4,+d)});return id++};
window.clearTimeout=window.clearInterval=i=>tm.delete(i);const seen=new WeakSet();
window.__step=dt=>{T+=dt;for(const [i,t] of [...tm].sort((a,b)=>a[1].at-b[1].at))if(t.at<=T&&tm.has(i)){if(t.every)t.at=T+t.every;else tm.delete(i);try{typeof t.f=='function'&&t.f(...t.a)}catch(e){}}
const r=[...raf.values()];raf.clear();for(const f of r)try{f(T)}catch(e){console.error(e)}
for(const a of document.getAnimations())try{if(a.timeline!==document.timeline)continue;if(!seen.has(a)){seen.add(a);a.pause();a.currentTime=a.currentTime||0;continue}
if(a.playState=='finished')continue;const e=a.effect.getComputedTiming().endTime;const n=(+a.currentTime||0)+dt;if(n>=e)a.finish();else a.currentTime=n}catch(e){}}})()`;

(async()=>{const b=await chromium.launch();const R=process.argv.slice(2);
await Promise.all(R.map(async r=>{const [path,name,mode]=r.split('|');const p=await b.newPage({viewport:mode=='m'?{width:430,height:880}:{width:1440,height:900},deviceScaleFactor:1});
await p.addInitScript(SHIM);await p.route('**/*',r=>r.request().method()=='GET'?r.continue():r.fulfill({status:200,body:'{}'}));await p.goto('https://kringle-studio.vercel.app'+path,{waitUntil:'load'});await p.waitForTimeout(1200);
const run=async ms=>{for(let t=0;t<ms;t+=40)await p.evaluate(()=>window.__step(40))};await run(4500);const H=await p.evaluate('document.documentElement.scrollHeight');let y=0,n=0;const vh=mode=='m'?880:900;
for(let k=0;k<4&&y<=H-vh;k++){await p.screenshot({path:`pg/${name}_${k}.jpg`,type:'jpeg',quality:90});for(let j=0;j<6;j++){y+=vh*.92/6;await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await run(120)}await run(900)}
console.log(name,H);await p.close()}));await b.close()})()