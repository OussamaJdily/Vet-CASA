// one night. the moon is the clock, the building is full of browser windows. one camera
const W=1080,H=1920,cv=document.getElementById('c'),FPS=60,DUR=34,O='#FF4A1C',I='#0E0E0F',B='#ECE9E2',TAU=Math.PI*2;let x=cv.getContext('2d',{willReadFrequently:true});const main=x;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,ex=u=>{u=cl(u);return u>=1?1:1-Math.pow(2,-10*u)},sm=u=>{u=cl(u);return u*u*(3-2*u)},io=u=>{u=cl(u);return u<.5?4*u**3:1-4*(1-u)**3},bk=u=>{u=cl(u)-1;return 1+2.7*u*u*u+1.7*u*u};
const p2=s=>new Path2D(s),WF=p2(BP.w),WN=p2(BP.win),NM=p2(BP.name),EY=p2(BP.eye),CU=new Path2D();CU.addPath(p2(BP.win.match(/M[^M]+/g)[2]),new DOMMatrix([1/.72,0,0,1/.72,-134/.72,-312/.72]));
const txt=(s,X,Y,z,c,al='left',f='H7',ls=-.045)=>{x.font=`${z}px ${f}`;x.letterSpacing=ls*z+'px';x.textAlign=al;x.fillStyle=c;x.fillText(s,X+(al=='center'?ls*z/2:0),Y)},wid=(s,z,f='H7',ls=-.045)=>{x.font=`${z}px ${f}`;x.letterSpacing=ls*z+'px';return x.measureText(s).width};
const rise=(s,X,Y,z,c,t,a,b=99,al='left')=>{if(t<a||t>=b)return;x.save();x.beginPath();x.rect(-50,Y-z*.86,W+100,z*1.14);x.clip();const o=sm(g(t,b-.22,b));txt(s,X,Y+(a<0?0:(1-ex(g(t,a,a+.5)))*z*1.14)-o*z*1.2,z,c,al);x.restore()};
const R=(X,Y,w,h,c)=>{x.fillStyle=c;x.fillRect(X,Y,w,h)},RR=(X,Y,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()};
const cur=(X,Y,s,pr=0)=>{x.save();x.translate(X,Y);x.scale(s*(1-.16*pr),s*(1-.16*pr));x.lineJoin='round';x.lineWidth=13;x.strokeStyle=I;x.stroke(CU);x.fillStyle='#fff';x.fill(CU);x.restore()};
const ring=(X,Y,q,c,k=1)=>{if(q<0||q>.35)return;const r=q/.35;x.strokeStyle=c;x.lineWidth=11*(1-r)*k;for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,r0=(44+ex(r)*56)*k,r1=r0+40*(1-r)*k;x.beginPath();x.moveTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0);x.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);x.stroke()}};
// ---- the world. ground is y=0, up is minus
const RF=-4300,PX=300,PY=400,WW=216,WH=330,ROWS=8,wx=c=>c*PX-WW/2,wy=r=>RF+150+r*PY;
const ST=[['slice_h',0,1,21+40/60,'someone wants pizza.','New order',-.3,0],['scoop_h',-1,2,23.25,'someone wants a new look.','New order',0,14],['barbor_h',1,4,25.5,'someone wants a haircut.','New booking',0,14],['navarro_h',-2,5,27+5/60,'someone needs photos.','New message',0,0],['kringle_h',0,6,28+50/60,'someone needs a brand.','New message',0,0],['sarsif_h',2,3,30+20/60,'someone is hungry again.','New order',0,4]],S0=7,SD=2,NS=6,SE=S0+SD*NS;
const M0=20.1,MD=.52,M1=M0+MD*6,DW=23.85,E0=28.8,MS=['navarro_d','slice_d','barbor_d','scoop_d','kringle2_d','sarsif3_d'],MF=[0,0,33,0,0,40];
// real footage of the real sites. frames are asked for while drawing and loaded before the picture is kept
const IMG={};let USED=new Set();const ky=(n,i)=>`f/${n}/${String(i).padStart(3,'0')}.jpg`;
let PICK={};const live=(n,f,dx,dy,dw,dh)=>{const M=n.endsWith('_d')?71:43,i=PICK[n]??=Math.round(cl(f,0,M)),q=ky(n,i);USED.add(q);const m=IMG[q];if(m)x.drawImage(m,dx,dy,dw,dh??dw*m.height/m.width)};
const need=async t=>{for(let n=0;n<3;n++){USED=new Set();for(const d of[-.008,-.004,0,.004,.008]){PICK={};frame(cl(t+d,0,DUR))}PICK={};const L=[...USED].filter(k=>!IMG[k]);if(!L.length)return;if(Object.keys(IMG).length>70)for(const k in IMG)if(!USED.has(k))delete IMG[k];await Promise.all(L.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))}};
const IM={},TH={};let sd=9;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const CELL=[];for(let r=0;r<ROWS;r++)for(let c=-2;c<=2;c++){const s=ST.findIndex(k=>k[1]==c&&k[2]==r);CELL.push({c,r,s,on:s>=0?S0+s*SD-.1:2.2+rnd()*19,th:rnd()<.5?Math.floor(rnd()*6):-1,k:Math.floor(rnd()*3)})}
const page=(k,w,h)=>{const r=(a,b,c,d,f)=>R(a*w,b*h,c*w,d*h,f),a='#C9C5BB',b='#D8D4CA';R(0,0,w,h,B);r(.08,.06,.3,.03,a);if(k==0){r(.08,.14,.84,.4,b);r(.08,.6,.7,.04,a);r(.08,.67,.5,.04,a);r(.08,.78,.34,.08,O)}else if(k==1){for(let i=0;i<4;i++)r(.08+(i%2)*.44,.14+(i>>1)*.4,.4,.35,b)}else{r(.2,.16,.6,.05,a);r(.28,.24,.44,.05,a);r(.34,.34,.32,.07,O);r(.08,.48,.84,.46,b)}};
const BAR=26;
function windowAt(c,t,s){const X=wx(c.c),Y=wy(c.r),lit=ex(g(t,c.on,c.on+.18));R(X-7,Y-7,WW+14,WH+14,'#111112');R(X-14,Y+WH+7,WW+28,9,'#2a2a2d');if(lit<=0){R(X,Y,WW,WH,'#232325');R(X,Y+WH*.5-3,WW,6,'#18181a');R(X+WW/2-3,Y,6,WH,'#18181a');return}
 x.save();x.beginPath();x.rect(X,Y,WW,WH);x.clip();x.translate(X,Y+BAR);const h=WH-BAR;if(c.s>=0){const k=ST[c.s],q=t-S0-c.s*SD;if(s>.5)live(k[0],k[7]+(43-k[7])*cl((q-.35)/1.35),0,k[6]*WW,WW);else{const m=TH[k[0]+(q>1?'z':'')];x.drawImage(m,0,k[6]*WW,WW,WW*m.height/m.width)}}else if(c.th>=0){const m=TH[ST[c.th][0]];x.drawImage(m,0,0,WW,WW*m.height/m.width)}else page(c.k,WW,h);x.restore();
 R(X,Y,WW,BAR,O);for(let i=0;i<3;i++)R(X+9+i*13,Y+9,8,8,I);if(lit<1){x.globalAlpha=1-lit;R(X,Y,WW,WH,'#232325');x.globalAlpha=1}
 if(c.s>=0){const q=t-S0-c.s*SD;const px=X+WW*.56,py=Y+WH*.55,u=ex(g(q,.75,1.3));if(q>.7&&q<9){const pr=q>1.3?Math.exp(-(q-1.3)*12):0;if(s>1.4){ring(px,py,q-1.3,'#fff',.27);cur(mix(X+WW*1.25,px,u),mix(Y+WH*1.02,py,u),.33,pr)}}
  const k=bk(g(q,1.4,1.65));if(q>1.4&&s>.5){x.save();x.translate(X+WW/2,Y+WH-32);x.scale(k,k);const z=17,w=wid(ST[c.s][5],z)+34;RR(-w/2-14,-19,w+28,38,8,I);R(-w/2-2,-6,12,12,O);txt(ST[c.s][5],-w/2+22,6,z,B);x.restore()}}}
