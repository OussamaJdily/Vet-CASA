// One continuous shopper session on a phone, recorded frame by frame with finger-like momentum scrolling.
// Orders are never sent: every non-GET request is intercepted, and the order call gets a sample reply.
const {chromium}=require('playwright'); const fs=require('fs');
const BASE='https://ombrine-one.vercel.app', FPS=30, VW=390, VH=780;
let p, seg, n, meta, touch=null, kb=false, key='', seed=11;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const Y=()=>p.evaluate(()=>scrollY), MAX=()=>p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
const to=y=>p.evaluate(v=>scrollTo({top:v,behavior:'instant'}),y);

// virtual time: rAF, performance.now and every CSS / Web Animation advance exactly one video frame per screenshot
const VCLOCK=()=>{let vt=0,q=[],id=0;const base=performance.now();performance.now=()=>base+vt;
  window.requestAnimationFrame=cb=>{q.push([++id,cb]);return id;};window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i);};
  const seen=new WeakMap();
  window.__tick=dt=>{vt+=dt;const run=q;q=[];for(const[,cb]of run){try{cb(base+vt)}catch(e){console.error(e)}}
    for(const a of document.getAnimations()){if(a.timeline!==document.timeline)continue;if(!seen.has(a)){seen.set(a,vt-dt-(a.currentTime||0));a.pause();}
      const t=vt-seen.get(a),end=a.effect?a.effect.getComputedTiming().endTime:0;if(t>=end){try{a.finish()}catch(e){}}else a.currentTime=Math.max(0,t);}};
  addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='*{-webkit-tap-highlight-color:transparent!important;caret-color:#161412}';document.head.append(s);});};
async function frame(){
  await p.evaluate(dt=>window.__tick(dt),1000/FPS);
  await p.evaluate(()=>Promise.race([Promise.all([...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.complete&&r.bottom>-200&&r.top<innerHeight+600}).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,800))]));
  await p.screenshot({path:`clips/${seg}/${String(n).padStart(4,'0')}.jpg`,type:'jpeg',quality:90});
  meta.push({touch,kb,key}); n++; key='';
}
const wait=async s=>{touch=null;for(let i=0;i<Math.round(s*FPS);i++)await frame();};

// momentum flick: the finger drags for a moment, then the page coasts to a stop
async function flick(px,dur=.95,pause=.25){
  const y0=await Y(), y1=Math.max(0,Math.min(await MAX(),y0+px)), d=y1-y0, tau=dur*.15, F=Math.round(dur*FPS);
  const g=s=>1-(1+s/tau)*Math.exp(-s/tau), x=.62+rnd()*.14, fy=d>0?.74:.36;
  for(let i=1;i<=F;i++){const s=i/FPS; await to(y0+d*g(s)/g(dur));
    touch=s<.3?{x:x-.03*(s/.3),y:fy-(d>0?1:-1)*.3*Math.min(1,s/.26),a:s<.22?1:1-(s-.22)/.08}:null; await frame();}
  await wait(pause*(.7+rnd()*.6));
}
// browse to the bottom with varied flicks
async function browse({step=560,dur=.95,pause=.3,until=1e9,stops={}}={}){
  let i=0;
  while(true){const y=await Y(), m=Math.min(await MAX(),until); if(y>=m-4)break;
    await flick(Math.min(step*(.8+rnd()*.45),m-y),dur*(.85+rnd()*.3),stops[i]??pause); if(++i>60)break;}
}
const visible=async sel=>{for(const l of await p.locator(sel).all()){const r=await l.boundingBox();if(r&&r.width&&r.y>=0&&r.y+r.height<=VH&&r.x>=0&&r.x<VW)return[l,r];}return null;};
async function tapAt(x,y,after=.5){
  for(let i=0;i<6;i++){touch={x:x/VW,y:y/VH,a:i/5,hover:1};await frame();}
  await p.touchscreen.tap(x,y);
  for(let i=0;i<9;i++){touch={x:x/VW,y:y/VH,a:1-i/9,tap:i/9};await frame();}
  await wait(after);
}
async function bring(l,at=.45){const r=await l.boundingBox();const d=r.y+r.height/2-VH*at;if(Math.abs(d)>90)await flick(d,.8,.15);}
async function tap(sel,after,opts={}){
  const l=typeof sel==='string'?p.locator(sel).first():sel;
  if(!opts.fixed) await bring(l,opts.at);
  const r=await l.boundingBox(); await tapAt(r.x+r.width/2,r.y+r.height/2,after);
}
async function type(l,text){
  await bring(l,.3); const r=await l.boundingBox(); await tapAt(r.x+Math.min(120,r.width/2),r.y+r.height/2,0);
  await l.focus(); kb=true; await wait(.2);
  for(const ch of text){await p.keyboard.type(ch);key=ch;await frame();if(rnd()>.55)await frame();if(ch===' ')await frame();}
  await wait(.15); kb=false; await l.blur();
}
async function menu(sel,after=1){
  const m=await visible('header button'); await tapAt(m[1].x+m[1].width/2,m[1].y+m[1].height/2,.55);
  const t=await visible(sel); await tapAt(t[1].x+t[1].width/2,t[1].y+t[1].height/2,after);
}
function start(name){seg=name;n=0;meta=[];touch=null;fs.rmSync('clips/'+name,{recursive:true,force:true});fs.mkdirSync('clips/'+name,{recursive:true});}
function end(){fs.writeFileSync(`clips/${seg}/meta.json`,JSON.stringify(meta));console.log(seg,(n/FPS).toFixed(1)+'s');}

