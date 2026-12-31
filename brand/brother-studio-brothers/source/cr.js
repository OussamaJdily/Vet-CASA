const {chromium}=require('playwright'),fs=require('fs'),{ch,poses}=require('./char.js');const I='#121212',C='#FF4D55',P='#F4F3EF';
fs.mkdirSync('out/character/svg',{recursive:true});
const wrap=(w,h,vb,bg,s)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${bg?`<rect x="${vb.split(' ')[0]}" y="${vb.split(' ')[1]}" width="100%" height="100%" fill="${bg}"/>`:''}${s}</svg>`;
const duo=(c,x)=>ch({who:'good',eye:'right',c,x2:x,x:-97,arm:['M-52 22L-84 52','M50 10L96 -2'],})+ch({who:'bad',eye:'lidl',c,x2:x,x:97,arm:['M-50 10L-96 -2','M50 16L92 34L52 58']});
(async()=>{const b=await chromium.launch(),p=await b.newPage();const shot=async(n,w,h,s,t)=>{fs.writeFileSync('out/character/svg/'+n+'.svg',s);await p.setViewportSize({width:w,height:h});await p.setContent('<body style="margin:0"><style>svg{display:block}</style>'+s);await p.screenshot({path:`out/character/${n}.png`,omitBackground:t})};
for(const [n,s] of poses(I,C))await shot('pose-'+n,1200,1200,wrap(1200,1200,'-200 -195 400 400','',s),true);
for(const [n,s] of poses(P,C))await shot('pose-'+n+'-white',1200,1200,wrap(1200,1200,'-200 -195 400 400','',s),true);
for(const [n,bg,c,x] of [['light',P,I,C],['dark',I,P,C],['coral',C,I,P]])await shot('brothers-'+n,1080,1080,wrap(1080,1080,'-235 -258 470 470',bg,duo(c,x)),false);
const cell=(c,x)=>poses(c,x).map(([n,s],i)=>`<g transform="translate(${200+i%4*400} ${250+(i>>2)*420})">${s}</g>`).join('');
await shot('sheet-light',2400,1380,wrap(2400,1380,'0 0 1600 920',P,cell(I,C)),false);await shot('sheet-dark',2400,1380,wrap(2400,1380,'0 0 1600 920',I,cell(P,C)),false);await b.close()})()
