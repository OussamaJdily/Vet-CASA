skin('sun','#fff',[[330,430,80,150,'#FFD3DC'],[720,330,70,120,'#FFE3EE'],[235,700,95,160,'#FF86A8'],[365,680,82,170,'#FF4D55'],[490,660,74,170,'#FF9162'],[600,640,72,180,'#FFCB8C'],[705,620,68,190,'#FFA3BC'],[810,620,80,220,'#C492FF']],54,[[540,215,270,120,'#fff',1],[505,885,210,48,'#fff',.75]],50);
const STAR=new Path2D('M0-100C5-100 8-95 11-86C22-45 45-22 86-11C95-8 100-5 100 0C100 5 95 8 86 11C45 22 22 45 11 86C8 95 5 100 0 100C-5 100-8 95-11 86C-22 45-45 22-86 11C-95 8-100 5-100 0C-100-5-95-8-86-11C-45-22-22-45-11-86C-8-95-5-100 0-100Z');
const eo=u=>1-Math.pow(1-cl(u),4),eio=u=>{u=cl(u);return u<.5?8*u*u*u*u:1-Math.pow(-2*u+2,4)/2},rgg=(t,a,b)=>cl((t-a)/(b-a));
const word=(s,X,Y,z,c)=>{x.save();x.font=`700 ${z}px SG`;x.letterSpacing=-.05*z+'px';x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle=c;const b=s.endsWith('.')?s.slice(0,-1):s;x.fillText(b,X,Y);const w=x.measureText(b).width;x.restore();if(b!=s)circ(X+w+.085*z,Y-.078*z,.083*z,CO);return w};
const wid=(s,z)=>{x.save();x.font=`700 ${z}px SG`;x.letterSpacing=-.05*z+'px';const w=x.measureText(s).width;x.restore();return w};

const BT=60/105,DUR=24*BT,HS=2*BT,PX=500,PY=-430,BR=42,YB=1010,XR=925;  // half swing = two beats
const A0=Math.atan((XR-PX)/(YB-BR+4-PY)),LN=Math.hypot(XR-PX,YB-BR+4-PY);
const QS=[['nobody','finds you?'],['no','website?'],['boring','logo?'],['visits but','no sales?'],['still a','ghost?']],AN=['found','built','reborn','fixed','SITE'];
const TE=9*HS;const ang=t=>-A0*Math.cos(PI*Math.min(t,TE)/HS);
const fit=(s,w)=>w/wid(s,100)*100,AW=XR-BR-12-92;
function ans(i){x.save();if(i==4){x.font='700 118px SG';word('comment',96,YB-318,118,INK)}word(AN[i],92-.03*fit(AN[i],AW),YB,fit(AN[i],AW),INK);x.restore()}
function qst(i){QS[i].forEach((l,k)=>{const w=wid(l,150);word(l,560-w/2,YB-152+k*150,150,'#96918c')})}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#F1F0EC';x.fillRect(0,0,W,H);
 const a=ang(t),bx=PX+LN*Math.sin(a),by=PY+LN*Math.cos(a),k=Math.floor(Math.min(t,TE-1e-6)/HS),ai=k>>1,qi=(k+1)>>1,up=eio(rgg(t,TE+.02,TE+.5));
 // the ghost comes up from behind the last word
 const GG=t=>{const u=rgg(t,TE+.35,TE+1.0),s=u<=0?0:1-Math.exp(-7*u)*Math.cos(9*u);return{x:1080-700,y:1090-440*s+Math.sin((t-TE)*2.4)*8*u,h:350,r:.04*Math.sin((t-TE)*1.8)*u}};
 const side=(l)=>{const ex=PX+(3000+LN)*Math.sin(a),ey=PY+(3000+LN)*Math.cos(a);x.beginPath();x.moveTo(PX,PY);x.lineTo(ex,ey);if(l){x.lineTo(-4000,ey);x.lineTo(-4000,PY)}else{x.lineTo(5000,ey);x.lineTo(5000,PY)}x.closePath();x.clip()};
 if(t<TE){x.save();side(1);x.globalAlpha=sm(cl((a+A0)/(.22*A0)));ans(ai);x.restore();x.save();side(0);x.globalAlpha=sm(cl((A0-a)/(.22*A0)));qst(Math.min(4,qi));x.restore()}else{
  if(t>TE+.3){x.save();x.beginPath();x.rect(0,0,W,YB-20);x.clip();const m=800;x.translate(2*m,0);x.scale(-1,1);ghost(t,t=>{const g=GG(t);return{...g,x:m}},{skin:'sun',shadow:.14,open:[blink(t,TE+1.5,TE+2.6),blink(t,TE+1.5,TE+2.6)],look:[t>TE+1.7&&t<TE+2.5?-24:0,16*cl((t-TE-1)*3)],lag:.7,wv:.5});x.restore();const g=GG(t),s=eo(rgg(t,TE+.95,TE+1.3));if(s>0){x.save();x.translate(800+176,g.y-138);x.rotate((1-s)*2.2);const z=.48*s*(1+.08*Math.sin(t*4));x.scale(z,z);x.fillStyle='#1c1c1c';x.fill(STAR);x.restore()}}
  // the word stands in front, on its own paper
  ans(4)}
 // string and ball
 if(up<1){x.save();x.strokeStyle='#121212';x.lineWidth=3.4;x.beginPath();x.moveTo(PX,PY);const L=LN*(1-up);x.lineTo(PX+L*Math.sin(a),PY+L*Math.cos(a));x.stroke();x.restore()}
 const hp=t>TE?Math.exp(-(t-TE)*7)*Math.abs(Math.sin((t-TE)*13))*34:0;circ(bx,by-hp,BR,CO);
 const w=wid('oussama jdily studio',58);word('oussama jdily studio.',W/2-w/2-4,1330,58,INK);label('websites. shops. SEO. branding.',W/2,1388,38,'#6d6864','center',500)}
const SUB=t=>t<TE?(Math.abs(Math.sin(PI*t/HS))>.35?20:8):t<TE+1.4?14:4;
