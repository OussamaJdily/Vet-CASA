// Records the portfolios on a laptop screen at 60 fps, with a pointer and a trackpad:
// a short drag that speeds up, a release, then a coast that slows down until the next touch.
// node v18capture.cjs carter | yassine     (nothing is ever sent: only GET requests pass)
const {chromium}=require('playwright'),fs=require('fs');
const FPS=60,VW=1440,VH=900,O={carter:'https://navarro-mu.vercel.app/work',yassine:'https://yassine-amrani.vercel.app/'},TAU=.42;
const src=fs.readFileSync(__dirname+'/v14capture.cjs','utf8'),i=src.indexOf('const VCLOCK='),VCLOCK=eval('('+src.slice(i+13,src.indexOf('\nasync function frame'))
  .trim().replace(/;$/,'')+')');
let p,name,n=0,meta=[],marks={},touch=null,seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,Y=()=>p.evaluate(()=>scrollY),to=y=>p.evaluate(v=>scrollTo({top:v,behavior:'instant'}),y);
const tick=k=>p.evaluate(k=>{for(let i=0;i<k;i++)window.__tick(1000/60)},k);
let press=0,rate=1; // the hero's photo ring turns very slowly: its clock runs faster while the page is still
async function frame(){
  await p.evaluate(r=>window.__tick(1000/60*r),rate);
  await p.evaluate(()=>Promise.race([Promise.all([...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.complete&&r.bottom>-200&&r.top<innerHeight+900}).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,900))]));
  await p.screenshot({path:`clips/${name}/${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});meta.push({x:mx/VW,y:my/VH,press});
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
  await c.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());await c.addInitScript(VCLOCK,0);p=await c.newPage();await p.goto(O[u],{waitUntil:'networkidle'});await p.waitForTimeout(1500);await tick(150);await p.waitForTimeout(300);};
const start=k=>{name=k;fs.rmSync('clips/'+k,{recursive:true,force:true});fs.mkdirSync('clips/'+k,{recursive:true});};
// the pointer: it leaves and arrives softly, with a small natural curve
let mx=process.argv[2]==='carter'?1050:980,my=process.argv[2]==='carter'?96:520;const io=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
async function move(x,y,s=.55){const a=mx,b=my,F=Math.round(s*FPS),h=(rnd()-.5)*60;for(let i=1;i<=F;i++){const u=io(i/F);mx=a+(x-a)*u;my=b+(y-b)*u+Math.sin(Math.PI*u)*h;await p.mouse.move(mx,my);await frame();}}
const hold=async s=>{for(let i=0;i<Math.round(s*FPS);i++)await frame();};
// two fingers on a trackpad: quick start, long glide
async function glide(y,c=1.0){const y0=await Y(),td=.14,d=y-y0,v=d/(td/2+TAU*(1-Math.exp(-c/TAU)));for(let i=1,F=Math.round((td+c)*FPS);i<=F;i++){const t=i/FPS;await to(y0+(t<=td?v*t*t/(2*td):v*td/2+v*TAU*(1-Math.exp(-(t-td)/TAU))));await frame();}}
async function click(k,after){press=1;for(let i=0;i<5;i++)await frame();marks[k]=n;await p.mouse.click(mx,my);for(let i=0;i<5;i++)await frame();press=0;await hold(after);}
const mid=async(l,fx=.5,fy=.5)=>{const r=await l.boundingBox();return[r.x+r.width*fx,r.y+r.height*fy];};
const R={
 async carter(){await hold(.55);const L=p.locator('main a[href^="/work/"]');const go=async(s,t)=>{const r=await p.locator(`main a[href="/work/${s}"]`).first().boundingBox();await move(r.x+Math.min(r.width*.5,240),r.y+r.height*.5,t);await hold(.32);};
  await go('red-room',.5);await go('indoor-season',.4);await go('bare-skin',.34);await go('winter-concrete',.34);await go('neutral-ground',.5);await click('open',.75);
  await glide(930,.85);await glide(2130,1.0);await glide(3010,1.1);},
 async yassine(){for(let i=0;i<36;i++){rate=4;await frame();}rate=4;await move(420,360,.9);await move(900,560,.8);rate=1;
  await glide(1000,.5);await glide(2230,1.0);await move(...await mid(p.locator('a[href="/projects/ain-diab-portraits"]').first(),.6,.55),.5);await click('open',.8);
  await glide(760,.8);await glide(1620,.9);await glide(2330,1.1);}};
(async()=>{const k=process.argv[2],b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});await open(b,k);await p.mouse.move(mx,my);await tick(20);start('d_'+k);await R[k]();
 fs.writeFileSync(`clips/${name}/meta.json`,JSON.stringify(meta));fs.writeFileSync(`clips/${name}/marks.json`,JSON.stringify(marks));console.log(name,n,n/FPS,JSON.stringify(marks));await b.close();})();
