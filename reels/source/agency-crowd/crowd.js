// Choreography: every person is an agent with a target over time. Baked at 60 fps.
const fs=require('fs');let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),PI=Math.PI;
function run({pre=0,t0,t1,A,sep=60,sepK=1}){const h=1/120,F=[];let t=t0-pre,next=t0;for(const a of A){a.vx=a.vy=0;a.h=a.h??R()*6.28;a.ph=R();a.on=0}
 while(t<t1){const G=new Map(),c=60;for(const a of A){if(t<(a.born??-99)||a.gone)continue;if(!a.on){a.on=1}const k=(a.x/c|0)+','+(a.y/c|0);(G.get(k)||G.set(k,[]).get(k)).push(a)}
  for(const a of A){if(!a.on||a.gone)continue;const T=a.go(t,a);if(T.gone){a.gone=1;continue}const dx=T.x-a.x,dy=T.y-a.y,d=Math.hypot(dx,dy)||1,v=Math.min(T.v,d*(T.k||5));let ux=dx/d*v,uy=dy/d*v;
   if(!T.solid){const cx=a.x/c|0,cy=a.y/c|0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const b of G.get((cx+i)+','+(cy+j))||[]){if(b===a||b.gone)continue;const ex=a.x-b.x,ey=a.y-b.y,l=Math.hypot(ex,ey);if(l<sep&&l>.1){const q=(1-l/sep)*260*sepK;ux+=ex/l*q;uy+=ey/l*q}}}
   const r=T.r||9;a.vx+=(ux-a.vx)*Math.min(1,r*h);a.vy+=(uy-a.vy)*Math.min(1,r*h);a.x+=a.vx*h;a.y+=a.vy*h;const s=Math.hypot(a.vx,a.vy);a.s=s;let H=s>42?Math.atan2(a.vx,-a.vy):T.face;if(H!=null){let q=((H-a.h+PI)%(2*PI)+2*PI)%(2*PI)-PI;a.h+=q*Math.min(1,(s>42?11:7)*h)}a.ph=(a.ph+Math.min(s,560)/200*h)%1;if(T.c&&a.c==null)a.c=t}
  if(t>=next-1e-6){next+=1/60;F.push(A.map(a=>!a.on||a.gone?0:[Math.round(a.x),Math.round(a.y),Math.round((((a.h%(2*PI))+2*PI)%(2*PI))*100)/100,a.s<30?-1:Math.round(a.ph*100)/100]))}t+=h}
 return{t0,F,A:A.map(a=>({o:a.o,c:a.c??null,k:a.k||0}))}}
let N=0;const mk=o=>({o:N++%10,...o});const aim=(x,y,X,Y)=>Math.atan2(X-x,-(Y-y));
const out=(x,y,cx,cy,m=1500)=>{let a=Math.atan2(y-cy,x-cx);if(a<-.25&&a>-PI/2)a=-.25;if(a>-PI+.25&&a<=-PI/2)a=PI-.0;return[cx+Math.cos(a)*m,cy+Math.sin(a)*m]};
const S={};
// ---- 17s / hook: they pour out of a dead page, freeze, then run back in
{const P=[540,1290],A=[];for(let i=0;i<175;i++){const e=-3.4+i*.031,a=-.22+R()*(PI+.44),v=250+R()*130;A.push(mk({born:e,x:P[0]+Math.cos(a)*120,y:P[1]+Math.sin(a)*260,h:a+PI/2,go:(t,s)=>{if(t<2.02+s.d)return{x:P[0]+Math.cos(a)*2200,y:P[1]+Math.sin(a)*2200,v};const f=aim(s.x,s.y,...P);if(t<2.42+s.d*2)return{x:s.x,y:s.y,v:0,face:f,r:14};if(Math.abs(s.x-P[0])<150&&Math.abs(s.y-P[1])<330)return{gone:1};return{x:P[0],y:P[1],v:760,k:20,r:6}},d:R()*.12}))}
 for(let i=0;i<120;i++){const a=-.15+R()*(PI+.3),d=1000+R()*500;A.push(mk({born:2.3,x:P[0]+Math.cos(a)*d*.75,y:P[1]+Math.sin(a)*d,go:(t,s)=>Math.abs(s.x-P[0])<150&&Math.abs(s.y-P[1])<330?{gone:1}:{x:P[0],y:P[1],v:800,k:20,r:6}}))}
 A.push(mk({born:-3,k:1,x:845,y:1180,h:2.2,go:(t,s)=>t<1.98?{x:845+(t+0)*26,y:1190+t*30,v:t>0?60:0,face:2.2}:t<2.2?{x:s.x,y:s.y,v:0,face:aim(s.x,s.y,...P),r:14}:Math.abs(s.x-P[0])<150?{gone:1}:{x:P[0],y:P[1],v:520,k:20,solid:1}}));
 S.a=run({pre:3.4,t0:0,t1:4.05,A})}
