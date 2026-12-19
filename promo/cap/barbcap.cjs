// BARBOR barbershop capture: 390x693 @ 2.769 = 1080x1919, virtual clock, frame-exact. Never submits forms.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://barbor-next.vercel.app';
const VW = 390, VH = 693, DSF = 1080 / 390;
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const SHOTS = {
  b_hero:   { url: '/', n: 150, scroll: [[0, 149, 0, 0]] },
  b_nav:    { url: '/', n: 70, scroll: [[0, 69, 0, 0]], acts: [[12, 'tap', 'button[aria-label="Open menu"]']] },
  b_about:  { url: '/', n: 180, scroll: [[0, 179, 600, 2900]] },
  b_serv:   { url: '/', n: 150, scroll: [[0, 149, 2960, 4560]] },
  b_team:   { url: '/', n: 150, scroll: [[0, 149, 4650, 7150]] },
  b_price:  { url: '/', n: 150, scroll: [[0, 149, 7300, 8850]] },
  b_gallery:{ url: '/', n: 150, scroll: [[0, 149, 8920, 10500]] },
  b_book:   { url: '/', n: 200, scroll: [[0, 20, 11000, 11560], [20, 130, 11560, 11560], [130, 150, 11560, 11900], [150, 199, 11900, 11900]],
              acts: [[24, 'focus', 'input[placeholder="Your full name"]'], [26, 'type', 'Karim Benali', 1], [50, 'focus', 'input[type="tel"], input[placeholder^="+212"]'], [52, 'type', '06 12 34 56 78', 1],
                     [80, 'select', 'select >> nth=0', { index: 1 }], [98, 'select', 'select >> nth=1', { index: 1 }], [114, 'fill', 'input[type="date"]', '2026-12-26'],
                     [154, 'focus', 'textarea'], [156, 'type', 'Skin fade samedi 11h', 1], [196, 'blur', 'textarea']] },
  b_faq:    { url: '/', n: 110, scroll: [[0, 10, 12800, 12900], [10, 109, 12900, 12900]], acts: [[30, 'tap', 'button:has-text("HOW LONG DOES A HAIRCUT")'], [70, 'tap', 'button:has-text("HOW MUCH DOES A HAIRCUT")']] },
  b_blog:   { url: '/', n: 120, scroll: [[0, 119, 13800, 15200]] },
  b_cta:    { url: '/', n: 150, scroll: [[0, 149, 15300, 16650]] },
  b_svc:    { url: '/services/skin-fade', n: 150, scroll: [[0, 149, 0, 1800]] },
  b_why:    { url: '/about', n: 150, scroll: [[0, 149, 1884, 3500]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/barbor/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, isMobile: true, hasTouch: true });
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
