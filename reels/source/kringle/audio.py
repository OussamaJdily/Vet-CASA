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


def reese(f,d):
    t=T(d);x=sum(((f*k*t)%1)*2-1 for k in(1,1.005,.5));return np.tanh(flt(x,520,'low')*1.2)*np.minimum(1,t*250)*np.minimum(1,(d-t)*30)*np.exp(-t*2.2)
def rho(ns,d=.6):
    t=T(d);return sum(np.sin(2*np.pi*m(n)*t+1.4*np.exp(-t*7)*np.sin(2*np.pi*m(n)*2*t)) for n in ns)*np.exp(-t*4.5)*np.minimum(1,t*500)*.16
def bell(n,d=1.1):
    t=T(d);f=m(n);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*q) for r,a,q in((1,.6,4),(2.76,.35,7),(5.4,.18,12)))

def squeak(d,f0,f1,g=1,wob=14):   # rubber being wrung
    t=T(d);k=t/d;f=f0*(f1/f0)**k*(1+.05*np.sin(2*np.pi*wob*t*(1+k)));ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph+1.8*np.sin(ph*.5)+.9*np.sin(ph*2.01));n=flt(rng.normal(size=len(t)),[900,4200],'band')*(np.sin(2*np.pi*np.cumsum(28+70*k)/SR)>.2)
    return (x*.45+n*.55)*np.minimum(1,t*30)*np.minimum(1,(d-t)*30)*g
def thunk():
    t=T(.16);return np.sin(2*np.pi*(95*t+3*(1-np.exp(-t*60))))*np.exp(-t*28)+flt(rng.normal(size=len(t)),[600,2600],'band')*np.exp(-t*90)*.6
def boing(d=.7):
    t=T(d);return np.sin(2*np.pi*(190*t)+6*np.sin(2*np.pi*17*t)*np.exp(-t*5))*np.exp(-t*5.5)
R=[36,33,29,31];CH=[(60,64,67,71),(57,60,64,67),(57,60,65,69),(59,62,65,69)]
hook=[79,None,76,79,None,83,81,None,76,None,74,76,None,72,74,None]
# act one: the same dull loop everyone has
for b in range(8):
    t=b*.5
    if t<2.9:
        put(drm,tick(),t,.35);put(drm,tick(),t+.25,.18)
        if t<2:put(mus,rho((60,),.3),t,.55);put(drm,kick(),t,.35)
for t in(.42,.92,1.42):put(fx,whoosh(.26),t,.4);put(fx,thunk(),t+.2,.75);put(fx,thunk(),t+.24,.3,.5)
put(fx,whoosh(.6),1.72,.6)
put(fx,pop(500,1.5),2.3,.4);put(fx,tap(),2.5,.6)
put(fx,squeak(.3,220,330,.8),2.52,.5);put(fx,squeak(.16,320,240,.6),2.79,.35)
put(fx,squeak(1.0,170,900,1,17),2.96,.62);put(fx,whoosh(.9),3.0,.7)
for i in range(3):put(fx,whoosh(.2),3.15+i*.2,.35,(-1)**i*.5)
put(fx,boing(),4.02,.6);put(fx,bell(84),4.0,.22);put(fx,bell(91),4.08,.14)
t=T(1.2);boom=np.tanh(2*np.sin(2*np.pi*(41*t+13*(1-np.exp(-t*9)))))*np.exp(-t*3.6);put(fx,boom,4.0,.6)
for bar in range(2,9):
    t0=bar*2.0;r=R[bar%4];c=CH[bar%4]
    for b in range(4):
        t=t0+b*.5
        if t>=17 or 13.6<=t<14.2:continue
        put(drm,kick(),t,.95)
        if b%2:put(drm,clap(),t,.6)
        for q,g in((0,.16),(.125,.12),(.25,.42),(.375,.16)):put(drm,hat(.05 if q==.25 else .02),t+q,g,.3 if q else -.3)
        for q,l,o in((0,.11,0),(.125,.09,12),(.25,.12,0),(.375,.09,(7,12)[b%2])):put(bas,reese(m(r+o+(12 if r<33 else 0)),l),t+q,.32)
        put(mus,rho(c,.28),t+.25,.75)
        if b==1:put(mus,rho(c,.28),t+.375,.5)
for k in range(16*5):
    t=4+k*.25;n=hook[k%16]
    if n and t<16.7 and not 13.6<=t<14.3:put(mus,mar(m(n-((k//16)%2)*0),.4),t,.2,.35*(-1)**k)
for i,t in enumerate((5.5,6,6.5,7)):put(fx,squeak(.3,260+60*i,620+90*i,.8,19),t-.16,.4,(-1)**i*.35);put(fx,whoosh(.36),t-.18,.55);put(fx,pop(260,1.5),t+.16,.35)
put(fx,whoosh(.6),4.72,.6);put(fx,squeak(.55,300,1100,1,17),7.72,.5);put(fx,whoosh(.7),7.72,.8);put(fx,boom,8.25,.45)
for i in range(3):
    put(fx,pop(260+90*i,1.8),8.36+i*.09,.5,(i-1)*.5)
    for t in(9.25,9.75):put(fx,pop(320+110*i,1.7),t+i*.04,.3,(i-1)*.5);put(fx,thunk(),t+.34+i*.04,.22,(i-1)*.5)
for t,d,g in((10.25,.55,.55),(12.45,.5,.55),(13.6,.5,.75)):put(fx,whoosh(d),t,g)
put(fx,tap(),11.72,.7);sc=[72,74,76,79,81,84,86,88,91,96]
for i in range(10):t=11.78+i*.052;put(fx,mar(m(sc[i]),.4),t,.34,(-1)**i*.5);put(fx,pop(400+i*40,1.5),t,.2,(-1)**i*.5)
put(fx,bell(96),12.3,.16);put(fx,boing(.5),13.05,.3)
put(fx,squeak(.42,240,1200,1,20),13.66,.4);put(fx,boom,14.22,.85);put(fx,bell(84),14.3,.16);put(fx,pop(300,2.4),15.34,.6)
duck=np.ones(N)
for b in range(34):
    i=int(b*.5*SR);n=int(.2*SR);duck[i:i+n]=np.minimum(duck[i:i+n],.35+.65*np.linspace(0,1,len(duck[i:i+n]))**.7)
ir=rng.normal(size=(int(.7*SR),2))*np.exp(-np.arange(int(.7*SR))/SR*8)[:,None];wet=np.stack([fftconvolve(mus[:,k]+.5*fx[:,k],ir[:,k])[:N] for k in(0,1)],1);wet*=.10*np.abs(mus).max()/np.abs(wet).max()*2.2
mix=(mus+bas*.9+wet)*duck[:,None]+drm*.75+fx*.8
mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
mix=np.tanh(mix*1.05);mix/=np.abs(mix).max()/.89;wavfile.write('mix.wav',SR,(mix*32767).astype(np.int16))
