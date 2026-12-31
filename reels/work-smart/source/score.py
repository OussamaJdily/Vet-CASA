# wind and one tired line, then the lights come on. everything synthesised here. beat .5 s
import numpy as np,scipy.io.wavfile as w
from scipy.signal import butter,sosfilt,fftconvolve
R=48000;D=17.0;M=int(R*(D+3));N=int(R*D);rng=np.random.default_rng(9);L=np.zeros(M);Q=np.zeros(M);DR=np.zeros(M);BU=np.zeros((M,2))
f_=lambda x,a,ty,o=2:sosfilt(butter(o,a,ty,fs=R,output='sos'),x);bp=lambda x,a,b,o=2:f_(x,[a,b],'band',o);lp=lambda x,a:f_(x,a,'low');hp=lambda x,a:f_(x,a,'high');nz=lambda d:rng.standard_normal(int(d*R));T=lambda d:np.arange(int(d*R))/R
def put(x,t,g=1,p=0,wet=0,duck=0):
    i=int(t*R);n=min(len(x),M-i);x=x[:n]*g;l,r=x*np.sqrt((1-p)/2)*1.41,x*np.sqrt((1+p)/2)*1.41
    if duck:BU[i:i+n,0]+=l;BU[i:i+n,1]+=r
    else:L[i:i+n]+=l;Q[i:i+n]+=r
    DR[i:i+n]+=x*wet
def whoosh(d,a,b,pk=.5):
    n=int(d*R);t=np.arange(n)/n;x=nz(d);o=sum(bp(x,a*(b/a)**(i/15)*.85,min(a*(b/a)**(i/15)*1.2,20000),1)*np.exp(-((t-i/15)*7)**2) for i in range(16));return o*np.where(t<pk,(t/pk)**2,((1-t)/(1-pk))**1.5)
midi=lambda n:440*2**((n-69)/12)
PAN,SM,DV,S0,UP,BT,PU,LT,CT,TP=2.25,3.0,5.0,5.5,9.5,10.0,12.0,12.75,14.0,15.5
# ---- hard: night wind, water, a rod that creaks, one lonely plucked note
t=T(3.1);wd=bp(nz(3.1),180,700,1)*(.6+.4*np.sin(t*2.1))*np.minimum(1,t/.05)*np.minimum(1,(3.1-t)/.6);put(wd,0,.16,-.3,.3);put(np.roll(wd,9000),0,.13,.4,.3)
for i in range(11):
    a=.08+i*.33 if i<4 else .1+i*.21
    if a<2.3:
        u=T(.09);put(np.sin(2*np.pi*(420+rng.random()*500)*(u+u*u*4))*np.exp(-u*55),a,.05,rng.random()-.5,.6)
def creak(d,f):
    u=T(d);ph=np.cumsum(f*(1+.25*np.sin(u*9)))/R;return bp((np.mod(ph,1)<.12)*1.-.12,500,2600)*np.sin(np.pi*u/d)
