// Records the live store frame by frame: virtual clock for JS, slowed CSS animations, so motion stays smooth.
const {chromium}=require('playwright'); const fs=require('fs');
const BASE='https://ombrine-one.vercel.app'; const FPS=30;
const DESK={viewport:{width:1440,height:900},deviceScaleFactor:1.5};
const PHONE={viewport:{width:390,height:780},deviceScaleFactor:2.5,isMobile:true,hasTouch:true};
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
async function clip(b,name,dev,url,seconds,step,prep){
  const ctx=await b.newContext(dev); const p=await ctx.newPage(); await p.clock.install();
  if(dev.storage) await ctx.addInitScript(v=>{for(const[k,x]of Object.entries(v))localStorage.setItem(k,x)},dev.storage);
  await p.goto(BASE+url,{waitUntil:'networkidle'});
  for(let i=0;i<90;i++) await p.clock.runFor(33);
  await p.waitForTimeout(1500);
  if(['hero','phone','collection','phonear'].includes(name)){
    // warm pass: trigger lazy images and reveal-on-scroll before recording
    const H=await p.evaluate(()=>document.documentElement.scrollHeight);
    for(let y=0;y<H;y+=300){await p.evaluate(v=>scrollTo({top:v,behavior:'instant'}),y);await p.clock.runFor(200);await p.waitForTimeout(150);}
    await p.waitForTimeout(1500);await p.evaluate(()=>scrollTo(0,0));
    for(let i=0;i<60;i++) await p.clock.runFor(33); await p.waitForTimeout(800);
  }
  if(prep) await prep(p);
  const cdp=await ctx.newCDPSession(p); await cdp.send('Animation.enable');
  await cdp.send('Animation.setPlaybackRate',{playbackRate:0.3});
  fs.mkdirSync('clips/'+name,{recursive:true});
  const n=Math.round(seconds*FPS), meta=[];
  for(let f=0;f<n;f++){
    const t=Date.now();
    const m=await step(p,f/FPS,f); meta.push(m||null);
    await p.clock.runFor(1000/FPS);
    await p.screenshot({path:`clips/${name}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});
    const spent=Date.now()-t; if(f%20==0) await cdp.send('Animation.setPlaybackRate',{playbackRate:Math.max(.08,Math.min(1,(1000/FPS)/spent))});
  }
  fs.writeFileSync(`clips/${name}/meta.json`,JSON.stringify(meta)); fs.writeFileSync(`clips/${name}/storage.json`,await p.evaluate(()=>JSON.stringify(localStorage))); await ctx.close(); console.log(name,n);
}
// scroll keyframes: [time, y]
const path=k=>t=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<=k[i][0]){const[a,ya]=k[i-1],[c,yc]=k[i];return ya+(yc-ya)*ease((t-a)/(c-a));}return k.at(-1)[1];};
const scroll=fn=>async(p,t)=>{await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),fn(t));};
const box=async l=>{await l.scrollIntoViewIfNeeded().catch(()=>{});const r=await l.boundingBox();return[r.x+r.width/2,r.y+r.height/2];};
(async()=>{
 const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});
 const only=process.argv[2]; const run=async(...a)=>{if(!only||only===a[0])await clip(b,...a);};
 // 1 hero: drag to wander, then scroll into the collection
 const sc=path([[2.4,0],[4.6,900],[5.2,900],[6,1020]]);
 await run('hero',DESK,'/',6,async(p,t)=>{
   let x=1050,y=640,down=false;
   if(t<2.3){const k=ease(Math.max(0,Math.min(1,(t-.4)/1.7)));x=1050-560*k;y=640-60*k;down=t>.4&&t<2.1;
     await p.mouse.move(x,y); if(Math.abs(t-.4)<.01)await p.mouse.down(); if(Math.abs(t-2.1)<.01)await p.mouse.up();}
   else await p.evaluate(v=>window.scrollTo({top:v,behavior:'instant'}),sc(t));
   return t<2.6?{x:x/1440,y:y/900,down}:null;});
 // 2 anatomy of a look
 const top=async(p,text)=>p.getByText(text,{exact:false}).first().evaluate(e=>e.closest('section').getBoundingClientRect().top+scrollY);
 let a0;
 await run('anatomy',DESK,'/',5.5,async(p,t)=>{await scroll(path([[0,a0],[.3,a0],[4.6,a0+850]]))(p,t);},async p=>{a0=await top(p,'Anatomy of a look');await scroll(()=>a0-200)(p,0);await p.clock.runFor(500);});
 // 3 phone: the full page
 await run('phone',PHONE,'/',11,async(p,t)=>{const H=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
   await scroll(path([[0,0],[.8,0],[3,1250],[3.4,1250],[6,H*.52],[6.4,H*.52],[10.4,H*.82]]))(p,t);});
 // 4 product: pick a size, add to bag
 let s,ad;
 const act=async(p,t)=>{const k=(a,c)=>ease(Math.max(0,Math.min(1,(t-a)/(c-a))));let x,y;
   if(t<1.4){x=1250+(s[0]-1250)*k(.3,1.2);y=780+(s[1]-780)*k(.3,1.2);} else {x=s[0]+(ad[0]-s[0])*k(1.6,2.4);y=s[1]+(ad[1]-s[1])*k(1.6,2.4);}
   await p.mouse.move(x,y); let down=false;
   if(Math.abs(t-1.3)<.01){await p.mouse.down();await p.mouse.up();down=true;}
   if(Math.abs(t-2.6)<.01){await p.mouse.down();await p.mouse.up();down=true;}
   return{x:x/1440,y:y/900,down:Math.abs(t-1.35)<.1||Math.abs(t-2.65)<.1};};
 await run('bag',DESK,'/products/corduroy-jacket-tobacco',5,act,async p=>{s=await box(p.locator('button',{hasText:/^\s*48\s*$/}).first());ad=await box(p.locator('button',{hasText:/add to bag/i}).first());await p.evaluate(()=>scrollTo(0,0));});
 // 5 collection scroll
 await run('collection',DESK,'/collection',4,scroll(path([[0,0],[.4,0],[3.8,1100]])));
 // 6 language and light/dark switch
 let en,ar,tg;
 await run('switch',DESK,'/looks/camel-hour',7,async(p,t)=>{
   const k=(a,c)=>ease(Math.max(0,Math.min(1,(t-a)/(c-a))));
   const at=(s)=>Math.abs(t-s)<.01; const lerp=(u,v,x)=>[u[0]+(v[0]-u[0])*x,u[1]+(v[1]-u[1])*x];
   const click=async()=>{await p.mouse.down();await p.mouse.up();};
   if(at(2)){ar=await box(p.locator('button',{hasText:'العربية'}).first());}
   if(at(3.6)){tg=await box(p.locator('[role=switch],[aria-label*="Nuit"],[aria-label*="الليل"],[aria-label*="Nuit" i]').first());}
   let xy;
   if(t<2) xy=lerp([820,520],en,k(.2,.9)); else if(t<3.6) xy=lerp(en,ar||en,k(2,2.5)); else xy=lerp(ar,tg,k(3.6,4.4));
   await p.mouse.move(...xy);
   if(at(1.1)) await click(); if(at(2.7)) await click(); if(at(4.6)) await click();
   return{x:xy[0]/1440,y:xy[1]/900,down:[1.1,2.7,4.6].some(c=>t>=c&&t<c+.18)};},
   async p=>{en=await box(p.locator('button',{hasText:/^\s*EN/}).first());});
 // 7 phone: Arabic + Nuit
 await run('phonear',{...PHONE,storage:{'ombrine-theme':'dark','ombrine-lang':'ar'}},'/',6,async(p,t)=>{await scroll(path([[0,0],[.5,0],[2.6,1250],[3,1250],[5.6,2900]]))(p,t);});
 await b.close();
})();
