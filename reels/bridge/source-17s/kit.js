// studio kit: one type scale, one grid, one full stop. shared by all four films
const M=64,IW=W-2*M,T1=196,T2=150,T3=54,T4=42,PAPR='#ECE9E2';
// the brand's full stop is a square pixel
const STAR=new Path2D();STAR.roundRect(-72,-72,144,144,16);
const eo=u=>1-Math.pow(1-cl(u),4),eio=u=>{u=cl(u);return u<.5?8*u*u*u*u:1-Math.pow(-2*u+2,4)/2},rgg=(t,a,b)=>cl((t-a)/(b-a)),bk=u=>{u=cl(u)-1;return 1+2.4*u*u*u+1.4*u*u};
x.imageSmoothingQuality='high';
const starAt=(X,Y,R,r,c)=>{if(R<=0)return;x.save();x.translate(X,Y);x.rotate(r);x.scale(R/100,R/100);x.fillStyle=c;x.fill(STAR);x.restore()};
const tw=(s,z,w=700)=>{x.save();x.font=`${z}px ${w==700?'H9':'H7'}`;x.letterSpacing=-.03*z+'px';const v=x.measureText(s).width;x.restore();return v};
// text; a trailing * is the star, sitting on the baseline
const SR_=.205,adv=z=>.46*z;const width=(s,z)=>s.endsWith('*')?tw(s.slice(0,-1),z)+adv(z):tw(s,z);
function word(s,X,Y,z,c,o={}){const st=s.endsWith('*'),b=st?s.slice(0,-1):s;if(o.c)X-=width(s,z)/2;x.save();x.font=`${z}px H9`;x.letterSpacing=-.03*z+'px';x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle=c;x.fillText(b,X,Y);x.restore();const w=tw(b,z);const P=[X+w+.25*z,Y-.185*z,SR_*z];if(st&&!o.nostar)starAt(P[0],P[1],P[2]*(o.sk??1),o.sr||0,o.sc||CO);return P}
const line=(s,X,Y,z,c,al='left',w=500)=>{x.save();x.font=`${z}px ${w==700?'H9':'H7'}`;x.letterSpacing=-.03*z+'px';x.textAlign=al;x.textBaseline='alphabetic';x.fillStyle=c;x.fillText(s,X,Y);x.restore()};
const rise=(X,Y,w,h,f)=>{x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();f();x.restore()};
const fitz=(s,w,max)=>Math.min(max,w/width(s,100)*100);
const pill=(s,X,Y,h,bg,fg,k=1)=>{if(k<=0)return;const z=h*.5,w=tw(s,z)+h*.95;at(X,Y,k,0,()=>{rr(-w/2,-h/2,w,h,h/2,bg);x.save();x.font=`${z}px H9`;x.letterSpacing=-.03*z+'px';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=fg;x.fillText(s,-.02*z,z*.33);x.restore()})};
// ---- pictures
const IMG={};const key=(n,i)=>`f/${n}/${String(i).padStart(3,'0')}.jpg`,load=async k=>{if(IMG[k])return;const m=new Image();m.src=k;await m.decode();IMG[k]=m};
async function want(L){L=[...new Set([...L])];if(Object.keys(IMG).length>70)for(const k in IMG)if(!L.includes(k))delete IMG[k];await Promise.all(L.map(load))}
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
