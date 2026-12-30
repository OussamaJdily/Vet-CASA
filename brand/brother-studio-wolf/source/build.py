from wolf import *
import os
O='out';os.makedirs(O+'/svg',exist_ok=True)
CO=dict( # bg, wolf, letters, lid line, lid, star, eye
 coral=('#FF4D55','#141414','#FFF4E6','#141414','#FFF4E6','#FF4D55','#FFF4E6'),
 lime=('#D2FF3C','#141414','#141414','#141414','#FF4D55','#D2FF3C','#FFFFFF'),
 night=('#141414','#FF4D55','#F4F3EF','#F4F3EF','#D2FF3C','#141414','#F4F3EF'),
 cobalt=('#2A35FF','#FFFFFF','#FFFFFF','#FFFFFF','#FF7A1A','#FFFFFF','#D2FF3C'),
 lilac=('#CDB8FF','#2B0B5E','#2B0B5E','#2B0B5E','#FF5A1F','#CDB8FF','#FFFFFF'),
 forest=('#0D3B2E','#FFB8D2','#FFB8D2','#FFB8D2','#FF5A1F','#FFB8D2','#FFFFFF'),
 paper=('#F1F0EC','#141414','#141414','#141414','#FF4D55','#F1F0EC','#F1F0EC'))
SX,SY,SK=DX-28.5,-42,.17
E_=out;p=lambda q,c:f'<path fill="{c}" d="{out(q)}"/>'
def art(c,text=1):
    b,w,l,ln,sc,st,ey=c;s=p(CH,w)+p(EB,ey)+p(BO,w)+p(PU,w if w in('#141414','#2B0B5E') else b)+p(INN,sc)+f'<path fill="{st}" transform="translate({SX} {SY}) scale({SK})" d="{STAR}"/>'+p(LO,ln)+p(FI,w)
    return s+(p(WORDC,l)+p(SUB,l) if text else '')
def mono(c,text=1):
    s=p(CH,c)+p(BO,c)+p(PU,c)+p(LA,c)+f'<path fill="{c}" transform="translate({SX} {SY}) scale({SK})" d="{STAR}"/>'
    return s+(p(WORDC,c)+p(SUB,c) if text else '')
def svg(n,w,h,bg,b):open(f'{O}/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'+(f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else '')+b+'</svg>')
y0,y1=-268,162
def fit(w,h,f,b,cy=.5):
    k=w*f/WW;return f'<g transform="translate({w/2-WW/2*k:.2f} {h*cy-(y0+y1)/2*k:.2f}) scale({k:.4f})">{b}</g>'
def ic(k,b):return f'<g transform="translate({540-(DX-2)*k:.2f} {540+127*k:.2f}) scale({k})">{b}</g>'
for n,c in CO.items():
    svg('logo-'+n,2160,2160,c[0],fit(2160,2160,.78,art(c)))
    svg('story-'+n,1080,1920,c[0],fit(1080,1920,.74,art(c),.49))
    svg('profile-'+n,1080,1080,c[0],ic(2.45,art(c,0)))
k=2400/WW;H=round((y1-y0)*k)+60
for n,c in(('black','#141414'),('white','#FFFFFF')):svg('transparent-'+n,2460,H,None,f'<g transform="translate(30 {30-y0*k:.2f}) scale({k:.4f})">{mono(c)}</g>')
svg('transparent-colour',2460,H,None,f'<g transform="translate(30 {30-y0*k:.2f}) scale({k:.4f})">{art(CO["paper"])}</g>')
svg('logo-black-on-grey',1080,1920,'#E9E9E6',fit(1080,1920,.74,mono('#141414'),.49))
