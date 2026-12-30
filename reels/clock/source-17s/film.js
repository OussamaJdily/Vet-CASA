// the clock. one tick, one service. 60 fps
const W=1080,H=1920,cv=document.getElementById('c'),x=cv.getContext('2d',{willReadFrequently:true}),FPS=60,DUR=17,O='#FF4A1C',I='#0E0E0F',B='#ECE9E2',R=210,CX=540,CY=1024,TAU=Math.PI*2;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,ex=u=>{u=cl(u);return u>=1?1:1-Math.pow(2,-10*u)},sm=u=>{u=cl(u);return u*u*(3-2*u)},bk=u=>{u=cl(u)-1;return 1+2.7*u*u*u+1.7*u*u};
const p2=s=>new Path2D(s),WF=p2(BP.w),WN=p2(BP.win),NM=p2(BP.name),CU=new Path2D();CU.addPath(p2(BP.win.match(/M[^M]+/g)[2]),new DOMMatrix([1/.72,0,0,1/.72,-134/.72,-312/.72]));
// backgrounds, painted once: soft smoke and a vignette
const mkbg=(base,hi,lo,am,vg=.62)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const y=c.getContext('2d');y.fillStyle=base;y.fillRect(0,0,W,H);let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<90;i++){const X=r()*W,Y=r()*H,q=120+r()*330,l=r()>.5,d=y.createRadialGradient(X,Y,0,X,Y,q);d.addColorStop(0,l?hi.replace('A',am*r()):lo.replace('A',am*r()));d.addColorStop(1,hi.replace('A',0));if(!l){}y.fillStyle=d;y.fillRect(0,0,W,H)}const v=y.createRadialGradient(540,960,300,540,960,1180);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,lo.replace('A',vg));y.fillStyle=v;y.fillRect(0,0,W,H);return c};
const BD=mkbg('#171718','rgba(255,255,255,A)','rgba(0,0,0,A)',.035),BO=mkbg(O,'rgba(255,138,72,A)','rgba(214,48,10,A)',.14,.42);
const txt=(s,X,Y,z,c,f='H9',ls=-.03,al='center')=>{x.font=`${z}px ${f}`;x.letterSpacing=ls*z+'px';x.textAlign=al;x.fillStyle=c;x.fillText(s,X+(al=='center'?ls*z/2:0),Y)};
const wid=(s,z,f,ls)=>{x.font=`${z}px ${f}`;x.letterSpacing=ls*z+'px';return x.measureText(s).width};
// header: the logo, a thin line, the name
const NW=BP.nb[2]-BP.nb[0],head=(Y,ink,win,ln)=>{const m=.235,nk=372/NW,mw=398*m,tw=mw+30+4+30+372,X=540-tw/2;x.save();x.translate(X-6*m,Y-200*m);x.scale(m,m);x.fillStyle=ink;x.fill(WF);x.fillStyle=win;x.fill(WN);x.restore();x.fillStyle=ln;x.fillRect(X+mw+30,Y-34,4,68);x.save();x.translate(X+mw+64-BP.nb[0]*nk,Y+19);x.scale(nk,nk);x.fillStyle=ink;x.fill(NM);x.restore()};
// icons: 100 unit box, one line weight
const st=()=>{x.lineWidth=7;x.lineJoin='round';x.lineCap='round';x.stroke()},rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
const IC=[()=>{rr(-54,-40,108,80,13);st();x.beginPath();x.moveTo(-54,-16);x.lineTo(54,-16);st();for(let i=0;i<3;i++)x.fillRect(-42+i*14,-32,8,8);x.save();x.translate(-7,-6);x.scale(.36,.36);x.fill(CU);x.restore()},
()=>{x.beginPath();x.moveTo(-40,-22);x.lineTo(40,-22);x.lineTo(48,46);x.lineTo(-48,46);x.closePath();st();x.beginPath();x.moveTo(-20,-4);x.lineTo(-20,-30);x.arc(0,-30,20,Math.PI,0);x.lineTo(20,-4);st()},
()=>{rr(-40,-50,80,100,12);st();rr(-24,-34,48,34,5);x.fill();x.beginPath();x.moveTo(-22,16);x.lineTo(22,16);x.moveTo(-22,32);x.lineTo(4,32);st()},
()=>{x.beginPath();x.arc(-8,-8,34,0,TAU);st();x.beginPath();x.moveTo(18,18);x.lineTo(44,44);x.lineWidth=7;st();x.fillRect(-24,-4,8,14);x.fillRect(-12,-14,8,24);x.fillRect(0,-24,8,34)},
()=>{rr(-32,-52,64,104,14);st();rr(-18,-36,36,40,5);x.fill();x.beginPath();x.moveTo(-9,36);x.lineTo(9,36);st()},
()=>{x.beginPath();x.moveTo(-44,34);x.bezierCurveTo(-34,-46,34,-46,44,34);st();x.fillRect(-56,24,24,24);x.fillRect(32,24,24,24);x.beginPath();x.moveTo(-46,-26);x.lineTo(46,-26);st();x.beginPath();x.arc(0,-26,12,0,TAU);x.fill()},
()=>{x.save();x.scale(.29,.29);x.translate(-205,-200);x.fill(WF);x.fill(WN);x.restore()}];
// real footage of the real sites. frames are asked for while drawing and loaded before the picture is kept
const IMG={};let USED=new Set();const ky=(n,i)=>`f/${n}/${String(i).padStart(3,'0')}.jpg`;
let PICK={};const live=(n,f,dx,dy,dw,dh)=>{const M=n.endsWith('_d')?71:43,i=PICK[n]??=Math.round(cl(f,0,M)),q=ky(n,i);USED.add(q);const m=IMG[q];if(m)x.drawImage(m,dx,dy,dw,dh??dw*m.height/m.width)};
const need=async t=>{for(let n=0;n<3;n++){USED=new Set();for(const d of[-.008,-.004,0,.004,.008]){PICK={};frame(cl(t+d,0,DUR))}PICK={};const L=[...USED].filter(k=>!IMG[k]);if(!L.length)return;if(Object.keys(IMG).length>70)for(const k in IMG)if(!USED.has(k))delete IMG[k];await Promise.all(L.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))}};