for a in(.05,.66):put(creak(.42,38+a*12),a,.30,-.35,.25)
def pluck(f,d=1.2,b=5.):u=T(d);return sum(np.sin(2*np.pi*f*h*u*(1+.0004*h*h))*np.exp(-u*b*(1+.5*h))/h**1.2 for h in range(1,8))*np.minimum(1,u/.002)
for a,n in((0,64),(.5,62),(1.0,60),(1.5,57)):put(pluck(midi(n),1.4,3.2),a,.17,.1,.6)
u=T(.65);put(bp(nz(.65),300,1500,1)*np.sin(np.pi*u/.65)**2,1.45,.22,-.3,.3)          # he sighs
u=T(.4);put(np.sin(2*np.pi*(330*u-170*u*u))*np.exp(-u*5)*np.minimum(1,u/.02),1.5,.05,.2,.4)
put(whoosh(.8,250,5200,.85),PAN-.03,.5,.2,.2)
# ---- smart: a tight funk in A minor, 120
B=.5;sc=np.ones(M);DROP=(9.5,10.0);END=TP+.5
def kick():u=T(.32);return np.tanh(2.1*np.sin(2*np.pi*(48*u+140*(1-np.exp(-u*34))/34))*np.exp(-u*9))*.7+hp(nz(.32),3500)*np.exp(-u*430)*.16
def snare():u=T(.24);return (bp(nz(.24),1100,7500)*np.exp(-u*19)*.42+np.sin(2*np.pi*188*u)*np.exp(-u*30)*.4)
hat=lambda o:hp(nz(.17),8000)*np.exp(-T(.17)*(16 if o else 62))
def bass(n,d):u=T(d);f=midi(n);x=np.tanh(2.2*np.sin(2*np.pi*f*u)+.9*np.sin(4*np.pi*f*u+.5)+.4*np.sin(6*np.pi*f*u));return x*np.exp(-u*2.2)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.02)
def stab(ns,d=.16):u=T(d);x=sum(lp(np.sign(np.sin(2*np.pi*midi(n)*u))+np.sign(np.sin(2*np.pi*midi(n)*1.006*u)),2600) for n in ns);return x*np.exp(-u*13)*np.minimum(1,u/.003)*np.minimum(1,(d-u)/.03)
def lead(n,d=.3):u=T(d);f=midi(n)*(1+.006*np.sin(2*np.pi*5.5*u)*np.minimum(1,u*5));ph=2*np.pi*np.cumsum(f)/R;return (np.sin(ph)+.35*np.sin(2*ph)+.12*np.sin(3*ph))*np.exp(-u*5)*np.minimum(1,u/.006)*np.minimum(1,(d-u)/.03)
line=[(0,33,.4),(.75,33,.2),(1,45,.2),(1.5,40,.35),(2.25,43,.2),(2.5,45,.3),(3.25,38,.2),(3.5,40,.3)]
CH=[(57,60,64,67),(55,60,62,65),(53,57,60,64),(55,59,62,67)];MEL=[(0,76),(.5,79),(.75,76),(1.5,74),(2,76),(3,72),(3.5,74),(4,69),(5.5,72),(6,74),(6.5,76),(7,72)]
b=0
while SM+b*B<END:
    a=SM+b*B;q=b%4;gap=DROP[0]<=a<DROP[1]
    if not gap:
        for o in((0,) if q in(0,2) else ())+((.75,) if q==1 else ()):
            put(kick(),a+o*B,.72);i=int((a+o*B)*R);e=1-.6*np.exp(-T(.25)*15);sc[i:i+len(e)]*=e
        if q in(1,3):put(snare(),a,.62,0,.25)
        for h in(0,.25,.5,.75):put(hat(h==.5 and q==3),a+h*B,(.10,.05,.13,.06)[int(h*4)],.3*(-1)**int(h*4))
    if q==0:
        c=CH[(b//4)%4];rt=[0,-2,-4,-2][(b//4)%4]
        for o,n,d in line:
            s=a+o*B
            if s<END and not DROP[0]-.01<=s<DROP[1]:put(bass(n+rt,d),s,.36,0,0,1)
        for o in(.5,1.5,1.75,3.5):
            s=a+o*B
            if s<END and not DROP[0]-.01<=s<DROP[1]:put(stab(c),s,.040,.25*(-1)**int(o*2),.35,1)
    b+=1
for r in range(4):
    for o,n in MEL:
        s=SM+(r*8+o)*B
        if s<END and not 5.4<s<BT and not PU+.5<s<LT:put(lead(n),s,.12,.1,.4,1)
# under water everything goes dull: handled below. water sounds
for i in range(26):
    u=T(.1);f=500+rng.random()*900;put(np.sin(2*np.pi*f*(u+u*u*5))*np.exp(-u*45)*np.minimum(1,u/.004),5.25+i*.165+rng.random()*.08,.045,rng.random()*1.4-.7,.4)
put(whoosh(.5,3500,300,.6),DV,.42,.1,.3);u=T(.5);put(bp(nz(.5),400,4500,1)*np.exp(-u*9),DV+.27,.38,0,.4)
for i in range(1,4):put(whoosh(.36,500,2200,.6),S0+i-.26,.28,.3*(-1)**i,.2)
put(whoosh(.62,250,6500,.9),UP-.05,.55,0,.2)
u=T(.7);put(np.sin(2*np.pi*(55*u+70*(1-np.exp(-u*22))/22))*np.exp(-u*5),BT,.6)
for i in range(4):
    v=T(.34);put(bp(nz(.34),1800,5200)*(np.mod(v*(34+i*5),1)<.3)*np.exp(-v*6),BT+i*.12,.22,.2*i,.2)  # reels
    for n,d in((81,0),(88,.07)):put(pluck(midi(n),.6,9),BT+.35+i*.25+d,.13,-.5+.1*i,.5)              # orders
put(whoosh(.7,3000,400,.5),PU,.26,-.2,.3)
# neon: each letter strikes
for i,k in enumerate((0,1,2,3,0,1)):
    s=LT+k*.09+(.03 if i>3 else 0);v=T(.42);buz=np.sign(np.sin(2*np.pi*100*v))*.4+np.sign(np.sin(2*np.pi*200*v))*.3
    fl=np.interp(v,np.arange(9)*.047,[.9,.1,.75,.05,1,.35,1,.5,0]);put(bp(buz,300,5000)*fl,s,.10,-.6+i*.24,.25);put(hp(nz(.02),3000)*np.exp(-T(.02)*300),s,.3,-.6+i*.24,.3)
v=T(3.6);put(bp(np.sign(np.sin(2*np.pi*100*v)),180,900)*np.minimum(1,v/.3)*np.minimum(1,(3.6-v)/.7),LT+.4,.016)
put(whoosh(.3,900,3000,.7),CT-.05,.2);ck=bp(nz(.03),1500,6500)*np.exp(-T(.03)*330)
put(ck,TP,.95,.2,.25);put(ck,TP+.08,.4,.2,.25)
for i,n in enumerate((57,64,69,72,76,81)):put(pluck(midi(n),2.2,2.4),TP+.02+i*.035,.12,-.4+i*.16,.8)
u=T(1.4);put(np.sin(2*np.pi*55*u)*np.exp(-u*3)*np.minimum(1,u/.004),TP+.02,.42)
# the music sinks with the camera
mus=BU*sc[:,None];lo=np.stack([lp(mus[:,k],650) for k in(0,1)],1);tt=np.arange(M)/R;m=np.clip((tt-DV-.1)/.35,0,1)*np.clip((UP+.35-tt)/.3,0,1);mus=mus*(1-.72*m[:,None])+lo*(.85*m[:,None])
L+=mus[:,0];Q+=mus[:,1]
for b_,s in((L,1),(Q,2)):
    r2=np.random.default_rng(s);v=T(1.5);b_+=hp(fftconvolve(DR,r2.standard_normal(len(v))*np.exp(-v*4.2))[:M],260)*.034
o=np.tanh(np.stack([L,Q],1)[:N]*1.2);fo=int(.4*R);o[-fo:]*=np.linspace(1,0,fo)[:,None]**1.3;o/=abs(o).max()*1.06;w.write('t17.wav',R,(o*32767).astype(np.int16))
for i in range(34):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
