const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const [,, out='out/frames.mp4', fromS='0', toS=null, step='1'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--disable-web-security','--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(__dirname,process.env.PAGE||'index.html') + '?render'+(process.env.CUT?'&cut='+process.env.CUT:''));
  await p.evaluate(() => document.fonts.ready);
  const FPS = 30, DUR = await p.evaluate(() => window.DURATION);
  const f0 = Math.round(+fromS * FPS), f1 = Math.round((toS ? +toS : DUR) * FPS);
  const stills = out.endsWith('/');
  let ff;
  if (!stills) ff = spawn('ffmpeg', ['-y','-hide_banner','-loglevel','error','-f','image2pipe','-framerate',String(FPS/(+step)),'-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p', out], { stdio: ['pipe','inherit','inherit'] });
  for (let f = f0; f < f1; f += +step) {
    await p.evaluate(t => window.seek(t), f / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 95 });
    if (stills) require('fs').writeFileSync(`${out}${String(f).padStart(5,'0')}.jpg`, buf);
    else if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log('frame', f);
  }
  if (ff) { ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
  await b.close();
})();