(async()=>{
  const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});
  const ctx=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:2.5,isMobile:true,hasTouch:true});
  await ctx.route('**/*',r=>{const q=r.request();if(q.method()==='GET')return r.continue();
    if(q.url().endsWith('/api/orders'))return r.fulfill({status:201,contentType:'application/json',body:JSON.stringify({id:'OM-0001',total:31200})});
    return r.abort();});
  p=await ctx.newPage();
  // fill the browser cache so photos are there the moment they scroll into view
  for(const u of ['/looks','/collection','/products/corduroy-jacket-tobacco','/collection','/atelier','/journal','/stores','/']){
    await p.goto(BASE+u,{waitUntil:'networkidle'});const H=await p.evaluate(()=>document.documentElement.scrollHeight);
    for(let y=0;y<H;y+=600){await to(y);await p.waitForTimeout(120);}await p.waitForLoadState('networkidle');}
  await ctx.addInitScript(VCLOCK); await p.goto(BASE+'/',{waitUntil:'networkidle'});

  start('home'); await wait(2.2);
  await browse({step:520,pause:.22,stops:{0:.5,1:.7,4:.5}}); await wait(.4); end();

  start('looks'); await menu('a[href="/looks"]',.9); await browse({step:900,dur:.8,pause:.1,until:2600}); end();

  start('shop'); await menu('a[href="/collection"]',.9);
  await flick(520,.9,.4); await flick(-200,.7,.2);
  const jacket=p.locator('a[href^="/products/"]').first();
  await tap(jacket,1.3); await flick(300,.8,.5);
  await tap(p.locator('button',{hasText:/^\s*38\s*$/}).first(),.45);
  await tap(p.locator('button',{hasText:/add to bag/i}).first(),1.4);
  await tap(p.locator('a,button',{hasText:/pay on delivery/i}).first(),1.1,{fixed:true});
  const inp=p.locator('form input');
  await type(inp.nth(0),'Salma Bennani'); await type(inp.nth(1),'06 00 00 00 00');
  const sel=p.locator('form select').first(); await tap(sel,.2); await sel.selectOption({label:'Maârif'}); await wait(.6);
  await type(inp.nth(3),'12 Rue des Orangers');
  await tap(p.locator('button',{hasText:/place order/i}).first(),2.6); end();

  start('brand'); await menu('a[href="/atelier"]',.8); await browse({step:820,dur:.85,pause:.14,until:3900});
  await menu('a[href="/journal"]',.7); await browse({step:800,dur:.8,pause:.12,until:1900});
  await menu('a[href="/stores"]',.8); await browse({step:700,dur:.85,pause:.3}); end();

  start('arabic'); await menu('a[href="/collection"]',.5);
  const m=await visible('header button'); await tapAt(m[1].x+m[1].width/2,m[1].y+m[1].height/2,.6);
  let t=await visible('[aria-label*="Nuit"]'); await tapAt(t[1].x+t[1].width/2,t[1].y+t[1].height/2,.9);
  const a=await visible('button:has-text("العربية")'); await tapAt(a[1].x+a[1].width/2,a[1].y+a[1].height/2,.9);
  const c=await visible('a[href="/looks"]'); await tapAt(c[1].x+c[1].width/2,c[1].y+c[1].height/2,1.2);
  await browse({step:560,pause:.2,until:2200}); end();
  await b.close();
})();
