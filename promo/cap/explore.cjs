const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://ombrine-one.vercel.app/', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(2500);
  console.log('TITLE', await p.title());
  console.log('HEIGHT', await p.evaluate(() => document.documentElement.scrollHeight));
  const links = await p.evaluate(() => [...new Set([...document.querySelectorAll('a')].map(a => a.href))]);
  console.log('LINKS', JSON.stringify(links));
  const text = await p.evaluate(() => document.body.innerText);
  console.log(text.slice(0, 5000));
  await p.screenshot({ path: 'cap/home-top.png' });
  await b.close();
})();
