from fox import *
import json
o=[".WWWW.","WWWWWW"]+["WW..WW"]*4+["WWWWWW",".WWWW."]
F=dict(B=["WWWWWW.","WWWWWWW","WW...WW","WW...WW","WWWWWW.","WWWWWWW","WW...WW","WW...WW","WW...WW","WWWWWWW","WWWWWW."],
S=[".WWWWW.","WWWWWWW","WW...WW","WW.....","WWWWWW.",".WWWWWW",".....WW",".....WW","WW...WW","WWWWWWW",".WWWWW."],
r=["WW.WW","WWWWW","WWW.."]+["WW..."]*5,o=o,t=[".WW..",".WW..","WWWWW","WWWWW"]+[".WW.."]*4+[".WWWW","..WWW"],
h=["WW...."]*3+["WWWWW.","WWWWWW"]+["WW..WW"]*6,e=[".WWWW.","WWWWWW","WW..WW","WWWWWW","WWWWWW","WW....","WWWWWW",".WWWWW"],
u=["WW..WW"]*6+["WWWWWW",".WWWWW"],d=["....WW"]*3+[".WWWWW","WWWWWW"]+["WW..WW"]*4+["WWWWWW",".WWWWW"],i=["WW","WW",".."]+["WW"]*8)
def word(t):
    R=['']*11
    for c in t:
        g=F.get(c) or ["...."];g=['.'*len(g[0])]*(11-len(g))+g
        R=[a+b+'.' for a,b in zip(R,g)]
    return [r[:-1] for r in R]
U=16
def w(t,c,x,y):
    R=word(t);return f'<path fill="{c}" transform="translate({x*U} {y*U})" d="{path(R,"W",U)}"/>',len(R[0])
TX={'bone':I,'white':I,'black':B,'orange':I,'mono-light':I,'mono-dark':'#FFFFFF'};BG={'bone':B,'white':'#FFFFFF','black':I,'orange':S,'mono-light':'#FFFFFF','mono-dark':I}
def hor(n,**k):
    f,_,_=draw(n,**k);a,wa=w('Brother',TX[n],41,3);b,wb=w('Studio',TX[n],41,19);return f+a+b,(41+max(wa,wb))*U,30*U
def ver(n):
    f,W_,_=draw(n);a,wa=w('Brother Studio',TX[n],0,35);return f'<g transform="translate({(wa-31)//2*U} 0)">{f}</g>'+a,wa*U,46*U
def svg(n,Wd,H,bg,b):open(f'out/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {Wd} {H}" width="{Wd}" height="{H}">'+(f'<rect width="{Wd}" height="{H}" fill="{bg}"/>' if bg else '')+b+'</svg>')
def at(n,Wd,H,bg,t,px,dx=0,cy=.5):  # px = whole pixels per grid square, so every edge stays sharp
    b,bw,bh=t;k=px/U;svg(n,Wd,H,bg,f'<g transform="translate({round(Wd/2-bw*k/2+dx)} {round(H*cy-bh*k/2)}) scale({k})">{b}</g>')
for n in SCH:
    if n!='white':at('logo-'+n,2400,1350,BG[n],hor(n),18)
    if n in('bone','black','orange'):
        at('stacked-'+n,2160,2160,BG[n],ver(n),16);at('story-'+n,1080,1920,BG[n],ver(n),9,cy=.47)
        at('profile-'+n,1080,1080,BG[n],draw(n,head=True),35);at('mascot-'+n,1080,1080,BG[n],draw(n),24,dx=0)
for n,s in(('colour','white'),('white-orange','black'),('black','mono-light'),('white','mono-dark')):
    for m,t in(('logo',hor(s)),('mascot',draw(s)),('head',draw(s,head=True))):svg(f'transparent-{m}-{n}',t[1],t[2],None,t[0])
SV=[('websites','bone',dict(sym='cursor')),('shops','orange',dict(sym='bag',eyes='happy')),('seo','black',dict(sym='search',eyes='wide')),('branding','bone',dict(sym='star',wink=True))]
for n,sc,k in SV:at('service-'+n,1080,1080,BG[sc],draw(sc,**k),24)
g=lambda t:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {t[1]} {t[2]}">{t[0]}</svg>'
json.dump({n:dict(h=g(hor(n)),m=g(draw(n)),f=g(draw(n,head=True)),**{k[0]:g(draw(n,**k[2])) for k in SV}) for n in SCH},open('d.json','w'))
