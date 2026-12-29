// node render.js FILM stills t1,t2 dir | node render.js FILM seg from to
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');const [,,film,mode,a,z]=process.argv;
const FAST={w:[[0,2.0],[2.0,9.9],[9.9,14.9],[14.9,15.3]]}[film];
const {C,Y}=require('./clips.js');const WH={w:[[1.98,2.8],[3,4.05],[9.9,10.7],[11.7,12.1],[14.1,14.6]]}[film];
const spd=t=>Math.max(...Object.keys(C).filter(k=>k[0]==film).map(k=>{const c=C[k];return t<c.t0||t>c.t1?0:Math.abs(Y(c,t+1/60)-Y(c,t))*(c.desk?.5:1)}));
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&!/ERR_FILE/.test(m.text())&&console.log(m.text().slice(0,400)));
await p.goto('file://'+__dirname+'/film.html#'+film);await p.waitForFunction(()=>window.ready,{timeout:30000});await p.evaluate(()=>ready);
if(mode=='stills'){fs.rmSync(z,{recursive:true,force:true});fs.mkdirSync(z);let i=0,t0=Date.now();for(const t of a.split(','))fs.writeFileSync(`${z}/${String(i++).padStart(3,'0')}.jpg`,Buffer.from(await p.evaluate(t=>seek(t,16),+t),'base64'));console.log('ms',(Date.now()-t0)/i)}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-vf','scale=in_color_matrix=bt601:in_range=pc,format=gbrp','-c:v','libx264rgb','-crf','8','-preset','ultrafast','-threads','1','-pix_fmt','rgb24',`${film}_seg_${a.padStart(4,'0')}.mkv`],{stdio:['pipe','inherit','inherit']});
for(let n=+a;n<+z;n++){const t=n/30,s=FAST.some(w=>t>=w[0]&&t<=w[1])?(spd(t)>6||WH.some(w=>t>=w[0]&&t<=w[1])?16:8):2;if(!f.stdin.write(Buffer.from(await p.evaluate(([t,s])=>seek(t,s),[t,s]),'base64')))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r))}await b.close()})()
