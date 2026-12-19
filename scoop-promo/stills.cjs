// QA helper: bundle once, render many stills. usage: node stills.cjs outDir f1 f2 ...
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');
const path = require('path');
(async () => {
  const [out, ...frames] = process.argv.slice(2);
  const serveUrl = await bundle({ entryPoint: path.join(__dirname, 'src/index.ts') });
  const exe = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
  const composition = await selectComposition({ serveUrl, id: 'ScoopAd', browserExecutable: exe });
  for (const f of frames) {
    await renderStill({ composition, serveUrl, frame: Number(f), output: path.join(out, `f${String(f).padStart(4, '0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 80, scale: 0.5, browserExecutable: exe, timeoutInMilliseconds: 120000 });
    process.stdout.write(f + ' ');
  }
})().catch((e) => { console.error(e); process.exit(1); });
