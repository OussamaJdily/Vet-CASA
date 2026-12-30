const W=1080,H=1920,PI=Math.PI,cv=document.getElementById('c');let x=cv.getContext('2d',{willReadFrequently:true});const main=x;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,rg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,o3=u=>1-(1-u)**3,o5=u=>1-(1-u)**5,i3=u=>u*u*u,io=u=>u<.5?16*u**5:1-(-2*u+2)**5/2,sm=u=>u*u*(3-2*u);
const spr=(t,f=16,d=7)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(f*t),hit=(t,q,d=9,f=46)=>t<q?0:Math.exp(-(t-q)*d)*Math.cos((t-q)*f);
const INK='#121212',CO='#FF4D55',WI='#7e2d34',PAP='#F1F0EC';const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const on=(c,f)=>{const o=x;x=c.getContext('2d');f();x=o};const at=(X,Y,s,r,f)=>{x.save();x.translate(X,Y);if(r)x.rotate(r);if(s.length)x.scale(s[0],s[1]);else x.scale(s,s);f();x.restore()};
// ---- textures
const TEX={};function skin(n,base,E1,B1,E2,B2){const c=mk(1000,1000);on(c,()=>{x.fillStyle=base;x.fillRect(0,0,1000,1000);const go=(E,b)=>{x.filter=`blur(${b}px)`;E.forEach(([X,Y,a,d,f,al=1])=>{x.globalAlpha=al;x.fillStyle=f;x.beginPath();x.ellipse(X,Y,a,d,0,0,7);x.fill()});x.filter='none';x.globalAlpha=1};go(E1,B1);if(E2)go(E2,B2)});TEX[n]=c}
skin('glow','#fff',[[330,520,90,190,'#FFC4B8'],[265,690,80,130,'#B5303F'],[385,650,72,170,'#FF5A5E'],[500,640,66,150,'#FF9478'],[600,600,62,160,'#FFCDB0'],[700,570,60,190,'#FF9A98'],[785,650,72,190,'#F5404F']],54,[[505,872,170,40,'#fff',.8],[520,235,240,105,'#fff',.95],[500,420,120,70,'#fff',.55]],44);
skin('dead','#e9e7e7',[[330,560,100,190,'#bcb8ba'],[265,700,90,130,'#6f6a6d'],[400,680,80,150,'#a19c9f'],[700,600,80,190,'#b3aeb1'],[790,680,80,170,'#7c777a']],54,[[505,872,170,40,'#eee',.6],[520,235,240,105,'#f4f2f2',.95]],44);
skin('white','#fff',[[280,740,90,80,'#FF9C98'],[480,790,110,60,'#FFD0C8'],[720,740,80,90,'#FF8F8C']],44);
skin('ink','#141212',[[540,240,170,80,'#4a4042'],[270,720,80,90,'#7e2d34'],[400,770,80,80,'#FF4D55'],[530,790,70,70,'#FF8B73'],[700,760,90,90,'#C22F3D']],44);
const HALO=mk(512,512);on(HALO,()=>{const g=x.createRadialGradient(256,256,0,256,256,256);for(let i=0;i<=12;i++){const u=i/12;g.addColorStop(u,`rgba(255,77,85,${(.62*Math.pow(1-u,2.1)).toFixed(3)})`)}x.fillStyle=g;x.fillRect(0,0,512,512)});
const halo=(X,Y,R,a=1)=>{if(a<=0)return;x.save();x.globalCompositeOperation='screen';x.globalAlpha=cl(a);x.drawImage(HALO,X-R,Y-R,2*R,2*R);x.restore()};
// ---- the ghost rig. units 1000, body 158..856, pivot (502,507)
const PT=SH.match(/[MCZ]|-?[\d.]+/g);const CM=[];for(let i=0;i<PT.length;){const c=PT[i++];if(c=='Z')break;const n=c=='M'?2:6;CM.push([c,...PT.slice(i,i+n).map(Number)]);i+=n}
function body(o){const f=(X,Y)=>{const v=sm(rg(Y,400,860)),w=v*v;return[X+v*(o.wv*13*Math.sin(o.t*2*PI+Y*.012))+w*o.lx*230,Y+v*o.wv*11*Math.sin(o.t*2*PI*7/6+X*.021)+w*o.ly*170]};x.beginPath();for(const c of CM){if(c[0]=='M')x.moveTo(...f(c[1],c[2]));else x.bezierCurveTo(...f(c[1],c[2]),...f(c[3],c[4]),...f(c[5],c[6]))}x.closePath()}
const LAY=mk(W,H);
function ghost(t,pos,o={}){const p=pos(t),e=1/240,a=pos(t-e),b=pos(t+e),vx=(b.x-a.x)/(2*e),vy=(b.y-a.y)/(2*e),r=(p.r||0),c=Math.cos(-r),s=Math.sin(-r),k=o.lag??1,ux=cl((vx*c-vy*s)/5200*k,-1,1),uy=cl((vx*s+vy*c)/6200*k,-1,1);
 const S=p.h/698,sq=(p.sq||0)+Math.abs(uy)*.16,sp=Math.cos(o.spin||0),al=o.al??1;if(al<=0||p.h<4)return;
 const layer=al<1,X0=x;if(layer){const g=LAY.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(X0.getTransform());x=g}
 x.save();x.translate(p.x,p.y);x.rotate(r+ux*-.22);x.scale(S*(1-sq*.6)*(Math.abs(sp)<.03?.03:sp),S*(1+sq));x.translate(-502,-507);const w={t,wv:o.wv??1,lx:-ux,ly:-uy};
 if(o.shadow!==0&&!layer){x.save();x.shadowColor=`rgba(0,0,0,${o.shadow??.45})`;x.shadowBlur=Math.min(120,55*S);x.shadowOffsetY=26*S;body(w);x.fillStyle='#fff';x.fill();x.restore()}
 x.save();body(w);x.clip();x.drawImage(TEX[o.skin||'glow'],-300,-300,1000,1000,-300,-300,1000,1000);x.drawImage(TEX[o.skin||'glow'],0,0);
 // the texture is stretched past its edge so a flying hem never runs dry
 const T=TEX[o.skin||'glow'];x.drawImage(T,0,840,1000,2,0,840,1000,300);x.drawImage(T,232,0,2,1000,-200,0,434,1000);x.drawImage(T,785,0,2,1000,785,0,400,1000);
 if(o.to){x.save();x.beginPath();x.arc(o.at[0],o.at[1],o.flood,0,7);x.clip();const U=TEX[o.to];x.drawImage(U,0,0);x.drawImage(U,0,840,1000,2,0,840,1000,300);x.drawImage(U,232,0,2,1000,-200,0,434,1000);x.drawImage(U,785,0,2,1000,785,0,400,1000);x.restore()}
 const rk=(o.skin=='ink'?.3:1)*(o.rim??1);x.strokeStyle='#fff';[[44,.10],[34,.14],[24,.2],[16,.3],[9,.95]].forEach(([l,q])=>{body(w);x.lineWidth=l;x.globalAlpha=q*rk;x.stroke()});x.restore();
 if(sp>0){const L=o.look||[0,0],op=o.open||[1,1],ha=o.happy||0,es=o.es||1,ink=o.skin=='ink'?'#fff':'#0d0c0c',dl=-ux*-14;[[585,408,37],[700,401,35]].forEach(([X,Y,R],i)=>{X+=L[0]*(i?.92:1)+dl;Y+=L[1]+uy*10;const q=op[i];
  if(ha>.5){x.strokeStyle=ink;x.lineWidth=21;x.lineCap='round';x.beginPath();x.moveTo(X-37,Y+18);x.quadraticCurveTo(X,Y+18-60*(ha-.5)*2,X+37,Y+18);x.stroke();return}
  if(q<.16){x.strokeStyle=ink;x.lineWidth=20;x.lineCap='round';x.beginPath();x.moveTo(X-37,Y+4);x.quadraticCurveTo(X,Y+31,X+37,Y+4);x.stroke();return}
  x.beginPath();x.ellipse(X,Y,R*es*(1+(1-q)*.12),53*es*q*(1-ha),0,0,7);x.fillStyle=ink;x.strokeStyle='#fff';x.lineWidth=7;x.fill();if(o.skin!='ink')x.stroke()})}
 x.restore();if(layer){x=X0;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=al;x.drawImage(LAY,0,0);x.restore()}}
