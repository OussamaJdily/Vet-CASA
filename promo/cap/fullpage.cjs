// Full-page stills (2x) for buttery CSS-driven scrolling in the edit
const { chromium } = require('playwright');
const BASE = 'https://ombrine-one.vercel.app';
const SHOTS = [
  { id: 'fp_home_d', url: '/', vp: [1440, 900], dsf: 2 },
  { id: 'fp_coll_d', url: '/collection', vp: [1440, 900], dsf: 2 },
  { id: 'fp_look_d', url: '/looks/camel-hour', vp: [1440, 900], dsf: 2 },
  { id: 'fp_prod_d', url: '/products/corduroy-jacket-tobacco', vp: [1440, 900], dsf: 2 },
  { id: 'fp_atel_d', url: '/atelier', vp: [1440, 900], dsf: 2 },
  { id: 'fp_home_m', url: '/', vp: [390, 844], dsf: 3 },
  { id: 'fp_looks_m', url: '/looks', vp: [390, 844], dsf: 3 },
  { id: 'fp_prod_m', url: '/products/corduroy-jacket-tobacco', vp: [390, 844], dsf: 3 },
  { id: 'fp_coll_m', url: '/collection', vp: [390, 844], dsf: 3 },
  { id: 'fp_look_m', url: '/looks/camel-hour', vp: [390, 844], dsf: 3 },
];
(async () => {
  const b = await chromium.launch();
  for (const s of SHOTS) {
    if (process.argv[2] && !process.argv.slice(2).includes(s.id)) continue;
    const m = s.vp[0] < 500;
    const p = await b.newPage({ viewport: { width: s.vp[0], height: s.vp[1] }, deviceScaleFactor: s.dsf, isMobile: m, hasTouch: m });
    await p.goto(BASE + s.url, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
    await p.addStyleTag({ content: '*{cursor:none!important}' });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= H; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(140); }
    await p.waitForTimeout(800);
    // viewport-top header strip (fixed nav) captured at scroll 0
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1200);
    const hdr = await p.evaluate(() => { const h = document.querySelector('header'); if (!h) return null; const r = h.getBoundingClientRect(); return { h: Math.ceil(r.height), pos: getComputedStyle(h).position }; });
    await p.screenshot({ path: `cap/fp/${s.id}.jpg`, fullPage: true, type: 'jpeg', quality: 90 });
    await p.screenshot({ path: `cap/fp/${s.id}_vp.jpg`, type: 'jpeg', quality: 90 });
    console.log(s.id, H, JSON.stringify(hdr));
    await p.close();
  }
  await b.close();
})();
