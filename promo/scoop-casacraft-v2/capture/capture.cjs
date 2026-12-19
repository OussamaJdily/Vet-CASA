// Records real footage of the live store (CDP screencast) for the phone and laptop mockups.
// Logs taps, clicks and the mouse path so the film can draw a cursor / touch exactly where the real input happened.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const URL0 = 'https://scoop-casablanca.vercel.app';
const OUT = path.resolve(__dirname, 'raw');
const MOBILE = { vw: 393, vh: 716, dsf: 2, mobile: true };
const DESKTOP = { vw: 1440, vh: 810, dsf: 1, mobile: false };

async function yOf(p, text) {
  return p.evaluate(t => { const el = [...document.querySelectorAll('h1,h2,h3,p,span,a,button,div')].find(e => e.childElementCount < 3 && e.innerText && e.innerText.trim().startsWith(t)); return el ? el.getBoundingClientRect().top + window.scrollY : null; }, text);
}
async function lenisTo(p, y, dur, immediate, desktop) {
  if (immediate) { await p.evaluate(y => window.scrollTo(0, y), y); return; }
  if (desktop) {
    // real wheel input: the site's own smooth-scroll handles the easing
    const from = await p.evaluate(() => window.scrollY); const dist = y - from;
    const ticks = Math.max(4, Math.round(dur * 60)); let sent = 0;
    for (let i = 1; i <= ticks; i++) {
      const k = i / ticks, e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k+2, 2)/2;
      const d = Math.round(dist * e) - sent; sent += d; if (d) await p.mouse.wheel(0, d); await p.waitForTimeout(16);
    }
    await p.waitForTimeout(500); return;
  }
  await p.evaluate(([to, ms]) => new Promise(res => {
    const from = window.scrollY, t0 = performance.now();
    const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
    function step(now) { const t = Math.min(1, (now - t0) / ms); window.scrollTo(0, from + (to - from) * ease(t)); t < 1 ? requestAnimationFrame(step) : res(); }
    requestAnimationFrame(step);
  }), [y, dur * 1000]);
}

