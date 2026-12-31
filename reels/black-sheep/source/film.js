// THE BLACK SHEEP. drawn like an old engraving, on twelves; the brand arrives as the clean line.
const SL=.33,TH=Math.atan(SL),gy=X=>1480-SL*X,WL='#1a1512';
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let q=Math.imul(s^s>>>15,1|s);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296};
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const curl=(c,X,Y,r,a,w,d=1)=>{c.lineWidth=w;c.beginPath();for(let i=0;i<=14;i++){const u=i/14,q=a+d*u*5.6,R=r*(1-u*.72);i?c.lineTo(X+Math.cos(q)*R,Y+Math.sin(q)*R):c.moveTo(X+Math.cos(q)*R,Y+Math.sin(q)*R)}c.stroke()};
// ---- plates
const SKY=[0,1,2].map(b=>{const[c,q]=cnv(1160,2000),r=rnd(11+b);q.fillStyle='#FF4A1C';q.fillRect(0,0,1160,2000);q.lineCap='round';
 for(let i=0;i<1500;i++){const y=r()*2000,X=r()*1300-100,l=60+r()*260,dk=Math.pow(Math.abs(y/2000-.42)*1.5,1.3);q.strokeStyle=r()<.8?`rgba(150,26,0,${.10+dk*.42})`:'rgba(255,150,96,.30)';q.lineWidth=1+r()*2.1;q.beginPath();q.moveTo(X,y);q.quadraticCurveTo(X+l/2,y-7+r()*9,X+l,y+r()*5);q.stroke()}
 for(let i=0;i<5200;i++){q.fillStyle=r()<.6?'rgba(110,18,0,.22)':'rgba(255,190,150,.2)';q.fillRect(r()*1160,r()*2000,1+r()*2,1+r()*2)}return c});
const HT=[0,1,2].map(b=>{const[c,q]=cnv(3000,1000),r=rnd(31+b);q.fillStyle=K;q.fillRect(0,0,3000,1000);q.lineCap='round';
 for(let i=0;i<5200;i++){const v=Math.pow(r(),1.7)*1000,X=r()*3000,l=14+r()*66,a=-.5+r()*.45;q.strokeStyle=`rgba(236,233,226,${(.62-v/1500)*(.35+r()*.65)})`;q.lineWidth=.8+r()*1.9;q.beginPath();q.moveTo(X,v);q.lineTo(X+Math.cos(a)*l,v+Math.sin(a)*l);q.stroke()}return c});
// grass that breaks the edge of the hill
const GR=[0,1,2].map(b=>{const r=rnd(77+b);return Array.from({length:520},()=>[r()*3000-700,8+r()*20,r()*.9-.2,1.5+r()*2])});
// ---- the sheep
const bod=(blk,b)=>{const k=2,[c,q]=cnv(460*k,330*k),r=rnd(5+b*9+(blk?100:0));q.scale(k,k);q.translate(230,165);const F=blk?K:B,Ln=blk?'rgba(236,233,226,.78)':WL;q.lineCap=q.lineJoin='round';
 const N=21,bp=new Path2D();for(let i=0;i<=N;i++){const a=i/N*6.2832,jx=(r()-.5)*5,X=Math.cos(a)*166+jx,Y=Math.sin(a)*108+(r()-.5)*5;if(!i)bp.moveTo(166,0);else{const m=(i-.5)/N*6.2832;bp.quadraticCurveTo(Math.cos(m)*200,Math.sin(m)*140,i==N?166:X,i==N?0:Y)}}bp.closePath();q.fillStyle=F;q.fill(bp);q.save();q.clip(bp);q.strokeStyle=Ln;
 for(let y=-120;y<135;y+=19)for(let X=-185;X<190;X+=21){const px=X+(r()-.5)*13,py=y+(r()-.5)*11,sh=cl((py+60)/170);if(!blk&&r()>.34+sh*.62)continue;curl(q,px,py,8+r()*5.5,r()*6.3,blk?1.1+r()*.9:1.1+sh*1.3+r()*.4,r()<.5?1:-1)}
 if(!blk)for(let i=0;i<240;i++){const a=.25+r()*2.6,R=.72+r()*.3,X=Math.cos(a)*168*R,Y=Math.sin(a)*112*R;q.lineWidth=1.1;q.beginPath();q.moveTo(X,Y);q.lineTo(X-13,Y+9);q.stroke()}
 q.restore();q.strokeStyle=blk?'rgba(236,233,226,.9)':WL;q.lineWidth=blk?2.2:6;q.stroke(bp);return c};
