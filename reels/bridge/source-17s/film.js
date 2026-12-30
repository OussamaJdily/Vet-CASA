// 17 s cut. the bridge: four people build four pieces, one ghost builds the way across
const DUR=17,WH='#F4F3EF',DK='#121212',G=960;
// the 32 s story replayed through a speed curve [new time, story time]. camera and words run on the new clock
const RP=[[0,.25],[.7,1.4],[1,2.6],[1.65,3.9],[1.95,4.65],[2.6,5.9],[2.9,7],[3.55,8.2],[3.85,11.55],[4.75,13.5],[5.2,14.1],[5.85,15.15],[6.15,15.5],[6.95,17.1],[7,18.6],[7.45,19.4],[7.65,20.35],[8,21],[11,25],[11.5,25.5],[12.4,26.6],[12.7,27.4],[14.6,29.7],[15.3,30.2]];
const R=t=>{if(t<=0)return .25+t;let i=1;while(i<RP.length-1&&t>RP[i][0])i++;const a=RP[i-1],b=RP[i];return mix(a[1],b[1],cl((t-a[0])/(b[0]-a[0])))};let NT=0;
window.need=async t=>{t=R(t);await want(t>21.5&&t<28.5?[key('navarro_m',5),key('scoop_m',70)]:[])};
const NS='http://www.w3.org/2000/svg',PC={};const pt=d=>PC[d]||(PC[d]=(()=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',d);return{p:new Path2D(d),L:e.getTotalLength(),e}})());
// a line that draws itself
const ink=(d,u=1,c=WH,w=4.5,a=1)=>{if(u<=0||a<=0)return;const k=u<1?pt(d):{p:new Path2D(d)};x.save();x.globalAlpha*=a;x.strokeStyle=c;x.lineWidth=w;x.lineJoin=x.lineCap='round';if(u<1)x.setLineDash([k.L*u,k.L+9]);x.stroke(k.p);x.restore()};
const fil=(d,c,a=1)=>{x.save();x.globalAlpha*=a;x.fillStyle=c;x.fill(pt(d).p);x.restore()};
const along=(d,u)=>{const k=pt(d);return k.e.getPointAtLength(k.L*cl(u))};
const hex=(a,b,u)=>{const f=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=f(a),q=f(b);return`rgb(${p.map((v,i)=>Math.round(mix(v,q[i],u))).join()})`};
// ---- when things happen
const PC_T=[.5,2.95,5.0,7.35],DONE_T=[9.5,9.9,10.3,10.7],LIVE=[22.15,22.75,23.65,24.25],B0=21.0,B1=25.0,XF=[[230,440],[440,590],[590,700]];
const life=t=>1-.8*sm(rgg(t,15.7,16.9))+.8*sm(rgg(t,24.7,25.3)),warm=t=>sm(rgg(t,20.5,22.5));
const jo=(t,i)=>eio(rgg(t,B0+.5+i*.55,B0+1.15+i*.55));  // pieces 2 and 3 fall into line
// ---- the camera
const CAM=[[0,1,540,900],[.3,1.22,330,900],[.85,1.25,332,900],[1.1,1.23,362,880],[1.8,1.25,366,880],[2.08,1.12,580,905],[2.75,1.13,582,905],[3.0,1.19,625,890],[3.6,1.21,628,890],[3.95,1.08,560,915],[4.8,1.13,578,932],[5.1,1.24,320,895],[5.9,1.32,300,895],[6.8,1,540,900],[7.7,1.05,540,905],[8.1,1.04,540,890],[10.9,1.04,540,885],[11.4,1,540,885],[12.5,1,540,885],[13.1,1.2,420,890],[14.1,1.26,770,890],[15.2,1.6,862,885]];
const camAt=t=>{let i=1;while(i<CAM.length-1&&t>CAM[i][0])i++;const a=CAM[i-1],b=CAM[i],u=sm(rgg(t,a[0],b[0]));return[1,2,3].map(k=>mix(a[k],b[k],u))};
const world=(t,f)=>{const[z0,X,Y]=camAt(NT),z=z0+[8.0,11.0].reduce((s,q)=>s+(NT>q-1/60?.05*Math.exp(-(NT-q+1/60)*8):0),0),sh=[13.55].reduce((s,q)=>s+(t>q?Math.exp(-(t-q)*8)*Math.sin((t-q)*30)*11:0),0);x.save();x.translate(W/2,860+sh);x.scale(z,z);x.translate(-X,-Y);f();x.restore()};
// ---- the land
const LND='M-200 960H215C213 985 216 1005 208 1030C204 1052 192 1066 194 1092C196 1122 170 1140 162 1172C156 1204 140 1212 118 1240H-200',RND='M1280 960H815C818 985 812 1008 822 1032C828 1054 840 1068 838 1096C836 1124 860 1140 870 1170C876 1200 894 1214 914 1240H1280';
const HT=mk(W+400,320);on(HT,()=>{x.strokeStyle=WH;x.lineWidth=2;for(let i=-40;i<150;i++){x.beginPath();x.moveTo(i*15,0);x.lineTo(i*15-320,320);x.stroke()}});
function land(t){for(const[d,f]of[[LND,1],[RND,-1]]){x.save();x.clip(pt(d+'Z').p);x.fillStyle=DK;x.fillRect(-200,955,1500,300);x.globalAlpha=.30;if(f<0){x.translate(1080,0);x.scale(-1,1)}x.drawImage(HT,-200,960);x.restore();ink(d,1,WH,5)}
 for(const[X,s]of[[78,1],[126,.8],[168,1.1],[1062,1]])for(const a of[-.5,0,.5]){const w=a+.09*Math.sin(t*1.8+X);ink(`M${X} 958L${(X+Math.sin(w)*22*s).toFixed(1)} ${(958-Math.cos(w)*20*s).toFixed(1)}`,1,WH,3.2,.8)}}
function hills(t){const s=Math.sin(t*.25)*14;x.save();x.translate(s,0);ink('M-200 800C40 720 180 760 360 850S640 900 780 800S1040 700 1300 790',1,WH,2.5,.22);x.translate(-2.2*s,0);ink('M-200 850C100 780 260 800 420 880S700 880 860 800S1100 780 1300 850',1,WH,2.5,.15);x.restore();
 for(const[X,Y,k]of[[330,560,1],[392,522,.8]]){const f=6*Math.sin(t*5+X),q=X+t*3;ink(`M${(q-20*k).toFixed(1)} ${(Y-f).toFixed(1)}Q${(q-8*k).toFixed(1)} ${Y-8} ${q.toFixed(1)} ${Y}Q${(q+8*k).toFixed(1)} ${Y-8} ${(q+20*k).toFixed(1)} ${(Y-f).toFixed(1)}`,1,WH,3,.35*(1-rgg(t,1.2,2))+.35*rgg(t,27.6,28.2))}}
function tree(t){at(16,958,1,.012*Math.sin(t*1.3),()=>{ink('M0 0V-108M0 -50L-26 -84M0 -66L28 -98',1,WH,4.5);ink('M-26 -58C-62 -52 -72 -92 -48 -106C-64 -136 -34 -160 -14 -148C2 -174 42 -164 40 -138C68 -132 70 -96 50 -86C52 -60 28 -52 14 -62',1,WH,4.5)})}
// ---- the shop
function shop(t){const l=life(t),c=hex('#4a4644',CO,l),d=hex('#2a2827','#B5303A',l),w=hex('#6d6966',WH,l),op=sm(rgg(t,28.35,28.6)),gl=op*(.8+.2*Math.sin(t*6));x.save();x.translate(945,G);
 x.fillStyle=DK;x.fillRect(-98,-172,196,172);if(gl>0){x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(0,-80,10,0,-80,260);g.addColorStop(0,`rgba(255,190,120,${.5*gl})`);g.addColorStop(1,'rgba(255,120,90,0)');x.fillStyle=g;x.fillRect(-300,-360,600,420);x.restore()}
 ink('M-98 0V-172M98 0V-172',1,w,5);rr(8,-104,76,66,3,hex('#1b1a1a','#3a1c1e',l));if(op>0){x.save();x.globalAlpha=op;rr(8,-104,76,66,3,'#FFCB8C');x.restore()}ink('M8 -104H84V-38H8Z',1,w,4);ink('M20 -58L44 -92M34 -56L56 -88',1,w,3,.7);
 rr(-82,-110,64,110,3,op>0?'#FFCB8C':DK);x.save();x.beginPath();x.rect(-82,-110,64,110);x.clip();rr(-82,-110,64*(1-.82*op),110,3,d);x.restore();ink('M-82 0V-110H-18V0',1,w,4);if(op<.5)circ(-28,-54,3.6,WH);
 ink('M-104 0H104',1,w,5);
 const n=7,W0=230,s=W0/n;for(let i=0;i<n;i++){const a=-W0/2+i*s,b=a+s,k=.90;x.beginPath();x.moveTo(a*k,-232);x.lineTo(b*k,-232);x.lineTo(b,-172);x.arc((a+b)/2,-172,s/2,0,PI);x.closePath();x.fillStyle=i%2?w:c;x.fill()}
 rr(-106,-248,212,16,4,c);ink('M-106 -248H106V-232H-106Z',1,w,3.5);x.restore()}
// ---- the pieces
const plank=(w,u,tint=0)=>{if(u<=0)return;x.save();x.beginPath();x.rect(-w/2-6,-8,(w+12)*u,34);x.clip();rr(-w/2,0,w,18,2,hex('#1c1a1a',CO,tint));x.strokeStyle=WH;x.lineWidth=4;x.strokeRect(-w/2,0,w,18);for(let i=1;i<w/20;i++)circ(-w/2+i*20,9,2.6,WH);x.restore()};
function piece(t,i){const u=eo(rgg(t,PC_T[i],PC_T[i]+.55)),v=eo(rgg(t,PC_T[i]+.3,PC_T[i]+.85));if(u<=0)return;const o=1-sm(rgg(t,B0+(i==3?3.2:.3+i*.5),B0+(i==3?3.7:.8+i*.5)));
 if(i==0||i==3){const c=i?752:278,wb=t>14.2&&t<17?0:0;x.save();x.translate(c,G);if(o>0)ink(i?'M60 88L-22 22M46 92L-36 22':'M-60 88L22 22M-46 92L36 22',v,WH,4,o);plank(126,u);x.restore();return}
 const b=jo(t,i-1),X=mix(i==1?440:584,i==1?428:602,b),Y=mix(i==1?894:1018,G,b)+(1-b)*5*Math.sin(t*1.7+i*2),r=(i==1?-.075:.055)*(1-b)+(1-b)*.015*Math.sin(t*1.3+i);x.save();x.translate(X,Y);x.rotate(r);if(o>0){x.save();x.rotate(-r*.2);ink(i==1?'M-8 20L4 190M8 20L20 190':'M8 20L0 186M-8 20L-16 186',v,WH,4,o);ink('M-46 20L-4 72M46 20L6 72',v,WH,4,o);x.restore()}plank(mix(124,176,b),u);x.restore()}
// ---- the signs: an icon and a name, later the real thing
const SG_=[[278,822,'website'],[438,600,'online shop'],[592,822,'logo'],[752,600,'SEO']];
const ICO=[u=>{ink('M-27 -20H27V20H-27ZM-27 -7H27',u);circ(-19,-13.5,2.6*u,WH);circ(-11,-13.5,2.6*u,WH)},u=>{ink('M-24 -10H24L20 24H-20ZM-11 -10C-11 -32 11 -32 11 -10',u)},u=>{ink('M-20 22L-14 -4L14 -26L24 -14L0 12ZM-14 -4L0 12',u)},u=>{ink('M12 8A20 20 0 1 0 6 14M10 12L26 28',u)}];
function live(i,h){const w=128;x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;x.shadowOffsetY=14;rr(-w/2,-h,w,h,16,'#fff');x.restore();x.save();x.beginPath();x.roundRect(-w/2,-h,w,h,16);x.clip();if(i<2){const m=IMG[key(i?'scoop_m':'navarro_m',i?70:5)];if(m)x.drawImage(m,-w/2,-h,w,w*m.height/m.width)}else if(i==2){x.fillStyle='#0d0b0c';x.fillRect(-w/2,-h,w,h);tile(0,-h/2,118,0,0)}else{x.fillStyle=PAPR;x.fillRect(-w/2,-h,w,h);rr(-52,-h+14,104,24,12,'#fff');circ(-40,-h+26,4.5,CO);rr(-30,-h+23,52,6,3,'#b9b4ae');rr(-52,-h+48,104,36,8,CO);line('1. you',-42,-h+73,21,'#fff','left',700);for(let k=0;k<2;k++)rr(-52,-h+92+k*24,104,17,6,'#dedad4')}x.restore();x.lineWidth=4;x.strokeStyle=WH;x.beginPath();x.roundRect(-w/2,-h,w,h,16);x.stroke()}
function sign(t,i){const a=PC_T[i]+.35,u=eo(rgg(t,a,a+.6)),e=sm(rgg(t,27.4,27.85));if(u<=0||e>=1)return;const[X,Y,n]=SG_[i],L=sm(rgg(t,LIVE[i],LIVE[i]+.25)),b=i==1||i==2?jo(t,i-1):0,foot=[G,894,1018,G][i],Yf=mix(foot,G,b);x.save();x.globalAlpha=u*(1-e);ink(`M${X} ${Y+32}V${(Y+32+(Yf-Y-40)*u).toFixed(1)}`,1,WH,3,.55);x.translate(X,Y+40*(1-u)+4*Math.sin(t*1.6+i*1.7)-30*e);
 const w=tw(n,33)+46;at(0,0,1+.16*Math.exp(-Math.max(0,t-LIVE[i])*7)*(t>LIVE[i]),0,()=>{rr(-w/2,-29,w,58,29,hex(DK,CO,L));x.lineWidth=4;x.strokeStyle=hex(WH,CO,L);x.stroke();line(n,0,11,33,'#fff','center',700)});
 const k=bk(rgg(t,LIVE[i],LIVE[i]+.42));if(k<=0)at(0,-66,1.15,0,()=>ICO[i](u));else at(0,-42,[k*.6+.4,k],0,()=>live(i,i%2?148:128));
 // "done": a star for everybody
 const s=bk(rgg(t,DONE_T[i],DONE_T[i]+.35))*(1-L);if(s>0)starAt(42,-88,21*s,(1-s)*2+.2*Math.sin(t*2+i),CO);x.restore()}
// ---- the wire that never holds
const WI_=['M342 966C390 1030 330 1060 336 1000C342 930 372 880 384 900','M500 896C560 860 580 960 540 980C500 1000 500 950 540 975C560 990 520 1005 524 1022','M646 1022C700 1060 716 1000 690 990C664 980 650 1040 680 1010C692 996 690 980 690 972'];
function wire(t){WI_.forEach((d,i)=>{const u=sm(rgg(t,11.75+i*.35,12.35+i*.35)),f=t-13.5-i*.05;if(u<=0||f>.9)return;x.save();if(f>0){x.translate(0,1500*f*f);x.globalAlpha=1-rgg(f,.4,.9)}x.translate(3*Math.sin(t*30+i)*rgg(t,13,13.5)*(f<0),0);ink(d,u,CO,6);if(u<1){const p=along(d,u);starAt(p.x,p.y,19,t*6,CO)}x.restore()})}
// ---- the spark that draws everything: their ball, our star
function spark(t){for(let i=0;i<4;i++){const a=PC_T[i],u=rgg(t,a-.32,a+.55);if(u<=0||u>=1)continue;const c=[278,440,584,752][i],Y=[G,894,1018,G][i],k=rgg(t,a,a+.55),X=c-64+128*eo(k),q=rgg(t,a-.32,a);starAt(q<1?mix(c-250,c-64,q):X,q<1?Y-120*Math.sin(q*PI)-6:Y-8,20*(1-rgg(u,.88,1)),t*7,CO)}}
// ---- the bridge
const ARC='M150 1236Q515 846 880 1236',ARC2='M176 1240Q515 872 854 1240',arcY=X=>{const u=(X-150)/730;return(1-u)*(1-u)*1236+2*u*(1-u)*846+u*u*1236};
const bu=t=>mix(0,1,sm(rgg(t,B0,B1-.3)));
function bridge(t){const u=bu(t);
 if(t>18.6&&t<B0+1.6){const a=sm(rgg(t,18.6,19.2))*(1-sm(rgg(t,B0+.6,B0+1.6)))*(.55+.35*Math.sin(t*6));x.save();x.globalAlpha=a;x.strokeStyle=CO;x.lineWidth=5;x.lineCap='round';x.setLineDash([14,16]);x.lineDashOffset=-t*60;x.stroke(pt(ARC).p);x.stroke(pt('M340 969H690').p);x.restore()}
 if(u<=0)return;ink(ARC,u,WH,5);ink(ARC2,u,WH,5);const X1=150+730*u;for(let X=232;X<812;X+=29){const k=eo(rgg(X1,X,X+60));if(k>0){const y=arcY(X);ink(`M${X} ${(y-2).toFixed(1)}V${(y-2-(y-982)*k).toFixed(1)}`,1,WH,3,.75)}}
 // the deck lights up, left to right
 const v=sm(rgg(t,24.6,25.4));if(v>0){x.save();x.shadowColor=CO;x.shadowBlur=26;x.strokeStyle=CO;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(215,G);x.lineTo(215+600*v,G);x.stroke();x.restore()}}
// full deck once the pieces are in line
function deck(t){const a=[jo(t,0),jo(t,1)];if(a[1]<=0)return;const u=sm(rgg(t,B0+1.75,B0+2.35));if(u<=0)return;x.save();x.translate(515,G);x.beginPath();x.rect(-306,-9,612*u,34);x.clip();plank(600,1);x.restore()}
// ---- people
function man(X,p,dir,o={}){const s=o.s||1,w=o.walk??1,S=Math.sin(p)*w,C=Math.cos(p);x.save();x.translate(X,G-4+(o.y||0)-Math.abs(C)*4*w);x.scale(dir*s,s);x.globalAlpha*=o.al??1;const c=o.c||WH;x.fillStyle=DK;circ(3,-98,17,DK);ink('M3 -115A17 17 0 1 1 2.9 -115',1,c,4.5);const l=(a,b,r)=>ink(`M${a}L${b}`,1,c,4.8);
 l('0 -80','-2 -38');const L=(q)=>{const k=q*19;ink(`M-2 -38L${(k*.62+3).toFixed(1)} -20L${k.toFixed(1)} 0`,1,c,4.8)};L(S);L(-S||.35);const hx=16-S*9,hy=-46;ink(`M0 -72L${(8-S*6).toFixed(1)} -58L${hx.toFixed(1)} ${hy}`,1,c,4.5);ink(`M0 -72L${(-8+S*6).toFixed(1)} -58L${(-6+S*14).toFixed(1)} -44`,1,c,4.5);
 if(o.bag){rr(hx-11,hy+4,24,24,3,CO);ink(`M${(hx-5).toFixed(1)} ${hy+4}C${(hx-5).toFixed(1)} ${hy-8} ${(hx+7).toFixed(1)} ${hy-8} ${(hx+7).toFixed(1)} ${hy+4}`,1,CO,3)}x.restore()}
function people(t){ // they come, look down, leave
 if(t>13.6&&t<17.2)[0,1,2].forEach(i=>{const a=[186,112,40][i],in_=eo(rgg(t,13.6+i*.12,15.0+i*.12)),q=rgg(t,15.55+i*.1,17.1),X=mix(-130-i*60,a,in_)-q*q*460-q*70,back=t>15.5+i*.1,mv=in_<.98||back;man(X,t*13+i*2,back?-1:1,{walk:mv?1:0,bag:i==1,s:[1,.94,1.04][i]});if(!back&&in_>.97){const k=bk(rgg(t,15.05,15.3));if(i==1)word('?',X-8,G-134,58*k+.01,CO)}});
 // and they cross
 if(t>25.6&&t<30.4)[0,1,2,3].forEach(i=>{const a=25.7+i*.42,X=-60+(t-a)*330;if(t<a||X>900)return;man(X,t*13+i*2,1,{bag:i%2==1,s:[1,.94,1.04,.97][i],al:1-rgg(X,868,900)})})}
// ---- the hero
const GP=t=>{const u=bu(t),X=t<B0?mix(-190,225,eo(rgg(t,20.35,B0))):mix(225,810,u),yb=arcY(cl(X,150,880))+84,Y=t<B0?mix(620,yb,eo(rgg(t,20.35,B0))):yb,v=eio(rgg(t,B1-.25,B1+.55)),w=eio(rgg(t,27.5,28.2)),hop=[25.75,26.75].reduce((s,q)=>s+(t>q&&t<q+.45?Math.sin((t-q)/.45*PI)*34:0),0);return{x:mix(X,515,v),y:mix(Y,1172,v)-hop+7*Math.sin(t*3),h:mix(184,200,v),r:mix(.14*sm(rgg(t,B0-.35,B0+.15)),.02*Math.sin(t*2),v)}};
function hero(t){if(t<20.3||t>30.6)return;const u=bu(t),v=rgg(t,B1,B1+.5),look=v<1?[52,-20]:t<27.6?[0,-30]:[mix(-46,50,rgg(t,27.6,29.6)),-44];gho(t,GP,{open:[blink(t,22.5,26.2,28.6),blink(t,22.5,26.2,28.6)],look,shadow:.5,happy:t>29.2?sm(rgg(t,29.2,29.4)):0});
 // the star at the tip of the arch
 if(t<B1+.3){const p=u>0?along(ARC,u):(()=>{const g=GP(t),k=sm(rgg(t,B0-.4,B0));return{x:mix(g.x+92,150,k),y:mix(g.y-120,1236,k)}})();for(let i=1;i<6;i++){const q=along(ARC,Math.max(0,bu(t-i*.045)));if(u>0){x.save();x.globalAlpha=.3*(1-i/6);starAt(q.x,q.y,24*(1-i*.1),t*5-i,'#FF9162');x.restore()}}starAt(p.x,p.y,30*(1-rgg(t,B1,B1+.3)),t*5,'#fff')}
 for(let i=0;i<16;i++){const b=B0+.2+i*.23,q=t-b;if(q<0||q>.7)continue;const p=along(ARC,bu(b)),a=rnd(i)*6.3;starAt(p.x+Math.cos(a)*120*q,p.y+Math.sin(a)*120*q+240*q*q,9*(1-q/.7),a+q*8,i%2?CO:'#FFCB8C')}}
function bracket(t){const u=eo(rgg(t,25.55,26.0)),e=sm(rgg(t,27.4,27.8));if(u<=0||e>=1)return;x.save();x.globalAlpha=1-e;x.translate(0,-30*e);const w=325*u;ink(`M${515-w} 392V362H${515+w}V392M515 362V${362-24*u}`,1,CO,6);starAt(515,308,28*bk(rgg(t,25.85,26.2)),t*1.4,CO);x.restore()}
function hearts(t){for(let i=0;i<7;i++){const b=28.5+i*.2,q=t-b;if(q<0||q>1)continue;starAt(900+rnd(i)*110+Math.sin(q*5+i)*12,716-150*q,20*Math.sin(PI*Math.min(1,q*1.05)),q*4+i,i%2?'#FFCB8C':CO)}}
// ---- words under the picture
const CP=[[-.4,.88,'Someone made','your website*'],[.98,1.84,'Someone else,','your shop*'],[1.94,2.8,'A cousin,','your logo*'],[2.9,3.74,'You even paid','for SEO*'],[3.86,5.02,'But nothing','was connected*'],[5.14,6.84,'Customers came','and walked away*'],[6.96,7.86,'You needed','one bridge*'],[7.93,9.2,'So one studio','builds it all*'],[9.32,11.32,'Website, shop,','logo and SEO*'],[11.48,12.46,'One studio*',''],[12.6,14.25,'One clear path','to your door*']];
function caption(t){t=NT;for(const[a,e,p,q]of CP){if(t<a||t>e+.1)continue;const o=1-sm(rgg(t,e,e+.09)),z=104,one=!q,L=one?[[p,WH,1510,CO]]:[[p,WH,1448,CO],[q,CO,1558,WH]];x.save();x.globalAlpha=o;let n=0;for(const[s,c,Y,sc]of L){const Z=fitz(s,940,one?132:z),ws=s.split(' ');let X=W/2-width(s,Z)/2;for(const w of ws){const u=eo(rgg(t,a+n*.035,a+.24+n*.035));n++;x.save();x.globalAlpha=o*u;word(w,X,Y+34*(1-u),Z,c,{sc,sr:(1-u)*3+t*.4});x.restore();X+=tw(w+' ',Z)}}x.restore()}}
function backdrop(t){x.fillStyle=DK;x.fillRect(0,0,W,H);const g=x.createRadialGradient(W/2,860,40,W/2,860,900);g.addColorStop(0,'rgba(255,255,255,.055)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);const w=warm(t);if(w>0)for(const[X,Y,r,c,a]of[[180,1500,900,'150,90,255',.30],[940,420,900,'255,77,85',.34]]){const g=x.createRadialGradient(X,Y,0,X,Y,r);for(let i=0;i<=24;i++){const u=i/24;g.addColorStop(u,`rgba(${c},${a*w*Math.pow(1-u*u,2)})`)}x.fillStyle=g;x.fillRect(0,0,W,H)}}
function brand(){const z=46,w=width('oussama jdily studio*',z),X=W/2-(w+92)/2;tile(X+36,206,76,0,0);word('oussama jdily studio*',X+92,221,z,'#fff')}
function story(q){NT=q;const t=Math.min(R(q),30.2);backdrop(t);world(t,()=>{hills(t);tree(t);bridge(t);for(let i=0;i<4;i++)sign(t,i);shop(t);land(t);for(let i=0;i<4;i++)piece(t,i);deck(t);const v=sm(rgg(t,24.6,25.4));if(v>0){x.save();x.shadowColor=CO;x.shadowBlur=22;x.strokeStyle=CO;x.lineWidth=8;x.lineCap='round';x.beginPath();x.moveTo(215,G-1);x.lineTo(215+600*v,G-1);x.stroke();x.restore()}wire(t);people(t);spark(t);hero(t);bracket(t);hearts(t)});brand();caption(t)}
// ---- end card, on black like the film
function card(t){const a=29.95;backdrop(31);const u=eo(rgg(t,a+.05,a+.6)),v=eo(rgg(t,a+.25,a+.7)),w=eo(rgg(t,a+.4,a+.85)),b=bk(rgg(t,a+.55,a+.95));x.save();x.shadowColor='rgba(255,77,85,.45)';x.shadowBlur=90;tile(W/2,700,390*u,(1-u)*-.5);x.restore();const z=fitz('oussama jdily studio*',IW,200);rise(0,980,W,150,()=>word('oussama jdily studio*',W/2,1086+140*(1-v),z,'#fff',{c:1,sr:(1-v)*3}));x.save();x.globalAlpha=w;line('websites. online shops. SEO. branding.',W/2,1172+30*(1-w),46,'rgba(255,255,255,.78)','center');x.restore();pill('comment SITE',W/2,1350,164,CO,'#fff',b*(1+.03*Math.sin((t-a)*PI*4)*(t>31)))}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';const a=15,X=W/2+(890-860)*1.5,Y=860+(895-885)*1.56;
 if(t<a+.26){const u=rgg(t,a-.3,a+.24);if(u<1)story(t);if(u>0){starAt(X,Y,grow(u,24)*1.12,u*1.5,CO);door(X,Y,grow(Math.max(0,u-.05)/.95,24),u*1.5,()=>card(t+15))}}
 else{card(t+15);const u=rgg(t,16.62,17);if(u>0){starAt(W/2,700,grow(u,28)*1.12,u*1.5,CO);door(W/2,700,grow(u,26),u*1.5,()=>story(t-17))}}}
const SUB=t=>[[.8,1.2],[1.8,2.2],[2.7,3.1],[3.5,4],[4.6,5.3],[6,7.1],[7.5,8.4],[14.6,15.4],[16.6,17]].some(w=>t>=w[0]&&t<=w[1])?14:8;
