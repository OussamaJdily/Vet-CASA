import json;from fontTools.ttLib import TTFont;from fontTools.pens.svgPathPen import SVGPathPen;from fontTools.pens.transformPen import TransformPen
f=TTFont('nm/node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2');g=f.getGlyphSet();c=f.getBestCmap();u=f['head'].unitsPerEm;S=100;o={}
def kern(a,b):return 0
for w in('oussama','jdily','studio','oj'):
    p=SVGPathPen(g,ntos=lambda v:('%.2f'%v).rstrip('0').rstrip('.'));x=0
    for ch in w:n=c[ord(ch)];g[n].draw(TransformPen(p,(S/u,0,0,-S/u,x,0)));x+=g[n].width*S/u-.045*S
    o[w]=dict(d=p.getCommands(),w=x+.045*S)
json.dump(o,open('txt.json','w'));print({k:v['w'] for k,v in o.items()})
