const {chromium}=require('playwright'),fs=require('fs'),L=require('./lib.js'),T=JSON.parse(fs.readFileSync('txt.json'));fs.mkdirSync('out3',{recursive:true});
const INK='#121212',PAP='#F1F0EC',CO='#FF4D55';let u=0;
const svg=(vb,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${b}</svg>`;const VB='133 132 750 750';
const words=(c,X,Y,s)=>['oussama','jdily','studio'].map((w,i)=>`<path transform="translate(${X} ${Y+i*s*.93}) scale(${s/100})" d="${T[w].d}" fill="${c}"/>`).join('')+`<circle cx="${X+(T.studio.w+7.5)*s/100}" cy="${Y+2*s*.93-.075*s}" r="${.082*s}" fill="${CO}"/>`;

const G=require('./pearl.js').ghost;const DOT=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${CO}"/>`;
const LG=[[0,'#121212'],[.44,'#121212'],[.535,'#1a1414'],[.625,'#2b181a'],[.72,'#3d1d20'],[.815,'#542327'],[.905,'#69282e'],[1,'#7e2d34']];
const lg=i=>`<linearGradient id="t${i}" x1="0" y1="0" x2="0" y2="1">${LG.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;const CSS=`linear-gradient(${LG.map(([o,c])=>c+' '+o*100+'%').join(',')})`;
const soft=(i,k=.5)=>`<filter id="s${i}" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="30"/></filter>`,sh=(i,k)=>`<path d="${L.B}" transform="translate(0 34)" fill="#000" fill-opacity="${k}" filter="url(#s${i})"/>`;
const tile=(r,k)=>{const i=u++,s=k=='s';return svg('0 0 1000 1000',`<defs>${lg(i)}<linearGradient id="e${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset=".4" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#FF8A8F" stop-opacity=".28"/></linearGradient>${soft(i)}</defs><rect width="1000" height="1000" rx="${r}" fill="url(#t${i})"/>${r?`<rect x="2.5" y="2.5" width="995" height="995" rx="${r-2}" fill="none" stroke="url(#e${i})" stroke-width="5"/>`:''}<g transform="translate(${s?490:478} ${s?505:522}) scale(${s?1.12:.90}) translate(-508 -507)">${sh(i,.5)}${G('sunset',s?{rim:1,e:46}:{})}</g>${s?'':DOT(800,212,42)}`)};
const real=(w,h,z)=>{const i=u++;return svg(`0 0 ${w} ${h}`,`<defs>${lg(i)}${soft(i)}</defs><rect width="${w}" height="${h}" fill="url(#t${i})"/><g transform="translate(${w/2} ${h/2}) scale(${z}) translate(-890 -372)"><g transform="translate(-206 -130)">${sh(i,.4)}${G('sunset')}</g>${words('#fff',700,234,262)}</g>`)};
const stack=(w,h,z)=>{const i=u++;return svg(`0 0 ${w} ${h}`,`<defs>${lg(i)}${soft(i)}</defs><rect width="${w}" height="${h}" fill="url(#t${i})"/><g transform="translate(${w/2} ${h/2}) scale(${z}) translate(-526 -770)"><g transform="translate(-232 -158)">${sh(i,.4)}${G('sunset')}</g>${words('#fff',0,1010,262)}</g>`)};

const full=c=>`<g transform="translate(-206 -130)">${G('sunset')}</g>`+words(c,700,234,262);
const icon=(w,x='')=>`<div style="width:${w}px;border-radius:${w*.228}px;box-shadow:0 ${w*.012}px ${w*.03}px rgba(0,0,0,.26),0 ${w*.05}px ${w*.13}px rgba(40,14,18,.26);${x}">${tile(228).replace('<svg ','<svg style="display:block;width:100%" ')}</div>`;
const S=(vb,b,w,x='')=>`<div style="width:${w}px;${x}">${svg(vb,b).replace('<svg ','<svg style="display:block;width:100%;overflow:visible" ')}</div>`;
const mid='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;';
(async()=>{const b=await chromium.launch(),p=await b.newPage();
const shot=async(f,w,H,bg,h)=>{await p.setViewportSize({width:w,height:H});await p.setContent(`<body style="margin:0;background:${bg};overflow:hidden">${h}`);await p.screenshot({path:`out4/${f}.png`})};
await shot('profile',2048,2048,'#121212',tile(0).replace('<svg ','<svg style="display:block;width:100%" '));
// cover: logo tile and name on the soft grey, all inside the part every app keeps
await shot('cover',2560,1440,'#DEDEDE',`<div style="${mid}gap:150px;top:-10px">${icon(640)}${S('0 0 1105 745',words('#121212',0,234,262),960)}</div>`);
// flat pictures for the cards of the reel
await shot('icon',1000,1250,'#DEDEDE',`<div style="${mid}">${icon(640)}</div>`);
await shot('phone',1000,1280,'#FF4D55',`<div style="${mid}"><div style="width:560px;height:1090px;border-radius:92px;background:#0b0a0a;padding:20px;box-shadow:0 50px 110px rgba(0,0,0,.55),inset 0 0 0 3px #5a4a4c"><div style="position:relative;height:100%;border-radius:74px;background:#DEDEDE;overflow:hidden"><div style="position:absolute;left:50%;top:24px;width:150px;height:42px;margin-left:-75px;border-radius:30px;background:#0b0a0a"></div><div style="${mid}flex-direction:column;gap:64px">${icon(300)}${S('0 0 1105 745',words('#121212',0,234,262),330,'margin-left:14px')}</div></div></div></div>`);
const card=(bg,c,x)=>`<div style="position:absolute;width:760px;height:440px;border-radius:26px;background:${bg};box-shadow:0 40px 80px rgba(0,0,0,.4);${x}"><div style="${mid}">${S('0 0 1810 745',full(c),520)}</div></div>`;
await shot('cards',1000,1280,'#2a1518',card('#F1F0EC','#121212','left:190px;top:250px;transform:rotate(9deg)')+card(CSS,'#fff','left:60px;top:600px;transform:rotate(-8deg)'));
await b.close()})()
