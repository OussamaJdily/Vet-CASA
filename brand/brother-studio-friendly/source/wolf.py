import sys;sys.argv=['x']
from old import P,S,D,U,SR,rnd,out,C,pathops,STU,SW
RC,RJ=pathops.LineCap.ROUND_CAP,pathops.LineJoin.ROUND_JOIN
I=lambda a,b:pathops.op(a,b,pathops.PathOp.INTERSECTION,fix_winding=True)
def T(p,dx=0,dy=0,k=1):return P(out(p),(k,0,0,k,dx,dy))
def LN(d,w):
    p=P(d);p.stroke(w,RC,RJ,4);p.convertConicsToQuads(.02);p.simplify(fix_winding=True);return p
W=28
L2={'B':(104,['M14 14H68A22 22 0 0 1 90 36A19 19 0 0 1 71 55H14','M71 55A19 19 0 0 1 90 74A22 22 0 0 1 68 96H36A22 22 0 0 1 14 74V0']),
'R':(102,['M14 110V14H64A24 24 0 0 1 88 38A24 24 0 0 1 64 62H14','M44 62C72 62 88 78 88 110']),
'O':(106,['M36 14H70A22 22 0 0 1 92 36V74A22 22 0 0 1 70 96H36A22 22 0 0 1 14 74V36A22 22 0 0 1 36 14Z']),
'T':(94,['M0 14H94','M47 14V110']),'H':(104,['M14 0V110','M90 0V110','M14 55H90']),
'E':(92,['M92 14H36A22 22 0 0 0 14 36V74A22 22 0 0 0 36 96H92','M14 55H86'])}
X=0;ps=[]
for c in 'BROTHER':
    w,ds=L2[c];ps.append(T(rnd(U(*[S(d,W) for d in ds]),4),X));X+=w+8
WORD=U(*ps);WW=X-8;k=.31;SUB=T(STU,WW/2-SW*k/2,132,k)
# ---- the wolf: awake, soft edges, a small smile. y=0 = top of the letters
SIL="""M-48 -204 C-50 -230 -44 -256 -33 -276 C-18 -260 -6 -242 1 -221 L29 -221 C37 -243 48 -260 62 -276 C73 -252 79 -226 80 -200
C87 -174 89 -152 90 -132 C92 -106 108 -84 111 -54 C113 -30 104 -12 88 -2 L60 12 L-60 12 L-50 -92 C-50 -100 -53 -105 -60 -107
L-92 -111 C-103 -112 -110 -118 -112 -128 L-114 -135 L-119 -136 C-125 -137 -129 -141 -131 -147 L-137 -164 C-140 -173 -136 -180 -127 -182 L-68 -194 C-58 -196 -52 -199 -48 -204Z"""
def make(face):
    wolf=rnd(P(SIL),3)
    dn,df={'A':(-186,-186),'B':(-183,-183),'C':(-180,-180)}[face]
    sl={'A':0,'B':0,'C':4}[face]
    eN=I(P(C(15,-172,23)),P(f'M-12 {dn+sl}L42 {dn-sl}V-140H-12Z'));eF=I(P(C(-37,-173,17,19)),P(f'M-60 {df-sl}L-10 {df+sl}V-140H-60Z'))
    r=11.5 if face!='B' else 12.5
    pN=P(C(8,-172,r));pF=P(C(-42,-173,r*.8));hl=P('M0 0Z') if face!='A' else U(P(C(12,-175.5,3.4)),P(C(-39,-176,2.7)))
    eyes=U(eN,eF)
    smile=LN('M-116 -138L-58 -129C-42 -127 -31 -133 -26 -145',4.6)
    fang=rnd(P('M-96 -135L-89 -119L-79 -132Z'),1.5)
    inn=U(P('M58 -250C62 -236 63 -224 61 -212L46 -214C47 -226 51 -238 58 -250Z'))
    wolf=D(wolf,U(eyes,smile,fang))
    pup=I(U(pN,pF),eyes)
    pup=D(pup,hl)
    lid=rnd(P('M-89 -97H50L38 -5H-101Z'),9)
    cutn=LN('M72 -84C80 -64 81 -44 73 -24',4.6)
    wolf=D(wolf,cutn);halo=U(lid,SR(lid,12))
    def fing(y,l):return LN(f'M{58+y*.1:.1f} {y}H{42-l}',12.5)
    F=U(fing(-58,8),fing(-42,12),fing(-26,8));LAP=D(D(lid,SR(F,6.5)),F)
    # the tail, up and wagging
    tail=rnd(P('M92 -20C120 -10 146 -22 150 -48C153 -66 142 -78 142 -98C142 -118 156 -130 172 -134C166 -122 172 -112 180 -96C190 -74 190 -40 168 -18C150 0 118 4 88 -2Z'),3)
    tip=P('M100 -160H220V-92L176 -84L163 -98L150 -84L134 -96Z')
    tail=D(tail,SR(wolf,10));tail=D(tail,wolf);tline=LN('M138 -98L150 -87L161 -99L174 -86L190 -98',5);tail=D(tail,tline)
    body=D(wolf,halo);base=P('M-200 -5H260V60H-200Z');body=D(body,base);tail=D(tail,base)
    lo=P('M80 -98H138L150 -87L161 -99L174 -86L190 -98H230V20H80Z');tb=I(tail,lo);tip2=D(tail,lo)
    DX=WW/2-2
    CURS=P('M0 0L0 92L22 73L36 106L55 98L41 66L70 64Z',(.54,0,0,.54,-26-18,-51-28));CURS=rnd(CURS,1.5)
    LAP2=D(LAP,CURS)
    q=lambda z:T(z,DX)
    ring=SR(eyes,4.6);lt=D(D(U(body,eyes),ring),pup)
    return dict(light=q(lt),body=q(body),tail=q(tail),lap=q(LAP2),lid=q(LAP),cur=q(CURS),f=q(F),eyes=q(eyes),eb=q(U(eyes,SR(eyes,2))),pup=q(pup),smile=q(U(smile,fang)),word=WORD,tip=q(tip2),tb=q(tb),halo=q(halo)),DX
p=lambda q,c:f'<path fill="{c}" d="{out(q)}"/>'
def art(m,ink,org,text=None):
    s=p(m['tb'],ink)+p(m['tip'],org)+p(m['body'],ink)+p(m['pup'],ink)+p(m['lap'],org)+p(m['f'],ink)
    return s+(p(m['word'],text)+p(SUB,text) if text else '')
if __name__=='__main__':
    h=''
    for f in 'ABC':
        m,_=make(f);h+=f'<svg width=900 height=640 viewBox="-30 -300 {WW+60} 500" style="background:#ECE9E2">{art(m,"#0E0E0F","#FF4A1C","#0E0E0F")}</svg>'
    open('t.html','w').write('<body style="margin:0;font-size:0">'+h)
