// STOP. a feed that keeps braking on real work.
const b=n=>n*BT;
const G1='#D9D5CB',G2='#CBC6BB',G3='#B9B4A9';
function feed(off){R(B);const h=760,g0=Math.floor(off/h);for(let i=g0-1;i<g0+4;i++){const y=i*h-off+20;x.save();x.translate(0,y);R(G1,40,0,1000,h-40);x.fillStyle=G3;x.beginPath();x.arc(110,66,36,0,7);x.fill();R(G3,166,40,mix(220,420,Math.abs(Math.sin(i*7))),22);R(G2,166,76,190,16);R(i%3?G2:G3,40,130,1000,430);R(G3,80,596,mix(500,860,Math.abs(Math.sin(i*3+1))),24);R(G2,80,640,mix(300,700,Math.abs(Math.sin(i*5))),24);x.restore()}}
const stamp=(s,Y,z,c,bg)=>{const w=aw(s,z)+70;R(bg,540-w/2,Y-z*.86,w,z*1.22);ar(s,540,Y,z,c,'center')};
const Vv=[{f:'slice_d',q:['عندك','مطعم؟'],a:10,z:43,bg:O,fg:K},{f:'barbor_h',q:['عندك','صالون؟'],a:23,z:40,bg:B,fg:K},{f:'scoop_d',q:['كتبيع','الحوايج؟'],a:0,z:27,bg:K,fg:B},{f:'navarro_h',q:['واش نتا','مصور؟'],a:0,z:14,bg:O,fg:K},{f:'sarsif_h',q:['عندك','سناك؟'],a:4,z:36,bg:B,fg:K},{f:'kringle_h',q:['عندك','ستوديو؟'],a:2,z:36,bg:K,fg:B}];
const SV=[['مواقع',B,K],['متاجر',K,B],['SEO',O,K],['لوغو',B,K]];
// stops: when each full screen card arrives
const ST0=[4];for(let i=0;i<6;i++)ST0.push(6+2*i);for(let i=0;i<4;i++)ST0.push(18+i);ST0.push(22,27);const NS=ST0.length;
const pos=t=>{let p=0;for(let i=1;i<NS;i++){const a=b(ST0[i]),q=t-a+.15;if(q<=0)break;const u=cl(q/.17),e=u<1?u*u*.8:.8+.2*sp(q-.17,19,15);p+=e}return p};
function card(i,t){const q=t-b(ST0[i]);
 if(i==0){R(O);const Y=690,z=af('وقّفهم.',900,360);ar('وقّفهم.',540,Y,z,K,'center');rig({x:262,y:1510,k:1.72,wolf:1,lap:9,cut:9,acc:B,ew:B,land:q<0?9:q,leg:9,eyes:q<.05?.05:sp(q-.05,17,11),smile:io(g(q,.15,.45)),bend:q<0?-.09:0,lean:q<0?-.12:.10*wob(q+.08,12,5),look:[A.cx+260,-190,0]});return}
 if(i<7){const v=Vv[i-1];R(v.bg);const T0=640;x.save();x.beginPath();x.rect(0,T0,W,H-T0);x.clip();x.translate(0,T0);foot(v.f,mix(v.a,v.z,io(g(q,-.1,1.05))),.5,H-T0);x.restore();
  const s=sp(q+.02,13,10),z2=af(v.q[1],888,290);x.save();x.translate((1-s)*1100,0);ar(v.q[0],984,325,150,v.fg);ar(v.q[1],984,555,z2*.86,v.fg);x.restore();return}
 if(i<11){const v=SV[i-7];R(v[1]);if(v[0]=='SEO'){const k=fit('SEO',900);word('SEO',90,960-55*k,k,v[2])}else{const z=af(v[0],940,620);ar(v[0],540,960+z*.28,z,v[2],'center')}return}
 if(i==11){R(B);const td=t-b(22)-.12,k=.83*W/A.WW,by=1080;logo(540,by,k,td,K);const X=540-A.WW/2*k+A.HX*k;rig({x:X,y:by,k,wolf:1,lap:9,cut:t-b(22)-.12,land:td<0?9:td,eyes:1-Math.sin(Math.PI*g(t,b(24.6),b(24.6)+.16))});return}
 R(O);const z=af('بغيتيهم يوقفو',888,180);arise('بغيتيهم يوقفو',540,330,z,K,t,b(27)-.1,99,'center');arise('عندك؟',540,330+z*1.25,z*1.25,B,t,b(27)+.1,99,'center');
 const k=.86,by=1080;logo(540,by,k,9,K);const X=540-A.WW/2*k+A.HX*k;rig({x:X,y:by,k,wolf:1,lap:9,cut:9,acc:B,ew:B,land:9,eyes:1-Math.sin(Math.PI*g(t,b(32.6),b(32.6)+.16)),look:[A.cx-150,400,g(t,b(28.4),b(28.7))]});
 comment(t,1200,b(27)+.25,b(29),b(31),K,B,O);arise('كتب SITE فالتعليقات',540,1520,72,K,t,b(28.4),99,'center')}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;
 if(t<b(4)+.35){ // the scroll nobody survives, then the brake
  const V0=4300,t1=b(4)-.26,s=sp(t-t1-.09,15,11),u=g(t,t1,t1+.09),d=t<t1?0:t<t1+.09?u*387:387+(1920-387)*s;const off=V0*Math.min(t,t1)+d;feed(off);if(t<t1){stamp('هاكا كيدوزو',850,164,B,K);stamp('عليك.',1090,230,K,O)}
  else{x.save();x.translate(0,-d);stamp('هاكا كيدوزو',850,164,B,K);stamp('عليك.',1090,230,K,O);x.translate(0,1920);x.beginPath();x.rect(0,0,W,H+200);x.clip();card(0,t);R(O,0,H,W,220);x.restore()}
  return}
 const p=pos(t),i=Math.floor(p),f=p-i;x.save();x.translate(0,-f*H);x.beginPath();x.rect(0,0,W,H);x.clip();if(i<NS)card(i,t);x.restore();if(f>1e-4&&i+1<NS){x.save();x.translate(0,(1-f)*H);x.beginPath();x.rect(0,0,W,H);x.clip();card(i+1,t);x.restore()}}
var FAST=[[0,b(4)+.35]];for(let i=1;i<NS;i++)FAST.push([b(ST0[i])-.16,b(ST0[i])+.3]);