const SV=['WEBSITES','ONLINE SHOPS','LANDING PAGES','SEO','MOBILE DESIGN','LOGO DESIGN','BRANDING'],T1=1,TD=.5,TA=4.5,W0=5.2,WD=1.28,WE=W0+WD*6,FL=13.66,Q=430;
const WK=[['navarro','navarro_d','CARTER STUDIO','PHOTOGRAPHY',0],['slice','slice_d','SLICE TOWN','RESTAURANT',0],['barbor','barbor_d','BARBOR','BARBERSHOP',12],['scoop','scoop_d','SCOOP','FASHION SHOP',6],['kringle','kringle2_d','KRINGLE','CREATIVE STUDIO',0],['sarsif','sarsif3_d','SARSIF FOOD','STREET FOOD',0]];
const CUT=[FL+.3];
const sw=(q,d)=>{const v=cl(q/d);return v<.5?4*v**3:1-4*(1-v)**3};
const pie=(a0,a1,f)=>{if(a1-a0<=0)return;x.save();x.beginPath();x.moveTo(CX,CY);x.arc(CX,CY,1500,a0-Math.PI/2,a1-Math.PI/2);x.closePath();x.clip();f();x.restore()};
// the slot for words: one small line, one big line. every change is a cut with weight
const slot=(sm1,big,q)=>{const u=ex(g(q,0,.2)),s=mix(1.3,1,u),z=Math.min(156,840/(wid(big,100,'H9',-.012)/100));x.save();x.globalAlpha=cl(g(q,0,.06));x.translate(540,430);x.scale(s,s);txt(sm1,0,-84,36,B,'H7',.24);txt(big,0,.36*z,z,O,'H9',-.012);x.restore()};
// ring: sixty ticks that light as the hand passes, an arc, and the cursor running on the edge
function ring(a,lit,R0,k=1){x.save();x.translate(CX,CY);for(let i=0;i<60;i++){const M=i%5==0,th=i*TAU/60,on=lit||th<=a+.001;const near=Math.max(0,1-Math.abs(((th-a+Math.PI*3)%TAU)-Math.PI)/.35);x.save();x.rotate(th);x.globalAlpha=k*(on?1:.28);x.fillStyle=on?O:B;const l=(M?34:16)+near*20,w=M?8:4;x.fillRect(-w/2,-R0-26-l,w,l);x.restore()}
 x.strokeStyle='rgba(236,233,226,.16)';x.lineWidth=6;x.beginPath();x.arc(0,0,R0,0,TAU);x.stroke();if(a>.002||lit){x.save();x.strokeStyle=O;x.lineWidth=13;x.lineCap='round';x.shadowColor='rgba(255,74,28,.8)';x.shadowBlur=34;x.beginPath();x.arc(0,0,R0,-Math.PI/2,-Math.PI/2+(lit?TAU:Math.min(a,TAU-1e-4)));x.stroke();x.restore()}x.restore()}
