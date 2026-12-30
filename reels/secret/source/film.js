const DUR=18,F=(t,a,m=71,z=0)=>Math.floor(cl(z+(t-a)*30,0,m));
window.need=async t=>{const L=[];if(t<4)L.push(key('barbor_m',4));if(t>7&&t<12){L.push(key('scoop_m',F(t,8.6)),key('obj_m',F(t,8.9,40)),key('sarsif3_m',F(t,9.2)))}if(t>12.6&&t<16)L.push(key('kringle2_d',F(t,13.6,49)),key('barbor_m',F(t,13.8)));await want(L)};
// small line: letters climb in one by one
function typed(t,s,X,Y,z,a,c,al='l'){x.save();x.font=`500 ${z}px SG`;x.letterSpacing=-.03*z+'px';const w=x.measureText(s).width,x0=al=='c'?X-w/2:X;x.textBaseline='alphabetic';x.fillStyle=c;for(let i=0;i<s.length;i++){const u=eo(rgg(t,a+i*.024,a+i*.024+.26));if(u<=0)break;const dx=x.measureText(s.slice(0,i)).width;x.globalAlpha=u;x.save();x.translate(x0+dx,Y-(1-u)*26);x.rotate((1-u)*.35);x.fillText(s[i],0,0);x.restore()}x.restore()}
// big words out of a blur; a trailing star spins into place
function big(t,L,a,c,st=.15,sc=INK){let k=0;for(const[s,X,Y,z]of L){let dx=0;for(const w of s.split(' ')){const u=eo(rgg(t,a+k*st,a+k*st+.34));if(u>0){x.save();x.globalAlpha=u;if(u<.985)x.filter=`blur(${(1-u)*22}px)`;word(w,X+dx,Y-(1-u)*30,z,c,{sc,sr:(1-u)*3+t*.4,sk:bk(rgg(t,a+k*st+.1,a+k*st+.5))});x.restore()}dx+=tw(w+' ',z);k++}}}
const star=(X,Y,R,r,c,b=0,sh=1)=>{if(R<=0)return;x.save();if(b)x.filter=`blur(${b}px)`;x.translate(X,Y);x.rotate(r);x.scale(R/100,R/100);if(sh){x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=40;x.shadowOffsetX=-18;x.shadowOffsetY=26}x.fillStyle=c;x.fill(STAR);x.restore()};
const corners=(t,a,c,b,k=1)=>{const u=eo(rgg(t,a,a+.6)),q=t-a;star(1130+500*(1-u),130-300*(1-u),430*k,.35+q*.16,c,b,!b);star(-40-500*(1-u),1800+300*(1-u),430*k,-.3-q*.14,c,b,!b)};
const paper=()=>{x.fillStyle=PAPR;x.fillRect(0,0,W,H)};
const G1=t=>{const u=eo(rgg(t,-.45,.8));return{x:735-10*Math.sin(t),y:2380-745*u-22*t,h:1120,r:-.04+.02*Math.sin(t*1.7)}};
function s1(t){paper();head(INK);typed(t,'here is the website secret',M,372,T3,-.55,INK);big(t,[['no one',M-8,564,204],['tells',M-8,744,204],['you*',M-8,924,204]],.95,CO,.2);
 gho(t,G1,{open:[blink(t,.9,2.2),blink(t,.9,2.2)],look:[0,t>1.1?-40*sm(rgg(t,1.1,1.35)):0]})}
const GL=mk(W,H);
function s2(t){paper();corners(t,3,INK,0);head(INK);typed(t,'a website without a plan',M,372,T3,3.1,INK);big(t,[['is just',M-6,556,T1],['a pretty',M-6,732,T1],['ghost*',M-6,908,T1]],4.0,CO,.17);
 const f=sm(rgg(t,5.0,5.8)),o0=x;if(f>0){x=GL.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H)}gho(t,t=>({x:610,y:1310+(1-eo(rgg(t,2.95,3.6)))*900-20*Math.sin(t*2.2),h:640,r:.03*Math.sin(t*2)}),{open:[blink(t,3.7,4.6),blink(t,3.7,4.6)],look:[0,t>4.1?-24*sm(rgg(t,4.1,4.4)):0]});if(f>0){x=o0;x.save();x.globalAlpha=1-.8*f;x.drawImage(GL,0,0);x.restore()}}
