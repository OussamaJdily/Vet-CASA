// Time-warp capture of the live store. The page's clocks (performance.now, Date, rAF timestamps, timers) and
// CSS/WAAPI animations run at K x speed while a CDP screencast records in real time; frames are then retimed to
// site time and resampled to a constant 30 fps. Result: smooth footage of the site's real animations, even on a slow CPU.
// Input (mouse path, clicks, taps, wheel, scroll) is scripted in site time and logged for the film's cursor/touch overlay.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const URL0 = 'https://scoop-casablanca.vercel.app';
const OUT = path.resolve(__dirname, '..', 'assets', 'clips');
const FPS = 30, K = 0.25;
const MOBILE = { vw: 393, vh: 716, dsf: 2, mobile: true };
const DESKTOP = { vw: 1440, vh: 810, dsf: 1, mobile: false };
const ease = k => k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2;
const SHIM = `(() => {
  const rn = performance.now.bind(performance), dn = Date.now.bind(Date);
  let k = 1, r0 = rn(), v0 = r0;
  const vnow = () => v0 + (rn() - r0) * k;
  window.__setK = nk => { v0 = vnow(); r0 = rn(); k = nk; };
  window.__vnow = vnow;
  const d0 = dn(), p0 = rn();
  performance.now = vnow;
  Date.now = () => d0 + (vnow() - p0);
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => raf(() => cb(vnow()));
  const st = window.setTimeout.bind(window), si = window.setInterval.bind(window);
  window.setTimeout = (f, d, ...a) => st(f, (d || 0) / k, ...a);
  window.setInterval = (f, d, ...a) => si(f, (d || 0) / k, ...a);
})();`;

async function capture(name, dev, opts, build) {
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: dev.vw, height: dev.vh }, deviceScaleFactor: dev.dsf, isMobile: dev.mobile, hasTouch: dev.mobile });
    await ctx.addInitScript(SHIM);
    const p = await ctx.newPage();
    await p.goto(URL0 + (opts.path || '/'), { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(1500);
    const H = {
      p,
      y: t => p.evaluate(t => { const norm = s => (s || '').replace(/\s+/g, ' ').trim(); const el = [...document.querySelectorAll('h1,h2,h3')].find(e => norm(e.innerText).startsWith(t)) || [...document.querySelectorAll('p,span,a,button,div')].find(e => e.childElementCount < 3 && norm(e.innerText).startsWith(t)); return el ? el.getBoundingClientRect().top + window.scrollY : null; }, t),
      box: async (sel, re) => { const l = re ? p.locator(sel, { hasText: re }).first() : p.locator(sel).first(); const bx = await l.boundingBox(); return { x: bx.x + bx.width / 2, y: bx.y + bx.height / 2 }; },
      jump: async y => { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(1800); },
    };
    const plan = await build(H);
    let mouse = { x: dev.vw * 0.94, y: dev.vh * 0.96 };
    if (!dev.mobile) await p.mouse.move(mouse.x, mouse.y);
    await p.waitForTimeout(500);
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Animation.enable');
    const raw = []; const events = [];
    cdp.on('Page.screencastFrame', f => { raw.push({ data: f.data, real: f.metadata.timestamp }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
    // slow the site down, then start recording
    await cdp.send('Animation.setPlaybackRate', { playbackRate: K });
    await p.evaluate(k => window.__setK(k), K);
    const real0 = Date.now() / 1000;
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 94, maxWidth: dev.vw * dev.dsf, maxHeight: dev.vh * dev.dsf, everyNthFrame: 1 });
    const site = () => (Date.now() / 1000 - real0) * K;
    const until = async ts => { const w = (ts - site()) / K * 1000; if (w > 0) await p.waitForTimeout(w); };
    await p.evaluate(() => window.scrollBy(0, 1)); await p.evaluate(() => window.scrollBy(0, -1));
    const acts = plan.actions.slice().sort((a, b) => a.t - b.t);
    for (const a of acts) {
      await until(a.t);
      if (a.type === 'move') {
        const x0 = mouse.x, y0 = mouse.y, t0 = site();
        while (true) { const k = Math.min(1, (site() - t0) / a.d), e = ease(k); mouse = { x: x0 + (a.x - x0) * e, y: y0 + (a.y - y0) * e }; await p.mouse.move(mouse.x, mouse.y); events.push({ type: 'cursor', t: site(), x: mouse.x / dev.vw, y: mouse.y / dev.vh }); if (k >= 1) break; await p.waitForTimeout(12); }
      } else if (a.type === 'tapsel') {
        const l = a.sel === 'M' ? p.getByRole('button', { name: 'M', exact: true }) : p.locator('button', { hasText: /Add to bag/ }).first();
        const bx = await l.boundingBox(); const x = bx.x + bx.width / 2, y = bx.y + bx.height / 2;
        events.push({ type: 'tap', t: site(), x: x / dev.vw, y: y / dev.vh, label: a.sel });
        await p.touchscreen.tap(x, y);
      } else if (a.type === 'click' || a.type === 'tap') {
        const x = a.x ?? mouse.x, y = a.y ?? mouse.y;
        events.push({ type: a.type, t: site(), x: x / dev.vw, y: y / dev.vh, label: a.label });
        if (a.type === 'tap') await p.touchscreen.tap(x, y); else await p.mouse.click(x, y);
      } else if (a.type === 'wheel') {
        const t0 = site(); let sent = 0;
        while (true) { const k = Math.min(1, (site() - t0) / a.d); const want = Math.round(a.dy * ease(k)); const d = want - sent; if (d) { await p.mouse.wheel(0, d); sent += d; } if (k >= 1) break; await p.waitForTimeout(12); }
      } else if (a.type === 'scroll') {
        const y0 = await p.evaluate(() => window.scrollY), t0 = site();
        while (true) { const k = Math.min(1, (site() - t0) / a.d); await p.evaluate(y => window.scrollTo(0, y), y0 + (a.y - y0) * ease(k)); if (k >= 1) break; await p.waitForTimeout(10); }
      }
    }
    await until(plan.dur + 0.1);
    await cdp.send('Page.stopScreencast');
    // retime to site time and resample to constant FPS
    const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const fr = raw.map(r => ({ ...r, s: (r.real - real0) * K })).sort((a, b) => a.s - b.s);
    const N = Math.round(plan.dur * FPS); let j = 0;
    for (let i = 0; i < N; i++) {
      const t = i / FPS; while (j + 1 < fr.length && fr[j + 1].s <= t) j++;
      fs.writeFileSync(path.join(dir, `${String(i + 1).padStart(4, '0')}.jpg`), Buffer.from(fr[j].data, 'base64'));
    }
    fs.writeFileSync(path.join(dir, 'clip.json'), JSON.stringify({ frames: N, fps: FPS, w: dev.vw * dev.dsf, h: dev.vh * dev.dsf, events }));
    const siteFps = fr.length / (fr[fr.length - 1].s - fr[0].s);
    console.log(name, N, 'frames | source', siteFps.toFixed(0), 'fps site-time |', events.filter(e => e.type !== 'cursor').map(e => `${e.label}@${e.t.toFixed(2)}`).join(' '));
  } finally { await b.close().catch(() => {}); }
}
module.exports = { capture, MOBILE, DESKTOP };
