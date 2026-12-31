// THE CHAIR. one seat, one wolf, everything else changes around him.
const K='#0E0E0F',O='#FF4A1C',B='#ECE9E2',W=1080,H=1920,DUR=17,BT=17/30,A=window.P,pp={};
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
  Q.globalCompositeOperation='destination-out';if(fu>0)fing(pp.Fh);if((o.cut??9)>=0){const s=1+.3*wob(o.cut??9,24,9);Q.save();Q.translate(A.CX+16,A.CY+26);Q.scale(s,s);Q.translate(-16,-26);Q.fill(pp.cur);Q.restore()}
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
// ---- time
const LAND=3.5*BT,LAP=4.45*BT,HIT=6*BT,SV=18*BT,LG=23*BT,CTA=26*BT,PRESS=28*BT;
const TOP=1322,AN={x:96,y:TOP-5,k:1.2};
const SITES=[
 {s:'CARTER',c:'PHOTOGRAPHY',bg:K,fg:B,n:'navarro_h',a:0,z:15,fx:.5},
 {s:'SLICE TOWN',c:'RESTAURANT',bg:O,fg:K,n:'slice_d',a:10,z:43,fx:.52},
 {s:'BARBOR',c:'BARBERSHOP',bg:B,fg:K,n:'barbor_h',a:6,z:36,fx:.5},
 {s:'SCOOP',c:'FASHION SHOP',bg:K,fg:B,n:'scoop_d',a:0,z:27,fx:.5},
 {s:'KRINGLE',c:'CREATIVE STUDIO',bg:B,fg:K,n:'kringle_h',a:2,z:41,fx:.5},
 {s:'SARSIF FOOD',c:'STREET FOOD',bg:O,fg:K,n:'sarsif_h',a:3,z:43,fx:.5}];
const s0=i=>(6+2*i)*BT,HOW=['circle','up','left','circle','up','left'];
function site(i,t){const s=SITES[i],q=t-s0(i),k=fit(s.s,888);R(s.bg);x.save();x.beginPath();x.rect(0,0,W,1262);x.clip();foot(s.n,mix(s.a,s.z,io(g(q,-.05,1.35))),s.fx,1262,1.05-.05*oC(g(q,-.1,1.2)));x.restore();
 word(s.s,96,TOP,k,s.fg,(c,j)=>{const u=sp(q+.02-j*.03,12,9);c.translate(0,(1-u)*70)});
 const ck=.36;roll(s.c,96,TOP+110*k+34,ck,s.fg,q,.12)}
function hook(t,ph){ // ph 0 black, 1 bone
 R(ph?B:K);const c=ph?K:B,X=96;
 if(!ph){const k=fit('THIS IS YOUR',888);const k2=1.02;word('THIS IS',X,236,k2,c,(q,i)=>{q.translate(0,(1-sp(t+.5-i*.01))*0)});roll('YOUR WEB',X,236+136,k2,c,t,-1);roll('TEAM.',X,236+272,k2,c,t,-1)}
 else{const k=1.5;roll("NOW",X,236,k,c,t,LAND+.03,HIT);roll("IT'S US.",X,236+190,1.17,c,t,LAND+.14,HIT)}}
function hookRig(t){const u=i4(g(t,2.62,3.3)),z=mix(1.9+.035*g(t,0,LAND),AN.k,u);const td=t-LAND;const o={x:mix(262,AN.x,u),y:mix(1530,AN.y,u),k:z,land:td<0?9:td,wolf:t>LAND-.36,fall:t<LAND?(1-g(t,LAND-.36,LAND)**2)*900:0,leg:td-.03,eyes:td<.24?.05:sp(td-.24,17,11),smile:io(g(t,2.35,2.7)),lap:t-LAP,cut:t-HIT,bend:t<LAND?.075*Math.sin(t*3.7+1)*Math.exp(-t*.55):0,rot:0};
 return o}
