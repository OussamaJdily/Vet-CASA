// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const C={
 xA:{url:'https://casa-shine.vercel.app/',settle:1,t0:3.4,t1:13.5,D:.9,k:[[8.03,1000],[8.97,1560],[9.92,2480],[10.86,3010],[11.8,4310]]},
 xB:{url:'https://casa-shine.vercel.app/services.html',settle:1,t0:12.9,t1:19.4,D:.9,k:[[14.17,500],[15.11,1020],[16.06,2060],[17.0,3070],[17.94,3900]]},
 xD:{desk:1,url:'https://casa-shine.vercel.app/',settle:1,t0:18.7,t1:22.9,D:.9,k:[[20.77,1000],[21.7,2150]]},
 wA:{url:'https://casa-shine.vercel.app/',settle:1,t0:1.7,t1:10.4,D:.8,k:[[4.25,1000,.95],[5.0,2480],[5.65,3010],[6.3,4420],[7.0,5330],[7.6,6010,.7],[8.2,7180,.95]]},
 wD:{desk:1,url:'https://casa-shine.vercel.app/',settle:1,t0:9.9,t1:12.2,D:.7,k:[[10.55,1000],[11.05,2150],[11.55,2950]]}};
const BA=t=>{const e=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};return 215+145*e(9.0,9.28)-318*e(9.36,9.82)};
if(typeof module!='undefined')module.exports={C,Y,flick,BA};
