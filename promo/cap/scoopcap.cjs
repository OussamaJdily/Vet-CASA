// Scoop store capture: 390x693 @ 2.769 = 1080x1919, virtual clock, frame-exact. Never submits forms.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://scoop-casablanca.vercel.app';
const VW = 390, VH = 693, DSF = 1080 / 390;
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const T = s => `button:visible:text-is("${s}")`, H = s => `button:visible:has-text("${s}")`;
const SHOTS = {
  s_load:    { url: '/', early: true, n: 80, scroll: [[0, 79, 0, 0]] },
  s_hero:    { url: '/', n: 150, scroll: [[0, 149, 0, 0]], acts: [[18, 'tap', H('Shuffle')], [48, 'tap', H('Shuffle')], [78, 'tap', T('Men')], [108, 'tap', H('Shuffle')]] },
  s_flav:    { url: '/', n: 120, scroll: [[0, 110, 693, 1900], [110, 119, 1900, 1900]] },
  s_counter: { url: '/', n: 110, scroll: [[0, 24, 2300, 2580], [24, 109, 2580, 2580]], acts: [[34, 'tap', H('Strawberry')], [62, 'tap', H('Pistachio')], [90, 'tap', H('Lemon')]] },
  s_look:    { url: '/', n: 150, scroll: [[0, 149, 3392, 6650]] },
  s_till:    { url: '/', n: 110, scroll: [[0, 109, 7178, 8650]] },
  s_foot:    { url: '/', n: 90, scroll: [[0, 89, 9238, 9800]] },
  s_shop:    { url: '/shop', n: 120, scroll: [[0, 10, 0, 0], [10, 110, 0, 1500], [110, 119, 1500, 1500]] },
  s_prod:    { url: '/shop/corduroy-jacket', n: 150, scroll: [[0, 50, 0, 330], [50, 149, 330, 330]], acts: [[68, 'tap', T('M')], [100, 'tap', H('Add to bag')]] },
  s_lookp:   { url: '/looks', n: 120, scroll: [[0, 119, 0, 2600]] },
  s_menu:    { url: '/', n: 55, scroll: [[0, 54, 0, 0]], acts: [[8, 'tap', 'button[aria-label="Menu"]']] },
  s_search:  { url: '/search', n: 80, scroll: [[0, 79, 0, 0]], acts: [[10, 'focus', 'input:visible'], [14, 'type', 'loafer', 3]] },
  s_news:    { url: '/', n: 75, scroll: [[0, 20, 9200, 9300], [20, 74, 9300, 9300]], acts: [[24, 'focus', 'input[placeholder="Your email"]:visible'], [28, 'type', 'salma@mail.ma', 2]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/scoop/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, isMobile: true, hasTouch: true });
    await ctx.addInitScript({ path: path.resolve('cap/vclock.js') });
    const p = await ctx.newPage();
    if (s.early) {
      // warm the cache, then reload and start the clock as soon as the DOM exists
      await p.goto(BASE + s.url, { waitUntil: 'networkidle' });
      await p.goto(BASE + s.url, { waitUntil: 'domcontentloaded' });
      await p.evaluate(() => window.__vcStart());
    } else {
      await p.goto(BASE + s.url, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
      const Hh = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < Hh; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(100); }
      await p.evaluate(y => scrollTo(0, y), yAt(s.scroll, 0)); await p.waitForTimeout(2200);
      await p.evaluate(() => window.__vcStart());
    }
    const paint = () => p.evaluate(() => new Promise(r => window.__realRAF(() => window.__realRAF(r))));
    const log = []; const typing = [];
    for (let i = 0; i < s.n; i++) {
      await p.evaluate(y => scrollTo(0, y), yAt(s.scroll, i));
      for (const [f, kind, sel, rate] of (s.acts || [])) if (f === i) {
        if (kind === 'type') { [...sel].forEach((c, k) => typing.push([i + k * (rate || 1), c])); continue; }
        const el = p.locator(sel).first(); const bb = await el.boundingBox();
        log.push({ frame: i, kind, x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 });
        if (kind === 'tap') await el.dispatchEvent('click'); else await el.focus();
      }
      for (const [f, c] of typing) if (f === i) await p.keyboard.type(c);
      if (s.early) await p.waitForTimeout(60);
      await paint(); await p.evaluate(() => window.__advance(1000 / 30)); await paint();
      await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 });
    }
    fs.writeFileSync(`${dir}/log.json`, JSON.stringify(log));
    console.log('done', id, JSON.stringify(log)); await ctx.close();
  }
  await b.close();
})();
