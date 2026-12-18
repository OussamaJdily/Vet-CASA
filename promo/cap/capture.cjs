const { chromium } = require('playwright');
const fs = require('fs');
const BASE = 'https://ombrine-one.vercel.app';
const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
const clips = [
  { id:'d_hero',   url:'/', vp:[1440,900], dsf:1, n:110, from:0, to:0, mouse:true },
  { id:'d_looks',  url:'/', vp:[1440,900], dsf:1, n:120, from:620, to:1500 },
  { id:'d_anat',   url:'/', vp:[1440,900], dsf:1, n:170, from:2150, to:4350, linear:true },
  { id:'d_day',    url:'/', vp:[1440,900], dsf:1, n:170, from:4480, to:7150, linear:true },
  { id:'d_coll',   url:'/collection', vp:[1440,900], dsf:1, n:120, from:0, to:1500 },
  { id:'d_look',   url:'/looks/camel-hour', vp:[1440,900], dsf:1, n:90, from:0, to:420 },
  { id:'d_prod',   url:'/products/corduroy-jacket-tobacco', vp:[1440,900], dsf:1, n:90, from:0, to:300 },
  { id:'d_atel',   url:'/atelier', vp:[1440,900], dsf:1, n:110, from:0, to:1300 },
  { id:'m_home',   url:'/', vp:[390,844], dsf:2, n:200, from:0, to:3000 },
  { id:'m_anat',   url:'/', vp:[390,844], dsf:2, n:160, from:3050, to:5250, linear:true },
  { id:'m_trust',  url:'/', vp:[390,844], dsf:2, n:90, from:7500, to:8066 },
  { id:'m_prod',   url:'/products/corduroy-jacket-tobacco', vp:[390,844], dsf:2, n:120, from:0, to:1300 },
  { id:'m_looks',  url:'/looks', vp:[390,844], dsf:2, n:120, from:0, to:2600 },
];
const only = process.argv[2];
(async () => {
  const b = await chromium.launch();
  for (const c of clips) {
    if (only && !only.split(',').includes(c.id)) continue;
    const dir = `cap/frames/${c.id}`; fs.mkdirSync(dir, { recursive: true });
    const p = await b.newPage({ viewport: { width: c.vp[0], height: c.vp[1] }, deviceScaleFactor: c.dsf, isMobile: c.vp[0] < 500, hasTouch: c.vp[0] < 500 });
    await p.goto(BASE + c.url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(800);
    await p.addStyleTag({ content: 'body > div[aria-hidden="true"]{opacity:0!important} *{cursor:none!important}' });
    await p.evaluate(() => { for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e), r = e.getBoundingClientRect(); if (s.position==='fixed' && r.width<40 && r.height<40 && e.getAttribute('aria-hidden')==='true') e.style.setProperty('display','none','important'); } });
    // pre-scroll the whole page so lazy images load, then return
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Math.max(c.to, 1) + 1200 && y < H; y += 500) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.evaluate(y => window.scrollTo(0, y), c.from); await p.waitForTimeout(1800);
    for (let i = 0; i < c.n; i++) {
      const t = i / (c.n - 1);
      const k = c.linear ? t : ease(t);
      const y = c.from + (c.to - c.from) * k;
      await p.evaluate(y => window.scrollTo(0, y), y);
      if (c.mouse) await p.mouse.move(300 + 840 * t, 450 + 60 * Math.sin(t * 3));
      await p.waitForTimeout(45);
      await p.screenshot({ path: `${dir}/${String(i).padStart(4,'0')}.jpg`, type: 'jpeg', quality: 86 });
    }
    console.log('done', c.id);
    await p.close();
  }
  await b.close();
})();
