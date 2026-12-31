import json
s=open('../v4/film.html').read()
def r(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
new=r'''
// ======================================================================= THE FACIAL
const GY='#E3E4E7',CKE=[],STN=[],PSH=[],PFL=[];let BRS,BRW,BOW,WHT,DOTP=null,MSK=null;const o4=u=>1-(1-cl(u))**4,PH=540;
const put=(img,X,Y,k,ax,ay,rot=0,al=1)=>{if(al<=0)return;x.save();x.globalAlpha*=al;x.translate(X,Y);x.rotate(rot);x.scale(k,k);x.drawImage(img,-ax,-ay);x.restore()};
// slice: q = landing time, off = fly-off time
function slc(i,X,Y,R,t,q,{off=99,dir=1,rot=0}={}){if(t<q-.24)return;const u=i3(rg(t,q-.24,q)),b=t>q?.10*Math.exp(-(t-q)*9)*Math.cos((t-q)*26):0,o=i3(rg(t,off,off+.3)),k=R/312.5*(mix(2.1,1,u)-b)*(1+o*.7);if(o>=1)return;put(CKE[i%3],X+dir*o*1000,Y-o*260-(1-u)*200,k,422,406,rot+dir*o*1.6,Math.min(1,rg(t,q-.24,q-.14)))}
function stone(i,X,Y,R,t,q){if(t<q-.26)return;const u=i3(rg(t,q-.26,q)),b=t>q?.07*Math.exp(-(t-q)*12)*Math.cos((t-q)*30):0;put(STN[i%5],X,Y-(1-u)*520,R/177.8*(mix(1.7,1,u)-b),258,249,0,Math.min(1,rg(t,q-.26,q-.17)))}
// the tired page; a = how much of its content shows
function tired(t,a=1){return()=>{x.fillStyle='#F6F6F5';x.fillRect(-286,-620,572,1240);x.save();x.globalAlpha=a;x.fillStyle='#A3A6AB';x.font='700 26px SG';x.letterSpacing='0px';x.textAlign='left';x.textBaseline='alphabetic';x.fillText('your clinic',-246,-486);for(let i=0;i<3;i++)x.fillRect(206,-504+i*11,40,4);x.fillStyle='#54575d';x.font='700 58px SG';x.letterSpacing='-2px';['Welcome to','our website'].forEach((l,i)=>x.fillText(l,-246,120+i*62));x.fillStyle='#DADCE0';[460,430,300].forEach((w,i)=>x.fillRect(-246,226+i*30,w,14));x.fillRect(-246,340,200,64);x.fillStyle='#E9EAEC';x.fillRect(-246,440,236,190);x.fillRect(10,440,236,190);x.fillRect(-246,-450,492,480);x.restore()}}
const siteP=()=>{x.drawImage(ims.A,0,0,ims.A.width,3,-286,-620,572,74);x.drawImage(ims.A,-286,-548,572,1168)};
// clay goes on in two brush strokes: down the left, up the right. sheet = still of the clay, S px per unit
function strokes(t,a,CX,CY,UU,sheet,br,{d=.34,W0=1080,H0=1920,full=0}={}){if(t<a-.2)return;const hy=full?1.7778:2.168,g=MSK.getContext('2d'),p=[io(rg(t,a,a+d)*.92+.04),io(rg(t,a+d,a+2*d)*.92+.04)];
 g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.fillStyle='#000';const top=-hy-.12,bot=hy+.12;let tip=0;for(let i=0;i<2;i++){const on=i?t>=a+d:t>=a;if(!on)continue;const y=i?mix(bot,top,p[1]):mix(top,bot,p[0]);tip=y;const x0=i?-.10:-1.15,n=26,w=1.25/n;for(let j=0;j<n;j++){const jag=(rnd(j*3.1+i*17)-.5)*.16;const X=CX+(x0+j*w)*UU;const ed=(i?j<3:j>n-4)?(rnd(j*7+i)*.0):0;if(i)g.fillRect(X,CY+(y+jag+.12)*UU,w*UU+1,(bot-y+.4)*UU);else g.fillRect(X,CY+(top-.4)*UU,w*UU+1,(y-top+.4+jag+(p[0]>.98?.3:-.02))*UU)}}
 g.globalCompositeOperation='source-in';g.drawImage(sheet,CX-W0/2,CY-H0/2,W0,H0);if(t>=a+2*d+.02)x.drawImage(sheet,CX-W0/2,CY-H0/2,W0,H0);else x.drawImage(MSK,0,0);
 const e=t<a+d?0:1,inn=o3(rg(t,a-.2,a)),out=i3(rg(t,a+2*d-.02,a+2*d+.3)),X=mix(-.52,.52,sm(rg(t,a+d-.05,a+d+.07))),y=t<a?top:e?mix(bot,top,p[1]):tip;if(out<1)put(br,CX+X*UU+(1-inn)*300+out*500,CY+y*UU-(e?.02:.16)*UU+(1-inn)*900+out*1900,UU/200*1.03,230,82,mix(-.10,.09,sm(rg(t,a+d-.08,a+d+.1)))+out*.25)}
const peelI=(t,a)=>Math.floor((t-a)*30+1e-4);
function sheen(CX,CY,s,u){if(u<=0||u>=1)return;x.save();x.translate(CX,CY);x.scale(s,s);x.beginPath();x.roundRect(-286,-620,572,1240,76);x.clip();x.rotate(-.35);const Y=mix(1100,-1100,u),g=x.createLinearGradient(0,Y-190,0,Y+190);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.62)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-900,Y-190,1800,380);x.restore()}
const UU=228.8;
function bowl(X,Y,k=1,al=1){put(BOW,X,Y,k,368,358,0,al)}
function hook17(t){ground(GY,0,0);const PEEL=3.2,off=i3(rg(t,2.95,3.2));title(t,0,1.86,['your website','needs a facial.'],'موقعك خاصو ماسك',{y:236,size:142,as:80});title(t,2.16,2.96,['mask on.'],'ديرو ليه الماسك',{y:300,size:230,as:86});
 const Y=mix(1240,960,io(rg(t,2.94,3.2))),k=io(rg(t,3.74,4.2)),n=peelI(t,PEEL);bowl(1010+off*500,1800+off*200,.92);
 if(k<=0){phone(540,Y,.8,t<2.9?tired(t):siteP,{ink:INK});
  slc(0,440,1240-210,96,t,0,{off:1.96,dir:-1,rot:-.12});slc(1,642,1240-206,96,t,.25,{off:2.0,dir:1,rot:.1});
  if(t<PEEL)strokes(t,2.2,540,Y,UU,PSH[0],BRS);else{sheen(540,Y,.8,rg(t,3.5,3.86));if(n<20)x.drawImage(PSH[n],0,Y-960,1080,1920)}}
 else{dive(540,960,.8,k,ims.A,{ink:INK});if(n<20)x.drawImage(PSH[n],0,0,1080,1920)}}
function desk(t,o){const{a,ti,ar,sz=150,ex,kk}=o,k=io(rg(t,a,a+.32)),wx=io(rg(t,a+.14,a+.62))*1300,up=io(rg(t,ex,ex+.36))*2050;ground(GY,-wx,-up);x.save();x.translate(-wx,-up);if(wx<1290)dive(540,1235,.94,1-k,ims.A,{ink:INK});x.translate(1300,0);title(t,a+.42,99,ti,ar,{y:240,size:sz,as:74});laptop(540,905,1.06,ims.D);
 [[150,118],[382,106],[592,92],[776,77],[934,62]].forEach(([X,R],i)=>stone(i,X,1560,R,t,a+.62+i*.125));C[kk].k.forEach(q=>{const a=Math.min(rg(t,q[0]-.16,q[0]-.05),1-rg(t,q[0]+.2,q[0]+.36));if(a>0)dot(800,mix(1060,800,o3(rg(t,q[0],q[0]+.22))),.8,a)});x.restore();return up}
// every day of the month gets a slice, the last one is coral
const G0=[126,772],GD=138;function month(t,a,e,{ox=0,oy=0,t0,t1}={}){x.save();x.translate(ox,oy);ground(GY,ox,-oy);title(t,t0,t1,['now fill','the month.'],'ودابا عمّر الشهر',{y:226,size:158,as:78});const gone=i3(rg(t,e+.12,e+.42));x.save();x.globalAlpha=1-gone;x.save();x.shadowColor='rgba(18,16,26,.34)';x.shadowBlur=70;x.shadowOffsetX=30;x.shadowOffsetY=44;x.fillStyle='#fff';x.beginPath();x.roundRect(40,590,1000,850,56);x.fill();x.restore();
 x.textAlign='center';x.textBaseline='middle';x.font='700 34px SG';x.letterSpacing='0px';x.fillStyle='#A9ACB2';'MTWTFSS'.split('').forEach((d,i)=>x.fillText(d,G0[0]+i*GD,664));x.font='700 46px SG';x.fillStyle='#1b1b1d';for(let i=0;i<31;i++){const X=G0[0]+(i%7)*GD,Y=G0[1]+Math.floor(i/7)*GD;x.fillText(i+1,X,Y)}
 for(let i=0;i<30;i++){const o=(Math.floor(i/7)+(i%7)*.55)/7.4;slc(i*7+1,G0[0]+(i%7)*GD,G0[1]+Math.floor(i/7)*GD,55,t,a+o*(e-a-.12)+rnd(i)*.05)}slc(0,170,1690,140,t,a+.1);stone(0,600,1710,104,t,a+.35);stone(3,905,1700,80,t,a+.6);x.restore();
 const X=G0[0]+2*GD,Y=G0[1]+4*GD,k=spr(t-e,15,8),m=io(rg(t,e+.16,e+.46));if(k>0){x.fillStyle=CO;x.beginPath();x.arc(mix(X,540,m),mix(Y,960,m),mix(56,84,m)*k,0,7);x.fill();if(m<=0){x.textAlign='center';x.textBaseline='middle';x.letterSpacing='0px';x.fillStyle='#fff';x.font='700 46px SG';x.fillText('31',X,Y)}ring(X,Y,(t-e)/.4)}x.restore()}
function close(t,T,word,arw){if(t<T){const q=i3(rg(t,T-.2,T));if(q>0){x.fillStyle=CO;x.beginPath();x.arc(540,960,mix(84,1250,q),0,7);x.fill()}return}
 outro(t,T,'websites for clinics & spas.','مواقع للعيادات والسبا',word,arw);const u=t-T;if(u<.44){if(!DOTP){x.save();x.font='700 330px SG';x.letterSpacing=(-.045*330)+'px';const w=x.measureText('oj').width;x.textBaseline='alphabetic';const m=x.measureText('.');DOTP=[-235+w+(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,95-(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)/2];x.restore()}
  const sc=mix(1.5,1,o5(rg(u,0,.34)))*(1+.03*u),e=o5(rg(u,0,.42));x.fillStyle=CO;x.beginPath();x.arc(mix(540,540+DOTP[0]*sc,e),mix(960,960+DOTP[1]*sc,e),mix(1250,DOTP[2]*sc,e),0,7);x.fill()}}
function film17(t){if(t<4.2)hook17(t);else if(t<9.98){full(ims.A);finger(C.hA,t,4,9.6)}else if(t<12.0){const up=desk(t,{a:9.98,kk:'hD',ti:['soft skin.','sharp website.'],ar:'بشرة رطبة، وموقع واعر',sz:140,ex:11.64});if(up>0)month(t,12.45,13.85,{oy:2050-up,t0:12,t1:13.95})}else if(t<14.5)month(t,12.45,13.85,{t0:12,t1:13.95});if(t>14.3)close(t,14.5,'comment GLOW','اكتب GLOW في التعليقات')}
// ---------------------------------------------------------------- 34 s
function zed(t){for(let i=0;i<4;i++){const u=((t*.62+i*.27)%1),a=Math.min(1,u*6)*(1-rg(u,.65,1))*(1-rg(t,1.8,1.98));x.save();x.globalAlpha=a;x.translate(880+Math.sin(u*5+i)*34+u*70,1010-u*330);x.rotate(.12*Math.sin(u*6+i));x.fillStyle=CO;x.font=`700 ${mix(60,150,u)}px SG`;x.textAlign='center';x.fillText('z',0,0);x.restore()}}
function hook34(t){const PEEL=190/30,z=io(rg(t,1.96,2.46)),q=mix(2.32,1,z),Yp=t<6?1240:mix(1240,960,io(rg(t,6.04,6.32))),k=io(rg(t,7.1,7.6)),n=peelI(t,PEEL);ground(GY,0,0);
 if(k>0){dive(540,960,.8,k,ims.A,{ink:INK});return}
 title(t,2.46,3.7,['time for','a facial.'],'جا وقت الماسك',{y:236,size:168,as:80});title(t,4.02,4.9,['cleanse.'],'نقّيه',{y:310,size:235,as:96});title(t,5.06,5.98,['mask.'],'ديرو الماسك',{y:310,size:260,as:90});title(t,6.36,7.08,['glow.'],'شوف اللمعة',{y:236,size:230,as:80});
 const off=i3(rg(t,6.02,6.3));if(t>2)bowl(1010+off*500,1800+off*200,.92,1);
 const CY=mix(1275,1240,z),fy=mix(-208,0,z);x.save();x.translate(540,CY);x.scale(q,q);x.translate(-540,-(1240+fy));
 const wh=t>=4.05+.7;if(t<6)phone(540,1240,.8,wh?()=>{x.fillStyle='#F6F6F5';x.fillRect(-286,-620,572,1240)}:tired(t,z),{ink:INK});else phone(540,Yp,.8,siteP,{ink:INK});
 const br=1+.014*Math.sin(t*3.6);slc(0,540-125,1032,98*br,t+.5,0,{off:3.78+.5,dir:-1,rot:-.1+.02*Math.sin(t*2)});slc(1,540+125,1034,98*(2-br),t+.5,0,{off:3.82+.5,dir:1,rot:.1});x.restore();
 if(t<2){title(t,0,1.86,['clients visit.','your site sleeps.'],'الكليان داخل، والموقع ناعس',{y:226,size:126,as:72});zed(t)}
 if(t>3.8&&t<6)strokes(t,4.05,540,1240,UU,WHT,BRW);if(t>4.85&&t<PEEL)strokes(t,5.1,540,Yp,UU,PSH[0],BRS);
 if(t>=PEEL){sheen(540,Yp,.8,rg(t,6.66,7.06));if(n<20)x.drawImage(PSH[n],0,Yp-960,1080,1920)}}
const PW=403/30;function wipe(t){if(t<PW){full(ims.A);strokes(t,12.74,540,960,540,PFL[0],BRS,{d:.32,full:1})}else{full(ims.B);const n=peelI(t,PW);if(n<20)x.drawImage(PFL[n],0,0,1080,1920)}}
const TP=/*TP*/[],T3=[23.95,24.65,25.45];
function book(t,oy,ox=0){x.save();x.translate(ox,oy);ground(GY,ox,-oy);title(t,22.95,99,['from scroll','to booked.'],'من السكرول حتى للموعد',{y:226,size:158,as:74});const PY=1235,s=.8*572/430,jl=T3.reduce((a,q)=>a+shake(t,q,7),0);slc(2,70,1700,120,t,23.2);stone(1,1010,760,96,t,23.35);
 let img=FM[0];if(t>=T3[0])img=FM[1];if(t>=T3[0]+.3)img=FM[2];if(t>=T3[1])img=FM[3];if(t>=T3[1]+.32)img=FM[4];
 phone(540,PY+jl,.8,()=>{x.fillStyle='#efe6d8';x.fillRect(-286,-620,572,1240);x.drawImage(img,-286,-548,572,1168)},{ink:INK,rot:jl*.0012});
 const pos=p=>[540+(p[0]-215)*s,PY+(p[1]*572/430-548)*.8],P=[pos(TP[0]),pos(TP[1]),pos(TP[3])],j=Math.min(2,T3.filter(q=>t>=q+.1).length),a=j?P[j-1]:[700,1900],z=P[j],k=io(rg(t,T3[j]-.42,T3[j]-.03));T3.forEach((q,i)=>ring(P[i][0],P[i][1],(t-q)/.4));dot(mix(a[0],z[0],k),mix(a[1],z[1],k),.85*(1-.25*Math.exp(-Math.abs(t-T3[j])*30)),rg(t,23.4,23.55));x.restore()}
function film34(t){if(t<7.6)hook34(t);else if(t<12.54){full(ims.A);finger(C.hA,t-3.6,4,9.2)}else if(t<14.13)wipe(t);else if(t<18.6){ims.A=ims.B;full(ims.A);finger(C.iB,t,13.7,18.4)}else if(t<22.95){if(t<19.5)ims.A=ims.B;const up=desk(t,{a:18.6,kk:'iD',ti:['calm on','every screen.'],ar:'راحة فكل شاشة',ex:22.55});if(up>0)book(t,2050-up)}else if(t<26.6){const u=io(rg(t,26.2,26.6))*1200;if(u<1195)book(t,0,-u);if(u>0)month(t,27.36,29.3,{ox:1200-u,t0:26.6,t1:29.4})}else if(t<30)month(t,27.36,29.3,{t0:26.6,t1:29.4});if(t>29.8)close(t,30,'comment SPA','اكتب SPA في التعليقات')}
'''
new=new.replace('/*TP*/[]',json.dumps(json.load(open('tp.json'))))
r("// continuous scroll blur",new+"// continuous scroll blur")
r("if(tt<c.t0||!mv)return m;","if(tt<c.t0||!mv)return m;{const p=PIN[w],y=Y(c,tt);if(p&&y>p[0]&&y<p[1])return m}")
r("const HD={","const PIN={hA:[2440,5484],hD:[2512,5632]},HD={hA:[],hD:[],iB:[],iD:[],")
r("if(FILM=='x'){if(t<13.7)","if(FILM=='h'){if(t>2.8&&t<10.75)ims.A=await clip('hA',Math.max(2.75,tt),k);if(t>9.85&&t<12.3)ims.D=await clip('hD',tt,k);film17(tt)}else if(FILM=='i'){if(t>5.9&&t<13.7)ims.A=await clip('hA',Math.max(2.75,tt-3.6),k);if(t>13.3&&t<19.5)ims.B=await clip('iB',Math.max(12.7,tt),k);if(t>18.5&&t<23)ims.D=await clip('iD',Math.max(18.75,tt),k);film34(tt)}else if(FILM=='x'){if(t<13.7)")
i=s.index(" for(const k of[0,3,4,5,6,8])");e="SLOT.push(slotc(i))}";j=s.index(e,i)+len(e)
s=s[:i]+r""" const n2=i=>String(i).padStart(2,'0'),opt=async u=>{try{return await im(u)}catch(e){console.log('MISS '+u);return mk(8,8)}};MSK=mk(W,H);for(let i=0;i<3;i++)CKE.push(await opt(`pr/cuke_${i}.png`));for(let i=0;i<5;i++)STN.push(await opt(`pr/stone_${i}.png`));BRS=await opt('pr/brush.png');BOW=await opt('pr/bowl.png');for(let i=0;i<20;i++){PSH.push(await opt(`pr/peel_s_${n2(i)}.png`));if(FILM=='i')PFL.push(await opt(`pr/peel_f_${n2(i)}.png`))}
 WHT=mk(W,H);{const g=WHT.getContext('2d');g.filter='saturate(0) brightness(1.75) contrast(.92)';g.drawImage(PSH[0],0,0,W,H)}BRW=mk(600,1500);{const g=BRW.getContext('2d');g.drawImage(BRS,0,0);g.save();g.beginPath();g.rect(0,0,600,300);g.clip();g.clearRect(0,0,600,300);g.filter='saturate(0) brightness(1.5)';g.drawImage(BRS,0,0);g.restore()}
 for(const q of['0a','0b','1a','1b','3a'])FM.push(await im(`cap/fm/${q}.jpg`));OJ=.68;"""+s[j:]
s=s.replace("<script src=crowd_data.js></script>","");r("||'w'","||'h'");open('film.html','w').write(s)
import re
q=open('../v4/render.js').read()
q=q.replace("const FAST={","const FAST={h:[[0,15.3]],i:[[0,30.9]],").replace("const WH={","const WH={h:[[0,.8],[1.9,4.3],[9.9,11.2],[11.6,15.2]],i:[[1.9,2.6],[3.7,7.65],[12.7,14.2],[18.6,19.9],[22.5,23.5],[26.1,26.7],[27.1,30.7]],")
q=q.replace("spd(t)>6||","spd(t)>14&&((film=='h'&&t>4.2&&t<9.9)||(film=='i'&&(t>7.6&&t<12.7||t>14.2&&t<18.5)))?36:spd(t)>6||")
q=re.sub(r"const spd=.*\n",lambda m:"const spd=T=>Math.max(...Object.keys(C).filter(k=>k[0]==film||(film=='i'&&k=='hA')).map(k=>{const c=C[k],t=film=='i'&&k=='hA'?T-3.6:T;return t<c.t0||t>c.t1?0:Math.abs(Y(c,t+1/60)-Y(c,t))*(c.desk?.5:1)}));\n",q)
open('render.js','w').write(q)
