const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const vp of [{width:1440,height:900},{width:390,height:844}]) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 });
    await p.goto('https://ombrine-one.vercel.app/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1500);
    const r = await p.evaluate(() => {
      const keys = ['Dressed for Casablanca','Anatomy of a look','One day in Casablanca','Free delivery','Letters from the atelier'];
      const out = {H: document.documentElement.scrollHeight};
      const all = [...document.querySelectorAll('h1,h2,h3,p,span,div')];
      for (const k of keys) { const e = all.find(e => e.childElementCount===0 && e.textContent.trim().startsWith(k)); if (e) out[k] = Math.round(e.getBoundingClientRect().top + scrollY); }
      return out;
    });
    console.log(vp.width, JSON.stringify(r));
    await p.screenshot({ path: `cap/m_${vp.width}.png` });
    await p.close();
  }
  await b.close();
})();
