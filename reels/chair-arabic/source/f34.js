// THE LIGHT. on this stage you only see what the light touches.
const b=n=>n*BT,D1='#0E0E0F';
const poly=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()};
const lit=(path,inside,col=B)=>{x.save();path();x.fillStyle=col;x.fill();x.clip();inside&&inside();x.restore()};
function s1(t){R(D1);const sw=Math.sin(t*1.7+.6)*Math.exp(-t*.12),off=(t>1.02&&t<1.07)||(t>1.12&&t<1.15)||t>b(6)-.05,ax=540+sw*14,fx=540+sw*52,ly=668;
 const o={x:462,y:1492,k:1.5,bend:.02*sw,land:9,bare:1};
 x.fillStyle='#3a3834';x.fillRect(537,560,6,60);
 if(!off)lit(()=>{x.beginPath();x.moveTo(ax-62,ly);x.lineTo(ax+62,ly);x.lineTo(fx+440,1492);x.ellipse(fx,1492,440,64,0,0,Math.PI);x.closePath()},()=>{x.fillStyle='#C9C4B8';x.beginPath();x.ellipse(fx-70+sw*-20,1500,210,20,0,0,7);x.fill();rig(o)});
 x.save();x.translate(540,560);x.rotate(-sw*.05);x.translate(-540,-560);x.fillStyle=O;x.beginPath();x.moveTo(500,614);x.lineTo(580,614);x.lineTo(616,672);x.lineTo(464,672);x.closePath();x.fill();x.restore();
 arise('هاد الكرسي خاوي.',540,330,af('هاد الكرسي خاوي.',888,170),B,t,-1,b(5.75),'center');arise('بحال الموقع ديالك؟',540,505,af('بحال الموقع ديالك؟',888,140),O,t,b(2.5),b(5.75),'center')}
// the searchlight: a customer looking for you
function beam(a,w){const P=[540,2060],L=3200,q=v=>[P[0]+Math.sin(v)*L,P[1]-Math.cos(v)*L];const N=Math.max(1,Math.ceil(w/.3)),pt=[];for(let i=0;i<=N;i++)pt.push(q(a-w+2*w*i/N));return()=>poly(x,[[P[0]-20,P[1]],...pt,[P[0]+20,P[1]]])}
const lines=(L,z,y0,dy,c)=>L.forEach((s,i)=>ar(s,540,y0+i*dy,z,c,'center'));
function painted(a,w,txt,t,dir){ // words stay once the light has crossed them
 x.save();beam(a+dir*1.2,1.2)();x.clip();txt(B);x.restore();lit(beam(a,w),()=>txt(K))}
function s2(t){R(D1);
 if(t<b(9)){const u=io(g(t,b(6.1),b(8.1))),a=mix(.62,-.62,u);painted(a,.17,c=>lines(['الكليان','كيقلب','عليك.'],270,560,300,c),t,1)}
 else if(t<b(11.5)){const u=io(g(t,b(9),b(9.7))),a=mix(-.62,0,u)+.02*wob(t-b(9.7),9,4),o={x:462,y:1492,k:1.5,land:9,bare:1};const tx=c=>ar('ما لقاكش.',540,520,af('ما لقاكش.',888,250),c,'center');
  if(t>b(9.75))tx(B);lit(beam(a,.21),()=>{x.fillStyle='#C9C4B8';x.beginPath();x.ellipse(490,1500,200,20,0,0,7);x.fill();rig(o);tx(K)})}
 else{const u=io(g(t,b(11.5),b(12.9))),a=mix(.0,-.95,u);painted(a,mix(.21,.12,u),c=>lines(['مشى','عند','غيرك.'],270,560,300,c),t,1);const d=g(t,b(13.2),b(13.7));if(d>0)R(`rgba(14,14,15,${d})`)}}
