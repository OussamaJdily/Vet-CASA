const { chromium } = require('playwright');
(async()=>{
  const ts = process.argv.slice(2).map(Number);
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:+(process.env.VW||1080),height:+(process.env.VH||1920)}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('http://127.0.0.1:8765/'+(process.env.PAGE||'index.html')+'?render'); await p.waitForFunction(()=>window.READY);
  for (const t of ts){ await p.evaluate(t=>seek(t),t); await p.screenshot({path:`out/chk-${t}.jpg`,type:'jpeg',quality:80}); }
  await b.close();
})();
