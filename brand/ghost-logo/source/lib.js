const fs=require('fs');const B=fs.readFileSync('../v13/shape.js','utf8').match(/"(.*)"/)[1];let n=0;
const PAL={ember:{b:'#FF4D55',g:[[330,190,230,170,'#FFB07A'],[300,560,150,230,'#FF7A4D'],[790,480,150,300,'#F0246A'],[760,800,220,120,'#A3124F'],[300,830,170,90,'#E3264F']]},
 dawn:{b:'#FF5A5A',g:[[420,170,260,150,'#FFD0A6'],[260,800,200,160,'#FF2E63'],[560,860,170,90,'#C2185B'],[810,640,130,260,'#FF7F50']]},
 plum:{b:'#FF4D55',g:[[380,180,240,150,'#FF8E6B'],[800,620,170,330,'#B0125B'],[620,880,260,130,'#5E1246'],[270,820,120,110,'#FF5C7A']]}};
const face=(c,s=1)=>`<g transform="translate(${s?'574 516':'572 516'}) scale(${s?.87:.9}) translate(-592 -520)">`+f0(c,s)+'</g>';const f0=(c,s=1)=>s?`<g fill="none" stroke="${c}" stroke-linecap="round"><circle cx="492" cy="410" r="50" stroke-width="46"/><path d="M690 520Q684 648 556 648H540" stroke-width="54"/></g><circle cx="690" cy="404" r="58" fill="${c}"/>`
 :`<circle cx="488" cy="410" r="74" fill="${c}"/><circle cx="694" cy="410" r="74" fill="${c}"/><path d="M694 548Q680 662 556 662" fill="none" stroke="${c}" stroke-width="70" stroke-linecap="round"/>`;
const defs=(id,p)=>`<clipPath id="c${id}"><path d="${B}"/></clipPath><filter id="f${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="62"/></filter>`;
const body=(p,id)=>PAL[p]?`<g clip-path="url(#c${id})"><path d="${B}" fill="${PAL[p].b}"/><g filter="url(#f${id})">${PAL[p].g.map(([x,y,a,b,c])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`).join('')}</g></g>`:`<path d="${B}" fill="${p}"/>`;
const mark=({p='ember',c='#fff',s=400,small=0,vb='132 132 750 750'}={})=>{const id=n++;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${s}" height="${s}"><defs>${defs(id,p)}</defs>${body(p,id)}${face(c,small?0:1)}</svg>`};
module.exports={B,PAL,face,defs,body,mark};
