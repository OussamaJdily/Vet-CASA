from mix import *
o=lambda z:out(z)
f=lambda d:o(P(d,(-1,0,0,1,cx,-23)))
SC=.34
# STUDIO split in letters by contour position
tmp=[c for c in T(STU,0,0,1).contours];bx=[]
for c in tmp:
    b=c.bounds;bx.append((b[0],b[2],c))
bx.sort(key=lambda t:t[0]);gr=[]
for a,b,c in bx:
    if gr and a<gr[-1][1]:gr[-1][1]=max(gr[-1][1],b);gr[-1][2].append(c)
    else:gr.append([a,b,[c]])
stu=[]
for a,b,cs in gr:
    q_=pathops.Path()
    for c in cs:c.draw(q_.getPen())
    stu.append(out(T(q_,WW/2-SW*SC/2,132,SC)))
d=dict(WW=WW,HX=HX,cx=cx,letters=[dict(x=x,w=w,d=o(p_)) for x,w,p_ in LT],stem=o(Q(U(stem))),arch=o(Q(arch)),archc=f('M133 37H79A22 22 0 0 0 57 59V133'),
 backc=f(back),hd=o(Q(hd)),post=f('M147 -150C147 -174 138 -194 123 -203'),arm=o(Q(arm)),armh=o(Q(U(arm,SR(arm,10)))),
 torso=o(Q(torso)),leg=o(Q(leg)),foot=o(Q(foot)),eN=o(Q(eN)),eF=o(Q(eF)),pN=o(Q(pN)),pF=o(Q(pF)),
 smile=f('M-26 -145C-31 -133 -42 -127 -58 -129L-116 -138'),fang=o(Q(rnd(P('M-96 -135L-89 -119L-79 -132Z'),1.5))),crease=o(Q(crease)),
 lid=o(Q(lid)),lidh=o(Q(U(lid,SR(lid,12)))),bs=o(Q(bs)),bsh=o(Q(U(bs,SR(bs,10)))),F=o(Q(F)),Fh=o(Q(U(F,SR(F,6.5)))),cur=o(CUR),CX=CX,CY=CY,stu=stu)
assert len(stu)==6,len(stu)
open('parts.js','w').write('window.P='+json.dumps(d))