const blink=(t,...q)=>q.reduce((m,k)=>Math.min(m,Math.abs(t-k)<.09?Math.abs(t-k)/.09:1),1);
// ---- type: letters rise out of a mask, one after another
const font=(s,w=700,f='SG')=>x.font=`${w} ${s}px ${f=="AR"?"AR,SG":f}`;
function type(t,s,X,Y,sz,a,o={}){const e=o.e??99;if(t<a||t>e+.4)return;x.save();font(sz);x.letterSpacing=(-.045*sz)+'px';x.textBaseline='alphabetic';let w=x.measureText(s).width;if(o.al=='c')X-=w/2;x.beginPath();x.rect(X-sz*.2,Y-sz*.86,w+sz*.5,sz*1.13);x.clip();const st=o.st??.028,n=s.length;
 for(let i=0;i<n;i++){const u=spr(t-a-i*st,13,8.5),v=i3(rg(t,e+i*.012,e+.22+i*.012));if(u==0)continue;const ch=s[i],dx=x.measureText(s.slice(0,i)).width;x.save();x.translate(X+dx,Y+(1-u)*sz*1.15-v*sz*1.2);x.rotate((1-cl(u))*.18);x.fillStyle=ch=='.'?(o.dot||CO):(o.col||'#fff');if(ch=='.'){x.beginPath();x.arc(sz*.115,-sz*.075,sz*.082,0,7);x.fill()}else x.fillText(ch,0,0);x.restore()}x.restore()}
