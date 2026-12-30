// the clock. one tick, one service. 60 fps
const W=1080,H=1920,cv=document.getElementById('c'),x=cv.getContext('2d',{willReadFrequently:true}),FPS=60,DUR=17,O='#FF4A1C',I='#0E0E0F',B='#ECE9E2',R=210,CX=540,CY=975,TAU=Math.PI*2;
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
const SV=['WEBSITES','ONLINE|SHOPS','LANDING|PAGES','SEO','MOBILE|DESIGN','LOGO|DESIGN','BRANDING'],AT=[[246,-300],[352,-30],[246,250],[0,342],[-246,250],[-352,-30],[-246,-300]];
const TS=[1,2,3,4,5,6,7,8.05],ALL=8.25,FL=13.52,G0=8.82,W0=9.12,WD=.73;
// the hand: snaps, runs a little past, settles
const hand=t=>{let a=0;TS.forEach((T,i)=>{if(t>=T){const q=t-T;a=(i+bk(g(q,0,.24))*1)*Math.PI/4}});return a},kick=t=>{let k=0;for(const T of TS)if(t>T+.06)k=-.045*Math.exp(-(t-T-.06)*13)*Math.cos((t-T-.06)*30);return k};
const bar=(a,b,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(0,a);x.lineTo(0,b);x.stroke()};
function clock(t){const gz=g(t,G0,G0+.42),gu=gz<.5?4*gz**3:1-4*(1-gz)**3,z=(1+.04*sm(g(t,G0-.4,G0)))*(1+1.05*gu);x.save();x.translate(CX,CY+25*gu);x.scale(z,z);x.translate(-CX,-CY);
 // title: starts huge in the middle, goes to its place
 const u=ex(g(t,.13,.42)),s=mix(1.95,1,u),ty=mix(1010,505,u);x.save();x.translate(540,ty);x.scale(s,s);txt('TIME TO',0,-158,38,B,'H7',.24);txt('BITE',0,0,190,O,'H9',.012);x.restore();
 const ho=sm(g(t,.25,.5));x.globalAlpha=ho;head(228,B,O,O);x.globalAlpha=1;
 const d=ex(g(t,.42,.85));if(d>0){x.save();x.translate(CX,CY);x.strokeStyle=B;for(let i=0;i<60;i++){const M=i%5==0,q=g(t,.42+i*.004,.62+i*.004);if(q<=0)continue;x.save();x.rotate(i*TAU/60);x.globalAlpha=q*(M?.34:.14);x.lineWidth=M?4:2;x.lineCap='butt';x.beginPath();x.moveTo(0,-R+4);x.lineTo(0,-R+(M?28:12));x.stroke();x.restore()}x.restore()}
 const a=hand(t);if(a>.01){x.save();x.strokeStyle=O;x.lineWidth=8;x.lineCap='round';x.shadowColor='rgba(255,74,28,.75)';x.shadowBlur=26;x.beginPath();x.arc(CX,CY,R,-Math.PI/2,-Math.PI/2+Math.min(a,TAU-1e-4));if(a>=TAU-.001)x.closePath();x.stroke();x.restore()}
 // services
 const all=g(t,ALL,ALL+.12);SV.forEach((l,i)=>{const T=TS[i]+.17;if(t<T)return;const[ax,ay]=AT[i],X=CX+ax,Y=CY+ay,q=t-T,nx=TS[i+1]+.17,dim=i<6||t>TS[7]?mix(1,.32,sm(g(t,nx,nx+.18))):1,o=Math.max(dim,all),pu=all>0&&t<ALL+.4?1+.12*Math.sin(Math.PI*g(t,ALL,ALL+.4)):1,k=bk(g(q,0,.26))*pu;x.save();x.globalAlpha=o;x.translate(X,Y);x.save();x.scale(k,k);x.strokeStyle=x.fillStyle=O;IC[i]();x.restore();
  const L=l.split('|'),n=Math.floor(g(q,.1,.32)*(l.length+.99));let c=0;L.forEach((w,j)=>{const m=cl(n-c,0,w.length);c+=w.length+1;if(!m)return;const z=27,ls=.13,full=wid(w,z,'H7',ls)-ls*z;txt(w.slice(0,m),-full/2,92+j*35,z,B,'H7',ls,'left')});x.restore();
  const r=g(q,.02,.5);if(r>0&&r<1){x.strokeStyle=O;x.globalAlpha=(1-r)*.75;x.lineWidth=4;x.beginPath();x.arc(X,Y,20+ex(r)*84,0,TAU);x.stroke();x.globalAlpha=1}});
 for(const o of[0,.09]){const r=g(t,ALL+o,ALL+o+.6);if(r>0&&r<1){x.strokeStyle=O;x.globalAlpha=(1-r)*.6;x.lineWidth=4;x.beginPath();x.arc(CX,CY,R+ex(r)*210,0,TAU);x.stroke();x.globalAlpha=1}}
 // hands. the short one ends in the cursor of the logo
 const hl=ex(g(t,.5,.75)),sh=ex(g(t,.36,.6));if(sh>0){x.save();x.translate(CX,CY);x.save();x.rotate(kick(t));bar(0,mix(-R,-422,hl),13,O);x.fillStyle=O;x.beginPath();x.moveTo(0,-R-72);x.lineTo(20,-R-22);x.lineTo(0,-R+8);x.lineTo(-20,-R-22);x.closePath();x.fill();x.restore();
  x.save();x.rotate(a);bar(0,-112*sh,12,'#fff');x.translate(0,-182*sh);x.rotate(.415);x.scale(.86*sh,.86*sh);x.lineWidth=12;x.lineJoin='round';x.strokeStyle='#171718';x.stroke(CU);x.fillStyle='#fff';x.fill(CU);x.restore();
  x.fillStyle='#171718';x.strokeStyle=O;x.lineWidth=6;x.beginPath();x.arc(0,0,25*bk(g(t,.36,.6)),0,TAU);x.fill();x.stroke();x.restore()}x.restore()}
