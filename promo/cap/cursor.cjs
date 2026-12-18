const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1440,height:900}});
  await p.goto('https://ombrine-one.vercel.app/', { waitUntil: 'networkidle' }); await p.mouse.move(140,210); await p.waitForTimeout(500);
  console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return (s.position==='fixed') && r.width < 40 && r.height < 40 && r.width>0; }).map(e => e.tagName+'.'+e.className+' '+e.getAttribute('aria-hidden')).join('\n')));
  await b.close();
})();