const SHOW={x:426,y:1552,k:.86},S3={x:292,y:1512,k:1.72};
function s3(t){R(D1);const q=t-b(14),cl2=i4(g(t,b(18.4),b(19.3))),fl=q<.05||(q>.1&&q<.13)?0:1;if(!fl)return;
 const m=1-cl2,o={x:mix(S3.x,SHOW.x,cl2),y:mix(S3.y,SHOW.y,cl2),k:mix(S3.k,SHOW.k,cl2),wolf:1,lap:t-b(15.4),cut:9,land:q-.13,hit:.35,under:cl2>.02?B:null,eyes:cl(sp(q-.3,17,11),.05,1.1)*(1-Math.sin(Math.PI*g(t,b(17.2),b(17.2)+.16))),smile:io(g(q,.5,.85)),look:[A.cx+30,-500,g(t,b(18.9),b(19.4))]};
 if(m>.01)lit(()=>poly(x,[[540-360*m,-10],[540+360*m,-10],[540+640*m,1560],[540-640*m,1560]]),()=>{x.fillStyle='#C9C4B8';x.beginPath();x.ellipse(560,1518,390,24,0,0,7);x.fill();
  arise('حنا هنا.',540,480,af('حنا هنا.',740,300),K,t,b(14)+.13,b(16)-.12,'center');arise('كنبنيو ليك',540,350,af('كنبنيو ليك',720,170),K,t,b(16),b(18.35),'center');arise('موقع كيبان.',540,555,af('موقع كيبان.',800,170),O,t,b(16)+.12,b(18.35),'center')});
 rig(o)}
const V=[{f:'slice_d',l:'مطعم',a:10,z:43},{f:'barbor_h',l:'حلاق',a:23,z:40,h:'right'},{f:'scoop_d',l:'متجر حوايج',a:0,z:27,h:'open'},{f:'navarro_h',l:'مصور',a:0,z:15,h:'on'},{f:'kringle_h',l:'ستوديو',a:2,z:40,h:'left'},{f:'sarsif_h',l:'سناك',a:4,z:43,h:'open'}];
const vS=i=>b(20+3*i),RX=70,RY=150,RW=940,RH=900,RB=RY+RH;
function proj(i,t,ang,op,dark){const v=V[i],q=t-vS(i),[lx,ly]=lidpt(SHOW),ax=lx+12,ay=ly+12;x.save();x.translate(ax,ay);x.rotate(ang);x.translate(-ax,-ay);
 const cx=RX+RW/2,hw=RW/2*op;lit(()=>poly(x,[[cx-hw-14,RY-14],[cx+hw+14,RY-14],[cx+hw+14,RB],[ax+34,ay],[ax-34,ay],[cx-hw-14,RB]]),()=>{
  x.save();x.beginPath();x.rect(cx-hw,RY,hw*2,RH);x.clip();x.translate(RX,RY);x.scale(RW/W,RW/W);const u=io(g(q,.0,1.65));foot(v.f,mix(v.a,v.z,u),.5,1000);x.restore();
  arise(v.l,540,RB+108,108,K,t,vS(i)+.08,99,'center')});x.restore()}
function show(t){R(D1);let i=Math.min(5,Math.max(0,Math.floor((t-b(20))/b(3)+1e-6))),nx=i<5?vS(i+1):1e9,pre=.16,j=t>nx-pre?i+1:i,ts=vS(j),how=V[j].h||'on',u=i4(g(t,ts-pre,ts+.2)),q=t-ts;
 const o={...SHOW,wolf:1,lap:9,cut:9,under:B,type:t,land:9,lean:.03*wob(q,15,7),look:[A.cx+60,-700,g(q,.3,.42)*(1-g(t,ts+b(3)-.35,ts+b(3)-.2))],eyes:1-Math.sin(Math.PI*g(t,ts+.75,ts+.9))*(j%2)};
 if(t<b(20)){rig({...o,look:[A.cx+30,-500,1]});return}
 if(q<.36&&j>0&&how=='right'){proj(j-1,t,-1.9*u,1);proj(j,t,1.9*(1-u),1)}
 else if(q<.36&&j>0&&how=='left'){proj(j-1,t,1.9*u,1);proj(j,t,-1.9*(1-u),1)}
 else if(q<.36&&j>0&&how=='open'){if(u<.5)proj(j-1,t,0,1-i4(u*2));else proj(j,t,0,oC(u*2-1))}
 else if(how=='on'){if(q<0){if(!(q>-.1&&q<-.06))proj(Math.max(0,j-1),t,0,1)}else if(!(q<.035||(q>.08&&q<.11)))proj(j,t,0,1)}
 else proj(j,t,0,1);
 rig(o)}
