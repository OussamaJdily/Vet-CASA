// THE PICK. a blindfold choice between two agencies; the logo's empty chair gets its wolf.
const HEAD=new Path2D('M633 -227Q635.84 -263.97 620.01 -295.19Q617.5 -298 615.1 -295.84Q593.1 -271.3 584 -244H556Q546.01 -271.47 526.11 -295.35Q523.5 -298 521.05 -294.62Q506.45 -260.65 505 -223Q496.89 -192.89 495 -155Q494 -106 548 -104L604 -104Q636 -106 645 -130L677 -134Q693.91 -135.54 697 -151L699 -158L704 -159Q712.82 -160.47 716 -170L722 -187Q724.24 -193.73 721.5 -198.62Q718.77 -203.49 712 -205L653 -217Q638.71 -219.86 633 -227Z');
// chained springs: every new pose starts from wherever the last one is
const ch=(t,v0,ks,f=17,d=14)=>{ks.sort((a,b)=>a[0]-b[0]);let v=v0,p=v0;for(const[a,b,ff,dd]of ks){if(t<a)break;v+=(b-p)*sp(t-a,ff||f,dd||d);p=b}return v};
const X0A=704,KA=.446,BYA=958,KZ=1.17,X0Z=540-A.WW/2*KZ,BYZ=905,FY=1132,SX=478,SK=1.06;
const JUMP=7.42,SWAP=7.66,LAND=7.92,LAP=8.12,SERV=8.5,CTA=8.85;
let BG;function bg(c){BG??=(()=>{const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#F3F1EB');q.addColorStop(.5,'#ECE9E2');q.addColorStop(1,'#D3CEC3');return q})();c.fillStyle=BG;c.fillRect(0,0,W,H)}
// a limb with two bones, drawn as one soft line
function limb(sx,sy,hx,hy,l,s){let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;const m=Math.min(d,l*2-.5),h=Math.sqrt(Math.max(0,l*l-m*m/4))*s,ex=(sx+hx)/2-dy/d*h,ey=(sy+hy)/2+dx/d*h,p=new Path2D();p.moveTo(sx,sy);p.bezierCurveTo(mix(sx,ex,.85),mix(sy,ey,.85),mix(hx,ex,.85),mix(hy,ey,.85),hx,hy);return p}
const cap=(p,a,b,c,d,w)=>{const q=Math.atan2(d-b,c-a);p.moveTo(a+Math.cos(q+1.5708)*w,b+Math.sin(q+1.5708)*w);p.arc(a,b,w,q+1.5708,q+4.7124);p.arc(c,d,w,q-1.5708,q+1.5708);p.closePath()};
function stand(o){const CUT=9;for(const c of[L,U]){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.translate(o.x,o.y);c.rotate(o.rot||0);c.scale(o.k*(1+(o.sq||0)*.6),o.k*(1-(o.sq||0)));c.lineCap=c.lineJoin='round'}
 // each part bites a clean line out of what is behind it, like the arm in the logo
 const fil=(p,cut=CUT)=>{if(cut){L.globalCompositeOperation='destination-out';L.lineWidth=cut;L.stroke(p);L.globalCompositeOperation='source-over'}L.fillStyle=K;L.fill(p);U.fillStyle=U.strokeStyle='#000';U.lineWidth=12;U.fill(p);U.stroke(p)};
 const str=(p,w,cut=CUT)=>{L.strokeStyle='#000';if(cut){L.globalCompositeOperation='destination-out';L.lineWidth=w+cut;L.stroke(p);L.globalCompositeOperation='source-over'}L.strokeStyle=K;L.lineWidth=w;L.stroke(p);U.strokeStyle='#000';U.lineWidth=w+12;U.stroke(p)};
 const hx=o.hip[0],hy=o.hip[1],nx=o.neck[0],ny=o.neck[1],bd=o.bd;
 // tail
 {const T=new Path2D(),n=22,a=[],b=[],w=o.wag;const P0=[hx-bd*30,hy+4],P1=[hx-bd*100,hy+42],P2=[hx-bd*(138+w*8),hy-24-w*10],P3=[hx-bd*(118+w*34),hy-104];for(let i=0;i<=n;i++){const u=i/n,v=1-u,f=j=>v*v*v*P0[j]+3*v*v*u*P1[j]+3*v*u*u*P2[j]+u*u*u*P3[j],q=j=>3*v*v*(P1[j]-P0[j])+6*v*u*(P2[j]-P1[j])+3*u*u*(P3[j]-P2[j]);const X=f(0),Y=f(1),l=Math.hypot(q(0),q(1)),r=9+17*Math.sin(Math.PI*u**.75)*(1-u*.25)-8*u**6;a.push([X-q(1)/l*r,Y+q(0)/l*r]);b.unshift([X+q(1)/l*r,Y-q(0)/l*r])}const all=[...a,...b];T.moveTo(...all[0]);for(const p of all)T.lineTo(...p);T.closePath();fil(T,0)}
 // legs
 for(const[s,f]of[[-1,o.fA],[1,o.fB]]){const p=limb(hx+s*22,hy+8,f[0],f[1]-12,o.ll||42,bd*-1);str(p,30,s<0?0:6);const q=new Path2D();cap(q,f[0]-bd*6,f[1]-11,f[0]+bd*(26+(f[2]||0)),f[1]-11+(f[3]||0),11);fil(q,s<0?0:5)}
 // body
 {const p=new Path2D(),ax=nx-hx,ay=ny-hy,l=Math.hypot(ax,ay),ux=ax/l,uy=ay/l,px=-uy,py=ux,pt=(a,b)=>[hx+ux*l*a+px*b,hy+uy*l*a+py*b];p.moveTo(...pt(1.02,-34));p.bezierCurveTo(...pt(.6,-40),...pt(.3,-60),...pt(0,-54));p.bezierCurveTo(...pt(-.24,-48),...pt(-.24,48),...pt(0,54));p.bezierCurveTo(...pt(.3,60),...pt(.6,40),...pt(1.02,34));p.closePath();fil(p,6)}
 const arm=(q,sh,back)=>{const S=[nx+sh*30,ny+30];const h=q.p,p=limb(S[0],S[1],h[0],h[1],q.l||68,q.b);str(p,23);if(q.h=='cover')return;hand(h[0],h[1],q.a,q.h,q.s)};
 const hand=(X,Y,a,ty,sp_=1)=>{const f=Math.cos(a)<0?-1:1,C=Math.cos(a),Z=Math.sin(a),m=(u,v)=>[X+C*u-Z*v*f,Y+Z*u+C*v*f],p=new Path2D(),c=(a,b,d,e,w)=>cap(p,...m(a,b),...m(d,e),w);
  if(ty=='point'){c(6,2,14,2,17);c(16,-8,52*sp_,-9,7.6);c(6,-12,16,-23,7)}else if(ty=='open'){c(6,0,10,0,15);[-.78,-.26,.26,.78].forEach(r=>c(8,0,8+Math.cos(r)*30,Math.sin(r)*30,6.8));c(4,-4,-4,-25,6.8)}else if(ty=='grip'){c(-2,-6,2,6,13);[-17,-5.6,5.8,17].forEach((v,i)=>c(4,v,22-(i==3?4:0),v,6))}else{c(4,0,12,0,18);c(4,-10,14,-16,7)}
  // fingers keep their own thin gaps
  fil(p);if(ty=='grip'){L.globalCompositeOperation='destination-out';L.lineWidth=2.4;for(const v of[-11.3,.1,11.4]){L.beginPath();L.moveTo(...m(8,v));L.lineTo(...m(30,v));L.stroke()}L.globalCompositeOperation='source-over'}};
 if(o.A.back)arm(o.A,-1);if(o.B.back)arm(o.B,1);
 // head: the logo's own
 for(const c of[L,U]){c.save();c.translate(nx,ny);c.rotate(o.hr||0);c.scale(o.hs*(o.hk||1),2-(o.hk||1));c.translate(-560,128)}
 if(o.tongue>.01){const u=o.tongue,w=Math.sin(o.tw||0)*7*u,p=new Path2D();p.moveTo(690,-163);p.quadraticCurveTo(700+26*u,-160+w,700+50*u,-152+w*1.8);L.strokeStyle='#000';L.lineWidth=21;L.globalCompositeOperation='source-over';L.strokeStyle=O;L.lineWidth=19;L.stroke(p);U.strokeStyle='#000';U.lineWidth=34;U.stroke(p)}
 if(o.mouth>.02){const u=o.mouth,p=new Path2D();p.moveTo(604,-160);p.quadraticCurveTo(620,-128+34*u,660,-128+34*u);p.quadraticCurveTo(690,-130+30*u,694,-148);p.lineTo(690,-170);p.closePath();fil(p,6);HEADcut()}
 function HEADcut(){}
 fil(HEAD,6);
 if(o.mouth>.02){const u=o.mouth,p=new Path2D();p.moveTo(613,-163);p.quadraticCurveTo(640,-148,698,-160);p.quadraticCurveTo(690,-146+22*u,660,-144+30*u);p.quadraticCurveTo(626,-142+26*u,613,-163);L.fillStyle=O;L.fill(p)}
 L.globalCompositeOperation='destination-out';const op=cl(o.eyes??1,0,1.2),sh=o.shut;
 if(sh){L.lineWidth=6.5;for(const[X,r]of[[570,17],[622,13]]){L.beginPath();if(sh==1){L.arc(X,-184,r,Math.PI*1.12,Math.PI*1.88)}else{const s=X==570?1:-1;L.moveTo(X-s*r*.7,-204);L.lineTo(X+s*r*.6,-193);L.lineTo(X-s*r*.7,-182)}L.stroke()}}
 else for(const e of['eN','eF']){L.save();L.translate(0,-191);L.scale(1,op);L.translate(0,191);L.fill(pp[e]);if(op>1.04){L.beginPath();L.arc(e=='eN'?570:622,-195,e=='eN'?23:17,0,7);L.fill()}L.restore()}
 if(!(o.mouth>.02)&&!o.flat){L.lineWidth=4.6;L.stroke(pp.smile);L.fill(pp.fang)}else if(o.flat){L.lineWidth=4.6;L.beginPath();L.moveTo(640,-156);L.lineTo(700,-160);L.stroke()}
 L.globalCompositeOperation='source-over';
 if(!sh)for(const[e,q,X,Y,h]of[['eN','pN',577,-195,3.4],['eF','pF',627,-196,2.7]]){L.save();L.translate(0,-191);L.scale(1,op);L.translate(0,191);L.beginPath();L.arc(e=='eN'?570:622,-195,e=='eN'?23:17,0,7);L.clip();L.translate((o.look||0)*3,(o.ly||0)*4);L.fillStyle=K;L.fill(pp[q]);L.globalCompositeOperation='destination-out';L.beginPath();L.arc(X+4,Y-3.5,h,0,7);L.fill();L.restore();L.globalCompositeOperation='source-over'}
 // the paw over the eyes: four fingers, as on the laptop in the logo
 const cv_=o.A.h=='cover'?o.A.cov:0;let wr=null;if(cv_>0){const pk=o.peek||0,oy=(1-cv_)*60,ox=(1-cv_)*-70;[0,1,2,3].forEach(i=>{const y=-217+i*15.6+oy+(i<2?-pk*9:pk*7),p=new Path2D();cap(p,528+ox,y,[640,652,650,634][i]+ox,y+(i<2?-pk*7:pk*3),6.9);fil(p,4.6)});const p=new Path2D();cap(p,516+ox,-207+oy,516+ox,-180+oy,17);fil(p,5);[0,1,2,3].forEach(i=>{const p=new Path2D();cap(p,512+ox,-214+i*14+oy,534+ox,-216+i*15+oy,8.4);L.fillStyle=K;L.fill(p)});wr=[508+ox,-194+oy]}
 for(const c of[L,U])c.restore();
 if(wr){const a=o.hr||0,X=(wr[0]-560)*o.hs,Y=wr[1]+128;o.A.p=[nx+Math.cos(a)*X-Math.sin(a)*Y,ny+Math.sin(a)*X+Math.cos(a)*Y];arm(o.A,-1)}
 if(!o.A.back&&!wr)arm(o.A,-1);if(!o.B.back)arm(o.B,1);
 U.globalCompositeOperation='source-in';U.setTransform(1,0,0,1,0,0);bg(U);U.globalCompositeOperation='source-over';
 if(o.halo)x.drawImage(lu,0,0,W,1010,0,0,W,1010);x.drawImage(la,0,0)}

// ---- the performance ---------------------------------------------------------
const PT=[[.62,-1],[.95,1],[1.27,-1],[1.62,1],[2.62,-1],[2.95,1],[3.25,-1],[3.62,1]];
const OPEN=4.42,TURN=5.2,TNG=5.68,TIN=6.16,BACK=6.27,UP=6.42,LEAP=6.56,HUG=6.74;
const lp=t=>{const e=io(g(t,JUMP-.02,SWAP+.13));return{k:mix(KA,KZ,e),X:mix(X0A,X0Z,e),by:mix(BYA,BYZ,e)}};
const seat=(t,fall)=>{const l=lp(t);return{x:l.X+A.HX*l.k,y:l.by,k:l.k,nx:l.X+560*l.k,ny:l.by+(-238-fall)*l.k}};
const fallAt=t=>{const u=g(t,SWAP,LAND);return 250*(1-u*u)+.001};
function pose(t){const br=Math.sin(t*5.2)*1.6,A_=[],B_=[];
 const o={x:SX,y:FY,k:SK,bd:1,hs:1,wag:Math.sin(t*9)*.35,hip:[0,-92],neck:[4,-226+br],fA:[-24,0],fB:[24,0],hr:0,eyes:1};
 // pointing arm
 const bx=ch(t,44,[[.3,40],...PT.map(([a,s])=>[a,s>0?113:-82,20,16]),[2.28,46],[OPEN,120],[OPEN+.24,112],[TURN,74],[TNG,82],[BACK,130],[UP,124],[LEAP,150]]);
 const by=ch(t,-138,[[.3,-150],...PT.map(([a,s])=>[a,s>0?-196:-172,20,16]),[2.28,-142],[OPEN,-200],[TURN,-120],[BACK,-150],[UP,-300],[LEAP,-196]]);
 let ba=ch(t,-1.4,[...PT.map(([a,s])=>[a,s>0?0:-Math.PI,20,16]),[2.28,-1.2],[OPEN,0],[TURN,2.2],[BACK,.3],[UP,-1.0],[LEAP,.1]],16,15);
 let bh='fist';if(PT.some(([a],i)=>t>a+.03&&t<(i==3?2.28:i==7?TURN:9)))bh='point';if(t>2.28&&t<PT[4][0]+.03)bh='fist';if(t>TURN+.04)bh='fist';if(t>BACK)bh='open';if(t>HUG)bh='grip';
 const jab=t>1.95&&t<2.2||t>3.95&&t<4.35?Math.sin((t-1.95)*26)*3:0;
 o.B={p:[bx+jab,by],a:ba,h:bh,b:bx<20?1:1,l:74};
 // body english while he counts
 let ln=0;for(const[a,s]of PT)ln+=s*Math.sin(Math.PI*g(t,a-.02,a+.26))*7;
 o.neck[0]+=ln+ch(t,0,[[OPEN,2],[OPEN+.22,16],[TURN,-6],[TNG,-20],[TIN,-4],[BACK,4]]);o.hr=ln*.012+Math.sin(t*4)*.012+ch(t,0,[[2.28,.10],[PT[4][0],0],[3.9,.05],[OPEN,-.12],[OPEN+.24,.03],[TNG,.10],[TIN,0]]);
 const hop=[...PT.map(p=>p[0]),OPEN].reduce((s,a)=>s+wob(t-a,20,9)*.045,0);o.sq=-hop;
 // the covering arm, then what it does once he sees
 const cov=t<OPEN?1:1-oC(g(t,OPEN,OPEN+.1));o.peek=ch(t,0,[[3.98,1,14,14]])*(t<OPEN+.1?1:0);
 if(cov>0){o.A={h:'cover',cov,b:-1,l:66};if(o.peek>.02)o.look=1.4}
 else o.A={p:[ch(t,-70,[[OPEN+.06,-138],[OPEN+.36,-40],[TURN,-62],[TNG,-74],[BACK,-130],[UP,-116],[LEAP,120]]),ch(t,-250,[[OPEN+.06,-228],[OPEN+.36,-118],[TURN,-112],[BACK,-150],[UP,-296],[LEAP,-170]])],a:ch(t,-2.4,[[OPEN+.06,-2.7],[OPEN+.36,-.3],[TURN,-.2],[BACK,-2.9],[UP,-2.1],[LEAP,.1]]),h:t<OPEN+.42?'open':t<BACK?'fist':t<HUG?'open':'grip',b:t<BACK?-1:t<LEAP?-1:1,l:t<LEAP?70:84,back:t>LEAP};
 // face
 o.mouth=ch(t,0,[[OPEN+.02,1],[TURN-.02,0,1,22],[BACK+.04,.8],[HUG,0,1,20]])*(1+.14*Math.sin(t*34)*(t>OPEN+.3&&t<TURN?1:0));if(t<OPEN)o.mouth=0;
 o.eyes=ch(t,1,[[OPEN+.02,1.18],[TURN+.04,.52],[BACK,1.18]]);if(t>OPEN+.34&&t<TURN)o.shut=1;if(t>TURN&&t<BACK)o.flat=1;if(t>TURN&&t<TNG)o.look=1.3;
 if(t>OPEN+.3&&t<TURN){const q=Math.sin((t-OPEN)*32);o.neck[1]+=q*4;o.hr+=q*.02}
 const fl=(a)=>-Math.cos(Math.PI*io(g(t,a,a+.13)));o.hs=t<BACK-.02?-fl(TURN):fl(BACK-.0);if(Math.abs(o.hs)<.16)o.hs=.16*Math.sign(o.hs||1);
 if(t>TURN+.07&&t<BACK+.07)o.bd=1;
 if(t>TNG&&t<TIN+.12){o.tongue=ch(t,0,[[TNG,1,22,13],[TIN,0,1,26]]);o.tw=(t-TNG)*46;if(t>TNG+.02&&t<TIN)o.shut=2;o.neck[1]+=8*g(t,TNG,TNG+.1)*(1-g(t,TIN,TIN+.1));o.hr+=Math.sin((t-TNG)*46)*.02*g(t,TNG,TNG+.1)}
 // stretch, leap, hug
 if(t>UP){const u=sp(t-UP,14,10)*(1-g(t,LEAP,LEAP+.12));o.sq-=.13*u;o.neck[1]-=10*u;o.fA[1]-=0}
 if(t>LEAP){const u=io(g(t,LEAP,HUG)),ar_=Math.sin(Math.PI*g(t,LEAP,HUG));o.x=mix(SX,SX+44,u);o.y=FY-ar_*70;const q=wob(t-HUG,17,7);
  o.hip=[mix(0,-34,u),mix(-92,-84,u)+q*8];o.neck=[mix(4,44,u)+q*5,mix(-226,-212,u)+q*3];o.hr=mix(0,.07,u)+q*.05;o.fA=[mix(-24,-72,u),0,0,0];o.fB=[mix(24,-4,u),-ar_*14,0,0];o.eyes=1.1;o.wag=Math.sin(t*(t>HUG?26:9))*(t>HUG?.9:.4);
  if(t>HUG){o.shut=1;const n=Math.sin((t-HUG)*19)*g(t,HUG+.1,HUG+.2)*(1-g(t,JUMP-.12,JUMP));o.neck[0]+=n*7;o.hr+=n*.035;
   const s=(o_,X,Y)=>[(X-o.x)/o.k+n*3,(Y-o.y)/o.k];o.B.p=s(0,X0A-13,BYA-16);o.B.a=0;o.B.l=84;o.B.b=1;o.A.p=s(0,X0A-17,BYA-43);o.A.a=0;o.A.back=0}}
 // up and into the chair
 if(t>JUMP-.1){const c=Math.sin(Math.PI*g(t,JUMP-.12,JUMP+.05));o.sq+=c*.16;o.shut=t<JUMP-.06?1:0}
 if(t>JUMP){const u=g(t,JUMP,SWAP),s=seat(SWAP,fallAt(SWAP)),k=mix(SK,s.k,io(u)),e=oC(u);const nkx=mix(4,4,u);o.k=k;o.sq=-.12*Math.sin(Math.PI*u);const N0=[SX+44+44*SK,FY-212*SK];
  o.neck=[mix(44,4,u),mix(-212,-222,u)];o.hip=[mix(-34,0,u),-88];const X=mix(N0[0],s.nx,u),Y=mix(N0[1],s.ny,e)-Math.sin(Math.PI*u)*30;o.x=X-o.neck[0]*k;o.y=Y-o.neck[1]*k*(1-o.sq);
  o.fA=[mix(-72,-46,u),mix(0,-22,u)];o.fB=[mix(-4,44,u),mix(0,-40,u)];o.A.back=1;o.A.b=-1;o.A.h=o.B.h='open';o.A.l=70;o.B.l=82;o.A.p=[mix(80,-120,e),mix(-170,-250,e)];o.A.a=mix(0,-2.5,e);o.B.p=[mix(140,152,e),mix(-170,-176,e)];o.B.a=-.5*e;o.eyes=1.15;o.shut=0;o.mouth=.9*g(u,.1,.5);o.hr=-.08*u}
 o.halo=t>LEAP&&t<SWAP;return o}
function other(t){const f=t-LEAP-.02,sc=t>TNG&&t<TIN+.2?wob(t-TNG-.04,30,5)*5:0,w=g(t,PT[0][0],9);let r=0,dy=0;x.save();
 // it flinches at the tongue, then the rush of air tips it over
 if(f>0){const u=g(f,0,.34);r=-1.35*u*u+(f>.34?wob(f-.34,22,9)*.12:0);dy=0}
 const al=1-g(t,JUMP+.05,JUMP+.3);x.globalAlpha=al;x.translate(44-(1-al)*420,1010);x.rotate(r*.16*0);x.translate(0,0);
 x.fillStyle='#2a2926';x.font='bold 60px "Liberation Sans",Arial,sans-serif';x.direction='ltr';x.textAlign='left';
 ['OTHER','AGENCY'].forEach((s,i)=>{let X=0;[...s].forEach((c,j)=>{const cw=x.measureText(c).width,d=f-.02-(s.length-j)*.022-(1-i)*.03,u=g(d,0,.3),b=d>.3?wob(d-.3,24,10)*.18:0;x.save();x.translate(X+sc*(1+i*.4),(i-1)*62+(d>0?(i==0?62*u*u*0:0):0));const px=0;x.translate(px,0);x.rotate(-(1.42*u*u)*(d>0?1:0)+b);x.fillText(c,-px,0);x.restore();X+=cw-1})});x.restore()}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;bg(x);
 const l=lp(t),jig=t>HUG&&t<JUMP?Math.sin((t-HUG)*19)*2.4*g(t,HUG+.1,HUG+.2)+wob(t-HUG,30,9)*9:0,o=t<SWAP?pose(t):null;
 if(t<JUMP+.3)other(t);
 // floor shadow
 if(o){const h=cl((FY-(o.y+Math.max(o.fA[1],o.fB[1])*o.k))/260),q=x.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(40,34,26,.26)');q.addColorStop(1,'rgba(40,34,26,0)');x.save();x.globalAlpha=1-h;x.translate(o.x+(o.fA[0]+o.fB[0])/2*o.k+10,FY+4);x.scale(135,17);x.fillStyle=q;x.fillRect(-1,-1,2,2);x.restore()}
 const ld=wob(t-LAND,22,8)*9;x.save();x.translate(jig,ld);logo(l.X+A.WW/2*l.k,l.by,l.k,9,K);x.restore();
 if(t<SWAP)rig({x:l.X+A.HX*l.k+jig,y:l.by,k:l.k,land:t-HUG,hit:.7});
 else rig({x:l.X+A.HX*l.k,y:l.by+ld,k:l.k,wolf:1,fall:t<LAND?fallAt(t):0,land:t-LAND,leg:t-LAND+.1,lap:t-LAP,lapx:420,cut:t-LAP-.62,type:t>LAP+.7&&t<LAP+1.5?t:0,eyes:t>9.75&&t<9.87?.05:1});
 if(o)stand(o);
 if(t>OPEN){const X=SX+60,Y=FY-300*SK;ticks(t-OPEN-.02,X,Y,170,236,-2.5,-.65,6,O,12)}
 ticks(t-HUG-.02,X0A+10,BYA-60,150,214,-2.5,-1.15,5,O,10);
 if(t>LAND)ticks(t-LAND,l.X+585*KZ,BYZ-230*KZ,215,300,-2.65,-.5,8,O,13);
 // where the reference had its contact lines
 if(t>SERV){[['Websites','Online shops'],['SEO','Branding']].forEach((r,i)=>{const s=r.join('   /   '),a=SERV+i*.1,Y=1262+i*74;arise2(s,Y,54,t,a)})}
 if(t>CTA){const s=sp(t-CTA,13,9),kk=.62,w1=ww('COMMENT')*kk,w2=ww('SITE')*kk,pad=38,gp=30,TW=w1+gp+w2+pad*2,X=540-TW/2,Y=1486;x.save();x.beginPath();x.rect(0,Y-40,W,170);x.clip();x.translate(0,(1-s)*170);word('COMMENT',X,Y+11,kk,K);const pr=Math.sin(Math.PI*g(t,CTA+.55,CTA+.8));x.translate(X+w1+gp+(w2+pad*2)/2,Y+45);x.scale(1-.07*pr,1-.07*pr);x.fillStyle=O;x.beginPath();x.roundRect(-(w2+pad*2)/2,-52,w2+pad*2,104,52);x.fill();word('SITE',-w2/2,-34,kk,K);x.restore();ticks(t-CTA-.62,X+w1+gp+(w2+pad*2)/2,Y+45,150,190,-1.0,1.0,5,O,9)}}
const arise2=(s,Y,z,t,a)=>{if(t<a)return;x.save();x.beginPath();x.rect(0,Y-z,W,z*1.42);x.clip();x.font=z+'px Ar';x.direction='ltr';x.textAlign='center';x.fillStyle=K;x.fillText(s,540,Y+(1-sp(t-a,11,9))*z*1.5);x.restore()};
const FAST=[[TURN,TURN+.14],[BACK,BACK+.14],[LEAP-.02,HUG+.06,16],[JUMP,LAND+.1,24],[OPEN-.02,OPEN+.16],[LAP,LAP+.3],...PT.map(p=>[p[0],p[0]+.14])];
