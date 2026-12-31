# the ring: late night house, 137 bpm half-time feel, a camera shutter on every website. all synthesised here
src=open('../m32/score.py').read().split('ASK,BLD')[0].replace('D=21.0','D=22.75').replace('default_rng(12)','default_rng(37)');exec(src)
B=.4375;C=4*B;at=lambda i:C+i*C;OUT=lambda i:at(i)+(1.16 if i==8 else .74);END,CTA,TAP=40*B,43*B,46*B
def shutter():
    u=T(.16);a=bp(nz(.16),1800,8500)*np.exp(-u*95);v=u-.065;return a+np.where(v>0,bp(nz(.16),1200,6500)*np.exp(-np.maximum(v,0)*120),0)*.9+np.sin(2*np.pi*1650*u)*np.exp(-u*130)*.3
def pad(ns,d):
    u=T(d);x_=sum(np.mod(u*midi(n)*(1+k*.004),1)-.5 for n in ns for k in(-1,0,1));return lp(x_,700)*np.minimum(1,u/.5)*np.minimum(1,(d-u)/.5)
def keys(ns,d=.55):
    u=T(d);return sum(np.sin(2*np.pi*midi(n)*u+1.6*np.exp(-u*7)*np.sin(2*np.pi*midi(n)*2*u))*np.exp(-u*5) for n in ns)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.03)
CH=[(53,60,63,67,70),(49,56,60,63,68),(51,58,62,65,70),(48,55,58,63,67)];RT=[29,37,39,36]
for b in range(52):
    a=b*B;c=(b//4)%4
    if b%4==0 and a<END+8*B:put(pad(CH[c],C+.4),a-.05,.030,0,.5,1)
    if a>=TAP+4.5*B:break
    brk=b in(38,39)
    if b>=3 and not brk:
        put(kick(),a,.80);i=int(a*R);e=1-.62*np.exp(-T(.24)*14);sc[i:i+len(e)]*=e
        put(hat(1),a+B/2,.15,.15)
        for k in(.25,.75):put(hat(0),a+k*B,.05,-.35 if k<.5 else .35)
        if b%2:put(clap(),a,.62,0,.35)
    if not brk and b>=2:
        for o,n,d in((.5,0,.18),(.75,12,.12)) if b%4!=3 else((0,7,.16),(.5,10,.16),(.75,12,.12)):put(bass(RT[c]+n,d),a+o*B,.38,0,0,1)
    if b%4 in(0,2):
        for o in((.0,.75) if b%4==0 else(.5,)):put(keys(CH[c][1:]),a+o*B,.060,.25*(-1)**b,.45,1)
put(whoosh(1.5,240,2600,.75),0,.42,-.3,.2);[put(pop(520+i*30),.35+i*.028,.06,-.5+i*.05,.2) for i in range(13)]
for i in range(9):
    a=at(i);put(whoosh(.55,300,5200,.88),a-.48,.42,.0,.15);put(shutter(),a,.85,.1,.3);put(boom(.8),a,.42);put(whoosh(.5,3800,350,.25),OUT(i),.26,-.2,.12);put(whoosh(.55,700,1900,.5),OUT(i)+.14,.20,.5*(-1)**i,.15)
    put(pluck(midi(CH[i%4][3]+24),.7,6),a+.02,.12,.3,.6)
for k,n in enumerate((65,68,72,77)):put(pluck(midi(n),1.0,4),at(8)+.05+k*.06,.13,-.4+k*.27,.7)
put(whoosh(1.0,200,6800,.85),END-.75,.55,0,.25);put(boom(1.3),END+.55,.8)
for i in range(6):put(pop(560+i*70),END+.6+i*.05,.12,-.5+i*.2,.3)
put(whoosh(.3,900,3200,.7),CTA-.08,.2);ck=bp(nz(.03),1500,6500)*np.exp(-T(.03)*330);put(ck,TAP,1,.2,.2);put(ck,TAP+.08,.4,.2,.2)
for i,n in enumerate((41,53,60,65,68,72,80)):put(pluck(midi(n),2.0,2.2),TAP+.02+i*.03,.13,-.5+i*.16,.9)
put(keys((41,53,60,63,67,72),1.6),TAP+4.5*B,.12,0,.8);put(boom(1),TAP+4.5*B,.5)
L+=BU[:,0]*sc;Q+=BU[:,1]*sc
for b_,s in((L,1),(Q,2)):r2=np.random.default_rng(s);v=T(1.5);b_+=hp(fftconvolve(DR,r2.standard_normal(len(v))*np.exp(-v*4))[:M],260)*.034
o=np.tanh(np.stack([L,Q],1)[:N]*1.15);fo=int(.35*R);o[-fo:]*=np.linspace(1,0,fo)[:,None]**1.3;o/=abs(o).max()*1.06;w.write('t.wav',R,(o*32767).astype(np.int16))
for i in range(45):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
