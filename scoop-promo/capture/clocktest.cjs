const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},deviceScaleFactor:1});
const p=await ctx.newPage();
await p.clock.install({time:new Date('2026-12-01T10:00:00')});
await p.goto('https://scoop-casablanca.vercel.app/',{waitUntil:'networkidle',timeout:60000});
await p.evaluate(()=>document.fonts.ready);
await p.clock.runFor(5000);
const out='/tmp/claude-0/s/634542335970/scratchpad/insp/ct';require('fs').mkdirSync(out,{recursive:true});
await p.screenshot({path:out+'/a0.png'});
await p.click('text=Shuffle');
let t0=Date.now();
for(let i=0;i<60;i++){await p.clock.runFor(1000/30);await p.screenshot({path:out+`/s${String(i).padStart(3,'0')}.png`});}
console.log('ms/frame',(Date.now()-t0)/60);
await b.close();})();
