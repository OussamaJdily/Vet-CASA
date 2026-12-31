from mix import *
import os,shutil
shutil.rmtree('out',ignore_errors=True);os.makedirs('out/svg')
p=lambda q,c:f'<path fill="{c}" d="{out(q)}"/>'
K,O_,B='#0E0E0F','#FF4A1C','#ECE9E2';SC=.34;SUB=sub(SC,WW/2-SW*SC/2,132)
# bg, wolf + letters, chair H + laptop, light wolf?
CO=dict(bone=(B,K,O_,0),black=(K,B,O_,1),orange=(O_,K,B,0));CO['mono-light']=(B,K,K,0);CO['mono-dark']=(K,'#FFFFFF','#FFFFFF',1)
def art(c,word=1):
    _,w,o,l=c
    s=p(q['H'],o)+((p(q['eb'],B)if c is CO['orange'] else '')+p(q['body'],w)+p(q['pup'],w) if not l else p(q['light'],w))+p(lap,o)+p(q['f'],w)
    return s+(p(WORD,w)+p(SUB,w) if word else '')
def svg(n,w,h,bg,b):open(f'out/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'+(f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else '')+b+'</svg>')
y0,y1=-299,132+110*SC
def fit(w,h,f,b,cy=.5):
    k=w*f/WW;return f'<g transform="translate({w/2-WW/2*k:.2f} {h*cy-(y0+y1)/2*k:.2f}) scale({k:.4f})">{b}</g>'
def ic(w,k,b):return f'<g transform="translate({w/2-(HX+150)*k:.2f} {w/2+94*k:.2f}) scale({k})">{b}</g>'
for n,c in CO.items():
    svg('logo-'+n,2160,2160,c[0],fit(2160,2160,.78,art(c)))
    if 'mono' in n:continue
    svg('wide-'+n,2400,1350,c[0],fit(2400,1350,.58,art(c)));svg('story-'+n,1080,1920,c[0],fit(1080,1920,.83,art(c),.5));svg('profile-'+n,1080,1080,c[0],ic(1080,1.75,art(c,0)))
k=2400/WW;H_=round((y1-y0)*k)+60
for n,c in(('colour','bone'),('colour-for-dark','black'),('black','mono-light'),('white','mono-dark')):svg('transparent-'+n,2460,H_,None,f'<g transform="translate(30 {30-y0*k:.2f}) scale({k:.4f})">{art(CO[c])}</g>')
