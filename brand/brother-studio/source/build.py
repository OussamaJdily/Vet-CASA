from ex2 import V,text,rnd,out
import os,json
os.makedirs('out/svg',exist_ok=True)
INK,COR,PAP='#121212','#FF4D55','#F4F3EF'
M=out(rnd(V['2'],1))                     # box x -92..92, y -112..104
T,TW=text('Brother Studio',700,'hanken-grotesk',-30)
T1,W1=text('Brother',700,'hanken-grotesk',-30);T2,W2=text('Studio',700,'hanken-grotesk',-30)
def g(d,x,y,k,f):return f'<path transform="translate({x:.2f} {y:.2f}) scale({k:.4f})" fill="{f}" d="{d}"/>'
def mark(cx,cy,h,f):k=h/216;return g(M,cx,cy+4*k,k,f)
def hor(cx,cy,w,fm,ft):   # symbol + name on one line, total width w
    h=1.0;ts=.00086;gap=.36;mw=184/216;tot=mw+gap*.72+TW*ts;u=w/tot;x=cx-w/2
    return mark(x+mw*u/2,cy,u,fm)+g(T,x+(mw+gap*.72)*u,cy+.352*ts*1000*u,ts*u,ft)
def two(cx,cy,w,fm,ft):   # symbol + name on two lines
    ts=.00066;gap=.24;mw=184/216;tot=mw+gap+max(W1,W2)*ts;u=w/tot;x=cx-w/2;tx=x+(mw+gap)*u
    return mark(x+mw*u/2,cy,u,fm)+g(T1,tx,cy-.031*u,ts*u,ft)+g(T2,tx,cy+.5*u,ts*u,ft)
def svg(n,w,h,bg,b):
    r=f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    open(f'out/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{r}{b}</svg>')
for n,bg,fm,ft in(('light',PAP,INK,INK),('light-coral',PAP,COR,INK),('dark',INK,PAP,PAP),('dark-coral',INK,COR,PAP),('on-coral',COR,INK,INK)):
    svg('logo-'+n,2400,1350,bg,hor(1200,675,1500,fm,ft))
svg('logo-two-lines-light',2400,1350,PAP,two(1200,675,1150,INK,INK));svg('logo-two-lines-dark',2400,1350,INK,two(1200,675,1150,COR,PAP))
for n,c in(('black',INK),('white',PAP)):
    svg('logo-transparent-'+n,2080,400,None,hor(1040,200,2000,c,c));svg('symbol-transparent-'+n,1080,1080,None,mark(540,540,1000,c))
for n,bg,c in(('light',PAP,INK),('dark',INK,PAP),('coral',COR,INK),('dark-coral',INK,COR)):svg('icon-'+n,1080,1080,bg,mark(540,540,560,c))
svg('story-dark',1080,1920,INK,hor(540,960,760,COR,PAP));svg('story-light',1080,1920,PAP,hor(540,960,760,INK,INK))
json.dump(dict(M=M,H=hor(500,100,960,'FM','FT'),TW2=two(250,120,480,'FM','FT')),open('d.json','w'))
