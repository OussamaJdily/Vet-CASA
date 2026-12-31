from base import P,D,U,SR,out,STAR,C,pathops
RC,RJ=pathops.LineCap.ROUND_CAP,pathops.LineJoin.ROUND_JOIN
def L(d,w=30):
    p=P(d);p.stroke(w,RC,RJ,4);p.convertConicsToQuads(.02);p.simplify(fix_winding=True);return p
def T(p,x=0,y=0,k=1,rot=0):
    import math;a=math.radians(rot);c,s=math.cos(a)*k,math.sin(a)*k;return P(out(p),(c,s,-s,c,x,y))
BC,MJ=pathops.LineCap.BUTT_CAP,pathops.LineJoin.MITER_JOIN
W=36
def F(d,w=W):
    p=P(d);p.stroke(w,BC,MJ,4);p.convertConicsToQuads(.02);p.simplify(fix_winding=True);return p
ring='M18 -60A42 42 0 0 1 102 -60A42 42 0 0 1 18 -60Z'
G={'b':(120,[F(ring),F('M18 -176V0')]),
'r':(76,[F('M18 -120V0'),F('M18 -50C18 -84 36 -102 76 -102')]),
't':(78,[F('M28 -156V-52C28 -28 40 -18 62 -18H78'),F('M0 -103H78',34)]),
'h':(118,[F('M18 -176V0'),F('M18 -58A41 41 0 0 1 100 -58V0')]),
's':(100,[pathops.op(F('M104 -96C88 -102 72 -103 54 -103C32 -103 20 -97 20 -86C20 -74 32 -70 52 -66C73 -62 83 -53 83 -39C83 -24 70 -17 48 -17C30 -17 12 -20 -4 -28',34),P('M5 -130H92V10H5Z'),pathops.PathOp.INTERSECTION,fix_winding=True)]),
'u':(118,[F('M18 -120V-61A41 41 0 0 0 100 -61'),F('M100 -120V0')]),
'd':(120,[F(ring),F('M102 -176V0')]),
'i':(36,[F('M18 -120V0'),P('M0 -176H36V-141H0Z')]),
'e':(120,[D(P(C(60,-60,60)),U(P('M34 -73A28 27 0 0 1 86 -73Z'),P('M34 -47H122V-36H92A34 34 0 0 1 34 -47Z')))])}
def disc(r=65):return P(C(0,0,r))
def oval(x,y,rx,ry,rot):return T(P(C(0,0,rx,ry)),x,y,1,rot)
# the good one: two tall open eyes, halo, three rays
def good():
    b=D(disc(),U(oval(-24,-2,11,25,7),oval(14,-2,11,25,7)))
    halo=T(D(P(C(0,0,45,21)),P(C(0,0,30,9.5))),8,-93,1,11)
    rays=U(F("M-40 -128L-54 -152",15),F("M10 -132V-161",15),F("M56 -120L75 -140",15))
    return b,U(halo,rays)
# the bad one: same head, lids half down, horns
def bad():
    e=U(oval(-24,-2,11,25,7),oval(14,-2,11,25,7))
    lid=P('M-60 -40H60V-2L-5 -2L-60 -20Z')
    lid=P('M-60 -40H60V-14L-5 -1L-60 -14Z')
    b=D(disc(),D(e,lid))
    h=P('M-58 -24C-65 -50 -60 -86 -36 -116C-40 -90 -31 -70 -8 -60Z')
    h=U(h,P(out(h),(-1,0,0,1,0,0)))
    return b,D(h,P(C(0,0,72)))
def word(s,face,gap=7):
    x=0;ink=[];acc=[]
    for c in s:
        if c=='o':
            x+=5*(face is bad);b,a=face();ink.append(T(b,x+65,-60));acc.append(T(a,x+65,-60));x+=130+gap
        else:
            w,ps=G[c];ink+=[T(p,x) for p in ps]
            x+=w+gap
    return U(*ink),U(*acc),x-gap
