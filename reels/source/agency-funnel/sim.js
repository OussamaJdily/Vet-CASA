const fs=require('fs');let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
function sim({t0,t1,emit,walls,box,out}){const B=[],F=[];const h=1/480,g=3600;let t=t0,q=0;const fr=1/60;let next=t0;while(t<t1){while(q<emit.length&&emit[q].t<=t){B.push({...emit[q],id:q});q++}
 for(const b of B){if(b.dead)continue;b.vy+=g*h;b.vx*=.9994;b.x+=b.vx*h;b.y+=b.vy*h;if(b.y>2150&&out)b.dead=1}
 for(let it=0;it<2;it++){const cell=130,G=new Map();for(const b of B){if(b.dead)continue;const k=(b.x/cell|0)+','+(b.y/cell|0);(G.get(k)||G.set(k,[]).get(k)).push(b)}
  for(const b of B){if(b.dead)continue;const cx=b.x/cell|0,cy=b.y/cell|0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const c of G.get((cx+i)+','+(cy+j))||[]){if(c.id<=b.id)continue;const dx=c.x-b.x,dy=c.y-b.y,m=b.r+c.r,d=dx*dx+dy*dy;if(d<m*m&&d>0){const l=Math.sqrt(d),n=[dx/l,dy/l],p=(m-l)/2*.8;b.x-=n[0]*p;b.y-=n[1]*p;c.x+=n[0]*p;c.y+=n[1]*p;const rv=(c.vx-b.vx)*n[0]+(c.vy-b.vy)*n[1];if(rv<0){const J=-rv*.62;b.vx-=n[0]*J;b.vy-=n[1]*J;c.vx+=n[0]*J;c.vy+=n[1]*J}}}}
  for(const b of B){if(b.dead)continue;const hit=(px,py)=>{const dx=b.x-px,dy=b.y-py,l=Math.hypot(dx,dy);if(l<b.r&&l>0){const nx=dx/l,ny=dy/l;b.x=px+nx*b.r;b.y=py+ny*b.r;const v=b.vx*nx+b.vy*ny;if(v<0){b.vx-=1.28*v*nx;b.vy-=1.28*v*ny}}};
   for(const w of walls){const ux=w[2]-w[0],uy=w[3]-w[1],s=Math.max(0,Math.min(1,((b.x-w[0])*ux+(b.y-w[1])*uy)/(ux*ux+uy*uy)));hit(w[0]+ux*s,w[1]+uy*s)}
   if(box&&t>box[4]){hit(Math.max(box[0],Math.min(box[2],b.x)),Math.max(box[1],Math.min(box[3],b.y)))}
   if(!out){if(b.x<b.r&&(b.vx<0||b.y>1000)){b.x=b.r;b.vx=Math.abs(b.vx)*.3}if(b.x>1080-b.r&&(b.vx>0||b.y>1000)){b.x=1080-b.r;b.vx=-Math.abs(b.vx)*.3}if(b.y>1935-b.r){b.y=1935-b.r;if(b.vy>0)b.vy*=-.25}}}}
 if(t>=next){next+=fr;if(t>=(out?0:t0))F.push(B.map(b=>b.dead?0:[Math.round(b.x*10)/10,Math.round(b.y*10)/10]))}t+=h}return{F,B:B.map(b=>({r:b.r,c:b.c}))}}
const lerp=(a,b,u)=>a+(b-a)*u;const L=[[95,985],[468,1500]],RR=[[985,985],[612,1500]];const seg=(P,a,b)=>[lerp(P[0][0],P[1][0],a),lerp(P[0][1],P[1][1],a),lerp(P[0][0],P[1][0],b),lerp(P[0][1],P[1][1],b)];
const walls=[seg(L,0,.36),seg(L,.57,1),seg(RR,0,.6),seg(RR,.82,1),[468,1500,468,1690],[612,1500,612,1690],[468,1690,500,1705],[612,1690,580,1705]];
const e=[];for(let i=0;i<330;i++){const s=i%3,t=-1.6+i*.0135;e.push({t,x:[205,560,870][s]+(R()-.5)*30,y:[905,900,900][s],vx:[120,(R()-.5)*160,-120][s]+(R()-.5)*160,vy:100,r:20+R()*11,c:R()<.8?0:R()<.6?1:2})}
const A=sim({t0:-1.6,t1:2.75,emit:e,walls,out:1});
const T7=[12.4,12.67,12.93,13.18,13.42,13.65,13.87],e2=[];T7.forEach((q,k)=>{const n=[10,13,15,17,18,18,120][k];for(let i=0;i<n;i++){const side=i%2;e2.push(k<6?{t:q+.03+i*.012,x:side?1150+R()*80:-150+R()*80,y:640+R()*200,vx:(side?-1:1)*(500+R()*700),vy:-200*R(),r:34+R()*18,c:R()<.82?0:R()<.6?1:2}:{t:q-.03+i*.0024,x:60+R()*960,y:-60-R()*500,vx:(R()-.5)*500,vy:2600,r:36+R()*22,c:R()<.82?0:R()<.6?1:2})}});e2.sort((a,b)=>a.t-b.t);
const Bb=sim({t0:12,t1:14.75,emit:e2,walls:[],box:[540-262,1165-545,540+262,1165+545,0]});
fs.writeFileSync('fx/sim.js','const SIM='+JSON.stringify({A,B:Bb,holes:{L,RR}}));console.log(A.F.length,Bb.F.length,A.F[60].filter(Boolean).length)
