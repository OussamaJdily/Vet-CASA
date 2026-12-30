// one shape: the orange window. caret, search bar, window, bite. flat colour, real footage
const W=1080,H=1920,cv=document.getElementById('c'),FPS=60,DUR=21,O='#FF4A1C',I='#0E0E0F',B='#ECE9E2',TAU=Math.PI*2;let x=cv.getContext('2d',{willReadFrequently:true});
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,ex=u=>{u=cl(u);return u>=1?1:1-Math.pow(2,-10*u)},sm=u=>{u=cl(u);return u*u*(3-2*u)},io=u=>{u=cl(u);return u<.5?4*u**3:1-4*(1-u)**3},bk=u=>{u=cl(u)-1;return 1+2.7*u*u*u+1.7*u*u};
const p2=s=>new Path2D(s),WF=p2(BP.w),WN=p2(BP.win),NM=p2(BP.name),EY=p2(BP.eye),CU=new Path2D();CU.addPath(p2(BP.win.match(/M[^M]+/g)[2]),new DOMMatrix([1/.72,0,0,1/.72,-134/.72,-312/.72]));
const txt=(s,X,Y,z,c,al='left',f='H7',ls=-.045)=>{x.font=`${z}px ${f}`;x.letterSpacing=ls*z+'px';x.textAlign=al;x.fillStyle=c;x.fillText(s,X+(al=='center'?ls*z/2:0),Y)},wid=(s,z,f='H7',ls=-.045)=>{x.font=`${z}px ${f}`;x.letterSpacing=ls*z+'px';return x.measureText(s).width};
const rise=(s,X,Y,z,c,t,a,b=99,al='left')=>{if(t<a||t>=b)return;x.save();x.beginPath();x.rect(-50,Y-z*.86,W+100,z*1.14);x.clip();const o=sm(g(t,b-.22,b));txt(s,X,Y+(a<0?0:(1-ex(g(t,a,a+.5)))*z*1.14)-o*z*1.2,z,c,al);x.restore()};
const R=(X,Y,w,h,c)=>{x.fillStyle=c;x.fillRect(X,Y,w,h)},RR=(X,Y,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()};
const cur=(X,Y,s,pr=0)=>{x.save();x.translate(X,Y);x.scale(s*(1-.16*pr),s*(1-.16*pr));x.lineJoin='round';x.lineWidth=13;x.strokeStyle=I;x.stroke(CU);x.fillStyle='#fff';x.fill(CU);x.restore()};
const IMG={};let USED=new Set();const ky=(n,i)=>`f/${n}/${String(i).padStart(3,'0')}.jpg`;
let PICK={};const live=(n,f,dx,dy,dw,dh)=>{const M=n.endsWith('_d')?71:43,i=PICK[n]??=Math.round(cl(f,0,M)),q=ky(n,i);USED.add(q);const m=IMG[q];if(m)x.drawImage(m,dx,dy,dw,dh??dw*m.height/m.width)};
const need=async t=>{for(let n=0;n<3;n++){USED=new Set();for(const d of[-.008,-.004,0,.004,.008]){PICK={};frame(cl(t+d,0,DUR))}PICK={};const L=[...USED].filter(k=>!IMG[k]);if(!L.length)return;if(Object.keys(IMG).length>70)for(const k in IMG)if(!USED.has(k))delete IMG[k];await Promise.all(L.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))}};

