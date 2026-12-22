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
(async()=>{ // the whole homepage, scrolled like a person would, at the shape of the monitor
  const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}}); VW=1280; VH=692; mouse=[640,-20];
  const ctx=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:1.5});
  await ctx.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());
  p=await ctx.newPage(); await p.goto(BASE,{waitUntil:'networkidle'});
  for(let y=0,H=await MAX();y<H;y+=500){await to(y);await p.waitForTimeout(90);}
  await ctx.addInitScript(VCLOCK,DROP); await p.goto(BASE,{waitUntil:'networkidle'}); start('q_monitor'); await idle(4.3);
  const S=async(t,off,d,w,name)=>{mark(name||t);await glide(await secTop(t)-off,d,w);};
  await S('Everything in Drop',20,1.2,.35); await flick(330,1.1,.45);
  await S('Pick of the drop',0,1.2,.8); await S('Feel it before',10,1.2,.9); await S('Worn, not styled',0,1.2,.35);
  await p.locator('.strip *').filter({has:p.locator('img')}).evaluateAll(es=>{const e=es.find(e=>e.scrollWidth>e.clientWidth+80&&/auto|scroll/.test(getComputedStyle(e).overflowX));if(e){e.setAttribute('data-strip','1');e.style.scrollSnapType='none';e.style.scrollBehavior='auto';}});
  const st=p.locator('[data-strip]'); for(let k=0;k<2;k++){const x0=await st.evaluate(e=>e.scrollLeft);for(let i=1;i<=30;i++){await st.evaluate((e,v)=>{e.scrollLeft=v},x0+620*(1-Math.pow(1-i/30,3)));await frame();}await wait(.1);}
  await S('Order now. Pay on',0,1.2,.8); await S('Measured flat',0,1.2,.6); await S('The fine print, printed',0,1.2,.8);
  mark('foot'); await glide(await MAX(),1.7,2.8); end(); await b.close();
})();
