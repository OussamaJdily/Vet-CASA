// node render.js stills t1,t2 | node render.js seg from to
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');const FPS=30;
const FAST=[[1.85,2.1],[2.3,2.55],[2.8,3.05],[3.3,3.9],[6.9,8.3],[10.6,11.9],[12.2,12.6],[12.9,13.7],[14.1,14.5],[14.8,15.6],[16,16.4],[16.6,17.5],[17.9,18.3],[18.4,19.4],[20.6,21.8],[22.2,23.5],[24.5,25.3],[26.4,26.9],[28.2,28.8],[29.6,30.7]];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,900)));
await p.goto('file://'+__dirname+'/film.html');await p.waitForFunction(()=>window.ready,{timeout:20000});await p.evaluate(()=>ready);const [,,mode,a,z,pre='st']=process.argv;
if(mode=='stills'){let i=0;const t0=Date.now();for(const t of a.split(','))fs.writeFileSync(`${pre}/${String(i++).padStart(3,'0')}.jpg`,Buffer.from(await p.evaluate(t=>seek(t,1),+t),'base64'));console.log('ms/frame',(Date.now()-t0)/i)}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-vf','scale=in_color_matrix=bt601:in_range=pc,format=gbrp','-c:v','libx264rgb','-crf','8','-preset','ultrafast','-threads','1','-pix_fmt','rgb24',`seg_${a.padStart(4,'0')}.mkv`],{stdio:['pipe','inherit','inherit']});
for(let n=+a;n<+z;n++){const t=n/FPS,s=FAST.some(w=>t>=w[0]&&t<=w[1])?9:4;const j=Buffer.from(await p.evaluate(([t,s])=>seek(t,s),[t,s]),'base64');if(!f.stdin.write(j))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r))}await b.close()})()