const EZ=u=>{u=cl(u);return u<.5?8*u**4:1-8*(1-u)**4},LS=-.05;
const L=(s,X,Y,z,c,t,a,b=99,al='left')=>{if(t<a||t>=b)return;x.save();x.beginPath();x.rect(-60,Y-z*.84,W+120,z*1.12);x.clip();txt(s,X,Y+(a<0?0:(1-ex(g(t,a,a+.6)))*z*1.12)-Math.pow(g(t,b-.25,b),3)*z*1.12,z,c,al,'H7',LS);x.restore()};
const fit=(s,w)=>w*100/wid(s,100,'H7',LS);
// the window: orange bar, three dots, a page. leans like in the logo, stands up when it opens
const win=(X,Y,w,h,page,o={})=>{const bar=o.bar??56,sk=o.sk||0;x.save();x.translate(X+w/2,Y+h/2);x.transform(1,0,-sk,1,0,0);x.translate(-w/2,-h/2);x.beginPath();x.roundRect(0,0,w,h,o.r??0);x.clip();R(0,0,w,h,O);if(page){x.save();x.beginPath();x.rect(0,bar,w,h-bar);x.clip();x.translate(0,bar);page(w,h-bar);x.restore()}const d=bar*.27;for(let i=0;i<3;i++)R(bar*.45+i*d*1.75,(bar-d)/2,d,d,I);x.restore()};
const T0=4,SD=1.5;
const S=[
 {n:'Carter Studio',k:'Photography',bg:I,f:'navarro_h',a:0,z:33,r:[0,0,1080,1920]},
 {n:'Slice Town',k:'Restaurant',bg:B,f:'slice_d',a:0,z:50,r:[72,560,936,641],ty:[1400,1490]},
 {n:'Barbor',k:'Barbershop',bg:I,f:'barbor_h',a:12,z:43,r:[372,232,636,1240],ty:[1650,0],left:1},
 {n:'Scoop',k:'Fashion shop',bg:O,f:'scoop_d',a:0,z:44,r:[72,560,936,641],ty:[1400,1490]},
 {n:'Kringle',k:'Creative studio',bg:B,f:'kringle_h',a:0,z:43,r:[72,232,636,1240],ty:[1650,0],left:2},
 {n:'Sarsif Food',k:'Street food',bg:I,f:'sarsif_h',a:4,z:43,r:[0,0,1080,1920]}];
const page=(s,q)=>(w,h)=>{const f=s.a+(s.z-s.a)*sm(q/1.75),d=s.f.endsWith('_d');live(s.f,f,0,d?0:-(s.f=='slice_h'?200:0),w)};
const push=(a,b,u)=>(w,h)=>{x.save();x.translate(0,-u*h*.45);a&&a(w,h);x.restore();x.save();x.translate(0,(1-u)*h);x.beginPath();x.rect(0,0,w,h);x.clip();b(w,h);x.restore()};
function find(t){R(0,0,W,H,B);const z=196,X=66;
 L('Before',X,560,z,I,t,-1,1.95);L('they call',X,740,z,I,t,.25,1.95);L('you,',X,920,z,I,t,.5,1.95);
 L('they look',X,560,z,I,t,2,3.0);L('you up.',X,740,z,I,t,2.2,3.0);
 L('What do',X,560,z,I,t,3.0,4.0);L('they find?',X,740,z,I,t,3.12,4.0);
 // caret
 const w1=wid('Before',z,'H7',LS),w2=wid('they call',z,'H7',LS),w3=wid('you,',z,'H7',LS),w4=wid('they look',z,'H7',LS),w5=wid('you up.',z,'H7',LS);let cx=X+w1,cy=560;const go=(a,nx,ny)=>{const u=EZ(g(t,a,a+.28));cx=mix(cx,nx,u);cy=mix(cy,ny,u)};go(.2,X+w2,740);go(.45,X+w3,920);go(1.9,X+w4,560);go(2.15,X+w5,740);
 const u=EZ(g(t,3.0,3.4)),v=EZ(g(t,3.72,4.22));const rx=mix(mix(cx+14,72,u),0,v),ry=mix(mix(cy-142,880,u),0,v),rw=mix(mix(34,936,u),W,v),rh=mix(mix(150,170,u),H,v);const on=u>0||t<.9||t%.5<.3||(t>1.85&&t<2.6);
 if(on){if(v>0)win(rx,ry,rw,rh,v>0?((w,h)=>{x.save();x.beginPath();x.rect(0,(1-v)*h,w,h);x.clip();page(S[0],t-T0)(w,h);x.restore()}):null,{bar:mix(rh*.33,84,v)});else R(rx,ry,rw,rh,O)}
 if(u>.9&&v<.5){const s='your business',n=Math.floor(g(t,3.36,3.68)*s.length+.001);if(v<.05){txt(s.slice(0,n),112,995,92,I,'left','H7',LS);const cw=n?wid(s.slice(0,n),92,'H7',LS):0;R(118+cw,922,10,86,I)}}}