const SH=[-540,-1000];
const GL=document.createElement('canvas');GL.width=GL.height=256;{const y=GL.getContext('2d'),q=y.createRadialGradient(128,128,20,128,128,128);q.addColorStop(0,'rgba(255,150,90,.2)');q.addColorStop(1,'rgba(255,120,60,0)');y.fillStyle=q;y.fillRect(0,0,256,256)}
function shop(t,open){ // open 0..1 shutter up
 const lit=t<1.0||t>25;R(-560,-1010,1120,1010,'#1d1d1f');
 // sign
 R(-470,-960,940,150,I);txt('YOUR SHOP',0,-852,96,lit?B:'#3a3a3d','center','H9',.02);
 // inside
 x.save();x.beginPath();x.rect(-470,-640,940,640);x.clip();R(-470,-640,940,640,lit?B:'#151516');if(lit){R(-470,-170,940,170,'#D8D4CA');for(let i=0;i<3;i++)R(-400+i*285,-496,230,14,'#C9C5BB');for(let i=0;i<9;i++)R(-385+i*95,-496-[70,48,84][i%3],56,[70,48,84][i%3],i%4==1?O:'#B9B4A9');
}
 if(t<25)R(-200,-640,14,640,'#1d1d1f');if(t<25)R(186,-640,14,640,'#1d1d1f');
  if(t>25)ST.forEach((k,i)=>{const a=26.95+i*.12,u=bk(g(t,a,a+.24));if(t<a)return;x.save();x.translate([-304,0,304,-304,0,304][i],[-385,-385,-385,-265,-265,-265][i]);x.scale(u,u);RR(-142,-46,284,92,14,I);R(-120,-13,26,26,O);txt(k[5],-78,11,33,B);x.restore()})
 // shutter
 const h=640*(1-open);if(h>1){R(-470,-640,940,h,'#39393c');for(let y=-640+h-4;y>-640;y-=40)R(-470,y-6,940,7,'#262628');R(-470,-640+h-22,940,22,'#55555a')}x.restore();
 if(lit)R(-470,-662,940,24,open<.999?'#39393c':B);
 // awning
 const n=10,w=1040/n;for(let i=0;i<n;i++){x.fillStyle=lit?(i%2?B:O):(i%2?'#4a4947':'#5e2415');x.beginPath();x.moveTo(-520+i*w,-800);x.lineTo(-520+(i+1)*w,-800);x.lineTo(-520+(i+1)*w,-655);x.arc(-520+(i+.5)*w,-655,w/2,0,Math.PI);x.closePath();x.fill()}R(-520,-812,1040,14,I)}