function arab(t,s,X,Y,sz,a,o={}){const u=o5(rg(t,a,a+.45)),v=rg(t,o.e??99,(o.e??99)+.18);if(u<=0||v>=1)return;x.save();x.globalAlpha=u*(1-v)*(o.op??.9);font(sz,600,'AR');x.direction='rtl';x.textAlign=o.al||'right';x.fillStyle=o.col||'#fff';x.fillText(s,X,Y+(1-u)*46);x.restore()}
const label=(s,X,Y,sz,c,al='left',w=700)=>{x.save();font(sz,w);x.letterSpacing=(-.03*sz)+'px';x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y);x.restore()};
const rr=(X,Y,w,h,r,c)=>{x.beginPath();x.roundRect(X,Y,w,h,r);if(c){x.fillStyle=c;x.fill()}};
const circ=(X,Y,r,c)=>{if(r<=0)return;x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=c;x.fill()};
const ring=(X,Y,u,R=420,c=CO,w=26)=>{if(u<=0||u>=1)return;x.save();x.globalAlpha=1-u;x.strokeStyle=c;x.lineWidth=w*(1-u)+1;x.beginPath();x.arc(X,Y,R*o3(u),0,7);x.stroke();x.restore()};
function burst(t,q,X,Y,n,v,cols=[CO,'#fff','#FF9478'],g=1900){const u=t-q;if(u<=0||u>1.1)return;for(let i=0;i<n;i++){const a=rnd(i+q*7)*2*PI,s=v*(.35+.65*rnd(i*3.1+q)),k=(1-Math.exp(-3.2*u))/3.2,r=(6+rnd(i*5.3)*20)*(1-rg(u,.4,1.1));circ(X+Math.cos(a)*s*k,Y+Math.sin(a)*s*k+g*u*u*.5,r,cols[i%cols.length])}}
// ---- light: the logo's own gradient, breathing
const GST=[[0,'#121212'],[.42,'#121212'],[.52,'#1a1414'],[.61,'#2b181a'],[.71,'#3d1d20'],[.81,'#542327'],[.91,'#69282e'],[1,'#7e2d34']];
function night(t,o={}){const g=x.createLinearGradient(0,o.y||0,0,H+(o.y||0));GST.forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600);const k=o.k??1;halo(260+160*Math.sin(t*.9),1760+60*Math.cos(t*1.3),900,.34*k);halo(880+120*Math.cos(t*1.1),1500,700,.22*k);
 for(let i=0;i<34;i++){const d=.3+rnd(i)*.9,X=rnd(i+40)*1200-60+Math.sin(t*d+i)*30,Y=((rnd(i+80)*2100-t*90*d-(o.sc||0)*d)%2100+2100)%2100-90;x.globalAlpha=.10+.3*rnd(i+9)*k;circ(X,Y,2+5*d,i%3?CO:'#fff')}x.globalAlpha=1}
