// Records real footage of the live store via CDP screencast, with timestamps + tap log.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const URL0 = 'https://scoop-casablanca.vercel.app';
const OUT = path.resolve(__dirname, 'raw');

async function smoothScroll(p, to, ms) {
  await p.evaluate(([to, ms]) => new Promise(res => {
    const from = window.scrollY, t0 = performance.now();
    const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
    function step(now) { const t = Math.min(1, (now - t0)/ms); window.scrollTo(0, from + (to - from)*ease(t)); t < 1 ? requestAnimationFrame(step) : res(); }
    requestAnimationFrame(step);
  }), [to, ms]);
}
async function yOf(p, text) {
  return p.evaluate(t => { const el = [...document.querySelectorAll('h1,h2,h3,p,span,a,button,div')].find(e => e.childElementCount < 3 && e.innerText && e.innerText.trim().startsWith(t)); if (!el) return null; return el.getBoundingClientRect().top + window.scrollY; }, text);
}

async function record(name, opts, script) {
  const b = await chromium.launch();
  const vw = opts.vw || 432, vh = opts.vh || 768, dsf = opts.dsf || 2.5;
  const ctx = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: dsf, isMobile: !opts.desktop, hasTouch: !opts.desktop });
  const p = await ctx.newPage();
  await p.goto(URL0 + (opts.path || '/'), { waitUntil: 'networkidle', timeout: 90000 });
  // warm all lazy images
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await p.addStyleTag({ content: 'html,body{scroll-behavior:auto !important}' });
  await p.waitForTimeout(opts.settle || 2500);
  if (opts.pre) await opts.pre(p);
  const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await ctx.newCDPSession(p);
  const frames = []; const events = []; let t0 = null; let n = 0;
  cdp.on('Page.screencastFrame', async f => {
    const ts = f.metadata.timestamp; if (t0 === null) t0 = ts;
    const file = `f${String(n++).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(dir, file), Buffer.from(f.data, 'base64'));
    frames.push({ file, t: ts - t0 });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 93, maxWidth: Math.round(vw*dsf), maxHeight: Math.round(vh*dsf), everyNthFrame: 1 });
  const wall0 = Date.now();
  // nudge a repaint so first frame arrives
  await p.evaluate(() => window.scrollBy(0, 1)); await p.evaluate(() => window.scrollBy(0, -1));
  const api = {
    p,
    wait: ms => p.waitForTimeout(ms),
    scroll: (to, ms) => smoothScroll(p, to, ms),
    yOf: t => yOf(p, t),
    tap: async (locator, label) => {
      const box = await locator.boundingBox();
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      events.push({ type: 'tap', t: (Date.now() - wall0) / 1000, x: x / vw, y: y / vh, label });
      await locator.click();
    },
    mark: label => events.push({ type: 'mark', t: (Date.now() - wall0) / 1000, label }),
  };
  await script(api);
  await p.waitForTimeout(400);
  await cdp.send('Page.stopScreencast');
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ frames, events, w: Math.round(vw*dsf), h: Math.round(vh*dsf) }, null, 1));
  console.log(name, 'frames', frames.length, 'span', frames.length ? frames[frames.length-1].t.toFixed(2) : 0, 'events', events.length);
  await b.close();
}

const clips = {
  async shuffle() {
    await record('shuffle', {}, async a => {
      await a.wait(900);
      const btn = a.p.getByRole('button', { name: 'Shuffle' });
      for (let i = 0; i < 4; i++) { await a.tap(btn, 'Shuffle'); await a.wait(1300); }
      await a.tap(a.p.locator('button', { hasText: /^Men$/ }), 'Men'); await a.wait(1400);
      await a.tap(btn, 'Shuffle'); await a.wait(1300);
    });
  },
  async home() {
    await record('home', {}, async a => {
      await a.wait(500);
      const y1 = await a.yOf('Pick a flavour'); const y2 = await a.yOf('Fresh off the rail');
      await a.scroll(y1 - 120, 2200); await a.wait(500);
      await a.scroll(y2 - 220, 2600); await a.wait(700);
    });
  },
  async rail() {
    await record('rail', {}, async a => {
      const y2 = await a.yOf('Fresh off the rail');
      await a.p.evaluate(y => window.scrollTo(0, y), y2 - 120); await a.wait(1200);
      await a.scroll(y2 + 1100, 3800); await a.wait(500);
    });
  },
  async counter() {
    await record('counter', {}, async a => {
      const y = await a.yOf('Today at');
      await a.p.evaluate(y => window.scrollTo(0, y - 500), y); await a.wait(800);
      await a.scroll(y - 40, 1600); await a.wait(600);
      // scroll so chips + card are in view
      const yc = await a.p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Strawberry'); return b.getBoundingClientRect().top + window.scrollY; });
      await a.scroll(yc - 420, 1200); await a.wait(500);
      for (const f of ['Strawberry', 'Lemon', 'Blueberry', 'Apricot']) {
        const loc = a.p.getByRole('button', { name: f, exact: true }).first();
        if (await loc.isVisible()) { await a.tap(loc, f); await a.wait(1100); }
      }
    });
  },
  async looks() {
    await record('looks', {}, async a => {
      const y = await a.yOf('Shop the look');
      await a.p.evaluate(y => window.scrollTo(0, y), y); await a.wait(1000);
      await a.scroll(y + 2600, 6500); await a.wait(400);
    });
  },
  async product() {
    await record('product', { path: '/shop/corduroy-jacket' }, async a => {
      await a.wait(1000);
      await a.scroll(330, 1400); await a.wait(400);
      await a.tap(a.p.getByRole('button', { name: 'M', exact: true }), 'M'); await a.wait(800);
      await a.tap(a.p.getByRole('button', { name: 'Add to bag' }), 'Add to bag'); await a.wait(2600);
    });
  },
  async reviews() {
    await record('reviews', {}, async a => {
      const y = await a.yOf('Overheard at');
      await a.p.evaluate(y => window.scrollTo(0, y - 80), y); await a.wait(1500);
      const yt = await a.yOf('Free delivery over');
      await a.scroll(yt - 200, 5200); await a.wait(1200);
    });
  },
  async desktop() {
    await record('desktop', { vw: 1440, vh: 900, dsf: 1.3334, desktop: true }, async a => {
      await a.wait(800);
      const btn = a.p.getByRole('button', { name: 'Shuffle' });
      for (let i = 0; i < 3; i++) { await a.tap(btn, 'Shuffle'); await a.wait(1300); }
    });
  },
};
(async () => { for (const n of process.argv.slice(2)) await clips[n](); })();
