const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://ombrine-one.vercel.app/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  // language menu
  const lang = p.getByText('EN', { exact: false }).first();
  try { await lang.click(); await p.waitForTimeout(600); await p.screenshot({ path: 'cap/lang.png' });
    console.log(await p.evaluate(() => [...document.querySelectorAll('button,a,li')].map(e=>e.innerText.trim()).filter(t=>t && t.length<20).join(' | ')));
  } catch (e) { console.log('lang err', e.message) }
  for (const path of ['/collection','/looks','/atelier','/journal','/looks/camel-hour','/products/corduroy-jacket-tobacco','/stores']) {
    await p.goto('https://ombrine-one.vercel.app'+path, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1800);
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    console.log(path, h, (await p.evaluate(() => document.body.innerText)).replace(/\s+/g,' ').slice(0,400));
    await p.screenshot({ path: 'cap/pg'+path.replace(/\//g,'_')+'.png' });
  }
  await b.close();
})();
