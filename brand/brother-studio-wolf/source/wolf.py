import sys;sys.argv=['x']
from old import P,S,D,U,SR,rnd,out,C,LET,STAR,pathops
RC,RJ=pathops.LineCap.ROUND_CAP,pathops.LineJoin.ROUND_JOIN
I=lambda a,b:pathops.op(a,b,pathops.PathOp.INTERSECTION,fix_winding=True)
def T(p,dx=0,dy=0,k=1):return P(out(p),(k,0,0,k,dx,dy))
def LN(d,w):
    p=P(d);p.stroke(w,RC,RJ,4);p.convertConicsToQuads(.02);p.simplify(fix_winding=True);return p
# ---- letters: heavier pen, soft outer corners
W=28
L2={'B':(104,['M14 14H68A22 22 0 0 1 90 36A19 19 0 0 1 71 55H14','M71 55A19 19 0 0 1 90 74A22 22 0 0 1 68 96H36A22 22 0 0 1 14 74V0']),
'R':(102,['M14 110V14H64A24 24 0 0 1 88 38A24 24 0 0 1 64 62H14','M44 62C72 62 88 78 88 110']),
'O':(106,['M36 14H70A22 22 0 0 1 92 36V74A22 22 0 0 1 70 96H36A22 22 0 0 1 14 74V36A22 22 0 0 1 36 14Z']),
'T':(94,['M0 14H94','M47 14V110']),
'H':(104,['M14 0V110','M90 0V110','M14 55H90']),
'E':(92,['M92 14H36A22 22 0 0 0 14 36V74A22 22 0 0 0 36 96H92','M14 55H86'])}
X=0;ps=[]
for c in 'BROTHER':
    w,ds=L2[c];g=pathops.Path()
    q=U(*[S(d,W) for d in ds]);ps.append(T(rnd(q,3),X));X+=w+8
WORD=U(*ps);WW=X-8
from old import STU,SW
k=.29;SUB=T(STU,WW/2-SW*k/2,130,k)
# ---- wolf, looks left, half awake. y=0 = top of the letters
SIL="""M-42 -202 C-41 -226 -36 -248 -27 -266 C-14 -250 -4 -232 3 -212 L25 -212 C32 -234 42 -252 56 -268 C65 -244 69 -218 69 -192
C78 -164 80 -138 82 -112 C84 -88 98 -70 101 -44 C103 -24 94 -10 78 -2 L60 12 L-60 12 L-44 -100 C-43 -108 -42 -114 -44 -121
L-53 -108 L-63 -124 L-73 -107 L-83 -125 L-92 -110 L-101 -128 C-108 -129 -111 -132 -113 -138 L-122 -160 C-125 -168 -121 -174 -113 -176 L-60 -188 C-52 -190 -46 -195 -42 -202Z"""
wolf=rnd(P(SIL),2.2)
notch=P('M84 -247L57 -231L84 -223Z')
eyeN=P('M-12 -181H33C33 -168 24 -160 11 -160C-3 -160 -12 -169 -12 -181Z')
eyeF=P('M-53 -179H-26C-26 -169 -31 -163 -39 -163C-48 -163 -53 -170 -53 -179Z')
pN=P(C(3,-176,6.5));pF=P(C(-44,-174.5,5))
bag=LN('M-3 -152C6 -149 18 -150 26 -155',2.6)
wolf=D(wolf,U(notch,eyeN,eyeF,bag))
eyes=U(eyeN,eyeF);pup=I(U(pN,pF),eyes)
# forearm on the keyboard side: a cut line, then fingers over the lid edge
cut=LN('M66 -88C74 -66 75 -44 67 -24',4)
wolf=D(wolf,cut)
lid=rnd(P('M-88 -98H44L31 14H-101Z'),6)
halo=U(lid,SR(lid,11))
IN=D(lid,SR(lid,11));LAP=D(lid,IN)
def fing(y,l):return LN(f'M{54+y*.1:.1f} {y}H{38-l}',11)
F=U(fing(-42,7),fing(-28,10),fing(-14,7))
LAPO=D(LAP,SR(F,6));LAPO=D(LAPO,F);LAP=U(LAPO,F)
# chair, thin line, behind
ch=U(LN('M74 -216H88C98 -216 103 -210 103 -201L100 -176C99 -168 95 -164 86 -164H78',5),
 LN('M84 -140H100C111 -140 117 -133 116 -123L109 -16',5),LN('M92 -164V-140',5),LN('M88 -14H140',5))
chair=D(ch,SR(wolf,9)) ;chair=D(chair,wolf)
DX=WW/2+6
body=D(wolf,halo)
body=D(body,D(P('M-200 0H200V60H-200Z'),halo))  # nothing of him below the letters' top
WORDC=D(WORD,T(halo,DX));
# the elbow rests on the letters: small gap
body=D(body,P('M-200 -5H200V60H-200Z'))
CH=T(chair,DX);BO=T(body,DX);LA=T(LAP,DX);EY=T(eyes,DX);PU=T(pup,DX);INN=T(U(IN,SR(IN,1.6)),DX)

LO=T(LAPO,DX);FI=T(F,DX);EB=T(U(eyes,SR(eyes,2)),DX)
