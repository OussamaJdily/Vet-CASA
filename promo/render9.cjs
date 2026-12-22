// node render9.cjs ombrine|queue stills 1 5 9   |   node render9.cjs ombrine|queue full
// Around every cut each frame is the average of several moments, which gives real motion blur (join9.py).
const {chromium}=require('playwright'),fs=require('fs'),FPS=30,W=4,SUB=5,SHUT=.6;
(async()=>{const[,,s,mode,...ts]=process.argv,out=`${__dirname}/frames/${s}`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--allow-file-access-from-files']});
  const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGE',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));await p.goto(`file://${__dirname}/film9.html?s=${s}&sw=139`);return[p,await p.evaluate(()=>window.ready)];};
  if(mode==='stills'){await Promise.all([0,1,2].map(async w=>{const[p]=await open();for(const t of ts.map(Number).filter((_,i)=>i%3===w)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${out}/still_${t}.jpg`,type:'jpeg',quality:92});}}));}
  else{const jobs=[],n=30*FPS;for(let f=0;f<n;f++){const T=f/FPS,near=T>2&&T<29.9&&Math.abs(((T+1.5)%3)-1.5-.12)<.45;if(near)for(let k=0;k<SUB;k++)jobs.push([T+(k/SUB-.4)*SHUT/FPS,`${String(f).padStart(5,'0')}_${k}`]);else jobs.push([T,String(f).padStart(5,'0')]);}
    let j=0;await Promise.all([...Array(W)].map(async()=>{const[p]=await open();while(j<jobs.length){const[t,nm]=jobs[j++];await p.evaluate(t=>render(t),t);await p.screenshot({path:`${out}/${nm}.jpg`,type:'jpeg',quality:95});}}));}
  await b.close();})();
