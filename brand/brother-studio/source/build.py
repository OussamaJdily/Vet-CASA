from logo import *
import os
O='out';os.makedirs(O+'/svg',exist_ok=True)
INK,COR,PAP='#121212','#FF4D55','#F4F3EF'
dx=DX;L,B,Q=out(LOCK),out(SUB),out(SOLO)
def star(d=0):return f'<path transform="translate({SX+d} {SY}) scale({SK})" d="{STAR}"/>'
x0,x1,y0,y1=0,WW,-334,164   # lockup box
def full(fg,st):return f'<g fill="{fg}"><path d="{L}"/><path d="{B}"/></g><g fill="{st}">{star(dx)}</g>'
def solo(fg,st):return f'<g fill="{fg}"><path d="{Q}"/></g><g fill="{st}">{star()}</g>'
def svg(n,w,h,bg,body):
    r=f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    open(f'{O}/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{r}{body}</svg>')
def fit(w,h,frac,body,cy=.5):
    k=w*frac/WW;return f'<g transform="translate({w/2-WW/2*k:.2f} {h*cy-(y0+y1)/2*k:.2f}) scale({k:.4f})">{body}</g>'
def fits(w,h,k,body):  # icon, optical centre of the bear
    return f'<g transform="translate({w/2-13*k:.2f} {h/2+171*k:.2f}) scale({k:.4f})">{body}</g>'
W0,H0=2400,1600
svg('logo-light',W0,H0,PAP,fit(W0,H0,.7,full(INK,INK)))
svg('logo-dark',W0,H0,INK,fit(W0,H0,.7,full(PAP,PAP)))
svg('logo-light-coral-star',W0,H0,PAP,fit(W0,H0,.7,full(INK,COR)))
svg('logo-dark-coral-star',W0,H0,INK,fit(W0,H0,.7,full(PAP,COR)))
svg('logo-on-coral',W0,H0,COR,fit(W0,H0,.7,full(INK,INK)))
k=2000/WW;hh=round((y1-y0)*k)+40
for n,c in(('black',INK),('white',PAP)):svg('logo-transparent-'+n,2040,hh,None,f'<g transform="translate(20 {20-y0*k:.2f}) scale({k:.4f})">{full(c,c)}</g>')
svg('icon-light',1080,1080,PAP,fits(1080,1080,2.1,solo(INK,COR)))
svg('icon-dark',1080,1080,INK,fits(1080,1080,2.1,solo(PAP,COR)))
svg('icon-coral',1080,1080,COR,fits(1080,1080,2.1,solo(INK,INK)))
svg('story-light',1080,1920,PAP,fit(1080,1920,.71,full(INK,INK)))
svg('story-dark',1080,1920,INK,fit(1080,1920,.71,full(PAP,COR)))

import json
json.dump(dict(L=L,B=B,Q=Q,STAR=STAR,WW=WW,dx=dx,SX=SX,SY=SY,SK=SK,W=out(WORD)),open('d.json','w'))