const runner=(a,R0,s=1.35)=>{x.save();x.translate(CX,CY);x.rotate(a);x.translate(0,-R0-34);x.rotate(.415);x.scale(s,s);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=26;x.lineWidth=12;x.lineJoin='round';x.strokeStyle='#171718';x.stroke(CU);x.shadowBlur=0;x.fillStyle='#fff';x.fill(CU);x.restore()};
const SLOT=i=>{const a=(i+.5)*TAU/7;return[CX+Math.sin(a)*318,CY-Math.cos(a)*318]};
const angT=t=>{let a=0;for(let i=0;i<7;i++){const q=t-T1-i*TD;if(q>0)a=(i+bk(g(q,0,.24)))*TAU/7}return a};
function hook(t){ // the word fills the screen. the hand cuts it away
 x.drawImage(BD,0,0);const z=1+.03*t;x.save();x.translate(540,960);x.scale(z,z);x.translate(-540,-960);
 const f=(s,Y,k,c)=>{const S=930/(wid(s,100,'H9',-.03)/100);x.save();x.translate(540,Y);const q=g(t,k,k+.16);x.scale(1+.0*q,1);txt(s,0,0,S,c,'H9',-.03);x.restore();return S};
 f('TIME TO',710,0,B);f('BITE',1230,0,O);x.restore();head(228,B,O,O)}
function services(t){x.drawImage(BD,0,0);head(228,B,O,O);const a=angT(t),in0=ex(g(t,.55,.95)),R0=mix(560,Q,in0),done=t>=TA;
 const zz=t>4.95?1+.0*t:1;ring(a,done,R0,1);
 const n=Math.floor((t-T1)/TD+1e-6);
 for(let i=0;i<7;i++){const T=T1+i*TD+.06,q=t-T;if(q<0)continue;const[X,Y]=SLOT(i),L=i<6?T+TD-.02:TA-.02,v=sw(t-L,.26),px=mix(CX,X,v),py=mix(CY,Y,v)-Math.sin(Math.PI*v)*0,s=mix(3.3,.98,v)*mix(1.5,1,ex(g(q,0,.2)))*(t>TA?1+.16*Math.sin(Math.PI*g(t,TA+.2+i*.03,TA+.45+i*.03)):1);x.save();x.globalAlpha=cl(q/.05)*(v>=1&&!done?.75:1);x.translate(px,py);x.scale(s,s);x.strokeStyle=x.fillStyle=v>.5&&!done?B:O;IC[i]();x.restore();
  const r=g(q,0,.42);if(r>0&&r<1&&v<=0){x.strokeStyle=O;x.globalAlpha=(1-r)*.6;x.lineWidth=7*(1-r)+1;x.beginPath();x.arc(CX,CY,120+ex(r)*230,0,TAU);x.stroke();x.globalAlpha=1}}
 if(t<T1+.06)slot('TIME TO','BITE',t-.6);else if(t<TA+.02){const i=Math.min(6,Math.max(0,Math.floor((t-T1-.06)/TD+1e-6)));slot(`${i+1} OF 7`,SV[i],t-T1-.06-i*TD)}else slot('ONE STUDIO','ALL OF IT.',t-TA-.02);
 if(done){const k=bk(g(t,TA+.12,TA+.38))*.92;if(k>0){x.save();x.translate(CX,CY);x.scale(k,k);x.translate(-205,-205);x.fillStyle=B;x.fill(WF);const p=t>TA+.38?Math.exp(-(t-TA-.38)*11)*Math.cos((t-TA-.38)*46):0;x.translate(152,400);x.scale(1+.06*p,1-.08*p);x.translate(-152,-400);x.fillStyle=O;x.fill(WN);x.restore()}}
 if(t>.5)runner(a,R0,1.35*ex(g(t,.6,.8)))}
