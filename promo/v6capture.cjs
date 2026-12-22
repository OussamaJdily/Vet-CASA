// One continuous shopper session on a phone, recorded frame by frame with finger-like momentum scrolling.
// Orders are never sent: every non-GET request is blocked and the clip stops on the tap.
// The homepage clock is set to just before the drop so its countdown runs.
const {chromium}=require('playwright'); const fs=require('fs');
const BASE='https://queue-casablanca.vercel.app', FPS=30; let VW=390, VH=780, mouse=null, down=0, marks={};
let p, seg, n, meta, touch=null, kb=false, key='', seed=11;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const Y=()=>p.evaluate(()=>scrollY), MAX=()=>p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
const to=y=>p.evaluate(v=>scrollTo({top:v,behavior:'instant'}),y);

// virtual time: rAF, performance.now and every CSS / Web Animation advance exactly one video frame per screenshot
const VCLOCK=(start)=>{let vt=0,q=[],id=0;const base=performance.now();performance.now=()=>base+vt;
  window.requestAnimationFrame=cb=>{q.push([++id,cb]);return id;};window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i);};
  if(start){const D=Date;window.Date=class extends D{constructor(...a){a.length?super(...a):super(start+vt)}static now(){return start+vt}};}
  const seen=new WeakMap();
  window.__tick=dt=>{vt+=dt;const run=q;q=[];for(const[,cb]of run){try{cb(base+vt)}catch(e){console.error(e)}}
    for(const a of document.getAnimations()){if(a.timeline!==document.timeline)continue;if(!seen.has(a)){seen.set(a,vt-dt-(a.currentTime||0));a.pause();}
      const t=vt-seen.get(a),end=a.effect?a.effect.getComputedTiming().endTime:0;if(t>=end){try{a.finish()}catch(e){}}else a.currentTime=Math.max(0,t);}};
  addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='*{-webkit-tap-highlight-color:transparent!important;caret-color:#161412}';document.head.append(s);});};
async function frame(){
  await p.evaluate(dt=>window.__tick(dt),1000/FPS);
  await p.evaluate(()=>Promise.race([Promise.all([...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.complete&&r.bottom>-200&&r.top<innerHeight+600}).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,800))]));
  await p.screenshot({path:`clips/${seg}/${String(n).padStart(4,'0')}.jpg`,type:'jpeg',quality:90});
  meta.push(mouse?{x:mouse[0]/VW,y:mouse[1]/VH,down:down>0,key}:{touch,kb,key}); n++; key=''; if(down>0)down--;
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
const mark=k=>{marks[k]=n};
function start(name){seg=name;n=0;meta=[];touch=null;marks={};fs.rmSync('clips/'+name,{recursive:true,force:true});fs.mkdirSync('clips/'+name,{recursive:true});}
function end(){fs.writeFileSync(`clips/${seg}/meta.json`,JSON.stringify(meta));fs.writeFileSync(`clips/${seg}/marks.json`,JSON.stringify(marks));console.log(seg,(n/FPS).toFixed(1)+'s');}


const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
async function move(x,y,s=.6){const[a,b]=mouse,F=Math.max(1,Math.round(s*FPS)),arc=(rnd()-.5)*50;
  for(let i=1;i<=F;i++){const u=ease(i/F);mouse=[a+(x-a)*u,b+(y-b)*u+Math.sin(Math.PI*u)*arc];await p.mouse.move(...mouse);await frame();}}
async function idle(s){for(let i=0;i<Math.round(s*FPS);i++)await frame();}
async function click(l,name,after=.5){
  let r=await l.boundingBox(); const d=r.y+r.height/2-VH*.55; if(r.y<80||r.y+r.height>VH-40){await flick(d,.8,.1);r=await l.boundingBox();}
  await move(r.x+r.width*(.45+rnd()*.1),r.y+r.height/2,.55); if(name)mark(name); down=6; await p.mouse.click(...mouse); await idle(after);}
async function dtype(l,text){await click(l,null,.05);await l.focus();for(const ch of text){await p.keyboard.type(ch);key=ch;await frame();if(rnd()>.6)await frame();}await idle(.1);}

