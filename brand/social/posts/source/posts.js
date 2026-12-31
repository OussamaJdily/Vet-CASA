// 1080 x 1350 posts drawn at 2x. same kit as the films
cv.width=2160;cv.height=2700;x=main;
for(const k of['shadowBlur','shadowOffsetX','shadowOffsetY']){const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,k);Object.defineProperty(main,k,{get(){return d.get.call(this)},set(v){d.set.call(this,v*2)}})}
{const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'filter');Object.defineProperty(main,'filter',{get(){return d.get.call(this)},set(v){d.set.call(this,v.replace(/([\d.]+)px/g,(m,n)=>n*2+'px'))}})}
const bg=c=>{x.fillStyle=c;x.fillRect(0,0,W,H)},hd=(c,n,sc)=>{tile(M+36,100,72,0,0);word('oussama jdily studio*',M+90,115,44,c,{sc});if(n)line(n,W-M,115,40,c,'right')};
function glow(X,Y,r,c,a){const g=x.createRadialGradient(X,Y,0,X,Y,r);for(let i=0;i<=40;i++){const u=i/40;g.addColorStop(u,`rgba(${c},${a*Math.pow(1-u*u,2)})`)}x.fillStyle=g;x.fillRect(0,0,W,H)}
const nt=(a,b)=>{bg('#0b0909');glow(860,260,820,a,.85);glow(120,1180,820,b,.75)};
const sst=(X,Y,R,r,c)=>{x.save();x.shadowColor='rgba(0,0,0,.32)';x.shadowBlur=40;x.shadowOffsetX=-14;x.shadowOffsetY=24;starAt(X,Y,R,r,c);x.restore()};
const LG=mk(2160,2700),G=(X,Y,h,r=-.03,lk=[-6,0],al=1)=>{const d=()=>gho(2,()=>({x:X,y:Y,h,r}),{open:[1,1],look:lk});if(al==1)return d();const o=x;x=LG.getContext('2d');x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,W,H);d();x=o;x.save();x.globalAlpha=al;x.drawImage(LG,0,0,W,H);x.restore()};
const I=(n,i)=>IMG[key(n,i)];
const WL=[['scoop_m',0],['slice_m',12],['sarsif3_m',60],['kringle2_m',30],['navarro_m',5],['barbor_m',55],['obj_m',4],['sarsif3_m',44],['scoop_m',70]];
function wall(){bg('#121212');const w=236,h=w*844/390,g=14,O=[[2,5,1],[0,3,7],[8,4,6],[5,1,2],[3,0,7]];for(let c=0;c<5;c++)for(let r=0;r<3;r++){const X=W/2-w/2+(c-2)*(w+g),Y=725-h/2+(r-1)*(h+g)+(c%2?150:0)-(c%2?h*.45:0),m=I(...WL[O[c][r]]);x.save();x.beginPath();x.roundRect(X,Y,w,h,30);x.clip();x.drawImage(m,X,Y,w,h);x.restore()}}
function site(co,ti,nm,ft,n,di,mi,dk=CO,sg=1){bg(co);hd(INK,'',dk);const z=fitz(ti,IW,150);word(ti,M-4,300,z,INK,{sc:dk});line(nm,M,376,48,INK,'left',700);line(ft,M+tw(nm,48)+28,376,48,'rgba(18,18,18,.66)');browser(0,I(n+'_d',di),nm);turn(DB[0],W/2,758,952,BH*.952,-.07*sg);phone(0,I(n+'_m',mi));const k=.74;turn(DP[0],W-M-(PW+32)*k/2+4,930,(PW+32)*k,(PH+32)*k,.10*sg,.015);line('want one like this?',M+4,1168,42,INK);at(M+200,1246,1,0,()=>{rr(-200,-58,400,116,58,INK);x.save();x.font='700 54px SG';x.letterSpacing='-2.2px';x.textAlign='center';x.fillStyle='#fff';x.fillText('comment SITE',0,18);x.restore()})}
function grey(k){browser(k,null,'',()=>{x.fillStyle='#E9E7E3';x.fillRect(0,0,BW,BH);x.fillStyle='#DAD7D2';x.fillRect(0,0,BW,52);for(let i=0;i<3;i++)circ(34+i*27,26,8,'#c4c0ba');const c='#D3CFC9';rr(50,96,150,34,17,c);for(let i=0;i<3;i++)rr(600+i*120,96,90,34,17,c);rr(50,200,520,66,12,c);rr(50,284,400,66,12,c);rr(50,384,460,22,11,c);rr(50,420,380,22,11,c);rr(50,484,210,64,32,c);rr(630,190,320,370,20,c);rr(50,600,900,40,12,c)})}
const rows=(L,y,z,g,c)=>L.forEach((l,i)=>word(l,M-6,y+i*g,z,c,{sc:c==CO?INK:CO}));
const pg=n=>line(n+'/6',W-M,115,40,INK,'right');
const P={
'01-real-work':()=>{bg(PAPR);hd(INK);const z=150;word('real websites',W/2,290,z,INK,{c:1});x.save();x.shadowColor='rgba(0,0,0,.30)';x.shadowBlur=60;x.shadowOffsetY=30;starAt(W/2,725,398,0,'#121212');x.restore();door(W/2,725,400,0,wall);word('real work*',W/2,1262,z,INK,{c:1})},
'02-no-website-built':()=>{bg(PAPR);hd(INK);const z=330,ax=828,ay=522,a=.16,X=y=>ax-Math.tan(a)*(y-ay),cut=l=>{x.beginPath();x.moveTo(X(0),0);x.lineTo(X(H),H);x.lineTo(l?-99:W+99,H);x.lineTo(l?-99:W+99,0);x.closePath();x.clip()};
  word('no website?',M-4,270,104,'#98938d');word('built',M-14,574,z,INK);
  x.save();cut(1);browser(0,I('navarro_d',2),'Carter Studio');turn(DB[0],W/2,970,952,BH*.952,0);x.restore();x.save();cut(0);grey(1);turn(DB[1],W/2,970,952,BH*.952,0,0,.12);x.restore();
  x.save();x.strokeStyle=CO;x.lineWidth=7;x.beginPath();x.moveTo(ax,ay);x.lineTo(X(H),H);x.stroke();x.restore();sst(ax,ay,84,0,CO)},
'03-want-one':()=>{nt('255,77,85','196,120,255');hd('#fff');word('want one?',W/2,340,fitz('want one?',IW,220),'#fff',{c:1});browser(0,null,'your website',()=>{x.fillStyle=PAPR;x.fillRect(0,52,BW,625);gho(2,()=>({x:490,y:378,h:450,r:-.02}),{open:[1,1],look:[0,-10]});starAt(715,180,50,.1,INK)});turn(DB[0],W/2,762,952,BH*.952,0);pill('comment SITE',W/2,1210,160,CO,'#fff')},
'04-barbershop':()=>site('#F3B071','barbershop*','Barbor','online booking','barbor',2,55),
'06-fast-food':()=>site('#FFC61A','fast food*','Sarsif Food','order online','sarsif3',44,60,CO,-1),
'07-we-build':()=>{nt('130,90,255','255,77,85');hd('#fff');line('we build',M,250,64,'#fff','left',700);['websites*','portfolios*','shops*','menus*','brands*'].forEach((l,i)=>word(l,M-7,410+i*168,164,'#fff'));phone(0,I('kringle2_m',30));turn(DP[0],850,915,300,300*(PH+32)/(PW+32),.26,.06);line('for barbers, shops, restaurants, studios and you.',M,1286,40,'rgba(255,255,255,.88)')},
'08-fashion-store':()=>site('#F8CBD5','fashion store*','Scoop','online shop','scoop',2,70),
'09-studio':()=>{bg(CO);sst(1010,170,200,.25,INK);sst(20,1310,190,-.2,INK);tile(W/2,470,440);word('oussama jdily studio*',W/2,850,fitz('oussama jdily studio*',IW,200),'#fff',{c:1,sc:INK});line('websites. online shops. SEO. branding.',W/2,936,46,'#fff','center');pill('comment SITE',W/2,1110,160,INK,'#fff')},
'05-secret-1':()=>{bg(PAPR);hd(INK);pg(1);line('here is the website secret',M,250,56,INK);rows(['no one','tells','you*'],430,196,172,CO);G(735,1190,860,-.03,[0,-16]);},
'05-secret-2':()=>{bg(PAPR);sst(20,1290,300,-.3,INK);hd(INK);pg(2);line('a website without a plan',M,250,56,INK);rows(['is just','a pretty','ghost*'],430,196,172,CO);G(720,1050,520,.02,[0,-8],.42)},
'05-secret-3':()=>{bg(PAPR);hd(INK);pg(3);line('one. people search for you.',M,250,56,INK);rows(['get','found*'],430,196,172,CO);browser(0,I('obj_d',4),'OBJ');turn(DB[0],W/2,985,952,BH*.952,-.06);G(860,520,300,.03,[0,14])},
'05-secret-4':()=>{bg(PAPR);hd(INK);pg(4);line('two. they look, then they decide.',M,250,56,INK);rows(['get','trusted*'],430,196,172,CO);[['navarro_m',5,-1],['barbor_m',55,1],['kringle2_m',30,0]].forEach(([n,i,d])=>{phone(d?0:1,I(n,i));const k=d?.60:.66;turn(DP[d?0:1],W/2+d*318,1035+Math.abs(d)*30,(PW+32)*k,(PH+32)*k,-d*.35,d*.06)})},
'05-secret-5':()=>{bg('#0b0a0a');x.save();x.filter='blur(34px)';starAt(1080,120,470,.4,'#C93A44');starAt(0,1310,470,-.3,'#C93A44');x.restore();hd('#fff');line('5/6',W-M,115,40,'#fff','right');line('three. then the visit',W/2,560,64,'#fff','center');x.save();x.shadowColor='rgba(255,77,85,.75)';x.shadowBlur=46;word('becomes',W/2,750,196,CO,{c:1});word('a sale*',W/2,922,196,CO,{c:1,sc:'#fff'});x.restore()},
'05-secret-6':()=>{bg(PAPR);hd(INK);pg(6);word('comment',M-6,340,190,INK);const z=fitz('SITE*',IW,900);word('SITE*',M-14,340+z*.74+30,z,INK);G(800,1035,420,.02,[0,-14]);line('and get a website',M,1085,56,INK,'left',500);line('that does all three.',M,1155,56,INK,'left',500);}
};
const NEED=[...WL,['navarro_d',2],['barbor_d',2],['barbor_m',55],['sarsif3_d',44],['sarsif3_m',60],['scoop_d',2],['scoop_m',70],['obj_d',4],['navarro_m',5]];
window.names=Object.keys(P);window.shot=n=>{x=main;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;x.imageSmoothingQuality='high';P[n]();return cv.toDataURL('image/png').split(',')[1]};
(async()=>{for(const f of['500 40px SG','700 40px SG'])await document.fonts.load(f);await want(NEED.map(a=>key(...a)));window.ready=1})();