const PW=344,PH=PW*2532/1170;
function site(k,q){const d=WK[k],f=cl((q-.12)/1.05);x.save();x.beginPath();x.arc(CX,CY,Q-6,0,TAU);x.clip();const z=1.12-.08*sm(q/1.4),h=2*Q*z,w=h*1944/1215;live(d[1],f*52,CX-w/2-sm(q/1.4)*30,CY-Q*z,w,h);x.fillStyle='rgba(10,10,11,.42)';x.fillRect(0,CY-Q,W,2*Q);x.restore();
 const b=ex(g(q,.02,.5)),y=CY+18+(1-b)*46;x.save();x.translate(CX,y);x.rotate((1-b)*(k%2?-.05:.05));x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=70;x.shadowOffsetY=26;x.fillStyle='#050505';x.beginPath();x.roundRect(-PW/2-13,-PH/2-13,PW+26,PH+26,62);x.fill();x.shadowColor='transparent';x.strokeStyle='#4b4b4f';x.lineWidth=3;x.stroke();x.beginPath();x.roundRect(-PW/2,-PH/2,PW,PH,50);x.clip();live(d[0]+'_h',d[4]+f*(43-d[4]),-PW/2,-PH/2,PW,PH);x.restore();
 // a tap on the phone
 const T=.86,r=(q-T)/.36;if(r>0&&r<1){x.strokeStyle='#fff';x.globalAlpha=1-r;x.lineWidth=8*(1-r)+1;x.beginPath();x.arc(CX+30,CY+150,14+ex(r)*70,0,TAU);x.stroke();x.globalAlpha=1}}
function work(t){x.drawImage(BD,0,0);const i=Math.min(5,Math.max(0,Math.floor((t-W0)/WD+1e-6))),q=t-W0-i*WD,a=sw(q,.52)*TAU;head(228,B,O,O);
 x.save();x.beginPath();x.arc(CX,CY,Q-6,0,TAU);x.fillStyle='#101011';x.fill();x.restore();
 ring(a,i>0&&q<.04,Q);if(i>0&&a<TAU)pie(a,TAU,()=>site(i-1,q+WD));if(i==0&&a<TAU)pie(a,TAU,()=>{});pie(0,Math.min(a,TAU-1e-4),()=>site(i,q));if(a>=TAU-1e-3)site(i,q);
 if(a>0&&a<TAU){x.save();x.translate(CX,CY);x.rotate(a);x.fillStyle='#fff';x.shadowColor='rgba(255,255,255,.7)';x.shadowBlur=24;x.fillRect(-4,-Q,8,Q);x.restore()}
 runner(a%TAU,Q);slot(WK[i][3],WK[i][2],q-.1);
 if(q<.1&&i>0)slot(WK[i-1][3],WK[i-1][2],9)}
// all six stand on the dial like the hours
function all(t){x.drawImage(BD,0,0);head(228,B,O,O);const q=t-WE,a=TAU;ring(a,1,Q);const ro=(1-ex(g(q,0,.75)))*-1.6;
 WK.forEach((d,i)=>{const u=ex(g(q,i*.035,i*.035+.42)),th=(i+.5)*TAU/6+ro,X=CX+Math.sin(th)*300*u,Y=CY-Math.cos(th)*300*u,w=mix(PW,150,u),h=mix(PH,240,u);x.save();x.translate(X,Y);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=36;x.fillStyle=O;x.beginPath();x.roundRect(-w/2-4,-h/2-26,w+8,h+30,14);x.fill();x.shadowColor='transparent';x.fillStyle=I;for(let k=0;k<3;k++)x.fillRect(-w/2+8+k*15,-h/2-17,9,9);x.beginPath();x.roundRect(-w/2,-h/2,w,h,10);x.clip();live(d[0]+'_h',43-i%2*10,-w/2,-h/2,w);x.restore()});
 const k=bk(g(q,.2,.45))*.46;if(k>0){x.save();x.translate(CX,CY);x.scale(k,k);x.translate(-205,-200);x.fillStyle=B;x.fill(WF);x.fillStyle=O;x.fill(WN);x.restore()}runner(sw(q,.7)*TAU,Q);slot('REAL WEBSITES','ALL ONLINE.',q-.04)}