// ---- laptop: they line up under the screen
const rows=(t0,n,m,x0,dx,y0,dy)=>{const A=[];for(let j=0;j<n;j++)for(let i=0;i<m;i++){const X=x0+i*dx+(j%2?dx*.0:0)+(R()-.5)*12,Y=y0+j*dy+(R()-.5)*12,sd=i<m/2?-1:1;const x=R()<.45?540+sd*(700+R()*350):X+(R()-.5)*300,y=x<0||x>1080?Y+(R()-.5)*260:2050+R()*500;const b=t0+j*.09+R()*.55;A.push(mk({born:b,k:(j==1&&i==2)?1:0,x,y,go:(t,s)=>({x:X,y:Y,v:880,k:6,face:(R()-.5)*.02+.04*Math.sin(i*3+j)})}))}return A};
S.b=run({t0:9.7,t1:12.1,A:rows(9.75,4,9,92,112,1420,128)});
S.e=run({t0:18.4,t1:23.1,A:rows(18.65,4,9,92,112,1420,128)});
// ---- visitors in, clients out, then all of them become the dot
const phyl=(i,s=30)=>{const r=s*Math.sqrt(i+.5),a=i*2.39996;return[540+r*Math.cos(a),960+r*Math.sin(a)]};
{const A=[],P=[540,1235],T7=[12.4,12.67,12.93,13.18,13.42,13.65,13.87];for(let i=0;i<70;i++){const w=Math.floor(i/10),q=T7[w],y0=880+R()*760,e=(i*7)%10,bt=e>6,ly=bt?1800+R()*90:830+((i*0.618)%1)*900,lx=bt?250+((i*.618)%1)*560:865+R()*185,z=phyl(i);const spd=560+R()*120,st=q-(540-60)/spd-R()*.16+.02;A.push(mk({born:st-.3-R()*.2,x:-60-R()*60,y:y0,go:(t,s)=>{if(t>13.97+i*.001)return{x:z[0],y:z[1],v:2700,k:12,r:26,c:1,solid:1,face:aim(s.x,s.y,540,960)};if(s.x<P[0]-6&&!s.th)return{x:P[0]+60,y:P[1]+(y0-P[1])*.55,v:spd,k:30};s.th=1;return{x:lx,y:ly,v:spd,k:5,c:1,face:PI/2+(R()-.5)*.1}}}))}S.c=run({t0:12,t1:14.7,A,sepK:.8})}
// ---- 34s / hook: the queue is a question mark
{const P=[];const arc=(cx,cy,r,a,b)=>{const n=Math.abs(b-a)*r/4|0;for(let i=0;i<=n;i++){const q=a+(b-a)*i/n;P.push([cx+Math.cos(q)*r,cy+Math.sin(q)*r])}};arc(540,1050,215,PI*1.02,PI*2.22);{const p=P[P.length-1];const q=[540,1395],m=[546,1290];for(let i=1;i<=45;i++){const u=i/45,v=1-u;P.push([v*v*p[0]+2*u*v*m[0]+u*u*q[0],v*v*p[1]+2*u*v*m[1]+u*u*q[1]])}for(let i=1;i<=22;i++)P.push([540,1395+i*4])}
 const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=D[D.length-1];const at=s=>{s=cl(s,0,L-.01);let i=1;while(D[i]<s)i++;const u=(s-D[i-1])/(D[i]-D[i-1]),a=P[i-1],b=P[i],tx=(b[0]-a[0])/(D[i]-D[i-1]),ty=(b[1]-a[1])/(D[i]-D[i-1]);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,tx,ty]};
 const A=[],V=92,G=58,nl=3,tot=Math.ceil(L/G);for(let l=0;l<nl;l++)for(let i=-6;i<tot;i++){const s0=i*G+(l%2)*G/2,off=(l-1)*52,j=[(R()-.5)*12,(R()-.5)*12],sc=[540+(R()<.5?-1:1)*(900+R()*500),900+R()*1100],dl=R()*.28,f0=R();const pos=t=>{const s=s0+V*t;const p=at(s);return[p[0]-p[3]*off+j[0],p[1]+p[2]*off+j[1],s,p]};if(s0+V*2<0)continue;const st=Math.max(0,-s0/V),p0=pos(st);
  A.push(mk({born:s0<0?st:-9,x:p0[0],y:p0[1],h:Math.atan2(p0[3][2],-p0[3][3]),go:(t,s)=>{if(t<2.0+dl){const p=pos(Math.max(t,0));if(p[2]>=L-4)return{x:p[0],y:p[1]+(i%4-1.5)*5,v:140,solid:1,face:PI};return{x:p[0]+p[3][2]*30,y:p[1]+p[3][3]*30,v:t<0?0:V*1.35,k:5,solid:1,face:Math.atan2(p[3][2],-p[3][3])}}return{x:sc[0],y:sc[1],v:950+f0*300,k:30,r:5}}}))}
 [[0,0],[-50,-18],[50,-14],[-28,38],[30,42],[2,-52]].forEach((q,i)=>A.push(mk({k:1,x:540+q[0],y:1640+q[1],h:R()*6,go:(t,s)=>i==0?(t>5.45?(s.y<1600?{gone:1}:{x:540,y:1400,v:520,k:20,solid:1}):t>3.75?{x:540,y:1838,v:420,solid:1,face:0}:{x:540,y:1640,v:30,face:t<2.6?PI:t<3.1?PI*1.45:t<3.6?PI*.6:0}):t<2.15+i*.05?{x:540+q[0]+Math.sin(t*2+i)*6,y:1640+q[1],v:30,face:i+Math.sin(t*2+i)*.6}:{x:540+q[0]*30,y:1640+Math.abs(q[1])*14,v:900,k:30,r:5}})));
 S.d=run({pre:.2,t0:0,t1:6,A,sepK:.6})}
