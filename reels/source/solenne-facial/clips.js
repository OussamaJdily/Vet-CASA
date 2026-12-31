// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const L='http://localhost:4310';
const C={
 hA:{url:L+'/fr',settle:1,hide:[6,7,8],t0:2.7,t1:10.4,D:.8,k:[[4.3,640,.85],[5.1,2560,.9],[5.85,3650],[6.55,4760],[7.3,6430,.9],[8.1,7060],[8.85,7730]]},
 hD:{desk:1,url:L+'/fr',settle:1,hide:[6,7,8],t0:9.9,t1:12.2,D:.7,k:[[10.95,2560,.8],[11.5,3700]]},
 iB:{url:L+'/fr/services',settle:1,hide:[2,3],t0:12.6,t1:19.2,D:.8,k:[[14.25,620],[14.95,1230],[15.65,2370],[16.35,3470],[17.05,4030],[17.8,5440,.9]]},
 iD:{desk:1,url:L+'/fr/services',settle:1,hide:[],t0:18.7,t1:23.2,D:.75,k:[[20.05,760],[20.8,1290],[21.55,1900],[22.2,3560,.8]]}};
if(typeof module!='undefined')module.exports={C,Y,flick};
