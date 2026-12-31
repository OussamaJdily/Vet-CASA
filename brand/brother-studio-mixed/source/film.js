const K='#0E0E0F',O='#FF4A1C',B='#ECE9E2',A=window.P,pp={};
for(const k in A)if(typeof A[k]=='string')pp[k]=new Path2D(A[k]);
const L=A.letters.map(l=>({...l,p:new Path2D(l.d)})),ST=A.stu.map(d=>new Path2D(d));
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,pr=(t,a,b)=>cl((t-a)/(b-a)),lp=(a,b,u)=>a+(b-a)*u;
const oE=u=>u>=1?1:1-2**(-10*u),oC=u=>1-(1-u)**3,ioC=u=>u<.5?4*u**3:1-(-2*u+2)**3/2,iQ=u=>u*u;
const sp=(t,f=15,d=8)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(f*t);           // spring 0..1
const wob=(t,f,d)=>t<=0?0:Math.exp(-d*t)*Math.sin(f*t);
let W,Hh,cv,cx,la,lx,lb,ly,ALPHA=0,k0,mode;
window.setup=(w,h,alpha)=>{W=w;Hh=h;ALPHA=alpha;const m=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};[cv,cx]=m();[la,lx]=m();[lb,ly]=m();
 k0=w>h?h*.70/467:w==h?w*.8/A.WW:w*.83/A.WW};
const CLICK=.72,LAND=2.42,HOP=3.98,END=7;
const CP=[A.HX+14,96];                                                    // first click: foot of the H
// a stage in logo units
function stage(c,t){const z=k0*(1+.045*(1-oC(pr(t,.9,5.2))))*(1+.018*wob(t-LAND,26,9)+.007*wob(t-HOP,30,10));
 c.setTransform(z,0,0,z,W/2-A.WW/2*z,Hh/2-(-299+167)/2*z);return z}
function dash(c,path,len,u,w,cap){c.lineWidth=w;c.lineCap=cap;c.lineJoin='round';c.setLineDash([len*u,9999]);c.stroke(path);c.setLineDash([])}
function cursorPos(t){ // two flights
 if(t<1.4){const u=oE(pr(t,.0,.62));return[lp(760,CP[0],u)+90*Math.sin(u*3.14)*.6,lp(330,CP[1],u)-70*Math.sin(u*3.14),1.5]}
 const u=ioC(pr(t,3.3,HOP-.04));const x0=-60,y0=-330,x1=A.CX,y1=A.CY;return[lp(x0,x1,u)+Math.sin(u*3.14)*110,lp(y0,y1,u)-Math.sin(u*3.14)*70,lp(1.7,1,u)]}
