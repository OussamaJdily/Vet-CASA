// Deterministic capture of real Scoop store footage.
// Playwright's fake clock drives GSAP/Lenis (rAF + performance.now), so every
// frame is an exact 1/60 s step of the live site — real UI, real animation,
// no AI generation. Frames -> H.264 60fps clips in public/footage/.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const BASE = 'https://scoop-casablanca.vercel.app';
const OUT = path.resolve(__dirname, '../public/footage');
const TMP = path.resolve(__dirname, '../.frames');
const STEP = 1000 / 60;

const clips = {
  // Hero outfit builder: two real Shuffle clicks.
  hero: {
    vp: { width: 1920, height: 1080 }, dpr: 2, url: '/', frames: 420, noHover: true, preroll: 7000,
    async setup(p) {},
    async at(p, f, meta) {
      if (f === 50 || f === 250) {
        const bb = await p.locator('button:has-text("Shuffle")').boundingBox();
        meta.clicks.push({ f, x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 });
        await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
      }
    },
  },
  // "Pick a flavour" category accordion, real hover.
  flav: {
    vp: { width: 1920, height: 1080 }, dpr: 1.5, url: '/', frames: 240,
    async setup(p) { await scrollToSel(p, '.s-flav', 12); },
    async at(p, f, meta) {
      const xs = [[0, 400, 640], [50, 640, 640], [100, 900, 640], [150, 1180, 640], [200, 1400, 640]];
      for (const [ff, x, y] of xs) if (f >= ff && f < ff + 30) {
        const t = (f - ff) / 29; const e = t * t * (3 - 2 * t);
        const prev = xs[Math.max(0, xs.findIndex(a => a[0] === ff) - 1)];
        const px = prev[1] + (x - prev[1]) * e; const py = prev[2] + (y - prev[2]) * e;
        await p.mouse.move(px, py); meta.cursor.push({ f, x: px, y: py });
      }
    },
  },
  // "Fresh off the rail": the rail scrolls into view, hangers swing.
  rail: {
    vp: { width: 1920, height: 1080 }, dpr: 1.5, url: '/', frames: 240, settle: 70,
    async setup(p) { await scrollToSel(p, '.s-rail', -420); },
    async at(p, f) { if (f < 150) await p.mouse.wheel(0, 9); },
  },
  // "Today at the counter": real clicks on the flavour tabs.
  counter: {
    vp: { width: 1920, height: 1080 }, dpr: 1.5, url: '/', frames: 300,
    async setup(p) { await scrollToSel(p, '.counter', -36); },
    async at(p, f, meta) {
      const plan = { 40: 'Strawberry', 120: 'Lemon', 200: 'Blueberry' };
      if (plan[f]) {
        const loc = p.locator('.counter button', { hasText: plan[f] }).first();
        const bb = await loc.boundingBox();
        if (bb) { meta.clicks.push({ f, x: bb.x + bb.width / 2, y: bb.y + bb.height / 2, label: plan[f] }); await loc.click(); }
      }
    },
  },
  // "Shop the look": stacked flavour cards, smooth wheel scroll.
  looks: {
    vp: { width: 1920, height: 1080 }, dpr: 1.5, url: '/', frames: 330,
    async setup(p) { await scrollToSel(p, '.s-looks', -200); },
    async at(p, f) { if (f < 290) await p.mouse.wheel(0, 9.5); },
  },
  // "Overheard at the till" receipts + trust pills.
  till: {
    vp: { width: 1920, height: 1080 }, dpr: 1.5, url: '/', frames: 270, settle: 70,
    async setup(p) { await scrollToSel(p, '.till', -520); },
    async at(p, f) { if (f < 200) await p.mouse.wheel(0, 4.2); },
  },
  // Mobile: hero shuffle then scroll, for the phone mock.
  mobile: {
    vp: { width: 390, height: 844 }, dpr: 3, url: '/', frames: 330, mobile: true, settle: 70,
    async setup(p) {},
    async at(p, f, meta) {
      if (f === 30) {
        const bb = await p.locator('button:has-text("Shuffle")').first().boundingBox();
        if (bb) { meta.clicks.push({ f, x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); }
      }
      if (f >= 130 && f < 320) await p.mouse.wheel(0, 14);
    },
  },
};

async function scrollToSel(p, sel, offset) {
  const y = await p.evaluate(([s, o]) => {
    const el = document.querySelector(s); return el.getBoundingClientRect().top + scrollY + o;
  }, [sel, offset]);
  // jump instantly (Lenis respects native scroll when immediate), then let it settle
  await p.evaluate((y) => { window.scrollTo(0, y); }, y);
  for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 1); await p.clock.runFor(200); }
  await p.clock.runFor(1500);
}

async function run(name) {
  const c = clips[name];
  const dir = path.join(TMP, name);
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: c.vp, deviceScaleFactor: c.dpr, isMobile: !!c.mobile, hasTouch: !!c.mobile });
  const p = await ctx.newPage();
  await p.clock.install({ time: new Date('2026-12-01T10:00:00') });
  // stop natural time flow: every frame advances exactly STEP of page time
  await p.clock.pauseAt(new Date('2026-12-01T10:00:01'));
  await p.goto(BASE + c.url, { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(() => document.fonts.ready);
  // force every lazy image to decode before the clock starts
  await p.evaluate(() => { document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; }); });
  await p.waitForTimeout(2500);
  await p.clock.runFor(c.preroll || 3500);
  if (!c.noHover) await p.mouse.move(c.vp.width / 2, c.vp.height / 2);
  await c.setup(p);
  const meta = { clicks: [], cursor: [], vp: c.vp, dpr: c.dpr };
  for (let f = 0; f < c.frames; f++) {
    await c.at(p, f, meta);
    await p.clock.runFor(STEP);
    // clock is paused: a frame is fully painted once two consecutive grabs match
    let prev = await p.screenshot({ type: 'jpeg', quality: 93 });
    for (let k = 0; k < 6; k++) {
      await p.waitForTimeout(30);
      const cur = await p.screenshot({ type: 'jpeg', quality: 93 });
      if (cur.equals(prev)) break;
      prev = cur;
    }
    fs.writeFileSync(path.join(dir, `f${String(f).padStart(4, '0')}.jpg`), prev);
  }
  await b.close();
  fs.mkdirSync(OUT, { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '60', '-i', path.join(dir, 'f%04d.jpg'),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(OUT, `${name}.mp4`)]);
  fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify(meta, null, 1));
  console.log('done', name);
}

(async () => {
  const names = process.argv.slice(2);
  for (const n of names) await run(n);
})();
