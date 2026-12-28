const {chromium}=require('playwright'),fs=require('fs');const {C,Y}=require('./clips.js');const src=fs.readFileSync('../kr/cap.js','utf8');eval(src.slice(src.indexOf('const SHIM'),src.indexOf('const eio')).replace('const SHIM','var SHIM'));
(async()=>{const [,,w,part='0',parts='1']=process.argv,c=C[w];const b=await chromium.launch();const p=await b.newPage({viewport:c.desk?{width:1440,height:900}:{width:430,height:878},deviceScaleFactor:c.desk?1:1080/430});await p.addInitScript(SHIM);
await p.route('**/*',r=>r.request().method()=='GET'?r.continue():r.fulfill({status:200,body:'{}'}));await p.goto(c.url,{waitUntil:'load'});await p.waitForTimeout(1000);const S=d=>p.evaluate(d=>window.__step(d),d),W=ms=>p.waitForTimeout(ms);const st=async ms=>{for(let t=0;t<ms;t+=50){await S(50);if(t%200==0)await W(10)}};
for(let k=0;k<40;k++){await st(200);await W(80);if(await p.evaluate('document.documentElement.scrollHeight')>2500)break}await st(3500);
const to=y=>p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);const mx=Math.max(...c.k.map(k=>k[1]));
for(let y=0;y<mx+600;y+=c.settle?200:400){await to(y);for(let k=0;k<4;k++)await S(60);await W(c.settle?45:30)}if(c.settle)for(let k=0;k<12;k++)await S(60);
for(let y=mx;y>(c.y0||0);y-=500){await to(y);await S(60);await W(8)}await to(c.y0||0);await st(1200);await W(150);
fs.mkdirSync('cap/'+w,{recursive:true});const N=Math.round((c.t1-c.t0)*30),a=Math.floor(N*part/parts),z=Math.floor(N*(+part+1)/parts);let n=0;
for(let i=0;i<z;i++){const t=c.t0+i/30,mv=Math.abs(Y(c,t+1/60)-Y(c,t))>1.2;
 if(i<a){await to(Y(c,t));await S(1000/30);if(i%6==0)await W(8);continue}
 const m=mv?4:1;for(let k=0;k<m;k++){await to(Y(c,t+k/240));await S(k==0?1000/30-(m-1)*1000/240:1000/240);await p.screenshot({path:`cap/${w}/${String(i).padStart(4,'0')}_${k}.jpg`,type:'jpeg',quality:92});n++}}
if(w=='kA'&&part==parts-1)console.log(await p.evaluate(()=>JSON.stringify([...document.querySelectorAll('a[href*="lumen"]')].map(e=>{const r=e.getBoundingClientRect();return[r.x,r.y,r.width,r.height].map(Math.round)}))));
if(w=='kF'&&part==parts-1)console.log(await p.evaluate(()=>JSON.stringify([...document.querySelectorAll('a')].filter(a=>/Start a project/.test(a.innerText)).map(e=>{const r=e.getBoundingClientRect();return[r.x,r.y,r.width,r.height].map(Math.round)}))));
console.log(w,part,n,N);await b.close()})()
