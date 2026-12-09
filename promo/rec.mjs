import { createRequire } from 'module'; import fs from 'fs';
const require=createRequire(import.meta.url);
const { chromium } = require(require.resolve('playwright',{paths:[process.env.PWG]}));
const URL='https://barbor-next.vercel.app/';
const only = process.argv[2];
const dev = {
  lap:{viewport:{width:1440,height:900},deviceScaleFactor:1.5},
  ph:{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true},
};
// eased in-page scroll (real rAF motion)
const SCROLL = `window.__sc=(to,ms)=>new Promise(r=>{const from=scrollY,t0=performance.now();const e=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;const step=n=>{const k=Math.min(1,(n-t0)/ms);scrollTo(0,from+(to-from)*e(k));k<1?requestAnimationFrame(step):r()};requestAnimationFrame(step)})`;
let Y=0;
const clips = {
  L1:{d:'lap',run:async(P)=>{ await P.wait(500); await P.sc(520,2600); await P.wait(300); }},
  L2:{d:'lap',run:async(P)=>{ await P.goto('EXPERT GROOMING',-140); await P.wait(400);
        await P.mouse(1000,320,0); for(const y of [340,420,520,620]){ await P.mouse(1000,y,380); await P.wait(260);} await P.sc(Y+120,900); }},
  L3:{d:'lap',run:async(P)=>{ await P.goto('LOOK SHARP WITHOUT',-110); await P.wait(500); await P.mouse(1100,700,0); await P.mouse(1080,560,700); await P.wait(500); await P.sc(Y+260,1500); await P.wait(300);}},
  L4:{d:'lap',run:async(P)=>{ await P.goto('SIGNATURE LOOKS',-120); await P.wait(500); await P.sc(Y+1500,3200); await P.wait(200);}},
  L5:{d:'lap',run:async(P)=>{ await P.goto('BOOK TODAY',-100); await P.wait(500); await P.mouse(1150,420,0); await P.mouse(1150,430,300); await P.wait(1600);}},
  P1:{d:'ph',run:async(P)=>{ await P.wait(700); await P.sc(700,2200); await P.wait(300); }},
  P2:{d:'ph',run:async(P)=>{ await P.goto('SKILLED BARBERS',-80); await P.wait(400); await P.sc(Y+1700,3600); await P.wait(200); }},
  P3:{d:'ph',run:async(P)=>{ await P.goto('BOOK TODAY',-70); await P.wait(300);
        await P.sc(Y+560,1100); await P.wait(250);
        await P.tapSel('input[name=name]'); await P.type('Youssef',85); await P.wait(200);
        await P.tapSel('input[name=phone]'); await P.type('+212 6 12 34 56 78',60); await P.wait(200);
        await P.sc(Y+260,600);
        await P.tapSel('select[name=service]'); await P.page.selectOption('select[name=service]',{index:1}); await P.wait(350);
        await P.tapSel('select[name=barber]'); await P.page.selectOption('select[name=barber]',{index:2}); await P.wait(350);
        await P.sc(Y+300,700); await P.wait(900); }},
  P4:{d:'ph',run:async(P)=>{ await P.goto('SIGNATURE LOOKS',-70); await P.wait(300); await P.sc(Y+2400,4200); await P.wait(200);}},
};
for(const [name,c] of Object.entries(clips)){
  if(only && !only.split(',').includes(name)) continue;
  const b=await chromium.launch({args:['--force-device-scale-factor='+dev[c.d].deviceScaleFactor,'--hide-scrollbars']});
  const ctx=await b.newContext(dev[c.d]); const page=await ctx.newPage();
  await page.goto(URL,{waitUntil:'networkidle',timeout:60000}); await page.waitForTimeout(1800);
  await page.evaluate(SCROLL);
  const dir=`raw/${name}`; fs.mkdirSync(dir,{recursive:true});
  const cdp=await ctx.newCDPSession(page); const frames=[]; let n=0;
  cdp.on('Page.screencastFrame',async({data,metadata,sessionId})=>{ const i=n++; fs.writeFileSync(`${dir}/${String(i).padStart(5,'0')}.jpg`,Buffer.from(data,'base64')); frames.push(metadata.timestamp); cdp.send('Page.screencastFrameAck',{sessionId}).catch(()=>{}); });
  const ev=[]; const now=()=>Date.now()/1000;
  const P={page,
    wait:ms=>page.waitForTimeout(ms),
    sc:async(to,ms)=>{ await page.evaluate(([t,m])=>window.__sc(t,m),[to,ms]); Y=to; },
    goto:async(text,off)=>{ const y=await page.evaluate(([t,o])=>{const e=[...document.querySelectorAll('h1,h2,h3')].find(e=>e.innerText.toUpperCase().replace(/\s+/g,' ').includes(t)); return e? Math.round(e.getBoundingClientRect().top+scrollY+o):0},[text,off]); await page.evaluate(t=>{scrollTo(0,t)},y); Y=y; await page.waitForTimeout(200); },
    mouse:async(x,y,ms)=>{ ev.push({t:now(),type:'move',x,y,ms}); await page.mouse.move(x,y,{steps:Math.max(1,Math.round(ms/16))}); },
    tapSel:async(sel)=>{ const bb=await page.locator(sel).boundingBox(); const x=bb.x+bb.width/2,y=bb.y+bb.height/2; ev.push({t:now(),type:'tap',x,y}); await page.touchscreen.tap(x,y); await page.waitForTimeout(250); },
    type:async(s,d)=>{ await page.keyboard.type(s,{delay:d}); },
  };
  Y=await page.evaluate(()=>scrollY);
  const maxW=Math.round(dev[c.d].viewport.width*dev[c.d].deviceScaleFactor), maxH=Math.round(dev[c.d].viewport.height*dev[c.d].deviceScaleFactor);
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:94,maxWidth:maxW,maxHeight:maxH,everyNthFrame:1});
  await page.waitForTimeout(250);
  await c.run(P); await page.waitForTimeout(250);
  await cdp.send('Page.stopScreencast'); await page.waitForTimeout(400);
  fs.writeFileSync(`raw/${name}.json`,JSON.stringify({start:frames[0],ev,frames}));
  console.log(name,'frames',frames.length,'dur',(frames.at(-1)-frames[0]).toFixed(2),'fps',(frames.length/(frames.at(-1)-frames[0])).toFixed(1));
  await ctx.close(); await b.close();
}
