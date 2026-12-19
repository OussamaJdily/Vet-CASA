const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('https://scoop-casablanca.vercel.app/',{waitUntil:'networkidle',timeout:60000});
await p.waitForTimeout(4000);
await p.screenshot({path:'/tmp/claude-0/s/634542335970/scratchpad/insp/hero4s.png'});
const secs=await p.evaluate(()=>[...document.querySelectorAll('section,header,footer,main>div')].map(s=>{const r=s.getBoundingClientRect();return s.tagName+'.'+(s.className||'').toString().slice(0,60)+' y='+Math.round(r.top+scrollY)+' h='+Math.round(r.height)+' | '+s.innerText.slice(0,40).replace(/\n/g,' ')}));console.log(secs.join('\n'));
const btns=await p.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.innerText.trim()+'|'+b.getAttribute('aria-label')));console.log(btns.join('\n'));
await b.close();})();
