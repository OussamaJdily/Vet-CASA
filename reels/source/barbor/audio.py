import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;D=17.0;N=int(SR*D);rng=np.random.default_rng(4)
mus=np.zeros((N,2));drm=np.zeros((N,2));fx=np.zeros((N,2));bas=np.zeros((N,2))
def put(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.41;b[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.41
T=lambda d:np.arange(int(d*SR))/SR
flt=lambda x,f,k:sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def kick():t=T(.32);return np.tanh(1.8*np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*34))))*np.exp(-t*11))
def clap():
    t=T(.22);n=rng.normal(size=len(t));e=sum(np.where(t>=d,np.exp(-(t-d)*k),0) for d,k in((0,160),(.011,160),(.022,24)));return flt(n*e,[900,6500],'band')*.5
def hat(d=.05):t=T(d*3);return flt(rng.normal(size=len(t)),8000,'high')*np.exp(-t/d*2.4)*.35
def mar(f,d=.5):t=T(d);return (np.sin(2*np.pi*f*t)*np.exp(-t*8)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*24)+.12*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))*np.minimum(1,t*900)
def bass(f,d):t=T(d);x=np.tanh(2.2*(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)));return x*np.minimum(1,t*300)*np.minimum(1,(d-t)*60)*np.exp(-t*2)
def pop(f=300,up=2.6):t=T(.14);return np.sin(2*np.pi*np.cumsum(f*(1+(up-1)*np.minimum(1,t/.07)))/SR)*np.exp(-t*26)*np.minimum(1,t*1500)
def splat():t=T(.16);return flt(rng.normal(size=len(t)),[250,1700],'band')*np.exp(-t*30)*1.2
def tap():t=T(.05);return np.sin(2*np.pi*1900*t)*np.exp(-t*160)+.6*np.sin(2*np.pi*420*t)*np.exp(-t*90)
def whoosh(d):
    n=int(d*SR);x=rng.normal(size=n);u=np.linspace(0,1,n);lo=flt(x,[200,900],'band');hi=flt(x,[1200,6000],'band');e=np.sin(np.pi*u**1.4)**2;return (lo*(1-u*.4)+hi*e*.8)*e*.7
def tick():t=T(.02);return np.sin(2*np.pi*2600*t)*np.exp(-t*300)
m=lambda n:440*2**((n-69)/12)


def snip(g=1):
    t=T(.2);n=rng.normal(size=len(t));x=np.zeros(len(t))
    e=np.where(t<.07,(t/.07)**2*.5,0);x+=e*n
    x=flt(x,[4500,12000],'band');k=np.where(t>=.07,np.exp(-(t-.07)*55),0)
    return (x+k*(.35*np.sin(2*np.pi*4300*t)+.3*np.sin(2*np.pi*6900*t)+.25*flt(n,[3000,9000],'band')))*g
def reese(f,d):
    t=T(d);x=sum(((f*k*t)%1)*2-1 for k in(1,1.005,.5));return np.tanh(flt(x,520,'low')*1.2)*np.minimum(1,t*250)*np.minimum(1,(d-t)*30)*np.exp(-t*2.2)
def rho(ns,d=.6):
    t=T(d);return sum(np.sin(2*np.pi*m(n)*t+1.4*np.exp(-t*7)*np.sin(2*np.pi*m(n)*2*t)) for n in ns)*np.exp(-t*4.5)*np.minimum(1,t*500)*.16
def bell(n,d=1.1):
    t=T(d);f=m(n);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*q) for r,a,q in((1,.6,4),(2.76,.35,7),(5.4,.18,12)))
def rat():
    t=T(.03);return flt(rng.normal(size=len(t)),[1800,6000],'band')*np.exp(-t*160)