const DROP=Date.UTC(2026,9,16,9,0,0)-767000;
const secTop=t=>p.getByText(t,{exact:false}).first().evaluate(e=>e.closest('section').getBoundingClientRect().top+scrollY);
const glide=async(y,dur,pause)=>flick(y-await Y(),dur,pause);
(async()=>{
  const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}}), [,,dev,what]=process.argv, phone=dev==='phone', P=phone?'q_p_':'q_d_';
  VW=phone?390:1440; VH=phone?780:900;
  const ctx=await b.newContext(phone?{viewport:{width:VW,height:VH},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:{width:VW,height:VH},deviceScaleFactor:1.25});
  await ctx.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());
  p=await ctx.newPage();
  await p.goto(BASE+(what==='home'?'/':'/shop/loopback-hoodie'),{waitUntil:'networkidle'});
  for(let y=0,H=await MAX();y<H;y+=700){await to(y);await p.waitForTimeout(90);}
  await ctx.addInitScript(VCLOCK,what==='home'?DROP:0);
  if(what==='home'){
    await p.goto(BASE,{waitUntil:'networkidle'}); start(P+'home');
    if(!phone){mouse=[1250,720];await idle(.8);await move(300,650,1.9);await move(1150,690,1.8);await move(760,600,.9);}
    else await wait(5.6);
    mark('grid'); await glide(await secTop('Everything in Drop')-(phone?70:60),1.2,.4);
    for(let i=0;i<3;i++)await flick(phone?330:230,1.05,.3);
    mark('pick'); const pk=await secTop('Pick of the drop'); await glide(pk-(phone?60:0),1.3,.9); if(phone)await flick(270,1,.9); else{await move(1000,620,.7);await idle(.6);}
    mark('fabric'); await glide(await secTop('Feel it before')-(phone?64:20),1.3,.5); await flick(phone?260:90,1.2,.5); if(!phone){await move(420,560,.7);await move(1050,560,1.1);} else await wait(1.6);
    mark('looks'); await glide(await secTop('Worn, not styled')-(phone?64:10),1.3,.5);
    // the lookbook strip scrolls sideways
    const strip=p.locator('.strip *').filter({has:p.locator('img')}).evaluateAll(es=>{const e=es.find(e=>e.scrollWidth>e.clientWidth+80&&/auto|scroll/.test(getComputedStyle(e).overflowX));if(e){e.setAttribute('data-strip','1');e.style.scrollSnapType='none';e.style.scrollBehavior='auto';}return e?[e.scrollWidth,e.clientWidth]:null;});
    console.log('strip',await strip);
    if(phone)await flick(150,.7,.1);
    const st=p.locator('[data-strip]'); if(await st.count())for(let k=0;k<4;k++){const x0=await st.evaluate(e=>e.scrollLeft),dx=phone?300:420;for(let i=1;i<=27;i++){const u=1-Math.pow(1-i/27,3);await st.evaluate((e,v)=>{e.scrollLeft=v},x0+dx*u);if(phone)touch=i<9?{x:.8-.6*i/9,y:.5,a:1-i/14}:null;await frame();}await wait(.12);}
    mark('cod'); await glide(await secTop('Order now. Pay on')-(phone?64:0),1.3,1.5); end();
  }else{
    await p.goto(BASE+'/shop/loopback-hoodie',{waitUntil:'networkidle'}); start(P+'order'); if(!phone)mouse=[900,500]; await idle(.5);
    const go=async(l,name,after)=>phone?(await bring(l,.55),mark(name),await tap(l,after,{fixed:1})):click(l,name,after), ty=(l,t)=>phone?type(l,t):dtype(l,t);
    await go(p.locator('a[href^="/order/"]').first(),'order',.2); await p.waitForURL('**/order/**'); await p.waitForLoadState('networkidle'); await idle(.9);
    mark('form'); const sz=p.locator('[name=size]'); await go(sz,'size',.05); await sz.selectOption('M'); await idle(.3);
    await ty(p.locator('[name=name]'),'Yasmine'); mark('phone'); await ty(p.locator('[name=phone]'),'06 00 00 00 00'); await ty(p.locator('[name=address]'),'Maarif, Casablanca');
    const s=p.locator('form button').last(); await bring(s,.6); mark('send'); const r=await s.boundingBox();
    if(phone)for(let i=0;i<14;i++){touch={x:(r.x+r.width/2)/VW,y:(r.y+r.height/2)/VH,a:Math.min(1,i/5),...(i>5?{tap:(i-6)/8}:{hover:1})};await frame();} else {await move(r.x+r.width/2,r.y+r.height/2,.6);down=6;await idle(.4);}
    await wait(1.2); end();
  }
  await b.close();
})();
