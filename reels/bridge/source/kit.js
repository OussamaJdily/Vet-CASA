// studio kit: one type scale, one grid, one full stop (the star of the logo). shared by all four films
const M=64,IW=W-2*M,T1=196,T2=150,T3=54,T4=42,PAPR='#F4F3EF';
const STAR=new Path2D('M0-100C5-100 8-95 11-86C22-45 45-22 86-11C95-8 100-5 100 0C100 5 95 8 86 11C45 22 22 45 11 86C8 95 5 100 0 100C-5 100-8 95-11 86C-22 45-45 22-86 11C-95 8-100 5-100 0C-100-5-95-8-86-11C-45-22-22-45-11-86C-8-95-5-100 0-100Z');
const eo=u=>1-Math.pow(1-cl(u),4),eio=u=>{u=cl(u);return u<.5?8*u*u*u*u:1-Math.pow(-2*u+2,4)/2},rgg=(t,a,b)=>cl((t-a)/(b-a)),bk=u=>{u=cl(u)-1;return 1+2.4*u*u*u+1.4*u*u};
x.imageSmoothingQuality='high';
const starAt=(X,Y,R,r,c)=>{if(R<=0)return;x.save();x.translate(X,Y);x.rotate(r);x.scale(R/100,R/100);x.fillStyle=c;x.fill(STAR);x.restore()};
const tw=(s,z,w=700)=>{x.save();x.font=`${w} ${z}px SG`;x.letterSpacing=(w==700?-.05:-.03)*z+'px';const v=x.measureText(s).width;x.restore();return v};
// text; a trailing * is the star, sitting on the baseline
const SR_=.205,adv=z=>.46*z;const width=(s,z)=>s.endsWith('*')?tw(s.slice(0,-1),z)+adv(z):tw(s,z);
function word(s,X,Y,z,c,o={}){const st=s.endsWith('*'),b=st?s.slice(0,-1):s;if(o.c)X-=width(s,z)/2;x.save();x.font=`700 ${z}px SG`;x.letterSpacing=-.05*z+'px';x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle=c;x.fillText(b,X,Y);x.restore();const w=tw(b,z);const P=[X+w+.25*z,Y-.185*z,SR_*z];if(st&&!o.nostar)starAt(P[0],P[1],P[2]*(o.sk??1),o.sr||0,o.sc||CO);return P}
const line=(s,X,Y,z,c,al='left',w=500)=>{x.save();x.font=`${w} ${z}px SG`;x.letterSpacing=-.03*z+'px';x.textAlign=al;x.textBaseline='alphabetic';x.fillStyle=c;x.fillText(s,X,Y);x.restore()};
const rise=(X,Y,w,h,f)=>{x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();f();x.restore()};
const fitz=(s,w,max)=>Math.min(max,w/width(s,100)*100);
const pill=(s,X,Y,h,bg,fg,k=1)=>{if(k<=0)return;const z=h*.5,w=tw(s,z)+h*.95;at(X,Y,k,0,()=>{rr(-w/2,-h/2,w,h,h/2,bg);x.save();x.font=`700 ${z}px SG`;x.letterSpacing=-.04*z+'px';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=fg;x.fillText(s,-.02*z,z*.33);x.restore()})};
// ---- pictures
const IMG={};const key=(n,i)=>`f/${n}/${String(i).padStart(3,'0')}.jpg`,load=async k=>{if(IMG[k])return;const m=new Image();m.src=k;await m.decode();IMG[k]=m};
async function want(L){L=[...new Set(['logosq.png',...L])];if(Object.keys(IMG).length>70)for(const k in IMG)if(!L.includes(k))delete IMG[k];await Promise.all(L.map(load))}
const CR=.2015;function tile(X,Y,s,r=0,sh=1){if(s<=1)return;x.save();x.translate(X,Y);x.rotate(r);if(sh){x.shadowColor='rgba(0,0,0,.34)';x.shadowBlur=s*.14;x.shadowOffsetY=s*.07}x.beginPath();x.roundRect(-s/2,-s/2,s,s,s*.225);x.fillStyle='#151515';x.fill();x.shadowColor='transparent';x.clip();const m=IMG['logosq.png'];if(m)x.drawImage(m,2048*CR,2048*CR,2048*(1-2*CR),2048*(1-2*CR),-s/2,-s/2,s,s);x.restore()}
// header: the logo and the name, always same place and size
const head=(c,n,sc)=>{tile(M+42,176,84,0,0);word('oussama jdily studio*',M+104,192,46,c,{sc});if(n)line(n,W-M,192,T4,c,'right')};
// ---- devices drawn flat once, then turned in space
const BW=1000,BH=677,PW=440,PH=Math.round(PW*844/390);const mkd=(w,h)=>{const c=mk(w*1.5,h*1.5);return c};const DB=[mkd(BW,BH),mkd(BW,BH)],DP=[mkd(PW+32,PH+32),mkd(PW+32,PH+32)];
const into=(c,f)=>{const o=x;x=c.getContext('2d');x.imageSmoothingQuality='high';x.setTransform(1.5,0,0,1.5,0,0);x.clearRect(0,0,c.width,c.height);f();x=o;return c};
const browser=(k,m,name,draw)=>into(DB[k],()=>{x.save();x.beginPath();x.roundRect(0,0,BW,BH,28);x.clip();x.fillStyle='#fff';x.fillRect(0,0,BW,BH);for(let i=0;i<3;i++)circ(34+i*27,26,8,['#FF4D55','#FFC23C','#3CCB6B'][i]);rr(BW/2-170,10,340,32,16,'#EFEEEB');line(name,BW/2,33,22,'#5d5955','center');if(m)x.drawImage(m,0,52,BW,625);if(draw)draw();x.restore()});
const phone=(k,m)=>into(DP[k],()=>{rr(0,0,PW+32,PH+32,76,'#0c0b0b');x.save();x.beginPath();x.roundRect(16,16,PW,PH,61);x.clip();if(m)x.drawImage(m,16,16,PW,PH);x.restore()});
function turn(c,cx,cy,w,h,ry,rz=0,sh=.34){const D=2400,co=Math.cos(ry),si=Math.sin(ry),pj=u=>{const s=D/(D+u*si);return[u*co*s,s]};if(Math.abs(co)<.03)return;x.save();x.translate(cx,cy);x.rotate(rz);const a=pj(-w/2),b=pj(w/2),r=Math.min(w,h)*.05;if(sh){x.save();x.shadowColor=`rgba(0,0,0,${sh})`;x.shadowBlur=80;x.shadowOffsetY=46;x.shadowOffsetX=0;x.beginPath();x.moveTo(a[0]+r,-h/2*a[1]+r);x.lineTo(b[0]-r,-h/2*b[1]+r);x.lineTo(b[0]-r,h/2*b[1]-r);x.lineTo(a[0]+r,h/2*a[1]-r);x.closePath();x.fillStyle='#111';x.fill();x.restore()}
 if(Math.abs(ry)<.002)x.drawImage(c,-w/2,-h/2,w,h);else{const n=Math.ceil(w/3);let p=pj(-w/2);for(let i=0;i<n;i++){const q=pj(-w/2+w*(i+1)/n),s=(p[1]+q[1])/2;x.drawImage(c,c.width*i/n,0,c.width/n,c.height,p[0],-h/2*s,q[0]-p[0]+(i<n-1?.7:0),h*s);p=q}}x.restore()}
