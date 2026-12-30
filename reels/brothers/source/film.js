// 17 s. the two brothers and the real work. 120 bpm, every cut on a beat (minus half a frame)
(()=>{const DU=17,I='#121212',C='#FF4D55',P='#F4F3EF',TAU=Math.PI*2,HF=1/60;window.DUR=DU;
const mix=(a,b,u)=>a+(b-a)*u,sm=u=>{u=cl(u);return u*u*(3-2*u)},g=(t,a,b)=>cl((t-a)/(b-a)),on=(t,a,b)=>t>=a-HF&&t<b-HF,dec=(t,a,k)=>t<a?0:Math.exp(-(t-a)*k),spr=(u,f=11,d=6)=>u<=0?0:1-Math.exp(-d*u)*Math.cos(f*u);
const HALO=new Path2D(BP.halo),RAYS=BP.rays.map(p=>new Path2D(p)),HORN=new Path2D(BP.horns),LET=BP.L.map(l=>[new Path2D(l[0]),l[1],l[2]]);
const fillbg=c=>{x.fillStyle=c;x.fillRect(0,0,W,H)};
const txt=(s,X,Y,z,c,al='left')=>{x.save();x.font=`800 ${z}px HK`;x.letterSpacing=-.045*z+'px';x.textAlign=al;x.fillStyle=c;x.fillText(s,X,Y);x.restore()};
const wid=(s,z)=>{x.save();x.font=`800 ${z}px HK`;x.letterSpacing=-.045*z+'px';const w=x.measureText(s).width;x.restore();return w};
// lines rise out of their own baseline
const rise2=(s,X,Y,z,c,u,al)=>{if(u<=0)return;x.save();x.beginPath();x.rect(0,Y-z*.86,W,z*1.12);x.clip();txt(s,X,Y+(1-eo(u))*z*1.1,z,c,al);x.restore()};
const poly=(p,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineJoin='miter';x.miterLimit=2.4;x.lineCap='butt';x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const ik=(a,b,l,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,h=Math.sqrt(Math.max(0,l*l-d*d/4));return[(a[0]+b[0])/2-dy/d*h*s,(a[1]+b[1])/2+dx/d*h*s]};
// one brother. x,y centre of the head, s 1 = radius 65
function bro(o){const c=o.c,s=o.s,sq=o.sq||0;x.save();x.translate(o.x,o.y);x.rotate(o.r||0);x.scale(s*(1+sq),s*(1-sq));
 if(o.feet)o.feet.forEach((f,i)=>{const h=[i?24:-24,48],k=ik(h,[f[0],f[1]-8],32,f[2]??0),d=f[3]??(i?1:-1);poly(f[2]?[h,k,[f[0],f[1]-8],[f[0]+18*d,f[1]-8]]:[h,[f[0],f[1]-8],[f[0]+18*d,f[1]-8]],17,c)});
 if(o.hands)o.hands.forEach((f,i)=>{if(!f)return;const h=[i?50:-50,16];poly(f[2]?[h,ik(h,f,f[3]||34,f[2]),f]:[h,f],16,c)});
 x.fillStyle=c;x.beginPath();x.arc(0,0,65,0,TAU);x.fill();
 const lx=o.lx||0,ly=o.ly||0,op=o.op??1;x.save();x.beginPath();x.arc(0,0,65,0,TAU);x.clip();x.fillStyle=o.e;
 if(o.hap){x.strokeStyle=o.e;x.lineWidth=8.5;for(const X of[-26,14]){x.beginPath();x.moveTo(X-16+lx,6);x.bezierCurveTo(X-11+lx,-17,X+11+lx,-17,X+16+lx,6);x.stroke()}}
 else{if(o.lid>0){x.beginPath();const L=mix(-40,0,o.lid);x.moveTo(-80,L-15*o.lid);x.lineTo(-5+lx,L);x.lineTo(90,L-13*o.lid);x.lineTo(90,80);x.lineTo(-80,80);x.clip()}
 for(const X of[-24,14]){x.beginPath();x.ellipse(X+lx,-2+ly+(1-op)*6,11,Math.max(2.5,25*op),7*Math.PI/180,0,TAU);x.fill()}}x.restore();
 x.fillStyle=o.a;if(o.who){const k=o.hk??1;if(k>0){x.save();x.translate(0,-30);x.scale(mix(.7,1,k),k);x.translate(0,30);x.fill(HORN);x.restore()}}
 else{x.save();x.translate(8+(o.hx||0),-93-(o.hy||0));x.rotate(o.hr||0);x.fill(HALO);const k=o.ray??1;if(k>0)for(const r of RAYS){x.save();x.scale(mix(.55,1,k),mix(.55,1,k));x.globalAlpha=cl(k*3);x.fill(r);x.restore()}x.restore()}
 x.restore()}
const blink=(t,...L)=>L.reduce((m,a)=>Math.min(m,Math.abs(t-a)<.075?Math.abs(t-a)/.075:1),1)*.92+.08;
const im=(n,i)=>IMG[key(n,i)],id=(tl,st=0,f=24)=>Math.max(0,Math.min(71,st+Math.floor(tl*f)));
const shadow=(b,y,a=.32)=>{x.shadowColor=`rgba(0,0,0,${a})`;x.shadowBlur=b;x.shadowOffsetY=y};
function web(m,X,Y,w,r=0,sh=1){const h=w*.625,b=w*.042;x.save();x.translate(X,Y);x.rotate(r);x.save();if(sh)shadow(70,40);x.fillStyle='#fff';x.beginPath();x.roundRect(-w/2,-h/2-b,w,h+b,w*.022);x.fill();x.restore();x.save();x.beginPath();x.roundRect(-w/2,-h/2-b,w,h+b,w*.022);x.clip();x.fillStyle='#fff';x.fillRect(-w/2,-h/2-b,w,b+2);for(let i=0;i<3;i++){x.fillStyle=[I,I,C][i];x.beginPath();x.arc(-w/2+b*(.62+i*.62),-h/2-b/2,b*.17,0,TAU);x.fill()}if(m)x.drawImage(m,-w/2,-h/2,w,h);x.restore();x.restore()}
function tel(m,X,Y,w,r=0,sh=1){const h=w*1688/780,b=w*.034;x.save();x.translate(X,Y);x.rotate(r);x.save();if(sh)shadow(80,46,.4);x.fillStyle='#0a0a0a';x.beginPath();x.roundRect(-w/2-b,-h/2-b,w+2*b,h+2*b,w*.155);x.fill();x.restore();x.save();x.beginPath();x.roundRect(-w/2,-h/2,w,h,w*.125);x.clip();if(m)x.drawImage(m,-w/2,-h/2,w,h);x.restore();x.restore()}
const burst=(X,Y,q,R,c,n=9,a0=-Math.PI,a1=0,w=22)=>{if(q<=0||q>=1)return;const o=1-(1-q)**3;for(let i=0;i<n;i++){const a=mix(a0,a1,n>1?i/(n-1):0),A=mix(.35,1,o)*R,B=A+R*.32*(1-q);x.strokeStyle=c;x.lineWidth=w*(1-q*q);x.beginPath();x.moveTo(X+Math.cos(a)*A,Y+Math.sin(a)*A);x.lineTo(X+Math.cos(a)*B,Y+Math.sin(a)*B);x.stroke()}};
// ---- 1 and 2: the two posters, same face, same place
const Z1=196;function one(t){fillbg(P);const z=1+.03*t/1.5,f=g(t,.08,.34),hit=dec(t,.34,9)*Math.sin((t-.34)*32);x.save();x.translate(540,1400);x.scale(z,z);x.translate(-540,-1400);
 bro({x:540,y:1450,s:6.4,c:I,e:P,a:C,sq:.035*hit,hy:mix(26,0,f*f)+Math.max(0,3*hit),hr:mix(-.1,0,sm(f)),ray:t<.34?0:eo(g(t,.34,.6)),ly:mix(-13,0,sm(g(t,.5,.7))),lx:mix(6,0,sm(g(t,.5,.7))),op:blink(t,.98)});x.restore();
 txt('one is nice.',60,300,Z1,I)}
function two(t){fillbg(I);const q=t-1.5,z=1.03+.05*q,k=g(q,.06,.2),sl=g(q,.42,.5),hit=dec(q,.5,10)*Math.sin((q-.5)*34);x.save();x.translate(540+(hit*8),1400);x.scale(z,z);x.translate(-540,-1400);
 bro({who:1,x:540,y:1450,s:6.4,c:C,e:I,a:C,hk:spr(k*.9+Math.max(0,q-.2),13,8),sq:-.03*dec(q,.1,10)*Math.cos(q*30)+.03*hit,lid:sl,lx:-12*sm(g(q,.85,1.0)),op:1});x.restore();
 txt('one is',60,300,Z1,P);if(q>.5-HF)txt('not.',60+wid('one is ',Z1),300,Z1,P)}
// ---- the word, the two heads are the two o
const LK=1.2;const oPos=(i,Y)=>[540+BP['o'+i][0]*LK,Y+BP['o'+i][1]*LK];
function letters(t,a,Y,c,from){for(const[p,X,y,]of LET){const row=y>50?1:0,o=BP['o'+row],d=Math.abs(X-o[0]),u=spr(Math.max(0,t-a-d*.00042),15,9);if(u<=0)continue;x.save();x.translate(540,Y);x.scale(LK,LK);x.translate(mix(o[0]-X,0,u),0);x.translate(X,y);x.scale(cl(u*1.2),cl(u*1.2));x.translate(-X,-y);x.fillStyle=c;x.fill(p);x.restore()}}
function logo(t){fillbg(I);const q=t-3,cr=.3,Y=900,go=sm(g(q,.55,.85)),hit=dec(q,cr,8)*Math.sin((q-cr)*30);letters(t,3.72,Y,P);
 for(const i of[1,0]){const sd=i?1:-1,u=g(q,0,cr),[ox,oy]=oPos(i,Y),S=mix(3.4,LK,go),bx=540+sd*mix(760,221+Math.max(0,24*dec(q,cr,6)*Math.sin((q-cr)*14)),u*u*(2-u)),by=930-Math.sin(go*Math.PI)*130;
 bro({who:i,x:mix(bx,ox,go),y:mix(by,oy,go),s:S,c:P,e:I,a:C,sq:-.09*hit*(1-go),lx:-sd*mix(14,0,sm(g(q,.95,1.1))),op:blink(q,cr+.02,1.22),lid:i?1:0,r:sd*mix(.35,0,u),hy:5*Math.max(0,hit)})}}
// ---- 3: beautiful. he stamps, the site changes
const GD=[['scoop_d','scoop_m','#F6D9CF',I,'Scoop','online shop',0,2],['navarro_d','navarro_m','#FF4A0B',I,'Carter Studio','photographer',2,2],['kringle_d','kringle_m','#D3F260',I,'Kringle','creative agency',0,0]];
function nice(t){const q=t-4.5,i=Math.min(2,Math.floor(q+HF)),l=q-i,G=GD[i];fillbg(G[2]);
 const land=.1,u=spr(Math.max(0,l+.02),12,8),bx=540,by=1130,bw=940,top=by-bw*.625/2-bw*.042;
 txt('he makes it',64,240,104,G[3]);rise2('beautiful.',60,425,196,G[3],i?1:g(l,.0,.3));
 const dy=(1-u)*760,pr=14*dec(l,land,9)*Math.cos((l-land)*26);
 web(im(G[0],id(l,G[6])),bx,by+dy+pr,bw,(1-u)*.05);
 const v=spr(Math.max(0,l-.12),11,7);tel(im(G[1],id(l,G[7])),860,1590+(1-v)*800,252,mix(.2,.045,v));
 rise2(G[4],64,1560,88,G[3],g(l,.14,.42));rise2(G[5],66,1632,50,G[3],g(l,.2,.48));
 const nx=l>.7?g(l,.7,1):0,j=Math.sin(nx*Math.PI*.5),pre=l<land?1-l/land:0,cy=top+pr-112*1.28;
 const up=nx>0?j*120:pre*pre*120,cr=dec(l,land,9)*Math.cos((l-land)*24);
 bro({x:842,y:cy-up,s:1.28,c:I,e:G[2],a:G[2]=='#FF4A0B'?P:C,sq:up>5?-.05:.09*cr,feet:up>12?[[-46,92],[46,92]]:[[-24,112],[24,112]],hands:up>12?[[-92,-34,1,34],[92,-34,-1,34]]:[[-84,52],l>.3&&l<.75?[84+7*Math.sin(l*30),-66,-1,36]:[84,52]],hap:l>.24&&l<.72,op:1,ly:up>5?8:0,lx:-9,hy:up*.09+6*Math.max(0,cr),ray:mix(.75,1.1,dec(l,land,4))});
 burst(842,top+pr,g(l,land,land+.3),190,G[3],7,-Math.PI*.97,-Math.PI*.03,16)}
// ---- 4: sell. he reaches over and presses the real button
const BD=[['slice_m','#FFA51F',I,'Slice Town','pizza and burgers',.236,.949,0],['sarsif3_m','#1B1503','#FFD60A','Sarsif Food','street food',.5,.525,0],['obj_m','#4A1FA8',P,'OBJ','agency',.375,.568,0]];
function sell(t){const q=t-7.5,i=Math.min(2,Math.floor(q+HF)),l=q-i,G=BD[i],tap=.5-HF;fillbg(G[1]);
 txt('he makes it',64,240,104,G[2]);rise2('sell.',60,425,196,G[2],i?1:g(l,0,.3));
 const u=spr(Math.max(0,l+.02),12,8),w=560,h=w*1688/780,px=700,pr=dec(l,tap,12),X=px+(1-u)*700,Y=1160,s0=1-.018*pr;
 x.save();x.translate(X,Y);x.scale(s0,s0);x.rotate((1-u)*.12);x.translate(-X,-Y);tel(im(G[0],l<tap+.12?0:id(l-tap-.12,0,70)),X,Y,w);
 const Bx=px-w/2+G[5]*w,By=Y-h/2+G[6]*h;x.restore();
 const cx=196,cy=1560,S=1.75,rch=sm(g(l,.3,tap))-sm(g(l,tap+.1,tap+.32)),hx=mix(84,(Bx-cx)/S,rch),hyy=mix(52,(By-cy)/S,rch);
 burst(Bx,By,g(l,tap,tap+.34),150,G[2]==I?I:P,10,-Math.PI,Math.PI*.8,17);
 bro({who:1,x:cx+14*rch,y:cy,s:S,c:G[1]=='#FFA51F'?I:P,e:G[1],a:C,lid:1,lx:12,ly:mix(0,(By<1200?-9:3),rch),sq:.05*pr,r:.09*rch,feet:[[-24-8*rch,112],[24,112]],hands:[[-52,58,1,40],rch>.02?[hx,hyy]:[84,52]],hk:1+.12*pr,op:1});
 rise2(G[3],64,650,56,G[2],g(l,.1,.36));rise2(G[4],65,700,36,G[2],g(l,.16,.42))}
// ---- 5: the bump
function bump(t){fillbg(C);const q=t-10.5,h=.5-HF,u=g(q,0,.3),wi=sm(g(q,.22,.4)),b=q<h?wi*0:1,p=q<h?sm(g(q,.4,h)):1,hit=dec(q,h,7)*Math.sin((q-h)*30),z=1+.05*g(q,0,1.5)+.05*dec(q,h,8);
 x.save();x.translate(540+7*hit,1180);x.scale(z,z);x.translate(-540,-1180);const S=2.55,D=mix(97,97,p)*S*.93,jump=q>.62&&q<1.12?Math.sin((q-.62)/.5*Math.PI):0;
 burst(540,1290,g(q,h,h+.45),470,P,5,-Math.PI*.68,-Math.PI*.32,34);
 for(const i of[0,1]){const sd=i?1:-1,X=540+sd*(D+(1-eo(u))*620),hd=[mix(70,97*.93,p)*-sd,mix(18,-4,p)-(i?0:0)],o=i?[92,34,-1,38]:[-84,52+(-70*jump)],yy=1320-(i?0:jump*90);
 bro({who:i,x:X,y:yy,s:S,c:I,e:C,a:P,lid:i?1:0,hap:!i&&q>h&&q<1.35,lx:-sd*13,op:1,sq:.05*hit,feet:!i&&jump>.1?[[-46,92],[46,92]]:[[-24,112],[24,112]],hands:i?[hd,[52,58,-1,42]]:[o,hd],ray:i?1:1+.14*dec(q,h,3),hy:jump*12})}
 x.restore();
 rise2('one good.',64,300,176,I,g(q,.0,.28));rise2('one bad.',64,470,176,I,g(q,.1,.38));if(q>=h-HF)rise2('one studio.',64,640,176,P,g(q,h,h+.26))}
// ---- 6: the wall of work, they run past it
const WL=[['scoop_d',2],['barbor_d',50],['kringle_d',50],['slice_d',0],['navarro_d',0]],WM=[['kringle_d',0],['sarsif3_d',50],['navarro_d',50],['scoop_d',50],['kringle2_d',50]],WN=[['obj_d',0],['kringle2_d',0],['barbor_d',0],['scoop_d',25],['sarsif3_d',0]];
const SV=['websites.','online shops.','SEO.','branding.'];
function run(t,o){const ph=t*2.5*TAU;const ft=k=>{const a=ph+k*Math.PI,c=Math.cos(a),s=Math.sin(a);return[k?18+c*40:-18+c*40,112-Math.max(0,s)*42,-1,1]};bro({...o,y:o.y-Math.abs(Math.sin(ph))*16,feet:[ft(0),ft(1)],hands:[[-60+30*Math.cos(ph),44-10*Math.sin(ph),1,34],[62+30*Math.cos(ph+Math.PI),40,1,34]],r:.1})}
function wall(t){fillbg(P);const q=t-12,k=Math.max(0,Math.min(3,Math.floor((q+HF)/.5+1e-6))),l=q-k*.5;x.save();x.translate(540,900);x.rotate(-.075);const z=mix(1.16,1,eo(g(q,0,.45)));x.scale(z,z);
 [WL,WM,WN].forEach((R,r)=>{const w=620,st=w+34,dir=r%2?-1:1,off=((q*430*dir)+(r*210))%(st*5);for(let i=-6;i<8;i++){const X=i*st+off-300;if(X<-1100||X>1100)continue;const e=R[((i%5)+5)%5];web(im(e[0],e[1]),X,(r-1)*448,w,0,1)}});x.restore();
 x.fillStyle=C;x.fillRect(0,0,W,470);const s=SV[k],zz=Math.min(230,230*950/wid(s,230));txt('we do',64,205,92,I);x.save();x.beginPath();x.rect(0,225,W,240);x.clip();txt(s,60,410+(1-eo(g(l,0,.16)))*220,zz,P);x.restore();
 x.fillStyle=I;x.fillRect(0,1340,W,580);const e=mix(-420,0,eo(g(q,0,.5)));
 run(t,{x:350+e,y:1770-112*1.75,s:1.75,c:P,e:I,a:C,lx:12,op:blink(q,.9),hy:4+3*Math.sin(t*31)});run(t+.13,{who:1,x:730+e,y:1770-112*1.75,s:1.75,c:P,e:I,a:C,lid:1,lx:12})}
// ---- 7: the card
function card(t){fillbg(I);const q=t-14,Y=830,go=sm(g(q,0,.36));letters(t,14.3,Y,P);
 for(const i of[1,0]){const sd=i?1:-1,[ox,oy]=oPos(i,Y),sx=i?730:350,hit=dec(q,.36,9)*Math.sin((q-.36)*30);const look=sm(g(q,1.35,1.5))-sm(g(q,2.3,2.45));
 bro({who:i,x:mix(sx,ox,go),y:mix(1574,oy,go)-Math.sin(go*Math.PI)*260,s:mix(1.75,LK,go),c:P,e:I,a:C,sq:.1*hit,lid:i?1:0,lx:mix(0,i?-8:4,look),ly:(i?4:10)*look,op:blink(q,1.33,2.4+i*.12),hy:5*Math.max(0,hit)+1.5*Math.sin(t*4)})}
 const b=spr(Math.max(0,q-1),13,8),pr=dec(q,1.75,11);if(b>0){x.save();x.translate(540,1330);x.scale(b*(1-.06*pr),b*(1-.06*pr));x.fillStyle=C;x.beginPath();x.roundRect(-390,-92,780,184,92);x.fill();txt('comment SITE',-6,32,104,I,'center');x.restore();burst(540,1330,g(q,1.75,2.1),470,C,12,-Math.PI*.95,-Math.PI*.05,18)}
 rise2('websites. online shops. SEO. branding.',540,1560,46,P,g(q,1.15,1.45),'center')}
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;if(on(t,-1,1.5))one(t);else if(on(t,0,3))two(t);else if(on(t,0,4.5))logo(t);else if(on(t,0,7.5))nice(t);else if(on(t,0,10.5))sell(t);else if(on(t,0,12))bump(t);else if(on(t,0,14))wall(t);else{card(t);
 const u=g(t,16.62,16.98);if(u>0){const[ox,oy]=oPos(0,830);x.save();x.beginPath();x.arc(mix(ox,540,sm(u)),mix(oy,960,sm(u)),70+1250*u*u*u,0,TAU);x.clip();one(0);x.restore()}}};
window.need=async t=>{const L=[];const T=t+HF;if(T>=4.5&&T<7.5+.02){for(const d of[-.012,.012]){const q=t+d-4.5,i=Math.max(0,Math.min(2,Math.floor(q+HF))),l=q-i,G=GD[i];L.push(key(G[0],id(l,G[6])),key(G[1],id(l,G[7])))}}
 if(T>=7.48&&T<10.52)for(const d of[-.012,.012]){const q=t+d-7.5,i=Math.max(0,Math.min(2,Math.floor(q+HF))),l=q-i,G=BD[i];{L.push(key(G[0],0));for(let j=id(l-.66,0,70);j<=id(l-.58,0,70);j++)L.push(key(G[0],j))}}
 if(T>=11.98&&T<14.02)for(const e of[...WL,...WM,...WN])L.push(key(e[0],e[1]));await want(L)};
window.SUB=t=>(t>=4.5&&t<10.5)||(t>=12&&t<14)?8:10;
})();
