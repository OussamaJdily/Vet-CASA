const DUR=12,WD=['websites*','shops*','menus*','portfolios*','brands*','yours*'],SITE=[['obj',0,'OBJ'],['scoop',0,'Scoop'],['sarsif3',30,'Sarsif Food'],['navarro',0,'Carter Studio'],['kringle2',14,'Kringle']];
const LAND=[1,2,3,4,5,6.5],rol=t=>{let p=-1.2+1.2*eo(rgg(t,.45,1.0));for(let i=1;i<5;i++)p+=eio(rgg(t,LAND[i]-.42,LAND[i]+.06));return p+7*eio(rgg(t,5.55,6.6))};
const SEQ=[0,1,2,3,4,0,1,2,3,4,0,5],HUE=[['130,90,255','255,77,85'],['255,120,150','255,150,90'],['255,190,40','255,77,85'],['255,90,40','196,120,255'],['190,235,70','60,90,255'],['255,77,85','196,120,255']];
const hold=[1,2,3,4,5,6.5],fr=(k,t)=>{const s=SITE[k];return Math.floor(cl(s[1]+Math.max(0,(t-hold[k]+.1))*30,0,k==4?49:71))};
window.need=async t=>{const L=[];SITE.forEach((s,k)=>{const f=t>5.5?s[1]+12:fr(k,t);L.push(key(s[0]+'_d',f),key(s[0]+'_m',f))});await want(L)};
const mx=(a,b,u)=>{const A=a.split(',').map(Number),B=b.split(',').map(Number);return A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')};
function glow(X,Y,r,c,a){const g=x.createRadialGradient(X,Y,0,X,Y,r);for(let i=0;i<=40;i++){const u=i/40;g.addColorStop(u,`rgba(${c},${a*Math.pow(1-u*u,2)})`)}x.fillStyle=g;x.fillRect(0,0,W,H)}
const RL=mk(W,700);
function dark(t){x.fillStyle='#0b0909';x.fillRect(0,0,W,H);const p=rol(t),i0=cl(Math.floor(p),0,10),f=cl(p-i0),h=HUE[SEQ[i0]],h2=HUE[SEQ[i0+1]];glow(830+70*Math.sin(t*.7),420,900,mx(h[0],h2[0],f),.80);glow(150,1500+60*Math.sin(t*.8),980,mx(h[1],h2[1],f),.72);head('#fff');
 const out=eio(rgg(t,7.3,7.7)),a=eo(rgg(t,-.3,.1));x.save();x.globalAlpha=a*(1-out);word('we build',M-6,440-120*out,T2,'#fff');x.restore();
 // the roller: one word in focus, neighbours fading
 {const o=x;x=RL.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,W,700);for(let j=Math.floor(p)-1;j<=Math.ceil(p)+1;j++)if(j>=0&&j<12){const s=WD[SEQ[j]],d=j-p;word(s,M-6,350+d*210,fitz(s,IW-10,T1),'#fff',{sr:t*.8+d*3})}x.globalCompositeOperation='destination-in';const m=x.createLinearGradient(0,0,0,700);m.addColorStop(.272,'rgba(0,0,0,0)');m.addColorStop(.292,'#000');m.addColorStop(.568,'#000');m.addColorStop(.592,'rgba(0,0,0,0)');x.fillStyle=m;x.fillRect(0,0,W,700);x=o;x.save();x.globalAlpha=1-out;x.drawImage(RL,0,275-120*out);x.restore()}
 // the work: a carousel locked to the roller, one site per word
 const T=window.FT,GR=t=>{const u=t<6.45?0:1-Math.exp(-7*(t-6.45))*Math.cos(9*(t-6.45));return{x:500,y:640-250*u+8*Math.sin(t*3),h:430,r:.02*Math.sin(t*2)}};
 const pd=Math.max(0,p);const near=[];for(let j=Math.floor(pd)-1;j<=Math.ceil(pd)+1;j++)if(j>=0&&j<12&&Math.abs(j-pd)<.98)near.push(j);near.sort((a,b)=>Math.abs(b-pd)-Math.abs(a-pd)).slice(-2).forEach((j,k)=>{const d=j-pd,s=SITE[SEQ[j]],yours=j==11,en=eo(rgg(t,-.4,.55)),ff=t>5.5&&!yours?s&&s[1]+12:s&&fr(SEQ[j],T);
  if(yours)browser(k,null,'your website',()=>{x.fillStyle='#F4F3EF';x.fillRect(0,52,BW,625);gho(t,GR,{open:[blink(t,7.0,8.1),blink(t,7.0,8.1)],look:[0,-26*sm(rgg(t,6.9,7.1))]});starAt(715,200,46*bk(rgg(t,6.75,7.1)),t,INK)});else browser(k,IMG[key(s[0]+'_d',ff)],s[2]);
  const X=W/2+d*1150,Y=1010+640*(1-en)*(j==0?1:0);turn(DB[k],X,Y,952,BH*.952,d*1.15+(yours?0:.10-.05*Math.sin(t)));
  if(!yours){phone(k,IMG[key(s[0]+'_m',ff)]);const pk=.80;turn(DP[k],X+W/2-M-(PW+32)*pk/2+30*d,1240+(Y-1010)*1.3,(PW+32)*pk,(PH+32)*pk,d*1.5-.12)}});
 // offer
 if(t>7.35){const u=eo(rgg(t,7.45,7.9));rise(0,330,W,290,()=>word('want one?',W/2,540+260*(1-u),T1,'#fff',{c:1}));pill('comment SITE',W/2,1500,164,CO,'#fff',bk(rgg(t,7.75,8.15))*beat(t))}}
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';if(t<9.1)dark(t);const u=rgg(t,8.45,9.1);if(u>=1)endcard(t,8.95);else if(u>0){starAt(716*.952+64,890,grow(u,44)*1.1,u*1.6,CO);door(716*.952+64,890,grow(Math.max(0,u-.05)/.95,44),u*1.6,()=>endcard(t,8.95))}}
const FAST=[[.3,1.1],[1.55,2.1],[2.55,3.1],[3.55,4.1],[4.55,5.1],[5.55,6.65],[7.3,8.1],[8.5,10]];const SUB=t=>FAST.some(w=>t>=w[0]&&t<=w[1])?(t>5.6&&t<6.6?22:14):5;
