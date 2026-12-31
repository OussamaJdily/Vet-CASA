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
def make(face,tl=1):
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
    lid=rnd(P('M-97 -107H51L40 -22H-108Z'),8);bs=rnd(P('M-120 -18H68V-6H-120Z'),4.5)
    cutn=LN('M75 -92C80 -84 82 -78 83 -72',4.6)
    wolf=D(wolf,cutn);halo=U(lid,SR(lid,12),bs,SR(bs,10))
    def fing(y,l):return LN(f'M{58+y*.1:.1f} {y}H{42-l}',12.5)
    F=U(fing(-71,8),fing(-56,12),fing(-41,8));LAP=D(D(lid,SR(F,6.5)),F)
    # whole office chair: headrest, back, arm, seat, stem, wheels
    back=LN('M-42 33.5H122C146 33.5 156 14 153 -12C150 -40 141 -62 141 -92C141 -116 146 -132 151 -150',19)
    hd=LN('M122 -180C118 -194 118 -212 123 -228',22);post=LN('M150 -148C150 -172 140 -192 121 -201',10)
    stem=P('M42 36H58V70H42Z')
    legs=LN('M-12 64L50 54L112 64',10);wh=U(*[P(C(x,74,9)) for x in(-12,50,112)])
    wh=D(wh,P('M0 0Z'))
    arm=U(LN('M84 -56H138',14),LN('M122 -52V24',9))
    hips=P('M60 -54H111C114 -22 112 18 84 18H60Z')
    leg=U(LN('M80 8H-68C-81 8 -88 15 -88 28V72',20),rnd(P('M-78 56V83H-126C-126 69 -114 65 -98 62Z'),3))
    wolf=U(D(wolf,P('M-200 0H60V60H-200Z')),hips,leg)
    frame=U(back,hd,post,stem,legs,wh)
    chair=D(frame,SR(wolf,10));chair=D(chair,wolf)
    armh=U(arm,SR(arm,10));wolf=D(wolf,armh);chair=U(chair,arm)
    tail=rnd(P('M150 -5C176 -5 196 -18 200 -44C203 -62 193 -74 193 -92C193 -110 206 -122 220 -126C215 -115 220 -106 227 -92C237 -70 237 -36 216 -14C208 -6 196 -2 186 -2H150Z'),3)
    tail=D(D(tail,SR(chair,12)),chair);tail=D(tail,SR(wolf,10))
    ln=LN('M186 -90L199 -80L210 -92L223 -79L240 -91',5);tail=D(tail,ln)
    tail=P('M0 0Z')
    body=D(wolf,halo);base=P('M-200 83H260V160H-200Z');body=D(body,base);tail=D(tail,base);chair=D(chair,base)
    lo=P('M80 -90H186L199 -80L210 -92L223 -79L240 -91H260V20H80Z');tb=I(tail,lo);tip2=D(tail,lo)
    DX=WW/2-10
    CURS=P('M0 0L0 92L22 73L36 106L55 98L41 66L70 64Z',(.52,0,0,.52,-28-18,-65-27));CURS=rnd(CURS,1.5)
    LAP=U(LAP,bs);LAP2=D(LAP,CURS)
    q=lambda z:T(z,DX,-88)
    ring=SR(eyes,4.6);lt=D(D(U(body,eyes),ring),pup)
    return dict(chair=q(chair),light=q(lt),body=q(body),tail=q(tail),lap=q(LAP2),lid=q(LAP),cur=q(CURS),f=q(F),eyes=q(eyes),eb=q(U(eyes,SR(eyes,2))),pup=q(pup),smile=q(U(smile,fang)),word=WORD,tip=q(tip2),tb=q(tb),halo=q(halo)),DX
p=lambda q,c:f'<path fill="{c}" d="{out(q)}"/>'
def art(m,ink,org,text=None,ch=None):
    s=p(m['chair'],ch or ink)+p(m['tb'],ink)+p(m['tip'],org)+p(m['body'],ink)+p(m['pup'],ink)+p(m['lap'],org)+p(m['f'],ink)
    return s+(p(m['word'],text)+p(SUB,text) if text else '')
if __name__=='__main__':
    h=''
    for f,tl,ch in(('A',1,'#FF4A1C'),('A',2,None)):
        m,_=make(f,tl);h+=f'<svg width=900 height=640 viewBox="-30 -390 {WW+60} 590" style="background:#ECE9E2">{art(m,"#0E0E0F","#FF4A1C","#0E0E0F",ch)}</svg>'
    open('t.html','w').write('<body style="margin:0;font-size:0">'+h)
