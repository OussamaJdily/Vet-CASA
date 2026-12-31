// wolf.js : two wolves on one skeleton. 1000 units = height at the shoulder of the adult
function ik(hx,hy,ax,ay,l1,l2,bd){const dx=ax-hx,dy=ay-hy,d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+.5,Math.hypot(dx,dy))),b=Math.atan2(dy,dx),c=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[hx+Math.cos(b+bd*c)*l1,hy+Math.sin(b+bd*c)*l1]}
const DARK='#4b4a4e';
function paw(x,X,Y,a,k,base,far){x.save();x.translate(X,Y);x.rotate(a);x.scale(k,k);const B=poly([[-44,-74],[20,-78],[62,-56],[92,-34],[104,-10],[98,8],[60,12],[-20,12],[-50,4],[-56,-30]]);x.fillStyle=INK;x.fill(B);x.save();x.translate(0,0);x.scale(.93,.90);x.translate(0,-2);x.fillStyle=base;x.fill(B);x.restore();x.strokeStyle=INK;x.lineWidth=5;x.lineCap='round';for(const[a_,b,c,d]of[[34,-36,24,10],[62,-34,54,10],[86,-20,82,9]]){x.beginPath();x.moveTo(a_,b);x.quadraticCurveTo(a_-20,-10,c,d);x.stroke()}x.fillStyle=INK;for(const[cx,cy]of[[40,4],[70,5],[99,3]]){x.beginPath();x.moveTo(cx-7,cy-8);x.lineTo(cx+15,cy+11);x.lineTo(cx-6,cy+9);x.fill()}
 if(!far)furIn(x,B,[[0,-40,.5],[60,-20,.4]],[{k:1,n:46,len:20,w:3,box:[-52,-74,60,10],p:(X,Y)=>X<10?.8:.25},{k:2,n:14,len:18,w:4,col:PAPER,box:[-10,-70,80,-30]}],5);x.restore()}
function legT(x,J,W,o,far,seed,k,hd){const base=far?DARK:GR,fur=far?[{k:1,n:260,len:42*k,w:5*k,t0:-1,t1:1,jit:.5},{k:2,n:60,len:40*k,w:4*k,col:'#77757a',t0:-.6,t1:.6}]:[
 {k:1,n:300,len:40*k,w:4.4*k,t0:.15,t1:1,pow:.6,p:(s,t)=>.35+.65*t},{k:2,n:190,len:36*k,w:4*k,t0:-1,t1:-.55,p:s=>.55},{k:3,n:70,len:52*k,w:5*k,t0:-.5,t1:.3,p:()=>.6},{k:4,n:100,len:46*k,w:6*k,col:PAPER,t0:-.62,t1:-.08,s0:.2,p:()=>.8},{k:5,n:30,len:70*k,w:8*k,col:'#fff',t0:-.5,t1:-.2,s0:.3,s1:.8}];if(hd&&!far)fur.unshift({k:11,n:620,len:62*k,w:6*k,t0:-1,t1:1,s0:.02,s1:.46,jit:.4,p:(s,t)=>t<-.2?.55:.9},{k:12,n:46,len:88*k,w:13*k,t0:.1,t1:1,s0:0,s1:.36,jit:.5},{k:13,n:120,len:80*k,w:8*k,col:'#d2d0d3',t0:-.75,t1:.1,s0:.08,s1:.5});
 tube(x,J,W[0],W[1],{seed,base,cw:7*k,cf:o.cf||(s=>cl((s-.10)/.22)),dir:1,tuft:{k:3,top:22,bot:34,len:36*k,w:9*k,lean:.38,s0:.16,s1:.92},fur})}
