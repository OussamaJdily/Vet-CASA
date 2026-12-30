from base import P,D,U,rnd,out,STAR
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import glob
def st(x,y,k):return P(STAR,(k,0,0,k,x,y))
g=4.5
def half(ear,sh,jaw,mz,top=-112,bot=104,vy=-44):
    return P(f'M-{g} {bot}V{vy}L-{ear} {top}V{sh}{jaw}L-{mz} {bot}Z')
V={}
def mk(n,h,y,k):V[n]=D(U(h,P(out(h),(-1,0,0,1,0,0))),st(0,y,k))
mk('1',half(92,14,'',38),12,.56)
mk('2',half(92,8,'C-92 34 -84 48 -70 64',36),10,.6)
mk('3',half(88,-6,'L-62 66',30,vy=-52),2,.55)
mk('4',half(94,20,'A84 84 0 0 1 -64 80',34,vy=-40),16,.62)
def text(s,w,f='space-grotesk',tr=-45):
    F=TTFont(glob.glob(f'../../fonts/node_modules/@fontsource/{f}/files/{f}-latin-{w}-normal.woff2')[0]);gs=F.getGlyphSet();cm=F.getBestCmap();x=0;pn=SVGPathPen(gs);u=1000/F['head'].unitsPerEm
    for c in s:
        n=cm[ord(c)];gs[n].draw(TransformPen(pn,(u,0,0,-u,x,0)));x+=gs[n].width*u+tr
    return pn.getCommands(),x-tr
if __name__=='__main__':
    s=''
    for i,(k,m) in enumerate(V.items()):s+=f'<g transform="translate({150+i*300} 150)"><path d="{out(rnd(m,1.2))}"/></g><g transform="translate({270+i*300} 230) scale(.12)"><path d="{out(m)}"/></g>'
    for i,(f,w,t,tr) in enumerate([('space-grotesk',700,'brother studio',-48),('hanken-grotesk',700,'Brother Studio',-35),('schibsted-grotesk',700,'Brother',-30),('host-grotesk',700,'Brother',-40),('familjen-grotesk',700,'Brother Studio',-30),('rethink-sans',800,'Brother',-35)]):
        d,W=text(t,w,f,tr);m=V[str(i%4+1)];X=60+i%2*620;Y=350+i//2*140
        s+=f'<g transform="translate({X+38} {Y+30}) scale(.4)"><path d="{out(m)}"/></g><g transform="translate({X+95} {Y+56}) scale(.074)"><path d="{d}"/></g>'
    open('t.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" fill="#121212"><rect width="1200" height="760" fill="#F4F3EF"/>{s}</svg>')
