// the swing. a question on one side of the rope, the answer on the other. 1080x1920, 60 fps
const cv=document.getElementById('c'),W=1080,H=1920,FPS=60,TAU=Math.PI*2,I='#0E0E0F',O='#FF4A1C',B='#ECE9E2',x=cv.getContext('2d',{willReadFrequently:true}),DUR=20.9,h=1.1;x.imageSmoothingQuality='high';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,ex=u=>u<=0?0:u>=1?1:1-Math.pow(2,-10*u),ei=u=>u<=0?0:u>=1?1:Math.pow(2,10*u-10),sm=u=>{u=cl(u);return u*u*(3-2*u)},q3=u=>{u=cl(u);return u<.5?4*u**3:1-4*(1-u)**3},q5=u=>{u=cl(u);return u<.5?16*u**5:1-16*(1-u)**5},rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)},sp=(q,f=14,d=8)=>q<=0?0:1-Math.exp(-d*q)*Math.cos(f*q),wob=(q,f,d)=>q<=0?0:Math.exp(-d*q)*Math.sin(f*q);
const box=(s,X,Y,w,h,col,c=x)=>{const k=w/BRO.ww(s);c.save();c.translate(X,Y);c.scale(1,h/(110*k));BRO.write(c,s,0,0,k,col);c.restore()};
const arrow=(X,Y,s,r,col)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(-40,-50);x.lineTo(50,-50);x.lineTo(50,40);x.lineTo(23,40);x.lineTo(23,-4);x.lineTo(-33,52);x.lineTo(-52,33);x.lineTo(4,-23);x.lineTo(-40,-23);x.closePath();x.fill();x.restore()};
const CU=(X,Y,s,r=0)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);x.beginPath();x.moveTo(0,0);x.lineTo(0,88);x.lineTo(21,69);x.lineTo(36,102);x.lineTo(54,94);x.lineTo(39,62);x.lineTo(66,60);x.closePath();x.lineJoin='round';x.lineWidth=11;x.strokeStyle=I;x.stroke();x.fillStyle='#fff';x.fill();x.restore()};
const rays=(X,Y,q,r=60,col=B,w=10,n=10)=>{if(q<=0||q>=.4)return;const u=q/.4;x.strokeStyle=col;x.lineWidth=w*(1-u);x.lineCap='round';for(let i=0;i<n;i++){const a=i*TAU/n+.2,r0=r*(.5+ex(u)),r1=r0+r*.6*(1-u);x.beginPath();x.moveTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0);x.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);x.stroke()}};
const IMG={};let USED=new Set(),PICK={};const shot=(n,f)=>{const i=PICK[n]??=Math.round(f),k=`f/${n}/${String(i).padStart(3,'0')}.jpg`;USED.add(k);return IMG[k]};
const LQ=11,LEFT=LQ+h,SNAP=13.2,TR=13.75,LAND=15.4,CTA=16.5,TAP=17.6;
const Q=[['NEED A','WEBSITE','kringle_h',0,36,'Kringle'],['NEED AN ONLINE','SHOP','scoop_h',14,43,'Scoop'],['NEED MORE','ORDERS','slice_h',0,34,'Slice Town'],['NEED A','PORTFOLIO','navarro_h',0,24,'Carter Studio'],['NEED MORE','CLIENTS','barbor_h',16,43,'Barbor'],['NEED TO BE ON','GOOGLE','sarsif_h',2,40,'Sarsif Food']];
// ---- the pendulum: right at 0, left at 1.1, right at 2.2 ...
const PY=-4000,LEN=5180,A=.0870;
const th=t=>{if(t<=LEFT)return A*Math.cos(Math.PI*t/h);const q=t-LEFT;return -A*Math.cos(Math.PI*q/h)*Math.exp(-Math.max(0,q-.25)*2.6)};
const om=t=>(th(t+.01)-th(t-.01))/.02;
const lineX=(a,y)=>540+Math.tan(a)*(y-PY);
const words=(a,b,top,ca,cb,q)=>{x.font='118px H9';x.letterSpacing='-4px';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=ca;{const m=x.measureText(a).width;if(m>650){const z=118*650/m;x.font=`${z}px H9`;x.letterSpacing=`${-.034*z}px`}}x.fillText(a,540,top);const hh=230,qw=q?112:0,w=(q?590:700);box(b,540-(w+qw)/2,top+44,w,hh,cb);if(q){x.save();x.translate(540+(w+qw)/2-46,top+44+hh);x.scale(1,1.12);x.font='288px H9';x.letterSpacing='0px';x.fillStyle=cb;x.fillText('?',0,0);x.restore()}};
const small=(ink,acc)=>BRO.mark(x,540,262,.21,ink,acc);
const CX=230,CY=905,CW=620,CH=1342;                                   // the page
// what you have
function ask(i,t){x.fillStyle=O;x.fillRect(0,0,W,H);small(I,B);words(Q[i][0],Q[i][1],470,I,I,1);x.strokeStyle=I;x.lineWidth=7;x.lineCap='butt';x.setLineDash([30,20]);x.lineDashOffset=-t*46;x.beginPath();x.roundRect(CX,CY,CW,CH,58);x.stroke();x.setLineDash([]);x.lineDashOffset=0;x.globalAlpha=.16;x.fillStyle=I;for(const[a,b,w,q]of[[44,44,120,30],[476,44,100,30],[44,130,532,330],[44,500,380,44],[44,566,250,44],[44,650,252,300],[324,650,252,300]]){x.beginPath();x.roundRect(CX+a,CY+b,w,q,14);x.fill()}x.globalAlpha=1}
// what you get
function got(i,t){const s=Q[i],a=i*2*h;x.fillStyle=I;x.fillRect(0,0,W,H);small(B,O);words('ASK YOUR','BROTHER',470,B,O,0);x.fillStyle='#000';x.beginPath();x.roundRect(CX-9,CY-9,CW+18,CH+18,66);x.fill();x.strokeStyle='#3a3a3d';x.lineWidth=3;x.stroke();x.save();x.beginPath();x.roundRect(CX,CY,CW,CH,58);x.clip();const m=shot(s[2],mix(s[3],s[4],sm(g(t,a+.35,a+2.1))));if(m)x.drawImage(m,CX,CY,CW,CW*m.height/m.width);x.restore()}
function clipSide(a,right){x.beginPath();const T=lineX(a,-20),D=lineX(a,H+20);if(right){x.moveTo(T,-20);x.lineTo(3000,-20);x.lineTo(3000,H+20);x.lineTo(D,H+20)}else{x.moveTo(T,-20);x.lineTo(-3000,-20);x.lineTo(-3000,H+20);x.lineTo(D,H+20)}x.closePath();x.clip()}
// ---- the wolf on the rope
function rider(t){const a=th(t),w=om(t),k=1.12,fall=t>SNAP?(t-SNAP):0,dy=fall*fall*5200;if(dy>1700)return;const type=Math.abs(w)>.12&&t<LEFT?t:0;
 x.save();x.translate(540,PY);x.rotate(-a);x.translate(-540,LEN+dy);if(fall){x.translate(540,0);x.rotate(fall*.7);x.translate(-540,0)}
 const fx=540-118*k,fy=300,ring=-150;                                 // foot of the chair, ring above the head (local)
 const R=[[fx+4,fy-232*k],[540,ring],[fx+246*k,fy-108*k]];
 for(const[c,l]of[[I,17],[B,9]]){x.strokeStyle=c;x.lineWidth=l;x.lineJoin='round';x.lineCap='round';x.beginPath();x.moveTo(...R[0]);x.lineTo(...R[1]);x.lineTo(...R[2]);x.stroke()}
 // the rig is drawn on its own sheet, so shift that sheet under the rope
 x.save();x.translate(0,-900);BRO.draw(x,{wolf:1,lap:9,leg:9,arm:9,cut:9,land:9,x:fx,y:fy+900,k,ink:I,acc:O,under:B,look:fall?[600,900,1]:[w>0?900:-300,-160,.9],eyes:[1.75,5.05,8.4,11.9].some(q=>Math.abs(t-q)<.07)?.08:fall?1.12:1,smile:fall?0:1,type,foot:-w*.7,lean:w*.10});x.restore();
 x.fillStyle=B;x.strokeStyle=I;x.lineWidth=6;x.beginPath();x.arc(540,ring,19,0,TAU);x.fill();x.stroke();x.fillStyle=O;x.beginPath();x.arc(540,ring,7,0,TAU);x.fill();x.restore()}
