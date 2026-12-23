// node render15.cjs stills 1 5 9 | node render15.cjs full | node render15.cjs range 4 5        (60 fps; plain recorded frames are copied, not redrawn)
const {chromium}=require('playwright'),fs=require('fs'),FPS=60,W=4;
(async()=>{const[,,mode,...ts]=process.argv,out=`${__dirname}/frames/v15${mode!=='stills'?'':'s'}`;if(mode!=='range')fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--allow-file-access-from-files']});let info;
  const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGE',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));await p.goto(`file://${__dirname}/film15.html`);info=await p.evaluate(()=>window.ready);return p;};
  const P=await Promise.all([...Array(W)].map(open));console.log(JSON.stringify(info));
  const jobs=mode!=='stills'?[...Array(Math.round(info.dur*FPS))].map((_,f)=>[f/FPS,String(f).padStart(5,'0')]).filter(([t])=>mode==='full'||t>=+ts[0]&&t<=+ts[1]):ts.map(t=>[+t,'still_'+t]);let j=0;
  await Promise.all(P.map(async p=>{while(j<jobs.length){const[t,n]=jobs[j++],src=await p.evaluate(t=>pure(t),t);if(src){fs.copyFileSync(`${__dirname}/${src}`,`${out}/${n}.jpg`);continue;}
    await p.evaluate(t=>render(t),t);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:95});}}));
  await b.close();})();