const HR=(t)=>{let h=mix(20,ST[0][3],sm(g(t,4.5,6.9)));ST.forEach((k,i)=>{if(i){const a=S0+i*SD;h=t>a?mix(ST[i-1][3],k[3],sm(g(t,a,a+.7))):h}});return t>SE?mix(ST[5][3],32,sm(g(t,SE+.3,DW+1))):h};
const MR=500,MY=RF-800;
function moon(t){x.save();x.translate(0,MY);const gl=x.createRadialGradient(0,0,MR*.9,0,0,MR*1.75);gl.addColorStop(0,'rgba(236,233,226,.2)');gl.addColorStop(1,'rgba(236,233,226,0)');x.fillStyle=gl;x.fillRect(-MR*2,-MR*2,MR*4,MR*4);x.fillStyle=B;x.beginPath();x.arc(0,0,MR,0,TAU);x.fill();
 const on=t>M0&&t<M1+.6,mi=Math.min(5,Math.floor((t-M0)/MD+1e-6)),mq=t-M0-mi*MD,sa=cl(mq/.34),swp=mi>5?1:(sa<.5?4*sa**3:1-4*(1-sa)**3);
 if(on){const pic=(i,a0,a1)=>{if(i<0||a1<=a0)return;x.save();x.beginPath();x.moveTo(0,0);x.arc(0,0,MR,a0*TAU-Math.PI/2,a1*TAU-Math.PI/2);x.closePath();x.clip();const h=MR*2.04,w=h*1.6;live(MS[i],MF[i]+(t-M0-i*MD)*12,-w/2-(i==1?0:0),-h/2,w,h);x.restore()};if(t<M1){pic(mi-1,swp,1);pic(mi,0,swp)}else{const o=sm(g(t,M1+.2,M1+.6));x.save();x.globalAlpha=1-o;pic(5,0,.99999);x.restore()}x.strokeStyle=O;x.lineWidth=16;x.beginPath();x.arc(0,0,MR,0,TAU);x.stroke()}
 for(let i=0;i<60;i++){x.save();x.rotate(i*TAU/60);R(i%5?-2:-6,-MR+26,i%5?4:12,i%5?20:58,on&&t<M1+.4?(i%5?'rgba(255,255,255,.6)':'#fff'):i%5?'#A9A59B':I);x.restore()}
 const h=HR(t);const hand=(a,l,w,c)=>{x.save();x.rotate(a);x.lineCap='round';x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(0,50);x.lineTo(0,-l);x.stroke();x.restore()};if(on&&t<M1){x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=24;hand(swp*TAU,MR-60,18,'#fff');x.shadowBlur=0}else{hand(h/12*TAU,235,28,I);hand(h*TAU,380,15,O)}x.fillStyle=I;x.beginPath();x.arc(0,0,30,0,TAU);x.fill();x.fillStyle=O;x.beginPath();x.arc(0,0,12,0,TAU);x.fill();x.restore();
 // the wolf on the roof
 const s=1.62;x.save();x.translate(-205*s,RF-400*s);x.scale(s,s);if(t>M0-.3&&t<M1+.6){x.globalAlpha=Math.min(g(t,M0-.3,M0),1-g(t,M1+.2,M1+.6));x.strokeStyle=O;x.lineWidth=7;x.lineJoin='round';x.stroke(WF);x.globalAlpha=1}x.fillStyle=I;x.fill(WF);x.fill(EY);const o=ex(g(t,3.65,3.95))*(1-Math.max(0,1-Math.abs(t-5.4)/.09));x.save();x.translate(0,166);x.transform(1,-.09*(1-o),0,Math.max(.05,o),0,0);x.translate(0,-166);x.fillStyle=t<3.65?'#2a2a2c':O;x.fill(EY);x.restore();x.fillStyle=t>DW+.52?B:O;x.fill(WN);x.restore()}
