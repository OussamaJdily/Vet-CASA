// BARBOR desktop capture: 1440x900, virtual clock, frame-exact. Never submits forms.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://barbor-next.vercel.app';
const VW = 1440, VH = 900, DSF = 1;
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const SHOTS = {
  d_hero:   { url: '/', n: 120, scroll: [[0, 119, 0, 0]] },
  d_intro:  { url: '/', n: 180, scroll: [[0, 179, 0, 2700]] },
  d_serv:   { url: '/', n: 150, scroll: [[0, 149, 2700, 3700]] },
  d_team:   { url: '/', n: 150, scroll: [[0, 149, 3817, 4480]] },
  d_price:  { url: '/', n: 150, scroll: [[0, 149, 5100, 5280]] },
  d_gallery:{ url: '/', n: 180, scroll: [[0, 179, 6080, 7700]] },
  d_book:   { url: '/', n: 120, scroll: [[0, 119, 8180, 8230]] },
  d_faq:    { url: '/', n: 100, scroll: [[0, 99, 9113, 9200]], acts: [[25, 'tap', 'button:has-text("HOW LONG DOES A HAIRCUT")']] },
  d_cta:    { url: '/', n: 120, scroll: [[0, 119, 10900, 11100]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/barbor/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, isMobile: false, hasTouch: false });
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
