// Records the Ferea site full screen on a phone at 60 fps, scrolled with the physics of a real finger:
// a short drag that speeds up, a release, then a coast that slows down until the next touch.
// node v25phone.cjs home | order: home begins with the page's own loading screen     (nothing is ever sent: only GET requests pass)
const {chromium}=require('playwright'),fs=require('fs');
const FPS=60,VW=432,VH=768,O='https://ferea-site.vercel.app',TAU=.42;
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
  await c.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());await c.addInitScript(VCLOCK,0);await c.addInitScript(TIMERS);await c.addInitScript(()=>window.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();},true));p=await c.newPage();await p.goto(O+u,{waitUntil:'networkidle'});await p.waitForTimeout(1500);if(u!=='/')await settle();await p.waitForTimeout(300);};
const start=k=>{name=k;fs.rmSync('clips/'+k,{recursive:true,force:true});fs.mkdirSync('clips/'+k,{recursive:true});};
async function type(l,mark,text){await tap(l,mark,.06);await l.focus();for(const c of text){await p.keyboard.insertText(c);await wait((2+Math.floor(rnd()*2))/60);}await wait(.1);}
const h2=i=>p.locator('h2').nth(i).evaluate(e=>e.getBoundingClientRect().top+scrollY);
// a link to another page: the tap is recorded on the old page, then the new one is opened between two frames
async function go(l,mark,then){const u=await l.evaluate(e=>{const a=e.closest('a');a.addEventListener('click',v=>{v.preventDefault();v.stopImmediatePropagation();},true);return a.href;});await tap(l,mark,.03);await p.goto(u,{waitUntil:'networkidle'});await p.waitForTimeout(700);await settle();await p.waitForTimeout(200);marks[then]=n;}
// the page splits its headings into letters, so they are matched without spaces
const top=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('h2')].find(e=>(e.textContent+(e.getAttribute('aria-label')||'')).replace(/\s/g,'').toUpperCase().includes(t.replace(/ /g,''))&&e.getBoundingClientRect().height);return e.getBoundingClientRect().top+scrollY;},t);
// the page's loading screen plays before the recording
const settle=async()=>{for(let i=0;i<14;i++){await tick(24);await p.waitForTimeout(70);}};
const R={
 async home(){for(let i=0;i<Math.round(5.6*FPS);i++){await frame();}
  await swipe(await top('MORE THAN COFFEE')-190,1.15);await wait(.15);await swipe(await top('DRINKS FOR')-110,1.2);await swipe(await Y()+330,.95);await swipe(await top('MADE WITH CARE')+190,1.15);await swipe(await Y()+560,1.05);await swipe(await Y()+560,1.05);await swipe(await top('BREAKFAST COMBO')+90,1.5);await wait(.3);},
 async order(){await wait(.7);await swipe(await Y()+400,1.0);await swipe(await Y()+470,1.0);await swipe(await Y()+385,1.0);const L=p.getByText(/ORDER NOW \+/i);let l;for(let i=0;i<await L.count();i++){const r=await L.nth(i).boundingBox();if(r&&r.y>120&&r.y<620){l=L.nth(i);break;}}
  await go(l,'pick','form');await wait(.45);await type(p.locator('[placeholder="ENTER YOUR NAME" i]'),'name','Yasmine');await type(p.locator('[placeholder="ENTER YOUR EMAIL ADDRESS" i]'),'email','yasmine@example.com');await type(p.locator('textarea'),'message','One latte, extra hot');
  const B=p.locator('button').filter({hasText:/SUBMIT/i}).first(),w=await B.boundingBox();if(w.y>600)await swipe(await Y()+w.y-560,.8);await tap(B,'send',.5);}};
(async()=>{const k=process.argv[2],b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});await open(b,k==='home'?'/':'/menu');
 start('f_'+k);await R[k]();
 fs.writeFileSync(`clips/${name}/meta.json`,JSON.stringify(meta));fs.writeFileSync(`clips/${name}/marks.json`,JSON.stringify(marks));console.log(name,n,n/FPS,JSON.stringify(marks));await b.close();})();