const TW=[];for(let i=0;i<16;i++){const L=i%2?1:-1,X=L*(900+rnd()*2300),w=300+rnd()*320,h=900+rnd()*1900,p=[];for(let a=0;a<w/70-1;a++)for(let b=0;b<h/90-2;b++)if(rnd()<.13)p.push([a,b]);TW.push([X,w,h,p])}
const sky=(k,dawn)=>{for(const[X,w,h,p]of TW){const px=X+k[0]*.35;R(px-w/2,-h+k[1]*.0,w,h+20,dawn>.5?'#C43512':'#141416');if(dawn<=.5)for(const[a,b]of p)R(px-w/2+28+a*70,-h+40+b*90,26,38,'#4a2a1e')}};
const STAR=[];for(let i=0;i<150;i++)STAR.push([rnd()*3600-1800,-rnd()*7400,2+rnd()*4]);
// ---- camera: [x,y,scale] of the point in the middle of the screen
const cw=i=>{const k=ST[i],s=900/WW;return[wx(k[1])+WW/2,wy(k[2])+(960-452)/s,s]},SHOP=[0,-640,1],MOON=[0,MY+170,1],FULL=[0,-3375,.235],MOON2=[0,MY-40,1],CLOSE=[0,MY-60,1.0],go=(a,b,u,dip=0)=>{const s=a[2]*Math.pow(b[2]/a[2],u)*(1-dip*Math.sin(Math.PI*u));let f=u;if(!dip&&Math.abs(Math.log(b[2]/a[2]))>.01){const q=a[2]*Math.pow(b[2]/a[2],u);f=(1/q-1/a[2])/(1/b[2]-1/a[2])}return[mix(a[0],b[0],f),mix(a[1],b[1],f),s]};
const DOOR=[0,-310,3.4];
function cam(t){if(t<2)return[SHOP[0],SHOP[1],1+.02*g(t,0,2)];if(t<6.2)return go([0,-640,1.02],MOON,io(g(t,2,3.6)));if(t<S0+.7)return go(MOON,cw(0),io(g(t,6.2,S0+.7)));for(let i=1;i<NS;i++)if(t<S0+i*SD+.7)return go(cw(i-1),cw(i),io(g(t,S0+i*SD,S0+i*SD+.7)),.66);if(t<M1+.05){const c=go(cw(5),MOON2,io(g(t,SE,M0+.15)));c[2]*=1+.03*g(t,M0,M1);return c}if(t<25.15)return go([MOON2[0],MOON2[1],1.03],FULL,io(g(t,M1+.05,M1+1.35)));if(t<28.2)return go(FULL,SHOP,io(g(t,25.15,26.45)));return go(SHOP,DOOR,Math.pow(g(t,28.2,E0),2.2))}
const vis=(k,X,Y,w,h)=>{const a=540+(X-k[0])*k[2],b=960+(Y-k[1])*k[2];return a<W&&b<H&&a+w*k[2]>0&&b+h*k[2]>0};
function world(t){const k=cam(t),dawn=g(t,DW-.1,DW+1.1),night=t>=1.0;const hit=(t>1?Math.exp(-(t-1)*11)*Math.sin((t-1)*70)*14:0);
 x.fillStyle=night?I:O;x.fillRect(0,0,W,H);x.save();x.translate(540,960+hit);{let ro=0;for(let i=1;i<NS;i++)ro+=Math.sin(Math.PI*g(t,S0+i*SD,S0+i*SD+.7))*(ST[i][1]>ST[i-1][1]?-.045:.045);x.rotate(ro)}x.scale(k[2],k[2]);x.translate(-k[0],-k[1]);
 if(night)for(const s of STAR){if(vis(k,s[0],s[1],9,9))R(s[0],s[1],s[2]/Math.min(1,k[2]*1.6),s[2]/Math.min(1,k[2]*1.6),'rgba(236,233,226,.55)')}
 if(dawn>0){const y=-7800*io(dawn);R(-4000,y,8000,-y+1500,O)}
 sky(k,dawn);if(k[1]<RF+2600&&k[2]<9)moon(t);
 R(-5000,0,10000,3000,'#070708');{const q=x.createLinearGradient(-780,0,780,0);q.addColorStop(0,'#101012');q.addColorStop(.5,'#1d1d20');q.addColorStop(1,'#101012');R(-780,RF,1560,-RF,q)};R(-810,RF-26,1620,40,'#19191b');R(-780,-1060,1560,16,'#111112');
 x.save();x.globalCompositeOperation='lighter';for(const c of CELL){const l=ex(g(t,c.on,c.on+.3));if(l>0&&vis(k,wx(c.c)-150,wy(c.r)-150,WW+300,WH+300)){x.globalAlpha=l*(1-dawn);x.drawImage(GL,wx(c.c)-170,wy(c.r)-170,WW+340,WH+340)}}x.restore();
 for(const c of CELL)if(vis(k,wx(c.c),wy(c.r),WW,WH))windowAt(c,t,k[2]);
 if(vis(k,-560,-1010,1120,1010)){const d=g(t,.72,1.0),up=io(g(t,26.35,26.95));shop(t,t<20?1-d*d:up);const op=t<20?1-d*d:up;if(op>.02&&(t<1||t>25)){const q=x.createLinearGradient(0,0,0,560);q.addColorStop(0,'rgba(255,190,150,.30)');q.addColorStop(1,'rgba(255,190,150,0)');x.fillStyle=q;x.beginPath();x.moveTo(-470,0);x.lineTo(470,0);x.lineTo(470+330*op,560*op);x.lineTo(-470-330*op,560*op);x.closePath();x.fill()}}
 x.restore();return k}