// the work: the hand goes round once for each site
const WK=[['navarro_h',30,'CARTER STUDIO','PHOTOGRAPHY',150,232,272],['slice_h',0,'SLICE TOWN','RESTAURANT',156,330,286],['barbor_h',30,'BARBOR','BARBERSHOP',150,322,262],['scoop_h',43,'SCOOP','FASHION SHOP',184,326,205],['kringle_h',0,'KRINGLE','CREATIVE STUDIO',146,190,226],['sarsif_h',0,'SARSIF FOOD','STREET FOOD',150,214,206]],PC=[],Q=430,QY=1000;
const face=(k,age)=>{const z=1.07-.07*ex(age/.7);x.drawImage(PC[k],CX-Q*z,QY-Q*z,2*Q*z,2*Q*z)};
function work(t){const A=g(t,G0+.29,G0+.36);if(A<=0)return;x.save();x.globalAlpha=A;x.drawImage(BD,0,0);head(228,B,O,O);
 const i=Math.max(0,Math.min(WK.length-1,Math.floor((t-W0)/WD))),q=t-W0-i*WD,v=cl(q/.4),w=v<.5?2*v*v:1-2*(1-v)*(1-v),an=w*TAU;
 x.save();x.beginPath();x.arc(CX,QY,Q,0,TAU);x.clip();x.fillStyle='#111112';x.fillRect(0,QY-Q,W,2*Q);if(i>0)face(i-1,9);if(an>0){x.save();x.beginPath();x.moveTo(CX,QY);x.arc(CX,QY,Q+9,-Math.PI/2,-Math.PI/2+an);x.closePath();x.clip();face(i,q);x.restore()}
 x.strokeStyle='#fff';for(let k=0;k<12;k++){x.save();x.translate(CX,QY);x.rotate(k*TAU/12);x.globalAlpha=A*.7;x.lineWidth=6;x.beginPath();x.moveTo(0,-Q+22);x.lineTo(0,-Q+58);x.stroke();x.restore()}x.restore();
 x.save();x.strokeStyle=O;x.lineWidth=14;x.shadowColor='rgba(255,74,28,.7)';x.shadowBlur=30;x.beginPath();x.arc(CX,QY,Q,0,TAU);x.stroke();x.restore();
 x.save();x.translate(CX,QY);x.rotate(an);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=22;bar(0,-250,17,'#fff');x.shadowBlur=0;x.translate(0,-372);x.rotate(.415);x.scale(1.5,1.5);x.lineWidth=10;x.lineJoin='round';x.strokeStyle='#171718';x.stroke(CU);x.fillStyle='#fff';x.fill(CU);x.restore();x.fillStyle='#171718';x.strokeStyle=O;x.lineWidth=9;x.beginPath();x.arc(CX,QY,36,0,TAU);x.fill();x.stroke();
 const k=WK[i],zz=Math.min(150,820/(wid(k[2],100,'H9',-.01)/100));if(q>.02){const u=ex(g(q,.02,.24)),s=mix(1.35,1,u);x.globalAlpha=A*cl(u*2);x.save();x.translate(540,430);x.scale(s,s);txt(k[3],0,-83,38,B,'H7',.24);txt(k[2],0,.36*zz,zz,O,'H9',-.01);x.restore()}x.restore()}
