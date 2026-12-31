s=open('../v2/film.html').read()
i=s.index("// ======================================================================= SLICE TOWN");j=s.index("// continuous scroll blur")
new=r'''
// ======================================================================= CAR WASH
const YE='#FFD60A',GR='#E9E9E6',CR={},FM=[],FO=[];let LAY,LX,SIL;
const shake=(t,q,a)=>t<q?0:a*Math.exp(-(t-q)*11)*Math.sin((t-q)*62);
// "wash me", one finger in the dust
const GL=[[[[0,0],[.2,1],[.44,.22],[.66,1],[.95,-.05]]],[[[.8,.15],[.45,0],[.1,.3],[.1,.75],[.4,1],[.74,.75],[.8,.1],[.84,.8],[1,1]]],[[[.7,.12],[.35,0],[.1,.22],[.4,.5],[.68,.75],[.35,1],[.02,.88]]],[[[.1,-.8],[.1,1]],[[.1,.42],[.4,.02],[.7,.25],[.74,1]]],null,[[[.05,.05],[.08,1]],[[.08,.35],[.3,.02],[.5,.25],[.5,1]],[[.5,.35],[.75,.02],[.98,.25],[1.02,1]]],[[[.1,.54],[.8,.5],[.7,.1],[.35,0],[.05,.4],[.15,.85],[.5,1],[.84,.8]]]];
const INKP=[];{let X=250;const Z=132;for(const g of GL){if(!g){X+=70;continue}let w=0;for(const st of g){const P=st;const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<12;k++){const u=k/12,h=q=>.5*((2*b[q])+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(3*b[q]-a[q]-3*c[q]+d[q])*u*u*u);o.push([X+h(0)*Z,312+h(1)*Z*1.02-h(0)*4])}}o.push([X+P[P.length-1][0]*Z,312+P[P.length-1][1]*Z*1.02]);INKP.push(o);P.forEach(p=>w=Math.max(w,p[0]))}X+=w*Z+34}}
const INKN=INKP.reduce((a,p)=>a+p.length,0);
function dusty(prog){const c=LAY,g=LX;g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);g.drawImage(CR.d3,0,0);let left=prog*INKN,tip=null;g.lineCap=g.lineJoin='round';for(const p of INKP){if(left<=1)break;const n=Math.min(p.length,left),m=Math.floor(n);const tr=()=>{g.beginPath();g.moveTo(...p[0]);for(let i=1;i<m;i++)g.lineTo(...p[i]);if(m<p.length&&m>0){const f=n-m;g.lineTo(mix(p[m-1][0],p[m][0],f),mix(p[m-1][1],p[m][1],f));tip=[mix(p[m-1][0],p[m][0],f),mix(p[m-1][1],p[m][1],f)]}else tip=p[p.length-1];g.stroke()};
  g.globalCompositeOperation='source-atop';g.strokeStyle='rgba(236,224,200,.55)';g.lineWidth=36;tr();g.globalCompositeOperation='destination-out';g.strokeStyle='rgba(0,0,0,.93)';g.lineWidth=25;tr();left-=p.length}return tip}
function star(X,Y,r,a=1,c='#fff'){if(r<=1||a<=0)return;x.save();x.translate(X,Y);x.globalAlpha=a;x.fillStyle=c;x.beginPath();for(let k=0;k<8;k++){const q=k*PI/4,R1=k%2?r*.13:(k%4?r*.62:r);x.lineTo(Math.cos(q)*R1,Math.sin(q)*R1)}x.closePath();x.fill();x.restore()}
function foam(i,X,Y,r,rot=0,a=1){if(r<2||a<=0)return;x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate(rot);x.drawImage(FO[i&3],-r,-r,2*r,2*r);x.restore()}
function shad(X,Y,w,a=1){x.save();x.translate(X,Y);x.scale(1,.115);const g=x.createRadialGradient(0,0,w*.18,0,0,w*.6);g.addColorStop(0,`rgba(16,14,12,${.55*a})`);g.addColorStop(.6,`rgba(16,14,12,${.26*a})`);g.addColorStop(1,'rgba(16,14,12,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,w*.62,0,7);x.fill();x.restore()}
// a car, base line at Y; dirt=0..1 or a clip side
function car(k,X,Y,w,{flip=0,dirt=0,cut=null,side=1,rot=0}={}){const c=CR['c'+k],d=CR['d'+k],h=w*c.height/c.width;shad(X,Y-h*.035,w);const put=o=>{x.save();x.translate(X,Y);x.rotate(rot);if(flip)x.scale(-1,1);x.drawImage(o,-w/2,-h,w,h);x.restore()};put(c);if(cut!=null){x.save();x.beginPath();side>0?x.rect(-300,Y-h-50,cut+300,h+90):x.rect(cut,Y-h-50,2000,h+90);x.clip();put(d);x.restore()}else if(dirt>0){x.save();x.globalAlpha=dirt;put(d);x.restore()}return h}
const PHC=1115;
function wash(t){
 if(t<4.02){const CW=1190,CX=540,BY=1690,CH2=CW*986/1460,k0=CW/1460;const u=rg(t,2.0,2.78),ex=mix(-420,1500,u<.5?2*u*u:1-2*(1-u)*(1-u)),ret=o5(rg(t,3.0,3.5)),dep=i3(rg(t,3.2,3.62)),rv=shake(t,2.92,5);
  ground(GR,0,0);const on=t>=2;
  title(t,0,1.78,['when did you','last wash your','website?'],'متى غسلت موقعك آخر مرة؟',{y:262,size:146,as:70});
  if(on){x.save();x.beginPath();x.rect(0,0,Math.max(0,ex),H);x.clip();ground(YE,0,0);x.restore()}
  title(t,2.5,3.5,['time to shine.'],'وقت اللمعان',{y:250,size:158,as:74});
  const cs=mix(1,.55,dep),cy=BY-dep*120+Math.sin(t*2.2)*1.5+rv;x.save();x.translate(CX,cy);x.scale(cs,cs);x.translate(-CX,-cy);
  car(3,CX,cy,CW);const pr=t<.12?.16:mix(.16,1,rg(t,.12,1.55));const tip=dusty(pr);
  if(!on||ex<1300){x.save();if(on){x.beginPath();x.rect(ex,0,2200,H);x.clip()}x.drawImage(LAY,CX-CW/2,cy-CH2,CW,CH2);x.restore()}
  const TX=CX-CW/2+tip[0]*k0,TY=cy-CH2+tip[1]*k0;if(t<1.95){const lift=o3(rg(t,1.58,1.9));for(let i=0;i<9;i++){const a=((t*2.2+i/9)%1);x.fillStyle=`rgba(190,172,140,${.34*(1-a)*(t<1.55?1:0)})`;x.beginPath();x.arc(TX+Math.sin(i*4)*26,TY+a*95+8,(3+rnd(i)*6)*(1-a*.4),0,7);x.fill()}dot(TX+lift*500,TY+lift*260,1.12,1-rg(t,1.7,1.9))}
  // glint travelling over the clean paint
  if(t>2.6&&t<3.3){const g=LX;g.globalCompositeOperation='source-over';g.clearRect(0,0,1460,986);g.drawImage(CR.c3,0,0);g.globalCompositeOperation='source-in';const p=mix(-500,1900,io(rg(t,2.72,3.22))),q=g.createLinearGradient(p,0,p+330,150);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.42,'rgba(255,255,255,.16)');q.addColorStop(.5,'rgba(255,255,255,.75)');q.addColorStop(.58,'rgba(255,255,255,.16)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,1460,986);x.drawImage(LAY,CX-CW/2,cy-CH2,CW,CH2)}
  // headlights say thank you
  for(const q of[2.92,3.08]){const a=t<q?0:Math.exp(-(t-q)*13);if(a>.02)for(const X of[230,1235]){const hx=CX-CW/2+X*k0,hy=cy-CH2+470*k0;x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(hx,hy,0,hx,hy,270);g.addColorStop(0,`rgba(255,252,235,${a})`);g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;x.fillRect(hx-270,hy-270,540,540);x.restore();star(hx,hy,210*a,a)}}
  if(t>2.78)[[190,.30,70,0],[930,.16,96,.12],[420,.72,60,.2],[800,.62,84,.07],[610,.05,66,.26]].forEach(([X,Y,r,d])=>{const v=rg(t,2.8+d,3.25+d);star(X,cy-CH2+Y*CH2,r*Math.sin(v*PI),1)});
  x.restore();
  // suds: a wall of foam rides on the phone, the rest slides down
  if(on&&t<3.5){for(let i=0;i<46;i++){const hx=-40+rnd(i)*1160,hy=780+rnd(i+70)*900;const p=ex-90-hx;if(p<0)continue;const a=p/1900;const age=Math.max(0,t-2.0-(hx+420)/1920*.78);const r=(46+rnd(i+20)*62)*Math.max(0,1-age*1.25);foam(i,hx+Math.sin(i)*8,hy+age*age*560+age*60,r,i,1)}
   if(t<2.95)for(let i=0;i<44;i++){const y=(i/44)*2050-60+Math.sin(t*14+i)*16;foam(i,ex-250+rnd(i)*190-Math.abs(Math.sin(i*1.7+t*6))*60,y,95+rnd(i+9)*85,t*3*(i%2?1:-1)+i)}
   for(let i=0;i<40;i++){const a=(t-2.0-rnd(i)*.7);if(a<0||a>.6)continue;const qx=mix(-420,1500,rg(2.0+rnd(i)*.7,2.0,2.78));x.fillStyle=`rgba(255,255,255,${.9*(1-a/.6)})`;x.beginPath();x.arc(qx-200*rnd(i+3)-a*620*rnd(i+5),500+rnd(i+8)*1100+a*a*1500-a*520*rnd(i+2),5+rnd(i+4)*13,0,7);x.fill()}}
  const px=t<2.95?ex:mix(1500,540,ret);if(t>1.98&&t<3.55)phone(px,mix(1150,PHC,ret),1.0,ims.A,{rot:t<2.95?-.10+Math.sin(t*26)*.012:.13*(1-ret)});
  if(on&&t<2.95)for(let i=0;i<16;i++){const y=520+(i/16)*1330+Math.sin(t*12+i*2)*20;foam(i+1,ex-300+rnd(i+40)*60,y,70+rnd(i+60)*60,-t*4+i)}
  if(t>=3.55)dive(540,PHC,1,io(rg(t,3.55,4.0)),ims.A,{})}
 else if(t<9.98){full(ims.A);finger(C.wA,t,4,8.8);if(t>8.72){const X=BA(t)*1080/430,Y=BAY*1080/430,a=rg(t,8.72,8.9);dot(X+(1-a)*120,Y+(1-a)*260,1.15-.18*rg(t,8.88,8.97),a*(1-rg(t,9.86,9.96)));ring(X,Y,(t-8.95)/.4)}}
 else if(t<12.02){const k=io(rg(t,9.98,10.3)),wx=io(rg(t,10.12,10.62))*1300,up=io(rg(t,11.72,12.05))*2050;ground(GR,-wx,-up);x.save();x.translate(-wx,-up);if(wx<1290)dive(540,PHC,1,1-k,ims.A,{});x.translate(1300,0);laptop(540,915,1.06,ims.D);title(t,10.42,99,['shines on','every screen.'],'يلمع على كل شاشة',{y:240,size:150,as:70});
  // two lanes through the foam: dirty in, spotless out
  const bt=(t-10)*2,mv=(Math.floor(bt)+o3((bt%1)*1.15))*.5;for(let L=0;L<2;L++){const Y=1595+L*262,dir=L?-1:1,ks=[8,6,5,4,0,3],sp=430;for(let i=0;i<6;i++){let X=((i*sp+mv*sp*1.0+L*200)%(6*sp))-sp*1.2;X=dir>0?X:1080-X;const k2=ks[(i+L*3)%6],w=k2==0||k2==3?300:375;if(X<-260||X>1340)continue;const face=[8,6].includes(k2)?1:0;car(k2,X,Y,w,{cut:540,side:dir,flip:k2==5||k2==4||k2==6?(dir>0?1:0):(dir>0?0:1)});const past=(X-540)*dir;if(past>150&&past<420)star(X+w*.2,Y-w*.32,54*Math.sin(rg(past,150,420)*PI))}}
  for(let i=0;i<30;i++)foam(i,540+Math.sin(i*2.3+t*5)*46,1330+(i/30)*600+Math.sin(t*9+i)*12,58+rnd(i)*34,t*2.4*(i%2?1:-1)+i);
  C.wD.k.forEach(q=>{const a=Math.min(rg(t,q[0]-.2,q[0]-.05),1-rg(t,q[0]+.25,q[0]+.45));if(a>0)dot(800,mix(1070,800,o3(rg(t,q[0],q[0]+.22))),.8,a)});x.restore();if(up>0)queue(t,2050-up)}
 else if(t<14.62)queue(t,0);
 if(t>=14.12){const a=mix(-1.25,1.25,io(rg(t,14.12,14.56))),px=540,py=2360;x.save();if(t<14.56){x.beginPath();x.moveTo(px,py);x.arc(px,py,3000,-PI/2-1.4,-PI/2+a);x.closePath();x.clip()}outro(t,14.3,'we make websites shine.','نجعل المواقع تلمع','comment SHINE','اكتب SHINE في التعليقات');x.restore();
  if(t<14.58){x.save();x.translate(px,py);x.rotate(a);for(let i=0;i<34;i++)foam(i,40+rnd(i)*70,-200-i*68,60+rnd(i+7)*46,i+t*5);x.fillStyle='#0b0b0b';x.beginPath();x.roundRect(-20,-2500,40,2500,20);x.fill();x.fillStyle='#3a3a3c';x.fillRect(-20,-2500,9,2500);x.restore()}}}
// every field filled in brings the queue one car closer
const TQ=[12.42,12.7,12.95,13.2,13.42,13.64,13.9],TY=[151,237,322,406,492,579,726];
function queue(t,oy){x.save();x.translate(0,oy);ground(YE,0,-oy);
 let adv=0;TQ.forEach(q=>adv+=spr(t-q,11,9));const ks=[8,3,5,0,6,4];const L=[];for(let sd=0;sd<2;sd++)for(let i=-3;i<8;i++){const z=i*.94+adv*.32+(sd?.47:0);L.push([sd,z,ks[((i+3)*2+sd*3+((i&1)?1:0))%6],i])}
 L.sort((a,b)=>a[1]-b[1]);L.forEach(([sd,z,k,i])=>{const u=(z+1)/6.4;if(u<0||u>1.25)return;const p=Math.pow(u,1.35),w=mix(150,470,p),X=540+(sd?1:-1)*mix(300,455,p),Y=mix(560,1960,p);x.save();x.globalAlpha=rg(u,0,.08);car(k,X,Y,w,{dirt:(i&1)?.85:.6,flip:sd?(k==8||k==0||k==3?1:0):(k==8?0:1)});const n=TQ.findIndex(q=>t>=q&&t<q+.3);if(n>=0&&(i+sd+n)%3==0){const a=Math.exp(-(t-TQ[n])*12),h=w*CR['c'+k].height/CR['c'+k].width;star(X-w*.28,Y-h*.5,w*.3*a,a);star(X+w*.28,Y-h*.5,w*.3*a,a)}x.restore()});
 const g=x.createLinearGradient(0,0,0,560);g.addColorStop(0,YE);g.addColorStop(.72,YE);g.addColorStop(1,'rgba(255,214,10,0)');x.fillStyle=g;x.fillRect(0,0,W,560);
 title(t,12.0,99,['now they queue.'],'والآن يقفون في الطابور',{y:235,size:128,as:70});
 const n=Math.min(6,TQ.filter(q=>t>=q).length),s=572/430,j=Math.min(6,TQ.filter(q=>t>=q).length),k=io(rg(t,j?TQ[j-1]+.04:12.1,TQ[j]-.02)),Pa=j?TY[j-1]:300;const fx=540+mix(j%2?70:150,j%2?150:70,k)*s,fy=mix(Pa,TY[j],k)*s-548+PHC,sq=Math.exp(-Math.abs(t-TQ[j])*30);
 phone(540,PHC,1,()=>{x.fillStyle='#0b0b0b';x.fillRect(-286,-620,572,1240);x.drawImage(FM[n],-286,-548,572,1168);if(n==6&&t>TQ[6]-.03){}},{ink:'#fff'});
 TQ.forEach((q,i)=>ring(540+(i%2?70:150)*s*0+ (i==j?0:0)+((i%2?70:150)*0+ (i%2?150:70))*s,TY[i]*s-548+PHC,(t-q)/.4));dot(fx,fy,.85*(1-.25*sq));x.restore()}
'''
s=s[:i]+new+s[j:]
i=s.index("const HD=");j=s.index(",SC={}")
s=s[:i]+"const HD={wA:[[12,10,406,64],[364,798,62,64]],wD:[[0,0,1440,78]]}"+s[j:]
i=s.index("if(FILM=='s'){if(t<10.75)");j=s.index("F.globalAlpha=1/(i+1)")
s=s[:i]+"if(t>1.6&&t<10.75)ims.A=await clip('wA',Math.max(1.7,tt),k);if(t>9.85&&t<12.3)ims.D=await clip('wD',tt,k);wash(tt);"+s[j:]
i=s.index(" if(FILM=='s'){await pizzaRig()");j=s.index("return true})()",i)
s=s[:i]+" for(const k of[0,3,4,5,6,8]){CR['c'+k]=await im(`fx/c${k}.png`);CR['d'+k]=await im(`fx/d${k}.png`)}for(let i=0;i<4;i++)FO.push(await im(`fx/f${i}.png`));for(let i=0;i<7;i++)FM.push(await im(`cap/fm/${i}.jpg`));LAY=mk(1460,986);LX=LAY.getContext('2d');"+s[j:]
i=s.index("import * as T");j=s.index("\n",i);s=s[:i]+s[j+1:]
import re
bay=re.findall(r'^(\d+),(\d+),(\d+),(\d+)$',open('cap.log').read(),re.M)
b=bay[-1] if bay else (14,300,402,340);s=s.replace("let ims={};",f"let ims={{}};const BAY={int(b[1])+int(b[3])/2};")
s=s.replace("||'s'","||'w'");open('film.html','w').write(s)
q=open('../v3/render.js').read()
i=q.index("const FAST=");j=q.index("[film];",i);q=q[:i]+"const FAST={w:[[0,2.0],[2.0,9.9],[9.9,14.9],[14.9,15.3]]}"+q[j:]
i=q.index("const WH=");j=q.index("[film];",i);q=q[:i]+"const WH={w:[[1.98,2.8],[3,4.05],[9.9,10.7],[11.7,12.1],[14.1,14.6]]}"+q[j:]
open('render.js','w').write(q)
