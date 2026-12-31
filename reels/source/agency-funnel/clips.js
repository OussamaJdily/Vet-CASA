// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const C={
 gA:{url:'https://obj-site-seven.vercel.app/fr',settle:1,t0:1.7,t1:10.4,D:.8,k:[[4.25,2000,.95],[5.05,3250],[5.65,3900],[6.3,4560],[7.0,5640,.9],[7.65,7500,.85],[8.25,8330],[8.85,10150,1]]},
 gD:{desk:1,url:'https://obj-site-seven.vercel.app/fr',settle:1,t0:9.9,t1:12.2,D:.7,k:[[11.08,4640],[11.56,5900]]}};
if(typeof module!='undefined')module.exports={C,Y,flick};