// end card
const slam=(t,a,f,X,Y)=>{const u=g(t,a,a+.2);if(u<=0)return;const s=mix(1.75,1,ex(u));x.save();x.globalAlpha=cl(u*4);x.translate(X,Y);x.scale(s,s);f();x.restore()};
const Z1=fit=>fit;let S1,S2,S3;function sizes(){const f=(s,w,ls)=>w/(wid(s,100,'H9',ls)/100);S1=f('DON\u2019T MAKE',800,-.02);S2=f('CLIENTS',800,-.02);S3=f('WAIT.',690,-.01)}
function card(t){x.drawImage(BO,0,0);const e=13.84,z=1+.012*g(t,e,DUR);x.save();x.translate(540,960);x.scale(z,z);x.translate(-540,-960);
 const c=.715,h1=S1*c,h2=S2*c,h3=S3*c,G=38,P=40;let y=560;const y1=y+h1,y2=y1+G+h2,bt=y2+G,bh=h3+P*2,y3=bt+P+h3;
 x.globalAlpha=ex(g(t,e,e+.3));head(430-30*(1-ex(g(t,e,e+.35))),I,B,I);x.globalAlpha=1;
 slam(t,e,()=>txt('DON\u2019T MAKE',0,h1/2,S1,I,'H9',-.02),540,y1-h1/2);slam(t,e+.17,()=>txt('CLIENTS',0,h2/2,S2,I,'H9',-.02),540,y2-h2/2);
 const b=ex(g(t,e+.36,e+.62));if(b>0){x.fillStyle=I;x.beginPath();x.roundRect(540-405*b,bt,810*b,bh,34);x.save();x.fill();x.clip();if(t>e+.42)slam(t,e+.42,()=>txt('WAIT.',0,h3/2,S3,O,'H9',-.01),540,y3-h3/2);x.restore()}
 const p=t-(e+.85);if(p>0){const u=ex(g(p,0,.3)),py=bt+bh+118,w=mix(20,430,u),h=mix(8,92,ex(g(p,.05,.35)));const T=e+2.0,pr=t>T?Math.exp(-(t-T)*9)*Math.min(1,(t-T)*40):0;x.save();x.translate(540,py);x.scale(1-.06*pr,1-.06*pr);x.fillStyle=I;x.beginPath();x.roundRect(-w/2,-h/2,w,h,h/2);x.fill();const s='COMMENT SITE',n=Math.floor(g(p,.15,.45)*12.99),f=wid(s,34,'H7',.1);txt(s.slice(0,n),-f/2,12,34,B,'H7',.1,'left');x.restore();
  const cu=ex(g(t,T-.55,T-.1));if(cu>0){const X=mix(1120,690,cu),Y=mix(py+420,py+14,cu);const r=g(t,T,T+.35);if(r>0&&r<1){x.strokeStyle=I;x.lineWidth=9*(1-r);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,r0=40+ex(r)*46,r1=r0+34*(1-r);x.beginPath();x.moveTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0);x.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);x.stroke()}}x.save();x.translate(X,Y);x.scale(1.25*(1-.15*pr),1.25*(1-.15*pr));x.lineJoin='round';x.lineWidth=13;x.strokeStyle=I;x.stroke(CU);x.fillStyle='#fff';x.fill(CU);x.restore()}}x.restore()}
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const r=t<FL?0:Math.pow(g(t,FL,FL+.27),2.2)*1300;if(r<1250){x.drawImage(BD,0,0);if(t<G0+.4)clock(t);work(t)}if(r>=1250)card(t);else if(r>0){x.save();x.shadowColor=O;x.shadowBlur=70;x.fillStyle=O;x.beginPath();x.arc(CX,QY,r,0,TAU);x.fill();x.restore();x.save();x.beginPath();x.arc(CX,QY,r,0,TAU);x.clip();x.drawImage(BO,0,0);x.restore()}};
const N=W*H,GR=new Int8Array(N);{let s=7;for(let i=0;i<N;i++){s=(s*1103515245+12345)&0x7fffffff;GR[i]=(s>>16)%7-3}}const acc=new Uint32Array(N*4);
window.seek=async(t,n)=>{acc.fill(0);for(let i=0;i<n;i++){frame(cl(t+((i+.5)/n-.5)/FPS*.95,0,DUR));const d=x.getImageData(0,0,W,H).data;for(let k=0;k<d.length;k++)acc[k]+=d[k]}const o=x.createImageData(W,H),q=o.data,off=(Math.round(t*FPS)*7919)%N;for(let k=0,p=0;p<N;p++,k+=4){const e=GR[(p+off)%N]*.6;q[k]=acc[k]/n+e;q[k+1]=acc[k+1]/n+e;q[k+2]=acc[k+2]/n+e;q[k+3]=255}x.setTransform(1,0,0,1,0,0);x.putImageData(o,0,0);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)),v=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
(async()=>{await document.fonts.load('40px H9');await document.fonts.load('40px H7');sizes();for(const k of WK){const m=new Image();m.src=`f/${k[0]}/${String(k[1]).padStart(3,'0')}.jpg`;await m.decode();const f=m.width/300,c=document.createElement('canvas');c.width=c.height=900;const y=c.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(m,(k[4]-k[6]/2)*f,(k[5]-k[6]/2)*f,k[6]*f,k[6]*f,0,0,900,900);PC.push(c)}window.ready=1})();
