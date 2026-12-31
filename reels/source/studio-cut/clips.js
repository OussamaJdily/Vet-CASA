// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const L='https://casablanca-studio-website.vercel.app/#';
const C={
 hA:{url:L+'/',settle:1,hide:[4],t0:1.9,t1:8.2,D:.75,k:[[3.15,850],[3.85,1829],[4.5,2230,.65],[5.1,3060,.8],[5.75,3600],[6.35,4060]]},
 hD:{desk:1,url:L+'/',settle:1,hide:[4],t0:7.2,t1:11.5,D:.8,k:[[8.7,1690],[9.4,2950,.7],[10.1,4770,.9]]},
 iB:{url:L+'/work',settle:1,hide:[],t0:12.2,t1:18.8,D:.7,k:[[13.75,440],[14.4,1015],[15.05,2170],[15.7,3325],[16.35,4480],[17.0,5630,.8]]},
 iD:{desk:1,url:L+'/',settle:1,hide:[4],t0:17.8,t1:23.4,D:.8,k:[[19.6,1690],[20.3,2350,.65],[20.95,2950,.65],[21.7,4770,.9]]}};
if(typeof module!='undefined')module.exports={C,Y,flick};