// ---- they come from everywhere
{const P=[540,1235],A=[];for(let i=0;i<330;i++){const a=-.3+R()*(PI+.6),b=5.35+Math.pow(R(),.8)*1.9,d=1050+R()*250;A.push(mk({born:b,k:i%37==0?1:0,x:P[0]+Math.cos(a)*d*.72,y:P[1]+Math.sin(a)*d*.95,go:(t,s)=>Math.abs(s.x-P[0])<150&&Math.abs(s.y-P[1])<330?{gone:1}:{x:P[0],y:P[1],v:520+(i%7)*40,k:30,r:6}}))}S.f=run({t0:5.3,t1:7.7,A})}
// ---- a marching band of people wipes the page
{const A=[];for(let j=0;j<7;j++)for(let i=0;i<14;i++){const X=20+i*80+(j%2)*40,Y=j*78+(R()-.5)*16;A.push(mk({k:(i*7+j*3)%29==0?1:0,x:X+(R()-.5)*14,y:Y,h:0,go:(t,s)=>({x:s.x,y:s.y-400,v:420,solid:1,k:30})}))}S.g=run({pre:.2,t0:0,t1:1,A})}
// ---- three channels, one door
{const A=[],LN=[150,540,930];for(let i=0;i<190;i++){const l=i%3,b=20.9+Math.floor(i/3)*.082+R()*.03,o=(R()-.5)*96;A.push(mk({born:b,k:i%23==0?1:0,x:LN[l]+o,y:2020,h:0,go:(t,s)=>{if(s.y<1190)return{gone:1};if(s.y>1640)return{x:LN[l]+o,y:s.y-300,v:430,k:30};return{x:540+o*.9+(l-1)*70,y:1150,v:430,k:30,r:5}}}))}S.h=run({t0:22.7,t1:26.6,pre:1.9,A})}
// ---- the whole square turns coral, person by person
{const A=[];let n=0;for(let j=0;j<11;j++)for(let i=0;i<10;i++){const X=81+i*102+(R()-.5)*22,Y=740+j*108+(R()-.5)*22,d=Math.hypot(X-540,(Y-1290)),z=phyl(n++),f0=R()*6.28;A.push(mk({d,x:X,y:Y,h:f0,go:(t,s)=>{const q=27.35+d/620;if(t>29.35)return{x:z[0],y:z[1],v:1900,k:10,r:16,c:1,solid:1};return{x:X+Math.sin(t*1.3+f0*3)*10,y:Y+Math.cos(t*1.1+f0)*10,v:50,solid:1,c:t>=q?1:0,face:t<q?f0+Math.sin(t*1.7+i)*.5:0,r:9}}}))}A.sort((a,b)=>a.d-b.d).forEach((a,i)=>{});S.i=run({t0:26,t1:30.4,A})}
fs.writeFileSync('crowd_data.js','const CROWD='+JSON.stringify(S));for(const k in S)console.log(k,S[k].F.length,S[k].A.length,S[k].F[30].filter(Boolean).length);
