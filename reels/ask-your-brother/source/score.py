# the swing: walking bass, finger snaps, brushes, rope. 109 bpm, one swing = two beats. all synthesised here
src=open('../m32/score.py').read().split('ASK,BLD')[0].replace('D=21.0','D=20.9').replace('default_rng(12)','default_rng(36)');exec(src)
h=1.1;B=.55;LEFT=12.1;SNAP,TR,LAND,CTA,TAP=13.2,13.75,15.4,16.5,17.6
def upright(n,d=.5,v=1):
    u=T(d);f=midi(n)*(1+.012*np.exp(-u*40));p=2*np.pi*np.cumsum(f)/R;return v*(np.tanh(1.7*(np.sin(p)+.55*np.sin(2*p)*np.exp(-u*7)+.28*np.sin(3*p)*np.exp(-u*11)))*np.exp(-u*3.4)+bp(nz(d),500,2400)*np.exp(-u*130)*.30)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.03)
def snap():u=T(.14);return bp(nz(.14),1500,5200)*np.exp(-u*75)+np.sin(2*np.pi*2300*u)*np.exp(-u*110)*.5
def brush(d=.16):u=T(d);return hp(nz(d),5200)*np.sin(np.pi*u/d)**1.5
def ride(v=1):u=T(.5);return v*(sum(np.sin(2*np.pi*f*u) for f in(3170,4410,5630,7240,8890))*.1+hp(nz(.5),7500)*.5)*np.exp(-u*9)
def creak():u=T(.5);f=310+60*np.sin(2*np.pi*1.4*u);p=np.cumsum(f)/R;return bp((np.mod(p,1)-.5)*(.6+.4*rng.random(len(u))),500,2600)*np.sin(np.pi*u/.5)**2
def brass(ns,d=.4):u=T(d);x=sum(np.mod(u*midi(n)*(1+.003*k),1)+np.mod(u*midi(n)*.996,1)-1 for k,n in enumerate(ns));return np.tanh(lp(x,2600)*.8)*np.minimum(1,u/.018)*np.exp(-u*4.5)*np.minimum(1,(d-u)/.04)
def wood(f):u=T(.1);return np.sin(2*np.pi*f*u)*np.exp(-u*60)+np.sin(2*np.pi*f*2.7*u)*np.exp(-u*95)*.4
W_=[45,48,50,51, 52,55,57,55, 50,53,57,56, 52,50,48,47, 45,52,57,55, 53,52,50,47]          # A minor walk
SW=B*2/3
n=0
while n*B<LEFT+.6:
    a=n*B;m=W_[n%24];put(upright(m),a,.50,0,.05)
    if n%4==3:put(upright(m+ (1 if n%8==3 else -1),.2,.6),a+SW,.45)
    if n%2==1:put(snap(),a,.62,.25,.4);put(snap(),a+.008,.4,-.3,.3)
    put(ride(1),a,.12,.35);
    if n%2==1:put(ride(.7),a+SW,.11,.35)
    put(brush(),a+SW-.08,.07,-.3)
    if n>=8:
        if n%2==0:put(kick(),a,.42)
        if n%2==1:put(clap(),a,.32,0,.3)
    n+=1
# question: muted, low. answer: the band answers
AN=[(57,60,64,67),(57,60,64,69),(57,62,65,69),(56,62,64,68),(57,60,64,69),(56,59,64,68)]
for i in range(6):
    q=i*2*h;put(whoosh(.75,260,1500,.5),q+h/2-.37,.52,.0,.12);put(whoosh(.75,1500,260,.5),q+h*1.5-.37,.34 if i<5 else 0,0,.12)
    put(wood(620),q,.34,.6,.25);put(wood(470),q+h,.34,-.6,.25);put(creak(),q+h-.28,.10,-.6,.1);put(creak(),q-.28,.10,.6,.1)
    put(brass(AN[i]),q+h/2+.22,.17,.1,.35);put(brass([k for k in AN[i]],.22),q+h/2+.22+SW,.13,.1,.35)
    for k,m in enumerate((69,72,76)):put(pluck(midi(m+(0 if i%2 else 3)),.5,8),q+h+.05+k*.09,.08,-.4+k*.4,.5)