async function record(name, dev, opts, script) {
  const b = await chromium.launch();
  try { await recordIn(b, name, dev, opts, script); } finally { await b.close().catch(() => {}); }
}
async function recordIn(b, name, dev, opts, script) {
  const ctx = await b.newContext({ viewport: { width: dev.vw, height: dev.vh }, deviceScaleFactor: dev.dsf, isMobile: dev.mobile, hasTouch: dev.mobile });
  const p = await ctx.newPage();
  await p.goto(URL0 + (opts.path || '/'), { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(1500);
  const mouse = { x: dev.vw * 0.92, y: dev.vh * 0.95 };
  if (!dev.mobile) await p.mouse.move(mouse.x, mouse.y);
  if (opts.pre) { await opts.pre({ p, yOf: t => yOf(p, t), to: (y) => lenisTo(p, y, 0, true) }); }
  await p.waitForTimeout(1800);
  const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await ctx.newCDPSession(p);
  const frames = []; const events = []; let t0 = null; let n = 0; let wall0 = null;
  cdp.on('Page.screencastFrame', async f => {
    if (t0 === null) { t0 = f.metadata.timestamp; }
    const file = `f${String(n++).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(dir, file), Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp - t0 });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 94, maxWidth: dev.vw * dev.dsf, maxHeight: dev.vh * dev.dsf, everyNthFrame: 1 });
  wall0 = Date.now() / 1000;
  await p.evaluate(() => window.scrollBy(0, 1)); await p.evaluate(() => window.scrollBy(0, -1));
  const now = () => Date.now() / 1000 - wall0;
  const api = {
    p, yOf: t => yOf(p, t),
    wait: ms => p.waitForTimeout(ms),
    scroll: (y, s) => lenisTo(p, y, s, false, !dev.mobile),
    async moveTo(x, y, ms = 600) {
      const steps = Math.max(2, Math.round(ms / 16)); const x0 = mouse.x, y0 = mouse.y;
      for (let i = 1; i <= steps; i++) {
        const k = i / steps, e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k+2, 2)/2;
        mouse.x = x0 + (x - x0) * e; mouse.y = y0 + (y - y0) * e;
        await p.mouse.move(mouse.x, mouse.y); events.push({ type: 'move', t: now(), x: mouse.x / dev.vw, y: mouse.y / dev.vh });
        await p.waitForTimeout(8);
      }
    },
    async click(loc, label, ms = 650) {
      const bx = await loc.boundingBox(); const x = bx.x + bx.width / 2, y = bx.y + bx.height / 2;
      if (!dev.mobile) { await api.moveTo(x, y, ms); await p.waitForTimeout(120); }
      events.push({ type: dev.mobile ? 'tap' : 'click', t: now(), x: x / dev.vw, y: y / dev.vh, label });
      if (dev.mobile) await loc.tap(); else await p.mouse.click(x, y);
    },
    mark: label => events.push({ type: 'mark', t: now(), label }),
  };
  await script(api);
  await p.waitForTimeout(400);
  await cdp.send('Page.stopScreencast');
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ frames, events, w: dev.vw * dev.dsf, h: dev.vh * dev.dsf, vw: dev.vw, vh: dev.vh }, null, 1));
  console.log(name, 'frames', frames.length, 'span', frames.length ? frames[frames.length - 1].t.toFixed(2) : 0, 'fps', (frames.length / frames[frames.length - 1].t).toFixed(1), 'events', events.filter(e => e.type !== 'move').length);
}
const btn = (p, re) => p.locator('button', { hasText: re }).first();

const clips = {
  async d_hero() {
    await record('d_hero', DESKTOP, {}, async a => {
      await a.wait(500);
      await a.moveTo(900, 420, 900); await a.wait(250);
      for (let i = 0; i < 3; i++) { await a.click(btn(a.p, /^Shuffle$/), 'Shuffle', i ? 250 : 800); await a.wait(1150); }
      await a.click(btn(a.p, /^Men$/), 'Men', 500); await a.wait(1200);
      await a.click(btn(a.p, /^Shuffle$/), 'Shuffle', 450); await a.wait(1200);
      await a.click(btn(a.p, /Add the look/), 'Add the look', 900); await a.wait(2400);
    });
  },
  async d_scroll() {
    await record('d_scroll', DESKTOP, {}, async a => {
      await a.wait(400);
      const y1 = await a.yOf('Pick a flavour'); await a.scroll(y1 - 60, 2.2); await a.wait(300);
      await a.moveTo(520, 520, 700); await a.wait(500); await a.moveTo(1050, 560, 600); await a.wait(400);
      const y2 = await a.yOf('Fresh off the rail'); await a.scroll(y2 - 80, 2.0); await a.wait(200);
      await a.moveTo(420, 560, 600); await a.wait(400); await a.moveTo(760, 560, 500); await a.wait(400);
    });
  },
  async d_counter() {
    await record('d_counter', DESKTOP, { pre: async a => { const y = await a.yOf('Today at'); await a.to(y - 40); } }, async a => {
      await a.wait(600);
      for (const f of ['Strawberry', 'Lemon', 'Blueberry', 'Apricot']) { const l = a.p.locator('button', { hasText: new RegExp('^' + f + '$') }).first(); if (await l.isVisible()) { await a.click(l, f, 600); await a.wait(900); } }
    });
  },
  async d_looks() {
    await record('d_looks', DESKTOP, { pre: async a => { const y = await a.yOf('Shop the look'); await a.to(y - 40); } }, async a => {
      await a.wait(400); const y = await a.yOf('Shop the look'); await a.scroll(y + 2200, 6.5); await a.wait(300);
    });
  },
  async d_product() {
    await record('d_product', DESKTOP, { path: '/shop/corduroy-jacket' }, async a => {
      await a.wait(500);
      await a.moveTo(480, 400, 800); await a.wait(400);
      await a.click(a.p.getByRole('button', { name: 'M', exact: true }), 'M', 800); await a.wait(600);
      await a.click(btn(a.p, /Add to bag/), 'Add to bag', 600); await a.wait(2600);
    });
  },
  async d_reviews() {
    await record('d_reviews', DESKTOP, { pre: async a => { const y = await a.yOf('Overheard at'); await a.to(y - 80); } }, async a => {
      await a.wait(800); const yt = await a.yOf('Free delivery over'); await a.scroll(yt - 300, 4.0); await a.wait(800);
    });
  },
  async m_shuffle() {
    await record('m_shuffle', MOBILE, {}, async a => {
      await a.wait(700);
      for (let i = 0; i < 4; i++) { await a.click(btn(a.p, /^Shuffle$/), 'Shuffle'); await a.wait(1150); }
      await a.click(btn(a.p, /^Men$/), 'Men'); await a.wait(1200);
      await a.click(btn(a.p, /^Shuffle$/), 'Shuffle'); await a.wait(1200);
    });
  },
  async m_counter() {
    await record('m_counter', MOBILE, { pre: async a => { const y = await a.p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Strawberry'); return b.getBoundingClientRect().top + window.scrollY; }); await a.to(y - 330); } }, async a => {
      await a.wait(600);
      for (const f of ['Strawberry', 'Lemon', 'Blueberry']) { const l = a.p.locator('button', { hasText: new RegExp('^' + f + '$') }).first(); await a.click(l, f); await a.wait(1100); }
    });
  },
  async m_product() {
    await record('m_product', MOBILE, { path: '/shop/corduroy-jacket' }, async a => {
      await a.wait(600); await a.scroll(360, 1.3); await a.wait(400);
      await a.click(a.p.getByRole('button', { name: 'M', exact: true }), 'M'); await a.wait(800);
      await a.click(btn(a.p, /Add to bag/), 'Add to bag'); await a.wait(2600);
    });
  },
  async m_looks() {
    await record('m_looks', MOBILE, { pre: async a => { const y = await a.yOf('Shop the look'); await a.to(y - 20); } }, async a => {
      await a.wait(400); const y = await a.yOf('Shop the look'); await a.scroll(y + 2400, 6.0); await a.wait(300);
    });
  },
  async m_reviews() {
    await record('m_reviews', MOBILE, { pre: async a => { const y = await a.yOf('Overheard at'); await a.to(y - 40); } }, async a => {
      await a.wait(700); const yt = await a.yOf('Free delivery over'); await a.scroll(yt - 250, 4.5); await a.wait(800);
    });
  },
  async m_home() {
    await record('m_home', MOBILE, {}, async a => {
      await a.wait(500); const y1 = await a.yOf('Pick a flavour'); await a.scroll(y1 - 60, 2.0); await a.wait(300);
      const y2 = await a.yOf('Fresh off the rail'); await a.scroll(y2 - 80, 2.4); await a.wait(400);
    });
  },
};
(async () => { for (const n of process.argv.slice(2)) { try { await clips[n](); } catch (e) { console.log(n, 'FAILED', e.message.split('\n')[0]); } } })();
