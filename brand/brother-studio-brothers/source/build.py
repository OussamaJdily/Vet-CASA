from mark import *
import os,json
os.makedirs('out/svg',exist_ok=True)
I,C_,PA='#121212','#FF4D55','#F4F3EF'
a,b,w=word('brother',good);c,d,v=word('studio',bad);A,B_,CC,DD=map(out,(a,b,c,d))
g=good();h=bad();G1,G2=map(out,g);H1,H2=map(out,h)
p=lambda q,x,y,k,f:f'<path transform="translate({x:.2f} {y:.2f}) scale({k:.4f})" fill="{f}" d="{q}"/>'
def st(cx,cy,wd,f,x):   # two lines, box 760 x 425 (top -205, bottom 220)
    k=wd/w;X=cx-wd/2;Y=cy-12*k;return p(A,X,Y,k,f)+p(B_,X,Y,k,x)+p(CC,X,Y+216*k,k,f)+p(DD,X,Y+216*k,k,x)
SP=58
def on(cx,cy,wd,f,x):   # one line
    t=w+SP+v;k=wd/t;X=cx-wd/2;Y=cy+90*k;Z=X+(w+SP)*k;return p(A,X,Y,k,f)+p(B_,X,Y,k,x)+p(CC,Z,Y,k,f)+p(DD,Z,Y,k,x)
def pair(cx,cy,wd,f,x): # the two brothers, 267 wide, y -161..65
    k=wd/267;Y=cy+48*k;return p(G1,cx-68.5*k,Y,k,f)+p(G2,cx-68.5*k,Y,k,x)+p(H1,cx+68.5*k,Y,k,f)+p(H2,cx+68.5*k,Y,k,x)
def svg(n,W,H,bg,b):
    r=f'<rect width="{W}" height="{H}" fill="{bg}"/>' if bg else ''
    open(f'out/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{r}{b}</svg>')
for n,bg,f,x in(('light',PA,I,I),('light-coral',PA,I,C_),('dark',I,PA,PA),('dark-coral',I,PA,C_),('on-coral',C_,I,I)):
    svg('logo-'+n,2400,1600,bg,st(1200,800,1400,f,x));svg('line-'+n,2400,1000,bg,on(1200,500,1800,f,x))
for n,f in(('black',I),('white',PA)):
    svg('transparent-logo-'+n,2040,1180,None,st(1020,590,2000,f,f));svg('transparent-line-'+n,2040,330,None,on(1020,165,2000,f,f));svg('transparent-symbol-'+n,1080,940,None,pair(540,470,1040,f,f))
for n,bg,f,x in(('light',PA,I,C_),('dark',I,PA,C_),('coral',C_,I,I)):svg('icon-'+n,1080,1080,bg,pair(540,540,760,f,x))
svg('story-light',1080,1920,PA,st(540,960,700,I,I));svg('story-dark',1080,1920,I,st(540,960,700,PA,C_))
json.dump(dict(st=st(500,285,1000,'FM','FX'),on=on(500,80,1000,'FM','FX'),pair=pair(134,114,267,'FM','FX'),g=p(G1,68,163,1,'FM')+p(G2,68,163,1,'FX'),h=p(H1,68,163,1,'FM')+p(H2,68,163,1,'FX')),open('d.json','w'))
