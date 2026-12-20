// SLICE TOWN capture: mobile 390x693 @ 2.769 (DESK=1: 1440x900), virtual clock, frame-exact. Never submits forms.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://slice-town-demo.vercel.app';
const VW = process.env.DESK ? 1440 : 390, VH = process.env.DESK ? 900 : 693, DSF = process.env.DESK ? 1 : 1080 / 390;
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const DESK = !!process.env.DESK;
const SHOTS = DESK ? {
  sd_hero:   { url: '/', n: 120, scroll: [[0, 119, 0, 0]] },
  sd_about:  { url: '/', n: 150, scroll: [[0, 149, 1490, 2700]] },
  sd_menu:   { url: '/', n: 150, scroll: [[0, 149, 3001, 3900]] },
  sd_offer:  { url: '/', n: 150, scroll: [[0, 149, 5077, 5700]] },
  sd_book:   { url: '/', n: 150, scroll: [[0, 149, 6880, 7300]] },
  sd_reviews:{ url: '/', n: 120, scroll: [[0, 119, 8383, 8700]] },
  sd_loc:    { url: '/', n: 120, scroll: [[0, 119, 9760, 9950]] },
  sd_foot:   { url: '/', n: 90, scroll: [[0, 89, 11392, 11455]] },
} : {
  s_hero:    { url: '/', n: 150, scroll: [[0, 149, 0, 0]] },
  s_nav:     { url: '/', n: 80, scroll: [[0, 79, 0, 0]], acts: [[14, 'tap', 'header button']] },
  s_about:   { url: '/', n: 150, scroll: [[0, 149, 1100, 2150]] },
  s_menu:    { url: '/', n: 210, scroll: [[0, 209, 2200, 4600]] },
  s_offer:   { url: '/', n: 150, scroll: [[0, 149, 5150, 5900]] },
  s_deals:   { url: '/', n: 120, scroll: [[0, 119, 5960, 5960]], acts: [[30, 'tap', 'button[aria-label="Next deal"], button:has-text("Next deal")'], [75, 'tap', 'button[aria-label="Next deal"], button:has-text("Next deal")']] },
  s_book:    { url: '/', n: 260, scroll: [[0, 45, 6260, 6260], [46, 66, 6260, 6640], [67, 105, 6640, 6640], [106, 126, 6640, 7000], [127, 159, 7000, 7000], [160, 176, 7000, 7300], [177, 221, 7300, 7300], [222, 236, 7300, 7420], [237, 259, 7420, 7420]],
               acts: [[14, 'tap', 'label:has-text("Aïn Diab")'], [34, 'tap', 'xpath=//form//label[normalize-space(.)="4"]'], [76, 'tap', 'label:has-text("Tomorrow")'], [96, 'tap', 'xpath=//form//label[normalize-space(.)="21:00"]'],
                      [134, 'tap', 'label:has-text("Terrace")'], [150, 'tap', 'label:has-text("Birthday")'],
                      [184, 'focus', 'input[placeholder="Your name"]'], [186, 'type', 'Karim', 1], [200, 'focus', 'input[type="tel"]'], [202, 'type', '0612345678', 1], [218, 'blur', 'input[type="tel"]']] },
  s_reviews: { url: '/', n: 150, scroll: [[0, 149, 7870, 9300]] },
  s_loc:     { url: '/', n: 120, scroll: [[0, 119, 9990, 10500]] },
  s_social:  { url: '/', n: 100, scroll: [[0, 99, 10900, 11500]] },
  s_foot:    { url: '/', n: 90, scroll: [[0, 89, 11600, 11600]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/slicetown/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, isMobile: !process.env.DESK, hasTouch: !process.env.DESK });
    await ctx.addInitScript({ path: path.resolve('cap/vclock.js') });
    const p = await ctx.newPage();
    await p.goto(BASE + s.url, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
    const Hh = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Hh; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(100); }
    await p.evaluate(y => scrollTo(0, y), yAt(s.scroll, 0)); await p.waitForTimeout(2200);
    await p.evaluate(() => window.__vcStart());
    const paint = () => p.evaluate(() => new Promise(r => window.__realRAF(() => window.__realRAF(r))));
    const log = []; const typing = [];
    for (let i = 0; i < s.n; i++) {
      await p.evaluate(y => scrollTo(0, y), yAt(s.scroll, i));
      for (const [f, kind, sel, arg, nth] of (s.acts || [])) if (f === i) {
        if (kind === 'type') { [...sel].forEach((c, k) => typing.push([i + k * (arg || 1), c])); continue; }
        const el = nth !== undefined ? p.locator(sel).nth(nth) : p.locator(sel).first(); const bb = await el.boundingBox();
        if (bb) log.push({ frame: i, kind, x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 });
        if (kind === 'tap') await el.dispatchEvent('click');
        else if (kind === 'select' || kind === 'selectn') await el.selectOption(arg);
        else if (kind === 'blur') await el.evaluate(e => e.blur());
        else if (kind === 'fill') await el.fill(arg);
        else await el.focus();
      }
      for (const [f, c] of typing) if (f === i) await p.keyboard.type(c);
      await paint(); await p.evaluate(() => window.__advance(1000 / 30)); await paint();
      await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 });
    }
    fs.writeFileSync(`${dir}/log.json`, JSON.stringify(log));
    console.log('done', id, JSON.stringify(log)); await ctx.close();
  }
  await b.close();
})();
