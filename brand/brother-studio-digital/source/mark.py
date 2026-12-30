from old import P,U,D,SR,rnd,out,pathops
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
def T(p,dx=0,dy=0,k=1):return P(out(p),(k,0,0,k,dx,dy))
def word(s,w,size,tr):
    f=TTFont(f'h{w}.woff2');gs=f.getGlyphSet();cm=f.getBestCmap();k=size/f['head'].unitsPerEm;x=0;ps=[]
    for c in s:
        g=cm[ord(c)];p=pathops.Path();gs[g].draw(TransformPen(p.getPen(glyphSet=gs),(k,0,0,-k,x,0)));p.simplify(fix_winding=True)
        if c!=' ':ps.append(p)
        x+=gs[g].width*k+tr*size
    return U(*ps)
def mk(V):
    A=dict(
    # A: faceted, one slit eye
    A=("M170 0L214 96H252L304 0L320 124C330 206 350 268 404 400H120L146 268L132 226H86L74 252L62 226H34L22 218L6 178L16 162L122 134L150 108Z","M148 152L208 141L197 162L164 167Z","M58 266H268L246 400H36Z"),
    # B: taller, calmer, closed mouth with a cut lip line
    B=("M176 0L216 100H258L316 0L330 124C338 204 356 262 404 400H118L142 262L134 236H40L26 228L8 176L18 160L126 136L156 106Z","M154 150H212L200 168H168Z","M58 266H268L246 400H36Z"))[V]
    w=rnd(P(A[0]),2.2);w=D(w,P(A[1]));lid=rnd(P(A[2]),4)
    if V=='B':w=D(w,P('M20 206L118 204L132 192L128 212L78 214L70 232L61 214L22 215Z'))
    w=D(w,U(lid,SR(lid,22)));return w,lid
