// THE CHAIR. one seat, one wolf, everything else changes around him.
const K='#0E0E0F',O='#FF4A1C',B='#ECE9E2',W=1080,H=1920,DUR=window.DUR,BT=window.BT,A=window.P,pp={};
for(const k in A)if(typeof A[k]=='string')pp[k]=new Path2D(A[k]);
const GL={};for(const k in G)GL[k]={w:G[k].w,p:new Path2D(G[k].d)};
const LT=A.letters.map(l=>({...l,p:new Path2D(l.d)})),ST=A.stu.map(d=>new Path2D(d));
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const oE=u=>u>=1?1:1-2**(-10*u),oC=u=>1-(1-u)**3,io=u=>u<.5?4*u**3:1-(-2*u+2)**3/2,i4=u=>u<.5?8*u**4:1-(-2*u+2)**4/2;
const sp=(t,f=14,d=8)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(f*t),wob=(t,f,d)=>t<=0?0:Math.exp(-d*t)*Math.sin(f*t);
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d',{willReadFrequently:true})]};
const[cv,x]=mk(),[la,L]=mk(),[lb,Q]=mk(),[lu,U]=mk();
// ---- type: the logo's own letters
const SPC=48,GAP=8,ww=s=>{let w=0;for(const c of s)w+=(c==' '?SPC:GL[c].w)+GAP;return w-GAP};
const word=(s,X,Y,k,col,fn,ctx=x)=>{let q=0,i=0;for(const c of s){if(c==' '){q+=SPC+GAP;continue}const w=GL[c].w;ctx.save();ctx.translate(X+q*k,Y);ctx.scale(k,k);if(fn&&fn(ctx,i,q+w/2,w)===false){ctx.restore();q+=w+GAP;i++;continue}ctx.fillStyle=col;ctx.fill(GL[c].p);ctx.restore();q+=w+GAP;i++}};
const fit=(s,w)=>w/ww(s);
// letters roll up inside their own line
const roll=(s,X,Y,k,col,t,a,b=99,st=.028)=>{if(t<a||t>b+.4)return;x.save();x.beginPath();x.rect(-20,Y-4*k,W+40,118*k);x.clip();word(s,X,Y,k,col,(c,i)=>{const u=a<0?1:sp(t-a-i*st,11,9),o=g(t,b+i*.012,b+.2+i*.012);c.translate(0,(1-u)*122-o*o*122)});x.restore()};
// ---- arabic
const ar=(s,X,Y,z,col,al='right',c=x)=>{c.font=`${z}px Ar`;c.direction='rtl';c.textAlign=al;c.fillStyle=col;c.fillText(s,X,Y)},aw=(s,z)=>{x.font=`${z}px Ar`;x.direction='rtl';return x.measureText(s).width},af=(s,w,mx=999)=>Math.min(mx,w*100/aw(s,100));
const arise=(s,X,Y,z,col,t,a,b=99,al='right')=>{if(t<a||t>b+.25)return;x.save();x.beginPath();x.rect(-60,Y-z*.98,W+120,z*1.6);x.clip();const u=a<0?1:sp(t-a,11,9),o=g(t,b,b+.2);ar(s,X,Y+(1-u)*z*1.45-o*o*z*1.45,z,col,al);x.restore()};
// ---- real footage: exactly one recorded frame per film frame
const IMG={};let USED=new Set(),PICK={};const ky=(n,i)=>`f/${n}/${String(i).padStart(3,'0')}.jpg`;
const foot=(n,fr,fx,h,z=1)=>{const M=n.endsWith('_d')?71:43,i=PICK[n]??=Math.round(cl(fr,0,M)),q=ky(n,i);USED.add(q);const m=IMG[q];if(!m)return;const s=Math.max(W/m.width,n.endsWith('_d')?h/m.height:0)*z,dw=m.width*s,dh=m.height*s;x.drawImage(m,cl(W/2-dw*fx,W-dw,0),0,dw,dh)};
// ---- the rig ---------------------------------------------------------------
// o: x,y,k (foot of the chair) wolf,fall,lap(time since laptop) land(time since last landing) look[x,y,w] smile cut(time since cursor hit) acc ink under blink lean type dark
const inv=(o,px,py)=>[(px-o.x)/o.k+A.HX,(py-o.y)/o.k+110];
const lidpt=o=>[o.x+(A.CX-A.HX)*o.k,o.y+(A.CY-110)*o.k];
function rig(o){const ink=o.ink||K,acc=o.acc||O,T=o.land??9,un=o.under;
 for(const c of[L,U]){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)}
 const P=(c,p,col,no)=>{c.fillStyle=col;c.fill(p);if(un&&!no){U.setTransform(c.getTransform());U.fillStyle=U.strokeStyle=un;U.lineWidth=13;U.lineJoin='round';U.fill(p);U.stroke(p)}};
 const base=c=>{c.setTransform(1,0,0,1,0,0);c.translate(o.x,o.y);c.rotate(o.rot||0);c.scale(o.k,o.k);c.translate(-A.HX,-110)};base(L);
 if(o.wolf){const y=-(o.fall||0),sq=o.fall>0?-.09*g(o.fall,900,0):.17*Math.exp(-9*T)*Math.cos(21*T)*(o.hit??1),hip=A.cx-60,lean=(o.lean||0)+(o.fall>0?-.04:.032*wob(T,13,5)*(o.hit??1));
  const ty=o.type?Math.sin(o.type*41)*.9:0;
  L.save();L.translate(hip,-5+y+ty*.6);L.rotate(lean);L.scale(1+sq*.7,1-sq);L.translate(-hip,5);P(L,pp.torso,ink);
  L.globalCompositeOperation='destination-out';const op=cl(o.eyes??1,.05,1.12);
  for(const e of['eN','eF']){L.save();L.translate(0,-193);L.scale(1,op);L.translate(0,193);L.fill(pp[e]);L.restore()}
  L.fill(pp.crease);const su=o.smile??1;if(su>.14){L.lineWidth=4.6;L.lineCap='round';L.setLineDash([108*su,999]);L.stroke(pp.smile);L.setLineDash([])}if(su>.6)L.fill(pp.fang);
  L.globalCompositeOperation='source-over';
  if(o.ew){L.fillStyle=o.ew;for(const e of['eN','eF']){L.save();L.translate(0,-193);L.scale(1,op);L.translate(0,193);L.fill(pp[e]);L.restore()}}const lk=o.look||[0,0,0];for(const[e,q,X,Y,h]of[['eN','pN',A.cx-8,-195,3.4],['eF','pF',A.cx+42,-196,2.7]]){const a=Math.atan2(lk[1]-Y,lk[0]-X),dx=(Math.cos(a)*7-(e=='eN'?2:1))*lk[2],dy=(Math.sin(a)*7+2)*lk[2];
   L.save();L.translate(0,-193);L.scale(1,op);L.translate(0,193);L.clip(pp[e]);L.translate(dx,dy);L.fillStyle=ink;L.fill(pp[q]);if(o.ew)L.fillStyle=o.ew;else L.globalCompositeOperation='destination-out';L.beginPath();L.arc(X+4-(e=='eN'?0:1),Y-3.5,h,0,7);L.fill();L.restore()}
  L.restore();
  L.save();L.translate(0,y);if(!o.fall){L.beginPath();L.rect(-900,-900,3000,895.4);L.clip()}const lu=o.fall>0?0:sp((o.leg??9),13,8),kx=mix(.62,1,lu),px=A.cx-80;
  const r=new Path2D();r.rect(0,-24,230*kx,19);r.moveTo(9.5,-14.5);r.arc(0,-14.5,9.5,0,7);L.save();L.translate(px,0);P(L,r,ink);L.restore();
  L.translate(226*(kx-1),0);const ax=A.cx+150,ay=-10;L.translate(ax,ay);L.rotate((1-cl(lu,0,1.3))+(o.foot||0));L.translate(-ax,-ay);P(L,pp.foot,ink);L.restore()}
 const tl=o.lap??-1;if(tl>0){const bx=(1-sp(tl,13,9))*(o.lapx??700),ou=tl<.24?.03:Math.max(.03,sp(tl-.24,14,8)),fu=sp(tl-.5,17,10),lid=c=>{c.translate(0,-45);c.scale(1,ou);c.translate(0,45)};
  L.save();L.translate(bx,0);L.globalCompositeOperation='destination-out';L.fill(pp.bsh);L.save();lid(L);L.fill(pp.lidh);L.restore();L.globalCompositeOperation='source-over';L.restore();
  Q.setTransform(1,0,0,1,0,0);Q.clearRect(0,0,W,H);base(Q);Q.save();Q.translate(bx,0);P(Q,pp.bs,acc);lid(Q);P(Q,pp.lid,acc);Q.restore();
  const fy=o.type?Math.sin(o.type*47)*2.2:0;const fing=(p)=>{Q.save();const gx=A.cx-54;Q.translate(gx,fy);Q.scale(fu,1);Q.translate(-gx,0);Q.fill(p);Q.restore()};
  Q.globalCompositeOperation='destination-out';if(fu>0)fing(pp.Fh);if((o.cut??9)>=0){const s=1+.3*wob(o.cut??9,24,9);Q.save();Q.translate(A.CX+16,A.CY+26);Q.scale(s,s);Q.translate(-16,-26);Q.fill(pp.cur);if(o.cc){Q.globalCompositeOperation='source-over';Q.fillStyle=o.cc;Q.fill(pp.cur);Q.globalCompositeOperation='destination-out'}Q.restore()}
  Q.globalCompositeOperation='source-over';if(fu>0){Q.fillStyle=ink;fing(pp.F)}
  L.save();L.setTransform(1,0,0,1,0,0);L.drawImage(lb,0,0);L.restore()}
 if(o.wolf&&!(o.fall>0)){const au=sp((o.leg??9)-.18,15,9);if(au>0){L.save();const ax=A.cx-134;L.translate(ax,0);L.scale(au,1);L.translate(-ax,0);L.globalCompositeOperation='destination-out';L.fill(pp.armh);L.globalCompositeOperation='source-over';P(L,pp.arm,acc);L.restore()}}
 const bend=.055*wob(T,17,7)*(o.hit??1)+(o.bend||0);
 L.save();L.save();L.translate(A.HX+14,60);L.transform(1,0,-bend,1,0,0);L.translate(-A.HX-14,-60);
 const low=new Path2D();low.rect(A.HX,50,28,60);const nc=o.bare;L.save();L.beginPath();L.rect(-500,-900,3000,960);L.clip();P(L,pp.stem,acc,nc);L.restore();L.strokeStyle=acc;L.lineWidth=11;L.lineCap='butt';L.stroke(pp.post);P(L,pp.hd,acc,nc);L.restore();
 L.save();L.beginPath();L.rect(-500,59.5,3000,900);L.clip();P(L,pp.stem,acc,1);L.restore();if(un&&!nc)P(L,low,'rgba(0,0,0,0)');P(L,pp.arch,acc,nc);L.restore();
 if(un)x.drawImage(lu,0,0);x.drawImage(la,0,0)}
