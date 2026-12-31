// 17 s cut of the studio promo. they search, they find someone else, you are a ghost, then the star
const DUR=17,FR=(t,a,m)=>Math.floor(cl((t-a)*30,0,m));
const SX=[['barbor','barbers*','#F3B071',CO],['scoop','shops*','#F8CBD5',CO],['sarsif','restaurants*','#FFC61A',CO],['navarro','photographers*','#FF7A4D','#fff'],['slice','pizza places*','#FFE3B0',CO],['kringle','studios*','#CDF24E',CO]];
const WL=[['scoop_m',0],['slice_m',12],['sarsif3_m',60],['kringle2_m',30],['navarro_m',5],['barbor_m',55],['obj_m',4],['sarsif3_m',44],['scoop_m',70],['navarro_m',50],['kringle2_m',46],['barbor_m',4]],wk=a=>key(...a);
const bgc=c=>{x.fillStyle=c;x.fillRect(0,0,W,H)};
function glow(X,Y,r,c,a){const g=x.createRadialGradient(X,Y,0,X,Y,r);for(let i=0;i<=40;i++){const u=i/40;g.addColorStop(u,`rgba(${c},${a*Math.pow(1-u*u,2)})`)}x.fillStyle=g;x.fillRect(0,0,W,H)}
const sst=(X,Y,R,r,c)=>{if(R<=0)return;x.save();x.shadowColor='rgba(0,0,0,.32)';x.shadowBlur=50;x.shadowOffsetX=-16;x.shadowOffsetY=28;starAt(X,Y,R,r,c);x.restore()};
// headline lines that rise out of a mask, then leave upwards
function lines(t,L,y,z,g,a,c,e=99,sc=CO){L.forEach((l,i)=>{const u=eo(rgg(t,a+i*.09,a+.5+i*.09)),v=Math.pow(rgg(t,e+i*.04,e+.24+i*.04),3);if(u<=0||v>=1)return;const Z=fitz(l,IW,z),Y=y+i*g;rise(0,Y-z*.92,W,z*1.2,()=>word(l,M-.03*Z,Y+(1-u)*z*1.25-v*z*1.25,Z,c,{sc,sr:(1-u)*4+t*.4}))})}
function bar(t,Y,a,q,dark){rr(M,Y,IW,144,72,dark?'#fff':'#fff');x.save();x.strokeStyle='#121212';x.lineWidth=9;x.lineCap='round';x.beginPath();x.arc(M+72,Y+66,22,0,7);x.moveTo(M+89,Y+83);x.lineTo(M+104,Y+98);x.stroke();x.restore();const n=Math.floor(cl((t-a)*15,0,q.length)),s=q.slice(0,n);line(s,M+136,Y+92,60,'#121212','left',500);if(((t*2)%1)<.55)rr(M+144+tw(s,60,500),Y+38,5,68,2,CO)}
function row(Y,a,t,nm,hot,dark){const u=eo(rgg(t,a,a+.5));if(u<=0)return;x.save();x.globalAlpha=u;x.translate(0,70*(1-u));const c=dark?'rgba(255,255,255,.09)':'#E9E7E2',c2=dark?'rgba(255,255,255,.20)':'#CFCBC4';if(hot){x.save();x.shadowColor='rgba(0,0,0,.22)';x.shadowBlur=60;x.shadowOffsetY=26;rr(M,Y,IW,196,44,'#fff');x.restore();tile(M+104,Y+98,128,0,0);word(nm,M+196,Y+92,62,INK,{sr:t});line('open now. book online.',M+198,Y+150,40,'#6d6864')}else{rr(M,Y,IW,196,44,c);rr(M+40,Y+34,128,128,29,c2);line(nm,M+196,Y+92,54,dark?'rgba(255,255,255,.62)':'#8d877f','left',700);rr(M+198,Y+126,420,20,10,c2)}x.restore()}
const LG=mk(W,H);function ghostly(al,f){if(al>=.995)return f();const o=x;x=LG.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);f();x=o;x.save();x.globalAlpha=al;x.drawImage(LG,0,0);x.restore()}
// 0-4 the search
function s1(t){bgc('#0d0b0c');glow(880,300,900,'255,77,85',.50);glow(120,1700,900,'130,90,255',.45);head('#fff');
 lines(t,['they are','searching','for you*'],440,190,186,-.6,'#fff',1.95);lines(t,['and find','someone','else*'],440,190,186,2.15,'#fff');
 bar(t,930,-.35,'barber near me',1);['someone else','someone else','someone else'].forEach((n,i)=>row(1108+i*216,1.75+i*.16,t,n,0,1))}
