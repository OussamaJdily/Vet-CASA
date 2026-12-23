// Records the QUEUE store full screen on a phone at 60 fps, scrolled with the physics of a real finger:
// a short drag that speeds up, a release, then a coast that slows down until the next touch.
// node v23phone.cjs drop | order. The clock is set to just before the drop, so the page's own countdown runs out on camera     (nothing is ever sent: only GET requests pass)
const {chromium}=require('playwright'),fs=require('fs');
const FPS=60,VW=432,VH=768,O='https://queue-casablanca.vercel.app',TAU=.42;
const src=fs.readFileSync(__dirname+'/v14capture.cjs','utf8'),i=src.indexOf('const VCLOCK='),VCLOCK=eval('('+src.slice(i+13,src.indexOf('\nasync function frame'))
  .trim().replace(/;$/,'')+')');
let p,name,n=0,meta=[],marks={},touch=null,seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,Y=()=>p.evaluate(()=>scrollY),to=y=>p.evaluate(v=>scrollTo({top:v,behavior:'instant'}),y);
// long timers follow the recording too: the home page changes its look by itself every few seconds
const TIMERS=()=>{const st=window.__st=setTimeout.bind(window),si=setInterval.bind(window),ct=clearTimeout.bind(window),ci=clearInterval.bind(window),L=new Map();let v=0,id=1e7;const add=(f,d,a,r)=>{L.set(++id,{f,d,a,r,t:v+d});return id;};
  window.setTimeout=(f,d=0,...a)=>typeof f==='function'&&d>=300?add(f,d,a,0):st(f,d,...a);window.setInterval=(f,d=0,...a)=>typeof f==='function'&&d>=300?add(f,d,a,1):si(f,d,...a);
  window.clearTimeout=i=>{L.delete(i)||ct(i);};window.clearInterval=i=>{L.delete(i)||ci(i);};
  const k=window.__tick;window.__tick=dt=>{v+=dt;for(const[i,e]of[...L])if(L.has(i)&&v>=e.t){e.r?e.t+=e.d:L.delete(i);e.f(...e.a);}k(dt);};};
const tick=k=>p.evaluate(k=>{for(let i=0;i<k;i++)window.__tick(1000/60)},k);
let rate=1; // the hero's photo ring turns very slowly: its clock runs faster while the page is still
async function frame(){
  await p.evaluate(r=>window.__tick(1000/60*r),rate);
  await p.evaluate(()=>Promise.race([Promise.all([...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.complete&&r.bottom>-200&&r.top<innerHeight+900}).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})),new Promise(r=>__st(r,900))]));
  await p.screenshot({path:`clips/${name}/${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});meta.push(touch);
}
const wait=async s=>{touch=null;for(let i=0;i<Math.round(s*FPS);i++)await frame();};
// scroll to y: td seconds of drag, c seconds of coast
async function swipe(y,c=1.1,td=.17+rnd()*.06){
  const y0=await Y(),d=y-y0,v=d/(td/2+TAU*(1-Math.exp(-c/TAU))),x=.66+rnd()*.12,fy=d>0?.7+rnd()*.06:.4,bend=(rnd()-.3)*.05;
  for(let i=1,F=Math.round((td+c)*FPS);i<=F;i++){const t=i/FPS,drag=v*Math.min(t,td)**2/(2*td),s=t<=td?drag:v*td/2+v*TAU*(1-Math.exp(-(t-td)/TAU));
    await to(y0+s);const k=t-td;touch=k<.1?{x:x+bend*Math.min(1,t/td),y:fy-(drag+Math.max(0,k)*v*.5)/VH,a:k<0?Math.min(1,t/.05):1-k/.1}:null;await frame();}
}
async function tap(l,mark,after){const r=await l.boundingBox(),x=r.x+r.width*.56,y=r.y+r.height*.52;
  for(let i=0;i<8;i++){touch={x:x/VW,y:y/VH,a:(i+1)/8,press:i/8};await frame();}
  marks[mark]=n;await p.touchscreen.tap(x,y);
  for(let i=0;i<10;i++){touch={x:x/VW,y:y/VH,a:1-i/10,press:1-i/10};await frame();}
  await wait(after);}
const open=async(b,u)=>{const c=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:2.5,isMobile:true,hasTouch:true});
  await c.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());await c.addInitScript(VCLOCK,u==='/'?DROP-90000:0);await c.addInitScript(TIMERS);p=await c.newPage();await p.goto(O+u,{waitUntil:'networkidle'});await p.waitForTimeout(1500);await tick(150);await p.waitForTimeout(300);};
const start=k=>{name=k;fs.rmSync('clips/'+k,{recursive:true,force:true});fs.mkdirSync('clips/'+k,{recursive:true});};
const DROP=Date.UTC(2026,9,16,10,0,0);
async function type(l,mark,text){await tap(l,mark,.06);await l.focus();for(const c of text){await p.keyboard.insertText(c);await wait((3+Math.floor(rnd()*3))/60);}await wait(.1);}
const top=t=>p.getByText(t).first().evaluate(e=>e.getBoundingClientRect().top+scrollY);
const R={
 async drop(){await wait(5.4);await swipe(await top('Everything in Drop')-90,1.15);await swipe(await Y()+520,1);await swipe(await top('Pick of the drop')-480,1.1);await swipe(await top('Feel it before')-90,1.1);await swipe(await top('Order now. Pay')-90,1.3);await wait(.3);},
 async order(){await wait(.35);const l=p.locator('a[href^="/order/"]').first(),r=await l.boundingBox();await swipe(await Y()+r.y-430,1.0);await tap(l,'order',.1);await p.waitForURL('**/order/**');await p.waitForLoadState('networkidle');await p.waitForTimeout(500);marks.form=n;await wait(.5);
  const z=p.locator('[name=size]'),q=await z.boundingBox();if(q.y>520)await swipe(await Y()+q.y-330,.8);await tap(z,'size',.05);await z.selectOption('M');await wait(.25);
  await type(p.locator('[name=name]'),'name','Yasmine');await type(p.locator('[name=phone]'),'phone','0600000000');const A=p.locator('[name=address]'),u=await A.boundingBox();if(u.y>520)await swipe(await Y()+u.y-330,.8);await type(A,'address','Maarif, Casablanca');
  const B=p.locator('form button').last(),w=await B.boundingBox();if(w.y>600)await swipe(await Y()+w.y-500,.8);await tap(B,'send',.5);}};
(async()=>{const k=process.argv[2],b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});await open(b,k==='order'?'/shop/loopback-hoodie':'/');
 if(k==='order')await p.evaluate(()=>document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();},true));
 else{for(let y=0;y<6200;y+=380){await to(y);await tick(8);await p.waitForTimeout(60);}await to(0);await tick(60);await p.evaluate(t=>{const D=Date,S=t-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+S)}static now(){return D.now()+S}};},DROP-4300);await tick(66);await p.waitForTimeout(300);}
 start('u_'+k);await R[k]();
 fs.writeFileSync(`clips/${name}/meta.json`,JSON.stringify(meta));fs.writeFileSync(`clips/${name}/marks.json`,JSON.stringify(marks));console.log(name,n,n/FPS,JSON.stringify(marks));await b.close();})();
