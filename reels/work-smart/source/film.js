// working hard / working smart. one long night by the water, drawn in light. 60 fps
const cv=document.getElementById('c'),W=1080,H=1920,FPS=60,DUR=17,TAU=Math.PI*2,I='#0E0E0F',O='#FF4A1C',B='#ECE9E2',A=window.P,main=cv.getContext('2d',{willReadFrequently:true});let x=main;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.imageSmoothingQuality='high';return[c,q]};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,ex=u=>u>=1?1:1-Math.pow(2,-10*cl(u)),sm=u=>{u=cl(u);return u*u*(3-2*u)},io=u=>{u=cl(u);return u<.5?4*u**3:1-4*(1-u)**3},q5=u=>{u=cl(u);return u<.5?16*u**5:1-16*(1-u)**5},rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)},wob=(q,f,d)=>q<=0?0:Math.exp(-d*q)*Math.sin(f*q),sp=(q,f=16,d=8)=>q<=0?0:1-Math.exp(-d*q)*Math.cos(f*q);
// ---- time. beat = .5
const PAN=2.25,SMART=3.0,DIVE=5.0,SITE0=5.5,UP=9.5,BITE=10.0,PUSH=12.0,LIT=12.75,CTA=14.0,TAP=15.5;
// ---- the world
const SEA=1190,ROCK=1090,K1=1.15,RX0=2060,HXW=RX0+A.HX*K1,WC=RX0+A.WW/2*K1,RKL=1960,RKR=3085;
const PHN=[[3290,1545,'navarro_h',2,42],[3525,1650,'slice_h',0,38],[3760,1530,'barbor_h',10,43],[3995,1640,'scoop_h',8,43]],PW=150,PH=311;
const RODS=[[2985,3290,560],[3010,3525,470],[3030,3760,640],[3050,3995,560]];
const CAM=t=>{const K=[[0,536,985,1.10],[PAN,556,985,1.14],[SMART,3085,985,.75],[DIVE,3105,985,.77],[SITE0,PHN[0][0],PHN[0][1]-40,3.7],[SITE0+.72,PHN[0][0]+3,PHN[0][1]-40,3.8],[SITE0+1.05,PHN[1][0],PHN[1][1]-40,3.7],[SITE0+1.72,PHN[1][0]+3,PHN[1][1]-40,3.8],[SITE0+2.05,PHN[2][0],PHN[2][1]-40,3.7],[SITE0+2.72,PHN[2][0]+3,PHN[2][1]-40,3.8],[SITE0+3.05,PHN[3][0],PHN[3][1]-40,3.7],[SITE0+3.75,PHN[3][0]+3,PHN[3][1]-40,3.8],[BITE+.12,3190,1010,.69],[PUSH,3180,1010,.70],[LIT+.15,WC,1035,1.04],[DUR,WC,1035,1.075]];
 let i=1;while(i<K.length-1&&t>K[i][0])i++;const a=K[i-1],b=K[i],u=g(t,a[0],b[0]),slow=(b[0]-a[0]>1.4||Math.abs(a[3]-b[3])<.12&&Math.abs(a[1]-b[1])<40);const e=slow?u:q5(u),z=Math.exp(mix(Math.log(a[3]),Math.log(b[3]),e));
 const big=!slow&&Math.abs(Math.log(a[3]/b[3]))>.6?(Math.abs(a[3]-b[3])<1e-6?e:(1/a[3]-1/z)/(1/a[3]-1/b[3])):e;return{x:mix(a[1],b[1],big),y:mix(a[2],b[2],big)+(t>BITE?9*wob(t-BITE,34,8):0),z}};