// 4-8 the ghost, then the star
const TS=6.72;const GP=t=>{const j=t>TS?Math.exp(-(t-TS)*5)*Math.sin((t-TS)*15):0;return{x:560,y:1290+(1-eo(rgg(t,3.95,4.7)))*900-18*Math.sin(t*2)-70*Math.max(0,j),h:900,r:.025*Math.sin(t*1.8),sq:-.20*j}};
function s2(t){bgc('#0d0b0c');const f=sm(rgg(t,TS,TS+.15));glow(560,1250,1000,'255,77,85',.12+.62*f);glow(100,1700,800,'196,120,255',.15+.5*f);glow(980,300,700,'255,180,90',.55*f);head('#fff');
 lines(t,['no website?','you are','a ghost*'],440,190,186,4.1,'#fff',6.45);lines(t,['let us','fix that*'],440,190,186,6.95,'#fff');
 const fl=.26+.05*Math.sin(t*9)*Math.sin(t*5.3);ghostly(fl+(1-fl)*f,()=>gho(t,GP,{open:[f>.1?1.12:blink(t,4.9,5.9)*.8,f>.1?1.12:blink(t,4.9,5.9)*.8],look:[f>.4?0:0,f>.4?-20:26*sm(rgg(t,5.0,5.3))],shadow:0}));
 // the star falls in, turns, lands on the corner of the ghost like in the logo
 const p=rgg(t,6.1,TS);if(p>0){const e=p*p,l=t>TS?eo(rgg(t,TS,TS+.4)):0,X=1130+(560-1130)*e+l*322,Y=-200+(960+200)*e-l*80+(l>0?10*Math.sin(t*3):0);for(let i=1;i<7&&t<TS;i++){const q=Math.max(0,p-i*.035);const e2=q*q;x.globalAlpha=.28*(1-i/7);starAt(1130-570*e2,-200+1160*e2,92*(1-i*.09),q*7,'#FF9162')}x.globalAlpha=1;starAt(X,Y,96+30*Math.exp(-(t-TS)*8)*(t>TS),p*7+(t>TS?(t-TS)*1.2:0),t>TS?'#fff':CO)}
 const k=rgg(t,TS,TS+.6);if(k>0&&k<1)for(let i=0;i<12;i++){const a=i*PI/6+.2,R=120+720*eo(k);starAt(560+Math.cos(a)*R,1010+Math.sin(a)*R,(i%2?34:22)*(1-k),a+k*4,i%3?CO:'#FFCB8C')}}
