// node render.js stills t1,t2 | node render.js seg from to
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');const FPS=30;
const FAST=[[0,.4],[1.0,3.4],[4,8.9],[9.1,9.7],[10.3,10.9],[12.4,15.2],[16.4,17]];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,900)));
await p.goto('file://'+__dirname+'/film.html');await p.waitForFunction(()=>window.ready,{timeout:20000});await p.evaluate(()=>ready);const [,,mode,a,z,pre='st']=process.argv;
if(mode=='stills'){let i=0;const t0=Date.now();for(const t of a.split(','))fs.writeFileSync(`${pre}/${String(i++).padStart(3,'0')}.jpg`,Buffer.from(await p.evaluate(t=>seek(t,1),+t),'base64'));console.log('ms/frame',(Date.now()-t0)/i)}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-vf','scale=in_color_matrix=bt601:in_range=pc,format=gbrp','-c:v','libx264rgb','-crf','8','-preset','ultrafast','-threads','1','-pix_fmt','rgb24',`seg_${a.padStart(4,'0')}.mkv`],{stdio:['pipe','inherit','inherit']});
for(let n=+a;n<+z;n++){const t=n/FPS,s=FAST.some(w=>t>=w[0]&&t<=w[1])?8:4;const j=Buffer.from(await p.evaluate(([t,s])=>seek(t,s),[t,s]),'base64');if(!f.stdin.write(j))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r))}await b.close()})()
