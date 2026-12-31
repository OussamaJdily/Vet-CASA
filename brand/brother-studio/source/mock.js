const {chromium}=require('playwright'),fs=require('fs'),d=JSON.parse(fs.readFileSync('d.json'));
const I='#121212',C='#FF4D55',P='#F4F3EF',B='position:absolute;';
const mk=(w,f,x='')=>`<svg style="width:${w}px;display:block;${x}" viewBox="-92 -113 184 218"><path fill="${f}" d="${d.M}"/></svg>`;
const hz=(w,a,b,x='')=>`<svg style="width:${w}px;display:block;${x}" viewBox="0 0 1000 200">${d.H.replace(/FM/g,a).replace(/FT/g,b)}</svg>`;
const tw=(w,a,b,x='')=>`<svg style="width:${w}px;display:block;${x}" viewBox="0 0 500 240">${d.TW2.replace(/FM/g,a).replace(/FT/g,b)}</svg>`;
const noise=(o,f)=>`<svg style="${B}inset:0;width:100%;height:100%;opacity:${o};mix-blend-mode:overlay"><filter id="n${f*1000|0}"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="5"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 1.4 0 0 0 -.3"/></filter><rect width="100%" height="100%" filter="url(#n${f*1000|0})"/></svg>`;
const f='font:500 21px Hanken Grotesk,sans-serif;line-height:1.4;';
const card=(x,y,b,h)=>`<div style="${B}left:${x}px;top:${y}px;width:520px;height:312px;background:${b};border-radius:4px;box-shadow:-2px 3px 0 ${b==P?'#c9c7c0':'#000'},-4px 5px 0 ${b==P?'#b9b7b0':'#000'},-14px 22px 26px rgba(0,0,0,.32),-46px 74px 80px rgba(0,0,0,.28)"><div style="${B}inset:0;overflow:hidden;border-radius:4px">${h}<div style="${B}inset:0;background:linear-gradient(115deg,rgba(255,255,255,.12),transparent 50%)"></div></div></div>`;
const S={
symbol:`<div style="${B}inset:0;background:${C}"></div>${mk(840,I,B+'left:120px;top:177px')}`,
cards:`<div style="${B}inset:0;background:linear-gradient(150deg,#dcdad4,#b9b7b0)"></div>${noise(.35,.7)}<div style="${B}inset:0;perspective:2600px"><div style="${B}inset:0;transform:scale(1.08) rotateX(30deg) rotateZ(-20deg)">
${card(-110,190,I,mk(150,C,B+'left:185px;top:67px'))}${card(450,190,P,hz(330,I,I,B+'left:32px;top:34px')+`<div style="${B}left:42px;bottom:36px;${f}color:${I}">Websites<br>Online shops<br>SEO, branding</div>`)}${card(100,545,C,mk(640,I,B+'left:-60px;top:-160px'))}${card(660,545,I,tw(300,P,P,B+'left:110px;top:84px'))}${card(-110,900,P,mk(150,I,B+'left:185px;top:67px'))}${card(450,900,I,hz(400,C,P,B+'left:60px;top:116px'))}</div></div>
<div style="${B}inset:0;background:linear-gradient(120deg,rgba(255,255,255,.18),transparent 50%,rgba(0,0,0,.22))"></div>`,
sign:`<div style="${B}inset:0;background:linear-gradient(#3a3a3d,#232325)"></div>${noise(.5,.012)}${noise(.45,.5)}
${[360,1040].map(y=>`<div style="${B}left:0;right:0;top:${y}px;height:3px;background:rgba(0,0,0,.4);box-shadow:0 1px 0 rgba(255,255,255,.06)"></div>`).join('')}<div style="${B}left:539px;top:0;bottom:0;width:3px;background:rgba(0,0,0,.32)"></div>
<div style="${B}inset:0;background:radial-gradient(ellipse 520px 560px at 50% 50%,rgba(255,77,85,.34),transparent 72%)"></div>
${mk(430,'#ff5a60',B+'left:325px;top:421px;filter:blur(34px);opacity:.95')}${mk(430,'#ffd9d4',B+'left:325px;top:421px;filter:blur(9px)')}${mk(430,'#070708',B+'left:329px;top:428px')}${mk(430,'#1b1b1e',B+'left:325px;top:421px')}
<div style="${B}inset:0;background:radial-gradient(circle at 50% 50%,transparent 35%,rgba(0,0,0,.72))"></div>`,
billboard:`<div style="${B}inset:0;background:linear-gradient(#aebfcb,#dfe3e2 62%,#ecebe6)"></div>
<div style="${B}left:0;right:0;bottom:0;height:300px;background:linear-gradient(#4b4c4e,#2f3032)"></div><div style="${B}left:0;right:0;bottom:300px;height:26px;background:#8d8c88"></div>
${[190,850].map(x=>`<div style="${B}left:${x}px;top:760px;width:40px;height:330px;background:linear-gradient(90deg,#1a1a1b,#48484a 40%,#1a1a1b)"></div>`).join('')}
<div style="${B}left:120px;top:1076px;width:840px;height:26px;border-radius:50%;background:rgba(0,0,0,.35);filter:blur(10px)"></div>
<div style="${B}left:50px;top:270px;width:980px;height:510px;background:${I};box-shadow:0 0 0 12px #1f1f21,0 0 0 14px #555,0 30px 50px rgba(0,0,0,.3);overflow:hidden"><div style="${B}left:0;top:0;width:430px;height:510px;background:${C};overflow:hidden">${mk(310,I,B+'left:60px;top:71px')}</div><div style="${B}left:478px;top:52px;font:700 76px/1.0 Hanken Grotesk;letter-spacing:-.035em;color:${P}">We guard<br>your brand.</div>${hz(330,C,P,B+'left:466px;bottom:34px')}<div style="${B}inset:0;background:linear-gradient(100deg,rgba(255,255,255,.1),transparent 40%)"></div></div>${noise(.22,.8)}`};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
const D='../../fonts/node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-',face=[500,700].map(w=>`@font-face{font-family:Hanken Grotesk;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(D+w+'-normal.woff2').toString('base64')})}`).join('');
for(const k in S){await p.setContent(`<style>${face}*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;position:relative;overflow:hidden}</style>${S[k]}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`out/scene-${k}.png`})}await b.close()})()
