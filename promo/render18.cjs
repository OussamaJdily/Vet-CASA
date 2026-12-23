// node render18.cjs carter|yassine stills 1 5 9 | full | range 4 5      (60 fps; plain recorded frames are copied; fast graphics get 8 moments per frame)
const {chromium}=require('playwright'),fs=require('fs'),FPS=60,W=4,SUB=8,SHUT=.7;
(async()=>{const[,,site,mode,...ts]=process.argv,out=`${__dirname}/frames/v18_${site}${mode==='stills'?'_s':''}`;if(mode!=='range')fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--allow-file-access-from-files']});let info;
  const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGE',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));await p.goto(`file://${__dirname}/film18.html?s=${site}`);info=await p.evaluate(()=>window.ready);return p;};
  const P=await Promise.all([...Array(W)].map(open));console.log(JSON.stringify(info));
  const jobs=mode!=='stills'?[...Array(Math.round(info.dur*FPS))].map((_,f)=>[f/FPS,String(f).padStart(5,'0')]).filter(([t])=>mode==='full'||t>=+ts[0]&&t<=+ts[1]):ts.map(t=>[+t,'still_'+t]);let j=0;
  await Promise.all(P.map(async p=>{while(j<jobs.length){const[t,n]=jobs[j++],src=await p.evaluate(t=>pure(t),t);if(src){fs.copyFileSync(`${__dirname}/${src}`,`${out}/${n}.jpg`);continue;}
    const shot=async(t,n)=>{await p.evaluate(t=>render(t),t);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:95});};
    if(mode!=='stills'&&await p.evaluate(t=>blur(t),t))for(let k=0;k<SUB;k++)await shot(Math.max(0,t+(k/SUB-.5)*SHUT/FPS),`${n}_${k}`);else await shot(t,n);}}));
  await b.close();})();
