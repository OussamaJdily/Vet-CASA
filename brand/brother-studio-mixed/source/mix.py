import sys,json;sys.argv=['x']
from old import P,S,D,U,SR,rnd,out,C,pathops,STU,SW
RC,RJ=pathops.LineCap.ROUND_CAP,pathops.LineJoin.ROUND_JOIN
I=lambda a,b:pathops.op(a,b,pathops.PathOp.INTERSECTION,fix_winding=True)
def T(p,dx=0,dy=0,k=1,kx=None):return P(out(p),(kx or k,0,0,k,dx,dy))
def LN(d,w):
    p=P(d);p.stroke(w,RC,RJ,4);p.convertConicsToQuads(.02);p.simplify(fix_winding=True);return p
W=28
L2={'B':(104,['M14 14H68A22 22 0 0 1 90 36A19 19 0 0 1 71 55H14','M71 55A19 19 0 0 1 90 74A22 22 0 0 1 68 96H36A22 22 0 0 1 14 74V0']),
'R':(102,['M14 110V14H64A24 24 0 0 1 88 38A24 24 0 0 1 64 62H14','M44 62C72 62 88 78 88 110']),
'O':(106,['M36 14H70A22 22 0 0 1 92 36V74A22 22 0 0 1 70 96H36A22 22 0 0 1 14 74V36A22 22 0 0 1 36 14Z']),
'T':(94,['M0 14H94','M47 14V110']),'H':(104,[]),
'E':(92,['M92 14H36A22 22 0 0 0 14 36V74A22 22 0 0 0 36 96H92','M14 55H86'])}
X=0;LT=[]
for ch in 'BROTHER':
    w,ds=L2[ch]
    if ds:LT.append((X,w,T(rnd(U(*[S(d,W) for d in ds]),4),X)))
    else:HX=X
    X+=w+8
WW=X-8;WORD=U(*[l[2] for l in LT])
# everything below is drawn facing left, then flipped so the wolf looks where the word is going
cx=HX+147;Q=lambda z:P(out(z),(-1,0,0,1,cx,-23))
SIL="""M-48 -204 C-50 -230 -44 -256 -33 -276 C-18 -260 -6 -242 1 -221 L29 -221 C37 -243 48 -260 62 -276 C73 -252 79 -226 80 -200
C87 -174 89 -152 90 -132 C92 -106 108 -84 111 -54 C114 -22 112 18 84 18 H-60 L-50 -92 C-50 -100 -53 -105 -60 -107
L-92 -111 C-103 -112 -110 -118 -112 -128 L-114 -135 L-119 -136 C-125 -137 -129 -141 -131 -147 L-137 -164 C-140 -173 -136 -180 -127 -182 L-68 -194 C-58 -196 -52 -199 -48 -204Z"""
sil=rnd(P(SIL),3);torso=D(sil,P('M-200 0H48V60H-200Z'))
eN=I(P(C(15,-172,23)),P('M-12 -186H42V-140H-12Z'));eF=I(P(C(-37,-173,17,19)),P('M-60 -186H-10V-140H-60Z'))
eyes=U(eN,eF);pN=P(C(8,-172,11.5));pF=P(C(-42,-173,9.2));hl=U(P(C(4,-175.5,3.4)),P(C(-45,-176,2.7)));pup=D(I(U(pN,pF),eyes),hl)
smile=U(LN('M-116 -138L-58 -129C-42 -127 -31 -133 -26 -145',4.6),rnd(P('M-96 -135L-89 -119L-79 -132Z'),1.5))
lid=rnd(P('M-97 -107H51L40 -22H-108Z'),8);bs=rnd(P('M-120 -18H68V-6H-120Z'),4.5)
f=lambda y,l:LN(f'M{58+y*.1:.1f} {y}H{42-l}',12.5)
F=U(f(-71,8),f(-56,12),f(-41,8))
CUR=T(rnd(P('M0 0L0 92L22 73L36 106L55 98L41 66L70 64Z',(.52,0,0,.52,0,0)),1.5),0,0)
crease=LN('M75 -88C80 -82 82 -76 83 -70',4.6)
leg=LN('M80 8.5H-146',19);foot=rnd(P('M-136 18H-167V-30C-167 -42 -150 -42 -147 -30L-142 -2Z'),3);leg=U(leg,foot)
# the H is the chair
back='M133 133V20C133 -30 130 -60 134 -92C136 -116 142 -132 147 -150'
stem=U(LN('M133 40V20C133 -30 130 -60 134 -92C136 -116 142 -132 147 -150',28),rnd(P('M119 30H147V133H119Z'),4))
arch=rnd(S('M133 37H79A22 22 0 0 0 57 59V133',W),4)
hd=LN('M124 -180C120 -194 120 -212 125 -228',25);post=LN('M147 -150C147 -174 138 -194 123 -203',11)
arm=LN('M84 -58H134',15)
H=U(stem,arch,hd,post)
# ---- static, with real gaps
hal=U(lid,SR(lid,12),bs,SR(bs,10));body=U(torso,leg)
body=D(D(D(body,U(eyes,smile,crease)),hal),U(arm,SR(arm,10)))
LAP=U(D(D(lid,SR(F,6.5)),F),bs)
q=dict(H=Q(U(D(H,SR(D(sil,P('M-200 -30H200V60H-200Z')),9)),arm)),body=Q(body),pup=Q(pup),lap0=Q(LAP),f=Q(F),eb=Q(U(eyes,SR(eyes,2))),light=Q(D(D(U(body,eyes),SR(eyes,4.6)),pup)))
CX,CY=cx+28-18,-23-65-27
cur=T(CUR,CX,CY);lap=D(q['lap0'],cur)
SK=WW/SW
def sub(k,x,y):return T(STU,x,y,k)
if __name__=='__main__':
    p=lambda q,c:f'<path fill="{c}" d="{out(q)}"/>'
    K,O,B='#0E0E0F','#FF4A1C','#ECE9E2'
    g=p(q['H'],O)+p(q['body'],K)+p(q['pup'],K)+p(lap,O)+p(q['f'],K)+p(WORD,K)
    a=g+p(sub(.31,WW/2-SW*.155,132),K);b=g+p(sub(.42,0,-62),K)
    open('t.html','w').write('<body style="margin:0;font-size:0">'+''.join(f'<svg width=1000 height=700 viewBox="-40 -330 {WW+80} 540" style="background:#ECE9E2">{z}</svg>' for z in(a,b)))
