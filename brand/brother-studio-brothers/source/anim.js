// 6 s loop, 30 fps, silent. meet, look, fist bump, burst
const {chromium}=require('playwright'),{ch,ln}=require('./char.js');const I='#121212',C='#FF4D55',P='#F4F3EF';
const cl=v=>Math.max(0,Math.min(1,v)),ss=(t,a,b)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)},mx=(a,b,u)=>a+(b-a)*u,TAU=Math.PI*2;
const pt=(A,B,u)=>`M${A.map((v,i)=>mx(v,B[i],u).toFixed(2)).reduce((s,v,i)=>s+(i%2?' ':i?'L':'')+v,'')}`;
function frame(t){
 const bump=ss(t,3.0,3.28)-ss(t,4.5,4.9),wind=ss(t,2.7,3.0)-ss(t,3.0,3.15),hit=t>3.28?Math.exp(-(t-3.28)*5):0,ho=ss(t,3.22,3.4)-ss(t,4.5,4.8);
 const b1=Math.sin(t/6*TAU*4)*2.2,b2=Math.sin(t/6*TAU*4+1.4)*2.2,wave=(ss(t,.5,.75)-ss(t,2.1,2.4)),w=Math.sin(t*13)*13*wave;
 const jy=(t>3.45&&t<4.05)?-Math.sin((t-3.45)/.6*Math.PI)*34:0;
 const bl=a=>t>a&&t<a+.13;
 const e1=bl(.25)||bl(2.45)||bl(5.3)?'blink':(t>3.3&&t<4.6)?'happy':t>2.45&&t<5.3?'right':'open';
 const e2=bl(1.35)||bl(5.05)?'lidblink':(t>1.45&&t<5.05)?'lidl':'lid';
 const rest=[52,22,68,37,84,52],hi=[50,-14,86+w*.3,-42,80+w,-78],fist=[50,10,73,4,97,-2],back=[50,12,62,16,74,18];
 let r1=rest.map((v,i)=>mx(v,hi[i],wave));r1=r1.map((v,i)=>mx(v,back[i],wind));r1=r1.map((v,i)=>mx(v,fist[i],bump));
 const hip=[-50,16,-92,34,-52,58],f2=fist.map((v,i)=>i%2?v:-v),k2=back.map((v,i)=>i%2?v:-v);let l2=hip.map((v,i)=>mx(v,k2[i],wind));l2=l2.map((v,i)=>mx(v,f2[i],bump));
 const sq=1-.03*hit,D=mx(110,97,Math.max(ss(t,2.95,3.25)-ss(t,4.55,4.95),0));
 const s=ch({who:'good',eye:e1,c:P,x2:C,x:-D,y:b1*(1-bump)+jy,sy:sq,leg:jy<-8?'jump':'stand',arm:['M-52 22L-84 52',pt(r1,r1,0)],hy:4+Math.sin(t/6*TAU*3)*4-jy*.35,hr:Math.sin(t/6*TAU*2)*4,g:1+.16*ho+.1*hit})
 +ch({who:'bad',eye:e2,c:P,x2:C,x:D,y:b2*(1-bump),sy:sq,arm:[pt(l2,l2,0),'M50 16L92 34L52 58']});
 const q=cl((t-3.28)/.42),burst=q>0&&q<1?[-150,-120,-90,-60,-30].map(a=>{const c=Math.cos(a*Math.PI/180),d=Math.sin(a*Math.PI/180),o=1-(1-q)**3,r0=mx(14,52,o),r1=mx(20,66,Math.min(1,o*1.25));return ln(`M${c*r0} ${-2+d*r0}L${c*r1} ${-2+d*r1}`,C,9*(1-q*q))}).join(''):'';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="-235 -258 470 470"><style>path{stroke-miterlimit:2}</style><rect x="-235" y="-258" width="470" height="470" fill="${I}"/>${s}${burst}</svg>`}
(async()=>{const b=await chromium.launch(),[a,z]=process.argv.slice(2).map(Number),p=await b.newPage({viewport:{width:1080,height:1080}});await p.setContent('<body style="margin:0"><style>svg{display:block}</style><div id=a></div>');
for(let i=a;i<z;i++){await p.evaluate(h=>{document.getElementById('a').innerHTML=h},frame(i/30));await p.screenshot({path:`fr/${String(i).padStart(4,'0')}.png`})}await b.close()})()
