// one still shot. three text sizes, one grid, one thing changes at a time
const FM={v:{W:1080,H:1920,x:84,h:112,lh:118,y0:250,far:[2.2,71,690],near:[3.69,-66,-96],n:[84,1496],c:[84,1556]},
f:{W:1080,H:1350,x:84,h:100,lh:105,y0:168,far:[1.82,73,535],near:[3.69,-66,-356],n:[84,1222],c:[84,1280]},
w:{W:1920,H:1080,x:110,h:112,lh:118,y0:200,far:[2.1,962,120],near:[3.4,562,-445],n:[110,855],c:[110,915]}}[location.hash.slice(1)||'v'];
const {W,H}=FM,cv=document.getElementById('c');cv.width=W;cv.height=H;const main=cv.getContext('2d',{willReadFrequently:true}),x=main;x.imageSmoothingQuality='high';
const DUR=24,I='#0E0E0F',B='#ECE9E2',S='#FF4A1C',D2='#77736A',cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,io=u=>{u=cl(u);return u<.5?4*u**3:1-4*(1-u)**3},eo=u=>1-Math.pow(1-cl(u),4),sm=u=>{u=cl(u);return u*u*(3-2*u)};
const sub=BP.win.match(/M[^M]+/g),p2=s=>new Path2D(s),WF=p2(BP.w),EY=p2(BP.eye),BODY=p2(sub[0]),BAR=p2(sub[1]+sub.slice(3).join('')),WN=p2(BP.win);
const bb=s=>{const v=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',s);v.append(p);document.body.append(v);const b=p.getBBox();v.remove();return b},BX=bb(sub[0]),SK=.164;window.BX=BX;
const WK=[['navarro_d',0,'Carter Studio','Photography'],['slice_d',0,'Slice Town','Restaurant'],['barbor_d',0,'Barbor','Barbershop'],['scoop_d',12,'Scoop','Fashion shop'],['kringle2_d',0,'Kringle','Creative studio']],T0=7.1,TD=1.75,TE=T0+WK.length*TD,IM=[];
// text: rises once out of its line, then stays. leaves by fading
const say=(s,X,Y,z,c,t,a,b,f='700 # HK',ls=-.045)=>{if(t<a||t>=b)return;x.save();x.font=f.replace('#',z+'px');x.letterSpacing=ls*z+'px';x.fillStyle=c;x.globalAlpha=1-sm(g(t,b-.3,b));x.beginPath();x.rect(X-20,Y-z*.86,W,z*1.14);x.clip();x.fillText(s,X,Y+(a<0?0:(1-eo(g(t,a,a+.9)))*z*1.12));x.restore()};
const L=(i)=>FM.y0+i*FM.lh;
const eyeAt=t=>{let o=sm(g(t,3.0,3.7));for(const b of[10.3,18.9])o*=1-Math.max(0,1-Math.abs(t-b)/.13);return o*(1-sm(g(t,22.9,23.5)))};
window.frame=t=>{const END=t>=20.4,bg=END?S:B,win=END?B:S;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.fillStyle=bg;x.fillRect(0,0,W,H);
 const u=io(g(t,5.2,7.2))*(1-io(g(t,TE-.1,TE+1.9))),a=FM.far,b=FM.near,s=a[0]*Math.pow(b[0]/a[0],u),f=(1/s-1/a[0])/(1/b[0]-1/a[0]),ax=mix(-a[1]/a[0],-b[1]/b[0],f),ay=mix(-a[2]/a[0],-b[2]/b[0],f);
 x.save();x.scale(s,s);x.translate(-ax,-ay);x.fillStyle=I;x.fill(WF);x.lineWidth=1.2;x.strokeStyle=I;x.fill(EY);x.stroke(EY);const o=eyeAt(t);x.save();x.translate(0,166);x.transform(1,-.09*(1-o),0,Math.max(.085,o),0,0);x.translate(0,-166);x.fillStyle=bg;x.fill(EY);x.restore();
 x.fillStyle=win;x.fill(WN);const on=sm(g(t,T0-.7,T0))*(1-sm(g(t,TE,TE+.6)));
 if(on>0){x.save();x.globalAlpha=on;x.clip(BODY);const h=BX.height,w=BX.width-SK*h,cx=BX.x+BX.width/2,cy=BX.y+h/2,i=Math.min(WK.length-1,Math.max(0,Math.floor((t-T0+1e-6)/TD))),q=t-T0-i*TD,v=i?io(g(q,0,.8)):1;x.translate(cx,cy);x.transform(1,0,-SK,1,0,0);
  const dr=(k,dy,age)=>{const m=IM[k],dw=w+2,dh=dw*m.height/m.width;x.drawImage(m,-dw/2,-h/2-.5+dy-(dh-h-1)*.42*sm((age-.5)/2),dw,dh)};
  if(v<1){dr(i-1,-v*h*.35,q+TD);x.fillStyle='rgba(14,14,15,'+.35*v+')';x.fillRect(-w,-h/2,2*w,h);x.save();x.beginPath();x.rect(-w,-h/2+(1-v)*h,2*w,h*2);x.clip();dr(i,(1-v)*h,q);x.restore()}else dr(i,0,i?q:q+.7);x.restore()}x.restore();
 const h=FM.h,X=FM.x;
 say('Everyone online',X,L(0),h,I,t,-1,2.6);say('is shouting.',X,L(1),h,I,t,-1,2.6);
 say('We don\u2019t.',X,L(0),h,I,t,2.7,5.5);say('The work speaks.',X,L(1),h,S,t,4.0,5.5);
 WK.forEach((k,i)=>{const A=T0+i*TD+.1,E=T0+(i+1)*TD+(i==4?.05:.12);say(k[2],...FM.n,72,I,t,A,E);say(k[3],...FM.c,40,D2,t,A+.12,E,'500 # HM',-.02)});
 if(!END)['Websites','Online shops','SEO','Branding'].forEach((k,i)=>say(k,X,L(i),h,I,t,17.3+i*.5,30));
 if(END){say('Brother Studio',X,L(0),h,I,t,-1,30);say('comment SITE',X,L(1),h,B,t,21.0,30)}};
const N=W*H,GR=new Int8Array(N);{let s=7;for(let i=0;i<N;i++){s=(s*1103515245+12345)&0x7fffffff;GR[i]=(s>>16)%7-3}}const acc=new Uint32Array(N*4);
window.seek=async(t,n)=>{acc.fill(0);for(let i=0;i<n;i++){let q=t+((i+.5)/n-.5)/30*.5;if((q<20.4)!=(t+1e-6<20.4))q=t+1e-6;frame(cl(q,0,DUR));const d=x.getImageData(0,0,W,H).data;for(let k=0;k<d.length;k++)acc[k]+=d[k]}const o=x.createImageData(W,H),q=o.data,off=(Math.round(t*30)*7919)%N;for(let k=0,p=0;p<N;p++,k+=4){const e=GR[(p+off)%N]*.6;q[k]=acc[k]/n+e;q[k+1]=acc[k+1]/n+e;q[k+2]=acc[k+2]/n+e;q[k+3]=255}x.setTransform(1,0,0,1,0,0);x.putImageData(o,0,0);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.97)),v=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<v.length;i+=32768)s+=String.fromCharCode.apply(null,v.subarray(i,i+32768));return btoa(s)};
(async()=>{await document.fonts.load('700 40px HK');await document.fonts.load('500 40px HM');for(const k of WK){const m=new Image();m.src=`f/${k[0]}/${String(k[1]).padStart(3,'0')}.jpg`;await m.decode();IM.push(m)}window.ready=1})();
