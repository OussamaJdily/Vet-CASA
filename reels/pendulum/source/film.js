const BT=60/105,DUR=24*BT,HS=2*BT,PX=W/2,PY=-560,RS=66,YB=790,XR=946,TE=9*HS;
const YS=YB-RS+16,A0=Math.atan((XR-PX)/(YS-PY)),LN=Math.hypot(XR-PX,YS-PY),ang=t=>-A0*Math.cos(PI*Math.min(t,TE)/HS);
const QS=[['nobody','finds you?'],['no website?'],['boring','design?'],['visits but','no sales?'],['still','a ghost?']],AN=['found','built','reborn','fixed','SITE'];
const SITE=[['obj',0,'OBJ'],['navarro',0,'Carter Studio'],['kringle2',4,'Kringle'],['scoop',0,'Scoop']];
const fr=(k,t)=>Math.floor(cl(SITE[k][1]+Math.max(0,t-(2*k+.35)*HS)*30,0,[18,40,49,71][k]));
window.need=async t=>{const L=[],k=Math.floor(t/HS/2);for(const j of[k-1,k,k+1])if(j>=0&&j<4)L.push(key(SITE[j][0]+'_d',fr(j,t)));await want(L)};
const AW=XR-RS-M-14;
const AZ=s=>AW/tw(s,100)*100;
function site(k,t){browser(0,IMG[key(SITE[k][0]+'_d',fr(k,window.FT))],SITE[k][2]);turn(DB[0],W/2,1246,952,BH*.952,0,0,.26)}
// what they have now: a grey box of nothing
function empty(){browser(1,null,'',()=>{x.fillStyle='#E9E7E3';x.fillRect(0,0,BW,BH);x.fillStyle='#DAD7D2';x.fillRect(0,0,BW,52);for(let i=0;i<3;i++)circ(34+i*27,26,8,'#c4c0ba');const c='#D3CFC9';rr(50,96,150,34,17,c);for(let i=0;i<3;i++)rr(600+i*120,96,90,34,17,c);rr(50,200,520,66,12,c);rr(50,284,400,66,12,c);rr(50,384,460,22,11,c);rr(50,420,380,22,11,c);rr(50,484,210,64,32,c);rr(630,190,320,370,20,c);rr(50,600,900,40,12,c)});turn(DB[1],W/2,1246,952,BH*.952,0,0,.10)}
function ans(i,t){if(i==4){word('comment',M-4,YB-352,130,INK)}word(AN[i],M-.04*AZ(AN[i]),YB,AZ(AN[i]),INK);if(i<4)site(i,t);else{const a=TE-.55;tile(W/2,1070,320,0,1);word('oussama jdily studio*',W/2,1372,fitz('oussama jdily studio*',IW,200),INK,{c:1,sr:t*.6});line('websites. online shops. SEO. branding.',W/2,1460,46,'#4a4847','center')}}
function qst(i){const L=QS[i];const z=Math.min(T2,...L.map(l=>fitz(l,770,T2)));L.forEach((l,k)=>word(l,626-tw(l,z)/2,YB-(L.length-1-k)*156-(L.length==1?70:0),z,'#98938d'));empty()}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle=PAPR;x.fillRect(0,0,W,H);
 const a=ang(t),bx=PX+LN*Math.sin(a),by=PY+LN*Math.cos(a),k=Math.floor(Math.min(t,TE-1e-6)/HS),ai=k>>1,qi=Math.min(4,(k+1)>>1),up=eio(rgg(t,TE+.02,TE+.5));
 // past the edges the line runs on, so the wipe finishes before the star turns
 const wa=a*(1+1.15*sm(cl((Math.abs(a)/A0-.45)/.5)));const side=l=>{const far=5000,ex=PX+far*Math.sin(wa),ey=PY+far*Math.cos(wa);x.beginPath();x.moveTo(PX,PY);x.lineTo(ex,ey);x.lineTo(l?-6000:7000,ey);x.lineTo(l?-6000:7000,PY);x.closePath();x.clip()};
 if(t<TE){x.save();side(1);ans(ai,t);x.restore();x.save();side(0);qst(qi);x.restore();
  // the wipe edge itself glows a little below the star
  x.save();const e=1-sm(cl((Math.abs(a)/A0-.45)/.4));if(e>0){x.globalAlpha=e;x.strokeStyle=CO;x.lineWidth=6;x.beginPath();x.moveTo(bx,by);x.lineTo(PX+3200*Math.sin(wa),PY+3200*Math.cos(wa));x.stroke()}x.restore()}
 else{const q=t-TE,GG=t=>{const u=t-TE-.35,s=u<=0?0:1-Math.exp(-7*u)*Math.cos(9*u);return{x:815,y:YB+40-455*s+6*Math.sin(q*2.4),h:330,r:.03*Math.sin(q*1.8)}};
  if(q>.3){x.save();x.beginPath();x.rect(0,0,W,YB-10);x.clip();gho(t,GG,{open:[blink(t,TE+1.5,TE+2.6),blink(t,TE+1.5,TE+2.6)],look:[0,-24*sm(rgg(q,1.2,1.4))]});x.restore()}
  ans(4,t);}
 head(INK);
 if(up<1){x.save();const sg=x.createLinearGradient(0,235,0,400);sg.addColorStop(0,'rgba(18,18,18,0)');sg.addColorStop(1,INK);x.strokeStyle=sg;x.lineWidth=4;x.beginPath();x.moveTo(PX,PY);const L=LN*(1-up);x.lineTo(PX+L*Math.sin(a),PY+L*Math.cos(a));x.stroke();x.restore()}
 const hp=t>TE?Math.exp(-(t-TE)*7)*Math.abs(Math.sin((t-TE)*13))*40:0;starAt(bx,by-hp,RS,a/A0*PI/2+(t>TE?2*PI*eio(rgg(t,TE+.4,TE+1.1)):0),CO)}
const SUB=t=>t<TE?(Math.abs(Math.sin(PI*t/HS))>.3?18:8):t<TE+1.4?14:5;
