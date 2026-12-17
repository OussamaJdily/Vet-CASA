const { chromium } = require('playwright'); const { spawn } = require('child_process');
(async()=>{
  const out = process.argv[2] || 'out/video.mp4';
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:+(process.env.VW||1080),height:+(process.env.VH||1920)}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('http://127.0.0.1:8765/'+(process.env.PAGE||'index.html')+'?render'); await p.waitForFunction(()=>window.READY);
  const D = await p.evaluate(()=>window.DURATION); const N = Math.round(D*30);
  const ff = spawn('ffmpeg',['-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']});
  for(let f=0; f<N; f++){ await p.evaluate(t=>seek(t), f/30); const buf = await p.screenshot({type:'jpeg',quality:95}); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); if(f%150===0) console.log('frame',f,'/',N); }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close(); console.log('done',out);
})();
