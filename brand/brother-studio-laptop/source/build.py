from mark import *
import c as K
import json
INK,BONE,SIG,STONE='#0E0E0F','#ECE9E2','#FF4A1C','#B9B4A9'
q=K.prof()[0];MW,ML=(out(T(p,8,0)) for p,_ in q)
f=K.front()[0];FW,FL=(out(T(p,236,206)) for p,_ in f)
def bb(p):return p.bounds
B1=word('Brother',700,200,-.045);B2=word('Studio',700,200,-.045);ONE=word('Brother Studio',700,200,-.045)
def m(a,b):return f'<path fill="{a}" d="{MW}"/><path fill="{b}" d="{ML}"/>'
def fm(a,b):return f'<path fill="{a}" d="{FW}"/><path fill="{b}" d="{FL}"/>'
def pt(p,c,x=0,y=0,k=1):return f'<path fill="{c}" transform="translate({x:.2f} {y:.2f}) scale({k:.4f})" d="{out(p)}"/>'
b1,b2,bo=bb(B1),bb(B2),bb(ONE)
# horizontal: two lines, cap height top = brow of the ears, last baseline = foot of the mark
def hor(t,a,b):
    k=1.26;x=502;return m(a,b)+pt(B1,t,x-b1[0]*k,506-172*k,k)+pt(B2,t,x-b1[0]*k,506,k)
HW=502+(max(b1[2],b2[2])-b1[0])*1.26
KV=.70;VW=(bo[2]-bo[0])*KV
def ver(t,a,b,q=None):
    return f'<g transform="translate({VW/2-(236 if q else 212):.2f} 0)">{(q or m)(a,b)}</g>'+pt(ONE,t,-bo[0]*KV,(578 if q else 506)+186,KV)
def svg(n,W,H,bg,body):open(f'out/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'+(f'<rect width="{W}" height="{H}" fill="{bg}"/>' if bg else '')+body+'</svg>')
def at(W,H,f,ww,hh,b,cy=.5):
    k=W*f/ww;return f'<g transform="translate({W/2-ww*k/2:.2f} {H*cy-hh*k/2:.2f}) scale({k:.4f})">{b}</g>'
CO={'bone':(BONE,INK,INK,SIG),'black':(INK,BONE,BONE,SIG),'orange':(SIG,INK,INK,BONE),'mono-light':('#FFFFFF',INK,INK,INK),'mono-dark':(INK,'#FFFFFF','#FFFFFF','#FFFFFF')}
for n,(bg,t,a,b) in CO.items():
    svg('logo-'+n,2400,1350,bg,at(2400,1350,.62,HW,506,hor(t,a,b)))
    if 'mono' in n:continue
    svg('stacked-'+n,2160,2160,bg,at(2160,2160,.62,VW,692,ver(t,a,b)))
    svg('story-'+n,1080,1920,bg,at(1080,1920,.7,VW,692,ver(t,a,b),.47))
    svg('profile-'+n,1080,1080,bg,f'<g transform="translate({540-222*1.46:.1f} {540-268*1.46:.1f}) scale(1.46)">{m(a,b)}</g>')
    svg('badge-'+n,1080,1080,bg,f'<g transform="translate({540-236*1.12:.1f} {540-292*1.12:.1f}) scale(1.12)">{fm(a,b)}</g>')
for n,t,a,b in(('colour',INK,INK,SIG),('black',INK,INK,INK),('white','#FFFFFF','#FFFFFF','#FFFFFF'),('white-orange',BONE,BONE,SIG)):
    svg('transparent-'+n,round(HW)+40,546,None,f'<g transform="translate(20 20)">{hor(t,a,b)}</g>')
    svg('mark-transparent-'+n,472,546,None,f'<g transform="translate(20 20)">{m(a,b)}</g>')
    svg('badge-transparent-'+n,512,618,None,f'<g transform="translate(20 20)">{fm(a,b)}</g>')
g=lambda b,W,H:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H}">{b}</svg>'
json.dump({n:dict(h=g(hor(t,a,b),HW,508),m=g(m(a,b),434,508),f=g(fm(a,b),472,580)) for n,(bg,t,a,b) in CO.items()},open('d.json','w'))