function night(t,a,l1,l2){x.fillStyle='#0b0a0a';x.fillRect(0,0,W,H);corners(t,a-.35,'#C93A44',34,1.25);head('#fff');typed(t,l1,W/2,850,76,a+.02,'#fff','c');x.save();x.shadowColor='rgba(255,77,85,.75)';x.shadowBlur=46;const z=fitz(l2,IW,T1);let k=0,X=W/2-width(l2,z)/2;for(const wd of l2.split(' ')){const u=eo(rgg(t,a+.5+k*.15,a+.85+k*.15));x.globalAlpha=u;word(wd,X,1030-24*(1-u),z,CO,{sc:'#fff',sr:(1-u)*3,sk:u});X+=tw(wd+' ',z);k++}x.restore()}
// three real shops on three phones, spreading like a hand of cards
function s4(t){paper();const u=eo(rgg(t,7.5,8.1));star(1130+400*(1-u),150,380,.3+(t-7.5)*.16,INK);head(INK);typed(t,'every page should either',M,372,T3,7.65,INK);big(t,[['get you',M-6,556,T1],['found*',M-6,732,T1]],8.5,CO,.2);
 const T=window.FT,op=eo(rgg(t,9.0,9.9)),en=eo(rgg(t,7.55,8.35)),pw=PW+32,ph=PH+32,k=.76,sw=.03*Math.sin((t-7.5)*1.4);
 for(const[n,a,d]of[['obj_m',F(T,8.9,40),-1],['sarsif3_m',F(T,9.2),1],['scoop_m',F(T,8.6),0]]){phone(d?0:1,IMG[key(n,a)]);turn(DP[d?0:1],W/2+d*300*op+1100*(1-en),1180+(d?56*op:0),pw*k*(d?.92:1),ph*k*(d?.92:1),-d*.42*op+(d?0:sw*3),d*.07*op+sw,.30)}
 const v=bk(rgg(t,9.9,10.35));if(v>0)at(W/2,1580,v,0,()=>{rr(-330,-62,660,124,62,INK);x.save();x.font='700 56px SG';x.letterSpacing='-2.2px';x.textAlign='center';x.fillStyle='#fff';x.fillText('or make them trust you',-2,18);x.restore()})}
function s6(t){paper();const u0=eo(rgg(t,13,13.6));star(1130+400*(1-u0),150,380,.3+(t-13)*.16,INK);head(INK);typed(t,'does your website do',M,372,T3,13.1,INK);big(t,[['all of',M-6,556,T1],['the three?',M-6,732,fitz('the three?',IW,T1)]],13.7,CO,.15);
 gho(t,t=>{const u=eo(rgg(t,13.05,13.75));return{x:300,y:975+1000*(1-u)-12*Math.sin(t*3),h:480,r:-.05}},{open:[blink(t,14.1,15.2),blink(t,14.1,15.2)],look:[0,14+(t>14.9?-34*sm(rgg(t,14.9,15.1)):0)]});
 const A=eo(rgg(t,13.15,13.9)),B=eo(rgg(t,13.35,14.1));browser(0,IMG[key('kringle2_d',F(window.FT,13.6,49))],'Kringle');turn(DB[0],W/2-1000*(1-A),1300,952,BH*.952,-.9*(1-A)-.06);phone(0,IMG[key('barbor_m',F(window.FT,13.8))]);const k=.70;turn(DP[0],W-M-(PW+32)*k/2+900*(1-B),1310,(PW+32)*k,(PH+32)*k,1.2*(1-B)+.10);
 const v=bk(rgg(t,14.2,14.6));star(640,880-14*Math.sin(t*2.4),74*v,(1-v)*3,INK)}
const push=(t,a,A,B)=>{const u=eio(rgg(t,a-.28,a+.28));if(u<1){x.save();x.translate(-W*u*.9,0);A(t);x.restore()}if(u>0){x.save();x.translate(W*(1-u),0);x.beginPath();x.rect(0,0,W,H);x.clip();B(t);x.restore()}};
const pop=(t,a,A,B,X=W/2,Y=960)=>{const u=rgg(t,a-.3,a+.26);if(u<1)A(t);if(u>0){starAt(X,Y,grow(u,26)*1.12,u*1.5,CO);door(X,Y,grow(Math.max(0,u-.05)/.95,26),u*1.5,()=>B(t))}};
const n1=t=>night(t,6,'and pretty','does not sell*'),n2=t=>night(t,11.5,'or turn a visit','into a sale*');
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';if(t<4.5)push(t,3,s1,s2);else if(t<6.8)pop(t,6,s2,n1,M-6+tw('ghost',T1)+.25*T1,908-.185*T1);else if(t<9)pop(t,7.5,n1,s4);else if(t<12.2)pop(t,11.5,s4,n2,M-6+tw('found',T1)+.25*T1,732-.185*T1);else if(t<14.4)pop(t,13,n2,s6);else pop(t,15.5,s6,t=>endcard(t,15.4),640,880)}
const CUT=[3,6,7.5,11.5,13,15.5];const SUB=t=>CUT.some(c=>Math.abs(t-c)<.36)?16:t<1||[1,4,8.5,13.7].some(c=>t>c&&t<c+1)?8:5;
