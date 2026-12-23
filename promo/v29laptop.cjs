// Records the OBJ site on a laptop screen at 60 fps, with a pointer and a trackpad:
// a short drag that speeds up, a release, then a coast that slows down until the next touch.
// node v29laptop.cjs home     (nothing is ever sent: only GET requests pass)
const {chromium}=require('playwright'),fs=require('fs');
const FPS=60,VW=1440,VH=900,O={home:'https://obj-site-seven.vercel.app/fr'},TAU=.42;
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
let press=0,rate=1; // the hero's photo ring turns very slowly: its clock runs faster while the page is still
async function frame(){
  await p.evaluate(r=>window.__tick(1000/60*r),rate);
  await p.evaluate(()=>Promise.race([Promise.all([...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.complete&&r.bottom>-200&&r.top<innerHeight+900}).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})),new Promise(r=>__st(r,900))]));
  await p.screenshot({path:`clips/${name}/${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});meta.push({x:mx/VW,y:my/VH,press,s:await Y()});
}
const wait=async s=>{touch=null;for(let i=0;i<Math.round(s*FPS);i++)await frame();};
// scroll to y: td seconds of drag, c seconds of coast
async function swipe(y,c=1.1,td=.17+rnd()*.06){
  const y0=await Y(),d=y-y0,v=d/(td/2+TAU*(1-Math.exp(-c/TAU))),x=.66+rnd()*.12,fy=d>0?.7+rnd()*.06:.4,bend=(rnd()-.3)*.05;
  for(let i=1,F=Math.round((td+c)*FPS);i<=F;i++){const t=i/FPS,drag=v*Math.min(t,td)**2/(2*td),s=t<=td?drag:v*td/2+v*TAU*(1-Math.exp(-(t-td)/TAU));
    await to(y0+s);const k=t-td;touch=k<.1?{x:x+bend*Math.min(1,t/td),y:fy-(drag+Math.max(0,k)*v*.5)/VH,a:k<0?Math.min(1,t/.05):1-k/.1}:null;await frame();}
}
async function tap(l,mark,after){const r=await l.boundingBox(),x=r.x+r.width*.56,y=Math.min(VH-120,Math.max(140,r.y+r.height*.52));
  for(let i=0;i<8;i++){touch={x:x/VW,y:y/VH,a:(i+1)/8,press:i/8};await frame();}
  marks[mark]=n;await p.touchscreen.tap(x,y);
  for(let i=0;i<10;i++){touch={x:x/VW,y:y/VH,a:1-i/10,press:1-i/10};await frame();}
  await wait(after);}
const open=async(b,u)=>{const c=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:1.25});
  await c.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());await c.addInitScript(VCLOCK,0);await c.addInitScript(TIMERS);p=await c.newPage();await p.goto(O[u],{waitUntil:'networkidle'});await p.waitForTimeout(1500);await settle();await p.waitForTimeout(300);};
const start=k=>{name=k;fs.rmSync('clips/'+k,{recursive:true,force:true});fs.mkdirSync('clips/'+k,{recursive:true});};
// the pointer: it leaves and arrives softly, with a small natural curve
let mx=980,my=520;const io=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
async function move(x,y,s=.55){const a=mx,b=my,F=Math.round(s*FPS),h=(rnd()-.5)*60;for(let i=1;i<=F;i++){const u=io(i/F);mx=a+(x-a)*u;my=b+(y-b)*u+Math.sin(Math.PI*u)*h;await p.mouse.move(mx,my);await frame();}}
const hold=async s=>{for(let i=0;i<Math.round(s*FPS);i++)await frame();};
// two fingers on a trackpad: quick start, long glide
async function glide(y,c=1.0){const y0=await Y(),td=.14,d=y-y0,v=d/(td/2+TAU*(1-Math.exp(-c/TAU)));for(let i=1,F=Math.round((td+c)*FPS);i<=F;i++){const t=i/FPS;await to(y0+(t<=td?v*t*t/(2*td):v*td/2+v*TAU*(1-Math.exp(-(t-td)/TAU))));await frame();}}
async function click(k,after){press=1;for(let i=0;i<5;i++)await frame();marks[k]=n;await p.mouse.click(mx,my);for(let i=0;i<5;i++)await frame();press=0;await hold(after);}
const mid=async(l,fx=.5,fy=.5)=>{const r=await l.boundingBox();return[r.x+r.width*fx,r.y+r.height*fy];};
const h2=i=>p.locator('h2').nth(i).evaluate(e=>e.getBoundingClientRect().top+scrollY);
// the page splits its headings into letters, so they are matched without spaces
const top=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('h2')].find(e=>(e.textContent+(e.getAttribute('aria-label')||'')).normalize('NFD').replace(/[^A-Za-z]/g,'').toUpperCase().includes(t)&&e.getBoundingClientRect().height);return e.getBoundingClientRect().top+scrollY;},t);
// the page's loading screen plays before the recording
const settle=async()=>{for(let i=0;i<14;i++){await tick(24);await p.waitForTimeout(70);}};
const R=async()=>{await hold(.7);await move(560,470,.7);await glide(700,1.2);await hold(.15);await glide(await top('NEVOUSTROUVE')-330,1.2);await hold(.35);await glide(await top('CENESTQUE')-300,1.0);for(let i=0;i<3;i++)await glide(await Y()+560,.7);await glide(await top('COLMATONS')-120,1.2);await hold(.25);await glide(await top('NOUVEAUPRODUIT')-260,1.2);await hold(.5);};
(async()=>{const k=process.argv[2],b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY},args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});await open(b,k);await p.mouse.move(mx,my);await p.waitForTimeout(700);await tick(60);start('d_obj');await R();
 fs.writeFileSync(`clips/${name}/meta.json`,JSON.stringify(meta));console.log(name,n,n/FPS);await b.close();})();