const VX=[['مواقع'],['متاجر أونلاين'],['SEO',1],['لوغو وهوية']],vT=i=>b(38+1.5*i);
function serv(t){R(D1);const[lx,ly]=lidpt(SHOW),h=208,g0=14;const last=VX.reduce((a,_,i)=>t>=vT(i)?i:a,0),q=t-vT(last),al=t-b(44);
 if(t<b(38)+.12){const u=g(t,b(38)-.1,b(38)+.12);}
 VX.forEach((v,i)=>{const q=t-vT(i);if(q<0)return;const y=RY-14+i*(h+g0),u=oE(cl(q/.42)),fl=q>.05&&q<.08;if(fl)return;const col=i==2?O:B;lit(()=>{x.beginPath();x.rect(56+968*(1-u),y,968*u,h)},()=>{if(v[1]){const k=1.32;word(v[0],540-ww(v[0])*k/2,y+h/2-55*k,k,K)}else ar(v[0],540,y+152,af(v[0],860,150),K,'center')},col)});
 if(al>=0&&!(al>.05&&al<.08)){const top=RY-14+4*(h+g0)-2;lit(()=>poly(x,[[56,top],[1024,top],[lx+46,ly+12],[lx-22,ly+12]]),()=>{arise('كلشي من بلاصة وحدة.',540,top+74,62,K,t,b(44)+.02,99,'center')})}
 rig({...SHOW,wolf:1,lap:9,cut:9,under:B,type:al<0?t:0,land:9,lean:.045*wob(q,15,7),look:[A.cx+60,-700,al<.3?1:0],smile:1,eyes:1-Math.sin(Math.PI*g(t,b(45.6),b(45.6)+.16))})}
const LK=.83*W/A.WW,LG=b(49),CTA=b(52),PR=b(57);
function end(t){const[px,py]=lidpt(SHOW),fl=io(g(t,b(48)-.02,b(48)+.42)),up=i4(g(t,CTA,CTA+.5))*-90,by=1060+up;
 if(fl<1)serv(t);x.save();circ(px+12,py+12,2300*fl);R(B);x.restore();
 const td=t-LG;if(td>-.02)logo(540,by,LK,td,K);
 const X0=540-A.WW/2*LK+A.HX*LK,u=g(t,LG-.4,LG),o={x:X0,y:by,k:LK,wolf:1,lap:9,cut:9,land:td<0?9:td,under:fl<1?B:null,eyes:1-Math.sin(Math.PI*g(t,b(50.6),b(50.6)+.16))-Math.sin(Math.PI*g(t,b(58.4),b(58.4)+.16))};
 if(td<0){o.x=mix(SHOW.x,X0,io(u));o.y=mix(SHOW.y,by,u*u)-Math.sin(u*Math.PI)*190;o.k=mix(SHOW.k,LK,u);o.rot=.07*Math.sin(u*Math.PI)}
 if(t>CTA+.3)o.look=[A.cx-150,400,g(t,CTA+.3,CTA+.45)];rig(o);
 arise('كلمة وحدة كافية.',540,360,af('كلمة وحدة كافية.',888,170),K,t,CTA+.08,99,'center');
 comment(t,1190,CTA+.25,b(54),PR,K,B,O);arise('كتب SITE فالتعليقات',540,1512,72,K,t,b(53.2),99,'center')}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;t<b(6)?s1(t):t<b(14)?s2(t):t<b(19.4)?s3(t):t<b(38)?show(t):t<b(48)-.02?serv(t):end(t)}
var FAST=[[b(6),b(8.2)],[b(9),b(9.8)],[b(11.5),b(13)],[b(18.4),b(19.4)],[b(48)-.02,LG+.45],[CTA,CTA+.9],[PR-.8,PR]];for(let i=1;i<6;i++)FAST.push([vS(i)-.18,vS(i)+.22]);for(let i=0;i<4;i++)FAST.push([vT(i),vT(i)+.25]);
