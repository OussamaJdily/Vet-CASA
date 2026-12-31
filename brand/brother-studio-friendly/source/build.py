from wolf import *
import os,shutil
shutil.rmtree('out',ignore_errors=True);os.makedirs('out/svg')
m,DX=make('A');K,O_,B='#0E0E0F','#FF4A1C','#ECE9E2'
# bg, wolf, laptop, cursor, eye white, pupil, tail tip, letters
CO=dict(bone=(B,K,O_,B,B,K,O_,K),black=(K,B,O_,K,None,K,O_,B),orange=(O_,K,B,O_,B,K,B,K))
def art(c,text=1):
    bg,w,l,cu,e,pu,ti,le=c
    s=p(m['tb'],w)+p(m['tip'],ti)+(p(m['eb'],e)+p(m['body'],w)+p(m['pup'],pu) if e else p(m['light'],w))+p(m['lid'],l)+p(m['cur'],cu)+p(m['f'],w)
    return s+(p(WORD,le)+p(SUB,le) if text else '')
def mono(c,light,text=1):
    s=p(m['tail'],c)+(p(m['light'],c) if light else p(m['body'],c)+p(m['pup'],c))+p(m['lap'],c)+p(m['f'],c)
    return s+(p(WORD,c)+p(SUB,c) if text else '')
def svg(n,w,h,bg,b):open(f'out/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'+(f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else '')+b+'</svg>')
y0,y1=-276,167
def fit(w,h,f,b,cy=.5):
    k=w*f/WW;return f'<g transform="translate({w/2-WW/2*k:.2f} {h*cy-(y0+y1)/2*k:.2f}) scale({k:.4f})">{b}</g>'
# the wolf alone: optical box x -140..192, y -276..-5
def ic(w,k,b,dx=0):return f'<g transform="translate({w/2-(DX+18+dx)*k:.2f} {w/2+142*k:.2f}) scale({k})">{b}</g>'
for n,c in CO.items():
    svg('logo-'+n,2160,2160,c[0],fit(2160,2160,.76,art(c)));svg('wide-'+n,2400,1350,c[0],fit(2400,1350,.6,art(c)))
    svg('story-'+n,1080,1920,c[0],fit(1080,1920,.74,art(c),.49));svg('profile-'+n,1080,1080,c[0],ic(1080,2.15,art(c,0)))
for n,bg,c,l in(('mono-light',B,K,0),('mono-dark',K,'#FFFFFF',1)):svg('logo-'+n,2160,2160,bg,fit(2160,2160,.76,mono(c,l)))
k=2400/WW;H=round((y1-y0)*k)+60;t=lambda b:f'<g transform="translate(30 {30-y0*k:.2f}) scale({k:.4f})">{b}</g>'
OB=(None,B,O_,K,None,K,O_,B)
for n,b in(('black',mono(K,0)),('white',mono('#FFFFFF',1)),('colour',art(CO['bone'])),('colour-for-dark',art(OB))):svg('transparent-'+n,2460,H,None,t(b))
for n,b in(('black',mono(K,0,0)),('white',mono('#FFFFFF',1,0)),('colour',art(CO['bone'],0)),('colour-for-dark',art(OB,0))):svg('wolf-transparent-'+n,1400,1200,None,f'<g transform="translate({700-(DX+27)*3.9:.2f} {600+140.5*3.9:.2f}) scale(3.9)">{b}</g>')
