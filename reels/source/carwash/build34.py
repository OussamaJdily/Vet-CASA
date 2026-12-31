s=open('film.html').read() if False else None
import subprocess;subprocess.run(['python3','build.py'],check=True)
s=open('film.html').read()
new=r'''
// ======================================================================= CAR WASH, 34s, from the driver's seat
const B=34/72,BAR=4*B,at=(b,q=0)=>b*BAR+q*B;let GLS,GX,BRU,INT;const SLOT=[];
function wind(g){g.beginPath();g.moveTo(-90,1300);g.lineTo(14,190);g.quadraticCurveTo(26,92,130,84);g.quadraticCurveTo(540,58,950,84);g.quadraticCurveTo(1054,92,1066,190);g.lineTo(1170,1300);g.quadraticCurveTo(540,1238,-90,1300);g.closePath()}
function cabin(){const c=mk(1080,1920),g=c.getContext('2d');let q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#1b1c1f');q.addColorStop(.6,'#131315');q.addColorStop(.72,'#1d1d20');q.addColorStop(1,'#050506');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.globalCompositeOperation='destination-out';wind(g);g.fill();g.globalCompositeOperation='source-over';
 wind(g);g.lineWidth=16;g.strokeStyle='#050506';g.stroke();g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.14)';g.stroke();
 // dash top, stitched
 q=g.createLinearGradient(0,1262,0,1420);q.addColorStop(0,'#3a3b40');q.addColorStop(.18,'#26272a');q.addColorStop(1,'#111113');g.fillStyle=q;g.beginPath();g.moveTo(0,1290);g.quadraticCurveTo(540,1236,1080,1290);g.lineTo(1080,1470);g.quadraticCurveTo(540,1400,0,1470);g.fill();g.setLineDash([16,11]);g.lineWidth=4;g.strokeStyle='#FFD60A';g.beginPath();g.moveTo(0,1444);g.quadraticCurveTo(540,1376,1080,1444);g.stroke();g.setLineDash([]);
 // vents
 for(const X of[34,846]){g.fillStyle='#060607';g.beginPath();g.roundRect(X,1500,200,120,30);g.fill();for(let k=0;k<5;k++){q=g.createLinearGradient(0,1510+k*22,0,1526+k*22);q.addColorStop(0,'#4a4b50');q.addColorStop(1,'#19191b');g.fillStyle=q;g.beginPath();g.roundRect(X+14,1510+k*22,172,13,6);g.fill()}}
 // cluster
 g.fillStyle='#070708';g.beginPath();g.moveTo(262,1660);g.quadraticCurveTo(262,1400,540,1396);g.quadraticCurveTo(818,1400,818,1660);g.fill();for(const X of[412,668]){g.lineWidth=9;g.strokeStyle='#2c2d31';g.beginPath();g.arc(X,1580,104,0,7);g.stroke();for(let k=0;k<13;k++){const a=2.4+k*.36;g.lineWidth=k%3?3:7;g.strokeStyle=k>9?'#FF5A4F':'#e9e9e6';g.beginPath();g.moveTo(X+Math.cos(a)*92,1580+Math.sin(a)*92);g.lineTo(X+Math.cos(a)*(k%3?80:72),1580+Math.sin(a)*(k%3?80:72));g.stroke()}}
 // mirror
 g.fillStyle='#0a0a0b';g.fillRect(522,40,36,70);g.beginPath();g.roundRect(372,92,336,104,46);g.fill();q=g.createLinearGradient(380,100,690,190);q.addColorStop(0,'#8e979f');q.addColorStop(.5,'#dfe3e6');q.addColorStop(1,'#737c84');g.fillStyle=q;g.beginPath();g.roundRect(384,104,312,80,36);g.fill();return c}
function wheel(rot){x.save();x.translate(540,1842);x.rotate(rot);const R=430;const st=(w,c,o=0)=>{x.lineWidth=w;x.strokeStyle=c;x.beginPath();x.arc(0,0,R+o,0,7);x.stroke()};st(78,'#040405');st(66,'#1c1d20');st(34,'#2b2c30',9);st(12,'#4a4c52',19);st(4,'rgba(255,255,255,.28)',25);x.fillStyle='#1a1b1e';x.beginPath();x.moveTo(-R+20,-70);x.quadraticCurveTo(-180,-150,0,-160);x.quadraticCurveTo(180,-150,R-20,-70);x.lineTo(R-20,60);x.lineTo(-R+20,60);x.fill();x.fillStyle='#26272b';x.beginPath();x.arc(0,-10,165,0,7);x.fill();x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.16)';x.stroke();x.fillStyle='#fff';x.font='700 104px SG';x.textAlign='center';x.fillText('oj',-12,8);x.fillStyle=CO;x.beginPath();x.arc(58,0,11,0,7);x.fill();x.textAlign='left';x.restore()}
function gauges(t,rev){for(const[X,v]of[[412,.18+rev*.5],[668,.1+rev*.7]]){const a=2.4+v*4.3;x.save();x.translate(X,1580);x.rotate(a);x.fillStyle=YE;x.beginPath();x.moveTo(-14,-6);x.lineTo(84,-1.5);x.lineTo(84,1.5);x.lineTo(-14,6);x.fill();x.fillStyle='#2b2c30';x.beginPath();x.arc(0,0,17,0,7);x.fill();x.restore()}}
// bristle roller. the helix turns when the tile slides, period 480
function bristle(){const c=mk(520,960),g=c.getContext('2d');g.lineCap='round';for(let n=0;n<15000;n++){const u=n/15000,a=Math.asin(rnd(n)*2-1),y=rnd(n+.3)*480,xx=260+Math.sin(a)*(150+u*70),X2=260+Math.sin(a)*(205+rnd(n+.7)*46),st=(((y+a*76)/240)%1+1)%1<.5,l=(.52+.48*Math.cos(a-.35))*(.72+.4*rnd(n+.9));g.strokeStyle=st?`rgb(${255*l|0},${212*l|0},${14*l|0})`:`rgb(${36*l+8|0},${36*l+8|0},${42*l+8|0})`;g.lineWidth=3+rnd(n+.1)*3;const d=(rnd(n+.5)-.5)*22;for(const o of[0,480,-480,960]){if(y+o<-40||y+o>1000)continue;g.beginPath();g.moveTo(xx-Math.sin(a)*70,y+o);g.lineTo(X2,y+o+d);g.stroke()}}return c}
function roller(X,Y,len,w,t,sp,rot=0){x.save();x.translate(X,Y);x.rotate(rot);const k=w/520,o=(((t*sp)%480)+480)%480;x.save();x.globalAlpha=.16;x.fillStyle='#000';x.beginPath();x.roundRect(-w*.36+26,-len/2+40,w*.8,len,90);x.fill();x.restore();x.beginPath();x.rect(-w,-len/2,w*2,len);x.clip();for(let y=-len/2-o*k-480*k;y<len/2+480*k;y+=960*k)x.drawImage(BRU,-w/2,y,w,960*k+1);x.restore()}
function arm(a){x.save();x.translate(540,1420);x.rotate(a);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(12,-1330,16,1300);x.fillStyle='#17181a';x.beginPath();x.roundRect(-9,-1340,18,1200,9);x.fill();x.fillStyle='#4c4e54';x.fillRect(-9,-1330,5,1180);x.fillStyle='#0c0c0d';x.beginPath();x.moveTo(-20,0);x.lineTo(-10,-700);x.lineTo(10,-700);x.lineTo(20,0);x.fill();x.restore()}
const sect=(g,a,b)=>{g.beginPath();g.moveTo(620,1420);g.arc(620,1420,1360,-PI/2+a,-PI/2+b);g.closePath()};
function cabinScene(t){const wet=rg(t,at(2),at(3)),end=rg(t,at(4)-B*.85,at(4)),zo=io(rg(t,at(4)+.02,at(4)+.5)),sw=Math.sin(t*1.9)*5,bump=shake(t,at(2),16)+shake(t,at(3,.6),12)+shake(t,at(3,1.6),12);
 const REST=1.35;let wa=REST,smear=0;for(const q of[at(0,2),at(1,0),at(1,2)]){const u=rg(t,q,q+B*1.7);if(u>0&&u<1)wa=REST-Math.sin(u*PI)*1.75+Math.sin(u*70)*.02*Math.sin(u*PI);if(t>q)smear++}
 if(t>=at(4)-B*.85)wa=mix(REST,-1.5,sm(end));
 const im=ims.A;const s0=.94,ks=mix(s0,1,zo),sx0=mix(540-540*s0,0,zo),sy0=mix(150,0,zo);x.fillStyle='#cfd3d6';x.fillRect(0,0,W,H);x.drawImage(im,sx0+sw*(1-zo),sy0+bump*.4,1080*ks,im.height*1080/im.width*ks);
 const Z=1+zo*2.4;x.save();x.translate(540,760);x.scale(Z,Z);x.translate(-540+sw*(1-zo),-760+bump);
 // everything that lives on the glass
 if(t<at(4)){const g=GX;g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,1240,1400);g.drawImage(GLS.im,0,30);if(smear){g.globalCompositeOperation='destination-out';for(let k=0;k<Math.min(3,smear);k++){g.save();sect(g,-.42,1.4);g.clip();g.lineWidth=26;for(let r=300;r<1360;r+=52){g.strokeStyle=`rgba(0,0,0,${.05+.10*rnd(r+k)})`;g.beginPath();g.arc(620,1420,r+k*13,0,7);g.stroke()}g.restore()}}
  g.globalCompositeOperation='source-over';
  if(t>at(2)-.15){const cov=sm(rg(t,at(2)+.1,at(3)-.2));g.fillStyle=`rgba(244,248,252,${cov})`;g.fillRect(0,0,1240,1400);for(let i=0;i<170;i++){const q=at(2)-.12+i/170*1.55,k=spr(t-q,11,9);if(k<=0)continue;const r=(100+rnd(i)*105)*k,X=rnd(i+300)*1240,Y=60+rnd(i+500)*1230+(t-q)*(10+rnd(i)*26);g.save();g.translate(X,Y);g.rotate(i);g.globalAlpha=.96;g.drawImage(FO[i&3],-r,-r,2*r,2*r);g.restore()}
   const r1=rg(t,at(3),at(3)+B*3.4);if(r1>0&&r1<1){}}
  if(end>0){g.globalCompositeOperation='destination-out';g.fillStyle='#000';sect(g,Math.max(-1.6,wa),1.7);g.fill();if(end>.9){g.globalAlpha=(end-.9)*10;g.fillRect(0,0,1240,1400)}}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';x.save();wind(x);x.clip();if(end<=0){x.fillStyle='rgba(212,198,170,.5)';x.fillRect(-100,0,1300,1400)}x.drawImage(GLS,-80,0);
  const br=(q,d)=>{const u=rg(t,q,q+B*2.1);if(u>0&&u<1)roller(d>0?mix(-330,1410,u):mix(1410,-330,u),690,1500,560,t,d*1500,Math.sin(t*20)*.012)};br(at(3,-.1),1);br(at(3,1.25),-1);
  if(t>at(2)-.4&&t<at(2)+1.2){const a=1-rg(t,at(2)+.8,at(2)+1.2);for(let i=0;i<60;i++){const u=((t*3.1+rnd(i))%1);x.fillStyle=`rgba(255,255,255,${.8*a*(1-u)})`;const X=(i%2?-40:1120)+(i%2?1:-1)*u*900*(.4+rnd(i+5)),Y=300+rnd(i+9)*700-Math.sin(u*PI)*160;x.beginPath();x.arc(X,Y,6+rnd(i)*16*(1+u),0,7);x.fill()}}
  arm(wa);x.restore();title(t,0,at(2)-.35,['can customers','see your','website?'],'هل يرى الزبائن موقعك؟',{y:370,size:142,as:72});title(t,at(2)+.42,at(3)-.12,['put it through','the wash.'],'أدخله إلى المغسلة',{y:400,size:138,as:74})}
 else{const u=rg(t,at(4),at(4)+.5);[[210,360,90],[870,300,120],[760,900,80],[300,1010,70]].forEach(([X,Y,r],i)=>star(X,Y,r*Math.sin(rg(u,i*.08,.7+i*.08)*PI)))}
 if(zo<.98){x.drawImage(INT,0,0);const rev=.3+.25*Math.sin(t*3)+.5*rg(t,at(3,2),at(4));gauges(t,rev);wheel(Math.sin(t*1.3)*.07+bump*.004)}x.restore()}
const hdl=(CX,BY,CW,a)=>{if(a<=.02)return;for(const X of[230,1235]){const k=CW/1460,hx=CX-CW/2+X*k,hy=BY-CW*986/1460+470*k;x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(hx,hy,0,hx,hy,240);g.addColorStop(0,`rgba(255,252,235,${a})`);g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;x.fillRect(hx-240,hy-240,480,480);x.restore();star(hx,hy,170*a,a)}};
function squeeg(X,Y){x.save();x.translate(X,Y);x.fillStyle='rgba(0,0,0,.16)';x.beginPath();x.roundRect(-160,10,340,44,14);x.fill();x.fillStyle='#d9a800';x.beginPath();x.roundRect(-26,30,52,330,24);x.fill();x.fillStyle=YE;x.beginPath();x.roundRect(-26,30,36,330,18);x.fill();x.fillStyle='#0c0c0d';x.beginPath();x.roundRect(-172,-16,344,18,6);x.fill();const g=x.createLinearGradient(0,0,0,42);g.addColorStop(0,'#fff');g.addColorStop(.5,'#b9bdc3');g.addColorStop(1,'#6d727a');x.fillStyle=g;x.beginPath();x.roundRect(-168,0,336,40,12);x.fill();x.restore()}
function polish(t){const k=io(rg(t,at(10),at(10)+.36)),wx=io(rg(t,at(10)+.14,at(10)+.62))*1300;ground(GR,-wx,0);x.save();x.translate(-wx,0);if(wx<1290)dive(540,PHC,1,1-k,ims.B,{ink:'#fff'});x.translate(1300,0);
 title(t,at(10)+.42,at(12)-.35,['spotless on','every screen.'],'نظيف على كل شاشة',{y:240,size:150,as:70});
 const beat=(t-at(11))/B,fl=t>at(11)-.05&&t<at(12)?Math.exp(-(((beat%1)+1)%1)*7)*(Math.floor(beat)%2?0:1):0;const LY=905+Math.sin(t*2)*4;car(3,540,1850,800,{dirt:.85*(1-rg(t,at(11)-.2,at(11)))});hdl(540,1850,800,fl);
 laptop(540,LY,1.06,ims.D);const x0=48,w=984,y0=LY-312,h=615,QS=[at(10,1.75),at(10,2.4),at(10,3.05)],D=.27;
 for(let i=0;i<3;i++){const u=sm(rg(t,QS[i],QS[i]+D)),X=x0+i*w/3;if(u<1){x.save();x.beginPath();x.rect(X-.5,y0+u*h,w/3+1,h*(1-u));x.clip();x.drawImage(GLS.im,x0-60,y0-40,w+120,w+240);x.restore()}}
 const n=QS.filter(q=>t>=q).length;if(t<at(11)+.25){const i=Math.max(0,n-1),u=n?sm(rg(t,QS[i],QS[i]+D)):0,nx=x0+w/6+i*w/3,ny=y0+u*h;const bk=n&&i<2?sm(rg(t,QS[i]+D,QS[i+1])):0,inn=o3(rg(t,at(10,1),QS[0])),out=i3(rg(t,QS[2]+D,at(11)+.25));squeeg(nx+bk*w/3+(1-inn)*900+out*900,mix(ny,y0,bk))}
 if(t>QS[2]+D){const v=rg(t,QS[2]+D,at(11)+.4);star(960,650,130*Math.sin(v*PI));star(170,1130,80*Math.sin(rg(v,.2,1)*PI))}
 C.xD.k.forEach(q=>{const a=Math.min(rg(t,q[0]-.2,q[0]-.05),1-rg(t,q[0]+.25,q[0]+.45));if(a>0)dot(800,mix(1070,800,o3(rg(t,q[0],q[0]+.22))),.8,a)});x.restore();const e=i3(rg(t,at(12)-.3,at(12)));if(e>0){x.fillStyle='#fffbe6';for(const X of[366,714]){x.beginPath();x.arc(X,1565,e*2100,0,7);x.fill()}}}
// one red car, three gantries: what a website wash really is
const GT=[[.15,2.75],[2.8,5.25],[5.3,7.6]],GW=[['design.','التصميم'],['speed.','السرعة'],['bookings.','الحجوزات']];
function tunnel(t){const u=t-at(12),q=u/B,CW=1080,h=CW*CR.h6.height/CR.h6.width,BY=1500+shake(t,at(12),8),lv=i3(rg(t,at(14)-.36,at(14)))*-1500;ground(YE,u*420,0);
 GW.forEach((w,i)=>title(t,at(12,GT[i][0]+.12),at(12,GT[i][1]-.18),[w[0]],w[1],{y:330,size:i==2?196:236,as:104}));
 // belt
 x.fillStyle='rgba(60,45,0,.22)';x.beginPath();x.roundRect(-60,1600,1200,70,30);x.fill();x.fillStyle='#141416';x.fillRect(-20,1478,1120,116);for(let i=-1;i<16;i++){const X=(((i*76+u*420)%1216)+1216)%1216-60;x.fillStyle='#2b2c30';x.fillRect(X,1486,8,100)}x.fillStyle='#4a4b50';x.fillRect(-20,1478,1120,6);for(let i=0;i<9;i++){x.save();x.translate(i*135,1600);x.fillStyle='#0c0c0d';x.beginPath();x.arc(0,0,36,0,7);x.fill();x.rotate(u*11);x.fillStyle='#FFD60A';x.fillRect(-5,-26,10,52);x.restore()}
 const g=GT.map(([a,b])=>mix(-420,1500,rg(q,a,b)));const post=(X,d)=>{x.fillStyle=d?'#1d1e21':'#0c0c0d';x.beginPath();x.roundRect(X-26,690,52,d?830:920,18);x.fill();x.fillStyle='rgba(255,255,255,.14)';x.fillRect(X-18,710,6,d?780:870)};
 g.forEach(X=>{if(X>-400&&X<1480)post(X+110,1)});
 const CX=540+lv+Math.sin(t*8)*3;shad(CX,BY-6,CW);const put=o=>x.drawImage(o,CX-CW/2,BY-h,CW,h);put(CR.h6);
 const reg=(a,b,al)=>{if(b<=a||al<=0)return;x.save();x.globalAlpha=al;x.beginPath();x.rect(a,BY-h-40,b-a,h+60);x.clip();put(CR.hd6);x.restore()};
 const n=q<GT[1][0]?0:q<GT[2][0]?1:2,A=[1,.62,.0,0],xg=g[n];reg(-900,xg,A[n+1]);reg(xg,2000,A[n]);
 if(n<=1){for(let i=0;i<64;i++){const lx=rnd(i)*CW,ly=(.12+.78*rnd(i+40))*h,X=CX-CW/2+lx,edge=Math.abs(lx/CW-.5)*2;if(ly<h*(.05+edge*edge*.42))continue;const on=n==0?rg(xg-X,0,160):1-rg(xg-X,0,60);foam(i,X,BY-h+ly+((t*30+i*9)%24),(34+rnd(i+9)*34)*on,i+t*.3)}}
 if(n==2){const p=xg;for(let i=0;i<7;i++){const X=CX-CW/2+CW*[.08,.24,.4,.52,.68,.82,.94][i],v=rg(p-X,40,420);star(X,BY-h*[.42,.62,.9,.35,.7,.5,.75][i],(60+rnd(i)*70)*Math.sin(v*PI))}}
 g.forEach((X,i)=>{if(X<=-400||X>=1480)return;
  if(i==0)for(let k=0;k<54;k++){const v=((t*2.2+rnd(k))%1);foam(k,X-60+rnd(k+3)*150,800+v*720,46+rnd(k+7)*44,k+t*2,1-rg(v,.9,1))}
  if(i==1){x.lineCap='round';for(let k=0;k<110;k++){const v=((t*4.4+rnd(k))%1);x.strokeStyle=k%2?`rgba(255,255,255,${.5+.5*rnd(k+2)})`:`rgba(96,178,226,${.4+.5*rnd(k+2)})`;x.lineWidth=2+rnd(k+4)*7;const xx=X-70+rnd(k+3)*160,y=790+v*690;x.beginPath();x.moveTo(xx,y);x.lineTo(xx+(rnd(k)-.5)*24,y+90);x.stroke();if(k%3==0){x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(X+(rnd(k+8)-.5)*420*v,1470-Math.sin(v*PI)*130*rnd(k+6),4+rnd(k)*8,0,7);x.fill()}}}
  if(i==2)roller(X+10,1150,760,300,t,1700);
  post(X-70,0);x.fillStyle='#0c0c0d';x.beginPath();x.roundRect(X-190,610,400,170,40);x.fill();x.fillStyle=YE;for(let k=0;k<3;k++){x.globalAlpha=k<=i?1:.22;x.beginPath();x.arc(X-90+k*100,695,26,0,7);x.fill()}x.globalAlpha=1})}
// the diary fills itself
const CK=[3,8,5,6,4,0],TC=['#FFD60A','#0f0f10','#ffffff','#FF5A4F'];
function slotc(i){const c=mk(250,228),g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.roundRect(0,0,250,228,34);g.fill();g.fillStyle='#b9b9b4';g.font='700 60px SG';g.letterSpacing='-2px';const h=8+(i>>1);g.fillText(String(h).padStart(2,'0')+(i%2?':30':':00'),26,82);g.letterSpacing='0px';g.font='700 28px SG';g.fillStyle='#d3d3ce';g.fillText('free',28,192);return c}
function diary(t,oy){x.save();x.translate(0,oy);ground(GR,0,-oy);const T7=[];for(let i=0;i<7;i++)T7.push(at(14,.45+i*.48));const go=io(rg(t,at(15)-.28,at(15)+.16));
 title(t,at(14)+.02,at(15)-.32,['easy to book.'],'حجز سهل وسريع',{y:235,size:158,as:74});title(t,at(15)-.02,99,['fully booked.'],'محجوز بالكامل',{y:235,size:158,as:74});
 const P=[];for(let r=0;r<6;r++)for(let c=0;c<4;c++)P.push([157+c*255,565+r*237]);const ord=[...P.keys()].sort((a,b)=>Math.hypot(P[a][0]-412,P[a][1]-1039)-Math.hypot(P[b][0]-412,P[b][1]-1039));
 if(go>0)ord.forEach((i,n)=>{const[X,Y]=P[i],k=n==0?rg(go,.8,.81):spr(t-at(15)+.2-n*.012,10,8);if(k<=0)return;const q=at(15,.1+n*.128),f=rg(t,q,q+.2),fl=f<.5?1-2*f:2*f-1;x.save();x.translate(mix(540,X,Math.min(1,k)),mix(PHC,Y,Math.min(1,k)));x.scale(k,k*Math.max(.02,fl));x.fillStyle='rgba(0,0,0,.05)';for(let s=1;s<=4;s++){x.beginPath();x.roundRect(-119+s*3,-108+s*5,238,216,32);x.fill()}
   if(f<.5)x.drawImage(SLOT[i],-119,-108,238,216);else{const cc=TC[(i+(i>>2))%4],kk=CK[(i*5+(i>>2))%6];x.fillStyle=cc;x.beginPath();x.roundRect(-119,-108,238,216,32);x.fill();x.fillStyle=cc=='#0f0f10'?'#fff':INK;x.font='700 34px SG';const h=8+(i>>1);x.fillText(String(h).padStart(2,'0')+(i%2?':30':':00'),-98,-62);const b=1+.05*Math.exp(-((((t-at(15))/B)%1+1)%1)*6);car(kk,0,84,204*b);x.fillStyle=cc=='#FF5A4F'?'#fff':CO;x.beginPath();x.arc(88,-74,13,0,7);x.fill();if(f<1||t<q+.45)star(70,-20,60*Math.sin(rg(t,q+.1,q+.45)*PI))}x.restore()});
 if(go<.81){const n=Math.min(6,T7.filter(q=>t>=q).length),s=572/430,k=io(rg(t,n?T7[n-1]+.03:at(14)-.1,T7[n]-.02)),Pa=n?TY[n-1]:300,fx=540+mix(n%2?70:150,n%2?150:70,k)*s,fy=mix(Pa,TY[n],k)*s-548+PHC,ps=mix(1,.19,go);
  x.save();x.translate(mix(540,412,go),mix(PHC,1039,go));phone(0,0,ps,()=>{x.fillStyle='#0b0b0b';x.fillRect(-286,-620,572,1240);x.drawImage(FM[n],-286,-548,572,1168)},{ink:'#fff'});x.restore();if(go<.05){T7.forEach((q,i)=>ring(540+(i%2?150:70)*s,TY[i]*s-548+PHC,(t-q)/.4));dot(fx,fy,.85*(1-.25*Math.exp(-Math.abs(t-T7[n])*30)))}}
 x.restore()}
function shutter(k,a){x.save();x.globalAlpha=a;const y=-1960+k*1960;for(let i=0;i<22;i++){const Y=y+i*90;const g=x.createLinearGradient(0,Y,0,Y+90);g.addColorStop(0,'#2c2d31');g.addColorStop(.12,'#1b1c1f');g.addColorStop(.85,'#0f0f11');g.addColorStop(1,'#020202');x.fillStyle=g;x.fillRect(0,Y,W,91)}x.fillStyle=YE;x.fillRect(0,y+1930,W,30);x.restore()}
function wash34(t){const c=at(7);
 if(t<at(4)+.5)cabinScene(t);
 else if(t<c+.42){const u=rg(t,c-.4,c+.4),Y=mix(2300,-380,u);if(u>=1)full(ims.B);else{full(ims.A);finger(C.xA,t,7.6,13)}if(u>0&&u<1){x.save();x.beginPath();x.rect(0,Y,W,3000);x.clip();full(ims.B);x.restore();for(let i=0;i<30;i++)foam(i,rnd(i)*1080,Y+150+rnd(i+4)*200,(70+rnd(i+8)*80)*(1-.0*u),i+t*4);roller(540,Y,1300,600,t,1700,PI/2);for(let i=0;i<14;i++)foam(i,(i+.5)*78,Y+215+Math.sin(t*20+i)*20,80+rnd(i)*40,t*5+i)}}
 else if(t<at(10)){full(ims.B);finger(C.xB,t,13.7,19)}
 else if(t<at(12))polish(t);
 else if(t<at(14))tunnel(t);
 else if(t<at(16)+.15)diary(t,(1-o5(rg(t,at(14),at(14)+.4)))*1920);
 if(t<at(12)+.25&&t>=at(12)){x.fillStyle=`rgba(255,251,230,${1-rg(t,at(12),at(12)+.25)})`;x.fillRect(0,0,W,H)}
 if(t>at(16)-.42){const k=i3(rg(t,at(16)-.42,at(16)-.03));if(k>=1)outro(t,at(16)-.02,'we make websites shine.','نجعل المواقع تلمع','comment WASH','اكتب WASH في التعليقات');shutter(k,1-rg(t,at(16)-.02,at(16)+.2))}}
'''
def r(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
r("// continuous scroll blur",new+"// continuous scroll blur")
r("const HD={","const HD={xA:[[12,10,406,64],[364,798,62,64]],xB:[[12,10,406,64],[364,798,62,64]],xD:[[0,0,1440,78]],")
i=s.index("if(t>1.6&&t<10.75)ims.A");j=s.index("wash(tt);",i)+9
s=s[:i]+"if(FILM=='x'){if(t<13.7)ims.A=await clip('xA',Math.max(3.4,tt),k);if(t>12.7&&t<19.6)ims.B=await clip('xB',Math.max(12.9,tt),k);if(t>18.7&&t<22.9)ims.D=await clip('xD',tt,k);wash34(tt)}else{"+s[i:j]+"}"+s[j:]
r("LX=LAY.getContext('2d');","LX=LAY.getContext('2d');if(FILM=='x'){CR.h6=await im('fx/h6.png');CR.hd6=await im('fx/hd6.png');GLS=mk(1240,1400);GLS.im=await im('fx/glass.png');GX=GLS.getContext('2d');INT=cabin();BRU=bristle();for(let i=0;i<24;i++)SLOT.push(slotc(i))}")
open('film.html','w').write(s)
q=open('render.js').read()
if 'x:[' not in q:
    q=q.replace("[14.9,15.3]]}","[14.9,15.3]],x:[[0,31.4]]}").replace("[14.1,14.6]]}","[14.1,14.6]],x:[[5.6,8.1],[12.8,13.7],[18.85,19.6],[22.6,26.9],[28,28.6],[29.7,30.3]]}")
    open('render.js','w').write(q)
