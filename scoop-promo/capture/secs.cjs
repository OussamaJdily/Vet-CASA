const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080}});
const p=await ctx.newPage();
await p.clock.install({time:new Date('2026-12-01T10:00:00')});
await p.goto('https://scoop-casablanca.vercel.app/',{waitUntil:'networkidle',timeout:60000});
await p.evaluate(()=>document.fonts.ready);await p.clock.runFor(3000);
const out='/tmp/claude-0/s/634542335970/scratchpad/insp/secs';require('fs').mkdirSync(out,{recursive:true});
await p.mouse.move(960,540);
let y=0;let k=0;
while(y<8000){await p.mouse.wheel(0,120);y+=120;await p.clock.runFor(50);
 if(y%480===0){await p.clock.runFor(400);await p.screenshot({path:out+`/y${String(k++).padStart(3,'0')}.jpg`,quality:60});}}
await b.close();})();
