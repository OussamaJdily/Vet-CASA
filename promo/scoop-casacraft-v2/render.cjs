// Deterministic frame renderer: seeks the GSAP timeline per frame and screenshots it.
// usage: node render.cjs frames <outDir> [fps=30] [workers=4]   |   node render.cjs stills <outDir> t1 t2 ...
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = __dirname;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };
function serve() {
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
      fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'max-age=3600' }); r.end(d); });
    }).listen(0, () => res(s));
  });
}
async function openPage(b, port) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: 'load' });
  await p.evaluate(() => window.__ready);
  return p;
}
(async () => {
  const [mode, out, ...rest] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const srv = await serve(); const port = srv.address().port;
  const b = await chromium.launch();
  if (mode === 'stills') {
    const p = await openPage(b, port);
    for (const t of rest) { await p.evaluate(t => window.__seek(t), +t); await p.screenshot({ path: path.join(out, `t${(+t).toFixed(2)}.jpg`), type: 'jpeg', quality: 85 }); }
  } else {
    const fps = +(rest[0] || 30), W = +(rest[1] || 4);
    const p0 = await openPage(b, port); const dur = await p0.evaluate(() => window.__duration); await p0.close();
    const N = Math.round(dur * fps); let next = 0, done = 0; const t0 = Date.now();
    await Promise.all([...Array(W)].map(async () => {
      const p = await openPage(b, port);
      while (true) {
        const i = next++; if (i >= N) break;
        await p.evaluate(t => window.__seek(t), i / fps);
        await p.screenshot({ path: path.join(out, `${String(i + 1).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 96 });
        if (++done % 60 === 0) console.log(`${done}/${N} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
      }
    }));
  }
  await b.close(); srv.close();
})();
