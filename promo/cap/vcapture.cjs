// Frame-exact capture: one screenshot per output frame (30 fps), deterministic time + scroll.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'https://ombrine-one.vercel.app';
const smooth = t => t * t * t * (t * (6 * t - 15) + 10); // smootherstep
const CLIPS = {
  v_hero: { url: '/', vp: [1440, 900], dsf: 1.5, n: 150, from: 0, to: 0 },
  v_anat: { url: '/', vp: [1440, 900], dsf: 1.5, n: 150, from: 2170, to: 2990 },
  v_day:  { url: '/', vp: [1440, 900], dsf: 1.5, n: 150, from: 4600, to: 6350 },
};
const hideCursor = async p => {
  await p.addStyleTag({ content: '*{cursor:none!important}' });
  await p.evaluate(() => { for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e), r = e.getBoundingClientRect();
    if (s.position === 'fixed' && r.width < 40 && r.height < 40 && e.getAttribute('aria-hidden') === 'true') e.style.setProperty('display', 'none', 'important'); } });
};
(async () => {
  const b = await chromium.launch();
  for (const id of process.argv.slice(2)) {
    const c = CLIPS[id]; const dir = `cap/v/${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: c.vp[0], height: c.vp[1] }, deviceScaleFactor: c.dsf });
    await ctx.addInitScript({ path: path.resolve('cap/vclock.js') });
    const p = await ctx.newPage();
    await p.goto(BASE + c.url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(800); await hideCursor(p);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(90); }
    await p.evaluate(y => scrollTo(0, y), c.from); await p.waitForTimeout(2000);
    if (c.mouse) await p.mouse.move(200, 520);
    await p.evaluate(() => window.__vcStart());
    const nextPaint = () => p.evaluate(() => new Promise(r => window.__realRAF(() => window.__realRAF(r))));
    for (let i = 0; i < c.n; i++) {
      const k = smooth(i / (c.n - 1));
      await p.evaluate(y => scrollTo(0, y), c.from + (c.to - c.from) * k);
      if (c.mouse) await p.mouse.move(200 + 1040 * k, 520 - 60 * Math.sin(k * Math.PI));
      await nextPaint();                       // let scroll/mouse events dispatch
      await p.evaluate(() => window.__advance(1000 / 30));
      await nextPaint();                       // paint the new state
      await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 });
    }
    console.log('done', id); await ctx.close();
  }
  await b.close();
})();