const flat=(c1,c2)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(-300,-300,W+600,H+600)};
// ---- 3D cards: a picture bent through a real camera
function quad(img,f,n=9){const w=img.width,h=img.height,P=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)P.push(f(i/n,j/n));const tri=(a,b,c,s)=>{const[X0,Y0]=P[a],[X1,Y1]=P[b],[X2,Y2]=P[c],[u0,v0]=s[0],[u1,v1]=s[1],[u2,v2]=s[2],d=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0),A=((X1-X0)*(v2-v0)-(X2-X0)*(v1-v0))/d,C=((X2-X0)*(u1-u0)-(X1-X0)*(u2-u0))/d,B=((Y1-Y0)*(v2-v0)-(Y2-Y0)*(v1-v0))/d,D=((Y2-Y0)*(u1-u0)-(Y1-Y0)*(u2-u0))/d;x.save();const mx=(X0+X1+X2)/3,my=(Y0+Y1+Y2)/3,E=(p,q)=>{const dx=p-mx,dy=q-my,l=Math.hypot(dx,dy)||1;return[p+dx/l*1.1,q+dy/l*1.1]};x.beginPath();x.moveTo(...E(X0,Y0));x.lineTo(...E(X1,Y1));x.lineTo(...E(X2,Y2));x.closePath();x.clip();x.transform(A,B,C,D,X0-A*u0-C*v0,Y0-B*u0-D*v0);x.drawImage(img,0,0);x.restore()};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1,U=i/n*w,V=j/n*h,U2=(i+1)/n*w,V2=(j+1)/n*h;tri(a,b,c,[[U,V],[U2,V],[U,V2]]);tri(b,d,c,[[U2,V],[U2,V2],[U,V2]])}}
const cam3=(X,Y,w,h,rx,ry,rz=0,z=0,D=1900)=>(u,v)=>{let a=(u-.5)*w,b=(v-.5)*h,c=0;[a,b]=[a*Math.cos(rz)-b*Math.sin(rz),a*Math.sin(rz)+b*Math.cos(rz)];[a,c]=[a*Math.cos(ry),-a*Math.sin(ry)];[b,c]=[b*Math.cos(rx)-c*Math.sin(rx),b*Math.sin(rx)+c*Math.cos(rx)];const k=D/(D+c+z);return[X+a*k,Y+b*k]};
// ---- ghost-shaped matte
function matte(t,q,A,B,X=540,Y=960,d=.34){if(t<q-d){A();return}if(t>=q){B();return}A();const u=i3(rg(t,q-d,q)),h=mix(0,9000,u);if(h<8)return;x.save();x.translate(X,Y);x.rotate(-.5*(1-u));x.scale(h/698,h/698);x.translate(-540,-600);x.save();body({t,wv:1,lx:0,ly:0});x.restore();const M=x.getTransform();x.clip();x.setTransform(1,0,0,1,0,0);B();x.restore()}
const CUR=(X,Y,s)=>at(X,Y,s,0,()=>{x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=26;x.shadowOffsetY=14;x.beginPath();x.moveTo(0,0);x.lineTo(0,118);x.lineTo(28,92);x.lineTo(48,136);x.lineTo(70,126);x.lineTo(50,83);x.lineTo(88,80);x.closePath();x.fillStyle='#fff';x.fill();x.shadowColor='transparent';x.lineWidth=7;x.lineJoin='round';x.strokeStyle=INK;x.stroke()});