// 8-10 flying through real websites
function fly(t){bgc('#0b0a0a');const cam=(t-7.6)*1500,F=900,C=[];for(let i=0;i<26;i++){const z=600+i*210-cam;if(z<90||z>3600)continue;const a=i*2.399,R=520+60*(i%3);C.push([z,Math.cos(a)*R,Math.sin(a)*R*1.45,i])}C.sort((a,b)=>b[0]-a[0]);for(const[z,X,Y,i]of C){const s=F/z,w=380*s,h=w*844/390,al=cl((3600-z)/900)*cl((z-90)/140);x.save();x.globalAlpha=al;x.translate(W/2+X*s,H/2+Y*s);x.rotate(.05*Math.sin(i*4));x.beginPath();x.roundRect(-w/2,-h/2,w,h,w*.13);x.clip();const m=IMG[wk(WL[i%12])];if(m)x.drawImage(m,-w/2,-h/2,w,h);x.fillStyle=`rgba(11,10,10,${cl((z-500)/3000)*.8})`;x.fillRect(-w/2,-h/2,w,h);x.restore()}
 const g=x.createRadialGradient(W/2,H/2,60,W/2,H/2,820);g.addColorStop(0,'rgba(11,10,10,.86)');g.addColorStop(.55,'rgba(11,10,10,.55)');g.addColorStop(1,'rgba(11,10,10,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const u=eo(rgg(t,8.0,8.5)),z=196*(1+.03*(t-8));x.save();x.globalAlpha=u;word('real',W/2,900,z,'#fff',{c:1});word('websites*',W/2,900+z*.94,z,'#fff',{c:1,sr:t*2});x.restore()}
// 10-16 one a second: full screen, then it was a phone all along
function big(m,cx,cy,w){const h=w*844/390,b=w*.034;x.save();x.shadowColor='rgba(0,0,0,.36)';x.shadowBlur=90;x.shadowOffsetY=44;rr(cx-w/2-b,cy-h/2-b,w+2*b,h+2*b,w*.17,'#0c0b0b');x.restore();x.save();x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,w*.138);x.clip();if(m)x.drawImage(m,cx-w/2,cy-h/2,w,h);x.restore()}
function one(t,i){const[n,ti,c,sc]=SX[i],q=t-10-i,u=eio(rgg(q,.04,.50));bgc(c);head(INK,`${i+1}/6`,sc);const z=fitz(ti,IW,T1);rise(0,250,W,240,()=>word(ti,M-.03*z,440+200*(1-eo(rgg(q,.18,.6))),z,INK,{sc,sr:q*2}));big(IMG[key(n+'_h',FR(window.FT,10+i,43))],W/2,960+(1190-960)*u,1240*(1-u)+596*u-14*q);}
// 16-18 pull back: every phone becomes one star
function star6(t){const q=t-16;bgc(PAPR);head(INK);const z=eo(rgg(q,-.1,1.0)),s=2.6-1.6*z,r=(1-z)*.5+.05*q;const R=505;x.save();x.shadowColor='rgba(0,0,0,.32)';x.shadowBlur=70;x.shadowOffsetY=40;starAt(W/2,970,R*s*.985,r,'#121212');x.restore();
 door(W/2,970,R*s,r,()=>{x.save();x.translate(W/2,970);x.scale(s*.82,s*.82);x.fillStyle='#121212';x.fillRect(-900,-1200,1800,2400);const w=226,h=w*844/390,g=14;for(let c=0;c<6;c++)for(let k=0;k<4;k++){const X=(c-2.5)*(w+g)-w/2,Y=(k-1.5)*(h+g)-h/2+(c%2?120:-60)+(c%2?-1:1)*q*60,m=IMG[wk(WL[(c*5+k*7)%12])];x.save();x.beginPath();x.roundRect(X,Y,w,h,28);x.clip();if(m)x.drawImage(m,X,Y,w,h);x.restore()}x.restore()});
 const v=eo(rgg(q,.45,.95));rise(0,230,W,220,()=>word('all from',W/2,396+220*(1-v),150,INK,{c:1}));rise(0,1500,W,190,()=>word('one studio*',W/2,1640+220*(1-v),150,INK,{c:1,sr:t}))}
// 18-24 what it does for you
function s5(t){const q=t-18;bgc(PAPR);sst(1110,150,330,.3+q*.15,INK);head(INK);lines(t,['get','found*'],440,T1+14,196,18.05,CO,99,INK);x.save();x.shadowColor='rgba(0,0,0,.16)';x.shadowBlur=50;x.shadowOffsetY=20;rr(M,760,IW,144,72,'#fff');x.restore();bar(t,760,17.8,'barber near me');const up=eio(rgg(t,18.75,19.2));row(944+216*up,18.2,t,'someone else',0);row(1160+216*up,18.3,t,'someone else',0);if(up>0){x.save();x.beginPath();x.rect(0,920,W,1000);x.clip();x.globalAlpha=1;const Y=1400+(944-1400)*bk(rgg(t,18.7,19.25));row(Y,18.6,t,'your business*',1);x.restore()}}
function s6(t){const q=t-20;bgc(PAPR);sst(-20,1700,360,-.2-q*.15,INK);head(INK);lines(t,['get','trusted*'],440,T1+14,196,20.05,CO,99,INK);const A=eo(rgg(t,19.85,20.6)),B=eo(rgg(t,20.0,20.8)),k=.84;browser(0,IMG[key('barbor_d',FR(window.FT,20,71))],'Barbor');turn(DB[0],W/2,1050+700*(1-A),952,BH*.952,.9*(1-A)-.10);phone(0,IMG[key('barbor_m',FR(window.FT,20.2,71))]);turn(DP[0],W-M-(PW+32)*k/2,1240+900*(1-B),(PW+32)*k,(PH+32)*k,-1.2*(1-B)+.12)}
const NT=[['new booking','today, 18:30',22.55],['new order','1 jacket, size M',22.95],['new message','"are you free tomorrow?"',23.35]];
function s7(t){const q=t-22;bgc(PAPR);sst(1110,150,330,.6+q*.15,INK);head(INK);lines(t,['get','booked*'],440,T1+14,196,22.05,CO,99,INK);const A=eo(rgg(t,21.85,22.55)),sh=NT.reduce((s,n)=>s+(t>n[2]?Math.exp(-(t-n[2])*9)*Math.sin((t-n[2])*60)*7:0),0);big(IMG[key('barbor_m',55)],W/2+sh,1330+900*(1-A),600);NT.forEach(([a,b,s],i)=>{const u=bk(rgg(t,s,s+.35));if(u<=0)return;const Y=890+i*206;at(W/2+sh*.5,Y+90,.7+.3*u,(i%2?1:-1)*.012,()=>{x.globalAlpha=cl(u*1.5);x.save();x.shadowColor='rgba(0,0,0,.34)';x.shadowBlur=60;x.shadowOffsetY=26;rr(-440,-90,880,180,46,'#fff');x.restore();tile(-346,0,116,0,0);line(a,-262,-10,56,INK,'left',700);line(b,-262,46,42,'#6d6864');starAt(380,0,30,t*1.5+i,CO);x.globalAlpha=1})})}
// 24-27 the ghost moves in
function s8(t){const q=t-24;bgc('#0d0b0c');glow(860,360,950,'255,77,85',.85);glow(120,1640,950,'196,120,255',.75);head('#fff');lines(t,['yours','is next*'],440,T1+14,200,24.05,'#fff');
 const GR=t=>{const a=t-24.55,u=a<0?0:1-Math.exp(-6.5*a)*Math.cos(9*a);return{x:480,y:760-385*u+8*Math.sin(t*3),h:450,r:.02*Math.sin(t*2)}};const A=eo(rgg(t,23.85,24.6));browser(0,null,'your website',()=>{x.fillStyle=PAPR;x.fillRect(0,52,BW,625);gho(t,GR,{open:[blink(t,25.3,26.3),blink(t,25.3,26.3)],look:[0,-26*sm(rgg(t,25.0,25.2))]});starAt(705,185,50*bk(rgg(t,24.95,25.35)),t*.6,INK)});turn(DB[0],W/2,1060+800*(1-A),952,BH*.952,.8*(1-A)-.03*Math.sin(q*1.4));
 const v=eo(rgg(t,25.4,25.9));x.save();x.globalAlpha=v;line('websites. online shops. SEO. branding.',W/2,1500+30*(1-v),46,'rgba(255,255,255,.88)','center');x.restore()}
const pop=(t,a,A,B,X=W/2,Y=960,c=CO)=>{const u=rgg(t,a-.3,a+.24);if(u<1)A(t);if(u>0){starAt(X,Y,grow(u,26)*1.12,u*1.5,c);door(X,Y,grow(Math.max(0,u-.05)/.95,26),u*1.5,()=>B(t))}};
const wipe=(t,a,A,B)=>{const u=eio(rgg(t,a-.26,a+.24));if(u<1){x.save();x.translate(0,-W*.6*u);A(t);x.restore()}if(u>0){x.save();x.translate(0,H*(1-u));x.beginPath();x.rect(0,0,W,H);x.clip();B(t);x.restore()}};

// ---- the edit. every scene of the 30 s film is replayed through a speed curve [new time, film time]
const RAMP=[[0,0],[1.5,1.72],[2.75,3.5],[2.751,4.2],[3.55,5.75],[4,6.72],[4.22,6.87],[4.75,7.7],[5.25,8.2],[5.7,8.9],[6,9.9],[6.001,15.5],[9.483,15.98],[9.484,16.08],[10.2,16.95],[10.7,17.7],[11.24,18.24],[11.8,18.78],[12.35,19.5],[12.7,19.62]];
const MP=(L,t)=>{if(t<=L[0][0])return L[0][1]+t-L[0][0];for(let i=1;i<L.length;i++)if(t<=L[i][0])return mix(L[i-1][1],L[i][1],(t-L[i-1][0])/(L[i][0]-L[i-1][0]));const e=L[L.length-1];return e[1]+(t-e[0])};
const R=t=>MP(RAMP,t),R6=t=>MP([[12.3,19.82],[12.7,20.4],[13.2,21.2],[13.7,21.6]],t),R7=t=>MP([[13.3,21.9],[13.55,22.3],[13.75,22.55],[14,22.95],[14.25,23.35],[15.3,24.0]],t);
// montage: the word never moves, only the world behind it. cuts get shorter
const CU=[6,6.75,7.5,8,8.5,9,9.5],h=1/60;let FN=0;
window.need=async t=>{FN=t;const L=[];if(t>4.8&&t<6.1||t>9.3&&t<11.4)WL.forEach(a=>L.push(wk(a)));SX.forEach((s,i)=>{if(t>CU[i]-.25&&t<CU[i+1]+.25)L.push(key(s[0]+'_h',FM(t,i)))});if(t>12.2&&t<13.8)L.push(key('barbor_d',FR(R6(t),20,71)),key('barbor_m',FR(R6(t),20.2,71)));if(t>13.2&&t<15.4)L.push(key('barbor_m',55));await want(L)};
const FM=(t,i)=>Math.floor(cl(4+(t-CU[i]+.2)*44,0,43));
const punch=(t,q,a=.09,d=8)=>(q=(Math.round(q*30)-.5)/30,t<q?0:a*Math.exp(-(t-q)*d)),cam=(s,dx,dy,r,f,cx=W/2,cy=H/2)=>{x.save();x.translate(cx+dx,cy+dy);x.rotate(r);x.scale(s,s);x.translate(-cx,-cy);f();x.restore()};
const shake=(t,q,a)=>(q-=h,t<q)?[0,0]:[a*Math.exp(-(t-q)*8)*Math.sin((t-q)*71),a*Math.exp(-(t-q)*8)*Math.cos((t-q)*57)];
function shot(t,i){const[n,ti,c,sc]=SX[i],q=t-CU[i],m=IMG[key(n+'_h',FM(FN,i))],k=[[0,1330,820,-.05],[0,1330,820,.05],[0,1300,770,0],[0,1390,830,-.06],[0,1300,770,.07],[0,1330,820,0]][i];bgc(c);
 at(W/2,560+k[2]*1.116,1+punch(t,CU[i],.08,9)+.02*Math.max(0,q),k[3]*(1+.5*q),()=>big(m,0,0,k[2]));
 const z=fitz(ti,IW,190);at(W/2,400,1+punch(t,CU[i],.05,12),0,()=>word(ti,M-.03*z-W/2,20,z,INK,{sc,sr:q*3}));head(INK,`${i+1}/6`,sc)}
const push=(t,c,A,B,vx,vy,d=.13)=>{const u=io(rg(t,c-d,c+d));if(u<1){x.save();x.translate(-vx*W*u,-vy*H*u);A(t);x.restore()}if(u>0){x.save();x.translate(vx*W*(1-u),vy*H*(1-u));x.beginPath();x.rect(0,0,W,H);x.clip();B(t);x.restore()}};
const DIR=[0,[1,0],[0,1],[-1,0],[0,-1],[1,0]];
function mont(t){let i=0;while(i<5&&t>=CU[i+1]-.13)i++;if(i&&t<CU[i]+.13)push(t,CU[i],t=>shot(t,i-1),t=>shot(t,i),...DIR[i]);else shot(t,i)}
const A1=t=>{const b=punch(t,1.5,.07)+punch(t,1.7,.03)+punch(t,1.85,.03),z=.05*sm(rg(t,0,1.5));cam(1+(t<1.5-h?z:.0)+b,0,0,0,()=>s1(R(t)),W/2,t<1.5-h?1000:700)};
const A2=t=>{const[a,b]=shake(t,4,34),z=.05*i3(rg(t,2.75,4));cam(1.0+z*(t<4?1:Math.exp(-(t-4)*5))+punch(t,2.75+h,.10)+punch(t,4,.13,5),a,b,0,()=>s2(R(t)),560,1150);const f=t<4-h?0:Math.exp(-(t-4+h)*16)*.75;if(f>.01){x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(560,1000,0,560,1000,1300);g.addColorStop(0,`rgba(255,236,220,${f})`);g.addColorStop(.35,`rgba(255,120,100,${f*.9})`);g.addColorStop(1,'rgba(255,77,85,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}};
const A3=t=>{const u=i3(rg(t,5.6,6));cam(1+.9*u,0,0,.10*u,()=>fly(R(t)))};
const A5=t=>cam(1+punch(t,11.78,.05),0,0,0,()=>s5(R(t)),W/2,1040),A6=t=>{window.FT=R6(FN);cam(1+punch(t,12.6,.05),0,0,0,()=>s6(R6(t)))},A7=t=>{const b=[13.75,14,14.25].reduce((s,q)=>s+punch(t,q,.035,11),0);cam(1+b,0,0,0,()=>s7(R7(t)))};
const pop2=(t,a,A,B,X,Y,c)=>{const u=rgg(t,a-.3,a+.24);if(u<1)A(t);if(u>0){starAt(X,Y,grow(u,26)*1.12,u*1.5,c);door(X,Y,grow(Math.max(0,u-.05)/.95,26),u*1.5,()=>B(t))}};
const END=t=>endcard(t,14.9);
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 if(t<2.75)A1(t);else if(t<5.5)pop2(t,5.05,A2,A3,889,880,'#fff');else if(t<6-h)A3(t);else if(t<9.5-h)mont(t);else if(t<11.3)pop2(t,11,t=>star6(R(t)),A5,W/2+width('one studio*',150)/2-32,1612,CO);
 else if(t<12.9)push(t,12.5,A5,A6,1,0,.17);else if(t<14.6)push(t,13.5,A6,A7,0,1,.17);else if(t<15.4)pop2(t,15,A7,END,W/2,960,CO);else{END(t);const u=rgg(t,16.6,17);if(u>0){starAt(W/2,650,grow(u,30)*1.12,u*1.5,CO);door(W/2,650,grow(u,28),u*1.5,()=>A1(t-17))}}}
const FAST=[[1.4,1.8],[2.7,3],[3.4,4.6],[4.7,6],[10.6,11.4],[12.3,12.8],[13.3,13.8],[14.6,15.5],[16.6,17],...CU.map(c=>[c-.18,c+.18])];const SUB=t=>FAST.some(w=>t>=w[0]&&t<=w[1])?14:7;
