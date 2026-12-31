// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const C={
 sA:{url:'https://slice-town-demo.vercel.app/',t0:2.0,t1:10.3,D:.85,k:[[4.25,820],[5.0,1470],[5.75,2010],[6.5,2560],[7.0,3330,.7],[7.5,4130,.7],[8.0,5330,1],[9.0,6440,1]]},
 sD:{desk:1,url:'https://slice-town-demo.vercel.app/',t0:9.9,t1:12.2,D:.7,k:[[10.55,1500],[11.05,2560],[11.55,3000]]},
 kA:{url:'https://kringle-studio.vercel.app/',settle:4000,t0:3.7,t1:13.5,D:.9,k:[[8.03,900],[8.97,1540],[9.92,2330],[10.86,3090],[11.8,3790]]},
 kB:{url:'https://kringle-studio.vercel.app/work/lumen-co',settle:3400,t0:13.0,t1:19.4,D:.9,k:[[14.17,700],[15.11,1330],[16.06,1960],[17.0,2560],[17.94,2900]]},
 kD:{desk:1,url:'https://kringle-studio.vercel.app/',settle:3600,t0:18.7,t1:22.9,D:.9,k:[[19.83,1560],[20.77,2480],[21.7,3300]]},
 kF:{url:'https://kringle-studio.vercel.app/',settle:7900,t0:26.2,t1:30.3,D:.9,y0:7300,k:[[26.3,7945]]}};
if(typeof module!='undefined')module.exports={C,Y,flick};