const BOD=[0,1].map(k=>[0,1,2].map(b=>bod(k,b)));
function head(c,blk,o,b){const F=blk?K:B,Ln=blk?'rgba(236,233,226,.85)':WL,r=rnd(3+b*7),e=o.eye??.5;c.lineCap=c.lineJoin='round';
 const ear=(X,Y,a)=>{c.save();c.translate(X,Y);c.rotate(a+(o.ear||0));c.beginPath();c.moveTo(0,-9);c.quadraticCurveTo(-34,-24,-62,2);c.quadraticCurveTo(-32,18,0,11);c.closePath();c.fillStyle=F;c.fill();c.strokeStyle=Ln;c.lineWidth=blk?2.2:3.6;c.stroke();c.lineWidth=1.3;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-10-i*6,2+i*.4);c.lineTo(-20-i*6,-6+i);c.stroke()}c.restore()};
 ear(6,-26,.25);
 const hp=new Path2D('M-24-34Q14-60 44-32Q72-4 101 24Q114 42 99 56Q78 68 58 55Q26 46 2 48Q-30 30-24-34Z');c.fillStyle=F;c.fill(hp);c.save();c.clip(hp);c.strokeStyle=Ln;
 for(let i=0;i<46;i++){const X=-20+r()*110,Y=22+r()*42+(X>50?6:0);c.lineWidth=1+r()*.8;c.beginPath();c.moveTo(X,Y);c.lineTo(X+12,Y+8);c.stroke()}c.restore();c.strokeStyle=Ln;c.lineWidth=blk?2.4:5;c.stroke(hp);
 c.lineWidth=blk?2:2.6;c.beginPath();c.moveTo(101,34);c.quadraticCurveTo(92,37,90,30);c.moveTo(98,50);c.quadraticCurveTo(84,48,72,o.sad?56:47);c.stroke();
 // tuft
 for(let i=0;i<9;i++){const X=-20+i*7+(r()-.5)*4,Y=-46-Math.sin(i/8*3.14)*13;c.fillStyle=F;c.beginPath();c.arc(X,Y,11,0,7);c.fill();c.strokeStyle=Ln;curl(c,X,Y,10,r()*6,blk?1.6:2.4)}
 const ex=36,ey=-6;c.save();c.translate(ex,ey);c.beginPath();c.ellipse(0,0,13,12*Math.max(.08,e),.25,0,7);c.fillStyle=o.ec||(blk?B:'#fff');c.fill();c.strokeStyle=blk?K:WL;c.lineWidth=2.2;c.stroke();if(e>.2){c.clip();c.fillStyle=K;c.beginPath();c.arc((o.lx??4),(o.ly??1),6.4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc((o.lx??4)+2,-1.5,1.9,0,7);c.fill()}c.restore();
 c.strokeStyle=Ln;c.lineWidth=blk?2:3;c.beginPath();c.moveTo(ex-15,ey-9+(1-e)*7);c.quadraticCurveTo(ex,ey-19+(1-e)*12,ex+15,ey-5+(1-e)*6);c.stroke()}
// X,Y is the ground under the sheep
function sheep(c,X,Y,k,blk,o={}){const b=o.b||0,f=o.f||1,ph=o.ph||0,w=o.walk||0,bob=-Math.abs(Math.sin(ph))*7*w;c.save();c.translate(X,Y);c.rotate(o.rot||0);c.scale(k*f,k);
 const Ln=blk?'rgba(236,233,226,.5)':null;[[-96,1,.6],[82,0,.6],[-68,0,1],[108,1,1]].forEach(([lx,s,d])=>{const a=Math.sin(ph+(s?3.14:0))*.42*w,lift=Math.max(0,Math.cos(ph+(s?3.14:0)))*14*w;c.save();c.translate(lx,-98+bob);c.rotate(a);c.fillStyle=blk?K:(d<1?'#3a332d':WL);c.beginPath();c.moveTo(-11,-10);c.lineTo(11,-10);c.lineTo(6,58-lift*.4);c.lineTo(9,98-lift);c.lineTo(-9,98-lift);c.lineTo(-6,58-lift*.4);c.closePath();c.fill();if(Ln){c.strokeStyle=Ln;c.lineWidth=1.6;c.stroke()}c.restore()});
 c.drawImage(BOD[blk?1:0][b],-230,-190-165+bob,460,330);
 c.save();c.translate(o.back?118:142,-248+bob+(o.dy||0));c.rotate(o.hr||0);if(o.back)c.scale(-1,1);const hs=blk?1.12:1.32;c.scale(hs,hs);head(c,blk,o,b);c.restore();c.restore()}