// ---- adult head, looking right. origin = where the skull meets the neck
const AH=[[-30,-40],[20,-92],[46,-150,1],[74,-236,1],[112,-170],[130,-104,1],[172,-92],[212,-60],[262,-34],[330,-20],[384,-14],[408,2],[404,26],[392,44],[330,62],[352,74],[340,98],[286,112],[214,128],[150,166],[100,214],[40,232],[-40,190],[-70,70]];
function headA(x,o={}){const p=poly(AH);x.fillStyle=INK;const e=new Path2D();const R=RN(4);for(let i=0;i<70;i++){const u=i/70,a=mix(1.9,3.5,u),X=mix(200,-60,u)+R()*20,Y=mix(128,150,Math.sin(u*3.1))+Math.sin(u*Math.PI)*70;hair(e,X,Y,a-.2+R()*.4,60+R()*70,12+R()*8,(R()-.5)*.4)}
 // far ear
 x.fill(poly([[66,-120],[100,-216,1],[146,-120],[150,-90],[90,-80]]));x.fill(e);x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=13;x.save();x.beginPath();x.moveTo(20,-260);x.lineTo(460,-260);x.lineTo(460,240);x.lineTo(170,240);x.lineTo(60,-40);x.closePath();x.clip();x.stroke(p);x.restore();x.fillStyle=GR;x.fill(p);
 const FL=[[380,0,3.3],[300,0,3.35],[220,-40,3.6],[160,-70,3.9],[90,-60,3.5],[60,-150,4.6],[240,60,2.95],[180,100,2.6],[90,150,2.1],[0,100,2.5],[0,0,3.1],[320,80,3.0]];
 // light muzzle and cheek, dark crown
 x.save();x.clip(p);let q=x.createLinearGradient(0,-60,0,150);q.addColorStop(0,'rgba(20,20,22,.55)');q.addColorStop(.36,'rgba(120,118,122,0)');q.addColorStop(.6,'rgba(239,236,230,.0)');q.addColorStop(.85,'rgba(239,236,230,.75)');x.fillStyle=q;x.fillRect(-100,-260,560,520);x.restore();
 const bx=[-80,-250,410,235];furIn(x,p,FL,[{k:1,n:900,len:36,w:4.2,box:bx,p:(X,Y)=>cl(.95-(Y+100)/150,.06,1)*(X>250?.35:1)},{k:2,n:330,len:46,w:6,box:[-80,-110,210,120],p:(X,Y)=>cl(.9-X/220,.1,1)},{k:3,n:300,len:42,w:5,col:PAPER,box:[-40,-40,330,220],p:(X,Y)=>Y>20?.8:.25},{k:4,n:150,len:38,w:3.4,box:[60,60,340,210],p:()=>.6},{k:5,n:46,len:44,w:6,col:'#fff',box:[120,-86,330,-10],p:(X,Y)=>Math.abs(Y-(-92+(X-160)*.42))<22?1:0}],3);
 // ruff : the face breaks up into the mane
 {const R=RN(77);for(const[col,n,len,w_,off]of[[INK,60,120,30,-12],['#8d8b90',70,110,20,0],[PAPER,56,100,17,10],[INK,60,90,7,14],['#fff',18,90,9,24]]){const q=new Path2D();for(let i=0;i<n;i++){const u=(i+R())/n,A=mix(1.35,4.2,u),X=52+Math.cos(A)*(118-off),Y=60+Math.sin(A)*(150-off)+(u<.4?16:0);if(col==PAPER&&u>.68||col=='#fff'&&u>.5){R();R();R();continue}hair(q,X,Y,mix(1.75,3.25,u)+(R()-.5)*.35,len*(.6+R()*.7),w_*(.6+R()*.7),(R()-.5)*.3)}x.fillStyle=col;x.fill(q)}}
 // ear inside
 const er=poly([[60,-130],[76,-212,1],[102,-160],[112,-112],[84,-92]]);x.fillStyle=INK;x.fill(er);furIn(x,er,[[80,-120,4.9]],[{k:1,n:40,len:52,w:5,col:GR,box:[60,-150,112,-80]}],9);
 // brow, eye
 x.fillStyle=INK;x.beginPath();x.moveTo(142,-52);x.quadraticCurveTo(186,-60,236,-14);x.lineTo(252,8);x.quadraticCurveTo(214,14,182,2);x.quadraticCurveTo(152,-12,142,-52);x.fill();
 x.fillStyle='#fff';x.beginPath();x.moveTo(170,-24);x.quadraticCurveTo(204,-28,232,-2);x.quadraticCurveTo(200,6,184,-4);x.closePath();x.fill();x.fillStyle=OR;x.save();x.beginPath();x.moveTo(170,-24);x.quadraticCurveTo(204,-28,232,-2);x.quadraticCurveTo(200,6,184,-4);x.closePath();x.clip();x.beginPath();x.arc(206,-13,15,0,TAU);x.fill();x.fillStyle=INK;x.beginPath();x.arc(208,-13,6.5,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(204,-18,3,0,TAU);x.fill();x.restore();
 if(o.shut){x.fillStyle=INK;x.beginPath();x.moveTo(160,-30);x.quadraticCurveTo(204,-34,240,2);x.quadraticCurveTo(204,8,176,-2);x.fill()}
 // cheek scar lines and muzzle
 x.strokeStyle=INK;x.lineCap='round';x.lineWidth=5;x.beginPath();x.moveTo(250,14);x.quadraticCurveTo(268,30,262,48);x.stroke();
 // nose
 x.fillStyle=INK;x.fill(poly([[360,-20],[396,-18],[414,2],[408,26],[388,34],[374,18],[362,6]]));x.fillStyle='#8f8d92';x.fill(poly([[374,-12],[394,-10],[402,0],[384,-2]]));
 // mouth
 x.lineWidth=8;x.beginPath();x.moveTo(392,40);x.quadraticCurveTo(352,52,318,50);x.quadraticCurveTo(262,54,214,76);x.quadraticCurveTo(200,86,196,96);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(330,58);x.lineTo(345,72);x.stroke();
 x.fillStyle='#fff';x.beginPath();x.moveTo(334,51);x.lineTo(346,49);x.lineTo(341,72);x.fill();x.strokeStyle=INK;x.lineWidth=2.6;x.stroke();
 x.fillStyle=INK;for(const[a,b]of[[318,20],[334,28],[300,30],[316,38],[284,42],[346,14]]){x.beginPath();x.arc(a,b,2.8,0,TAU);x.fill()}
 const wh=new Path2D();for(const[a,b,c]of[[318,20,2.5],[300,30,2.3],[316,38,2.1]])hair(wh,a,b,c+.5,90,2.4,.2);x.fill(wh);
 if(o.mark)cursor(x,166,-70,1.25,.35,OR,o.mark)}
// ---- pup head: round skull, short nose, ears too big
const PH=[[-60,-30],[-30,-110],[10,-150],[30,-190,1],[52,-318,1],[112,-240],[140,-168,1],[190,-150],[236,-104],[250,-62],[278,-48],[302,-30],[306,-8],[294,12],[266,24],[272,40],[242,62],[200,78],[130,104],[50,112],[-40,70]];
function headP(x,o={}){const p=poly(PH);x.fillStyle=INK;x.lineJoin='round';x.strokeStyle=INK;const fe=poly([[96,-160],[130,-292,1],[182,-200],[186,-140]]);x.fill(fe);const e=new Path2D(),R=RN(8);for(let i=0;i<46;i++){const u=i/46;hair(e,mix(190,-50,u),mix(76,40,u)+Math.sin(u*3)*56,mix(1.8,3.3,u)+R()*.4,34+R()*40,9+R()*6,(R()-.5)*.4)}x.fill(e);x.lineWidth=12;x.save();x.beginPath();x.moveTo(-6,-340);x.lineTo(400,-340);x.lineTo(400,140);x.lineTo(150,140);x.lineTo(30,-60);x.closePath();x.clip();x.stroke(p);x.restore();x.fillStyle='#B3B1B4';x.fill(p);
 x.save();x.clip(p);let q=x.createLinearGradient(0,-150,0,90);q.addColorStop(0,'rgba(20,20,22,.42)');q.addColorStop(.42,'rgba(120,118,122,0)');q.addColorStop(.62,'rgba(255,255,255,0)');q.addColorStop(.88,'rgba(250,248,244,.95)');x.fillStyle=q;x.fillRect(-100,-330,460,460);x.restore();
 const FL=[[300,-20,3.4],[240,-60,3.9],[190,-130,4.0],[110,-150,3.7],[60,-230,4.6],[160,0,2.8],[90,60,2.4],[0,40,2.7],[0,-60,3.2]];
 furIn(x,p,FL,[{k:1,n:520,len:28,w:3.8,box:[-60,-300,330,100],p:(X,Y)=>cl(.8-(Y+150)/170,.05,1)},{k:2,n:110,len:44,w:8,box:[-50,-160,170,60],p:(X,Y)=>cl(.8-X/200,.1,1)},{k:3,n:190,len:34,w:5,col:'#fff',box:[-20,-70,300,100],p:(X,Y)=>Y>-10?.8:.2}],6);
 {const R=RN(78);for(const[col,n,len,w_,off]of[[INK,44,60,17,-6],['#B3B1B4',50,60,15,2],['#fff',40,56,12,8],[INK,40,50,5,12]]){const q=new Path2D();for(let i=0;i<n;i++){const u=(i+R())/n,A=mix(1.2,4.0,u),X=54+Math.cos(A)*(116-off),Y=-6+Math.sin(A)*(112-off);if(col=='#fff'&&u>.6){R();R();R();continue}hair(q,X,Y,mix(1.9,3.3,u)+(R()-.5)*.4,len*(.6+R()*.7),w_*(.6+R()*.7),(R()-.5)*.3)}x.fillStyle=col;x.fill(q)}}
 const er=poly([[42,-190],[58,-290,1],[96,-228],[118,-168],[84,-150]]);x.fillStyle='#E4E1DC';x.fill(er);x.strokeStyle=INK;x.lineWidth=4;x.stroke(er);furIn(x,er,[[80,-180,4.6]],[{k:1,n:46,len:46,w:4.6,box:[40,-240,120,-140]}],9);
 // eye : big, worried
 const lk=o.look||0;x.fillStyle=INK;x.beginPath();x.ellipse(200,-60,36,38,.2,0,TAU);x.fill();x.beginPath();x.moveTo(228,-46);x.lineTo(252,-34);x.lineTo(222,-28);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(203,-59,29,31,.2,0,TAU);x.fill();x.fillStyle=OR;x.beginPath();x.ellipse(208+lk*5,-59,25,28,.2,0,TAU);x.fill();x.fillStyle=INK;x.beginPath();x.ellipse(210+lk*5,-59,18.5,21.5,.2,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(202+lk*5,-70,8.5,0,TAU);x.fill();x.beginPath();x.arc(217+lk*5,-46,4,0,TAU);x.fill();
 if(o.blink){x.fillStyle='#A5A3A6';x.beginPath();x.ellipse(200,-60-38*(1-o.blink),37,40*o.blink+1,.25,0,TAU);x.fill();x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.moveTo(174,-56);x.quadraticCurveTo(204,-34,234,-50);x.stroke()}
 x.strokeStyle=INK;x.lineCap='round';x.lineWidth=6;x.beginPath();x.moveTo(176,-116);x.quadraticCurveTo(200,-122,222,-104);x.stroke();
 x.save();x.translate(-28,0);
 x.fillStyle=INK;x.fill(poly([[296,-50],[326,-44],[342,-26],[334,-6],[318,-4],[306,-20]]));x.fillStyle='#9b999e';x.beginPath();x.ellipse(320,-36,8,4,.4,0,TAU);x.fill();
 x.lineWidth=5.5;x.beginPath();x.moveTo(322,4);x.quadraticCurveTo(286,18,250,22);x.quadraticCurveTo(232,28,226,38);x.stroke();x.fillStyle=INK;for(const[a,b]of[[270,-6],[284,2],[262,6]]){x.beginPath();x.arc(a,b,2.4,0,TAU);x.fill()}const wh=new Path2D();for(const[a,b,c]of[[270,-6,2.7],[262,6,2.4]])hair(wh,a,b,c+.4,66,2,.2);x.fill(wh);
 x.restore();
 if(o.mark)cursor(x,196,-126,1.15*(o.mk||1),.3,OR,o.mark)}
// ---- pose -> drawing
const foot=(p,S,H)=>{p=((p%1)+1)%1;const d=.62;if(p<d)return[mix(S,-S,p/d),0,0];const u=(p-d)/(1-d);return[mix(-S,S,sm(u)),-H*Math.sin(u*Math.PI),Math.sin(u*Math.PI)*.55*(1-u*1.4)]};
function wolf(x,o){const pup=o.pup,ph=o.ph||0,wk=o.walk??1,t=o.t||0,br=Math.sin(t*2.2)*6;
 const M=pup?{sh:[600,590],hip:[215,590],l:[[128,140,84],[150,145,108]],S:112,H:66,gy:985,pk:.86,wF:[[40,96,88,70,54,48,44,46,50],[40,90,74,56,46,42,40,44,50]],wH:[[40,130,136,104,70,54,48,48,50],[50,140,140,92,60,46,42,44,50]],bob:9}:{sh:[742,430],hip:[190,360],l:[[200,270,140],[275,285,225]],S:200,H:105,gy:985,pk:1.12,wF:[[50,140,124,92,66,54,50,52,58],[50,130,100,74,54,46,46,50,60]],wH:[[40,170,196,150,96,62,54,52,58],[60,196,196,140,80,56,50,52,60]],bob:12};
 const bob=Math.sin(ph*TAU*2)*M.bob*wk,dy=(o.crouch||0)+bob,feet=o.feet||{};
 const leg=(kind,far,p0)=>{const f=kind=='F',b=f?M.sh:M.hip,hx=b[0]+(far?(f?34:44):0),hy=b[1]+dy*(f?1:.8)+(far?-8:0),L=M.l[f?0:1],[fx,fy,fa]=foot(ph+p0,M.S,M.H),st=(o.stand||{})[kind+(far?1:'')]||0,key=kind+(far?1:'');let X=b[0]+(f?20:-30)+fx*wk+st+(far?36:0),Y=M.gy-(far?16:0)+fy*wk,A=fa*wk;if(feet[key]){const q=feet[key];X=mix(X,q[0],q[3]??1);Y=mix(Y,q[1],q[3]??1);A=mix(A,q[2]||0,q[3]??1)}
  const pa=(f?-1.72:-1.62)+A*(f?1.6:1.2)+(f?0:.10),ax=X+Math.cos(pa)*L[2],ay=Y-40*M.pk+Math.sin(pa)*(L[2]-30),kn=ik(hx,hy,ax,ay,L[0],L[1],f?1:-1);
  paw(x,X+6,Y,A*1.1,M.pk*(far?.94:1),far?DARK:(pup?'#EDEAE4':GR),far);const W=f?M.wF:M.wH;legT(x,[[hx+(f?0:-10),hy-(f?70:40)],[mix(hx,kn[0],.6),mix(hy,kn[1],.6)],kn,[ax,ay],[X-4,Y-40*M.pk]],W,{},far,(f?21:31)+(far?5:0)+(pup?50:0),pup?.8:1.1,!f&&!pup)};
 leg('H',1,.5);leg('F',1,.75);
 const wn=o.wind??.5,ta=o.tail??0;
 if(pup){const by=dy*.8;tube(x,[[150,520+by],[50,480+by-ta*40],[-30,440-ta*130+Math.sin(t*4)*12],[-80,350-ta*190+Math.sin(t*4-1)*22]],[30,62,60,6],[30,58,54,6],{seed:71,base:'#B3B1B4',cw:6,dir:1,tuft:{k:3,top:44,bot:44,len:46,w:11,lean:.35},fur:[{k:1,n:260,len:44,w:5,t0:-1,t1:.2},{k:2,n:80,len:60,w:12,s0:.55,s1:1},{k:3,n:80,len:44,w:5,col:'#fff',t0:.2,t1:1}]});
  leg('H',0,0);
  tube(x,[[120,570+dy*.8],[260,540+dy*.8+br],[430,545+dy+br],[600,550+dy],[690,550+dy]],[84,140,128,140,90],[90,140,166,156,110],{seed:61,base:'#B3B1B4',cw:7,tuft:{k:3,top:80,bot:80,len:36,w:10,lean:.4},tuft2:{k:2,top:50,bot:50,len:28,w:8,lean:.4},fur:[{k:1,n:900,len:40,w:5,t0:-1,t1:.5,pow:1.5,p:(s,q)=>cl(.9-(q+1)*.6,.05,1)},{k:2,n:240,len:64,w:12,t0:-1,t1:-.1,p:(s,q)=>(Math.sin(s*30)>.1?.95:.15)},{k:3,n:300,len:44,w:7,col:'#fff',t0:.3,t1:1},{k:4,n:150,len:34,w:4,t0:.72,t1:1},{k:5,n:70,len:46,w:5,col:'#fff',t0:-.98,t1:-.86}]});
  leg('F',0,.25);
  const hx=(o.hx??740),hy=(o.hy??360)+dy;tube(x,[[540,550+dy],[640,500+dy],[hx-60,hy+70],[hx,hy+10]],[130,138,130,110],[160,160,140,110],{seed:65,base:'#B3B1B4',cw:6,cf:s=>cl((s-.25)/.3),tuft:{k:3,top:44,bot:54,len:44,w:12,lean:.5,s0:.2},tuft2:{k:2,top:30,bot:40,len:34,w:9,lean:.5,s0:.2},fur:[{k:1,n:420,len:42,w:5,t0:-1,t1:.3,pow:1.4,p:(s,q)=>cl(.9-(q+1)*.6,.05,1)},{k:2,n:90,len:58,w:11,t0:-1,t1:-.1},{k:3,n:240,len:52,w:8,col:'#fff',t0:.25,t1:1},{k:4,n:60,len:50,w:5,t0:.3,t1:1}]});
  x.save();x.translate(hx,hy);x.rotate(o.ha||0);x.scale(1.28,1.28);headP(x,o);x.restore();return}
 // adult
 const by=dy*.8;tube(x,[[120,300+by],[20,360+by],[-50,540+by+Math.sin(t*1.7)*10-ta*150],[-70,740+by+Math.sin(t*1.7-.8)*24-ta*420]],[40,82,96,8],[40,78,92,8],{seed:72,base:'#8c8a8e',cw:7,dir:1,t,wind:wn*.2,tuft:{k:3,top:70,bot:70,len:86,w:17,lean:.3},fur:[{k:1,n:420,len:80,w:9,t0:-1,t1:1,p:(s,q)=>.8},{k:2,n:120,len:90,w:16,s0:.5,s1:1},{k:3,n:90,len:80,w:7,col:PAPER,t0:-.2,t1:.9,s1:.7}]});
 leg('H',0,0);
 tube(x,[[90,330+by],[230,320+by+br*.4],[440,350+dy+br],[640,370+dy+br],[830,390+dy]],[70,150,170,215,150],[130,150,190,250,170],{seed:62,base:GR,cw:8,cf:(s,d)=>d>0?cl((s-.12)/.2):1,t,wind:wn*.12,tuft:{k:3,top:120,bot:90,len:58,w:14,lean:.34},tuft2:{k:2,top:0,bot:60,len:44,w:10,lean:.4,s0:.2},fur:[{k:1,n:1500,len:62,w:6,t0:-1,t1:.6,pow:1.35,p:(s,q)=>cl(.95-(q+1)*.52,.08,1)},{k:2,n:420,len:96,w:16,t0:-1,t1:-.35,p:(s,q)=>.9},{k:3,n:260,len:74,w:8,col:PAPER,t0:-.1,t1:.6,p:()=>.6},{k:4,n:520,len:52,w:6,t0:.5,t1:1,pow:.6},{k:5,n:120,len:66,w:6,col:'#c9c7cb',t0:-.95,t1:-.3},{k:6,n:34,len:90,w:9,col:'#fff',t0:-.18,t1:.1}]});
 // haunch over the flank
 leg('H',0,0);leg('F',0,.25);
 const hx=o.hx??930,hy=(o.hy??70)+dy,ha=o.ha||0;
 // the mane : black, long, moving
 const mb=[[500,330+dy],[640,300+dy],[mix(700,hx,.5),mix(300+dy,hy,.52)],[hx-20,hy+40]];
 tube(x,mb,[150,215,190,120],[200,300,230,150],{seed:66,base:'#111113',cw:0,t,wind:wn*.5,tuft:{k:3,top:120,bot:150,len:150,w:30,lean:.62,lf:(s,d)=>d>0?mix(1.1,.9,s):mix(.8,1,s)},fur:[{k:1,n:300,len:130,w:24,col:'#0a0a0b'},{k:2,n:240,len:120,w:10,col:'#8d8b90',t0:-.95,t1:.98,jit:.45,lean:.35,p:(s,q)=>.55+.4*Math.sin(s*24+q*7)},{k:3,n:90,len:110,w:8,col:'#d6d3cf',t0:-.9,t1:.9,lean:.35,p:(s,q)=>.35+.6*Math.sin(s*24+q*7)},{k:4,n:120,len:90,w:9,col:PAPER,s0:.62,s1:.98,t0:.25,t1:1,lean:.3}]});
 x.save();x.translate(hx,hy);x.rotate(ha);x.scale(1.02,1.02);headA(x,o);x.restore()}