// the star opens like a door: f is drawn inside a growing star
function door(X,Y,R,r,f){if(R<=0)return;x.save();x.translate(X,Y);x.rotate(r);x.scale(R/100,R/100);x.clip(STAR);x.setTransform(1,0,0,1,0,0);f();x.restore()}
const RMAX=9500,grow=(u,r0)=>r0*Math.pow(RMAX/r0,u<.0?0:u*u*(1.6-.6*u));
// ghost like in the logo, looking left
skin('sun','#fff',[[330,430,80,150,'#FFD3DC'],[720,330,70,120,'#FFE3EE'],[235,700,95,160,'#FF86A8'],[365,680,82,170,'#FF4D55'],[490,660,74,170,'#FF9162'],[600,640,72,180,'#FFCB8C'],[705,620,68,190,'#FFA3BC'],[810,620,80,220,'#C492FF']],54,[[540,215,270,120,'#fff',1],[505,885,210,48,'#fff',.75]],50);
const gho=(t,G,o)=>{const p=G(t);x.save();x.translate(2*p.x,0);x.scale(-1,1);ghost(t,G,{skin:'sun',shadow:.2,lag:.8,wv:.6,look:[0,0],...o});x.restore()};
// closing card, the same in every film
const beat=t=>{const f=((t%.5)+.5)%.5;return 1+.03*Math.exp(-f*8)*Math.min(1,f/.07)};
function endcard(t,a,bg=PAPR){x.fillStyle=bg;x.fillRect(0,0,W,H);const u=eo(rgg(t,a+.05,a+.65)),v=eo(rgg(t,a+.3,a+.8)),w=eo(rgg(t,a+.5,a+.95)),b=bk(rgg(t,a+.7,a+1.1));
 const q=t-a;for(const[X,Y,R,s]of[[1000,330,150,.12],[70,1560,210,-.1]])starAt(X,Y,R*u,s*q+.2,CO);tile(W/2,650,420*u,(1-u)*-.5);const z=fitz('oussama jdily studio*',IW,200);rise(0,940,W,150,()=>word('oussama jdily studio*',W/2,1050+140*(1-v),z,INK,{c:1,sr:(1-v)*3}));x.save();x.globalAlpha=w;line('websites. online shops. SEO. branding.',W/2,1140+30*(1-w),46,'#4a4847','center');x.restore();pill('comment SITE',W/2,1330,164,CO,'#fff',b*beat(t))}
