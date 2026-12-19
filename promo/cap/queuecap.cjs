// QUEUE store capture: 390x693 @ 2.769 = 1080x1919, virtual clock, frame-exact. Never submits forms.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://queue-casablanca.vercel.app';
const VW = 390, VH = 693, DSF = 1080 / 390;
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const SHOTS = {
  q_hero:   { url: '/', n: 150, scroll: [[0, 149, 0, 0]] },
  q_grid:   { url: '/', n: 150, scroll: [[0, 15, 0, 0], [15, 149, 0, 2150]] },
  q_pick:   { url: '/', n: 150, scroll: [[0, 149, 2250, 3880]] },
  q_steps:  { url: '/', n: 150, scroll: [[0, 149, 3900, 5330]] },
  q_tags:   { url: '/', n: 120, scroll: [[0, 119, 5350, 6820]] },
  q_menu:   { url: '/', n: 55, scroll: [[0, 54, 0, 0]], acts: [[8, 'tap', 'button[aria-label="Open menu"]']] },
  q_shop:   { url: '/shop', n: 110, scroll: [[0, 109, 0, 0]], acts: [[22, 'tap', 'a[href="#sweats"]']] },
  q_prod:   { url: '/shop/loopback-hoodie', n: 120, scroll: [[0, 15, 0, 0], [15, 119, 0, 760]] },
  q_order:  { url: '/order/loopback-hoodie', n: 190, scroll: [[0, 18, 0, 720], [18, 118, 720, 720], [118, 150, 720, 1180], [150, 189, 1180, 1180]],
              acts: [[26, 'select', 'select[name="size"]', 'M'], [38, 'selectn', 'select:not([name])', '2', 0], [48, 'focus', 'input[name="name"]'], [50, 'type', 'Yasmine Alaoui', 1],
                     [68, 'focus', 'input[name="phone"]'], [70, 'type', '06 12 34 56 78', 1], [90, 'focus', 'textarea[name="address"]'], [92, 'type', 'Bd Anfa, Casablanca', 1], [116, 'blur', 'textarea[name="address"]']] },
  q_size:   { url: '/size-guide', n: 120, scroll: [[0, 10, 0, 0], [10, 119, 0, 1500]] },
  q_lb:     { url: '/lookbook', n: 120, scroll: [[0, 10, 0, 0], [10, 119, 0, 2400]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/queue/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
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
