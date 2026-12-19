// FEREA café capture: 390x693 @ 2.769 = 1080x1919, virtual clock, frame-exact. Never submits forms.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://ferea-site.vercel.app';
const VW = 390, VH = 693, DSF = 1080 / 390;
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const SHOTS = {
  f_hero:   { url: '/', n: 150, scroll: [[0, 149, 0, 0]] },
  f_about:  { url: '/', n: 150, scroll: [[0, 12, 0, 0], [12, 149, 0, 1700]] },
  f_mhome:  { url: '/', n: 120, scroll: [[0, 119, 1650, 2470]] },
  f_values: { url: '/', n: 150, scroll: [[0, 149, 2480, 4420]] },
  f_place:  { url: '/', n: 150, scroll: [[0, 149, 4420, 5620]] },
  f_offer:  { url: '/', n: 120, scroll: [[0, 119, 5560, 6420]] },
  f_testi:  { url: '/', n: 110, scroll: [[0, 14, 6420, 6640], [14, 109, 6640, 6640]], acts: [[34, 'tap', 'button[aria-label="Next"]'], [72, 'tap', 'button[aria-label="Next"]']] },
  f_faq:    { url: '/', n: 110, scroll: [[0, 14, 9200, 9380], [14, 109, 9380, 9380]], acts: [[26, 'tap', 'button:has-text("CAN I ORDER FEREA DRINKS")'], [66, 'tap', 'button:has-text("DOES FEREA OFFER FRESH FOOD")']] },
  f_nav:    { url: '/', n: 60, scroll: [[0, 59, 0, 0]], acts: [[10, 'tap', 'button[aria-label="Menu"]']] },
  f_menu:   { url: '/menu', n: 150, scroll: [[0, 12, 0, 0], [12, 24, 0, 230], [24, 149, 230, 230]], acts: [[34, 'tap', 'button:has-text("ESPRESSO")'], [74, 'tap', 'button:has-text("PASTRIES")'], [114, 'tap', 'button:has-text("MATCHA")']] },
  f_mlist:  { url: '/menu', n: 150, scroll: [[0, 10, 0, 0], [10, 149, 0, 2600]] },
  f_num:    { url: '/about', n: 120, scroll: [[0, 119, 2900, 3900]] },
  f_team:   { url: '/about', n: 120, scroll: [[0, 119, 3800, 5400]] },
  f_contact:{ url: '/contact', n: 150, scroll: [[0, 149, 0, 0]],
              acts: [[18, 'focus', 'input[placeholder="ENTER YOUR NAME"]'], [20, 'type', 'Yasmine Alaoui', 1], [44, 'focus', 'input[placeholder="ENTER YOUR EMAIL ADDRESS"]'], [46, 'type', 'yasmine@mail.ma', 1],
                     [72, 'focus', 'textarea'], [74, 'type', 'Une table pour 4 samedi ?', 1], [112, 'blur', 'textarea']] },
  f_foot:   { url: '/', n: 120, scroll: [[0, 119, 10300, 10942]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/ferea/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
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