// ---- one camera for the whole first act
const FX=235,FY=gy(FX);let CAM={};
const cam=u=>({Z:mix(1,1.72,u),th:TH*u,sx:mix(FX,500,u),sy:mix(FY,1500,u)});
const useCam=(C,c=x)=>{c.translate(C.sx,C.sy);c.rotate(C.th);c.scale(C.Z,C.Z);c.translate(-FX,-FY)};
function hill(b){x.save();x.translate(0,gy(0));x.rotate(-TH);x.fillStyle=K;x.fillRect(-1600,0,5200,3400);x.drawImage(HT[b],-900,0,3000,1000);x.strokeStyle=K;x.lineCap='round';for(const[X,h,a,w]of GR[b]){x.lineWidth=w;x.beginPath();x.moveTo(X,3);x.quadraticCurveTo(X+a*4,-h*.6,X+a*h,-h);x.stroke()}x.restore()}
function sun(X,Y,r,b,flat=0){x.save();x.fillStyle=B;x.beginPath();x.arc(X,Y,r,0,7);x.fill();if(flat<1){const q=rnd(9+b);x.clip();x.strokeStyle=`rgba(26,21,18,${.30*(1-flat)})`;x.lineCap='round';for(let i=0;i<260;i++){const a=q()*6.2832,R=r*(1-Math.pow(q(),2.2)*.42),l=.05+q()*.13;x.lineWidth=1+q()*1.6;x.beginPath();x.arc(X,Y,R,a,a+l);x.stroke()}}x.restore()}
// flock: rows from the back to the front
const FL=[];for(const[r,n,x0]of[[0,3,650],[1,3,500]])for(let i=n-1;i>=0;i--)FL.push({x:x0+i*318,d:r?0:-215,k:r?.94:.84,n:(1-r)*3+i});
const SUNP={x:540,y:1130,r:455};
const T1=1.55,GO=2.95,BURST=8.85,GROW=11.88,LOGO=12.6,PAN=15.0;
const cap=(s,Y,mx,col,t,a,b,z=250)=>arise(s,540,Y,af(s,mx,z),col,t,a,b,'center');
function act1(t){const te=Math.floor(t*12)/12,b=Math.floor(t*7)%3,u=io(g(t,4.9,6.5)),C=cam(u);x.drawImage(SKY[b],-40-t*2,-40,1160,2000);
 const gr=io(g(t,GROW,GROW+.62)),sr=io(g(t,3.7,6.4));if(sr>0)sun(SUNP.x,mix(2300,SUNP.y,sr),SUNP.r+gr*1500,b,gr);
 if(gr<1){x.save();x.translate(0,gr*gr*700);x.save();useCam(C);hill(b);
 const wk=te*7.2;
 if(t<6.6)for(const s of FL){const go=Math.max(0,te-GO-s.n*.025),X=s.x-34+te*13+go*go*92+go*60,look=te>T1+s.n*.05&&te<GO+.1+s.n*.02;sheep(x,X,gy(X)+s.d+30,s.k,0,{b,rot:-TH*.8,walk:te>T1&&te<GO?0:1,ph:te<GO?wk:wk*1.7,back:look,eye:look?(te<T1+.75?1:.42):.34,lx:4,hr:look?.12:0})}
 if(t<BURST-.16){const ar_=te<1.25,X=mix(FX-110,FX,oC(g(te,0,1.25))),st=te>3.5&&te<4.1,q=g(te,3.5,4.1),X2=X+Math.sin(q*3.14)*26,dn=g(te,4.1,4.7),lw=g(te,6.4,7.0)*(1-g(te,7.6,7.8));
  const op=te>7.72;sheep(x,X2,gy(X2)+22,1,1,{b,rot:-TH*(.85+.15*u),walk:ar_||st?1:0,ph:wk*1.3,eye:op?1.15:te>7?.06:te>4.4?.55:1,ec:op?O:B,dy:dn*16+lw*20-(op?26:0),hr:dn*.14+lw*.16-(op?.24:0),ear:dn*-.35+(op?.5:0),sad:te>4.2&&!op,lx:te<4.2?5:3,ly:te<4.2?-1:2})}
 x.restore();
 // wool comes off
 const wt=Math.floor(t*24)/24,gw=g(wt,7.75,BURST-.12),ex=wt-BURST+.12;
 const sc={x:292,y:1506,k:1.55};
 if(t>=BURST-.14){x.save();x.translate(0,-gr*gr*700);rig(wolfO(t));x.restore()}
 if(gw>0&&ex<1.5){const r=rnd(4);x.lineCap='round';for(let i=0;i<230;i++){const a=r()*6.2832,R=Math.sqrt(r()),s0=r(),sz=22+r()*34,sp0=500+r()*1500,w=7+r()*8,ro=r()*6;if(ex<0&&s0>gw*1.25)continue;const px=500+Math.cos(a+wt*2.4*(1-R))*R*330,py=1210+Math.sin(a+wt*2.4*(1-R))*R*300,e=Math.max(0,ex),X=px+Math.cos(a)*sp0*e,Y=py+Math.sin(a)*sp0*e*.9+900*e*e-160*e;if(Y>2050||X<-90||X>1170)continue;x.strokeStyle=K;x.fillStyle=K;const big=ex<0?1+gw*.35:1-cl(e/1.5)*.4;if(ex<.05){x.beginPath();x.arc(X,Y,sz*.92*big,0,7);x.fill()}curl(x,X,Y,sz*big,ro+wt*7,w);if(i%3==0){x.strokeStyle='rgba(236,233,226,.75)';curl(x,X,Y,sz*.8*big,ro+wt*7,1.8)}}}
 // the question
 if(t>10.55&&t<12.4){const q=sp(te-10.6,9,7)*(1-io(g(t,11.85,12.2)));sheep(x,mix(-560,-22,q),1560,1.22,0,{b,ph:te*9,walk:te<11?1:0,eye:te>10.95?1:.4,hr:te>10.95&&te<11.9?-.12:0,lx:7,ly:-3})}
 x.restore()}else R(B);
 cap('كلشي كيتشابه.',400,930,K,t,-1,GO-.32,260);
 cap('وملي كتكون مختلف',330,900,K,t,GO+.05,5.85,180);cap('كيبعدو عليك.',540,900,B,t,GO+1.3,5.85,230);
 cap('يا إما ترجع بحالهم',320,860,K,t,6.2,8.62,170);cap('يا إما تبان.',560,900,B,t,7.62,8.62,270);
 cap('شكون نتوما؟',440,900,K,t,10.9,11.8,260)}
