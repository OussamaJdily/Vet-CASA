// 17 s, one camera, no cuts. the laptop is the jaw. 120 bpm
(()=>{const DU=17,I='#0E0E0F',B='#ECE9E2',S='#FF4A1C',G='#B9B4A9',HF=1/60;window.DUR=DU;
const mix=(a,b,u)=>a+(b-a)*u,sm=u=>{u=cl(u);return u*u*(3-2*u)},g=(t,a,b)=>cl((t-a)/(b-a)),dec=(t,a,k)=>t<a?0:Math.exp(-(t-a)*k),ex=u=>{u=cl(u);return u>=1?1:1-Math.pow(2,-10*u)},io=u=>{u=cl(u);return u<.5?8*u**4:1-8*(1-u)**4};
const WF=new Path2D(BP.w),WU=new Path2D(BP.full),LD=new Path2D(BP.l),EY=new Path2D(BP.eye),NM=new Path2D(BP.name);
const EC=[178,154.5],LX=[36,268],LY=[266,400],LC=[152,333],SK=-22/134;
const fill=c=>{x.fillStyle=c;x.fillRect(-9e3,-9e3,2e4,2e4)};
const txt=(s,X,Y,z,c,al='left')=>{x.save();x.font=`700 ${z}px HK`;x.letterSpacing=-.05*z+'px';x.textAlign=al;x.fillStyle=c;x.fillText(s,X,Y);x.restore()};
const rise=(s,X,Y,z,c,u,o=0,al)=>{if(u<=0||o>=1)return;x.save();x.beginPath();x.rect(-50,Y-z*.84,W+100,z*1.1);x.clip();txt(s,X,Y+(1-ex(u))*z*1.1-o*o*z*1.4,z,c,al);x.restore()};
const slab=(w,h)=>{const k=-SK*h/2;x.beginPath();x.moveTo(-w/2+k,-h/2);x.lineTo(w/2+k,-h/2);x.lineTo(w/2-k,h/2);x.lineTo(-w/2-k,h/2);x.closePath()};
// every page the same: the grey website everybody has
const PG=(k,v)=>{x.save();slab(232,134);x.clip();x.transform(1,0,SK,1,0,0);x.fillStyle=v?'#CBC7BD':'#D3CFC5';x.fillRect(-160,-80,320,160);x.fillStyle='#A9A59B';x.fillRect(-104,-58,26,7);for(let i=0;i<3;i++)x.fillRect(48+i*20,-57,13,5);x.fillStyle='#B7B3A9';
 if(k%3==0){x.fillRect(-104,-38,96,72);x.fillStyle='#A9A59B';x.fillRect(4,-30,92,11);x.fillRect(4,-14,70,11);x.fillRect(4,10,38,14)}
 else if(k%3==1){x.fillRect(-104,-38,208,52);for(let i=0;i<3;i++)x.fillRect(-104+i*71,22,66,34)}
 else{x.fillStyle='#A9A59B';x.fillRect(-62,-34,124,12);x.fillRect(-42,-17,84,8);x.fillStyle='#B7B3A9';for(let i=0;i<4;i++)x.fillRect(-104+i*53,4,48,52)}x.restore()};
// ---- the camera on the wolf. s = px per unit, (px,py) = where the point (ux,uy) of the mark sits
const S0=15.6,S1=2.36,VX=126,VY=700,PIT=262;
const cam=t=>{const u=io(g(t,1.55,2.75)),s=S0*Math.pow(S1/S0,u),a=[540-EC[0]*S0,930-EC[1]*S0],b=[VX-36*S1+20,VY];const f=u>=1?1:(1/s-1/S0)/(1/S1-1/S0);const c0=[(0-a[0])/S0,(0-a[1])/S0],c1=[(0-b[0])/S1,(0-b[1])/S1];return{s,X:-mix(c0[0],c1[0],f)*s,Y:-mix(c0[1],c1[1],f)*s,u}};
const BT=4.5-HF,vel=430; // bite
function belt(t){ // pages run left under him, one is under the jaw exactly at the bite
 const q=Math.min(t,BT),off=(BT-q)*vel,fall=Math.max(0,t-BT);for(let k=-9;k<14;k++){const X=LC[0]+k*PIT+off%PIT,n=k-Math.floor(off/PIT);if(t>=BT&&k==0)continue;if(fall>.75)continue;const d=Math.abs(k);x.save();x.translate(X-(fall*vel*.35),LC[1]+Math.max(0,fall-d*.03)**2*1500);x.rotate(-fall*.7*(k<0?-1:1));PG(((n%3)+3)%3,n&1);x.restore()}}
function eyefeed(t,al){x.save();x.clip(EY);x.fillStyle=B;x.fillRect(140,130,80,50);x.globalAlpha=al;const o=(t*74)%30;for(let i=-2;i<6;i++){x.save();x.translate(140+i*30-o+15,154);x.scale(.118,.118);PG((((i+Math.floor(t*74/30))%3)+3)%3,i&1);x.restore()}x.restore()}
function hunt(t){fill(B);const c=cam(t);const sh=t>=BT?dec(t,BT,9)*Math.sin((t-BT)*62):0;x.save();x.translate(c.X+26*sh,c.Y+18*sh);x.scale(c.s,c.s);
 if(c.u>.02)belt(t);
 const up=sm(g(t,3.55,4.28)),dn=g(t,4.40-HF,BT),r=.235*up*(1-dn*dn*dn),bit=t>=BT;
 x.save();if(!bit&&c.u>.9){x.beginPath();x.rect(-400,-600,1200,1000);x.clip()}x.translate(404,400);x.rotate(r+.012*sh);x.translate(-404-10*up*(1-dn),-400-6*up*(1-dn));x.fillStyle=I;
 if(bit)x.fill(WF);else{x.fill(WU);x.beginPath();x.moveTo(121,396);x.lineTo(402.5,396);x.lineTo(440,520);x.lineTo(98,520);x.fill();}
 const al=1-g(c.u,.25,.7);if(al>0)eyefeed(t,al);x.restore();
 if(bit){x.save();x.translate(LC[0],LC[1]);const p=dec(t,BT,11);x.scale(1+.07*p*Math.cos((t-BT)*50),1-.09*p*Math.cos((t-BT)*50));x.translate(-LC[0],-LC[1]);x.fillStyle='#CBC7BD';x.fill(LD);x.save();x.clip(LD);x.fillStyle=S;x.beginPath();x.arc(74,262,260*ex(g(t,BT,BT+.3)),0,7);x.fill();x.restore();x.restore()}
 x.restore();
 // words, in screen space
 const o1=g(t,1.5,1.72);rise('your clients',64,420,168,B,1,o1);rise('are scrolling.',64,580,168,B,1,o1);
 rise('past you.',64,340,168,I,g(t,2.45,2.8),g(t,4.02,4.2));rise('past everyone.',64,500,150,I,g(t,2.95,3.3),g(t,4.02,4.2));
 if(t>=BT){txt('until something',64,340,136,I);txt('bites.',64,500,168,S)}}
// ---- through the slab: every site opens inside the last one
const Q=[['navarro_h','Carter Studio','photographer',0,1],['slice_h','Slice Town','pizza and burgers',0,1],['kringle_h','Kringle','creative agency',0,1],['scoop_h','Scoop','online shop',14,1],['sarsif_h','Sarsif Food','street food',0,1],['barbor_h','Barbor','barber shop',15,1]];
const T0=6,im=(n,i)=>IMG[key(n,i)],fi=(k,t)=>Math.max(0,Math.min(43,Q[k][3]+Math.round(Math.max(0,window.FT-T0-k+.1)*30)));
const zin=(t,T)=>t<T-.42?0:t<T-.02?.30*(1-Math.pow(1-g(t,T-.42,T-.12),4))+.03*g(t,T-.42,T-.02):mix(.33,1,ex(g(t,T-.02,T+.34)));
function layer(z,T,t,draw){ // a portrait slab that straightens as it fills the frame
 if(z<=0)return;const st=sm(g(z,.33,.97)),w=mix(860,W+44,st)*z,h=mix(1400,H+70,st)*z,sk=SK*(1-st)*.62;x.save();x.translate(540,960);x.rotate(-.05*(1-st));x.transform(1,0,sk,1,0,0);
 const b=(1-st)*16;if(b>.3){x.fillStyle=S;x.fillRect(-w/2-b,-h/2-b,w+2*b,h+2*b)}x.beginPath();x.rect(-w/2,-h/2,w,h);x.clip();draw(w,h);x.restore()}
function site(k,t,w,h){const m=im(Q[k][0],fi(k,t)),T=T0+k,p=1+.05*Math.max(0,t-T);const s=Math.max(w/1170,h/2532)*p;x.fillStyle=I;x.fillRect(-w/2,-h/2,w,h);if(m)x.drawImage(m,-1170*s/2,-h/2-(p-1)*h*.3,1170*s,2532*s)}
function tag(k,t){const T=T0+k,u=ex(g(t,T+.1,T+.42)),o=g(t,T+.82,T+.98);if(u<=0||o>=1||t<T)return;const [,n,s]=Q[k];x.font='700 62px HK';x.save();x.letterSpacing='-3.1px';const wn=x.measureText(n).width;x.restore();x.save();x.font='700 38px HK';x.letterSpacing='-1.9px';const ws=x.measureText(s).width;x.restore();const w=Math.max(wn,ws)+84,h=168;x.save();x.translate(64+w/2+14-(1-u)*(w+160)-o*o*(w+200),1475);x.fillStyle=B;slab(w,h);x.fill();txt(n,-w/2+42,-4,62,I);txt(s,-w/2+36,50,38,'#6b675e');x.restore()}
function dive(t){const z=mix(1,8.6,Math.pow(g(t,5.24,5.68),3.2));if(t<5.68){x.save();const c=cam(9),px=c.X+LC[0]*c.s,py=c.Y+LC[1]*c.s,f=sm(g(t,5.24,5.62));x.translate(mix(px,540,f),mix(py,960,f));x.scale(z,z);x.translate(-px,-py);hunt(t);x.restore()}else fill(S)}
function tunnel(t){if(t<T0+.4)dive(t);for(let k=0;k<6;k++){const T=T0+k,z=zin(t,T);if(z<=0||t>T+1.45)continue;const n=k<5?zin(t,T+1):zin(t,12);const push=1+.9*Math.max(0,(n-.33)/.67);x.save();x.translate(540,960);x.scale(push,push);x.translate(-540,-960);layer(z,T,t,(w,h)=>site(k,t,w,h));x.restore();tag(k,t)}
 const z=zin(t,12);if(z>0)layer(z,12,t,()=>fill(S))}
// ---- four words, four slabs
const SV=[['Websites',I,B],['Online shops',B,I],['SEO',S,I],['Branding',G,I]];
function words(t){fill(S);const q=t-12,out=io(g(t,13.86,14.28));if(out>0){fill(B)}
 SV.forEach(([s,bg,c],i)=>{const a=.0+i*.42-HF,u=ex(g(q,a,a+.36)),d=i%2?1:-1;if(u<=0&&out<=0)return;const y=i*480,ho=1-out;x.save();
 if(i==2&&out>0){ // the orange row becomes his laptop again
  const e=end(9),w=mix(1500,232*e.s,out),h=mix(480,134*e.s,out);x.translate(mix(540,e.X+LC[0]*e.s,out),mix(y+240,e.Y+LC[1]*e.s,out));x.fillStyle=bg;slab(w,h);x.fill();x.globalAlpha=1-g(out,0,.35);txt(s,-476,76,216,c)}
 else{x.translate((1-u)*d*1500+out*out*d*1500,0);x.fillStyle=bg;x.beginPath();x.moveTo(-220,y);x.lineTo(1340,y);x.lineTo(1340,y+481);x.lineTo(-220,y+481);x.fill();if(i==0||i==1||i==3){const f=d<0?1300:-220;x.beginPath();x.moveTo(f,y);x.lineTo(f+(d<0?90:0),y);x.lineTo(f,y+481);x.fill()}txt(s,64,y+316,s.length>9?186:216,c)}x.restore()})}
// ---- he comes up behind it, and it closes
const end=t=>({s:1.62,X:540-1.62*206,Y:560});
function card(t){const q=t-14.25,e=end(t),zz=g(t,16.12,16.95);fill(B);x.save();
 if(zz>0){const u=io(zz),s=e.s*Math.pow(S0/e.s,u),f=(1/s-1/e.s)/(1/S0-1/e.s);const cx=mix((540-e.X)/e.s,EC[0],f),cy=mix((930-e.Y)/e.s,EC[1],f);x.translate(540,930);x.scale(s/e.s,s/e.s);x.translate(-(e.X+cx*e.s),-(e.Y+cy*e.s))}
 const up=ex(g(q,0,.42)),sn=.75-HF,op=.16*sm(g(q,.12,.5)),dn=g(q,sn-.1,sn),r=op*(1-dn**3),hit=dec(q,sn,9)*Math.sin((q-sn)*55);
 x.save();x.translate(e.X+10*hit,e.Y+8*hit);x.scale(e.s,e.s);x.save();x.beginPath();x.rect(-200,-300,900,700);x.clip();x.translate(0,(1-up)*430);x.translate(404,400);x.rotate(r);x.translate(-404,-400);x.fillStyle=I;if(q>=sn)x.fill(WF);else{x.fill(WU);x.beginPath();x.moveTo(121,396);x.lineTo(402.5,396);x.lineTo(440,520);x.lineTo(98,520);x.fill();}if(zz>0)eyefeed(t-17,g(zz,.3,.75));x.restore();
 const p=dec(q,sn,11)*Math.cos((q-sn)*50);x.save();x.translate(LC[0],400);x.scale(1+.05*p,1-.08*p);x.translate(-LC[0],-400);if(q<sn){x.strokeStyle=B;x.lineWidth=22;x.lineJoin='round';x.stroke(LD)}x.fillStyle=S;x.fill(LD);x.restore();x.restore();
 const n=ex(g(q,sn,sn+.34)),k=4.62*.955/ (BP.nb[2]-BP.nb[0])*200,nw=(BP.nb[2]-BP.nb[0])*k;if(q>=sn-HF){x.save();x.beginPath();x.rect(0,1240,W,190);x.clip();x.translate(540-nw/2-BP.nb[0]*k,1390+(1-n)*180);x.scale(k,k);x.fillStyle=I;x.fill(NM);x.restore()}
 const b=ex(g(q,1.0,1.3));if(b>0){const pr=dec(q,1.5,12);x.save();x.translate(540-(1-b)*1100,1530);x.scale(1-.05*pr,1-.05*pr);x.fillStyle=I;slab(640,150);x.fill();txt('comment SITE',-3,26,82,B,'center');x.restore()}
 x.restore();
 const w=g(t,16.68,16.96);if(w>0){rise('your clients',64,420,168,B,w);rise('are scrolling.',64,580,168,B,g(t,16.72,16.985))}}
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;if(t<5.24)hunt(t);else if(t<12.36)tunnel(t);else if(t<14.28)words(t);else card(t);if(t>=12-HF&&t<12.36){x.save();words0(t);x.restore()}};
function words0(t){SV.forEach(([s,bg,c],i)=>{const a=i*.42-HF,u=ex(g(t-12,a,a+.36));if(u<=0)return;const d=i%2?1:-1;x.save();x.translate((1-u)*d*1500,0);x.fillStyle=bg;x.fillRect(-220,i*480,1560,481);txt(s,64,i*480+316,s.length>9?186:216,c);x.restore()})}
window.need=async t=>{const L=[];if(t>5.4&&t<12.6)for(let k=0;k<6;k++)if(t>T0+k-.5&&t<T0+k+1.5)for(const d of[-.012,0,.012])L.push(key(Q[k][0],fi(k,t+d)));await want(L)};
window.SUB=t=>(t>1.4&&t<2.9)||(t>4.3&&t<4.8)||t>16.3?12:t>5.4&&t<12.4?7:9;
})();