function blink(t,...L){let v=1;for(const a of L)v*=1-Math.sin(Math.PI*g(t,a,a+.16));return v}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;
 if(t<HIT+.42){ // ---- HOOK
  hook(t,0);if(t>=LAND){x.save();const u=io(g(t,LAND,LAND+.34));circ(560,1380,1700*u);hook(t,1);x.restore()}
  const o=hookRig(t);
  if(t>HIT-.02){const[a,b]=lidpt(AN);x.save();circ(a+14,b+20,2000*io(g(t,HIT-.02,HIT+.4)));site(0,t);x.restore()}
  if(t>LAND){ticks(t-LAND,262,1310,60,140,3.3,4.1,4,O,10);ticks(t-LAND-.01,880,1310,40,130,-.95,-.15,4,O,10)}
  o.under=B;o.bare=t<HIT-.02;
  // pointer comes in and becomes the hole in the lid
  const cu=i4(g(t,2.7,HIT-.03)),[lx,ly]=lidpt(o),cx=mix(1180,lx,cu)+Math.sin(cu*3.14)*60,cy=mix(560,ly,cu)-Math.sin(cu*3.14)*120;
  o.look=[...inv(o,cx,cy),g(t,2.7,2.85)];rig(o);if(t>2.7&&t<HIT)curs(cx,cy,mix(2.6,o.k,cu),K,B,g(t,HIT-.07,HIT));return}
 if(t<SV+.36){ // ---- REAL WORK
  let i=Math.min(5,Math.floor((t-HIT)/(2*BT)+1e-6)),q=t-s0(i);const D=.36,LD=.1;let nx=i<5?s0(i+1):SV;let o={...AN,wolf:1,lap:9,under:B,type:t,land:9,look:[A.cx+60,-420,0]};
  const tr=(how,u,a,b,v)=>{if(how=='up'){x.save();x.translate(0,-H*u);a();x.restore();x.save();x.translate(0,H*(1-u));b();x.restore()}else if(how=='left'){x.save();x.translate(-W*u,0);a();x.restore();x.save();x.translate(W*(1-u),0);b();x.restore()}else{a();const[m,n]=lidpt(AN);x.save();circ(m+14,n+20,2000*v);b();x.restore()}};
  // a change starts a hair before the beat and lands on it
  const pre=.17,j=t>nx-pre?i+1:i,ts=j?(j<6?s0(j):SV):-9,u=i4(g(t,ts-pre,ts+.19)),v=io(g(t,ts-.02,ts+.38)),how=j==6?'up':HOW[j],moving=j>0&&t<ts+.4;
  const nw=()=>j==6?serv(t):site(j,t);if(moving)tr(how,u,()=>site(j-1,t),nw,v);else nw();
  const td=t-ts;
  if(how=='up'&&j>0){const a=g(t,ts-pre,ts+.12),h=Math.sin(a*Math.PI)*190;o.y-=h;o.rot=-.05*Math.sin(a*Math.PI);o.land=t>ts+.12?t-ts-.12:9;o.hit=.8;o.foot=.35*Math.sin(a*Math.PI)}
  if(how=='left'&&j>0){const a=t-ts+pre;o.rot=-.085*Math.sin(g(a,0,.36)*Math.PI)+.03*wob(a-.34,16,8);o.bend=.05*wob(a-.3,16,7);o.x+=34*Math.sin(g(a,0,.4)*Math.PI);o.lean=.06*wob(a-.3,14,6)}
  if(how=='circle'&&j>0){o.cut=t-ts+.02;o.look=[A.CX+20,A.CY,1-g(t,ts+.25,ts+.45)];o.land=9;o.lean=.03*wob(t-ts,15,7)}
  if(!(how=='circle'&&t<ts+.25)){const e=g(t,ts+.3,ts+.42)*(1-g(t,nx-.32,nx-.2));o.look=[A.cx+240,-520,e]}
  o.eyes=blink(t,s0(1)+.62,s0(4)+.6);if(j==6){const S=stack(t);if(t>SV-.02)o.y=S.y-5-(o.y<AN.y?AN.y-o.y:0);else o.y=mix(o.y,S.y-5-(AN.y-o.y),u);o.under=t>SV+.1?null:B}rig(o);return}
 if(t<LG-.28){const S=stack(t);serv(t);const o={...AN,y:S.y-5,wolf:1,lap:9,type:0,land:S.l,hit:.75,look:[A.cx+30,300,S.e],eyes:blink(t,SV+2.05)};o.foot=.25*Math.exp(-7*S.l)*Math.cos(20*S.l);rig(o);return}
 logo(t)}
// ---- services: every word shoves him higher
const SW=['WEBSITES','ONLINE SHOPS','SEO','BRANDING'],SK=SW.map(s=>fit(s,888)),SH=SK.map(k=>110*k),SB=1545,SG=22,sT=i=>SV+i*BT;
function stack(t){let y=SB-SH[0],l=9;for(let i=1;i<4;i++){y-=(SH[i]+SG)*sp(t-sT(i),15,10);if(t>sT(i))l=t-sT(i)-.05}if(l==9)l=t-SV>.12?t-SV-.12:9;return{y,l:l<0?9:l,e:g(t,SV+.3,SV+.45)*(1-g(t,sT(3)+.35,sT(3)+.5))}}
function serv(t){R(B);const S=stack(t);let y=S.y;for(let i=0;i<4;i++){if(i&&t<sT(i))break;const u=i?sp(t-sT(i)+.0,12,10):1,d=i%2?1:-1;let ex=0;const o=g(t,LG-.62+i*.03,LG-.3+i*.03);ex=o*o*o*1300*(i%2?1:-1);
  word(SW[i],96+(i?(1-u)*1150*d:0)+ex,y,SK[i],i==2?O:K);y+=SH[i]+SG}}
