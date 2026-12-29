const P=require('./shape.json').g;let id=0;
const EY={open:[1,0,0],up:[1,8,-16],big:[1.18,4,0]};
function eyes(k,ink,ring,gl){const L=[[568,345],[706,345]];let o='';
 L.forEach(([x,y],i)=>{ if(k=='blink'||(k=='wink'&&i==1))o+=`<path d="M${x-38} ${y+6}q38 26 76 0" fill="none" stroke="${ink}" stroke-width="19" stroke-linecap="round"/>`;
 else if(k=='happy')o+=`<path d="M${x-38} ${y+20}q38 -58 76 0" fill="none" stroke="${ink}" stroke-width="21" stroke-linecap="round"/>`;
 else{let[s,dx,dy]=EY[k]||EY.open;s*=1.22;const q=i?.95:1;o+=`<g transform="translate(${x+dx} ${y+dy}) scale(${s*q} ${s})"><ellipse rx="${37}" ry="50" fill="${ink}" ${ring?`stroke="${ring}" stroke-width="9"`:''}/>${gl?`<ellipse cx="10" cy="-20" rx="10.5" ry="13" fill="${gl}"/>`:''}</g>`}});return o}
// skin: pearl (white to coral light), ink, white
module.exports=function(o={}){const{skin='pearl',eye='open',echo=true,dot='#FF4D55'}=o,n='m'+(id++);
 const blob=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
 let fill,ink='#121212',ring='#fff',gl='#fff',ec=['#FF4D55','#8f333a'];
 if(skin=='pearl')fill=`<rect width="1000" height="1000" fill="#fff"/><g filter="url(#${n}b)">${blob(470,470,150,'#FFB3A6',.95)}${blob(800,470,120,'#FFC9B8',.9)}${blob(690,560,130,'#FF7A72',.95)}${blob(400,590,90,'#FF8E88',.8)}${blob(660,730,130,'#FF4D55')}${blob(560,840,110,'#F23A48')}${blob(410,840,90,'#C22F3D')}${blob(330,770,70,'#8f2a35')}${blob(430,250,110,'#FFE3DA',.8)}${blob(480,690,46,'#FF5E60')}</g>`;
 if(skin=='ink'){fill=`<rect width="1000" height="1000" fill="#121212"/><g filter="url(#${n}b)">${blob(480,200,190,'#3a3233',.9)}${blob(640,760,150,'#7e2d34')}${blob(480,850,130,'#FF4D55')}${blob(360,790,90,'#FF6A66')}${blob(400,610,70,'#5a262b')}</g>`;ink='#fff';ring='';gl='#121212'}
 if(skin=='white'){fill=`<rect width="1000" height="1000" fill="#fff"/><g filter="url(#${n}b)">${blob(620,800,150,'#FFD3CC')}${blob(400,830,120,'#FFB0A8')}</g>`;ec=['#ffffff66','#ffffff44'];}
 if(skin=='flat'){fill=`<rect width="1000" height="1000" fill="${o.color||'#FF4D55'}"/>`;ink=o.ink||'#fff';ring='';gl=''}
 return `<defs><clipPath id="${n}c"><path d="${P}"/></clipPath><filter id="${n}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="52"/></filter><filter id="${n}r" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter></defs>`
 +(echo?`<path d="${P}" fill="${ec[1]}" transform="translate(-34 26)"/><path d="${P}" fill="${ec[0]}" transform="translate(-17 13)"/>`:'')
 +`<g clip-path="url(#${n}c)">${fill}${skin!='flat'?`<path d="${P}" fill="none" stroke="#fff" stroke-width="${skin=='ink'?10:26}" opacity="${skin=='ink'?.28:.85}" filter="url(#${n}r)"/>`:''}</g>`
 +eyes(eye,ink,ring,gl)+`<circle cx="284" cy="712" r="37" fill="${dot}"/><circle cx="306" cy="622" r="0" fill="${dot}" opacity=".75"/>`}
