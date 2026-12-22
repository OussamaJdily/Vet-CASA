// node render7.cjs stills 1 5 9   |   node render7.cjs full
const {chromium}=require('playwright'); const fs=require('fs'); const FPS=30, W=4;
(async()=>{
  const b=await chromium.launch({args:['--allow-file-access-from-files']});
  const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGE',e.message));
    await p.goto('file://'+__dirname+'/film7.html');return[p,await p.evaluate(()=>window.ready)];};
  const out=__dirname+'/frames'; fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out);
  if(process.argv[2]==='stills'){const[p]=await open();for(const t of process.argv.slice(3).map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${out}/still_${t}.png`});}}
  else await Promise.all([...Array(W)].map(async(_,w)=>{const[p,info]=await open(),n=Math.round(info.dur*FPS);
    for(let f=w;f<n;f+=W){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:`${out}/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:95});}}));
  await b.close();
})();