const clockTxt=(h,X,Y,z,c)=>{const m=Math.floor(h*60+1e-6)%1440,s=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');const p=z*.6,cw=z*.3;let a=X;for(const ch of s){const w=ch==':'?cw:p;x.font=`${z}px H7`;x.letterSpacing='0px';x.textAlign='center';x.fillStyle=c;x.fillText(ch,a+w/2,Y-(ch==':'?z*.08:0));a+=w}};
const dial=h=>{x.save();x.translate(888,236);x.fillStyle=B;x.beginPath();x.arc(0,0,100,0,TAU);x.fill();for(let i=0;i<12;i++){x.save();x.rotate(i*TAU/12);R(-3,-90,6,16,I);x.restore()}const L=(a,l,w,c)=>{x.save();x.rotate(a);x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(0,8);x.lineTo(0,-l);x.stroke();x.restore()};L(h/12*TAU,46,11,I);L(h*TAU,72,7,O);x.fillStyle=I;x.beginPath();x.arc(0,0,10,0,TAU);x.fill();x.restore()};
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;if(t<E0)world(t);
 if(t<2.3){rise('You close at 8.',84,262,140,B,t,-1,2.2)}
 rise('Your clients don\u2019t.',540,212,116,B,t,3.75,6.35,'center');
 if(t>S0-.1&&t<SE+.3){const a=ex(g(t,S0-.1,S0+.35)),o=sm(g(t,SE,SE+.25));x.save();x.beginPath();x.rect(0,0,W,440);x.clip();x.save();x.translate(0,-(1-a+o)*460);R(0,0,W,440,I);clockTxt(HR(t),76,316,210,B);dial(HR(t));x.restore();ST.forEach((k,i)=>rise(k[4],90,398,62,O,t,S0+i*SD+.4,S0+(i+1)*SD+.02));x.restore()}
 rise('Your website',84,250,140,B,t,M0-.2,25.2);rise('never closed.',84,394,140,t<DW+.62?O:I,t,M0+.35,25.2);
 if(t>26.4&&t<E0-.1){const a=ex(g(t,26.45,26.8)),o=Math.pow(g(t,28.2,28.5),2);x.save();x.translate(0,-(1-a+o)*460);R(0,0,W,440,I);clockTxt(32,76,316,210,B);dial(32);rise('good morning. look who came.',90,398,62,O,t,26.8,99);x.restore()}
 if(t>E0-.2&&t<E0){x.globalAlpha=g(t,E0-.2,E0-.02);R(0,0,W,H,B);x.globalAlpha=1}
 if(t>=E0)end(t)};
