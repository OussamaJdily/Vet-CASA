// ink.js : a pen. every line of the film is drawn by these functions
const TAU=Math.PI*2,INK='#0B0B0C',PAPER='#EFECE6',GR='#A5A3A6',OR='#FF4A1C';
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,u)=>a+(b-a)*u,g=(t,a,b)=>cl((t-a)/(b-a)),sm=u=>u*u*(3-2*u),ex=u=>u>=1?1:1-Math.pow(2,-10*u),ei=u=>u*u*u;
const RN=s=>{let d=(s*7919+13)%2147483646+1;for(let i=0;i<4;i++)d=d*16807%2147483647;return()=>(d=d*16807%2147483647)/2147483647};
const cat=(P,u)=>{const n=P.length-1,f=cl(u)*n,i=Math.min(n-1,Math.floor(f)),k=f-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)],q=(j)=>.5*(2*b[j]+(c[j]-a[j])*k+(2*a[j]-5*b[j]+4*c[j]-d[j])*k*k+(3*b[j]-a[j]-3*c[j]+d[j])*k*k*k);return[q(0),q(1)]};
const lin=(A,u)=>{const n=A.length-1,f=cl(u)*n,i=Math.min(n-1,Math.floor(f));const k=f-i;return mix(A[i],A[i+1],k*k*(3-2*k)*.5+k*.5)};
// one tapered hair
function hair(p,x,y,a,l,w,bend=0){const c=Math.cos(a),s=Math.sin(a),h=w*.62,mx=x+c*l*.42-s*bend*l,my=y+s*l*.42+c*bend*l,ex_=x+c*l-s*bend*l*.6,ey=y+s*l+c*bend*l*.6;p.moveTo(x,y);p.quadraticCurveTo(mx+s*h*1.7,my-c*h*1.7,ex_,ey);p.quadraticCurveTo(mx-s*h*1.7*.2,my+c*h*1.7*.2,x,y);p.closePath()}
// a body part : centre line, width above, width below. fur is rooted in (s,t) so it bends with the part
function tube(x,P,wt,wb,o={}){const N=o.N||44,C=[],T=[];for(let i=0;i<=N;i++)C.push(cat(P,i/N));for(let i=0;i<=N;i++){const a=C[Math.max(0,i-1)],b=C[Math.min(N,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;T.push([(b[0]-a[0])/l,(b[1]-a[1])/l])}
 const at=s=>{const f=cl(s)*N,i=Math.min(N-1,Math.floor(f)),k=f-i;return[mix(C[i][0],C[i+1][0],k),mix(C[i][1],C[i+1][1],k),mix(T[i][0],T[i+1][0],k),mix(T[i][1],T[i+1][1],k)]};
 const pt=(s,t)=>{const q=at(s),w=t<0?lin(wt,s):lin(wb,s);return[q[0]-q[3]*t*w,q[1]+q[2]*t*w,Math.atan2(q[3],q[2]),w]};
 const cw=o.cw??7,cf=o.cf||(()=>1),shp=(d)=>{const p=new Path2D();for(let i=0;i<=N;i++){const s=i/N,q=at(s),w=Math.max(0,lin(wt,s)-d*cf(s,-1)),f=[q[0]+q[3]*w,q[1]-q[2]*w];i?p.lineTo(...f):p.moveTo(...f)}for(let i=N;i>=0;i--){const s=i/N,q=at(s),w=Math.max(0,lin(wb,s)-d*cf(s,1));p.lineTo(q[0]-q[3]*w,q[1]+q[2]*w)}p.closePath();return p};
 const dir=o.dir??-1,wv=o.wind||0,tw=o.t||0;
 const tuft=(tf,col,ins)=>{if(!tf)return;const R=RN((o.seed||1)*3+tf.k),p=new Path2D();for(const sd of[-1,1]){const n=sd<0?tf.top:tf.bot;for(let i=0;i<n;i++){const s=mix(tf.s0??0,tf.s1??1,(i+R())/n),q=pt(s,sd*(ins-R()*.10)),L=tf.len*(.45+R()*.8)*(tf.lf?tf.lf(s,sd):1),lean=(tf.lean??.55)*(.6+R()*.8);if(L<2)continue;const a=q[2]+(dir<0?Math.PI:0)+(dir<0?-1:1)*-sd*lean*-1*(1)+wv*Math.sin(tw*3.1+s*9+R()*2)*.5;hair(p,q[0],q[1],a,L,tf.w*(.6+R()*.8),(R()-.5)*.35)}}x.fillStyle=col;x.fill(p)};
 tuft(o.tuft,INK,.98);x.fillStyle=INK;x.fill(shp(0));x.fillStyle=o.base||GR;const inn=shp(cw);x.fill(inn);
 if(o.tuft2)tuft({...o.tuft2,k:7},o.base||GR,.97);
 for(const h of o.fur||[]){const R=RN((o.seed||1)*11+h.k),p=new Path2D();for(let i=0;i<h.n;i++){const s=mix(h.s0??0,h.s1??1,R()),r=R(),t=mix(h.t0??-1,h.t1??1,h.pow?Math.pow(r,h.pow):r),pr=h.p?h.p(s,t):1,z=R(),l=R(),l2=R(),b=R();if(z>pr)continue;const q=pt(s,t),a=q[2]+(dir<0?Math.PI:0)+(h.lean??0)*(t)*-dir+(h.turn||0)+(l2-.5)*(h.jit??.3)+wv*Math.sin(tw*3.1+s*9+b*2)*.4;hair(p,q[0],q[1],a,h.len*(.5+l),h.w*(.5+l2),(b-.5)*(h.bend??.3))}x.fillStyle=h.col||INK;if(h.a)x.globalAlpha=h.a;x.fill(p);x.globalAlpha=1}
 return{pt,at,shp}}
// polygon through points, smooth ; a point with a third value is a sharp corner
function poly(P){const p=new Path2D(),n=P.length;p.moveTo(P[0][0],P[0][1]);for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n],k=.17;const c1=b[2]?[b[0]+(c[0]-b[0])*.3,b[1]+(c[1]-b[1])*.3]:[b[0]+(c[0]-a[0])*k,b[1]+(c[1]-a[1])*k],c2=c[2]?[c[0]-(c[0]-b[0])*.3,c[1]-(c[1]-b[1])*.3]:[c[0]-(d[0]-b[0])*k,c[1]-(d[1]-b[1])*k];p.bezierCurveTo(...c1,...c2,c[0],c[1])}return p}
// hairs inside a polygon, following a flow given by a few arrows [x,y,angle]
function furIn(x,path,F,L,seed=1){const c=x;for(const h of L){const R=RN(seed*17+h.k),p=new Path2D(),[x0,y0,x1,y1]=h.box;let n=0,tr=0;while(n<h.n&&tr<h.n*6){tr++;const X=mix(x0,x1,R()),Y=mix(y0,y1,R()),a_=R(),b=R(),d=R();if(h.p&&R()>h.p(X,Y))continue;let sx=0,sy=0;for(const f of F){const w=1/(30+((X-f[0])**2+(Y-f[1])**2));sx+=Math.cos(f[2])*w;sy+=Math.sin(f[2])*w}hair(p,X,Y,Math.atan2(sy,sx)+(a_-.5)*(h.jit??.3),h.len*(.5+b),h.w*(.5+d),(a_-.5)*.4);n++}x.save();x.clip(path);x.fillStyle=h.col||INK;x.globalAlpha=h.a||1;x.fill(p);x.restore()}}
const cursor=(x,X,Y,k,rot,col,glow)=>{x.save();x.translate(X,Y);x.rotate(rot);x.scale(k,k);if(glow){x.shadowColor=OR;x.shadowBlur=glow}x.fillStyle=col;x.beginPath();x.moveTo(-9,-14);x.lineTo(13,3);x.lineTo(3,5);x.lineTo(8,16);x.lineTo(2,18.5);x.lineTo(-3,7.5);x.lineTo(-9,14);x.closePath();x.fill();if(glow){x.shadowBlur=glow*.4;x.fill()}x.restore()};