function rope(t){const a=th(t),cut=t>SNAP,y1=cut?700-ex(g(t,SNAP,SNAP+.35))*1100:LEN+PY-140;if(y1<-20)return;for(const[c,l]of[[I,17],[B,9]]){x.strokeStyle=c;x.lineWidth=l;x.lineCap='round';x.beginPath();x.moveTo(lineX(a,-60),-60);if(cut){const u=wob(t-SNAP,40,6)*60;x.quadraticCurveTo(540+u,y1*.6,540-u,y1)}else x.lineTo(lineX(a,y1),y1);x.stroke()}
 // twist of the rope
 if(!cut){x.strokeStyle='rgba(14,14,15,.55)';x.lineWidth=2.4;x.beginPath();for(let y=-40;y<y1;y+=26){const X=lineX(a,y);x.moveTo(X-4,y+7);x.lineTo(X+4,y-7)}x.stroke()}else if(t<SNAP+.6){const q=t-SNAP,y=700+q*q*5200;x.strokeStyle=B;x.lineWidth=9;x.beginPath();x.moveTo(540,y);x.lineTo(540+wob(q,40,6)*40,y+340);x.stroke()}}
// ---- signed: the letters are drawn by hand, then the chair lands in the middle
const PP=window.P,LT=PP.letters.map(l=>new Path2D(l.d)),ST=PP.stu.map(d=>new Path2D(d));
function sign(t){x.fillStyle=I;x.fillRect(0,0,W,H);const K=1.24,X0=540-PP.WW/2*K,Y=900,q=t-LAND,hit=q>0?1:0;
 if(q>0){const u=ex(g(q,0,.5));x.fillStyle=O;x.beginPath();x.arc(X0+PP.HX*K,Y,u*2300,0,TAU);x.fill();rays(X0+PP.HX*K,Y+10,q,330,B,14,14)}
 x.save();x.translate(X0,Y-110*K+wob(q,34,9)*16);x.scale(K,K);
 LT.forEach((p,i)=>{const a=TR+i*.16,u=g(t,a,a+.85);if(u<=0)return;const j=q>0?sp(q-Math.abs(i-2)*.02,15,8):0;x.save();if(q>0)x.translate(0,-22*Math.sin(Math.PI*cl(q*4-Math.abs(i-2)*.1)));if(q<=0){x.strokeStyle=B;x.lineWidth=5.2;x.lineJoin='round';x.lineCap='round';const LN=900;x.setLineDash([sm(u)*LN,LN*2]);x.stroke(p);x.setLineDash([])}else{x.fillStyle=I;x.fill(p)}x.restore()});
 if(q>.12){x.save();x.beginPath();x.rect(0,122,PP.WW,60);x.clip();x.fillStyle=I;ST.forEach((p,i)=>{x.save();x.translate(0,(1-sp(q-.16-i*.035,14,9))*70);x.fill(p);x.restore()});x.restore()}x.restore();
 // cursors that draw the letters
 if(q<0){PP.letters.forEach((l,i)=>{const a=TR+i*.16,u=sm(g(t,a,a+.85));if(u<=0||u>=1)return;const P=PTS[i],p=P[Math.min(P.length-1,Math.floor(u*P.length))];if(p)CU(X0+p[0]*K,Y-110*K+p[1]*K,.62)})}
 // the chair comes back from above
 const fl=t<LAND?mix(2100,0,Math.pow(g(t,LAND-.42,LAND),2)):0;if(t>LAND-.42){x.save();x.translate(0,-fl);BRO.draw(x,{wolf:1,lap:9,leg:9,arm:9,cut:q>0?q:9,land:q>0?q:9,x:X0+PP.HX*K,y:Y,k:K,ink:I,acc:B,...(q<0?{under:'#3a3a3d'}:{}),look:q>.5?[900,-160,.7]:[500,600,.8],eyes:Math.abs(q-1.6)<.07?.08:1,smile:q>.25?1:0,type:q>.6&&q<1.1?t:0});x.restore()}
 const pr=t>TAP?Math.exp(-(t-TAP)*8)*Math.min(1,(t-TAP)*40):0,k=sp(t-CTA,14,8.5);if(k>0){x.save();x.translate(540,1235);const s=k*(1+.014*Math.sin(t*6.3))*(1-.07*pr);x.scale(s,s);x.fillStyle=I;x.beginPath();x.roundRect(-435,-96,870,192,96);x.fill();const zz=560/BRO.ww('COMMENT SITE');BRO.write(x,'COMMENT SITE',-375,-55*zz,zz,B);x.fillStyle=O;x.beginPath();x.arc(339,0,70,0,TAU);x.fill();arrow(339,0,.72,mix(Math.PI/4,0,sp(t-TAP+.05,12,7)),I);x.restore();
  x.save();x.beginPath();x.rect(0,1440,W,100);x.clip();x.font='46px H9';x.letterSpacing='-1.4px';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=I;x.fillText('Websites. Online shops. SEO. Branding.',540,1500+(1-sp(t-CTA-.2,12,9))*90);x.restore();
  const m=ex(g(t,TAP-.55,TAP-.04));if(m>0)CU(mix(1200,905,m),mix(1800,1262,m),1.5*(1-.16*pr));rays(879,1235,t-TAP,150,I,11,12)}}