function work(t){const i=Math.min(5,Math.floor((t-T0)/SD+1e-6)),q=t-T0-i*SD,s=S[i],p=S[i-1],u=i?EZ(q/.62):1,a=i?p.r:s.r;R(0,0,W,H,s.bg);const r=a.map((v,k)=>mix(v,s.r[k],u)),full=r[2]>1000;
 const ink=s.bg==B||s.bg==O?I:B,k2=s.bg==O?I:s.bg==B?'#77736A':'#8d897f';
 const bb=s.bg==O;if(bb)R(r[0]-0,r[1],0,0,I);
 const wn=bb?((...A)=>{const o=O;win(...A)}):win;
 x.save();if(bb){R(r[0]-14,r[1]-14,r[2]+28,r[3]+28,I)}wn(r[0],r[1],r[2],r[3],push(p?page(p,q+SD):null,page(s,q),i?EZ(g(q,.04,.58)):1),{bar:mix(56,84,cl((r[2]-936)/144))});x.restore();
 const z=s.left?Math.min(250,fit(s.n,936)):fit(s.n,936);
 if(s.ty){if(s.left){L(s.n,s.left==1?66:66,1690,z,ink,q,.18,1.5);const nx=s.left==1?72:756;x.save();s.k.split(' ').forEach((w,j)=>L(w,nx,290+j*56,48,k2,q,.3+j*.05,1.5));x.restore()}else{L(s.n,66,s.n=='Scoop'?434:480,z,ink,q,.18,1.5);L(s.k,72,1290,56,k2,q,.3,1.5)}}
 else{ // full screen: the name sits on the picture, on a solid strip
  const w=wid(s.n,96,'H7',LS)+72,uu=ex(g(q,i?.4:.3,i?.9:.8));x.save();x.beginPath();x.rect(0,1380,w*uu,176);x.clip();R(0,1380,w,176,O);txt(s.n,40,1462,96,I,'left','H7',LS);txt(s.k,42,1524,42,I,'left','H7',-.03);x.restore()}}
// pull back: they are all there
const CELL=[5,0,1,2,3,4],gw=328,gh=583.1;const cell=k=>[24+(k%3)*352,560+(k>>1>>0===0&&0)+Math.floor(k/3)*(gh+24)];
const GS=['sarsif_h','navarro_h','slice_h','barbor_h','scoop_h','kringle_h'],GF=[43,33,30,43,43,43];
function all(t){const q=t-13;R(0,0,W,H,I);const u=EZ(g(q,0,.75)),s=mix(W/gw,1,u),c=cell(0);x.save();x.translate(mix(0,c[0],u),mix(0,c[1],u));x.scale(s,s);x.translate(-c[0],-c[1]);for(let k=0;k<6;k++){const[X,Y]=cell(k);win(X,Y,gw,gh,(w,h)=>live(GS[k],GF[k]-(k?8*(1-sm(q/1.4)):0),0,k==2?-90:0,w),{bar:mix(84/W*gw,26,u)})}x.restore();
 L('All made',66,300,176,B,q,.4,1.5);L('by us.',66,466,176,B,q,.5,1.5)}
