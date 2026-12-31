// the two brothers. centre of the head 0,0 radius 65, feet on y=112
const K=require('./parts.json');
const pa=(q,f,t='')=>`<path fill="${f}" d="${q}" ${t}/>`,ln=(q,c,w=17)=>`<path d="${q}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter"/>`;
const LEG={stand:['M-24 50V104H-42','M24 50V104H42'],walk:['M-20 50L-40 104H-58','M20 50L38 84L54 100'],jump:['M-22 48L-44 84L-62 76','M22 48L44 84L62 76'],sit:['M-26 48L-44 104H-70','M26 48L44 104H70'],none:[]};
function ch(o){const c=o.c,x=o.x2;let s='';
 for(const q of LEG[o.leg||'stand'])s+=ln(q,c);
 for(const q of o.arm||['M-52 22L-84 52','M52 22L84 52'])s+=ln(q,c,16);
 s+=o.back||'';s+=pa(K.eye[o.eye],c);
 if(o.who=='good'){const g=o.g??1;s+=`<g transform="translate(${8+(o.hx||0)} ${-93-(o.hy||0)}) rotate(${o.hr||0})">${pa(K.halo,x)}${K.rays.map((r,i)=>pa(r,x,`transform="scale(${g})" opacity="${o.ro??1}"`)).join('')}</g>`}
 else s+=pa(K.horns,x);
 return `<g transform="translate(${o.x||0} ${(o.y||0)}) rotate(${o.r||0}) scale(${o.sx||1} ${o.sy||1})">${s}${o.front||''}</g>`}
const lap=(c,s)=>`<path fill="${c}" d="M-62 24H62Q68 24 67 30L60 92H-60L-67 30Q-68 24 -62 24Z"/><path fill="${s}" d="M-78 92H78V104H-78Z"/><path fill="${s}" transform="translate(0 57) scale(.13)" d="${K.star}"/>`;
const poses=(c,x,p)=>[
 ['hello',{who:'good',eye:'open',arm:['M-52 22L-84 52','M50 -14L86 -44L78 -78']}],
 ['boss',{who:'bad',eye:'lid',arm:['M-50 16L-92 34L-52 58','M50 16L92 34L52 58']}],
 ['work',{who:'good',eye:'down',leg:'none',arm:['M-54 14L-88 50L-60 74','M54 14L88 50L60 74'],front:lap(x,c)}],
 ['promo',{who:'bad',x:-44,eye:'lidr',arm:['M-52 22L-84 52','M48 20L84 22'],front:`<path fill="${x}" d="M78 6L142 -26V62L78 34Z"/><path fill="${c}" d="M66 4H84V36H66Z"/>`+ln('M156 -10L178 -22M160 18H186M156 46L178 58',x,12)}],
 ['idea',{who:'good',eye:'up',leg:'jump',arm:['M-50 -12L-84 -34L-80 -66','M52 -12L88 -30L90 -62'],g:1.16,hy:8,y:-18}],
 ['search',{who:'bad',x:34,eye:'lidl',leg:'walk',arm:['M-50 20L-82 30','M52 22L84 44'],front:`<circle cx="-112" cy="6" r="28" fill="none" stroke="${x}" stroke-width="13"/>`+ln('M-94 26L-72 50',x,15)}],
 ['done',{who:'good',eye:'happy',arm:['M-52 22L-86 46','M52 14L92 22V-14'],}],
 ['sleep',{who:'bad',eye:'lidblink',leg:'sit',arm:['M-52 26L-78 66','M52 26L78 66'],r:-7,front:[[96,-44,1],[128,-86,1.35]].map(([a,b,k])=>`<g transform="translate(${a} ${b}) scale(${k})">${ln('M-10 -10H10L-10 12H12',x,7)}</g>`).join('')}]
].map(([n,o])=>[n,ch({...o,c,x2:x})]);
module.exports={ch,poses,lap,ln,K};