# cut
u=T(1.0);put(np.sin(2*np.pi*(110*u))*.10*np.sin(np.pi*u/1.0),SNAP-1.0,1);put(creak(),SNAP-.5,.22,0,.2)
put(bp(nz(.05),900,6000)*np.exp(-T(.05)*110),SNAP,1.0,0,.4);put(pluck(196,.9,3)*(1+.4*np.sin(2*np.pi*9*T(.9))),SNAP,.35,0,.4)
u=T(.6);put(np.sin(2*np.pi*(900*u-560*u*u))*np.minimum(1,u/.03)*np.exp(-u*1.5),SNAP+.05,.10,0,.3);put(whoosh(.5,2400,240,.4),SNAP+.05,.42)
# letters are drawn
for i in range(5):
    a=TR+i*.16;x_=bp(nz(.85),2600,7500)*(.55+.45*np.sin(2*np.pi*(17+i)*T(.85)))*np.sin(np.pi*T(.85)/.85);put(x_,a,.13,-.6+i*.3,.1);put(pluck(midi((57,60,64,67,69)[i]+12),.8,5),a,.16,-.6+i*.3,.6);put(pluck(midi((57,60,64,67,69)[i]+24),.5,8),a+.85,.10,-.6+i*.3,.6)
k=0
while TR+k*B/2<LAND-.05:put(wood(560+20*k),TR+k*B/2,.20,.3*(-1)**k,.2);k+=1
put(whoosh(.7,200,6500,.93),LAND-.65,.60,0,.2);put(np.sin(2*np.pi*np.cumsum(1400*np.exp(-T(.42)*3.2))/R)*np.minimum(1,T(.42)/.05)*.8,LAND-.42,.08)
# the chair lands, the band plays the last word
put(boom(1.4),LAND,.95);put(bp(nz(.08),250,1800)*np.exp(-T(.08)*40),LAND,.7,0,.3);put(brass((45,57,60,64,69,71),1.1),LAND,.34,0,.6);put(ride(1.6),LAND,.35,.2,.4);put(kick(),LAND,.8)
for i in range(6):put(pop(560+i*70),LAND+.18+i*.035,.10,-.5+i*.2,.3)
for n in range(2,10):
    a=LAND+n*B
    if a>=20.3:break
    put(upright((45,52,50,48,45,52,56,57)[(n-2)%8]),a,.46);put(ride(1),a,.11,.35)
    if n%2:put(snap(),a,.6,.2,.4);put(ride(.7),a+SW,.10,.35)
    else:put(kick(),a,.4)
put(whoosh(.3,900,3200,.7),CTA-.08,.2);ck=bp(nz(.03),1500,6500)*np.exp(-T(.03)*330);put(ck,TAP,1,.2,.2);put(ck,TAP+.08,.4,.2,.2)
put(brass((57,60,64,69),.3),TAP+.02,.20,0,.5);put(brass((56,62,64,68),.25),19.8-SW+.0,.16,0,.4);put(brass((45,57,60,64,67,71),.8),19.8,.30,0,.6);put(boom(1),19.8,.6);put(snap(),19.8,.6)
for b_,s in((L,1),(Q,2)):r2=np.random.default_rng(s);v=T(1.2);b_+=hp(fftconvolve(DR,r2.standard_normal(len(v))*np.exp(-v*5))[:M],280)*.034
o=np.tanh(np.stack([L,Q],1)[:N]*1.25);fo=int(.3*R);o[-fo:]*=np.linspace(1,0,fo)[:,None]**1.3;o/=abs(o).max()*1.06;w.write('t.wav',R,(o*32767).astype(np.int16))
for i in range(41):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
