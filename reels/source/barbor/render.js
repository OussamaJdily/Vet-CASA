// node render.js stills t1,t2..   |  node render.js seg from to(frame)  -> subframe motion blur (180deg shutter)
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');const FPS=30,SUB=12,WH=[[1.6,2.05],[2.48,2.74],[3.16,3.42],[4.72,5.35],[5.38,5.66],[5.88,6.16],[6.38,6.66],[6.88,7.16],[7.38,8.5],[10.35,10.75],[11.75,12.5],[12.5,13.05],[13.68,14.55]];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.goto('file://'+__dirname+'/film.html');await p.evaluate(()=>ready);
const [,,mode,a,z]=process.argv;const cdp=await p.context().newCDPSession(p);const grab=async(t,f=t)=>{await p.evaluate(([t,f])=>seek(t,f),[t,f]);return Buffer.from((await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:96})).data,'base64')};
if(mode=='stills'){let i=0;for(const t of a.split(','))fs.writeFileSync(`st/${String(i++).padStart(3,'0')}.jpg`,await grab(+t))}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',String(FPS*SUB),'-i','-','-vf',`scale=in_color_matrix=bt601:in_range=pc,format=gbrp,tmix=frames=${SUB},select='eq(mod(n,${SUB}),${SUB-1})',setpts=N/${FPS}/TB`,'-r',String(FPS),'-c:v','libx264rgb','-crf','8','-preset','veryfast','-pix_fmt','rgb24',`seg_${a.padStart(4,'0')}.mkv`],{stdio:['pipe','inherit','inherit']});
 for(let n=+a;n<+z;n++){const T=n/FPS,u=WH.some(w=>T>=w[0]&&T<=w[1])?12:4;let j;for(let k=0;k<SUB;k++){if(k%(SUB/u)==0)j=await grab(T+k/SUB*.5/FPS,T);if(!f.stdin.write(j))await new Promise(r=>f.stdin.once('drain',r))}}
 f.stdin.end();await new Promise(r=>f.on('close',r))}
await b.close()})()