function ripple(t,x){const d=Math.abs(x-(A.HX+60))/420;return wob(t-LAND-d*.16,24,8)*lp(13,5,cl(d))}
function art(t){
 lx.setTransform(1,0,0,1,0,0);lx.clearRect(0,0,W,Hh);const z=stage(lx,t);
 // ---- wolf
 const fall=pr(t,2.08,LAND);
 if(t>2.08){lx.save();
  const y=-(1-iQ(fall))*760,sq=t<LAND?-.10*fall:.17*Math.exp(-9*(t-LAND))*Math.cos(21*(t-LAND)),hip=A.cx-60;
  const lean=t<LAND?-.05*(1-fall):.035*wob(t-LAND,13,5)+.022*wob(t-HOP,18,7);
  lx.translate(hip,-5+y);lx.rotate(lean);lx.scale(1+sq*.7,1-sq);lx.translate(-hip,5);
  lx.fillStyle=K;lx.fill(pp.torso);
  // eyes
  lx.globalCompositeOperation='destination-out';
  let op=t<2.62?0.05:sp(t-2.62,17,11);const bl=(a)=>1-Math.sin(3.14159*pr(t,a,a+.17));op=cl(op*bl(4.72)*bl(5.9),.05,1.12);
  for(const e of['eN','eF']){lx.save();lx.translate(0,-193);lx.scale(1,op);lx.translate(0,193);lx.fill(pp[e]);lx.restore()}
  lx.fill(pp.crease);const su=ioC(pr(t,HOP+.06,HOP+.4));lx.lineWidth=4.6;if(su>.14){dash(lx,pp.smile,108,su,4.6,'round')}
  if(su>.55){const g=sp(t-HOP-.3,18,10);lx.save();const fx=A.cx+88,fy=-157;lx.translate(fx,fy);lx.scale(g,g);lx.translate(-fx,-fy);lx.fill(pp.fang);lx.restore()}
  lx.globalCompositeOperation='source-over';
  // pupils follow the pointer
  const cp=cursorPos(t),w=pr(t,3.3,3.42)*(1-ioC(pr(t,4.12,4.5)));
  for(const[e,q,x,yy,h]of[['eN','pN',A.cx-8,-195,3.4],['eF','pF',A.cx+42,-196,2.7]]){const a=Math.atan2(cp[1]-yy,cp[0]-x),dx=(Math.cos(a)*7-(e=='eN'?2:1))*w,dy=(Math.sin(a)*7+2)*w;
   lx.save();lx.translate(0,-193);lx.scale(1,op);lx.translate(0,193);lx.clip(pp[e]);lx.translate(dx,dy);lx.fillStyle=K;lx.fill(pp[q]);
   lx.globalCompositeOperation='destination-out';lx.beginPath();lx.arc(x+4-(e=='eN'?0:1),yy-3.5,h,0,7);lx.fill();lx.restore()}
  // the leg swings out over E and R
  lx.restore();lx.save();lx.translate(0,y);lx.beginPath();lx.rect(-900,-900,3000,895.4);lx.clip();
  const lu=t<LAND?.0:sp(t-LAND-.04,13,8),kx=lp(.62,1,lu);lx.save();const px=A.cx-80;lx.translate(px,0);lx.fillStyle=K;
  lx.fillRect(0,-24,(226+4)*kx,19);lx.beginPath();lx.arc(0,-14.5,9.5,0,7);lx.fill();
  const ft=(226-0)*(kx-1);lx.translate(ft-px,0);const ax=A.cx+150,ay=-10;lx.translate(ax,ay);lx.rotate((1-cl(lu,0,1.3))*1.0);lx.translate(-ax,-ay);lx.fill(pp.foot);lx.restore();
  lx.restore()}
 // ---- laptop
 const LT=2.86;
 if(t>LT){const bu=sp(t-LT,13,9),bx=(1-bu)*560,by=0,ou=t<3.1?.03:Math.max(.03,sp(t-3.1,14,8)),fu=sp(t-3.36,17,10);
  const hop=-3*wob(t-HOP,26,9);lx.save();lx.translate(bx,by);lx.globalCompositeOperation='destination-out';lx.fill(pp.bsh);
  const HY=-45,lid=(c)=>{c.translate(0,HY);c.scale(1,ou);c.translate(0,-HY)};lx.save();lid(lx);lx.fill(pp.lidh);lx.restore();lx.restore();
  ly.setTransform(1,0,0,1,0,0);ly.clearRect(0,0,W,Hh);stage(ly,t);ly.save();ly.translate(bx,0);ly.fillStyle=O;ly.fill(pp.bs);lid(ly);ly.fill(pp.lid);ly.restore();
  ly.globalCompositeOperation='destination-out';
  if(fu>0){ly.save();const gx=A.cx-54;ly.translate(gx,0);ly.scale(fu,1);ly.translate(-gx,0);ly.fill(pp.Fh);ly.restore()}
  if(t>=HOP){const s=1+.28*wob(t-HOP,24,9);ly.save();ly.translate(A.CX+16,A.CY+26);ly.scale(s,s);ly.translate(-16,-26);ly.fill(pp.cur);ly.restore()}
  ly.globalCompositeOperation='source-over';
  if(fu>0){ly.save();const gx=A.cx-54;ly.translate(gx,0);ly.scale(fu,1);ly.translate(-gx,0);ly.fillStyle=K;ly.fill(pp.F);ly.restore()}
  lx.save();lx.setTransform(1,0,0,1,0,0);lx.globalCompositeOperation='source-over';lx.drawImage(lb,0,0);lx.restore()}
 // ---- the arm of the chair closes over him
 const au=sp(t-2.68,15,9);
 if(t>2.68){lx.save();const ax=A.cx-134;lx.translate(ax,0);lx.scale(au,1);lx.translate(-ax,0);lx.globalCompositeOperation='destination-out';lx.fill(pp.armh);lx.globalCompositeOperation='source-over';lx.fillStyle=O;lx.fill(pp.arm);lx.restore()}
 // ---- the H
 if(t>.98){const u=ioC(pr(t,.98,1.4)),v=ioC(pr(t,1.24,1.56)),bend=.055*wob(t-LAND,17,7)-.03*wob(t-1.4,18,7),yy=ripple(t,A.HX+60)*.35;
  lx.save();lx.translate(0,yy);lx.strokeStyle=lx.fillStyle=O;
  lx.save();lx.translate(A.HX+14,60);lx.transform(1,0,bend*-1,1,0,0);lx.translate(-A.HX-14,-60);
  if(u<1){lx.save();lx.beginPath();lx.rect(-500,-900,3000,1010-yy*0);lx.clip();dash(lx,pp.backc,292,u,28,'round');lx.restore()}else{lx.save();lx.beginPath();lx.rect(-500,-900,3000,960);lx.clip();lx.fill(pp.stem);lx.restore()}
  if(t>1.36){dash(lx,pp.post,70,oC(pr(t,1.36,1.5)),11,'butt');const g=sp(t-1.44,16,9);if(t>1.44){const hx=A.cx-122,hy=-227;lx.save();lx.translate(hx,hy);lx.rotate((1-g)*-.9);lx.scale(g,g);lx.translate(-hx,-hy);lx.fill(pp.hd);lx.restore()}}
  lx.restore();
  if(u>=1){lx.save();lx.beginPath();lx.rect(-500,59.5,3000,900);lx.clip();lx.fill(pp.stem);lx.restore()}
  if(v>0&&v<1){dash(lx,pp.archc,184,v,28,'butt')}else if(v>=1)lx.fill(pp.arch);
  lx.restore()}
 // ---- letters come out of the H
 const ord=[3,2,1,0,1,2];
 L.forEach((l,i)=>{const lf=i<4,n=lf?3-i:i-4,t0=1.44+n*.055,s=sp(t-t0,11,7.5);if(t<t0)return;
  lx.save();lx.beginPath();if(lf)lx.rect(-3000,-400,3000+A.HX-5,900);else lx.rect(A.HX+109,-400,3000,900);lx.clip();
  const from=lf?(A.HX+20)-l.x:(A.HX+84-l.w)-l.x,dx=from*(1-s),v=Math.abs(1-s);lx.translate(dx,ripple(t,l.x+l.w/2));
  const mx=l.x+l.w/2,st=1+.25*Math.exp(-7*(t-t0));lx.translate(mx,110);lx.scale(st,1);lx.translate(-mx,-110);lx.fillStyle=K;lx.fill(l.p);lx.restore()});
 // ---- STUDIO
 ST.forEach((p,i)=>{const t0=4.2+i*.05,s=sp(t-t0,13,9);if(t<t0)return;lx.save();lx.beginPath();lx.rect(-200,128,3000,46);lx.clip();lx.translate((i-2.5)*-14*(1-oC(pr(t,t0,t0+.6))),46*(1-s));lx.fillStyle=K;lx.fill(p);lx.restore()});
}
function burst(c,t,t0,x,y,r0,r1,n,col,w,a0=0,a1=6.2832){const u=pr(t,t0,t0+.42);if(u<=0||u>=.8)return;c.strokeStyle=col;c.lineCap='round';c.lineWidth=w*(1-u*.6);
 for(let i=0;i<n;i++){const a=lp(a0,a1,n>1?i/(a1-a0>6?n:n-1):0),e=lp(r0,r1,oC(u)),s=lp(r0,r1,oC(cl(u*1.25-.25))**1.4*.98);c.beginPath();c.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);c.lineTo(x+Math.cos(a)*e,y+Math.sin(a)*e);c.stroke()}}