const curs=(X,Y,s,col,ln,pr=0)=>{x.save();x.translate(X,Y);x.scale(s*(1-.2*pr),s*(1-.2*pr));if(ln){x.lineJoin='round';x.lineWidth=9;x.strokeStyle=ln;x.stroke(pp.cur)}x.fillStyle=col;x.fill(pp.cur);x.restore()};
const ticks=(t,X,Y,r0,r1,a0,a1,n,col,w)=>{const u=g(t,0,.4);if(u<=0||u>=.8)return;x.strokeStyle=col;x.lineCap='round';x.lineWidth=w*(1-u*.6);for(let i=0;i<n;i++){const a=mix(a0,a1,i/(n-1)),e=mix(r0,r1,oC(u)),s=mix(r0,r1,oC(cl(u*1.25-.25))**1.4*.98);x.beginPath();x.moveTo(X+Math.cos(a)*s,Y+Math.sin(a)*s);x.lineTo(X+Math.cos(a)*e,Y+Math.sin(a)*e);x.stroke()}};
const R=(c,a=0,b=0,w=W,h=H)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const circ=(X,Y,r)=>{x.beginPath();x.arc(X,Y,r,0,7);x.clip()};

// ---- the logo, assembled around the chair
function logo(cxx,by,k,td,ink){const X0=cxx-A.WW/2*k;x.save();x.translate(X0,by-110*k);x.scale(k,k);const rip=X=>{const d=Math.abs(X-(A.HX+60))/420;return wob(td-d*.16,24,8)*mix(12,5,cl(d))};
 LT.forEach((l,i)=>{const lf=i<4,n=lf?3-i:i-4,t0=.02+n*.05,s=sp(td-t0,11,7.5);if(td<t0)return;x.save();x.beginPath();lf?x.rect(-900,-400,900+A.HX-5,900):x.rect(A.HX+109,-400,1500,900);x.clip();const fr=(lf?A.HX+20:A.HX+84-l.w)-l.x;x.translate(fr*(1-s),rip(l.x+l.w/2)*.6);x.fillStyle=ink;x.fill(l.p);x.restore()});
 ST.forEach((p,i)=>{const t0=.5+i*.04,s=sp(td-t0,13,9);if(td<t0)return;x.save();x.beginPath();x.rect(-200,128,3000,46);x.clip();x.translate((i-2.5)*-14*(1-oC(g(td,t0,t0+.6))),46*(1-s));x.fillStyle=ink;x.fill(p);x.restore()});x.restore();return{x:X0+A.HX*k,y:by,k}}
