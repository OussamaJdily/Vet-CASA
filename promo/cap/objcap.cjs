// OBJ capture: mobile 390x693 @ 2.769 (DESK=1: 1440x900), virtual clock, frame-exact. Never submits forms (quiz steps are client-side only).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://obj-site-seven.vercel.app';
const VW = process.env.DESK ? 1440 : 390, VH = process.env.DESK ? 900 : 693, DSF = process.env.DESK ? 1 : 1080 / 390;
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const DESK = !!process.env.DESK;
const SHOTS = DESK ? {
  d_hero:    { url: '/fr', n: 150, scroll: [[0, 149, 0, 0]] },
  d_journey: { url: '/fr', n: 150, scroll: [[0, 149, 2781, 4300]] },
  d_sol:     { url: '/fr', n: 120, scroll: [[0, 119, 4941, 5500]] },
  d_proj:    { url: '/fr', n: 150, scroll: [[0, 149, 5991, 6900]] },
  d_stance:  { url: '/fr', n: 180, scroll: [[0, 179, 8198, 10600]] },
  d_process: { url: '/fr', n: 150, scroll: [[0, 149, 11695, 13300]] },
  d_foot:    { url: '/fr', n: 120, scroll: [[0, 119, 15089, 16300]] },
} : {
  m_hero:    { url: '/fr', n: 150, scroll: [[0, 149, 0, 0]] },
  m_nav:     { url: '/fr', n: 90, scroll: [[0, 89, 0, 0]], acts: [[14, 'tap', 'button[aria-label="Ouvrir le menu"]']] },
  m_split:   { url: '/fr', n: 150, scroll: [[0, 149, 1525, 2300]] },
  m_journey: { url: '/fr', n: 180, scroll: [[0, 179, 2348, 3700]] },
  m_sol:     { url: '/fr', n: 150, scroll: [[0, 149, 3734, 4800]] },
  m_proj:    { url: '/fr', n: 180, scroll: [[0, 179, 4819, 6100]] },
  m_clients: { url: '/fr', n: 120, scroll: [[0, 119, 6140, 6500]] },
  m_stance:  { url: '/fr', n: 180, scroll: [[0, 179, 6638, 8400]] },
  m_process: { url: '/fr', n: 180, scroll: [[0, 179, 8828, 10300]] },
  m_cta:     { url: '/fr', n: 120, scroll: [[0, 119, 11313, 11650]] },
  m_foot:    { url: '/fr', n: 90, scroll: [[0, 89, 12006, 12350]] },
  m_quiz:    { url: '/fr/potential-check', n: 190, scroll: [[0, 30, 0, 0], [31, 56, 0, 560], [57, 189, 560, 560]],
               acts: [[66, 'tap', 'label:has-text("Les deux")'], [84, 'tap', 'button:has-text("Suivant")'], [112, 'tap', 'label:has-text("En partie")'],
                      [130, 'tap', 'button:has-text("Suivant")'], [158, 'tap', 'xpath=(//form//label)[2]']] },
  m_orbit:   { url: '/fr/projects/orbit', n: 240, scroll: [[0, 20, 0, 0], [21, 239, 0, 7000]] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/obj/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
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