function one(t){cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='source-over';cx.clearRect(0,0,W,Hh);
 const R=Math.hypot(W,Hh)/k0*1.05;
 if(!ALPHA){cx.fillStyle=K;cx.fillRect(0,0,W,Hh);stage(cx,t);
  const o1=pr(t,CLICK,CLICK+.42),o2=pr(t,CLICK+.16,CLICK+.62);
  if(o1>0){cx.fillStyle=O;cx.beginPath();cx.arc(CP[0],CP[1],R*ioC(o1)**1,0,7);cx.fill()}
  if(o2>0){cx.fillStyle=B;cx.beginPath();cx.arc(CP[0],CP[1],R*ioC(o2),0,7);cx.fill()}}
 stage(cx,t);
 if(!ALPHA||1){burst(cx,t,LAND,A.HX+110,2,0,0,0,K,5);
  // dust on landing: ticks each side of the seat
  burst(cx,t,LAND+.01,A.HX+128,-6,120,176,3,O,7,-.62,-.1);burst(cx,t,LAND+.01,A.HX-4,-6,46,104,3,O,7,3.35,4.0)}
 art(t);cx.setTransform(1,0,0,1,0,0);cx.drawImage(la,0,0);stage(cx,t);
 burst(cx,t,HOP,A.CX+16,A.CY+24,31,45,8,B,4.5,.39,6.67);
 // pointer
 const draw=(x,y,s,a,col,ln)=>{cx.save();cx.translate(x,y);cx.scale(s,s);cx.globalAlpha=a;if(ln){cx.lineJoin='round';cx.lineWidth=9;cx.strokeStyle=ln;cx.stroke(pp.cur)}cx.fillStyle=col;cx.fill(pp.cur);cx.restore()};
 if(t<1.02&&(!ALPHA||1)){const[x,y,s]=cursorPos(t),pz=1-.24*Math.sin(3.1416*pr(t,CLICK-.07,CLICK+.11)),q=1-iQ(pr(t,.88,1.0));draw(x,y,s*pz*q,1,t<CLICK+.2&&!ALPHA?B:K)}
 if(t>3.3&&t<HOP){const[x,y,s]=cursorPos(t),pz=1-.2*pr(t,HOP-.06,HOP),q=sp(t-3.3,14,10);draw(x,y,s*pz*q,1,K,B)}
}
window.seek=(t,n)=>{if(n==8)n=(t>.72&&t<1.34)||(t>1.44&&t<1.95)||(t>2.12&&t<2.62)||(t>2.86&&t<3.12)||(t>3.4&&t<3.98)?20:6; // exact average of n sub-frames
 const st=t>6.2;if(st)n=2;if(n==1){one(t);return cv.toDataURL('image/png').slice(22)}
 const N=W*Hh*4,a=new Float32Array(N);for(let i=0;i<n;i++){one(t+(i/n-.5)*.0095);const d=cx.getImageData(0,0,W,Hh).data;if(ALPHA){for(let j=0;j<N;j+=4){const q=d[j+3];a[j]+=d[j]*q;a[j+1]+=d[j+1]*q;a[j+2]+=d[j+2]*q;a[j+3]+=q}}else for(let j=0;j<N;j++)a[j]+=d[j]}
 const im=cx.createImageData(W,Hh),d=im.data;if(ALPHA)for(let j=0;j<N;j+=4){const q=a[j+3];if(q){d[j]=a[j]/q+.5;d[j+1]=a[j+1]/q+.5;d[j+2]=a[j+2]/q+.5;d[j+3]=q/n+.5}}else for(let j=0;j<N;j++)d[j]=a[j]/n+.5;
 cx.setTransform(1,0,0,1,0,0);cx.putImageData(im,0,0);return cv.toDataURL('image/png').slice(22)};
