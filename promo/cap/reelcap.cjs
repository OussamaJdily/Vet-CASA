// Native Reel capture: 360x640 @3x = 1080x1920, virtual clock, one frame per output frame.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://ombrine-one.vercel.app';
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
// scroll: list of [f0, f1, y0, y1] (smootherstep within each), taps: [frame, selectorText]
const SHOTS = {
  r_hero:  { url: '/', n: 180, scroll: [[0, 179, 0, 0]] },
  r_looks: { url: '/', n: 120, scroll: [[0, 100, 0, 880], [100, 119, 880, 880]] },
  r_anat:  { url: '/', n: 105, scroll: [[0, 104, +process.env.A0 || 2800, +process.env.A1 || 4400]] },
  r_prod:  { url: '/products/corduroy-jacket-tobacco', n: 150, scroll: [[0, 62, 0, 980], [62, 149, 980, 980]], taps: [[78, '50'], [104, 'Add to bag']] },
  r_trust: { url: '/', n: 95, scroll: [[0, 94, +process.env.T0 || 6150, +process.env.T1 || 6420]] },
  r_day08: { url: '/', n: 50, scroll: [[0, 49, 4560, 4640]] },
  r_day13: { url: '/', n: 50, scroll: [[0, 49, 5060, 5140]] },
  r_day20: { url: '/', n: 50, scroll: [[0, 49, 5510, 5590]] },
  r_coll:  { url: '/collection', n: 125, scroll: [[0, 8, 0, 0], [8, 112, 0, 1330], [112, 124, 1330, 1330]] },
  r_look:  { url: '/looks/camel-hour', n: 140, scroll: [[0, 14, 0, 0], [14, 100, 0, 730], [100, 139, 730, 730]] },
  r_atel:  { url: '/atelier', n: 110, scroll: [[0, 96, 0, 760], [96, 109, 760, 760]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/reel/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    await ctx.addInitScript({ path: path.resolve('cap/vclock.js') });
    const p = await ctx.newPage();
    await p.goto(BASE + s.url, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(110); }
    await p.evaluate(y => scrollTo(0, y), yAt(s.scroll, 0)); await p.waitForTimeout(2000);
    await p.evaluate(() => window.__vcStart());
    const paint = () => p.evaluate(() => new Promise(r => window.__realRAF(() => window.__realRAF(r))));
    const tapLog = [];
    for (let i = 0; i < s.n; i++) {
      await p.evaluate(y => scrollTo(0, y), yAt(s.scroll, i));
      for (const [f, txt] of (s.taps || [])) if (f === i) {
        const el = p.locator('button', { hasText: new RegExp('^' + txt) }).first();
        const bb = await el.boundingBox(); tapLog.push({ frame: i, x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 });
        await el.dispatchEvent('click');
      }
      await paint(); await p.evaluate(() => window.__advance(1000 / 30)); await paint();
      await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 });
    }
    if (tapLog.length) fs.writeFileSync(`${dir}/taps.json`, JSON.stringify(tapLog));
    console.log('done', id, JSON.stringify(tapLog)); await ctx.close();
  }
  await b.close();
})();
