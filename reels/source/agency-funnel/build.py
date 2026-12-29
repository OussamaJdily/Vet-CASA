s=open('../v4/film.html').read()
def r(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
new=r'''
// ======================================================================= OBJ: the leaking funnel
const LM='#C9FF3F',VI='#4A1FC4',PR={},BL=[];let BSH;
async function prop(k){const m0=await im(`fx/${k}.png`),m=mk(900,900);{const q=m.getContext('2d');q.filter=k=='b0'?'saturate(1.75) contrast(1.06)':k[0]=='b'?'none':'saturate(1.4)';q.drawImage(m0,0,0)}const c=mk(1060,1060),g=c.getContext('2d');g.filter='brightness(0) blur(26px)';g.drawImage(m,80,80);m.sh=c;PR[k]=m}
function pr(k,X,Y,w,{rot=0,sx=1,sy=1,sh=1}={}){const m=PR[k],s=w/900;if(sh>0){x.save();for(let i=1;i<=5;i++){x.globalAlpha=.08*sh;x.save();x.translate(X+i*w*.03,Y+i*w*.042);x.rotate(rot);x.scale(s*sx,s*sy);x.drawImage(m.sh,-530,-530);x.restore()}x.restore()}x.save();x.translate(X,Y);x.rotate(rot);x.scale(sx,sy);x.drawImage(m,-w/2,-w/2,w,w);x.restore()}
function balls(S,u,sh=.5,flt){const n=S.F.length,f=Math.max(0,Math.min(n-1.001,u*60)),i=Math.floor(f),k=f-i,A=S.F[i],B=S.F[Math.min(n-1,i+1)];const P=[];for(let q=0;q<A.length;q++){const a=A[q],b=B[q];if(!a)continue;const c=b||a,b0=S.B[q];const X=mix(a[0],c[0],k),Y=mix(a[1],c[1],k);if(Y<-90||Y>2020||(flt&&!flt(X,Y)))continue;P.push([X,Y,b0.r,b0.c])}
 if(sh)for(const p of P){const d=p[2]*3.2;x.globalAlpha=sh;x.drawImage(BSH,p[0]-d/2+p[2]*.42,p[1]-d/2+p[2]*.62,d,d)}x.globalAlpha=1;for(const p of P){const d=p[2]*2/.865;x.drawImage(BL[p[3]],p[0]-d/2,p[1]-d/2,d,d)}}
const FL=SIM.holes.L,FR=SIM.holes.RR,lp=(P,u)=>[mix(P[0][0],P[1][0],u),mix(P[0][1],P[1][1],u)];
function tube(p,w){const go=()=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]))};x.lineCap=x.lineJoin='round';x.strokeStyle='#2b0f86';x.lineWidth=w;go();x.stroke();x.strokeStyle='#5a2bdf';x.lineWidth=w*.78;go();x.stroke();x.save();x.translate(-w*.14,-w*.12);x.strokeStyle='#8a63ff';x.lineWidth=w*.34;go();x.stroke();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=w*.12;go();x.stroke();x.restore()}
// half=-1 back, 1 front; open tears the funnel in two
function funnel(layer,t){const off=22;const Lw=[lp(FL,0),lp(FL,.34)],L2=[lp(FL,.59),[454,1500],[454,1690]],R1=[lp(FR,0),lp(FR,.58)],R2=[lp(FR,.84),[626,1500],[626,1690]];const o=p=>p.map(([X,Y])=>[X+(X<540?-off*.6:off*.6),Y]);
 if(layer<0){x.save();const g=x.createLinearGradient(95,0,985,0);g.addColorStop(0,'rgba(74,31,196,.34)');g.addColorStop(.3,'rgba(150,120,255,.16)');g.addColorStop(.7,'rgba(150,120,255,.14)');g.addColorStop(1,'rgba(40,14,130,.4)');x.fillStyle=g;x.beginPath();x.moveTo(82,985);x.lineTo(454,1500);x.lineTo(454,1694);x.lineTo(626,1694);x.lineTo(626,1500);x.lineTo(998,985);x.ellipse(540,985,458,54,0,0,PI,true);x.closePath();x.fill();x.lineWidth=24;x.strokeStyle='#33129c';x.beginPath();x.ellipse(540,985,458,54,0,PI,2*PI);x.stroke();x.restore();return}
 [Lw,L2,R1,R2].forEach(p=>tube(o(p),30));const N=[];for(let i=0;i<=30;i++){const a=PI-i/30*PI;N.push([540+Math.cos(a)*458,985+Math.sin(a)*54])}tube(N,34);
 x.save();x.globalAlpha=.5;x.strokeStyle='#fff';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(250,1110);x.lineTo(420,1350);x.stroke();x.lineWidth=7;x.beginPath();x.moveTo(300,1115);x.lineTo(410,1270);x.stroke();x.restore()}
const PP=[['mag',200,.0,[0,1.0]],['meg',545,.1,[.25,1.25]],['lik',880,.05,[.5,1.5]]];
function leak(t){ground(GR,0,0);const go=t>1.96,br=i3(rg(t,1.98,2.5)),kick=shake(t,1.96,10);
 // the flood starts at the mouth of the pipe
 const fl=o3(rg(t,2.0,2.62));if(fl>0)flood(LM,540,1690,fl*1.15);
 title(t,0,1.78,['you bring','the clicks.','where do they go?'],'كتجيب الكليكات. فين كيمشيو؟',{y:215,size:115,as:68});
 title(t,2.44,3.5,['plug the leak.'],'سد التسريب',{y:250,size:158,as:84});
 if(br<1){// shadow pool where the clicks are lost
  x.save();x.translate(-br*0,br*900+kick);funnel(-1,t);x.restore();
  balls(SIM.A,t,.42);
  x.save();x.translate(0,br*900+kick);funnel(1,t);x.restore();
  PP.forEach(([k,X,a,b],i)=>{const p=b.concat([1.75]).reduce((s,q)=>s+(t<q?0:Math.exp(-(t-q)*7)*Math.sin((t-q)*24)),0),up=br*1500;pr(k,X+Math.sin(t*2.6+i*2)*8,800+Math.cos(t*3+i)*9-up,315,{rot:[.16,.02,-.04][i]+p*.10+Math.sin(t*2+i)*.03,sx:1+p*.05,sy:1-p*.05,sh:1})})}

 if(t>2.4&&t<3.55){  // every lost click comes back into the screen
  for(let i=0;i<64;i++){const q=2.42+rnd(i)*.5,u=rg(t,q,q+.6);if(u<=0||u>=1)continue;const a=-.3+rnd(i+9)*(PI+.6),X=540+Math.cos(a)*820*(1-i3(u)*1),Y1=PHC+Math.sin(a)*1150*(1-i3(u));const R1=(26+rnd(i+3)*20)*(1-.4*u),d=R1*2.31;x.drawImage(BL[i%4==0?2:1],X-d/2,Y1-d/2,d,d)}}
 const ph=t<2.06?0:spr(t-2.06,8.5,6.5);if(ph>0&&t<3.55){const s=mix(.16,1,Math.min(1.06,ph)),Y=mix(1700,PHC,ph);phone(540,Y,s,ims.A,{ink:'#fff',rot:(1-ph)*-.22+shake(t,2.32,.02)});}
 if(t>=3.55)dive(540,PHC,1,io(rg(t,3.55,4.0)),ims.A,{ink:'#fff'})}
const LT=[10.62,10.87,11.12];
function lap(t){const k=io(rg(t,9.98,10.3)),wx=io(rg(t,10.12,10.62))*1300,up=io(rg(t,11.72,12.05))*2050;ground(GR,-wx,-up);x.save();x.translate(-wx,-up);if(wx<1290)dive(540,PHC,1,1-k,ims.A,{ink:'#fff'});x.translate(1300,0);
 title(t,10.38,99,['SEO. ads. social.','now they convert.'],'كل كليك يقدر يولّي كليان',{y:235,size:117,as:70});
 const bump=LT.reduce((a,q)=>a+shake(t,q,16),0);laptop(540,905+bump,1.06,ims.D);
 [['mag',205,1530,430,-.05],['meg',545,1590,470,.04],['lik',885,1530,410,.02]].forEach(([n,X,Y,w,a],i)=>{const q=LT[i],u=rg(t,q-.28,q);if(u<=0)return;const e=i3(u),v=t>q?Math.exp(-(t-q)*10)*Math.cos((t-q)*38):0;const hop=t>11.4?Math.abs(Math.sin((t-11.4+i*.08)*2*PI))*14:0;pr(n,mix(X+(i-1)*420,X,o3(u)),mix(2350,Y,o3(u))-Math.sin(u*PI)*200-hop,w*mix(1.7,1,o3(u)),{rot:a+(1-u)*(i-1.2)*1.6,sx:1+v*.12,sy:1-v*.12})});
 // clicks jump from each channel into the site
 for(let i=0;i<48;i++){const s=i%3,q=LT[s]+.1+rnd(i)*.75,u=rg(t,q,q+.36);if(u<=0||u>=1)continue;const X0=[205,545,885][s],X1=540+(rnd(i+4)-.5)*620,Y1=720+rnd(i+6)*330;const X=mix(X0,X1,u),Y=mix(1450,Y1,u)-Math.sin(u*PI)*230,d=(22+rnd(i+2)*14)*2.31*(1-i3(u)*.75);x.drawImage(BL[0],X-d/2,Y-d/2,d,d)}
 C.gD.k.forEach(q=>{const a=Math.min(rg(t,q[0]-.16,q[0]-.05),1-rg(t,q[0]+.25,q[0]+.45));if(a>0)dot(800,mix(1070,800,o3(rg(t,q[0],q[0]+.22))),.8,a)});x.restore();if(up>0)quiz(t,2050-up)}
const T7=[12.4,12.67,12.93,13.18,13.42,13.65,13.87];const TP=/*TP*/[];
function quiz(t,oy){x.save();x.translate(0,oy);ground(VI,0,-oy);title(t,12.0,13.78,['7 quick taps.','found the leak.'],'7 ضغطات وتعرف فين كتضيع الزبائن',{y:215,size:136,as:58,col:'#fff'});
 const PS=.90,PY=1165,s=PS*572/430,n=T7.filter(q=>t>=q).length,j=Math.min(6,n),jl=T7.reduce((a,q)=>a+shake(t,q,9),0);
 // which screen: question i untouched, then answered
 let img=FM[0];for(let i=0;i<7;i++){if(t>=T7[i]+.13&&i<6)img=FM[2*i+2];else if(t>=T7[i])img=FM[2*i+1]}
 phone(540,PY+jl,PS,()=>{x.fillStyle='#050505';x.fillRect(-286,-620,572,1240);x.drawImage(img,-286,-548,572,1168)},{ink:'#fff',rot:jl*.0014});
 const pos=p=>[540+(p[0]-215)*s,PY+(p[1]*572/430-548)*PS],a=j?pos(TP[j-1]):[540,1500],z=pos(TP[j]),k=io(rg(t,j?T7[j-1]+.04:12.08,T7[j]-.02));T7.forEach((q,i)=>{const p=pos(TP[i]);ring(p[0],p[1],(t-q)/.36)});if(t>12)balls(SIM.B,t-12,.4);
 dot(mix(a[0],z[0],k),mix(a[1],z[1],k),.85*(1-.25*Math.exp(-Math.abs(t-T7[j])*30)),1-rg(t,14,14.1));x.restore()}
// one click fills the frame, then opens like an iris
function zoom(t){const u=rg(t,14.04,14.4),R1=mix(40,1500,i3(u)*.8+.2*u),Y=mix(-200,960,o3(rg(t,14.04,14.26))),op=o3(rg(t,14.42,14.86))*1250;x.save();if(op>0){x.beginPath();x.rect(0,0,W,H);x.moveTo(540+op,960);x.arc(540,960,op,0,2*PI,true);x.closePath();x.clip('evenodd')}const d=R1*2/.865;if(R1<900){x.globalAlpha=.5;x.drawImage(BSH,540-R1*1.5,Y-R1*1.2,R1*3.2,R1*3.2);x.globalAlpha=1}x.drawImage(PR.b0,540-d/2,Y-d/2,d,d);if(op>0){x.lineWidth=46;x.strokeStyle='#8fc41a';x.beginPath();x.arc(540,960,op,0,7);x.stroke()}x.restore()}
function obj(t){if(t<4.02)leak(t);else if(t<9.98){full(ims.A);finger(C.gA,t,4,9.6)}else if(t<12.02)lap(t);else if(t<14.42)quiz(t,0);
 if(t>=14.42)outro(t,14.5,'websites that keep the click.','مواقع كتحوّل الزوار لزبائن','comment AGENCY','اكتب AGENCY في التعليقات');if(t>14.04&&t<14.9)zoom(t)}
'''
import re,json
tp=json.load(open('tp.json'));new=new.replace('/*TP*/[]',json.dumps(tp))
r("// continuous scroll blur",new+"// continuous scroll blur")
r("<script src=clips.js></script>","<script src=clips.js></script><script src=fx/sim.js></script>")
r("const HD={","const HD={gA:[[51,14,329,54]],gD:[[556,14,328,54]],")
r("if(FILM=='x'){if(t<13.7)","if(FILM=='g'){if(t>1.6&&t<10.75)ims.A=await clip('gA',Math.max(1.7,tt),k);if(t>9.85&&t<12.3)ims.D=await clip('gD',tt,k);obj(tt)}else if(FILM=='x'){if(t<13.7)")
i=s.index(" for(const k of[0,3,4,5,6,8])");e="SLOT.push(slotc(i))}";j=s.index(e,i)+len(e)
s=s[:i]+" for(const k of['mag','meg','lik','b0','b1','b2'])await prop(k);for(const k of['b0','b1','b2']){const c=mk(150,150);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(PR[k],0,0,150,150);BL.push(c)}BSH=mk(160,160);{const g=BSH.getContext('2d'),q=g.createRadialGradient(80,80,0,80,80,80);q.addColorStop(0,'rgba(20,12,50,.75)');q.addColorStop(.45,'rgba(20,12,50,.42)');q.addColorStop(1,'rgba(20,12,50,0)');g.fillStyle=q;g.fillRect(0,0,160,160)}for(let i=0;i<7;i++)for(const q of'ab')FM.push(await im(`cap/fm/${i}${q}.jpg`));OJ=.68;"+s[j:]
r("||'w'","||'g'");open('film.html','w').write(s)
q=open('../v4/render.js').read()
q=q.replace("const FAST={","const FAST={g:[[0,2.9],[2.9,9.9],[9.9,15.3]],").replace("const WH={","const WH={g:[[0,2.9],[3.4,4.05],[9.9,11.15],[11.7,12.1],[12.4,14.95]],")
open('render.js','w').write(q)