// ---- logo + call
const LK=.83*W/A.WW,LX=W/2-A.WW/2*LK;
function logo(t){const td=t-LG,Yb=1040,up=i4(g(t,CTA-.02,CTA+.5))*-60;
 const draw=(ph)=>{const c=K,ac=ph?B:O;R(ph?O:B);const oy=Yb+up;
  x.save();x.translate(LX,oy-110*LK);x.scale(LK,LK);
  const rip=X=>{const d=Math.abs(X-(A.HX+60))/420;return wob(td-d*.16,24,8)*mix(12,5,cl(d))};
  LT.forEach((l,i)=>{const lf=i<4,n=lf?3-i:i-4,t0=LG+.02+n*.05,s=sp(t-t0,11,7.5);if(t<t0)return;x.save();x.beginPath();lf?x.rect(-900,-400,900+A.HX-5,900):x.rect(A.HX+109,-400,1500,900);x.clip();const fr=(lf?A.HX+20:A.HX+84-l.w)-l.x;x.translate(fr*(1-s),rip(l.x+l.w/2)*.6);x.fillStyle=c;x.fill(l.p);x.restore()});
  ST.forEach((p,i)=>{const t0=LG+.5+i*.04,s=sp(t-t0,13,9);if(t<t0)return;x.save();x.beginPath();x.rect(-200,128,3000,46);x.clip();x.translate((i-2.5)*-14*(1-oC(g(t,t0,t0+.6))),46*(1-s));x.fillStyle=c;x.fill(p);x.restore()});x.restore();
  if(ph){const X=96;roll('YOUR WEB TEAM',X,300,fit('YOUR WEB TEAM',888),K,t,CTA+.12);roll('IS IN.',X,300+110*fit('YOUR WEB TEAM',888)+20,fit('YOUR WEB TEAM',888),K,t,CTA+.26);
   const b=sp(t-CTA-.3,12,9);if(t>CTA+.3){const pr=Math.sin(Math.PI*g(t,PRESS-.06,PRESS+.16)),bw=888,bh=190,by=1230+(1-b)*900;x.save();x.translate(540,by+bh/2);x.scale(1-.045*pr,1-.045*pr);x.translate(-540,-by-bh/2);x.fillStyle=K;x.beginPath();x.roundRect(96,by,bw,bh,26);x.fill();const k=fit('COMMENT SITE',760);word('COMMENT SITE',160,by+bh/2-55*k,k,B,(q,i)=>{});x.restore();
    
    }}
 };
 draw(0);const oy=Yb+up,o={x:LX+A.HX*LK,y:oy,k:LK,wolf:1,lap:9,land:td<0?9:td,hit:1,eyes:blink(t,LG+1.05,CTA+1.65)};
 if(td<0){const u=g(t,LG-.28,LG),a=stack(LG-.281).y-5;o.x=mix(AN.x,o.x,io(u));const q=u*u;o.y=mix(a,oy,q)-Math.sin(u*Math.PI)*120;o.k=mix(AN.k,LK,u);o.rot=.06*Math.sin(u*Math.PI)}
 const[a,b]=lidpt(o),cu=i4(g(t,CTA+.55,PRESS-.04)),cx=mix(1150,892,cu),cy=mix(1560,1392,cu)-Math.sin(cu*3.14)*60;
 if(t>CTA+.5){o.look=[...inv(o,cx,cy),g(t,CTA+.55,CTA+.7)]}
 if(t<CTA-.02)rig(o);else{const v=io(g(t,CTA-.02,CTA+.4));rig(o);x.save();circ(a+14,b+20,2000*v);draw(1);rig({...o,acc:B,ew:B,cut:t-CTA});x.restore()}
 if(t>CTA+.55){curs(cx,cy,2.3,B,K,Math.sin(Math.PI*g(t,PRESS-.06,PRESS+.14)))}
}
const need=async t=>{for(let n=0;n<2;n++){USED=new Set();for(const d of[-.005,0,.005]){frame(cl(t+d,0,DUR-.001))}const M=[...USED].filter(k=>!IMG[k]);if(!M.length)return;if(Object.keys(IMG).length>60)for(const k in IMG)if(!USED.has(k))delete IMG[k];await Promise.all(M.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))}};
const FAST=[[LAND-.36,LAND+.4],[2.62,HIT+.4],[SV-.2,SV+.35],[LG-.65,LG+.45],[CTA-.02,CTA+.9]];for(let i=1;i<6;i++)FAST.push([s0(i)-.18,s0(i)+.4]);for(let i=1;i<4;i++)FAST.push([sT(i)-.01,sT(i)+.3]);
window.seek=async(t,n)=>{PICK={};await need(t);if(!n)n=FAST.some(f=>t>f[0]&&t<f[1])?12:3;const N=W*H*4,a=new Float32Array(N);for(let i=0;i<n;i++){frame(cl(t+(i/n-.5)*.0092,0,DUR-.001));const d=x.getImageData(0,0,W,H).data;for(let j=0;j<N;j++)a[j]+=d[j]}
 const im=x.createImageData(W,H),d=im.data;for(let j=0;j<N;j++)d[j]=a[j]/n+.5;x.setTransform(1,0,0,1,0,0);x.putImageData(im,0,0);return cv.toDataURL('image/jpeg',.97).slice(23)};