// ---- a comment being written: SITE, then send
function comment(t,Y,t0,tp,press,box,fg,acc){const s=sp(t-t0,12,9);if(t<t0)return;const h=170,y=Y+(1-s)*900,pr=Math.sin(Math.PI*g(t,press-.06,press+.16)),bx=96,bw=888;x.save();x.fillStyle=box;x.beginPath();x.roundRect(bx,y,bw,h,h/2);x.fill();
 const n=Math.floor(cl((t-tp)/.13+1,0,4)),kk=.86,TX=bx+bw-70;if(t<tp)ar('كتب تعليق...',TX,y+108,62,fg==B?'#8d887f':'#8d887f');
 else{const w=ww('SITE'.slice(0,n))*kk,X=TX-w;word('SITE'.slice(0,n),X,y+h/2-55*kk,kk,fg);if(n<4||t%.8<.4){x.fillStyle=acc;x.fillRect(X-22,y+38,8,h-76)}}
 const cx=bx+h/2,cy=y+h/2,r=(h/2-18)*(1-.14*pr);x.fillStyle=n==4?acc:'#8d887f';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.strokeStyle=box;x.lineWidth=13;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(cx+24,cy);x.lineTo(cx-24,cy);x.moveTo(cx-2,cy-23);x.lineTo(cx-25,cy);x.lineTo(cx-2,cy+23);x.stroke();x.restore();
 if(t>tp+.6){const u=i4(g(t,tp+.45,press-.04)),X=mix(1150,cx-4,u),Z=mix(1650,cy+18,u);curs(X,Z,2.1,'#fff',K,Math.sin(Math.PI*g(t,press-.06,press+.14)))}}
const need=async t=>{for(let n=0;n<2;n++){USED=new Set();for(const d of[-.005,0,.005]){frame(cl(t+d,0,DUR-.001))}const M=[...USED].filter(k=>!IMG[k]);if(!M.length)return;if(Object.keys(IMG).length>60)for(const k in IMG)if(!USED.has(k))delete IMG[k];await Promise.all(M.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))}};
window.seek=async(t,n)=>{PICK={};await need(t);if(!n)n=(FAST.find(f=>t>f[0]&&t<f[1])||[0,0,3])[2]||12;const N=W*H*4,a=new Float32Array(N);for(let i=0;i<n;i++){frame(cl(t+(i/n-.5)*.0092,0,DUR-.001));const d=x.getImageData(0,0,W,H).data;for(let j=0;j<N;j++)a[j]+=d[j]}
 const im=x.createImageData(W,H),d=im.data;for(let j=0;j<N;j++)d[j]=a[j]/n+.5;x.setTransform(1,0,0,1,0,0);x.putImageData(im,0,0);return cv.toDataURL('image/jpeg',.97).slice(23)};
