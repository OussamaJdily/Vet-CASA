const{chromium}=require('playwright');const fs=require('fs');const m=require('./g.js');fs.mkdirSync('out',{recursive:true});
const K='linear-gradient(#2c2a2b,#171516 45%,#0f0d0d)',D='linear-gradient(#121212 40%,#1a1414 50%,#2b181a 60%,#3d1d20 70%,#542327 80%,#69282e 90%,#7e2d34)',C='linear-gradient(#ff6a66,#ee3244)';
const VB='-55 -45 1130 1130',T='160 120 680 780';
const svg=(o,vb=VB,st='width:100%;height:100%')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" style="${st};display:block;overflow:visible">${m(o)}</svg>`;
const icon=(w,bg,o,sh='')=>`<div style="width:${w}px;height:${w}px;border-radius:${w*.235}px;background:${bg};position:relative;overflow:hidden;box-shadow:inset 0 ${w*.004}px ${w*.005}px #ffffff38${sh};flex:none">${svg(o)}</div>`;
const css=`<meta charset=utf-8><style>@font-face{font-family:SG;font-weight:700;src:url(nm/node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2)}*{box-sizing:border-box;margin:0}body{font-family:SG;font-weight:700;background:transparent}.a{position:absolute}</style>`;
const S=',0 50px 90px -20px #00000059,0 14px 30px #00000033';
const wm=(z,c)=>`<div style="font-size:${z}px;line-height:.93;letter-spacing:-.02em;color:${c}">oussama<br>jdily<br>studio<span style="color:#FF4D55">.</span></div>`;
const show=`<div style="width:1360px;height:980px;background:#DEDDDC;display:flex;align-items:center;justify-content:center">${icon(540,K,{},S)}</div>`;
const board=`<div style="width:1080px;height:1350px;background:#DEDDDC;position:relative;overflow:hidden"><div class=a style="left:56px;top:52px">${wm(40,'#121212')}</div>
<div class=a style="left:250px;top:190px">${icon(580,K,{},S)}</div>
<div class=a style="left:60px;right:60px;top:880px;display:flex;justify-content:space-between">${icon(216,D,{})}${icon(216,C,{skin:'white',dot:'#fff',shadow:false})}${icon(216,'#fff',{skin:'ink',shadow:false})}${icon(216,'#7e2d34',{skin:'flat',color:'#fff',ink:'#7e2d34'})}</div>
<div class=a style="left:0;right:0;bottom:0;height:200px;background:#121212;display:flex;justify-content:center;gap:92px;padding-top:26px">${['open','happy','wink','blink'].map(e=>svg({eye:e,dot:'',shadow:false},T,'width:130px;height:149px')).join('')}</div></div>`;
(async()=>{const b=await chromium.launch();const go=async(f,h,w,H,s)=>{const p=await b.newPage({viewport:{width:w,height:H},deviceScaleFactor:s});fs.writeFileSync('p_'+f+'.html',css+h);await p.goto('file://'+__dirname+'/p_'+f+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(100);await p.screenshot({path:`out/${f}.png`,omitBackground:true});await p.close()};
await Promise.all([go('ghost-icon-showcase',show,1360,980,2),go('ghost-board-4x5',board,1080,1350,2),go('ghost-icon',icon(1024,K,{}),1024,1024,1),go('ghost-icon-gradient',icon(1024,D,{}),1024,1024,1),go('ghost-icon-coral',icon(1024,C,{skin:'white',dot:'#fff',shadow:false}),1024,1024,1),go('ghost-icon-light',icon(1024,'#fff',{skin:'ink',shadow:false}),1024,1024,1),
go('ghost-profile-square',`<div style="width:1080px;height:1080px;background:${K};padding:110px">${svg({},'-30 -20 1080 1080')}</div>`,1080,1080,1),
...['open','happy','wink','blink'].map(e=>go('ghost-'+e+'-transparent',`<div style="width:680px;height:780px">${svg({eye:e,dot:'',shadow:false},T)}</div>`,680,780,2))]);
const f=(n,o,v)=>fs.writeFileSync(`out/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v||T}">${m({shadow:false,dot:'',...o})}</svg>`);f('ghost-colour',{});f('ghost-colour-with-dot',{dot:'#FF4D55'},'160 80 820 820');f('ghost-ink',{skin:'ink'});f('ghost-one-colour-coral',{skin:'flat',color:'#FF4D55'});f('ghost-one-colour-black',{skin:'flat',color:'#121212'});
await b.close()})()
