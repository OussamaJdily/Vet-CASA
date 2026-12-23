// Records the barbershop site full screen on a phone at 60 fps, scrolled with the physics of a real finger:
// a short drag that speeds up, a release, then a coast that slows down until the next touch.
// node v21phone.cjs home | book     (nothing is ever sent: only GET requests pass)
const {chromium}=require('playwright'),fs=require('fs');
const FPS=60,VW=432,VH=768,O='https://barbor-next.vercel.app',TAU=.42;
const src=fs.readFileSync(__dirname+'/v14capture.cjs','utf8'),i=src.indexOf('const VCLOCK='),VCLOCK=eval('('+src.slice(i+13,src.indexOf('\nasync function frame'))
  .trim().replace(/;$/,'')+')');
let p,name,n=0,meta=[],marks={},touch=null,seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,Y=()=>p.evaluate(()=>scrollY),to=y=>p.evaluate(v=>scrollTo({top:v,behavior:'instant'}),y);
const tick=k=>p.evaluate(k=>{for(let i=0;i<k;i++)window.__tick(1000/60)},k);
let rate=1; // the hero's photo ring turns very slowly: its clock runs faster while the page is still
async function frame(){
  await p.evaluate(r=>window.__tick(1000/60*r),rate);
  await p.evaluate(()=>Promise.race([Promise.all([...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.complete&&r.bottom>-200&&r.top<innerHeight+900}).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,900))]));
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
  await c.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());await c.addInitScript(VCLOCK,0);p=await c.newPage();await p.goto(O+u,{waitUntil:'networkidle'});await p.waitForTimeout(1500);await tick(150);await p.waitForTimeout(300);};
const start=k=>{name=k;fs.rmSync('clips/'+k,{recursive:true,force:true});fs.mkdirSync('clips/'+k,{recursive:true});};
// types like a person: uneven, a few frames a letter
async function type(l,mark,text){await tap(l,mark,.12);await l.focus();for(const c of text){await p.keyboard.insertText(c);await wait((3+Math.floor(rnd()*3))/60);}await wait(.12);}
const R={
 async home(){await wait(1.9);await swipe(690,1.0);await swipe(1230,1.1);await swipe(1960,.7);await swipe(2780,.8);await swipe(3380,.9);await swipe(4000,1.2);},
 async book(){const f=p.locator('form').filter({has:p.locator('select')}).first(),i=f.locator('input:visible'),z=f.locator('select');await wait(.45);
  await type(i.nth(0),'name','Karim');await type(i.nth(1),'phone','0600000000');
  await type(i.nth(2),'email','karim@example.com');await tap(z.nth(0),'service',.05);await z.nth(0).selectOption({index:1});await wait(.3);await tap(z.nth(1),'barber',.05);await z.nth(1).selectOption({index:1});await wait(.35);
  await tap(f.locator('input[type=date]'),'date',.05);await f.locator('input[type=date]').fill('2027-01-09');await wait(.3);const B=f.locator('button').last(),q=await B.boundingBox();if(q.y>640)await swipe(await Y()+q.y-560,.8);await type(f.locator('textarea'),'message','Low fade');await tap(B,'book',.3);}};
(async()=>{const k=process.argv[2],b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});await open(b,'/');
 if(k==='book'){await p.evaluate(()=>document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();},true));const y=await p.evaluate(()=>[...document.querySelectorAll('form')].find(f=>f.querySelector('select')).getBoundingClientRect().top+scrollY);for(let v=Math.max(0,y-900);v<=y+500;v+=140){await to(v);await tick(20);await p.waitForTimeout(80);}await to(y-150);await tick(90);await p.waitForTimeout(200);}
 start('b_'+k);await R[k]();
 fs.writeFileSync(`clips/${name}/meta.json`,JSON.stringify(meta));fs.writeFileSync(`clips/${name}/marks.json`,JSON.stringify(marks));console.log(name,n,n/FPS,JSON.stringify(marks));await b.close();})();
