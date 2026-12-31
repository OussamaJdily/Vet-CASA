const DUR=17,PR=[['barbor','barbershop*','Barbor','online booking','#F3B071'],['scoop','fashion store*','Scoop','online shop','#F8CBD5'],['sarsif3','fast food*','Sarsif Food','order online','#FFC61A'],['navarro','photographer*','Carter Studio','portfolio','#FF7A4D'],['slice','pizza place*','Slice Town','reservations','#FFE3B0'],['kringle2','creative studio*','Kringle','projects','#CDF24E']];
const WALL=[['scoop_m',0],['slice_m',12],['sarsif3_m',60],['kringle_m',60],['navarro_m',5],['barbor_m',55],['obj_m',4],['sarsif3_m',44],['scoop_m',70],['navarro_m',50],['kringle_m',12],['barbor_m',4]],wk=([n,i])=>key(n,i);
const S0=i=>2+2*i,fi=(t,i)=>Math.floor(cl((t-S0(i)+.25)*30,0,i==5?49:71)+1e-6);
window.need=async t=>{const L=[];if(t<2.8||t>13.4)WALL.forEach(w=>L.push(wk(w)));for(let i=0;i<6;i++)if(t>S0(i)-.7&&t<S0(i)+2.8){const f=fi(t,i);L.push(key(PR[i][0]+'_d',f),key(PR[i][0]+'_m',f))}await want(L)};
function wall(t){x.fillStyle='#121212';x.fillRect(0,0,W,H);const pw=344,ph=pw*844/390,g=24;for(let c=0;c<3;c++){const H4=4*(ph+g),v=(c==1?-1:1)*170,o=(((t*v+c*260)%H4)+H4)%H4;for(let r=0;r<4;r++)for(const e of[0,-H4]){const Y=o+r*(ph+g)+e;if(Y<H&&Y>-ph){const m=IMG[wk(WALL[c*4+r])];x.save();x.beginPath();x.roundRect(c*(pw+g),Y,pw,ph,44);x.clip();if(m)x.drawImage(m,c*(pw+g),Y,pw,ph);x.restore()}}}}
const OP=t=>455*(1+.03*Math.sin(t*2.2))+0;
function hook(t){x.fillStyle=PAPR;x.fillRect(0,0,W,H);head(INK);
 const g=eio(rgg(t,1.1,1.95)),R=OP(t)*(1+.25*g),r=.10*Math.sin(t*1.6)+g*.5;
 const z=T2,u=eo(rgg(t,.35,.8));word('real websites',W/2,404,z,INK,{c:1});rise(0,1400,W,210,()=>word('real work*',W/2,1545+200*(1-u),z,INK,{c:1,sr:(1-u)*3+t}))
 x.save();x.shadowColor='rgba(0,0,0,.30)';x.shadowBlur=70;x.shadowOffsetY=40;starAt(W/2,960,R*.985,r,'#121212');x.restore();door(W/2,960,R,r,()=>wall(t+3));}
const TX=i=>{const s=PR[i][1],z=fitz(s,IW,T2);return[z,M]};const TY=404;
function show(i,t){const[n,ti,nm,ft,co]=PR[i],q=t-S0(i);x.fillStyle=co;x.fillRect(0,0,W,H);const dk=n=='navarro'?'#fff':CO;head(INK,`${i+1}/6`,dk);const[z]=TX(i),u=k=>eo(rgg(q,-.2+k,.4+k));
 rise(30,250,1050,206,()=>word(ti,M,TY+190*(1-u(0)),z,INK,{sc:dk,sr:(1-u(.05))*4+q*.5}));rise(30,450,1050,80,()=>{const Y=505+80*(1-u(.06));line(nm,M,Y,T3,INK,'left',700);line(ft,M+tw(nm,T3)+34,Y,T3,'rgba(18,18,18,.66)')});
 const f=fi(window.FT,i),sg=i%2?-1:1,A=eo(rgg(q,-.25,.75)),B=eo(rgg(q,-.12,.88)),d=cl(q,0,2);
 browser(0,IMG[key(n+'_d',f)],nm);phone(0,IMG[key(n+'_m',f)]);
 turn(DB[0],W/2,912+420*(1-A)-8*d,952,BH*.952,sg*(1.15*(1-A)-.16+.10*d));
 const pw=PW+32,ph=PH+32,k=.93;turn(DP[0],W-M-pw*k/2+4,1165+900*(1-B)-16*d,pw*k,ph*k,-sg*(1.5*(1-B))+(.20-.13*d)*-1,.012);
 const b=bk(rgg(q,.25,.6));at(M+212,1470,Math.max(.001,b),0,()=>{rr(-212,-62,424,124,62,INK);x.save();x.font='700 58px SG';x.letterSpacing='-2.4px';x.textAlign='center';x.fillStyle='#fff';x.fillText('comment SITE',0,19);x.restore()});line('want one like this?',M+6,1376,T4,INK,'left',500)}
function end(t){const q=t-14,co=PAPR;x.fillStyle=co;x.fillRect(0,0,W,H);head(INK);const u=k=>eo(rgg(q,-.15+k,.5+k));rise(20,250,1060,212,()=>word('yours is',M-8,426+220*(1-u(0)),T1,INK));rise(20,462,1060,212,()=>word('next*',M-8,612+220*(1-u(.08)),T1,INK,{sr:q*1.2}));
 const L=[4,1,5,2,8,3,6],w=300,h=(PH+32)*w/(PW+32);L.forEach((k,i)=>{const X=W/2+(i-2.1)*336-q*150;if(X<-300||X>1400)return;const a=eo(rgg(q,.05+i*.05,.75+i*.05));phone(1,IMG[wk(WALL[k])]);turn(DP[1],X,1035+900*(1-a),w,h,cl((X-540)/540,-1.4,1.4)*.42,0,.22)});
 pill('comment SITE',W/2,1508,164,CO,'#fff',bk(rgg(q,.5,.95))*beat(t))}
// the star at the end of each title opens onto the next site
const P=[[0,t=>hook(t)],...PR.map((_,i)=>[S0(i),t=>show(i,t)]),[14,t=>end(t)]];
function from(i){if(i==1)return[W/2,960,560];const[z]=TX(i-2),w=tw(PR[i-2][1].slice(0,-1),z);return[M+w+.25*z,TY-.185*z,SR_*z]}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';let c=0;for(let i=0;i<P.length;i++)if(t>=P[i][0]+.12)c=i;P[c][1](t);
 if(c+1<P.length){const s=P[c+1][0],a=s-(c?.34:.18),u=rgg(t,a,s+.12);if(u>0){const[X,Y,r]=from(c+1);if(c)starAt(X,Y,grow(u,r)*1.1,u*1.4,CO);door(X,Y,grow(c?Math.max(0,u-.05)/.95:u,r),u*1.4,()=>P[c+1][1](t))}}}
const SUB=t=>{for(let i=0;i<7;i++){const s=2+2*i;if(t>s-.36&&t<s+.7)return 14}return 5};
