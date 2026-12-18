// Frame-exact UI interaction capture (360x640 @3x = 1080x1920) on a virtual clock.
// Never submits forms: only focuses fields and types.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://ombrine-one.vercel.app';
const ss = t => t * t * t * (t * (6 * t - 15) + 10);
const vis = ':visible';
const SHOTS = {
  c_dark:   { url: '/', theme: 'light', lang: 'en', n: 80, scroll: [[0, 79, 0, 0]],
              acts: [[6, 'tap', 'button:visible:has-text("Menu")'], [24, 'tap', 'button[aria-label*="Nuit"]:visible'], [46, 'tap', 'button:visible:has-text("Close")']] },
  c_lang:   { url: '/', theme: 'dark', lang: 'en', n: 80, scroll: [[0, 50, 0, 0], [50, 79, 0, 520]],
              acts: [[4, 'tap', 'button:visible:has-text("Menu")'], [20, 'tap', 'button:visible:has-text("العربية")'], [42, 'tap', 'button:visible:has-text("إغلاق")']] },
  c_search: { url: '/', theme: 'dark', lang: 'en', n: 75, scroll: [[0, 74, 0, 0]],
              acts: [[3, 'tap', 'button:visible:has-text("Menu")'], [14, 'tap', 'button:visible:has-text("Search")'], [24, 'focus', 'input:visible'], [26, 'type', 'coat', 4]] },
  c_form:   { url: '/stores', theme: 'dark', lang: 'en', n: 86, scroll: [[0, 8, 1180, 1180], [8, 22, 1180, 1330], [22, 44, 1330, 1330], [44, 58, 1330, 1560], [58, 85, 1560, 1560]],
              acts: [[10, 'focus', 'form input[placeholder="Salma Bennani"]'], [11, 'type', 'Yasmine Alaoui', 1], [27, 'focus', 'form input[placeholder="salma@email.com"]'], [28, 'type', 'yasmine@mail.ma', 1], [59, 'focus', 'form textarea'], [60, 'type', 'Essayage samedi, taille 38', 1]] },
  c_wander: { url: '/', theme: 'dark', lang: 'en', n: 50, scroll: [[0, 49, 0, 0]], drag: [4, 40, 180, 330, -420] },
};
const yAt = (sc, f) => { for (const [a, b, y0, y1] of sc) if (f >= a && f <= b) return y0 + (y1 - y0) * ss(b > a ? (f - a) / (b - a) : 1); return sc[sc.length - 1][3]; };
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const s = SHOTS[id]; const dir = `cap/reel/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    await ctx.addInitScript(([th, lg]) => { try { localStorage.setItem('ombrine-theme', th); localStorage.setItem('ombrine-lang', lg); } catch (e) {} }, [s.theme, s.lang]);
    await ctx.addInitScript({ path: path.resolve('cap/vclock.js') });
    const p = await ctx.newPage();
    await p.goto(BASE + s.url, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(100); }
    await p.evaluate(y => scrollTo(0, y), yAt(s.scroll, 0)); await p.waitForTimeout(2000);
    await p.evaluate(() => window.__vcStart());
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
      if (s.drag) { const [f0, f1, x0, y0, dx] = s.drag; const k = (i - f0) / (f1 - f0);
        if (i === f0) { await p.mouse.move(x0, y0); await p.mouse.down(); log.push({ frame: i, kind: 'drag', x: x0, y: y0 }); }
        if (i > f0 && i <= f1) await p.mouse.move(x0 + dx * ss(Math.min(1, k)), y0, { steps: 2 });
        if (i === f1) await p.mouse.up(); }
      await paint(); await p.evaluate(() => window.__advance(1000 / 30)); await paint();
      await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 });
    }
    fs.writeFileSync(`${dir}/log.json`, JSON.stringify(log));
    console.log('done', id, JSON.stringify(log)); await ctx.close();
  }
  await b.close();
})();
