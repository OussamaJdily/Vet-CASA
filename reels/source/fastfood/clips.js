// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const C={
 bA:{url:'https://slice-town-demo.vercel.app/home-burger',t0:2.0,t1:10.3,D:.85,k:[[4.25,700,1],[5.0,1420],[5.75,2080],[6.5,2600],[7.0,3450,.7],[7.5,4250,.7],[8.0,5420,1],[9.0,6500,1]]},
 bD:{desk:1,url:'https://slice-town-demo.vercel.app/home-burger',t0:9.9,t1:12.2,D:.7,k:[[10.55,820],[11.05,1560],[11.55,2560]]},
 rA:{url:'https://slice-town-demo.vercel.app/',t0:3.4,t1:13.5,D:.9,k:[[8.03,820],[8.97,1470],[9.92,2560],[10.86,3900],[11.8,5330]]},
 rB:{url:'https://slice-town-demo.vercel.app/home-burger',t0:12.9,t1:19.4,D:.9,k:[[14.17,700],[15.11,1420],[16.06,2080],[17.0,2600],[17.94,3400]]},
 rD:{desk:1,url:'https://slice-town-demo.vercel.app/',t0:18.7,t1:22.9,D:.9,k:[[19.83,1500],[20.77,2560],[21.7,3300]]}};
if(typeof module!='undefined')module.exports={C,Y,flick};