function end(t){const q=t-E0;R(0,0,W,H,B);const s=2.0,u=1-ex(g(q,-.1,.45));x.save();x.translate(540-205*s,250+u*260);x.scale(s,s);x.fillStyle=I;x.fill(WF);const k=q>.5?Math.exp(-(q-.5)*11)*Math.cos((q-.5)*46):0;x.translate(152,400);x.scale(1+.05*k,1-.07*k);x.translate(-152,-400);if(q>.45){x.fillStyle=O;x.fill(WN)}x.restore();
 const nk=800/(BP.nb[2]-BP.nb[0]),n=ex(g(q,.6,1.0));x.save();x.beginPath();x.rect(0,1105,W,150);x.clip();x.translate(540-400-BP.nb[0]*nk,1220+(1-n)*150);x.scale(nk,nk);x.fillStyle=I;x.fill(NM);x.restore();
 rise('Websites that stay awake.',540,1312,58,O,q,1.1,99,'center');
 rise('Websites \u00b7 Online shops \u00b7 SEO \u00b7 Branding',540,1386,38,'#77736A',q,1.6,99,'center');
 const c=ex(g(q,2.1,2.4));if(c>0){const pr=q>3?Math.exp(-(q-3)*10):0;x.save();x.translate(540,1510);x.scale(c*(1-.05*pr),1-.05*pr);RR(-280,-66,560,132,16,I);txt('comment SITE',0,24,70,B,'center');x.restore();const m=ex(g(q,2.45,2.95));if(q>2.45){ring(762,1548,q-3,O,1);cur(mix(1150,762,m),mix(1900,1548,m),1.35,pr)}}}
const N=W*H,GR=new Int8Array(N);{let s=7;for(let i=0;i<N;i++){s=(s*1103515245+12345)&0x7fffffff;GR[i]=(s>>16)%7-3}}const acc=new Uint32Array(N*4);const CUT=[1.0,E0];
window.seek=async(t,n)=>{await need(t);acc.fill(0);for(let i=0;i<n;i++){let q=t+((i+.5)/n-.5)/FPS*.95;for(const c of CUT)if((q<c)!=(t+1e-6<c))q=t+1e-6;frame(cl(q,0,DUR));const d=x.getImageData(0,0,W,H).data;for(let k=0;k<d.length;k++)acc[k]+=d[k]}const o=x.createImageData(W,H),q=o.data,off=(Math.round(t*FPS)*7919)%N;for(let k=0,p=0;p<N;p++,k+=4){const e=GR[(p+off)%N]*.6;q[k]=acc[k]/n+e;q[k+1]=acc[k+1]/n+e;q[k+2]=acc[k+2]/n+e;q[k+3]=255}x.setTransform(1,0,0,1,0,0);x.putImageData(o,0,0);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)),v=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
(async()=>{await document.fonts.load('40px H9');await document.fonts.load('40px H7');for(const k of ST)for(const z of['','z']){const m=new Image();m.src=`f/${k[0]}/${z?'043':String(k[7]).padStart(3,'0')}.jpg`;await m.decode();const c=document.createElement('canvas');c.width=300;c.height=Math.round(300*m.height/m.width);const y=c.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(m,0,0,c.width,c.height);TH[k[0]+z]=c}window.ready=1})();