// the window goes home
const WB=[47,266,257,400,.164,25];
function logo(t){const q=t-14.5;R(0,0,W,H,B);const m=EZ(g(q,2.0,2.6)),s=mix(2.15,.62,m),lx=mix(540-205*2.15,66,m),ly=mix(420,250,m);const u=EZ(g(q,0,.62));
 const wf=ex(g(q,.42,1.0));if(wf>0){x.save();x.beginPath();x.rect(0,0,W,ly+401*s);x.clip();x.translate(lx+(1-wf)*760,ly);x.scale(s,s);x.fillStyle=I;x.fill(WF);x.restore()}
 if(u<1)win(mix(24,lx+WB[0]*s,u),mix(560,ly+WB[1]*s,u),mix(1032,(WB[2]-WB[0])*s,u),mix(1190,(WB[3]-WB[1])*s,u),null,{sk:WB[4]*u,bar:mix(84,WB[5]*s,u),r:10*u});else{x.save();x.translate(lx,ly);x.scale(s,s);x.fillStyle=O;x.fill(WN);x.restore()}
 const nk=mix(936,430,m)/(BP.nb[2]-BP.nb[0]),nu=ex(g(q,.8,1.4)),nx=mix(72,350,m),ny=mix(1530,430,m);x.save();x.beginPath();x.rect(0,ny-190*mix(1,.5,m),W,190*mix(1,.5,m)+50);x.clip();x.translate(nx-BP.nb[0]*nk,ny+(1-nu)*240);x.scale(nk,nk);x.fillStyle=I;x.fill(NM);x.restore();
 ['Websites','Online shops','SEO','Branding'].forEach((l,i)=>{const a=2.5+i*.17;if(q>a){const Y=790+i*208;R(72,Y-190,936*ex(g(q,a,a+.5)),4,I);L(l,64,Y-41,164,I,q,a,99)}});if(q>3.18)R(72,790+3*208+18,936*ex(g(q,3.18,3.68)),4,I)}
function cta(t){const q=t-18.5;R(0,0,W,H,O);L('Let them',66,560,232,I,q,.05);L('find you.',66,776,232,I,q,.15);
 const u=EZ(g(q,.55,1.0));if(u>0){const pr=q>1.62?Math.exp(-(q-1.62)*9):0;x.save();x.translate(72,960);R(0,0,936*u,210,q>1.62&&q<1.74?B:I);x.save();x.beginPath();x.rect(0,0,936*u,210);x.clip();txt('Comment SITE',52,142,116,q>1.62&&q<1.74?I:B,'left','H7',LS);x.restore();x.restore();const m=EZ(g(q,.95,1.55));if(q>.95){x.save();x.translate(mix(1200,872,m),mix(1700,1086,m));const k=1.9*(1-.12*pr);x.scale(k,k);x.lineJoin='round';x.lineWidth=12;x.strokeStyle=I;x.stroke(CU);x.fillStyle='#fff';x.fill(CU);x.restore()}}
 const v=ex(g(q,1.1,1.7));x.save();x.beginPath();x.rect(0,1380,W,150);x.clip();x.translate(66,1390+(1-v)*160);x.scale(.3,.3);x.fillStyle=I;x.fill(WF);x.fillStyle=B;x.fill(WN);x.restore();x.save();x.beginPath();x.rect(0,1380,W,150);x.clip();const nk=430/(BP.nb[2]-BP.nb[0]);x.translate(212-BP.nb[0]*nk,1478+(1-v)*160);x.scale(nk,nk);x.fillStyle=I;x.fill(NM);x.restore()}
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;if(t<4.25)find(t);else if(t<13)work(t);else if(t<14.5)all(t);else if(t<18.5)logo(t);else cta(t)};
const N=W*H,GR=new Int8Array(N);{let s=7;for(let i=0;i<N;i++){s=(s*1103515245+12345)&0x7fffffff;GR[i]=(s>>16)%7-3}}const acc=new Uint32Array(N*4);const CUT=[5.5,7,8.5,10,11.5,14.5,18.5];
window.seek=async(t,n)=>{await need(t);acc.fill(0);for(let i=0;i<n;i++){let q=t+((i+.5)/n-.5)/FPS*.95;for(const c of CUT)if((q<c)!=(t+1e-6<c))q=t+1e-6;frame(cl(q,0,DUR));const d=x.getImageData(0,0,W,H).data;for(let k=0;k<d.length;k++)acc[k]+=d[k]}const o=x.createImageData(W,H),q=o.data,off=(Math.round(t*FPS)*7919)%N;for(let k=0,p=0;p<N;p++,k+=4){const e=GR[(p+off)%N]*0;q[k]=acc[k]/n+e;q[k+1]=acc[k+1]/n+e;q[k+2]=acc[k+2]/n+e;q[k+3]=255}x.setTransform(1,0,0,1,0,0);x.putImageData(o,0,0);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)),v=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
(async()=>{await document.fonts.load('40px H9');await document.fonts.load('40px H7');window.ready=1})();