# clippers: motor hum, loaded (lower, rougher) while it is in the hair
PS=[(2.02,2.5),(2.72,3.18),(3.4,3.84)];a,b=1.55,4.25;t=T(b-a);tt=t+a
load=sum(np.clip((tt-p)/.05,0,1)*np.clip((q-tt)/.05,0,1) for p,q in PS)
fr=118-17*load+2*np.sin(2*np.pi*3*t);ph=np.cumsum(fr)/SR
z=(ph%1)*2-1;z=z+.5*np.sign(np.sin(4*np.pi*ph));nz=flt(rng.normal(size=len(t)),[2500,9000],'band')
bz=flt(z,[180,5200],'band')*(.42+.25*load)+nz*(np.sin(2*np.pi*ph)>0)*(.10+.75*load)
bz*=np.clip((tt-a)/.35,0,1)**1.5*np.clip((b-tt)/.35,0,1)
put(fx,bz,a,.42)
R=[38,38,34,36];CH=[(57,60,64,65),(57,60,62,65),(57,58,62,65),(55,58,60,64)]
hook=[74,None,77,None,72,74,None,69]
for bar in range(9):
    t0=bar*2.0;r=R[bar%4];c=CH[bar%4]
    for b in range(4):
        t=t0+b*.5
        if t>=17:break
        thin=2.0<=t<4.0;brk=13.6<=t<14.2;stop=7.9<=t<8.1
        if brk:continue
        if b in(0,2) and not stop:put(drm,kick(),t,.95)
        if b==2:put(drm,kick(),t+.29,.6)
        if b%2:put(drm,clap(),t,.55);put(drm,snip(),t-.07,.35,.3)
        for q,g in((0,.3),(.17,.0 if thin else .16),(.25,.34),(.42,.0 if thin else .16)):put(drm,hat(.045 if q==.25 else .02),t+q,g,.3 if q else -.3)
        if not stop:
            for q,l,o in((0,.2,0),(.29,.13,12),(.42,.08,7)):put(bas,reese(m(r+o),l),t+q,.36)
        if b in(0,2) and not thin:put(mus,rho(c),t+(.25 if b else 0),.8)
    for k,n in enumerate(hook):
        t=t0+k*.25
        if n and t>=4 and t<16.7 and not 13.6<=t<14.3 and not 7.8<=t<8.1:put(mus,mar(m(n-(2 if bar%4==3 else 0)),.45),t+(.04 if k%2 else 0),.2,.35*(-1)**k)
for t,p in((.42,-.3),(1.0,.3)):put(fx,pop(230,1.6),t,.6,p);put(fx,tap(),t,.4,p)
for p,q in((2.5,2.72),(3.18,3.4)):put(fx,whoosh(.24),p,.35)
put(fx,whoosh(.4),3.8,.6);put(fx,bell(86),4.0,.22);put(fx,pop(420,2.6),3.88,.5);put(fx,snip(1.3),4.35,.8)
t=T(1.2);boom=np.tanh(2*np.sin(2*np.pi*(41*t+13*(1-np.exp(-t*9)))))*np.exp(-t*3.6)
put(fx,whoosh(.6),4.7,.7);put(fx,boom,5.35,.45)
for i,t in enumerate((5.5,6,6.5,7,7.5)):put(fx,snip(1.1),t-.09,.6,(-1)**i*.35);put(fx,whoosh(.24),t-.12,.45)
put(fx,snip(1.6),7.7,.8);put(fx,snip(2),7.93,1.1);put(fx,whoosh(.5),7.95,.8);put(fx,boom,8.12,.6)
for i in range(22):put(fx,tick(),8.15+i*.1,.07,.4*(-1)**i)
for t,d,g in((10.25,.55,.55),(12.45,.5,.55),(13.6,.5,.75)):put(fx,whoosh(d),t,g)
for i in range(16):put(fx,tick(),10.4+i*.055+.004*(i%3),.13)
put(fx,tap(),11.72,.7)
for i in range(10):
    t=11.76+i*.045;put(fx,pop(330+i*45,1.6),t+.2,.24,(-1)**i*.5)
    for k in range(5):put(fx,rat(),t+k*.045,.16,(-1)**i*.5)
for i,n in enumerate((81,86,90)):put(fx,bell(n,.9),11.82+i*.08,.2)
for k in range(9):put(fx,rat(),12.64+k*k*.0095,.5)
put(fx,boom,14.22,.85);put(fx,snip(1.6),14.18,.7);put(fx,bell(86),14.3,.18);put(fx,pop(300,2.4),15.34,.6);put(fx,snip(1.2),16.0,.4)
duck=np.ones(N)
for b in range(34):
    i=int(b*.5*SR);n=int(.2*SR);duck[i:i+n]=np.minimum(duck[i:i+n],.35+.65*np.linspace(0,1,len(duck[i:i+n]))**.7)
ir=rng.normal(size=(int(.7*SR),2))*np.exp(-np.arange(int(.7*SR))/SR*8)[:,None];wet=np.stack([fftconvolve(mus[:,k]+.5*fx[:,k],ir[:,k])[:N] for k in(0,1)],1);wet*=.10*np.abs(mus).max()/np.abs(wet).max()*2.2
mix=(mus+bas*.9+wet)*duck[:,None]+drm*.75+fx*.8
mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
mix=np.tanh(mix*1.05);mix/=np.abs(mix).max()/.89;wavfile.write('mix.wav',SR,(mix*32767).astype(np.int16))
