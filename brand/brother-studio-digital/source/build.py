from mark import *
import json
INK,BONE,SIG,STONE='#0E0E0F','#ECE9E2','#FF4A1C','#B9B4A9'
import dig
w,l=dig.Bb();MW,ML=out(w),out(l);SW,SL=(out(p) for p in dig.A())
def bb(p):return p.bounds
B1=word('Brother',700,200,-.045);B2=word('Studio',700,200,-.045);ONE=word('Brother Studio',700,200,-.045)
def m(a,b):return f'<path fill="{a}" d="{MW}"/><path fill="{b}" d="{ML}"/>'
def sm_(a,b):return f'<path fill="{a}" d="{SW}"/><path fill="{b}" d="{SL}"/>'
def pt(p,c,x=0,y=0,k=1):return f'<path fill="{c}" transform="translate({x:.2f} {y:.2f}) scale({k:.4f})" d="{out(p)}"/>'
b1,b2,bo=bb(B1),bb(B2),bb(ONE)
# horizontal: two lines, cap height top = brow of the ears, last baseline = foot of the mark
def hor(t,a,b):
    k=1.14;x=452;return m(a,b)+pt(B1,t,x-b1[0]*k,400-176*k,k)+pt(B2,t,x-b1[0]*k,400,k)
HW=452+(max(b1[2],b2[2])-b1[0])*1.14
def ver(t,a,b):
    k=.62;ww=(bo[2]-bo[0])*k;return f'<g transform="translate({ww/2-206:.2f} 0)">{m(a,b)}</g>'+pt(ONE,t,-bo[0]*k,560,k)
VW=(bo[2]-bo[0])*.62
def svg(n,W,H,bg,body):open(f'out/svg/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'+(f'<rect width="{W}" height="{H}" fill="{bg}"/>' if bg else '')+body+'</svg>')
def at(W,H,f,ww,hh,b,cy=.5):
    k=W*f/ww;return f'<g transform="translate({W/2-ww*k/2:.2f} {H*cy-hh*k/2:.2f}) scale({k:.4f})">{b}</g>'
CO={'bone':(BONE,INK,INK,SIG),'black':(INK,BONE,BONE,SIG),'orange':(SIG,INK,INK,BONE),'mono-light':('#FFFFFF',INK,INK,INK),'mono-dark':(INK,'#FFFFFF','#FFFFFF','#FFFFFF')}
for n,(bg,t,a,b) in CO.items():
    svg('logo-'+n,2400,1350,bg,at(2400,1350,.6,HW,400,hor(t,a,b)))
    if 'mono' in n:continue
    svg('stacked-'+n,2160,2160,bg,at(2160,2160,.62,VW,560,ver(t,a,b)))
    svg('story-'+n,1080,1920,bg,at(1080,1920,.66,VW,560,ver(t,a,b),.47))
    svg('icon-small-'+n,512,512,bg,f'<g transform="translate({256-215*.80:.1f} {256-208*.80:.1f}) scale(.80)">{sm_(a,b)}</g>')
    svg('profile-'+n,1080,1080,bg,f'<g transform="translate({540-215*1.42:.1f} {540-218*1.42:.1f}) scale(1.42)">{m(a,b)}</g>')
for n,t,a,b in(('colour',INK,INK,SIG),('black',INK,INK,INK),('white','#FFFFFF','#FFFFFF','#FFFFFF'),('white-orange',BONE,BONE,SIG)):
    svg('transparent-'+n,round(HW)+40,440,None,f'<g transform="translate(20 20)">{hor(t,a,b)}</g>')
    svg('mark-transparent-'+n,440,440,None,f'<g transform="translate(14 20)">{m(a,b)}</g>')
g=lambda b,W,H:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H}">{b}</svg>'
json.dump({n:dict(h=g(hor(t,a,b),HW,402),m=g(m(a,b),412,402)) for n,(bg,t,a,b) in CO.items()},open('d.json','w'))
