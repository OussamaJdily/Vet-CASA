// 17 s, one camera, no cuts. the laptop is the jaw. 120 bpm
(()=>{const DU=33,I='#0E0E0F',B='#ECE9E2',S='#FF4A1C',G='#B9B4A9',HF=1/60;window.DUR=DU;
const mix=(a,b,u)=>a+(b-a)*u,sm=u=>{u=cl(u);return u*u*(3-2*u)},g=(t,a,b)=>cl((t-a)/(b-a)),dec=(t,a,k)=>t<a?0:Math.exp(-(t-a)*k),ex=u=>{u=cl(u);return u>=1?1:1-Math.pow(2,-10*u)},io=u=>{u=cl(u);return u<.5?8*u**4:1-8*(1-u)**4};
const WF=new Path2D(BP.w),WU=new Path2D(BP.full),LD=new Path2D(BP.l),EY=new Path2D(BP.eye),NM=new Path2D(BP.name);
const EC=[178,154.5],LX=[36,268],LY=[266,400],LC=[152,333],SK=-22/134;
const fill=c=>{x.fillStyle=c;x.fillRect(-9e3,-9e3,2e4,2e4)};
const txt=(s,X,Y,z,c,al='left')=>{x.save();x.font=`700 ${z}px HK`;x.letterSpacing=-.05*z+'px';x.textAlign=al;x.fillStyle=c;x.fillText(s,X,Y);x.restore()};
const rise=(s,X,Y,z,c,u,o=0,al)=>{if(u<=0||o>=1)return;x.save();x.beginPath();x.rect(-50,Y-z*.84,W+100,z*1.1);x.clip();txt(s,X,Y+(1-ex(u))*z*1.1-o*o*z*1.4,z,c,al);x.restore()};
const slab=(w,h)=>{const k=-SK*h/2;x.beginPath();x.moveTo(-w/2+k,-h/2);x.lineTo(w/2+k,-h/2);x.lineTo(w/2-k,h/2);x.lineTo(-w/2-k,h/2);x.closePath()};
// every page the same: the grey website everybody has
const PC={};const PG=(k,v)=>{const id=k+'_'+(v?1:0);if(!PC[id]){const c=document.createElement('canvas');c.width=1060;c.height=600;const o=x;x=c.getContext('2d');x.setTransform(4,0,0,4,530,300);PG0(k,v);x=o;PC[id]=c}x.drawImage(PC[id],-132.5,-75,265,150)};
const PG0=(k,v)=>{x.save();slab(232,134);x.clip();x.transform(1,0,SK,1,0,0);x.fillStyle=v?'#CBC7BD':'#D3CFC5';x.fillRect(-160,-80,320,160);x.fillStyle='#A9A59B';x.fillRect(-104,-58,26,7);for(let i=0;i<3;i++)x.fillRect(48+i*20,-57,13,5);x.fillStyle='#B7B3A9';
 if(k%3==0){x.fillRect(-104,-38,96,72);x.fillStyle='#A9A59B';x.fillRect(4,-30,92,11);x.fillRect(4,-14,70,11);x.fillRect(4,10,38,14)}
 else if(k%3==1){x.fillRect(-104,-38,208,52);for(let i=0;i<3;i++)x.fillRect(-104+i*71,22,66,34)}
 else{x.fillStyle='#A9A59B';x.fillRect(-62,-34,124,12);x.fillRect(-42,-17,84,8);x.fillStyle='#B7B3A9';for(let i=0;i<4;i++)x.fillRect(-104+i*53,4,48,52)}x.restore()};
// ---- the camera on the wolf: (ux,uy) of the mark's own units sits at the middle of the screen
const S0=15.6,S1=2.36,VX=126,VY=700,PIT=262,ROW=158,SF=.60;
const KE=[S0,178,154.5+30/S0],KU=[S1,(540-61.04)/S1,(960-700)/S1],KF=[SF,204,150];
const go=(a,b,u)=>{if(u<=0)return a;if(u>=1)return b;const s=a[0]*Math.pow(b[0]/a[0],u),f=(1/s-1/a[0])/(1/b[0]-1/a[0]);return[s,mix(a[1],b[1],f),mix(a[2],b[2],f)]};
const cam=t=>{let k=go(KE,KU,io(g(t,2.55,3.9)));if(t>5.7)k=go(KU,KF,io(g(t,5.7,7.1)));if(t>8.45)k=go([SF*1.06,204,150],KU,io(g(t,8.45,9.4)));else if(t>7.1)k=[SF*(1+.06*g(t,7.1,8.45)),204,150];return{s:k[0],X:540-k[1]*k[0],Y:960-k[2]*k[0]}};
const BT=10-HF,vel=430;
function row(rr,t,off,pg){for(let k=-9;k<10;k++){const X=LC[0]+k*PIT+((off%PIT)+PIT)%PIT,n=k-Math.floor(off/PIT);x.save();x.translate(X,LC[1]+rr*ROW);pg(n,rr);x.restore()}}
const md=(a,b)=>((a%b)+b)%b,grey=(n,rr)=>PG(md(n+rr,3),md(n+rr,2));
function belt(t,s){const q=Math.min(t,BT),off=(BT-q)*vel,fall=Math.max(0,t-BT);
 const ra=1-g(Math.log(s),Math.log(.95),Math.log(2.2));if(ra>0&&t<BT)for(let a=-11;a<=11;a++){if(!a)continue;const d=a%2?-1:1,e=1-Math.pow(1-ra,3);x.save();x.translate((1-e)*d*2600,0);row(a,t,off*(a%2?-.55:.7)+a*97,grey);x.restore()}
 for(let k=-9;k<14;k++){const X=LC[0]+k*PIT+off%PIT,n=k-Math.floor(off/PIT);if(t>=BT&&k==0)continue;if(fall>.75)continue;const d=Math.abs(k);x.save();x.translate(X-(fall*vel*.35),LC[1]+Math.max(0,fall-d*.03)**2*1500);x.rotate(-fall*.7*(k<0?-1:1));PG(md(n,3),n&1);x.restore()}}
function eyefeed(t,al){x.save();x.clip(EY);x.fillStyle=B;x.fillRect(140,130,80,50);x.globalAlpha=al;const o=md(t*74,30),b=Math.floor(t*74/30);for(let i=-2;i<6;i++){x.save();x.translate(140+i*30-o+15,154);x.scale(.118,.118);PG(md(i+b,3),md(i+b,2));x.restore()}x.restore()}
// a line of type on its own cut slab
function plate(s,X,Y,z,bg,c,u,o=0){if(u<=0||o>=1)return;x.save();x.font=`700 ${z}px HK`;x.letterSpacing=-.05*z+'px';const w=x.measureText(s).width+z*.86,h=z*1.24;x.translate(X+w/2+h*.09-(1-ex(u))*(w+260)-o*o*(w+300),Y);x.fillStyle=bg;slab(w,h);x.fill();txt(s,-w/2+z*.45,z*.31,z,c);x.restore()}
function hunt(t){fill(B);const c=cam(t);const sh=t>=BT?dec(t,BT,8)*Math.sin((t-BT)*62):0;x.save();x.translate(c.X+30*sh,c.Y+20*sh);x.scale(c.s,c.s);
 if(c.s<14)belt(t,c.s);
 const up=sm(g(t,9.05,9.76)),dn=g(t,9.90-HF,BT),r=.235*up*(1-dn*dn*dn),bit=t>=BT;
 if(!bit&&c.s<1.6){const h=1-g(c.s,1,1.6);x.save();x.lineJoin='round';x.strokeStyle=B;x.lineWidth=26*h;x.beginPath();x.rect(-400,-600,1200,1000);x.clip();x.stroke(WU);x.restore()}
 x.save();if(!bit&&c.s<4){x.beginPath();x.rect(-400,-600,1200,1000);x.clip()}x.translate(404,400);x.rotate(r+.012*sh);x.translate(-404-10*up*(1-dn),-400-6*up*(1-dn));x.fillStyle=I;
 if(bit)x.fill(WF);else{x.fill(WU);x.beginPath();x.moveTo(121,396);x.lineTo(402.5,396);x.lineTo(440,520);x.lineTo(98,520);x.fill()}
 const al=g(c.s,4.5,10);if(al>0)eyefeed(t,al);x.restore();
 if(bit){x.save();x.translate(LC[0],LC[1]);const p=dec(t,BT,11);x.scale(1+.07*p*Math.cos((t-BT)*50),1-.09*p*Math.cos((t-BT)*50));x.translate(-LC[0],-LC[1]);x.fillStyle='#CBC7BD';x.fill(LD);x.save();x.clip(LD);x.fillStyle=S;x.beginPath();x.arc(74,262,260*ex(g(t,BT,BT+.3)),0,7);x.fill();x.restore();x.restore()}
 x.restore();
 const o1=g(t,2.45,2.68);rise('your clients',64,420,168,B,1,o1);rise('are scrolling.',64,580,168,B,1,o1);
 const o2=g(t,5.5,5.72);rise('past you.',64,340,168,I,g(t,3.5,3.85),o2);rise('past everyone.',64,500,150,I,g(t,4.25,4.6),o2);
 plate('every website',64,360,132,I,B,g(t,6.5,6.95),g(t,8.3,8.55));plate('looks the same.',64,540,132,I,B,g(t,7.0,7.45),g(t,8.36,8.61));
 if(t>=BT){txt('until something',64,340,136,I);txt('bites.',64,500,168,S)}}
// ---- through the slab: every site opens inside the last one
const Q=[['navarro_h','Carter Studio','photographer',0,1],['slice_h','Slice Town','pizza and burgers',0,1],['kringle_h','Kringle','creative agency',0,1],['scoop_h','Scoop','online shop',14,1],['sarsif_h','Sarsif Food','street food',0,1],['barbor_h','Barbor','barber shop',15,1]];
const T0=12,im=(n,i)=>IMG[key(n,i)],fi=(k,t)=>Math.max(0,Math.min(43,Q[k][3]+Math.round(Math.max(0,window.FT-T0-k+.1)*30)));
const zin=(t,T)=>t<T-.42?0:t<T-.02?.30*(1-Math.pow(1-g(t,T-.42,T-.12),4))+.03*g(t,T-.42,T-.02):mix(.33,1,ex(g(t,T-.02,T+.34)));
function layer(z,T,t,draw){ // a portrait slab that straightens as it fills the frame
 if(z<=0)return;const st=sm(g(z,.33,.97)),w=mix(860,W+44,st)*z,h=mix(1400,H+70,st)*z,sk=SK*(1-st)*.62;x.save();x.translate(540,960);x.rotate(-.05*(1-st));x.transform(1,0,sk,1,0,0);
 const b=(1-st)*16;if(b>.3){x.fillStyle=S;x.fillRect(-w/2-b,-h/2-b,w+2*b,h+2*b)}x.beginPath();x.rect(-w/2,-h/2,w,h);x.clip();draw(w,h);x.restore()}
function site(k,t,w,h){const m=im(Q[k][0],fi(k,t)),T=T0+k,p=1+.05*Math.max(0,t-T);const s=Math.max(w/1170,h/2532)*p;x.fillStyle=I;x.fillRect(-w/2,-h/2,w,h);if(m)x.drawImage(m,-1170*s/2,-h/2-(p-1)*h*.3,1170*s,2532*s)}
function tag(k,t){const T=T0+k,u=ex(g(t,T+.1,T+.42)),o=g(t,T+.82,T+.98);if(u<=0||o>=1||t<T)return;const [,n,s]=Q[k];x.font='700 62px HK';x.save();x.letterSpacing='-3.1px';const wn=x.measureText(n).width;x.restore();x.save();x.font='700 38px HK';x.letterSpacing='-1.9px';const ws=x.measureText(s).width;x.restore();const w=Math.max(wn,ws)+84,h=168;x.save();x.translate(64+w/2+14-(1-u)*(w+160)-o*o*(w+200),1475);x.fillStyle=B;slab(w,h);x.fill();txt(n,-w/2+42,-4,62,I);txt(s,-w/2+36,50,38,'#6b675e');x.restore()}
function dive(t){const z=mix(1,8.6,Math.pow(g(t,11.24,11.68),3.2));if(t<11.68){x.save();const c=cam(11),px=c.X+LC[0]*c.s,py=c.Y+LC[1]*c.s,f=sm(g(t,11.24,11.62));x.translate(mix(px,540,f),mix(py,960,f));x.scale(z,z);x.translate(-px,-py);hunt(t);x.restore()}else fill(S)}
function tunnel(t){if(t<T0+.4)dive(t);for(let k=0;k<6;k++){const T=T0+k,z=zin(t,T);if(z<=0||t>T+1.45)continue;const n=zin(t,T+1);const push=1+.9*Math.max(0,(n-.33)/.67);x.save();x.translate(540,960);x.scale(push,push);x.translate(-540,-960);layer(z,T,t,(w,h)=>site(k,t,w,h));x.restore();tag(k,t)}
 const z=zin(t,18);if(z>0)layer(z,18,t,(w,h)=>{x.scale(w/W,h/H);x.translate(-540,-960);wall(t)})}
// ---- the same wall again, and it turns over into real work
const TL=[['navarro_d',0],['scoop_d',2],['kringle2_d',25],['slice_d',0],['barbor_d',0],['obj_d',0],['navarro_d',50],['scoop_d',50],['kringle_d',0],['sarsif3_d',50],['barbor_d',50],['sarsif3_d',0]],TI=[];
function wall(t){x.fillStyle=B;x.fillRect(-60,-60,W+120,H+120);const di=g(t,21.35,21.98),s=mix(1.56,1.68,g(t,18,21.4))*Math.pow(8.2,Math.pow(di,2.6)),tt=t+40;x.save();x.translate(540,960);x.rotate(-.0*(1-di));x.scale(s,s);x.translate(-LC[0],-LC[1]);
 const sl=1-sm(g(t,20.6,21.4));
 const pos=u=>{ // the travelled distance, easing to a stop so the middle tile is dead centre
  const T1=21.4;if(u>=T1)return 0;const d=T1-u;return d<.8?Math.pow(d/.8,3)*.8/3*120:(.8/3+(d-.8))*120};const of=pos(t);
 for(let a=-5;a<=5;a++){const off=of*(a%2?-1:1)+(a%2?PIT/2:0);for(let k=-3;k<4;k++){const X=LC[0]+k*PIT+md(off,PIT)-(md(off,PIT)>PIT/2?PIT:0),n=k-Math.floor(off/PIT)-(md(off,PIT)>PIT/2?1:0),Y=LC[1]+a*ROW,ds=Math.hypot(X-LC[0],(Y-LC[1])*1.0),f=g(t,19+ds/900,19.34+ds/900),c=Math.cos(sm(f)*Math.PI),mid=a==0&&md(n,6)==0;x.save();x.translate(X,Y);const pop=1+.10*Math.sin(f*Math.PI);x.scale(Math.max(.02,Math.abs(c))*pop,pop);if(c>0)grey(n,a);else if(mid){x.fillStyle=S;slab(232,134);x.fill()}else{const m=TI[md(n+a*4+1,TL.length)];if(m)x.drawImage(m,-132.5,-75,265,150)}x.restore()}}
 x.restore();plate('look again.',64,330,150,S,I,g(t,18.5,18.9),g(t,21.05,21.3))}
async function tiles(){for(let i=0;i<TL.length;i++){if(TI[i])continue;const k=key(TL[i][0],TL[i][1]);await want([k]);const c=document.createElement('canvas');c.width=1060;c.height=600;const o=x;x=c.getContext('2d');x.imageSmoothingQuality='high';x.setTransform(4,0,0,4,530,300);slab(232,134);x.clip();x.drawImage(IMG[k],-128,-67,256,160);x=o;TI[i]=c}}
// ---- one orange shape, four jobs. q = corners tl tr br bl
const spr=(u,f=9,d=7)=>u<=0?0:1-Math.exp(-d*u)*Math.cos(f*u),qd=(cx,cy,w,h,k=.09,tp=0)=>[cx-w/2+k*h/2+tp,cy-h/2,cx+w/2+k*h/2-tp,cy-h/2,cx+w/2-k*h/2,cy+h/2,cx-w/2-k*h/2,cy+h/2];
const path=q=>{x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.lineTo(q[4],q[5]);x.lineTo(q[6],q[7]);x.closePath()},lq=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u));
const end=t=>({s:1.62,X:540-1.62*206,Y:690}),A1=22,A2=23.5,A3=24.5,A4=26,A5=27;
const JQ=()=>{const e=end(0),X=u=>e.X+u*e.s,Y=v=>e.Y+v*e.s;return[X(58),Y(266),X(268),Y(266),X(246),Y(400),X(36),Y(400)]};
const RK=t=>{const a=sm(g(t,A3+.5,A3+.68)),b=sm(g(t,A3+.75,A3+.93)),c=sm(g(t,A3+1.0,A3+1.18));return 3-a-b-c};
const RY=i=>800+i*212;
function jobs(t){const u1=spr(t-A1+.02),u2=spr(t-A2+.02),u3=spr(t-A3+.02),u4=spr(t-A4+.02),u5=ex(g(t,A5-HF,A5+.42));
 const bgs=t<A2-HF?I:t<A3-HF?B:t<A4-HF?G:B;fill(bgs);const F0=qd(540,960,1500,2300,0),F1=qd(540,1075,900,640),F2=qd(540,1190,640,680,0,46),F3=qd(540,RY(RK(t)),880,170),F4=qd(540,1130,640,860,0);
 let q=t<A2-HF?lq(F0,F1,u1):t<A3-HF?lq(F1,F2,u2):t<A4-HF?lq(F2,F3,u3):t<A5-HF?lq(qd(540,RY(0),880,170),F4,u4):lq(F4,JQ(),u5);
 const W1=[['Websites',B,A1,A2],['Online shops',I,A2,A3],['SEO',I,A3,A4],['Branding',I,A4,A5]];for(const[s,c,a,b]of W1)if(t>=a-HF&&t<b-HF)rise(s,58,470,s.length>9?186:232,c,g(t,a+.02,a+.36));
 if(t>=A3-HF&&t<A4-HF){const p=RK(t);for(let i=0;i<3;i++){const y=RY(i+cl(1-(p-i)));const e=ex(g(t,A3+i*.05,A3+.35+i*.05));x.save();x.translate((1-e)*1300,0);x.fillStyle='#A39E93';path(qd(540,y,880,170));x.fill();x.fillStyle='#8E897E';path(qd(270,y-22,250,26));x.fill();path(qd(370,y+26,460,18));x.fill();x.restore()}}
 if(t>=A4-HF&&t<A5+.4){const o=t<A5-HF?ex(g(t,A4+.08,A4+.5)):1-g(t,A5-HF,A5+.22);for(const[d,c]of[[-1,I],[1,G]]){x.save();x.translate(540+d*mix(0,205,o),1130+20*o);x.rotate(d*.11*o);x.scale(mix(.6,.8,o),mix(.6,.8,o));x.fillStyle=c;if(o>.02){x.fillRect(-320,-430,640,860)}x.restore()}}
 if(t>=A2-HF&&t<A3-HF){const h=ex(g(t,A2+.1,A2+.42));x.strokeStyle=I;x.lineWidth=34;x.lineCap='butt';x.beginPath();x.moveTo(400,(q[1]+q[3])/2+4);const hy=(q[1]+q[3])/2;x.lineTo(400,hy-70*h);x.arc(540,hy-70*h,140,Math.PI,0);x.lineTo(680,hy+4);x.save();x.beginPath();const cp=new Path2D();x.restore();x.save();x.globalAlpha=h>.02?1:0;x.beginPath();x.moveTo(400,hy+30);x.lineTo(400,hy+30-100*h);x.arc(540,hy+30-100*h,140,Math.PI,0);x.lineTo(680,hy+30);x.stroke();x.restore()}
 x.fillStyle=S;path(q);x.fill();
 if(t<A2-HF){const m=im('navarro_d',Math.min(71,Math.round(Math.max(0,window.FT-A1-.2)*30))),i=lq(qd(540,960,1380,2050,0),qd(540,1100,836,520),u1);x.save();path(i);x.clip();x.fillStyle=I;x.fillRect(0,0,W,H);if(m){const w=i[2]-i[0],h=i[7]-i[1];x.transform(w,0,i[6]-i[0],h,i[0],i[1]);x.drawImage(m,0,0,1,w*.625/h)}x.restore();for(let n=0;n<3;n++){x.fillStyle=I;x.beginPath();x.arc(q[0]+58+n*42,q[1]+30,11*cl(u1),0,7);x.fill()}}
 else if(t<A3-HF){const a=[.3,.55,.8].filter(d=>t>=A2+d-HF).length,p=a?dec(t,A2+[0,.3,.55,.8][a],10):0;if(a){x.save();x.translate(842,900);x.scale(1+.22*p,1+.22*p);x.fillStyle=I;x.beginPath();x.arc(0,0,86,0,7);x.fill();txt(''+a,-3,37,108,B,'center');x.restore()}
  const n=ex(g(t,A2+.12,A2+.45));if(n>0){x.save();x.translate(540,1235);x.scale(.92*n,.92*n);x.translate(-206,-200);x.fillStyle=I;x.fill(WF);x.fillStyle=B;x.fill(LD);x.restore()}}
 else if(t<A4-HF){const y=RY(RK(t)),n=ex(g(t,A3+.2,A3+.45));if(n>0){x.save();x.translate(0,y);x.fillStyle=I;path(qd(290,-22,290,28));x.fill();path(qd(380,28,480,18));x.fill();x.translate(850,0);x.scale(n,n);x.strokeStyle=I;x.lineWidth=17;x.beginPath();x.arc(-8,-8,34,0,7);x.moveTo(17,17);x.lineTo(46,46);x.stroke();x.restore()}}
 else{const n=t<A5-HF?ex(g(t,A4+.1,A4+.5)):1-g(t,A5-HF,A5+.12);if(n>0){x.save();path(q);x.clip();x.translate(540,1130+(1-n)*700);x.scale(1.3,1.3);x.translate(-206,-200);x.fillStyle=I;x.fill(WF);x.fillStyle=B;x.fill(LD);x.restore()}}}
