const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport:{width:360,height:640}, deviceScaleFactor:3, isMobile:true, hasTouch:true });
  const p = await ctx.newPage();
  await p.goto('https://ombrine-one.vercel.app/', { waitUntil:'networkidle' }); await p.waitForTimeout(1200);
  console.log('home', await p.evaluate(() => {
    const out={H:document.documentElement.scrollHeight}; const all=[...document.querySelectorAll('h1,h2,h3,p,span,div,a,button')];
    for (const k of ['Dressed for Casablanca','Camel Hour','Oxblood','Navy Hours','See the collection','Anatomy of a look','One day in Casablanca','Free delivery','Letters from the atelier']) { const e=all.find(e=>e.childElementCount===0&&e.textContent.trim().startsWith(k)); if(e) out[k]=Math.round(e.getBoundingClientRect().top+scrollY); }
    return out; }));
  await p.goto('https://ombrine-one.vercel.app/products/corduroy-jacket-tobacco', { waitUntil:'networkidle' }); await p.waitForTimeout(1200);
  console.log('prod', await p.evaluate(() => [...document.querySelectorAll('button,a')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect(); return `${e.textContent.trim().slice(0,24)}@${Math.round(r.left)},${Math.round(r.top+scrollY)} ${Math.round(r.width)}x${Math.round(r.height)}`}).join(' | ')));
  // try size + add to bag
  await p.evaluate(()=>scrollTo(0,300)); await p.waitForTimeout(500);
  const size = p.locator('button', { hasText: /^50$/ }).first(); await size.tap(); await p.waitForTimeout(500);
  await p.locator('button', { hasText: /Add to bag/ }).first().tap(); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'cap/prod_after.png' });
  console.log('after', (await p.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,500));
  await b.close();
})();