const LK=.83*W/A.WW,LX=540-A.WW/2*LK+A.HX*LK,LY=1080;
const wolfO=t=>{const s={x:318,y:1506,k:1.5},u=g(t,LOGO-.42,LOGO),e=io(u);return{x:mix(s.x,LX,e),y:mix(s.y,LY,u*u)-Math.sin(u*Math.PI)*170,k:mix(s.k,LK,u),rot:.07*Math.sin(u*Math.PI),wolf:1,land:t<LOGO?t-BURST:t-LOGO,hit:t<LOGO?.9:1,lap:t-9.75,cut:9,eyes:t<9.05?.06:cl(sp(t-9.05,17,11),.05,1.1)*(1-Math.sin(Math.PI*g(t,10.35,10.5)))*(1-Math.sin(Math.PI*g(t,14,14.16))),smile:io(g(t,9.3,9.7)),under:t<LOGO?B:null,look:[A.cx-900,-60,g(t,10.95,11.1)*(1-g(t,11.85,12.05))]}};
// ---- the flock of websites
const V=[{f:'slice_d',l:'مطعم',a:10,z:43},{f:'barbor_h',l:'حلاق',a:23,z:40},{f:'scoop_d',l:'متجر حوايج',a:0,z:27},{f:'navarro_h',l:'مصور',a:0,z:15},{f:'kringle_h',l:'ستوديو',a:2,z:40},{f:'sarsif_h',l:'سناك',a:4,z:43}];
const ST7=i=>PAN+i*1.2,PX=1380,CY0=430,CW=840,CH=1120;const SV0=ST7(6);
const pan=t=>{let p=0;for(let i=0;i<7;i++){const q=t-ST7(i)+.12;if(q<=0)break;p+=PX*(q<.5?i4(q/.5)*1.0:1)}return p};
function tmpl(X,t,n){const ph=t*13+n*2,y=CY0+120-Math.abs(Math.sin(ph))*9,w=520,h=800;x.save();x.translate(X,y);x.lineCap='round';for(const[lx,s]of[[-170,0],[-110,1],[110,0],[170,1]]){const a=Math.sin(ph+(s?3.14:0))*.4;x.save();x.translate(lx,h-6);x.rotate(a);x.fillStyle=WL;x.beginPath();x.moveTo(-13,-8);x.lineTo(13,-8);x.lineTo(8,118);x.lineTo(-8,118);x.closePath();x.fill();x.restore()}
 x.fillStyle='#D6D2C8';x.strokeStyle=WL;x.lineWidth=6;x.beginPath();x.roundRect(-w/2,0,w,h,26);x.fill();x.stroke();x.fillStyle='#BDB8AD';x.fillRect(-220,44,130,26);x.fillRect(110,44,110,26);x.fillRect(-220,110,440,270);x.fillStyle='#A8A398';x.fillRect(-220,420,340,34);x.fillRect(-220,474,250,34);x.fillStyle='#BDB8AD';for(let i=0;i<3;i++)x.fillRect(-220+i*152,550,136,190);x.restore()}