// ---- he comes up behind it, and it closes
function card(t){const q=t-27.45,e=end(t),zz=g(t,31.95,32.95);fill(B);x.save();
 if(zz>0){const u=io(zz),s=e.s*Math.pow(S0/e.s,u),f=(1/s-1/e.s)/(1/S0-1/e.s);const cx=mix((540-e.X)/e.s,EC[0],f),cy=mix((930-e.Y)/e.s,EC[1],f);x.translate(540,930);x.scale(s/e.s,s/e.s);x.translate(-(e.X+cx*e.s),-(e.Y+cy*e.s))}
 const up=ex(g(q,0,.5)),sn=1.05-HF,op=.17*sm(g(q,.2,.75)),dn=g(q,sn-.1,sn),r=op*(1-dn**3),hit=dec(q,sn,9)*Math.sin((q-sn)*55);
 x.save();x.translate(e.X+12*hit,e.Y+9*hit);x.scale(e.s,e.s);x.save();x.beginPath();x.rect(-200,-300,900,700);x.clip();x.translate(0,(1-up)*430);x.translate(404,400);x.rotate(r);x.translate(-404,-400);x.fillStyle=I;if(q>=sn)x.fill(WF);else{x.fill(WU);x.beginPath();x.moveTo(121,396);x.lineTo(402.5,396);x.lineTo(440,520);x.lineTo(98,520);x.fill()}if(zz>0)eyefeed(t-33,g(zz,.3,.6));x.restore();
 const p=dec(q,sn,11)*Math.cos((q-sn)*50);x.save();x.translate(LC[0],400);x.scale(1+.05*p,1-.08*p);x.translate(-LC[0],-400);if(q<sn){x.strokeStyle=B;x.lineWidth=22;x.lineJoin='round';x.stroke(LD)}x.fillStyle=S;x.fill(LD);x.restore();x.restore();
 const n=ex(g(q,sn,sn+.34)),k=4.62*.955/(BP.nb[2]-BP.nb[0])*200,nw=(BP.nb[2]-BP.nb[0])*k;if(q>=sn-HF){x.save();x.beginPath();x.rect(0,1370,W,190);x.clip();x.translate(540-nw/2-BP.nb[0]*k,1515+(1-n)*180);x.scale(k,k);x.fillStyle=I;x.fill(NM);x.restore()}
 rise('be the one',64,340,150,I,g(t,29.25,29.6));rise('they stop for.',64,485,150,S,g(t,29.5,29.85));
 const b=ex(g(t,30.25,30.6));if(b>0){const pr=dec(t,31,12);x.save();x.translate(540-(1-b)*1100,1665);x.scale(1-.05*pr,1-.05*pr);x.fillStyle=I;slab(640,150);x.fill();txt('comment SITE',-3,26,82,B,'center');x.restore()}
 x.restore();
 const w=g(t,32.62,32.92);if(w>0){rise('your clients',64,420,168,B,w);rise('are scrolling.',64,580,168,B,g(t,32.68,32.97))}}
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;if(t<11.24)hunt(t);else if(t<18.5)tunnel(t);else if(t<A1-HF)wall(t);else if(t<27.45)jobs(t);else card(t)};
window.need=async t=>{const L=[];if(t>11.4&&t<18.6)for(let k=0;k<6;k++)if(t>T0+k-.5&&t<T0+k+1.5)L.push(key(Q[k][0],fi(k,t)));if(t>21.9&&t<23.6)for(const d of[-1,0,1])L.push(key('navarro_d',Math.max(0,Math.min(71,d+Math.round(Math.max(0,t-A1-.2)*30)))));if(t>17.5&&t<22.1)await tiles();await want(L)};
window.SUB=t=>(t>2.4&&t<4)||(t>5.6&&t<7.2)||(t>8.4&&t<10.3)||t>31.9?12:t>11.2&&t<18.4?7:9;
})();