// end card
const slam=(t,a,f,X,Y)=>{const u=g(t,a,a+.2);if(u<=0)return;const s=mix(1.75,1,ex(u));x.save();x.globalAlpha=cl(u*4);x.translate(X,Y);x.scale(s,s);f();x.restore()};
const Z1=fit=>fit;let S1,S2,S3;function sizes(){const f=(s,w,ls)=>w/(wid(s,100,'H9',ls)/100);S1=f('DON\u2019T MAKE',800,-.02);S2=f('CLIENTS',800,-.02);S3=f('WAIT.',690,-.01)}
function card(t){x.drawImage(BO,0,0);const e=13.98,z=1+.012*g(t,e,DUR);x.save();x.translate(540,960);x.scale(z,z);x.translate(-540,-960);
 const c=.715,h1=S1*c,h2=S2*c,h3=S3*c,G=38,P=40;let y=560;const y1=y+h1,y2=y1+G+h2,bt=y2+G,bh=h3+P*2,y3=bt+P+h3;
 x.globalAlpha=ex(g(t,e,e+.3));head(430-30*(1-ex(g(t,e,e+.35))),I,B,I);x.globalAlpha=1;
 slam(t,e,()=>txt('DON\u2019T MAKE',0,h1/2,S1,I,'H9',-.02),540,y1-h1/2);slam(t,e+.17,()=>txt('CLIENTS',0,h2/2,S2,I,'H9',-.02),540,y2-h2/2);
 const b=ex(g(t,e+.36,e+.62));if(b>0){x.fillStyle=I;x.beginPath();x.roundRect(540-405*b,bt,810*b,bh,34);x.save();x.fill();x.clip();if(t>e+.42)slam(t,e+.42,()=>txt('WAIT.',0,h3/2,S3,O,'H9',-.01),540,y3-h3/2);x.restore()}
 const p=t-(e+.85);if(p>0){const u=ex(g(p,0,.3)),py=bt+bh+118,w=mix(20,430,u),h=mix(8,92,ex(g(p,.05,.35)));const T=e+2.0,pr=t>T?Math.exp(-(t-T)*9)*Math.min(1,(t-T)*40):0;x.save();x.translate(540,py);x.scale(1-.06*pr,1-.06*pr);x.fillStyle=I;x.beginPath();x.roundRect(-w/2,-h/2,w,h,h/2);x.fill();const s='COMMENT SITE',n=Math.floor(g(p,.15,.45)*12.99),f=wid(s,34,'H7',.1);txt(s.slice(0,n),-f/2,12,34,B,'H7',.1,'left');x.restore();
  const cu=ex(g(t,T-.55,T-.1));if(cu>0){const X=mix(1120,690,cu),Y=mix(py+420,py+14,cu);const r=g(t,T,T+.35);if(r>0&&r<1){x.strokeStyle=I;x.lineWidth=9*(1-r);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,r0=40+ex(r)*46,r1=r0+34*(1-r);x.beginPath();x.moveTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0);x.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);x.stroke()}}x.save();x.translate(X,Y);x.scale(1.25*(1-.15*pr),1.25*(1-.15*pr));x.lineJoin='round';x.lineWidth=13;x.strokeStyle=I;x.stroke(CU);x.fillStyle='#fff';x.fill(CU);x.restore()}}x.restore()}
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const r=t<FL?0:Math.pow(g(t,FL,FL+.27),2.2)*1300;
 if(r>=1250){card(t);return}
 if(t<.75){const a=sw(t-.3,.42)*TAU;if(a<TAU-1e-3){hook(t);if(a>0){pie(0,a,()=>services(t));x.save();x.translate(CX,CY);x.rotate(a);x.fillStyle='#fff';x.shadowColor=O;x.shadowBlur=60;x.fillRect(-7,-1500,14,1500);x.restore()}}else services(t)}
 else if(t<W0){services(t);const u=g(t,W0-.22,W0);if(u>0){x.save();x.globalAlpha=1;x.beginPath();x.arc(CX,CY,(Q-6)*ex(u),0,TAU);x.fillStyle='#101011';x.fill();x.restore();runner(TAU,Q)}}else if(t<WE)work(t);else all(t);
 if(r>0){x.save();x.shadowColor=O;x.shadowBlur=70;x.fillStyle=O;x.beginPath();x.arc(CX,CY,r,0,TAU);x.fill();x.clip();x.drawImage(BO,0,0);x.restore()}};
const N=W*H,GR=new Int8Array(N);{let s=7;for(let i=0;i<N;i++){s=(s*1103515245+12345)&0x7fffffff;GR[i]=(s>>16)%7-3}}const acc=new Uint32Array(N*4);
window.seek=async(t,n)=>{await need(t);acc.fill(0);for(let i=0;i<n;i++){let q=t+((i+.5)/n-.5)/FPS*.95;for(const c of CUT)if((q<c)!=(t+1e-6<c))q=t+1e-6;frame(cl(q,0,DUR));const d=x.getImageData(0,0,W,H).data;for(let k=0;k<d.length;k++)acc[k]+=d[k]}const o=x.createImageData(W,H),q=o.data,off=(Math.round(t*FPS)*7919)%N;for(let k=0,p=0;p<N;p++,k+=4){const e=GR[(p+off)%N]*.6;q[k]=acc[k]/n+e;q[k+1]=acc[k+1]/n+e;q[k+2]=acc[k+2]/n+e;q[k+3]=255}x.setTransform(1,0,0,1,0,0);x.putImageData(o,0,0);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)),v=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
(async()=>{await document.fonts.load('40px H9');await document.fonts.load('40px H7');sizes();window.ready=1})();