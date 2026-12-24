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

def shut(g=1):
    # mirror slap + curtain
    t=T(.16);n=rng.normal(size=len(t));x=np.zeros(len(t))
    for d,k,f in((0,130,1),(.028,170,.6),(.075,90,.85)):x+=np.where(t>=d,np.exp(-(t-d)*k),0)*f*n
    return (flt(x,[700,7500],'band')+.7*np.sin(2*np.pi*150*t)*np.exp(-t*60))*g
def beep(f=2100,d=.055):t=T(d);return np.sin(2*np.pi*f*t)*np.minimum(1,t*800)*np.minimum(1,(d-t)*200)
def whine(d=.4):t=T(d);return np.sin(2*np.pi*np.cumsum(3000+6000*(t/d)**.6)/SR)*(t/d)*.3
def wind(d=.3):t=T(d);return flt(rng.normal(size=len(t)),[1500,5000],'band')*(np.sin(2*np.pi*55*t)>0)*np.minimum(1,(d-t)*12)
def reese(f,d):
    t=T(d);x=sum(((f*k*t)%1)*2-1 for k in(1,1.007,.5));return np.tanh(flt(x,420,'low')*1.1)*np.minimum(1,t*200)*np.minimum(1,(d-t)*30)
def stab(ns,d=.28):
    t=T(d);x=sum(((m(n)*k*t)%1)*2-1 for n in ns for k in(1,1.006));return flt(x,1900,'low')*np.exp(-t*11)*np.minimum(1,t*600)*.22
R=[33,33,29,31]  # Am Am F G
CH=[(57,60,64,67),(57,60,64,69),(53,57,60,64),(55,59,62,65)]
hook=[76,None,72,74,None,69,72,None]
for bar in range(9):
    t0=bar*2.0;r=R[bar%4];c=CH[bar%4]
    for b in range(4):
        t=t0+b*.5
        if t>=17:break
        still=2.05<=t<3.0;brk=13.7<=t<14.4
        if not still and not brk:
            put(drm,kick(),t,.95)
            if b==3:put(drm,kick(),t+.375,.5)
            if b%2:put(drm,clap(),t,.42);put(drm,shut(),t,.42)
            for q,g in((0,.18),(.125,.14),(.25,.42),(.375,.18)):put(drm,hat(.05 if q==.25 else .022),t+q,g,.3 if q else -.3)
            for q,l in((0,.17),(.25,.1),(.375,.11)):put(bas,reese(m(r+(12 if q==.375 else 0)),l),t+q,.34)
        if not brk and (b in(0,2) or still) and not (still and b):put(mus,stab(c),t+(.25 if b else 0),.55)
    for k,n in enumerate(hook):
        t=t0+k*.25
        if n and t>=4 and t<16.6 and not 13.7<=t<14.4:put(mus,mar(m(n-(2 if bar%4==3 else 0)),.5),t,.2,.35*(-1)**k)
for t,p in((.12,-.4),(.55,.4),(.95,0)):put(fx,pop(260,1.9),t,.5,p);put(fx,splat(),t+.3,.32,p)
put(fx,whoosh(.4),1.5,.6);put(fx,wind(.2),1.72,.4);put(fx,shut(1.4),1.94,.8);put(fx,wind(.2),2.02,.35)
put(fx,wind(.22),2.36,.3);put(fx,wind(.12),2.6,.3)
for t in(2.75,2.84):put(fx,beep(),t,.32)
put(fx,whine(.5),2.48,.35);put(fx,shut(1.6),2.98,1.15);put(fx,whoosh(.5),3.12,.8)
t=T(1.2);boom=np.tanh(2*np.sin(2*np.pi*(41*t+13*(1-np.exp(-t*9)))))*np.exp(-t*3.6)
put(fx,boom,3.58,.6)
for t in(4,4.5,5):put(fx,shut(),t,.6)
for t,d,g in((5.32,.6,.6),(7.9,.65,.6),(10.25,.55,.55),(12.45,.5,.55),(13.72,.4,.7)):put(fx,whoosh(d),t,g)
put(fx,beep(1500,.09),5.85,.22)
for i in range(24):put(fx,tick(),8.1+i*.09,.09,.4*(-1)**i)
for i in range(12):put(fx,shut(.6),11.15+((i*5)%12)*.04,.16,(i%5-2)*.35)
put(fx,tap(),11.7,.6);put(fx,shut(1.3),11.74,.7)
for i in range(24):put(fx,shut(.6),12.0+((i*7)%24)*.021,.15,(i%5-2)*.35)
for i,n in enumerate((76,81,84)):put(fx,mar(m(n),.7),11.78+i*.07,.28)
for i in range(4):put(fx,beep(1300,.05),13.0+i*.24,.16)
put(fx,boom,14.22,.85);put(fx,shut(1.4),14.24,.7);put(fx,pop(300,2.4),15.34,.6)
duck=np.ones(N)
for b in range(34):
    i=int(b*.5*SR);n=int(.2*SR);duck[i:i+n]=np.minimum(duck[i:i+n],.35+.65*np.linspace(0,1,len(duck[i:i+n]))**.7)
ir=rng.normal(size=(int(.7*SR),2))*np.exp(-np.arange(int(.7*SR))/SR*8)[:,None];wet=np.stack([fftconvolve(mus[:,k]+.5*fx[:,k],ir[:,k])[:N] for k in(0,1)],1);wet*=.10*np.abs(mus).max()/np.abs(wet).max()*2.2
mix=(mus+bas*.9+wet)*duck[:,None]+drm*.75+fx*.8
mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
mix=np.tanh(mix*1.05);mix/=np.abs(mix).max()/.89;wavfile.write('mix.wav',SR,(mix*32767).astype(np.int16))
