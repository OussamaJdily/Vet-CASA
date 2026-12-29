const{chromium}=require('playwright');const fs=require('fs');const m=require('./mascot.js');fs.mkdirSync('out',{recursive:true});
const D='linear-gradient(#121212 42%,#1a1414 52%,#2b181a 61%,#3d1d20 71%,#542327 81%,#69282e 91%,#7e2d34)',C='linear-gradient(#ff6a66,#f23a48)';
const VB='-60 -50 1120 1080',T='130 20 700 900';
const svg=(o,vb=VB,st='width:100%;height:100%')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" style="${st};display:block;overflow:visible">${m(o)}</svg>`;
const icon=(w,bg,o,x='')=>`<div style="width:${w}px;height:${w}px;border-radius:${w*.225}px;background:${bg};position:relative;overflow:hidden;box-shadow:inset 0 ${w*.004}px ${w*.006}px #ffffff30;flex:none;${x}">${svg(o)}</div>`;
const css=`<meta charset=utf-8><style>@font-face{font-family:SG;font-weight:500;src:url(nm/node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2)}@font-face{font-family:SG;font-weight:700;src:url(nm/node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2)}*{box-sizing:border-box;margin:0}body{font-family:SG;font-weight:700;color:#fff;letter-spacing:-.03em;background:transparent}.a{position:absolute}b{color:#FF4D55}</style>`;
const wm=(sz,c='#fff')=>`<div style="font-size:${sz}px;line-height:.93;letter-spacing:-.02em;color:${c}">oussama<br>jdily<br>studio<b>.</b></div>`;
const hero=`<div style="width:1080px;height:1350px;background:${D};position:relative;overflow:hidden">
<div class=a style="left:190px;top:330px;width:760px;height:760px;border-radius:50%;background:radial-gradient(#ff4d5566,#ff4d5522 45%,#ff4d5500 70%)"></div>
<div class=a style="left:64px;top:60px">${wm(44)}</div>
<div class=a style="left:190px;top:215px;width:700px">${svg({},T,'width:700px;height:900px')}</div>
<div class=a style="left:58px;bottom:52px;font-size:176px;line-height:.9;letter-spacing:-.055em">meet ojo<b>.</b></div></div>`;
const L=(t)=>`<div style="font-size:25px;font-weight:500;letter-spacing:-.01em;opacity:.62;margin-bottom:26px">${t}</div>`;
const G=(e)=>`<div style="width:216px;height:262px">${svg({eye:e},T,'width:204px;height:262px')}</div>`;
const sheet=`<div style="width:1080px;height:1350px;background:#F1F0EC;color:#121212;position:relative;overflow:hidden">
<div class=a style="left:60px;top:54px;font-size:96px;line-height:.92;letter-spacing:-.055em">o + j + <b>.</b> = ojo</div>
<div class=a style="right:60px;top:60px">${wm(30,'#121212')}</div>
<div class=a style="left:60px;top:206px;display:flex;gap:30px">${icon(300,D,{})}${icon(300,C,{skin:'white',dot:'#fff'})}${icon(300,'#fff',{skin:'ink'})}</div>
<div class=a style="left:0;right:0;top:566px;height:446px;background:${D.replace('42%','20%')};color:#fff;padding:44px 60px 0">${L('One character, many moods')}<div style="display:flex;justify-content:space-between;margin:0 -8px">${['open','happy','wink','blink'].map(G).join('')}</div></div>
<div class=a style="left:60px;top:1058px">${L('Works tiny')}<div style="display:flex;gap:24px;align-items:flex-end">${icon(150,D,{})}${icon(96,D,{})}${icon(60,D,{})}${icon(36,D,{})}</div></div>
<div class=a style="left:560px;top:1058px">${L('Works in one colour')}<div style="display:flex;gap:34px;align-items:flex-end">${['#FF4D55','#7e2d34','#121212'].map(c=>svg({skin:'flat',color:c,ink:'#F1F0EC',echo:false,dot:c},T,'width:130px;height:167px')).join('')}</div></div></div>`;
(async()=>{const b=await chromium.launch();
 const go=async(f,html,w,h,s)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s});fs.writeFileSync('p_'+f+'.html',css+html);await p.goto('file://'+__dirname+'/p_'+f+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.screenshot({path:`out/${f}.png`,omitBackground:true});await p.close()};
 await Promise.all([go('ojo-poster-4x5',hero,1080,1350,2),go('ojo-identity-sheet-4x5',sheet,1080,1350,2),
 go('ojo-icon-dark',icon(1024,D,{}),1024,1024,1),go('ojo-icon-coral',icon(1024,C,{skin:'white',dot:'#fff'}),1024,1024,1),go('ojo-icon-light',icon(1024,'#fff',{skin:'ink'}),1024,1024,1),
 go('ojo-profile-square',`<div style="width:1080px;height:1080px;background:${D};padding:130px">${svg({})}</div>`,1080,1080,1),
 ...['open','happy','wink','blink'].map(e=>go('ojo-'+e+'-transparent',`<div style="width:700px;height:900px">${svg({eye:e},T)}</div>`,700,900,2))]);
 const f=(n,o)=>fs.writeFileSync(`out/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${T}">${m(o)}</svg>`);
 f('ojo-colour',{});f('ojo-white',{skin:'white',dot:'#fff'});f('ojo-ink',{skin:'ink'});f('ojo-one-colour-coral',{skin:'flat',color:'#FF4D55',ink:'#fff',echo:false});f('ojo-one-colour-black',{skin:'flat',color:'#121212',ink:'#fff',echo:false,dot:'#121212'});
 await b.close()})()