let C;const sx=X=>540+(X-C.x)*C.z,sy=Y=>960+(Y-C.y)*C.z,world=c=>c.setTransform(C.z,0,0,C.z,540-C.x*C.z,960-C.y*C.z),lw=n=>n/Math.sqrt(C.z);
const wave=(X,t,k)=>7*Math.sin(X/92+t*1.3+k)+4.5*Math.sin(X/41-t*1.8+k*2)+3*Math.sin(X/19+t*2.6+k);
// ---- layers: light is drawn once, then blooms
const[LC,l]=mk(W,H),[S1,s1]=mk(270,480),[S2,s2]=mk(270,480),[S3,s3]=mk(135,240);
const bloom=(k=1,mid)=>{s1.clearRect(0,0,270,480);s1.drawImage(LC,0,0,270,480);s2.clearRect(0,0,270,480);s2.filter='blur(3px)';s2.drawImage(S1,0,0);s2.filter='none';s3.clearRect(0,0,135,240);s3.filter='blur(9px)';s3.drawImage(S1,0,0,135,240);s3.filter='none';x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=.62*k;x.drawImage(S2,0,0,W,H);x.globalAlpha=.85*k;x.drawImage(S3,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';mid&&mid();x.setTransform(1,0,0,1,0,0);x.drawImage(LC,0,0)};
// the holes in him stay dark, whatever the glow does
const holes=()=>{world(x);x.translate(HXW,ROCK);x.scale(K1,K1);x.translate(-A.HX,-110);x.fillStyle=x.strokeStyle='#0b0504';x.fill(EN);x.fill(EF);x.fill(CREASE);x.lineWidth=4;x.stroke(SMILE);x.fillRect(588,-122,46,46)};
const CREASE=new Path2D(A.crease),SMILE=new Path2D(A.smile);
const heat=(c,y0,y1)=>{const q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,'#FFE2C4');q.addColorStop(.28,'#FF9A55');q.addColorStop(.62,O);q.addColorStop(1,'#B0240A');return q};
const line=(c,pts,w,col,cap='round')=>{c.strokeStyle=col;c.lineWidth=lw(w);c.lineCap=cap;c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
// ---- sky, water, rock
function back(t){x.setTransform(1,0,0,1,0,0);x.fillStyle='#070505';x.fillRect(0,0,W,H);const q=x.createRadialGradient(540,sy(SEA),0,540,sy(SEA),1300);q.addColorStop(0,'rgba(150,40,10,.30)');q.addColorStop(.5,'rgba(70,16,6,.16)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,W,H);
 for(let i=0;i<46;i++){const z=.25+.5*rnd(i*3),X=((rnd(i)*1500-(C.x*z)+t*8*(rnd(i*7)-.3))%1500+1500)%1500-200,Y=rnd(i*5)*1250-60-(C.y-960)*z*.6;x.fillStyle=`rgba(255,${150+70*rnd(i*2)|0},110,${(.10+.30*rnd(i*9))*(.6+.4*Math.sin(t*2+i))})`;x.beginPath();x.arc(X,Y,1.2+2*rnd(i*4),0,7);x.fill()}
 for(const[k,dy,a]of[[0,0,1],[2.1,26,.55],[4.4,60,.5]]){x.setTransform(1,0,0,1,0,0);const top=sy(SEA+dy),dp=560*C.z,gr=x.createLinearGradient(0,top-10*C.z,0,top+dp);const f=(r,G,b,o)=>`rgba(${r},${G},${b},${o*a})`;gr.addColorStop(0,f(176,48,16,.95));gr.addColorStop(.07,f(120,28,10,.92));gr.addColorStop(.35,f(66,14,8,.92));gr.addColorStop(1,f(16,5,5,.98));x.fillStyle=gr;x.beginPath();x.moveTo(0,H+10);for(let X=0;X<=W;X+=9){const w=(X-540)/C.z+C.x;x.lineTo(X,sy(SEA+dy+wave(w,t,k)*(1-dy/110)))}x.lineTo(W,H+10);x.fill()}
 // shafts under water
 x.save();x.beginPath();x.rect(0,sy(SEA+16),W,H);x.clip();x.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const X=sx(3050+i*150+30*Math.sin(t*.5+i)),w=(24+30*rnd(i))*C.z,q=x.createLinearGradient(0,sy(SEA),0,sy(SEA+520));q.addColorStop(0,`rgba(255,110,50,${.10+.05*Math.sin(t*1.1+i*2)})`);q.addColorStop(1,'rgba(255,90,30,0)');x.fillStyle=q;x.beginPath();x.moveTo(X,sy(SEA));x.lineTo(X+w,sy(SEA));x.lineTo(X+w*2.2-60*C.z,sy(SEA+540));x.lineTo(X-90*C.z,sy(SEA+540));x.fill()}x.restore()}
const rock=(pts,rim)=>{world(x);const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();const gr=x.createLinearGradient(0,ROCK-10,0,ROCK+420);gr.addColorStop(0,'#2a0d07');gr.addColorStop(.12,'#170806');gr.addColorStop(.5,'#0b0505');gr.addColorStop(1,'#070404');x.save();x.shadowColor='#0a0404';x.shadowBlur=34*C.z;x.fillStyle=gr;x.fill(p);x.fill(p);x.restore();x.strokeStyle='rgba(255,110,60,.30)';x.lineWidth=2.4/C.z**.5;x.beginPath();rim.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const jag=(X,s)=>5*Math.sin(X/37+s)+3*Math.sin(X/13+s*2);
const R1=(()=>{const top=[];for(let X=-300;X<=405;X+=9)top.push([X,ROCK+2+jag(X,1)*(X>40?.5:1)]);const side=[];for(let i=0;i<=26;i++){const u=i/26;side.push([405+26*Math.sin(u*1.5)+58*u*u+9*Math.sin(u*17)+5*Math.sin(u*41),ROCK+2+u*1100])}return[[...top,...side,[-300,2300]],[...top,...side.slice(0,9)]]})();
const R2=(()=>{const L=[],top=[],r=[];for(let i=26;i>=0;i--){const u=i/26;L.push([RKL-24*Math.sin(u*1.4)-70*u*u-9*Math.sin(u*19),ROCK+8+u*1100])}for(let X=RKL;X<=RKR;X+=9)top.push([X,ROCK+3+(X<RX0-10||X>RX0+870?jag(X,2):jag(X,2)*.18)]);for(let i=0;i<=26;i++){const u=i/26;r.push([RKR+22*Math.sin(u*1.5)+34*u*u+9*Math.sin(u*15),ROCK+6+u*1100])}return[[...L,...top,...r],[...L.slice(-8),...top,...r.slice(0,9)]]})();
// ---- a client: a fish
function fish(c,X,Y,a,s,ph,col='#FFB25E',eye=1){c.save();c.translate(X,Y);const f=Math.cos(a)<0?-1:1;c.rotate(f<0?a-Math.PI:a);c.scale(s*f,s);const w=Math.sin(ph);c.fillStyle=col;c.beginPath();c.moveTo(24,0);c.bezierCurveTo(15,-15,-4,-16,-18,-3+w*1.5);c.lineTo(-33,-12+w*7);c.quadraticCurveTo(-28,w*5,-33,12+w*7);c.lineTo(-18,3+w*1.5);c.bezierCurveTo(-4,16,15,15,24,0);c.fill();c.beginPath();c.moveTo(4,-11);c.quadraticCurveTo(-4,-21,-12,-19);c.lineTo(-9,-8);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(15,-3,2.5,0,7);c.fill();c.lineWidth=1.9;c.strokeStyle='#000';c.beginPath();c.moveTo(9,-9);c.quadraticCurveTo(5.5,0,9,9);c.stroke();if(eye>1){c.beginPath();c.arc(20,3,3,-.2,2.4);c.stroke()}c.restore()}
// ---- the tired one
const HP=new Path2D(A.torso),EN=new Path2D(A.eN),EF=new Path2D(A.eF),PN=new Path2D(A.pN),PF=new Path2D(A.pF),NECK=new Path2D('M400 -340H760V-128H640Q600 -128 575 -146Q540 -150 505 -128H400Z');
const[HC,hc]=mk(420,360);function wolfHead(c,X,Y,s,r,op,sad){hc.setTransform(1,0,0,1,0,0);hc.clearRect(0,0,420,360);hc.setTransform(1.3,0,0,1.3,-470*1.3,320*1.3);hc.save();hc.clip(NECK);hc.fillStyle='#FFC48C';hc.fill(HP);hc.globalCompositeOperation='destination-out';for(const[e,p,X0]of[[EN,PN,570],[EF,PF,622]]){hc.save();hc.translate(0,-195);hc.scale(1,op);hc.translate(0,195);hc.fill(e);hc.restore()}hc.lineWidth=5;hc.lineCap='round';hc.beginPath();hc.moveTo(622,-154);hc.quadraticCurveTo(645,-166,672,-155);hc.stroke();hc.globalCompositeOperation='source-over';for(const[e,p]of[[EN,PN],[EF,PF]]){hc.save();hc.translate(0,-195);hc.scale(1,op);hc.translate(0,195);hc.clip(e);hc.fillStyle='#FFE9D2';hc.fill(e);hc.fillStyle='#180705';hc.translate(3,3);hc.fill(p);hc.restore()}hc.restore();
 c.save();c.translate(X,Y);c.rotate(r);c.scale(s/1.3,s/1.3);c.drawImage(HC,-(565-470)*1.3,-(320-140)*1.3);c.restore()}
const bez=(a,b,c,n=30)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[v*v*a[0]+2*u*v*b[0]+u*u*c[0],v*v*a[1]+2*u*v*b[1]+u*u*c[1]]});
function hard(t){const G=ROCK,tug=t<1.15?.55+.45*Math.sin(t*9.5):0,sig=sm(g(t,1.45,1.95)),pull=tug*(1-sig),hip=[196+4*pull,G-104+10*sig],neck=[212-24*pull+10*sig,G-214+22*sig],col=heat(l,G-330,G+10);
 const h1=[262-14*pull+4*sig,G-172+18*sig],h2=[304-16*pull+4*sig,G-196+20*sig],tip=[640-6*pull,G-332+34*pull+26*sig];
 line(l,[hip,[164-3*pull,G-54],[128,G-2]],8,col);line(l,[hip,[238+4*pull,G-58],[226,G-2]],8,col);line(l,[[128,G-2],[148,G-2]],8,col);line(l,[[226,G-2],[248,G-2]],8,col);
 const tail=bez(hip,[hip[0]-52,hip[1]-6+30*sig],[hip[0]-78,hip[1]-52+92*sig+5*Math.sin(t*4)]);line(l,tail,8,col);
 line(l,bez(hip,[hip[0]-6-8*pull,mix(hip[1],neck[1],.5)],neck),8,col);line(l,[neck,[236-10*pull,G-150+16*sig],h1],8,col);line(l,[neck,[262-10*pull,G-168+30*sig],h2],8,col);
 const rod=bez([142-8*pull,G-86+14*sig],[430,G-352+20*pull+30*sig],tip);line(l,rod,6.5,heat(l,G-350,G-30));
 const hk=[668+10*Math.sin(t*1.7),SEA+176+(t<1.15?-14*pull:0)+6*Math.sin(t*2.2)];const ln=bez(tip,[tip[0]+16,mix(tip[1],hk[1],.6)],hk);line(l,ln,2.6,'rgba(255,150,90,.75)');
 // bait: a wet paper flyer
 l.save();l.translate(...hk);l.rotate(.12*Math.sin(t*2.4)+.10);l.strokeStyle='#C98256';l.lineWidth=3;l.lineJoin='round';l.beginPath();l.moveTo(-26,4);l.lineTo(27,0);l.quadraticCurveTo(21,34,29,66);l.quadraticCurveTo(4,74,-22,68);l.quadraticCurveTo(-31,36,-26,4);l.stroke();l.lineWidth=2.6;for(const[y,w]of[[18,30],[30,36],[42,22]]){l.beginPath();l.moveTo(-15,y);l.quadraticCurveTo(0,y+3,-15+w,y-1);l.stroke()}l.restore();
 wolfHead(l,neck[0]-2,neck[1]+8,.66,-.10*pull+.26*sig,t>1.3?.42:Math.abs(t-.62)<.06?.08:.8);
 for(let i=0;i<5;i++){const q=(t*1.25+i*.2)%1;if(t>1.5&&i<5)continue;l.fillStyle=`rgba(255,190,140,${(1-q)*.9})`;l.beginPath();const X=neck[0]-52-q*46-i*5,Y=neck[1]-92-60*q+150*q*q;l.ellipse(X,Y,3.4,5.6,.6,0,7);l.fill()}
 // the only client comes, looks, leaves
 const u=t<1.2?ex(t/1.1):1,v=g(t,1.35,2.35),fx=mix(960,770,u)+v*v*520,fy=SEA+214+8*Math.sin(t*3)+v*60;fish(l,fx,fy,v>0?.12:Math.PI-.1+.05*Math.sin(t*4),1.35,t*(v>0?22:11));fish(l,900+30*Math.sin(t*.9),SEA+400,.25,1.0,t*8,'#C76B32')}
// ---- the smart side
const JK=(t,i)=>wob(t-BITE-i*.12,21,3.2);
function smart(t){const n=PHN.length;l.globalAlpha=1-sm(g(t,PUSH+.2,PUSH+.6));RODS.forEach((r,i)=>{const j=JK(t,i),lv=2.5*Math.sin(t*1.6+i*1.4),tip=[r[1]-60-10*j,r[2]+lv+46*j],P=[r[1]-60+58+3*Math.sin(t*1.2+i),PHN[i][1]-PH/2-26+bob(t,i)];line(l,bez([r[0],ROCK+8],[r[0]+(tip[0]-r[0])*.42,tip[1]-150+30*j],tip,44),7,heat(l,440,ROCK+20));if(C.z<3)line(l,bez(tip,[P[0]-4,mix(tip[1],P[1],.45)],P),2.8,'rgba(255,150,90,.8)');else line(l,[[P[0]-3,P[1]-160],P],2.2,'rgba(255,190,140,.9)')});
 l.globalAlpha=1;// tackle: spare rods are planted, he never stands up
 const ph=PHN;for(let i=0;i<n;i++){for(let k=0;k<5;k++){const a0=k/5*TAU+i*1.9,rt=1-.75*0,near=ex(g(t,SMART-.6+k*.12,SMART+1.0+k*.2)),b=t>BITE?ex(g(t,BITE,BITE+.5)):0,R=mix(330,k%2?124:150,near),w=t*(.55+.12*k)*(i%2?1:-1),X=ph[i][0]+Math.cos(a0+w)*R*1.02,Y=ph[i][1]+bob(t,i)+Math.sin(a0+w)*R*1.12,tg=a0+w+(i%2?1:-1)*Math.PI/2;fishes.push([X,Math.max(Y,SEA+52),tg,.72+.22*rnd(i*7+k),t*13+k*2,k%3==0?'#FFD09A':k%3==1?'#FFA04E':'#FF7A34',Math.sin(a0+w)])}}}
const bob=(t,i)=>5*Math.sin(t*1.5+i*1.3)+34*JK(t,i)*(t>BITE?-1:0);let fishes=[];
// ---- the bait: a real website
const IMG={};let USED=new Set(),PICK={};const ky=(n,i)=>`f/${n}/${String(i).padStart(3,'0')}.jpg`;
const SCR=PHN.map(()=>mk(572,1238));
function sites(t){PHN.forEach((p,i)=>{const on=C.z>2?Math.abs(sx(p[0])-540)<900:1;if(!on)return;const t0=SITE0+i*1-.1,f=t<t0?p[3]:t>UP+.4?p[4]:mix(p[3],p[4],sm(g(t,t0+.05,t0+1.0))),k=PICK[p[2]]??=Math.round(cl(f,0,43)),q=ky(p[2],k);USED.add(q);const m=IMG[q],c=SCR[i][1];if(m){c.drawImage(m,0,0,572,572*m.height/m.width)}})}
function phone(t,i){const p=PHN[i],X=p[0],Y=p[1]+bob(t,i);if(Math.abs(sx(X)-540)>540+200*C.z)return;world(x);x.save();x.translate(X,Y);x.rotate(.035*Math.sin(t*1.3+i*2)*(C.z>2?.5:1)-.10*JK(t,i));
 x.globalCompositeOperation='lighter';const q=x.createRadialGradient(0,0,40,0,0,330);q.addColorStop(0,'rgba(255,140,80,.50)');q.addColorStop(.45,'rgba(255,90,40,.17)');q.addColorStop(1,'rgba(255,80,30,0)');x.fillStyle=q;x.fillRect(-340,-340,680,680);x.globalCompositeOperation='source-over';
 // hook
 x.strokeStyle='#FFC48C';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(-1,-PH/2-27);x.lineTo(0,-PH/2-14);x.arc(-6,-PH/2-10,6.5,-.4,2.7);x.stroke();
 x.fillStyle='#FF9A62';x.beginPath();x.roundRect(-PW/2-2,-PH/2-2,PW+4,PH+4,24);x.fill();x.fillStyle='#070607';x.beginPath();x.roundRect(-PW/2,-PH/2,PW,PH,22);x.fill();x.beginPath();x.roundRect(-PW/2+5.5,-PH/2+5.5,PW-11,PH-11,17);x.save();x.clip();x.drawImage(SCR[i][0],-PW/2+5.5,-PH/2+5.5,PW-11,(PW-11)*1238/572);x.restore();x.fillStyle='#050505';x.beginPath();x.roundRect(-18,-PH/2+10,36,10,5);x.fill();x.restore()}
// ---- type
const word=(c,s,X,Y,k,col)=>BRO.write(c,s,X-BRO.ww(s)*k/2,Y,k,col),kf=(s,w)=>w/BRO.ww(s);
const flick=(q,s=0)=>q<0?0:q>.42?1:[.9,.1,.75,.05,1,.35,1,.8,1][Math.min(8,Math.floor(q/.047+s)%9)];
function neon(c,s,Y,w,on,col=B,dim=1){const k=kf(s,w);if(on<=0)return;c.globalAlpha=on*dim;word(c,s,540,Y,k,col);c.globalAlpha=1}
function type(t){l.setTransform(1,0,0,1,0,0);const d=(sx(600)-540)/C.z,slide=t<SMART?0:1;
 if(t<SMART+.05){const X=t<PAN?0:-1500*q5(g(t,PAN,SMART));l.save();l.translate(X,0);neon(l,'WORKING',300,470,1);neon(l,'HARD',392,470,t<1.5?1:.42+.1*Math.sin(t*50));l.restore()}
 if(t>PAN&&t<DIVE+.35){const X=1500*(1-q5(g(t,PAN,SMART))),o=1-sm(g(t,DIVE+.05,DIVE+.3));l.save();l.globalAlpha=o;l.translate(X,0);neon(l,'WORKING',300,470,o);neon(l,'SMART',392,470,flick(t-SMART-.12)*o,O);l.restore()}
 const top=(a,b,t0,t1)=>{if(t<t0||t>t1)return;const o=1-sm(g(t,t1-.22,t1));neon(l,a[0],a[1],a[2],flick(t-t0)*o,B);neon(l,b[0],b[1],b[2],flick(t-t0-.16,3)*o,O)};
 top(['YOUR WEBSITE',210,760],['IS THE BAIT',310,760],SITE0+.02,UP+.2);top(['CLIENTS',300,640],['COME TO YOU',432,640],BITE+.05,PUSH+.3);if(t>CTA-.25){neon(l,'WORK',250,430,flick(t-CTA+.25),B);neon(l,'SMART',378,430,flick(t-CTA+.05,3),O)}
 // what the bite looks like on his laptop
 ['New order','New booking','New message','New order'].forEach((s,i)=>{const q=t-BITE-.35-i*.25;if(q<0||t>PUSH+.35)return;const u=sp(q,15,9),o=1-sm(g(t,PUSH+.05,PUSH+.3)),X=236,Y=1200+i*88;x.setTransform(1,0,0,1,0,0);chips.push([s,X,Y,u,o])})}
let chips=[];const chip=([s,X,Y,u,o])=>{x.save();x.globalAlpha=o*cl(u*2);x.translate(X,Y);x.scale(.6+.4*u,.6+.4*u);x.font='34px H7';const w=x.measureText(s).width+92;x.shadowColor='rgba(255,74,28,.55)';x.shadowBlur=26;x.fillStyle=B;x.beginPath();x.roundRect(-w/2,-34,w,68,20);x.fill();x.shadowColor='transparent';x.fillStyle=O;x.beginPath();x.roundRect(-w/2+20,-15,30,30,8);x.fill();x.fillStyle=I;x.textBaseline='middle';x.fillText(s,-w/2+66,2);x.restore()};
function letters(t){world(l);const q=t-LIT;if(q<0)return;l.save();l.translate(RX0,ROCK-110*K1);l.scale(K1,K1);A.letters.forEach((L,i)=>{const n=i<4?3-i:i-4,on=flick(q-n*.09,i*2);if(on<=0)return;l.globalAlpha=on;l.fillStyle=B;l.fill(LP[i])});SP.forEach((p,i)=>{const on=flick(q-.55-i*.05,i);if(on<=0)return;l.globalAlpha=on;l.fillStyle=B;l.fill(p)});l.restore();l.globalAlpha=1}
const LP=A.letters.map(L=>new Path2D(L.d)),SP=A.stu.map(d=>new Path2D(d));
function cta(t){const q=t-CTA;if(q<0)return;l.setTransform(1,0,0,1,0,0);const Y=1270;l.globalAlpha=flick(q);const pr=t>TAP?Math.exp(-(t-TAP)*8)*Math.min(1,(t-TAP)*40):0,k=sp(q-.05,15,9);if(k>0){l.globalAlpha=1;l.save();l.translate(540,Y+70);const s=k*(1+.014*Math.sin(t*6.3))*(1-.06*pr);l.scale(s,s);l.fillStyle=O;l.beginPath();l.roundRect(-330,-82,660,164,82);l.fill();const z=520/BRO.ww('COMMENT SITE');BRO.write(l,'COMMENT SITE',-260,-55*z,z,I);l.restore()}
 l.globalAlpha=sm(g(q,.35,.7));l.fillStyle='#E8B79A';l.textAlign='center';l.font='36px H7';l.letterSpacing='0px';l.fillText('Websites. Online shops. SEO. Branding.',540,Y+292);l.globalAlpha=1;
 const m=ex(g(t,TAP-.6,TAP-.06));if(m>0){const X=mix(1160,800,m),Z=mix(1750,Y+96,m);cur=[X,Z,pr]}if(t>TAP&&t<TAP+.45){const u=(t-TAP)/.45;l.strokeStyle='#FFE2C4';l.lineWidth=9*(1-u);l.lineCap='round';for(let i=0;i<10;i++){const a=i*TAU/10,r0=40+ex(u)*70,r1=r0+36*(1-u);l.beginPath();l.moveTo(800+Math.cos(a)*r0,Y+96+Math.sin(a)*r0);l.lineTo(800+Math.cos(a)*r1,Y+96+Math.sin(a)*r1);l.stroke()}}}
let cur=null;const CU=([X,Y,pr])=>{x.save();x.translate(X,Y);const s=1.35*(1-.16*pr);x.scale(s,s);x.beginPath();x.moveTo(0,0);x.lineTo(0,88);x.lineTo(21,69);x.lineTo(36,102);x.lineTo(54,94);x.lineTo(39,62);x.lineTo(66,60);x.closePath();x.lineJoin='round';x.lineWidth=11;x.strokeStyle=I;x.stroke();x.fillStyle='#fff';x.fill();x.restore()};
window.frame=t=>{C=CAM(t);x.globalAlpha=1;fishes=[];chips=[];cur=null;back(t);l.setTransform(1,0,0,1,0,0);l.globalAlpha=1;l.globalCompositeOperation='source-over';l.clearRect(0,0,W,H);
 const see1=sx(1500)>0,see2=sx(RKL-100)<W;
 if(see1)rock(...R1);if(see2){sites(t);rock(...R2)}
 world(l);if(see1&&t<SMART)hard(t);
 if(see2){smart(t);world(l);const bl=[3.9,8,10.9,13.6,14.9,16.2].reduce((m,q)=>Math.min(m,cl(Math.abs(t-q)/.08,.06)),1),typ=t<PUSH?t:0,look=t>BITE&&t<PUSH?[900,-330,.9]:t>LIT?[0,0,0]:[620,-60,.8];
  // behind the glass
  const far=fishes.filter(f=>f[6]<0),near=fishes.filter(f=>f[6]>=0);for(const f of far)fish(l,...f);
  l.setTransform(1,0,0,1,0,0);BRO.draw(l,{wolf:1,lap:9,leg:9,arm:9,cut:t>TAP?t-TAP:t-BITE-.3,land:t>BITE?t-BITE+.02:9,hit:.35,x:sx(HXW),y:sy(ROCK),k:K1*C.z,ink:B,acc:O,eyes:bl,look,type:typ});
  letters(t);bloom(.9,holes);l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,W,H);
  for(let i=0;i<4;i++)phone(t,i);world(l);for(const f of near)fish(l,...f,2)}
 {const u=sm(g(t,SITE0-.25,SITE0+.15))*(1-sm(g(t,UP,UP+.3)));if(u>0){x.setTransform(1,0,0,1,0,0);const q=x.createLinearGradient(0,0,0,620);q.addColorStop(0,`rgba(9,4,3,${.93*u})`);q.addColorStop(.68,`rgba(9,4,3,${.86*u})`);q.addColorStop(1,'rgba(9,4,3,0)');x.fillStyle=q;x.fillRect(0,0,W,620)}}type(t);cta(t);bloom(1);x.setTransform(1,0,0,1,0,0);chips.forEach(chip);if(cur)CU(cur);
 const v=x.createRadialGradient(540,960,760,540,960,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=v;x.fillRect(0,0,W,H)};
const need=async t=>{USED=new Set();for(const d of[-.008,-.003,.003,.008]){PICK={};C=CAM(cl(t+d,0,DUR));if(sx(RKL-100)<W)sites(cl(t+d,0,DUR))}PICK={};const L=[...USED].filter(k=>!IMG[k]);if(Object.keys(IMG).length>40)for(const k in IMG)if(!USED.has(k))delete IMG[k];await Promise.all(L.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))};
const N=W*H,GR=new Int8Array(N);{let s=7;for(let i=0;i<N;i++){s=(s*1103515245+12345)&0x7fffffff;GR[i]=(s>>16)%7-3}}const acc=new Uint32Array(N*4);
const SUBS=t=>t>PAN+.05&&t<SMART+.05?8:t>DIVE&&t<SITE0?8:t>SITE0&&t<UP&&(t-SITE0)%1>.7?7:t>UP-.3&&t<BITE+.2?8:t>PUSH&&t<LIT+.2?6:3;
window.seek=async(t,n)=>{n=n==2?2:SUBS(t);await need(t);acc.fill(0);for(let i=0;i<n;i++){PICK={};frame(cl(t+((i+.5)/n-.5)/FPS*.9,0,DUR));const d=x.getImageData(0,0,W,H).data;for(let k=0;k<d.length;k++)acc[k]+=d[k]}const o=x.createImageData(W,H),q=o.data,off=(Math.round(t*FPS)*7919)%N;for(let k=0,p=0;p<N;p++,k+=4){const e=GR[(p+off)%N]*1.0;q[k]=acc[k]/n+e;q[k+1]=acc[k+1]/n+e;q[k+2]=acc[k+2]/n+e;q[k+3]=255}x.putImageData(o,0,0);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)),v=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
(async()=>{await document.fonts.load('40px H9');await document.fonts.load('40px H7');window.ready=1})();
