import { createRequire } from 'module'; const require=createRequire(import.meta.url); const { chromium } = require(require.resolve('playwright',{paths:[process.env.PWG]}));
const sites = { barber:'https://barbor-next.vercel.app/', kreavik:'https://kreavik.vercel.app/' };
const views = { lap:{w:1440,h:900,dsf:2,mobile:false}, ph:{w:390,h:844,dsf:3,mobile:true} };
const b = await chromium.launch();
for (const [sn,url] of Object.entries(sites)) for (const [vn,v] of Object.entries(views)) {
  const ctx = await b.newContext({viewport:{width:v.w,height:v.h},deviceScaleFactor:v.dsf,isMobile:v.mobile,hasTouch:v.mobile});
  const p = await ctx.newPage();
  await p.goto(url,{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log('goto',e.message));
  await p.waitForTimeout(2500);
  const H = await p.evaluate(()=>document.documentElement.scrollHeight);
  for (let y=0;y<H;y+=v.h/2){ await p.evaluate(y=>window.scrollTo(0,y),y); await p.waitForTimeout(350); }
  await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(1500);
  const H2 = await p.evaluate(()=>document.documentElement.scrollHeight);
  console.log(sn,vn,H,H2);
  await p.screenshot({path:`cap/${sn}-${vn}-top.png`});
  await p.screenshot({path:`cap/${sn}-${vn}-full.png`,fullPage:true,timeout:90000}).catch(e=>console.log('full fail',e.message));
  await ctx.close();
}
await b.close();
