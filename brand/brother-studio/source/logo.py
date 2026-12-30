import pathops,re,math
from fontTools.svgLib.path import parse_path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
def P(d,m=(1,0,0,1,0,0)):
    p=pathops.Path();parse_path(d,TransformPen(p.getPen(),m));return p
def S(d,w,cap=pathops.LineCap.BUTT_CAP,m=(1,0,0,1,0,0)):
    p=P(d,m);p.stroke(w,cap,pathops.LineJoin.MITER_JOIN,4);p.convertConicsToQuads(.02);p.simplify(fix_winding=True);return p
def U(*ps):
    o=pathops.Path();pathops.union(ps,o.getPen()) if 0 else None
    r=ps[0]
    for q in ps[1:]:r=pathops.op(r,q,pathops.PathOp.UNION,fix_winding=True)
    return r
def D(a,b):return pathops.op(a,b,pathops.PathOp.DIFFERENCE,fix_winding=True)
def out(p):
    pen=SVGPathPen(None,ntos=lambda v:('%.2f'%v).rstrip('0').rstrip('.'));p.draw(pen);return pen.getCommands()
def C(x,y,r,ry=None):
    ry=ry or r;return f'M{x-r} {y}A{r} {ry} 0 1 1 {x+r} {y}A{r} {ry} 0 1 1 {x-r} {y}Z'
# ---- letters: one pen, 24 wide, 110 high
W=24;a=12;b=98
LET={
'S':(96,['M88 12H31A19 19 0 0 0 12 31V36A19 19 0 0 0 31 55H65A19 19 0 0 1 84 74V79A19 19 0 0 1 65 98H8']),
'U':(98,['M12 0V76A22 22 0 0 0 34 98H64A22 22 0 0 0 86 76V0']),
'D':(98,['M0 12H64A22 22 0 0 1 86 34V76A22 22 0 0 1 64 98H12V0']),
'I':(24,['M12 0V110']),
'B':(98,['M0 12H62A24 24 0 0 1 86 36V38A17 17 0 0 1 69 55H12','M69 55A17 17 0 0 1 86 72V74A24 24 0 0 1 62 98H12V0']),
'R':(98,['M12 110V12H66A20 20 0 0 1 86 32V41A20 20 0 0 1 66 61H12','M46 61C72 61 86 76 86 110']),
'O':(100,['M34 12H66A22 22 0 0 1 88 34V76A22 22 0 0 1 66 98H34A22 22 0 0 1 12 76V34A22 22 0 0 1 34 12Z']),
'T':(90,['M0 12H90','M45 12V110']),
'H':(96,['M12 0V110','M84 0V110','M12 55H84']),
'E':(86,['M86 12H34A22 22 0 0 0 12 34V76A22 22 0 0 0 34 98H86','M12 55H80'])}
def word(s,gap=7):
    X=0;ps=[]
    for ch in s:
        w,ds=LET[ch]
        for d in ds:ps.append(S(d,W,m=(1,0,0,1,X,0)))
        X+=w+gap
    return U(*ps),X-gap
WORD,WW=word('BROTHER')
STAR='M0-100C5-100 8-95 11-86C22-45 45-22 86-11C95-8 100-5 100 0C100 5 95 8 86 11C45 22 22 45 11 86C8 95 5 100 0 100C-5 100-8 95-11 86C-22 45-45 22-86 11C-95 8-100 5-100 0C-100-5-95-8-86-11C-45-22-22-45-11-86C-8-95-5-100 0-100Z'

STU,SW=word('STUDIO',52)
STAR='M0-100C5-100 8-95 11-86C22-45 45-22 86-11C95-8 100-5 100 0C100 5 95 8 86 11C45 22 22 45 11 86C8 95 5 100 0 100C-5 100-8 95-11 86C-22 45-45 22-86 11C-95 8-100 5-100 0C-100-5-95-8-86-11C-45-22-22-45-11-86C-8-95-5-100 0-100Z'
RC,RJ=pathops.LineCap.ROUND_CAP,pathops.LineJoin.ROUND_JOIN
def SR(p,w):
    q=pathops.Path(p);q.stroke(w,RC,RJ,4);q.convertConicsToQuads(.02);q.simplify(fix_winding=True);return q
def rnd(p,r):return U(D(p,SR(p,2*r)),SR(D(p,SR(p,2*r)),2*r))
# ---- the dog, looks left. y=0 is the top of the letters
HEAD="""M-42 -236 L-32 -322 L4 -246 L28 -246 L76 -326 L82 -238
C92 -216 96 -190 96 -162 C98 -130 128 -112 148 -86 C164 -64 170 -38 172 -9 L-60 -9 L-40 -116
L-62 -128 L-104 -134 L-116 -152 L-136 -160 L-143 -184 L-139 -203 L-126 -211 L-72 -216 L-54 -228Z"""
dog=rnd(P(HEAD),2)
eye1=P('M-14 -207L42 -219C42 -200 30 -190 14 -190C0 -190 -10 -196 -14 -207Z')
eye2=P('M-58 -205L-36 -209C-36 -198 -42 -192 -49 -192C-54 -192 -57 -197 -58 -205Z')
pup=[P(C(8,-204,7.5)),P(C(-49,-202,5))]
mouth=P('M-160 -163L-128 -163L-42 -169L-18 -186L-30 -156L-43 -161L-51 -145L-62 -160L-71 -143L-82 -159L-90 -143L-99 -158L-107 -145L-118 -139L-160 -139Z')
nose=S('M-112 -222C-114 -200 -124 -188 -152 -183',4.5)
dog=D(dog,U(eye1,eye2,mouth,nose))
dog=U(dog,*[pathops.op(p,U(eye1,eye2),pathops.PathOp.INTERSECTION,fix_winding=True) for p in pup])
# laptop, plain and thin
LID='M-92 -112H84L73 -9H-103Z'
lid=rnd(P(LID),5);halo=SR(lid,16);halo=U(halo,lid)
IN=D(lid,SR(lid,11))
LAP=D(lid,IN)
SX,SY,SK=-9,-60,.15
def T(p,dx):return P(out(p),(1,0,0,1,dx,0))
DX=WW/2+8
LOCK=U(D(U(T(dog,DX),WORD),T(halo,DX)),T(LAP,DX))
SOLO=U(D(dog,halo),LAP)
k=.27;SUB=P(out(STU),(k,0,0,k,WW/2-SW*k/2,134))
