// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const C={
 hA:{url:'https://obj-site-seven.vercel.app/fr',settle:1,hide:[4,7,9],t0:1.7,t1:10.4,D:.8,k:[[4.25,980,.9],[5.05,1900],[5.75,2990],[6.45,3560],[7.15,4490],[7.9,6420,.95],[8.75,7500,.95]]},
 hD:{desk:1,url:'https://obj-site-seven.vercel.app/fr',settle:1,hide:[4,7,9],t0:9.9,t1:12.2,D:.7,k:[[11.08,1050],[11.56,2300]]},
 iB:{url:'https://obj-site-seven.vercel.app/fr/websites',settle:1,hide:[],t0:12.6,t1:19.2,D:.8,k:[[14.1,760],[14.85,1700],[15.55,2560],[16.25,3330],[17.0,3950],[17.75,4720]]},
 iD:{desk:1,url:'https://obj-site-seven.vercel.app/fr/websites',settle:1,hide:[],t0:18.7,t1:23.2,D:.75,k:[[20.1,800],[20.75,1700],[21.4,2700],[22.05,3500]]}};
if(typeof module!='undefined')module.exports={C,Y,flick};
