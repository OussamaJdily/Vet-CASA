// node render.cjs stills 1.5 6 12   |   node render.cjs full
const {chromium}=require('playwright'); const fs=require('fs');
const DUR=36.5, FPS=30, W=4;
(async()=>{
  const b=await chromium.launch({args:['--allow-file-access-from-files']});
  const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGE',e.message));
    await p.goto('file://'+__dirname+'/film.html');await p.evaluate(()=>window.ready);return p;};
  fs.mkdirSync(__dirname+'/frames',{recursive:true});
  if(process.argv[2]==='stills'){const p=await open();
    for(const t of process.argv.slice(3).map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${__dirname}/frames/still_${t}.png`});}}
  else{const n=Math.round(DUR*FPS);
    await Promise.all([...Array(W)].map(async(_,w)=>{const p=await open();
      for(let f=w;f<n;f+=W){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:`${__dirname}/frames/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:95});}}));
    console.log('frames',n);}
  await b.close();
})();
