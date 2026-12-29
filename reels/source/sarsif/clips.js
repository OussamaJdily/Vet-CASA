// shared by capture and film: scroll choreography. y(t) = sum of flicks with momentum
const flick=u=>{u=Math.max(0,Math.min(1,u));const r=.1,v=1/(r/2+(1-r)/4);return u<r?v*u*u/(2*r):v*(r/2)+v*(1-r)/4*(1-Math.pow(1-(u-r)/(1-r),4))};
const Y=(c,t)=>{let y=c.y0||0,p=y;for(const[t0,to,D=c.D]of c.k){y+=(to-p)*flick((t-t0)/D);p=to}return y};
const C={
 fA:{url:'https://sarsif-food.ai.studio/',settle:1,t0:1.7,t1:10.4,D:.8,k:[[4.25,880,.95],[5.0,1560],[5.65,2055],[6.3,3090],[7.0,4180,.9],[7.6,4820],[8.25,8040,1],[9.1,8330,.8]]},
 fD:{desk:1,url:'https://sarsif-food.ai.studio/',settle:1,t0:9.9,t1:12.2,D:.7,k:[[11.08,800],[11.56,1560]]}};
if(typeof module!='undefined')module.exports={C,Y,flick};