function sites(t){R(B);const p=pan(t);if(p<900){x.save();x.translate(-p,0);logo(540,LY,LK,t-LOGO,K);rig({...wolfO(t),x:LX-p});x.restore()}
 for(let i=0;i<7;i++){const X=540+PX*(i+1)-p-PX/2-(t-ST7(i))*42;if(i<6&&X>-420&&X<1500)tmpl(X,t,i)}
 for(let i=0;i<6;i++){const X=540+PX*(i+1)-p;if(X<-560||X>1640)continue;const v=V[i],q=t-ST7(i),s=CW/W;x.save();x.translate(X-CW/2,CY0+(1-sp(q-.3,14,9))*-0);x.beginPath();x.roundRect(0,0,CW,CH,30);x.fillStyle=K;x.fill();x.save();x.clip();x.scale(s,s);foot(v.f,mix(v.a,v.z,io(g(q,.05,1.18))),.5,CH/s);x.restore();x.strokeStyle=K;x.lineWidth=7;x.stroke();
  const z=92,w=aw(v.l,z)+76;x.fillStyle=O;x.beginPath();x.roundRect(CW/2-w/2,CH-66,w,132,20);x.fill();ar(v.l,CW/2,CH+30,z,K,'center');x.restore()}
 if(p>200&&t<SV0+.4){x.save();const o=p>PX*6?-(p-PX*6):0;x.translate(o,0);cap('ما كيشبه لحتى واحد.',330,900,K,t,PAN+.95,99,150);cap('موقع',190,300,O,t,PAN+.6,99,110);x.restore()}
 const ox=PX*7-p;if(ox<W){x.save();x.translate(ox,0);x.beginPath();x.rect(0,0,W,H);x.clip();climb(t);x.restore()}}
