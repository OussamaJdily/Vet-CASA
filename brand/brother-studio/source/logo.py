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
'B':(97,['M0 12H64A17 17 0 0 1 81 29V38A17 17 0 0 1 64 55H12','M62 55H68A17 17 0 0 1 85 72V81A17 17 0 0 1 68 98H12V0']),
'R':(98,['M12 110V12H66A20 20 0 0 1 86 32V41A20 20 0 0 1 66 61H12','M46 61C72 61 86 76 86 110']),
'O':(100,['M34 12H66A22 22 0 0 1 88 34V76A22 22 0 0 1 66 98H34A22 22 0 0 1 12 76V34A22 22 0 0 1 34 12Z']),
'T':(90,['M0 12H90','M45 12V110']),
'H':(96,['M12 0V110','M84 0V110','M12 55H84']),
'E':(86,['M86 12H34A22 22 0 0 0 12 34V76A22 22 0 0 0 34 98H86','M12 55H80'])}
def word(s,gap=9):
    X=0;ps=[]
    for ch in s:
        w,ds=LET[ch]
        for d in ds:ps.append(S(d,W,m=(1,0,0,1,X,0)))
        X+=w+gap
    return U(*ps),X-gap
WORD,WW=word('BROTHER')
STAR='M0-100C5-100 8-95 11-86C22-45 45-22 86-11C95-8 100-5 100 0C100 5 95 8 86 11C45 22 22 45 11 86C8 95 5 100 0 100C-5 100-8 95-11 86C-22 45-45 22-86 11C-95 8-100 5-100 0C-100-5-95-8-86-11C-45-22-22-45-11-86C-8-95-5-100 0-100Z'
STU,SW=word('STUDIO',46)
STAR='M0-100C5-100 8-95 11-86C22-45 45-22 86-11C95-8 100-5 100 0C100 5 95 8 86 11C45 22 22 45 11 86C8 95 5 100 0 100C-5 100-8 95-11 86C-22 45-45 22-86 11C-95 8-100 5-100 0C-100-5-95-8-86-11C-45-22-22-45-11-86C-8-95-5-100 0-100Z'
R=pathops.LineCap.ROUND_CAP
# ---- the bear. y=0 is the top of the letters, everything stands 9 above it
HEAD='M-112 -90C-124 -120 -126 -176 -106 -208C-88 -238 -54 -252 -12 -252C32 -252 66 -238 80 -208C83 -201 88 -197 96 -196L124 -194C142 -192 151 -182 150 -168C149 -158 146 -150 143 -143C137 -130 124 -124 104 -124L96 -90Z'
BODY='M-168 -9C-178 -68 -160 -116 -106 -130L96 -124C108 -90 112 -50 112 -9Z'
bear=U(P(HEAD),P(BODY),P(C(-84,-232,25)),P(C(60,-233,21)))
def eye(x,y,w,h):return f'M{x-w} {y}H{x+w}C{x+w} {y+h*.75} {x+w*.55} {y+h} {x} {y+h}C{x-w*.55} {y+h} {x-w} {y+h*.75} {x-w} {y}Z'
cut=[P(eye(8,-196,23,21)),P(eye(66,-196,15,18))]
pup=[P(C(16,-190,8)),P(C(70,-190,6.5))]
# nose, mouth, one tooth
cut+=[S('M108 -200C108 -180 124 -166 156 -164',6),S('M150 -147C130 -139 108 -138 88 -146',6,R),P('M104 -143L112 -127L121 -142Z')]
# headphones: a gap all round, then the band and the cup
band='M-62 -176C-72 -236 -44 -268 -10 -268C16 -268 38 -258 50 -238'
cut+=[D(S(band,25),P(C(60,-233,21))),P(C(-62,-172,38,43))]
cup=U(D(P(C(-62,-172,29,34)),P(C(-62,-172,13,17))),S(band,11,R))
cup=D(D(cup,P(C(-62,-172,13,17))),P(C(60,-233,28)))
bear=U(D(bear,U(*cut)),*pup);bear=U(bear,cup)
# laptop
LID='M-58 -118H132Q141 -118 140 -109L130 -13H-76L-67 -109Q-66 -118 -58 -118Z'
IN='M-54 -109H128Q132 -109 131.500 -105L122.500 -22H-66L-58.500 -105Q-58 -109 -54 -109Z'
lidk=P(LID);halo=U(S(LID,18),lidk);lid=D(U(S(LID,8),lidk),P(IN))
paw='M-104 4C-120 -24 -98 -54 -68 -46C-46 -40 -42 -14 -52 4C-55 10 -63 10 -66 3C-68 11 -80 12 -83 3C-86 11 -99 12 -104 4Z'
MARK=U(D(bear,halo),lid)
ph=U(P(paw),S(paw,12));PAW=P(paw)
def lock(dx):   # the bear on the word, one shape
    T=(1,0,0,1,dx,0);t=lambda p:P(out(p),T)
    return U(D(U(t(MARK),WORD),t(ph)),t(PAW))
LOCK=lock(WW/2-6);SOLO=U(D(MARK,ph),PAW)
k=.30;SUB=P(out(STU),(k,0,0,k,WW/2-SW*k/2,136))
