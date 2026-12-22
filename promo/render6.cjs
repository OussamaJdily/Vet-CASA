// node render6.cjs stills 1 5 9   |   node render6.cjs full
const {chromium}=require('playwright'); const fs=require('fs'); const FPS=30, W=4;
(async()=>{
  const b=await chromium.launch({args:['--allow-file-access-from-files']});
  const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGE',e.message));
    await p.goto('file://'+__dirname+'/film6.html');const info=await p.evaluate(()=>window.ready);return[p,info];};
  const out=__dirname+'/frames'; fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out);
  if(process.argv[2]==='stills'){const[p,info]=await open();console.log(info.dur,JSON.stringify(info.scenes));
    for(const t of process.argv.slice(3).map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${out}/still_${t}.png`});}}
  else{await Promise.all([...Array(W)].map(async(_,w)=>{const[p,info]=await open(); if(!w)fs.writeFileSync(__dirname+'/events6.json',JSON.stringify(info));
      const n=Math.round(info.dur*FPS);
      for(let f=w;f<n;f+=W){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:`${out}/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:94});}}));}
  await b.close();
})();
