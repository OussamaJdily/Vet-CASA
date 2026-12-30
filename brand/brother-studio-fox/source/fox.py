import pathops
from old import out
I,B,S='#0E0E0F','#ECE9E2','#FF4A1C'
HEAD=["..K........","..KK.......","..KKK......",".oKKKo.....",".oKKKoo....",".oooooo....",".oooooooooo","ooooooooooo","ooooooooooo","ooooooooooo","ooooooooooo","Wooooooooo o","WWWoooooooo",".WWWWoooooo","..WWWWWoooo","...WWWWWooo","....WWWWWoE","......WWWEE",]
HEAD[11]="WoooooooooO".replace('O','o')
EYES=dict(sly=["..EE.......","..EEEE.....","....EE....."],blink=["...........","..EEEE.....","..........."],happy=["...EE......","..E..E.....","..........."],wide=["..EEE......","..EwE......","..EEE......"])
SYM=dict(cursor=["C......","CC.....","CCC....","CCCC...","CCCCC..","CCC....","C.CC..."],
bag=["..CCC..",".C...C.","CCCCCCC","CCCCCCC","CCCCCCC","CCCCCCC","CCCCCCC"],
search=[".CCC...","C...C..","C...C..","C...C..",".CCC...",".....C.","......C"],
star=["...C...","...C...","..CCC..","CCCCCCC","..CCC..","...C...","...C..."],
code=["......."," .C...C."[1:],"C.....C","C.....C","C.....C",".C...C.","......."])
SYM['code']=["...........","..C..C..C..",".C...C...C.","C...C.....C",".C..C....C.","..C.C...C..","..........."]
SYM['code']=["...........","..C....C...",".C....C..C.","C.....C...C",".C...C...C.","..C..C.....","..........."]
W,HH=35,30
def rows(eyes='sly',sym='cursor',head=False,wink=False,mono=False):
    h=[list(r) for r in HEAD]
    R=[['.']*W for _ in range(HH)]
    for y,r in enumerate(h):
        full=r+r[:-1][::-1]
        for x,c in enumerate(full):
            if c!='.':R[y][x+3]=c
    for y,r in enumerate(EYES[eyes]):
        for x,c in enumerate(r):
            if c!='.':
                R[y+8][x+3]=c
                if not wink:R[y+8][23-x]=c
    if wink:
        for x in(2,3,4,5):R[9][23-x]='E'
    if head:return [''.join(r[3:24]) for r in R[:18]]
    def put(y,x,s):
        for i,c in enumerate(s):
            if c!=' ':R[y][x+i]=c
    T={29:(24,4),28:(24,6),27:(24,7),26:(24,8),25:(24,9),24:(25,8),23:(26,8),22:(27,7),21:(27,7),20:(27,7),19:(27,7)}
    for y,(x,n) in T.items():put(y,x,'o'*n)
    put(18,26,'WWoWWooo'[0:7]);put(17,26,'WWWWWWW');put(16,26,'WWWWWW');put(15,27,'WWWWW');put(14,28,'WW W');put(13,29,'W');put(13,31,'o');put(11,30,'W');put(10,32,'W');put(8,29,'o');put(6,31,'W');put(15,33,'o');put(12,33,'W')
    put(18,7,'ooooooooooooo')
    for y in range(19,29):put(y,5,'L'*17)
    put(29,3,'L'*21)
    for y,s in((22,'oo '),(23,'oooo'),(24,'oooo'),(25,'oo ')):
        put(y,3,s)
        for i,c in enumerate(s):
            if c!=' ':put(y,23-i,c)
    for y in range(26,29):put(y,3,'oo');put(y,22,'oo')
    g=SYM[sym];w=len(g[0])
    for y,r in enumerate(g):
        for x,c in enumerate(r):
            if c=='C':R[20+y][13-w//2+x+(1 if sym=='cursor' else 0)]='C'
    if mono:  # one colour: a clear gap of one pixel lifts the laptop off the body
        for y in range(18,29):
            for x in ((5,21) if y>18 else range(3,24)):R[y][x]='.'
    return [''.join(r) for r in R]
def path(R,cs,u):
    p=pathops.Path();n=p.getPen()
    for y,r in enumerate(R):
        x=0
        while x<len(r):
            m=x
            while m<len(r) and r[m] in cs:m+=1
            if m>x:
                e=.004*u;a,b,c,d=x*u,y*u,m*u,(y+1)*u
                n.moveTo((a,b));n.lineTo((c,b));n.lineTo((c,d));n.lineTo((a,d));n.closePath();x=m
            else:x+=1
    p.simplify(fix_winding=True);return out(p)
SCH={'white':dict(o=S,W='#DCD7CB',K=I,L=I,C=S,E=I,w='#FFFFFF'),'bone':dict(o=S,W='#FFFFFF',K=I,L=I,C=S,E=I,w='#FFFFFF'),'black':dict(o=S,W=B,K=B,L=B,C=S,E=I,w=B),'orange':dict(o=I,W=B,K=I,L=B,C=S,E=S,w=B),'mono-light':dict(o=I,W=None,K=I,L=I,C=None,E=None,w=I),'mono-dark':dict(o='#FFFFFF',W=None,K='#FFFFFF',L='#FFFFFF',C=None,E=None,w='#FFFFFF')}
def draw(sch,u=16,**k):
    R=rows(mono='mono' in sch,**k);c=SCH[sch];g={}
    for ch in'oWKLCEw':
        if c[ch]:g.setdefault(c[ch],[]).append(ch)
    return ''.join(f'<path fill="{f}" d="{path(R,set(v),u)}"/>' for f,v in g.items()),len(R[0])*u,len(R)*u
