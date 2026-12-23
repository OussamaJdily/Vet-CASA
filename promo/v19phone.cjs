// Records the store full screen on a phone at 60 fps, scrolled with the physics of a real finger:
// a short drag that speeds up, a release, then a coast that slows down until the next touch.
// node v19phone.cjs home | lang | order     (nothing is ever sent: only GET requests pass)
const {chromium}=require('playwright'),fs=require('fs');
const FPS=60,VW=432,VH=768,O='https://ombrine-one.vercel.app',TAU=.42;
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
// a real sideways drag on the wall of looks
async function wander(x,dx,s){const c=await p.context().newCDPSession(p),y=.56,t=(type,q)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:q==null?[]:[{x:q*VW,y:y*VH}]});await t('touchStart',x);
  for(let i=1,F=Math.round(s*FPS);i<=F;i++){const u=i/F,q=x+dx*(1-(1-u)**2.2);await t('touchMove',q);touch={x:q,y,a:Math.min(1,i/5,(F-i+1)/6)};await frame();}await t('touchEnd');touch=null;}
const R={
 async home(){await wait(.6);await wander(.8,-.52,.75);await wait(.55);await wander(.3,.36,.6);await wait(.45);await swipe(700,1.0);await swipe(1330,.75);await swipe(1980,.8);await swipe(2850,1.0);await swipe(3500,1.0);await swipe(4080,1.3);},
 async lang(){await wait(.5);const c=t=>p.locator('button:visible').filter({hasText:new RegExp('^\\s*'+t+'\\s*$')}).first();await tap(c('Menu'),'menu',.8);await tap(c('العربية'),'arabic',.65);await tap(c('إغلاق'),'close',.9);await swipe(690,1.0);await swipe(1330,.9);await swipe(1980,1.0);},
 async order(){await wait(.5);const z=p.locator('main button').filter({hasText:/^\s*48\s*$/}).first(),q=await z.boundingBox(),y=await Y()+q.y-430;await swipe(y*.5,.55);await swipe(y,1.0);await tap(p.locator('main button').filter({hasText:/^\s*48\s*$/}).first(),'size',.35);
  await tap(p.locator('main button').filter({hasText:/أضف/}).first(),'bag',1.25);await tap(p.locator('a[href="/checkout"]').first(),'order',.1);}};
(async()=>{const k=process.argv[2],b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});await open(b,k==='order'?'/products/corduroy-jacket-tobacco':'/');
 if(k==='order'){const cl=async t=>{await p.evaluate(t=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===t).click(),t);await tick(120);await p.waitForTimeout(300);};await cl('Menu');await cl('العربية');await cl('إغلاق');await p.waitForTimeout(400);await tick(120);for(let y=0;y<=2100;y+=175){await to(y);await tick(24);await p.waitForTimeout(90);}await p.evaluate(()=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()==='50').click());await tick(150);await p.waitForTimeout(300);await to(0);await tick(60);await p.waitForTimeout(200);}
 start('o_'+k);await R[k]();
 fs.writeFileSync(`clips/${name}/meta.json`,JSON.stringify(meta));fs.writeFileSync(`clips/${name}/marks.json`,JSON.stringify(marks));console.log(name,n,n/FPS,JSON.stringify(marks));await b.close();})();
