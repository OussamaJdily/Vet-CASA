import json
s=open('../v4/film.html').read()
def r(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
new=r'''
// ======================================================================= THE CROWD
const GY='#E3E4E7',PC=[],PK=[],PS_=[];const SZ=150;let DOTP=null;const SL=mk(540,960),SX=SL.getContext('2d');const cleanS=m=>{const c=mk(m.width,m.height),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(m,0,0);const d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){a[i]=18;a[i+1]=18;a[i+2]=26;a[i+3]=Math.max(0,Math.min(255,(a[i+3]-26)*1.75))}g.putImageData(d,0,0);return c};
function crowd(S,t,{hold=null,oy=0,filt}={}){const f=Math.max(0,Math.min(S.F.length-1.001,(t-S.t0)*60)),i=Math.floor(f),k=f-i,A=S.F[i],B=S.F[Math.min(S.F.length-1,i+1)],P=[];for(let q=0;q<A.length;q++){const a=A[q],b=B[q]||a;if(!a)continue;const X=mix(a[0],b[0],k),Y=mix(a[1],b[1],k)+oy;if(X<-420||X>1300||Y<-420||Y>2200||(filt&&!filt(X,Y)))continue;let d=b[2]-a[2];if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;P.push([X,Y,a[2]+d*k,a[3]<0?8:Math.floor(a[3]*8)%8,S.A[q]])}
 const sw=SZ*1.4;SX.clearRect(0,0,540,960);for(const p of P){const h=(Math.round(p[2]/(PI/8))%16+16)%16;SX.drawImage(PS_[h][p[3]],(p[0]+SZ*.633)/2-sw/2,(p[1]+SZ*.833)/2-sw/2,sw,sw)}x.save();x.globalAlpha=.40;x.drawImage(SL,0,0,1080,1920);x.restore();
 P.sort((a,b)=>a[1]-b[1]);for(const p of P){const m=p[4],c=m.k?1:m.c==null?0:cl((t-m.c)/.14),pop=m.c!=null&&t>m.c?1+.34*Math.exp(-(t-m.c)*9)*Math.sin(Math.min(1,(t-m.c)*12)*PI/2):1,z=SZ*pop;x.save();x.translate(p[0],p[1]);x.rotate(p[2]);if(c<1)x.drawImage(PC[m.o][p[3]],-z/2,-z/2,z,z);if(c>0){x.globalAlpha=c;x.drawImage(PK[m.o][p[3]],-z/2,-z/2,z,z)}x.restore()}}
// the page nobody waits for
function dead(t){return()=>{x.fillStyle='#fff';x.fillRect(-286,-620,572,1240);x.fillStyle='#9a9da3';x.font='700 26px SG';x.letterSpacing='0px';x.textAlign='left';x.textBaseline='alphabetic';x.fillText('your client',-246,-486);for(let i=0;i<3;i++)x.fillRect(206,-504+i*11,40,4);x.fillStyle='#3c3f45';x.font='700 58px SG';x.letterSpacing='-2px';['Welcome to','our website'].forEach((l,i)=>x.fillText(l,-246,-372+i*62));x.fillStyle='#DfE1e5';[460,430,300].forEach((w,i)=>x.fillRect(-246,-262+i*30,w,14));x.fillRect(-246,-140,200,64);x.fillStyle='#ECEDF0';x.fillRect(-246,-30,492,330);x.fillRect(-246,330,236,190);x.fillRect(10,330,236,190);
 x.save();x.translate(0,135);x.lineWidth=11;x.strokeStyle='#D3D5DA';x.beginPath();x.arc(0,0,46,0,7);x.stroke();x.strokeStyle='#6d7077';x.lineCap='round';x.beginPath();x.arc(0,0,46,t*7,t*7+1.5);x.stroke();x.restore()}}
const site=()=>{x.drawImage(ims.A,0,0,ims.A.width,3,-286,-620,572,74);x.drawImage(ims.A,-286,-548,572,1168)};
// old page peels off upwards, the new one is already under it
const swap=(t,q)=>()=>{const u=io(rg(t,q,q+.3));if(u>0)site();if(u<1){x.save();x.beginPath();x.rect(-286,-620,572,1240*(1-u));x.clip();x.translate(0,-1240*u*.35);dead(t)();x.restore();if(u>0){x.fillStyle=CO;x.fillRect(-286,-620+1240*(1-u)-5,572,10)}}};
const lite=t0=>'#fff';
function leave(t){ground(GY,0,0);const q=2.0;title(t,0,1.8,['why is','everyone','leaving?'],'علاش كلشي كيمشي؟',{y:236,size:162,as:76});title(t,2.36,3.55,['look who\u2019s','back.'],'شوف شكون رجع',{y:262,size:162,as:80});
 const k=io(rg(t,3.55,4)),s=.8*(1+shake(t,q+.02,.05));if(t<3.98)crowd(CROWD.a,t);const sw=t<q+.3;if(k<=0)phone(540,1290,s,swap(t,q),{ink:t<q+.15?INK:'#fff'});else dive(540,1290,.8,k,ims.A,{ink:'#fff'})}
const HT=[10.66,10.9,11.14];
function desk(t,o){const{a,S,k:kk,ti,ar,sz=150,ex}=o,k=io(rg(t,a,a+.32)),wx=io(rg(t,a+.14,a+.62))*1300,up=io(rg(t,ex,ex+.36))*2050;ground(GY,-wx,-up);x.save();x.translate(-wx,-up);if(wx<1290)dive(540,1235,.94,1-k,ims.A,{ink:'#fff'});x.translate(1300,0);title(t,a+.42,99,ti,ar,{y:240,size:sz,as:74});laptop(540,905,1.06,ims.D);crowd(S,t);C[kk].k.forEach(q=>{const a=Math.min(rg(t,q[0]-.16,q[0]-.05),1-rg(t,q[0]+.2,q[0]+.36));if(a>0)dot(800,mix(1060,800,o3(rg(t,q[0],q[0]+.22))),.8,a)});x.restore();return up}
const T7=[12.4,12.67,12.93,13.18,13.42,13.65,13.87],TP=/*TP*/[];
function turn(t,oy){x.save();x.translate(0,oy);ground(GY,0,-oy);title(t,12.0,13.92,['visitors in.','clients out.'],'كيدخلو زوار، كيخرجو كليان',{y:226,size:158,as:72});
 const gz=1-i3(rg(t,14.02,14.24)),PZ=.8*gz,PY=1235,s=.8*572/430,j=Math.min(6,T7.filter(q=>t>=q).length),jl=T7.reduce((a,q)=>a+shake(t,q,7),0);if(t<14.02)crowd(CROWD.c,t);
 let img=FM[0];for(let i=0;i<7;i++){if(t>=T7[i]+.13&&i<6)img=FM[2*i+2];else if(t>=T7[i])img=FM[2*i+1]}
 if(gz>.02)phone(540,PY+jl,PZ,()=>{x.fillStyle='#050505';x.fillRect(-286,-620,572,1240);x.drawImage(img,-286,-548,572,1168)},{ink:'#fff',rot:jl*.0012});
 if(t<14.05){const pos=p=>[540+(p[0]-215)*s,PY+(p[1]*572/430-548)*.8],a=j?pos(TP[j-1]):[540,1560],z=pos(TP[j]),k=io(rg(t,j?T7[j-1]+.04:12.08,T7[j]-.02));T7.forEach((q,i)=>{const p=pos(TP[i]);ring(p[0],p[1],(t-q)/.36)});dot(mix(a[0],z[0],k),mix(a[1],z[1],k),.85*(1-.25*Math.exp(-Math.abs(t-T7[j])*30)),1-rg(t,13.96,14.04))}
 if(t>=14.02)crowd(CROWD.c,t);x.restore()}
// the coral crowd becomes the dot of "oj."
function close(t,T,word,arw){if(t<T){const q=i3(rg(t,T-.2,T));if(q>0){x.fillStyle=CO;x.beginPath();x.arc(540,960,mix(0,1250,q),0,7);x.fill()}return}
 outro(t,T,'websites that win clients.','مواقع كتجيب الكليان',word,arw);const u=t-T;if(u<.44){if(!DOTP){x.save();x.font='700 330px SG';x.letterSpacing=(-.045*330)+'px';const w=x.measureText('oj').width;x.textBaseline='alphabetic';const m=x.measureText('.');DOTP=[-235+w+(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,95-(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)/2];x.restore()}
  const sc=mix(1.5,1,o5(rg(u,0,.34)))*(1+.03*u),e=o5(rg(u,0,.42));x.fillStyle=CO;x.beginPath();x.arc(mix(540,540+DOTP[0]*sc,e),mix(960,960+DOTP[1]*sc,e),mix(1250,DOTP[2]*sc,e),0,7);x.fill()}}
function film17(t){if(t<4)leave(t);else if(t<9.98){full(ims.A);finger(C.hA,t,4,9.6)}else if(t<12.0){const up=desk(t,{a:9.98,S:CROWD.b,k:'hD',ti:['seen first.','then chosen.'],ar:'كيشوفوك، ومن بعد كيختاروك',ex:11.68});if(up>0)turn(t,2050-up)}else if(t<14.5)turn(t,0);if(t>14.3)close(t,14.5,'comment CLIENTS','اكتب CLIENTS في التعليقات')}
// ---------------------------------------------------------------- 34 s
function ask(t){ground(GY,0,0);title(t,0,1.86,['where do your','clicks go?'],'فين كيمشيو الكليكات ديالك؟',{y:240,size:146,as:74});title(t,2.42,3.7,['gone.'],'مشاو',{y:330,size:270,as:120});title(t,4.02,5.04,['wait for it...'],'تسنا شوية',{y:255,size:158,as:80});title(t,5.32,7.1,['here they','come.'],'هاهما جايين',{y:240,size:158,as:78});
 if(t<6)crowd(CROWD.d,t);if(t>=5.3&&t<7.58)crowd(CROWD.f,t);if(t>3.86){const u=spr(t-3.86,9,7),k=io(rg(t,7.1,7.6)),Y=mix(2700,1235,Math.min(1.02,u));if(k<=0)phone(540,Y,.8*(1+shake(t,5.05,.05)),swap(t,5.04),{ink:t<5.2?INK:'#fff'});else dive(540,1235,.8,k,ims.A,{ink:'#fff'})}}
function wipe(t){const u=rg(t,12.74,13.74)*2-1,Y=mix(2150,-900,.5+.5*(.24*u+.76*u*u*u)),h=640;x.save();x.beginPath();x.rect(0,0,W,Y+40);x.clip();full(ims.A);x.restore();x.save();x.beginPath();x.rect(0,Y+h-40,W,H*2);x.clip();full(ims.B);x.restore();if(Y<1950&&Y+h>-50){x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=60;x.fillStyle=GY;x.fillRect(-90,Y,W+180,h);x.restore();const S=CROWD.g,f=Math.floor((t-12.74)*60)%50;x.save();x.beginPath();x.rect(0,Y,W,h);x.clip();const sw=SZ*2.8;const P=S.F[0].map((a,i)=>[a[0],a[1]+Y+60,Math.floor((((t-12.74)*2.6+i*.37)%1)*8),S.A[i]]);x.globalAlpha=.4;for(const p of P)x.drawImage(PS_[0][p[2]],p[0]+SZ*.633-sw/2,p[1]+SZ*.833-sw/2,sw,sw);x.globalAlpha=1;for(const p of P)x.drawImage((p[3].k?PK:PC)[p[3].o][p[2]],p[0]-SZ/2,p[1]-SZ/2,SZ,SZ);x.restore()}}
function lanes(t,oy,ox=0){x.save();x.translate(ox,oy);ground(GY,ox,-oy);title(t,22.95,99,['SEO. ads. social.','one website.'],'موقع واحد كيجمعهم كاملين',{y:205,size:122,as:68});
 x.save();x.lineCap='round';x.lineWidth=132;x.strokeStyle='rgba(255,255,255,.62)';for(const X of[150,540,930]){x.beginPath();x.moveTo(X,2010);x.lineTo(X,1660);x.bezierCurveTo(X,1480,540+(X-540)*.18,1440,540+(X-540)*.18,1200);x.stroke()}x.restore();
 crowd(CROWD.h,t);phone(540,925,.62,site,{ink:'#fff'});
 [['SEO',150],['ads',540],['social',930]].forEach(([w,X],i)=>{const k=spr(t-23.15-i*.12,13,8);if(k<=0)return;x.save();x.translate(X,1690);x.scale(k,k);x.save();x.shadowColor='rgba(18,16,26,.5)';x.shadowBlur=34;x.shadowOffsetX=20;x.shadowOffsetY=28;x.fillStyle='#111';x.beginPath();x.roundRect(-132,-56,264,112,56);x.fill();x.restore();x.fillStyle='#fff';x.font='700 62px SG';x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.fillText(w,0,1);x.restore()});x.restore()}
function square(t,ox){x.save();x.translate(ox,0);ground(GY,ox,0);title(t,26.6,29.3,['every visitor','a client.'],'كل زائر كيولّي كليان',{y:226,size:150,as:76});crowd(CROWD.i,t);x.restore()}
function film34(t){if(t<7.6)ask(t);else if(t<12.74){full(ims.A);finger(C.hA,t-3.6,4,9.2)}else if(t<13.74)wipe(t);else if(t<18.6){ims.A=ims.B;full(ims.A);finger(C.iB,t,13.7,18.4)}else if(t<22.95){if(t<19.5)ims.A=ims.B;const up=desk(t,{a:18.6,S:CROWD.e,k:'iD',ti:['room for','every visitor.'],ar:'بلاصة لكل زائر',ex:22.55});if(up>0)lanes(t,2050-up)}else if(t<26.6){const u=io(rg(t,26.2,26.6))*1200;if(u<1195)lanes(t,0,-u);if(u>0)square(t,1200-u)}else if(t<30)square(t,0);if(t>29.7)close(t,30,'comment AGENCY','اكتب AGENCY في التعليقات')}
'''
new=new.replace('/*TP*/[]',json.dumps(json.load(open('tp.json'))))
r("// continuous scroll blur",new+"// continuous scroll blur")
r("<script src=clips.js></script>","<script src=clips.js></script><script src=crowd_data.js></script>")
r("const HD={","const HD={hA:[[51,14,329,54]],hD:[[556,14,328,54]],iB:[[51,14,329,54]],iD:[[556,14,328,54]],")
r("if(FILM=='x'){if(t<13.7)","if(FILM=='h'){if(t>1.6&&t<10.75)ims.A=await clip('hA',Math.max(1.7,tt),k);if(t>9.85&&t<12.3)ims.D=await clip('hD',tt,k);film17(tt)}else if(FILM=='i'){if(t>3.8&&t<13.7)ims.A=await clip('hA',Math.max(1.7,tt-3.6),k);if(t>22&&t<26.7)ims.A=await clip('hA',2,0);if(t>12.7&&t<19.5)ims.B=await clip('iB',Math.max(12.7,tt),k);if(t>18.5&&t<23)ims.D=await clip('iD',Math.max(18.7,tt),k);film34(tt)}else if(FILM=='x'){if(t<13.7)")
i=s.index(" for(const k of[0,3,4,5,6,8])");e="SLOT.push(slotc(i))}";j=s.index(e,i)+len(e)
s=s[:i]+" for(let k=0;k<10;k++){PC.push([]);PK.push([]);for(let f=0;f<9;f++){const q='0'+f;PC[k].push(await im(`pq/c${k}_${q}.png`));PK[k].push(await im(`pq/k${k}_${q}.png`))}}for(let h=0;h<16;h++){PS_.push([]);for(let f=0;f<9;f++)PS_[h].push(cleanS(await im(`pq/s${String(h).padStart(2,'0')}_0${f}.png`)))}for(let i=0;i<7;i++)for(const q of'ab')FM.push(await im(`cap/fm/${i}${q}.jpg`));OJ=.68;"+s[j:]
r("||'w'","||'h'");open('film.html','w').write(s)
q=open('../v4/render.js').read()
q=q.replace("const FAST={","const FAST={h:[[0,15.3]],i:[[0,30.9]],").replace("const WH={","const WH={h:[[0,.01],[2,4.05],[9.9,10.75],[11.6,12.1],[13.9,15.2]],i:[[2,3.2],[3.8,4.5],[5,7.65],[12.8,13.7],[18.6,19.4],[22.5,23],[26.1,26.7],[29.3,30.7]],")
q=q.replace("spd(t)>6||","spd(t)>14&&((film=='h'&&t>4&&t<9.9)||(film=='i'&&(t>7.6&&t<12.8||t>13.7&&t<18.5)))?36:spd(t)>6||")
import re
q=re.sub(r"const spd=.*\n",lambda m:"const spd=T=>Math.max(...Object.keys(C).filter(k=>k[0]==film||(film=='i'&&k=='hA')).map(k=>{const c=C[k],t=film=='i'&&k=='hA'?T-3.6:T;return t<c.t0||t>c.t1?0:Math.abs(Y(c,t+1/60)-Y(c,t))*(c.desk?.5:1)}));\n",q)
open('render.js','w').write(q)
