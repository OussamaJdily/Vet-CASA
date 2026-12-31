s=open('../v4/film.html').read()
def r(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
new=r'''
// ======================================================================= TACOS: the cheese pull
const DI={};async function dishIm(k){const m=await im(`cu/${k}.png`),c=mk(m.width+160,m.height+160),g=c.getContext('2d');g.filter='brightness(0) blur(26px)';g.drawImage(m,80,80);m.sh=c;DI[k]=m}
function dish(k,X,Y,w,{rot=0,sx=1,sy=1,sh=1,a=1}={}){const m=DI[k],s=w/m.width,h=m.height*s;if(sh>0){x.save();for(let i=1;i<=5;i++){x.globalAlpha=.10*sh*a;x.save();x.translate(X+i*w*.028,Y+i*w*.036);x.rotate(rot);x.scale(s*sx,s*sy);x.drawImage(m.sh,-m.width/2-80,-m.height/2-80);x.restore()}x.restore()}x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate(rot);x.scale(sx,sy);x.drawImage(m,-w/2,-h/2,w,h);x.restore()}
// one strand: fat at both ends, thin in the middle
function strand(x1,y1,x2,y2,w,thin,sag){const N=26,P=[];const cx=(x1+x2)/2,cy=(y1+y2)/2+sag;for(let i=0;i<=N;i++){const u=i/N,v=1-u,X=v*v*x1+2*u*v*cx+u*u*x2,Y=v*v*y1+2*u*v*cy+u*u*y2,tx=2*v*(cx-x1)+2*u*(x2-cx),ty=2*v*(cy-y1)+2*u*(y2-cy),l=Math.hypot(tx,ty)||1,q=Math.abs(2*u-1),W1=w*(thin+(1-thin)*q**3.2)/2;P.push([X,Y,-ty/l*W1,tx/l*W1])}
 const poly=(k0,k1)=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0]+p[2]*k0,p[1]+p[3]*k0));for(let i=N;i>=0;i--)x.lineTo(P[i][0]+P[i][2]*k1,P[i][1]+P[i][3]*k1);x.closePath();x.fill()};const cap=(p,k)=>{x.beginPath();x.arc(p[0],p[1],Math.hypot(p[2],p[3])*k,0,7);x.fill()};x.fillStyle='#D98A1F';poly(-1,1);cap(P[0],1);cap(P[N],1);x.fillStyle='#F7B733';cap(P[0],.9);cap(P[N],.9);poly(-.94,.62);x.fillStyle='#FFD777';poly(-.7,-.05);x.fillStyle='rgba(255,250,225,.85)';poly(-.52,-.3)}
function steam(X,Y,w,t,a,n=9,col='255,255,255'){for(let i=0;i<n;i++){const u=((t*.62+rnd(i+X))%1),r=w*(.10+.24*u),px=X+(rnd(i+3)-.5)*w+Math.sin(t*2.4+i*2)*26*u,py=Y-u*w*.75;const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${col},${a*Math.sin(u*PI)})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}}
const LP=[[505,236],[492,262],[470,196],[430,176],[506,300],[448,214],[500,212],[480,330],[455,240]],RP=[[398,182],[452,232],[500,262],[560,340],[620,352],[372,140],[540,250],[660,392],[470,200]];
function pullT(t){const b=B17=>B17;let d=0;[[.5,34],[1,46],[1.5,64]].forEach(([q,v])=>d+=v*spr(t-q,16,9));d+=mix(0,560,io(rg(t,1.96,2.62)))+rg(t,3.45,4)*600;return d}
function pull(t){const K=1.10,d=pullT(t),big=rg(d,150,700),cy=1385+Math.sin(t*3)*5,ox=540-487*K,oy=cy-251*K;ground(GR,0,0);const fl=o3(rg(t,2.02,2.6));if(fl>0)flood(YE,540,1300,fl);
 title(t,0,1.8,['is your website','making people','hungry?'],'واش موقعك كيجوّع الناس؟',{y:262,size:138,as:72});title(t,2.42,3.5,['now it is.'],'دابا كيجوّع',{y:250,size:190,as:86});
 const la=-.02-big*.20,ra=.02+big*.18,lx=-d*.98,rx=d*.98,ly=big*70,ry=-big*40;const Lc=[ox+513*K/2+lx,oy+(82+210)*K+ly],Rc=[ox+(335+319)*K+rx,oy+236*K+ry];
 const pt=(p,c,sx,sy,a)=>{const X=(p[0]-sx)*K,Y=(p[1]-sy)*K;return[c[0]+X*Math.cos(a)-Y*Math.sin(a),c[1]+X*Math.sin(a)+Y*Math.cos(a)]};
 steam(540,cy-190,560,t,.5*(1-big),10,'255,255,255');dish('L',Lc[0],Lc[1],513*K,{rot:la});
 if(d>4){const wob=[.5,1,1.5,2.5].reduce((a,q)=>a+shake(t,q,16),0);LP.forEach((p,i)=>{const life=2.75+rnd(i)*.62;if(t>life+.25)return;const A=pt([p[0],p[1]+82-82],Lc,256,292,la),Z=pt(RP[i],Rc,654,236,ra),L=Math.hypot(A[0]-Z[0],A[1]-Z[1]),w=([112,54,88,40,120,50,70,96,44][i])*K/(1+d/900),th=cl(.62-d/900,.13,.62),sag=14+rnd(i+9)*60*(1+d/500)+wob*(i%2?1:-1);
  if(t<life)strand(A[0],A[1],Z[0],Z[1],w,th,sag);else{const u=o3(rg(t,life,life+.25));strand(A[0],A[1],mix((A[0]+Z[0])/2,A[0],u),mix((A[1]+Z[1])/2+sag,A[1]+60,u),w*.8,.4,20);strand(Z[0],Z[1],mix((A[0]+Z[0])/2,Z[0],u),mix((A[1]+Z[1])/2+sag,Z[1]+60,u),w*.8,.4,20)}})}
 const ph=t<2.04?0:spr(t-2.04,8.5,6.5);if(ph>0&&t<3.55){const s=mix(.18,1,Math.min(1.06,ph)),Y=mix(1385,PHC,ph);phone(540,Y,s,ims.A,{rot:(1-ph)*.2+shake(t,2.3,.02)});
  // cheese still running off the top edge
  const m=1-rg(t,3.1,3.5);if(m>0){const top=Y-620*s;x.save();x.beginPath();x.moveTo(540-262*s,top+6);const C2=8;for(let i=0;i<C2;i++){const X=540+(-262+524*i/C2)*s,w=524*s/C2,l=(50+rnd(i+2)*210*rg(t,2.1,3))*s*m;const y0=top+16*s;x.bezierCurveTo(X+w*.16,y0,X+w*.14,y0+l*.75,X+w*.2,y0+l);x.bezierCurveTo(X+w*.24,y0+l+w*.42,X+w*.66,y0+l+w*.42,X+w*.7,y0+l);x.bezierCurveTo(X+w*.76,y0+l*.7,X+w*.74,y0,X+w,y0)}x.quadraticCurveTo(540,top-34*s*m,540-262*s,top+6);x.closePath();x.shadowColor='rgba(80,40,0,.35)';x.shadowBlur=18;x.shadowOffsetY=10;x.fillStyle='#F6B22E';x.fill();x.shadowColor='transparent';x.clip();const g=x.createLinearGradient(0,top-20,0,top+190*s);g.addColorStop(0,'#FFE08A');g.addColorStop(.3,'rgba(255,205,90,.5)');g.addColorStop(1,'rgba(214,132,20,.55)');x.fillStyle=g;x.fillRect(0,top-60,W,420);x.restore()}}
 dish('R',Rc[0],Rc[1],638*K,{rot:ra});
 if(t<.1){}if(t>2.1&&t<2.9)for(let i=0;i<22;i++){const u=rg(t,2.08+rnd(i)*.1,2.75+rnd(i)*.15);if(u<=0||u>=1)continue;const a=rnd(i+5)*6.28,X=540+Math.cos(a)*u*720,Y=1300+Math.sin(a)*u*700+u*u*500;x.fillStyle=i%3?'#F7B733':'#8a4a1c';x.beginPath();x.ellipse(X,Y,(8+rnd(i)*16)*(1-u*.5),(6+rnd(i+1)*12)*(1-u*.5),a,0,7);x.fill()}
 if(t>=3.55)dive(540,PHC,1,io(rg(t,3.55,4.0)),ims.A,{})}
function press(t){const k=io(rg(t,9.98,10.3)),wx=io(rg(t,10.12,10.62))*1300,up=io(rg(t,11.72,12.05))*2050;ground(GR,-wx,-up);x.save();x.translate(-wx,-up);if(wx<1290)dive(540,PHC,1,1-k,ims.A,{});x.translate(1300,0);
 title(t,10.42,99,['hot on every','screen.'],'سخون فكل شاشة',{y:240,size:150,as:72});
 const op=t<10.9?0:Math.min(1.012,spr(t-10.9,10,8)),sq=shake(t,10.6,.05)+shake(t,10.78,.03),f=Math.max(.05,op),S=1.06,CY=915,hy=CY+300*S+shake(t,10.62,14);
 // the lid is the grill
 x.save();x.translate(540,hy);x.scale(S,S);if(f>.08){x.save();x.globalAlpha=.42*Math.min(1,f);x.drawImage(lapSh,-640,-630);x.restore()}x.scale(1,f);x.fillStyle='#0c0b0b';x.beginPath();x.roundRect(-480,-610,960,622,30);x.fill();x.save();x.beginPath();x.roundRect(-464,-594,928,580,16);x.clip();x.drawImage(ims.D,-464,-594,928,580);const gl=1-rg(t,11,11.5);if(gl>0){x.fillStyle=`rgba(255,110,20,${.55*gl})`;x.fillRect(-464,-594,928,580);x.strokeStyle=`rgba(60,20,4,${.85*gl})`;x.lineWidth=26;for(let i=-3;i<9;i++){x.beginPath();x.moveTo(-464+i*130,14);x.lineTo(-464+i*130+330,-610);x.stroke()}}x.restore();x.restore();
 const out=t<10.9?0:spr(t-10.92,9,8),ty=mix(hy+4,1575,out),bob=t>11?Math.abs(Math.sin((t-11)*2*PI))*10:0;
 const tac=()=>dish('g2',540,ty-bob,mix(1000,950,out),{sy:mix(.36+sq*3,1,out),sh:out});if(out<.4)tac();
 x.save();x.translate(540,hy);x.scale(S,S);const g=x.createLinearGradient(0,0,0,38);g.addColorStop(0,'#f4f5f7');g.addColorStop(.35,'#c3c6cb');g.addColorStop(1,'#83878e');x.fillStyle=g;x.beginPath();x.roundRect(-530,0,1060,36,[4,4,22,22]);x.fill();x.fillStyle='#9b9fa6';x.beginPath();x.roundRect(-80,0,160,12,[0,0,12,12]);x.fill();x.restore();if(out>=.4)tac();
 if(t>10.5&&t<11.6){const a=rg(t,10.5,10.65)*(1-rg(t,11.2,11.6));for(let i=0;i<36;i++){const u=((t*2.3+rnd(i))%1),sd=i%2?1:-1,X=540+sd*(520+u*340*(.4+rnd(i+2))),Y=hy-u*u*420*rnd(i+4)-20,R1=30+u*120;const q=x.createRadialGradient(X,Y,0,X,Y,R1);q.addColorStop(0,`rgba(150,146,140,${.34*a*(1-u)})`);q.addColorStop(1,'rgba(150,146,140,0)');x.fillStyle=q;x.fillRect(X-R1,Y-R1,2*R1,2*R1)}}
 if(out>.5)steam(540,1430,620,t,.75,9);
 C.fD.k.forEach(q=>{const a=Math.min(rg(t,q[0]-.16,q[0]-.05),1-rg(t,q[0]+.25,q[0]+.45));if(a>0)dot(800,mix(1070,800,o3(rg(t,q[0],q[0]+.22))),.8,a)});x.restore();if(up>0)table(t,2050-up)}
const TF=[12.42,12.72,13.0,13.27,13.54,13.86],TP=[[316,518],[316,558],[215,674],[338,794],[338,794],[258,845]];
const DS=[['b2',150,770,500,0,-.06],['w2',958,800,470,1,.05],['s2',120,1230,480,2,.05],['n2',985,1255,500,3,-.05],['c2',985,1610,300,4,.06],['L',140,1625,440,4.3,-.08],['g2',500,1800,860,5,-.03]];
function table(t,oy){x.save();x.translate(0,oy);ground(YE,0,-oy);title(t,12.0,99,['one tap.','full table.'],'ضغطة وحدة، طبلة عامرة',{y:215,size:138,as:66});
 const n=Math.min(5,TF.filter(q=>t>=q).length),j=Math.min(5,TF.filter(q=>t>=q).length),s=.90*572/430,PS=.90,PY=1165;const jl=TF.reduce((a,q)=>a+shake(t,q+.1,10),0);
 const D=(d,i)=>{const q=TF[Math.floor(d[4])]+(d[4]%1?.12:0),u=rg(t,q+.02,q+.2);if(u<=0)return;const e=i3(u),X=mix(540,d[1],o3(u)),Y=mix(PY,d[2],o3(u))-Math.sin(u*PI)*160,z=mix(.35,1,o3(u))*(1+Math.sin(u*PI)*.35),sq=t>q+.2?Math.exp(-(t-q-.2)*12)*Math.cos((t-q-.2)*40)*.12:0;
  const br=rg(t,q+.34,q+.44);if(t<q+.44&&i<6){const ex=540+(d[1]<540?-1:1)*(Math.abs(d[1]-540)<120?0:262)*PS;for(let k=0;k<3;k++)strand(ex,PY+(d[2]-PY)*.45+k*44-40,X,Y+(k-1)*50,(84-k*18)*(1-br),.26,60+k*40)}
  dish(d[0],X,Y,d[3]*z,{rot:d[5]+(1-u)*(d[1]<540?-1:1)*.8,sx:1+sq,sy:1-sq});if(u>=1)steam(X,Y-d[3]*.2,d[3]*.6,t,.45,5)};
 DS.slice(0,4).forEach(D);phone(540,PY+jl,PS,()=>{x.fillStyle='#050505';x.fillRect(-286,-620,572,1240);x.drawImage(FM[n],-286,-548,572,1168)},{ink:'#fff',rot:jl*.0016});
 const k=io(rg(t,j?TF[j-1]+.04:12.1,TF[j]-.02)),A=j?TP[j-1]:[215,300],Z=TP[j],px=p=>[540+(p[0]-215)*s,PY+(p[1]*572/430-548)*PS],a=px(A),z=px(Z);TF.forEach((q,i)=>{const p=px(TP[i]);ring(p[0],p[1],(t-q)/.4)});dot(mix(a[0],z[0],k),mix(a[1],z[1],k),.85*(1-.25*Math.exp(-Math.abs(t-TF[j])*30)),1-rg(t,14,14.1));
 DS.slice(4).forEach((d,i)=>D(d,i+4));x.restore()}
function edge(Y,dir,am,sd){const n=9,w=W/n;const P=[];for(let i=0;i<n;i++)P.push(am*(.18+rnd(i+sd)*.82));x.lineTo(-20,Y);for(let i=0;i<n;i++){const X=i*w,l=P[i]*dir;x.bezierCurveTo(X+w*.12,Y,X+w*.10,Y+l*.8,X+w*.2,Y+l);x.bezierCurveTo(X+w*.3,Y+l+dir*w*.32,X+w*.6,Y+l+dir*w*.32,X+w*.68,Y+l*.94);x.bezierCurveTo(X+w*.76,Y+l*.6,X+w*.78,Y+dir*4,X+w,Y)}x.lineTo(W+20,Y)}
function melt(t){const lo=mix(-420,2150,i3(rg(t,14.02,14.42)*.25+.75*rg(t,14.02,14.42))),hi=mix(-500,2500,sm(rg(t,14.36,14.92)));if(lo<-400||hi>2300)return;x.save();
 // body between a dripping front and strands left behind
 x.beginPath();const n=9,w=W/n;x.moveTo(-20,Math.max(-60,hi));for(let i=0;i<n;i++){const X=i*w,l=-(60+rnd(i+31)*300)*rg(t,14.36,14.5);if(hi<-60){x.lineTo(X+w,-60);continue}x.bezierCurveTo(X+w*.3,hi,X+w*.38,hi+l*.7,X+w*.44,hi+l);x.lineTo(X+w*.5,hi+l);x.bezierCurveTo(X+w*.56,hi+l*.7,X+w*.66,hi,X+w,hi)}x.lineTo(W+20,lo);for(let i=n-1;i>=0;i--){const X=i*w,l=80+rnd(i)*330;x.bezierCurveTo(X+w*.88,lo,X+w*.9,lo+l*.8,X+w*.8,lo+l);x.bezierCurveTo(X+w*.7,lo+l+w*.34,X+w*.4,lo+l+w*.34,X+w*.32,lo+l*.94);x.bezierCurveTo(X+w*.24,lo+l*.6,X+w*.2,lo,X,lo)}x.lineTo(-20,lo);x.closePath();
 x.shadowColor='rgba(90,40,0,.45)';x.shadowBlur=50;x.shadowOffsetY=24;x.fillStyle='#F8B531';x.fill();x.shadowColor='transparent';x.clip();const g=x.createLinearGradient(0,lo-500,0,lo+420);g.addColorStop(0,'rgba(255,214,110,.55)');g.addColorStop(.6,'rgba(255,190,60,.1)');g.addColorStop(1,'rgba(205,115,12,.75)');x.fillStyle=g;x.fillRect(0,-60,W,2400);
 for(let i=0;i<n;i++){const X=i*w,l=80+rnd(i)*330;x.lineCap='round';x.strokeStyle='rgba(255,246,214,.8)';x.lineWidth=13;x.beginPath();x.moveTo(X+w*.42,lo-60-rnd(i)*160);x.lineTo(X+w*.40,lo+l-6);x.stroke();x.lineWidth=5;x.strokeStyle='rgba(255,246,214,.55)';x.beginPath();x.moveTo(X+w*.54,lo+20);x.lineTo(X+w*.52,lo+l-30);x.stroke()}
 for(let i=0;i<34;i++){const X=rnd(i+3)*W,Y=rnd(i+8)*2500-300+lo*.12,h=260+rnd(i)*620,ww=26+rnd(i+6)*90;const q=x.createLinearGradient(X-ww,0,X+ww,0),c=i%2?'255,232,160':'205,112,16',al=i%2?.42:.26;q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(.5,`rgba(${c},${al})`);q.addColorStop(1,`rgba(${c},0)`);x.fillStyle=q;x.beginPath();x.ellipse(X,Y,ww,h,0,0,7);x.fill()}
 for(let i=0;i<7;i++){const X=(i*173+90)%W,Y=((i*631)%2100)+lo*.06,R1=26+rnd(i+2)*44;x.fillStyle='rgba(190,98,10,.34)';x.beginPath();x.ellipse(X,Y,R1,R1*1.25,0,0,7);x.fill();x.fillStyle='#F8B531';x.beginPath();x.ellipse(X+3,Y+9,R1*.93,R1*1.14,0,0,7);x.fill();x.strokeStyle='rgba(255,248,220,.75)';x.lineWidth=5;x.beginPath();x.ellipse(X,Y+4,R1*.98,R1*1.2,0,.4,2.4);x.stroke()}x.restore();return hi}
function tacos(t){
 if(t<4.02)pull(t);
 else if(t<9.98){full(ims.A);finger(C.fA,t,4,9.6)}
 else if(t<12.02)press(t);
 else if(t<14.5)table(t,0);
 if(t>14.36){const hi=mix(-500,2500,sm(rg(t,14.36,14.92)));x.save();if(t<14.92){x.beginPath();x.rect(0,0,W,Math.max(0,hi+2));x.clip()}outro(t,14.5,'websites people crave.','مواقع كتجوّع الزبائن','comment TACOS','اكتب TACOS في التعليقات');x.restore()}
 if(t>14&&t<14.95)melt(t)}
'''
r("// continuous scroll blur",new+"// continuous scroll blur")
r("const HD={","const HD={fA:[[0,0,430,66],[0,806,430,72]],fD:[[0,0,1440,64]],")
r("if(FILM=='x'){if(t<13.7)","if(FILM=='f'){if(t>1.6&&t<10.75)ims.A=await clip('fA',Math.max(1.7,tt),k);if(t>9.85&&t<12.3)ims.D=await clip('fD',tt,k);tacos(tt)}else if(FILM=='x'){if(t<13.7)")
i=s.index(" for(const k of[0,3,4,5,6,8])");e="SLOT.push(slotc(i))}";j=s.index(e,i)+len(e)
s=s[:i]+" for(const k of['L','R','g2','b2','s2','n2','c2','w2'])await dishIm(k);for(let i=0;i<6;i++)FM.push(await im(`cap/fm/${i}.jpg`));OJ=.68;"+s[j:]
r("||'w'","||'f'");open('film.html','w').write(s)
q=open('../v4/render.js').read()
q=q.replace("const FAST={","const FAST={f:[[.4,2.9],[2.9,9.9],[9.9,15.3]],").replace("const WH={","const WH={f:[[1.95,2.8],[3.4,4.05],[9.9,10.75],[10.88,11.1],[11.7,12.1],[12.4,14.95]],")
open('render.js','w').write(q)