// ---- up the hill, past everybody
const S2=.2,WV=[['مواقع',K],['متاجر أونلاين',K],['SEO',B],['لوغو',K]];let VT=[22.45,23.4,24.6,25.5];const TOPT=26.6,IR=28.55;
const climbP=t=>{let p=0;for(let i=1;i<5;i++){const q=t-(i<4?VT[i]:TOPT)+.2;if(q>0)p+=q<.42?i4(q/.42):1}return p};
function climb(t){const b=Math.floor(t*7)%3,te=Math.floor(t*12)/12,p=climbP(t),vel=(climbP(t+.02)-climbP(t-.02))/.04;x.drawImage(SKY[b],-40,-40,1160,2000);
 const y0=1500;const top=io(g(t,TOPT-.2,TOPT+.5));if(top>0)sun(700,mix(2100,1050,top),400,b);
 if(t>TOPT-.1)for(let i=0;i<7;i++){const X=1250+i*215-(te-TOPT)*330,k=.62;if(X>-200&&X<1300)sheep(x,X,y0-S2*(X-540)-22,k,0,{b,f:-1,rot:-Math.atan(S2),walk:1,ph:te*13+i*1.3,eye:.3,hr:.12})}
 x.save();x.translate(540,y0);x.rotate(-Math.atan(S2));x.fillStyle=K;x.fillRect(-900,0,2000,1500);const o=(p*900)%1500;x.drawImage(HT[b],o,0,1500,1000,-750,0,1500,1000);x.strokeStyle=K;for(const[X,h,a,w]of GR[b]){const xx=((X+700-p*900)%1500+1500)%1500-750;x.lineWidth=w;x.beginPath();x.moveTo(xx,3);x.lineTo(xx+a*h-vel*3,-h);x.stroke()}x.restore();
 for(let i=0;i<4;i++){const d=i-p;if(Math.abs(d)>1.2||t<VT[i]-.6)continue;const X=540+d*1250,Y=760-d*250*1,c=WV[i][1],pop=i==0?sp(t-VT[0]+.05,11,8):1;if(pop<=0)continue;x.save();x.translate(X,Y-(1-pop)*900);x.rotate(-Math.atan(S2)*.0);if(WV[i][0]=='SEO'){const k=2.65;word('SEO',-ww('SEO')*k/2,-70-55*k,k,c)}else ar(WV[i][0],0,40,af(WV[i][0],930,370),c,'center');x.restore()}
 const q=cl(vel/5);if(t<IR)rig({x:330,y:y0-S2*(330-540)+6,k:1.14,rot:-Math.atan(S2)-.05*q,wolf:1,lap:9,cut:9,land:9,lean:-.09*q,bend:.07*q,under:B,acc:B,cc:O,ew:null,look:[A.cx+200,-600,t<TOPT?1:0],eyes:1-Math.sin(Math.PI*g(t,27.5,27.66))});
 if(q>.1){x.strokeStyle=B;x.lineCap='round';const r=rnd(Math.floor(t*24));for(let i=0;i<14;i++){const X=300-r()*260,Y=y0-S2*(X-540)-r()*46;x.lineWidth=2+r()*4;x.beginPath();x.moveTo(X,Y);x.lineTo(X-50*q-r()*50,Y+10+r()*10);x.stroke()}}
 cap('ما تبقاش',330,800,K,t,TOPT+.18,99,230);cap('وسط القطيع.',560,900,B,t,TOPT+.62,99,230)}
function end(t){const u=io(g(t,IR,IR+.55)),by=LY-80;if(u<1)climb(t);x.save();circ(560,1180,2100*u);R(B);x.restore();const L0=IR+.42,s={x:330,y:1548,k:1.14},q=g(t,L0-.4,L0),e=io(q);
 if(t>L0)logo(540,by,LK,t-L0,K);if(q>0||u>0)rig({x:mix(s.x,LX,e),y:mix(s.y,by,q*q)-Math.sin(q*Math.PI)*150,k:mix(s.k,LK,q),rot:mix(-Math.atan(S2),0,e),wolf:1,lap:9,cut:9,land:t<L0?9:t-L0,under:t<L0?B:null,acc:O,look:[A.cx-150,400,g(t,L0+.5,L0+.7)],eyes:1-Math.sin(Math.PI*g(t,31.4,31.56))});
 cap('باغي تبان؟',330,888,K,t,L0+.1,99,190);comment(t,1190,L0+.2,29.4,30.6,K,B,O);arise('كتب SITE فالتعليقات',540,1520,72,K,t,L0+.5,99,'center')}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;
 if(t<LOGO-.05&&t<GROW+.62)act1(t);else if(t<PAN-.12){R(B);if(t>LOGO-.02)logo(540,LY,LK,t-LOGO,K);rig(wolfO(t));cap('حنا',360,500,K,t,12.25,99,200)}
 else if(t<SV0+.4)sites(t);else if(t<IR)climb(t);else end(t)}
var FAST=[[GROW,LOGO+.45],[BURST-.1,BURST+.4],[SV0-.12,SV0+.4],[IR,IR+1],[30,30.6]];for(let i=0;i<7;i++)FAST.push([ST7(i)-.12,ST7(i)+.4]);for(const v of[...VT.slice(1),TOPT])FAST.push([v-.22,v+.25]);
