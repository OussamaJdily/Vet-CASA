import json,re
s=open('../v4/film.html').read()
def r(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
new=open('film_part.js').read().replace('/*TP*/[]',json.dumps(json.load(open('tp.json'))))
r("// continuous scroll blur",new+"// continuous scroll blur")
r("if(tt<c.t0||!mv)return m;","if(tt<c.t0||!mv)return m;{const p=PIN[w],y=Y(c,tt);if(p&&y>p[0]&&y<p[1])return m}")
r("const HD={","const PIN={hD:[1668,4728],iD:[1668,4728]},HD={hA:[[0,0,150,55],[370,8,50,46]],iB:[[0,0,150,55],[370,8,50,46]],hD:[],iD:[],")
r("if(FILM=='x'){if(t<13.7)","if(FILM=='h'){if(t<8.3)ims.A=await clip('hA',Math.min(8.15,Math.max(1.95,tt)),k);if(t>6.9&&t<11.8)ims.D=await clip('hD',Math.min(11.45,tt),k);film17(tt)}else if(FILM=='i'){if(t>4.8&&t<13.5)ims.A=await clip('hA',Math.min(8.15,Math.max(1.95,tt-4.7)),k);if(t>11.9&&t<19.2)ims.B=await clip('iB',Math.min(18.75,Math.max(12.25,tt)),k);if(t>17.8&&t<23.4)ims.D=await clip('iD',Math.min(23.35,Math.max(17.85,tt)),k);film34(tt)}else if(FILM=='x'){if(t<13.7)")
i=s.index(" for(const k of[0,3,4,5,6,8])");e="SLOT.push(slotc(i))}";j=s.index(e,i)+len(e)
s=s[:i]+r""" const opt=async u=>{try{return await im(u)}catch(e){console.log('MISS '+u);return null}};ACV=mk(W,H);for(const d of['u','r','d'])for(let i=0;i<8;i++)SCI[d].push(await opt(`pr/sc_${d}_${i}.png`));for(const d in SCI)SCI[d]=SCI[d].map(m=>m||SCI[d].find(Boolean));for(let i=0;i<9;i++){const m=await opt(`cap/fm/w${i}.jpg`);if(m)TW.push(m)}for(const q of[0,1])FM.push(await im(`cap/fm/${q}.jpg`));OJ=.68;"""+s[j:]
s=s.replace("<script src=crowd_data.js></script>","");r("||'w'","||'h'");open('film.html','w').write(s)
q=open('../v8/render.js').read()
q=re.sub(r"const FAST=.*\n","const FAST={h:[[0,15.3]],i:[[0,30.9]]}[film];\n",q)
q=re.sub(r"const WH=\{.*?\}\[film\];",lambda m:"const WH={h:[[1.5,2.95],[7,8.15],[8.2,9.2],[10.5,11.7],[13.3,15.2]],i:[[.4,.9],[.95,1.4],[1.45,2.95],[3.3,4.6],[4.95,6.3],[7.1,7.7],[12,13.4],[17.85,20],[22,23.4],[24.1,24.7],[25.8,27.1],[28.8,30.7]]}[film];",q)
q=re.sub(r"const spd=.*\n",lambda m:"const spd=T=>Math.max(...Object.keys(C).filter(k=>k[0]==film||(film=='i'&&k=='hA')).map(k=>{const c=C[k],t=film=='i'&&k=='hA'?T-4.7:T;return t<c.t0||t>c.t1?0:Math.abs(Y(c,t+1/60)-Y(c,t))*(c.desk?.5:1)}));\n",q)
q=q.replace("film=='h'&&t>4.2&&t<9.9","film=='h'&&t>2.95&&t<7").replace("t>7.6&&t<12.7||t>14.2&&t<18.5","t>7.7&&t<12||t>13.4&&t<17.8")
open('render.js','w').write(q)
