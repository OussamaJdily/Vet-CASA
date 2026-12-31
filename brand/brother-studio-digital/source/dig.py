from mark import *
I,B,S='#0E0E0F','#ECE9E2','#FF4A1C'
K=-22/134
W0,L0=mk('A')
def pg(*p,r=0):
    q=P('M'+'L'.join(f'{a:.2f} {b:.2f}' for a,b in p)+'Z');return rnd(q,r) if r else q
def sk(x,y,w,h,r=0):   # a box that leans exactly like the laptop
    f=lambda X,Y:(X+(Y-266)*K,Y);return pg(f(x,y),f(x+w,y),f(x+w,y+h),f(x,y+h),r=r)
CUR=[(0,0),(0,92),(22,73),(36,106),(55,98),(41,66),(70,64)]
def cur(x,y,k):return pg(*[(x+a*k,y+b*k) for a,b in CUR],r=1.2)
def A():return W0,D(L0,cur(130,287,.86))
def Bw():
    w=D(L0,sk(40,291,240,9));w=D(w,U(*[sk(70+i*19,274,10,10) for i in range(3)]));return w
def Bb():return W0,D(Bw(),cur(134,312,.72))
def px(l):
    # the back of the neck breaks into pixels
    s=17;w=W0;cut=[];fl=[]
    edge=lambda y:320+(y-124)*.0+max(0,(y-124))*.30
    import itertools
    G={(0,0):1}
    cells=[(362,383,1),(345,383,0),(379,383,1),(379,366,0),(362,366,1),(362,349,0),(345,349,1),(345,332,0)]
    w=D(w,P('M344 292H440V420H344Z'))
    keep=[(344,383),(361,383),(344,366),(344,332),(344,315),(344,298),(361,349)]
    out_=[(395,383),(378,366),(395,349),(378,332),(361,315),(395,315),(412,366),(412,298),(378,281)]
    return U(w,*[P(f'M{x} {y}h17v17h-17Z') for x,y in keep],*[P(f'M{x} {y}h17v17h-17Z') for x,y in out_]),l
def C():return px(D(L0,cur(130,287,.86)))
def Dd():
    b=11
    def st(*p):
        d='M'+'L'.join(f'{a} {c}' for a,c in p);from old import S as ST;return ST(d,15)
    return W0,D(L0,U(st((104,304),(74,333),(104,362)),st((196,304),(226,333),(196,362)),st((166,296),(134,370))))
def svg(p,a,b):return f'<path fill="{a}" d="{out(p[0])}"/><path fill="{b}" d="{out(p[1])}"/>'
if __name__=='__main__':
    o=''
    for i,f in enumerate((A,Bb,C,Dd)):
        for j,(bg,a,b) in enumerate(((B,I,S),(I,B,S))):
            m=svg(f(),a,b);o+=f'<rect x="{i*500}" y="{j*500}" width="500" height="500" fill="{bg}"/><g transform="translate({i*500+45} {j*500+50})">{m}</g><g transform="translate({i*500+440} {j*500+445}) scale(.11)">{m}</g>'
    open('t.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1000" width="2000" height="1000">{o}</svg>')
