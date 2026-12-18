const { chromium } = require('playwright'); const path=require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1080,height:1920} });
  await p.goto('file://'+path.resolve(__dirname,process.env.PAGE||'index.html')+'?render'+(process.env.CUT?'&cut='+process.env.CUT:''));
  for (const t of process.argv.slice(2).map(Number)) { await p.evaluate(t=>window.seek(t),t); await p.screenshot({path:`out/stills/t${t.toFixed(2)}.jpg`,type:'jpeg',quality:80}); }
  await b.close();
})();