const PTS=PP.letters.map(l=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',l.d);const n=300,L=Math.min(900,e.getTotalLength()),o=[];for(let i=0;i<=n;i++){const p=e.getPointAtLength(Math.min(L,900*i/n));o.push([p.x,p.y])}return o});
window.frame=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;if(t<TR-.1){const a=t<LEFT?th(t):-A,qi=Math.min(5,Math.floor((t+h)/(2*h))),gi=Math.min(5,Math.floor(t/(2*h)));ask(qi,t);x.save();clipSide(a,1);got(gi,t);x.restore();
  // shade beside the rope
  if(t<LEFT){const X=lineX(a,960);x.save();x.translate(X,960);x.rotate(-a);const q=x.createLinearGradient(0,0,46,0);q.addColorStop(0,'rgba(0,0,0,.45)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,-1100,46,2200);x.restore()}
  const c=ex(g(t,SNAP-.5,SNAP-.08));rope(t);rider(t);if(t>SNAP-.5&&t<SNAP+.5)CU(mix(1180,552,c)+ei(g(t,SNAP+.12,SNAP+.45))*700,mix(300,700,c),1.5*(1-.2*Math.exp(-Math.max(0,t-SNAP)*12)*(t>SNAP)));rays(540,700,t-SNAP,90,O,13,10);
  const d=q3(g(t,SNAP+.28,TR-.12));if(d>0){x.fillStyle=I;x.fillRect(0,H*(1-d),W,H*d+2)}}else sign(t);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1};
const need=async t=>{USED=new Set();for(const d of[-.008,-.003,.003,.008]){PICK={};frame(cl(t+d,0,DUR))}PICK={};const Q=[...USED].filter(k=>!IMG[k]);if(Object.keys(IMG).length>30)for(const k in IMG)if(!USED.has(k))delete IMG[k];await Promise.all(Q.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))};
const N_=W*H,GN=new Int8Array(N_);{let s=7;for(let i=0;i<N_;i++){s=(s*1103515245+12345)&0x7fffffff;GN[i]=(s>>16)%7-3}}const acc=new Uint32Array(N_*4);
window.seek=async(t,n)=>{n=n==2?2:7;await need(t);acc.fill(0);for(let i=0;i<n;i++){frame(cl(t+((i+.5)/n-.5)/FPS*.8,0,DUR));const d=x.getImageData(0,0,W,H).data;for(let k=0;k<d.length;k++)acc[k]+=d[k]}const o=x.createImageData(W,H),q=o.data,off=(Math.round(t*FPS)*7919)%N_;for(let k=0,p=0;p<N_;p++,k+=4){const e=GN[(p+off)%N_]*.9;q[k]=acc[k]/n+e;q[k+1]=acc[k+1]/n+e;q[k+2]=acc[k+2]/n+e;q[k+3]=255}x.putImageData(o,0,0);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)),v=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
(async()=>{await document.fonts.load('40px H9');await document.fonts.load('40px H7');window.ready=1})();
