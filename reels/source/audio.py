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
ch=[(53,[65,69,72,76]),(55,[67,71,74,79]),(52,[64,67,71,76]),(57,[64,69,72,76])] # F G Em Am
hook=[0,2,3,1,0,3,2,1]
for bar in range(9):
    t0=bar*2.0;r,c=ch[bar%4]
    for b in range(4):
        t=t0+b*.5
        if t>=17 :break
        brk=13.8<=t<14.4
        if (t>=.5 or b==0) and not brk:put(drm,kick(),t,.85)
        if b%2 and not brk:put(drm,clap(),t,.55)
        if not brk:
            put(drm,hat(),t+.25,.5,.25);put(drm,hat(.025),t+.125,.18,-.3);put(drm,hat(.025),t+.375,.2,-.3)
            for o,l in((0,.2),(.375,.12)):put(bas,bass(m(r-12),l),t+o,.42)
        if b in(0,1,3) and not brk:
            for k,n in enumerate(c):put(mus,mar(m(n),.45),t+.25,.13,(k-1.5)*.35)
    for s in range(8):
        t=t0+s*.25
        if t<16.6 and not 13.8<=t<14.4 and (s!=5):put(mus,mar(m(c[hook[s]]+12),.5),t,.17,.3*(-1)**s)
# --- effects locked to picture
for i in range(3):t=.78+i*.46;put(fx,pop(240+60*i),t,.6);put(fx,splat(),t,.5);put(fx,whoosh(.36),t-.36,.22,[-.5,.5,-.5][i])
for t,d,g in((1.72,.7,.6),(5.3,.6,.55),(7.9,.65,.6),(10.25,.55,.55),(12.5,.5,.55)):put(fx,whoosh(d),t,g)
for t in(2.75,4.25,10.95,11.4,12.1):put(fx,tap(),t,.55)
for t0 in(2.85,4.35): # reel ratchet slows into the stop
    t=t0;d=.035
    while t<t0+.95:put(fx,tick(),t,.22,.3);t+=d;d*=1.11
    put(fx,mar(m(84),.6),t0+1.0,.3)
for i in range(15):put(fx,pop(380+(i%5)*70,1.8),8.5+i*.045,.13,(i%5-2)*.3)
for i,n in enumerate((79,83,86,91)):put(fx,mar(m(n),.8),12.24+i*.06,.3) # order placed
put(fx,pop(170,1.6),13.06,.7);put(fx,pop(200,1.8),13.8,.5)
t=T(.6);put(fx,flt(rng.normal(size=len(t)),2500,'high')*(t/.6)**3*.35,13.62,1)
t=T(1.4);put(fx,np.tanh(2*np.sin(2*np.pi*(42*t+14*(1-np.exp(-t*9)))))*np.exp(-t*3.2),14.22,.8);put(fx,whoosh(.4),14.1,.7)
put(fx,pop(300,2.4),15.34,.6)
duck=np.ones(N)
for b in range(34):
    i=int(b*.5*SR);n=int(.2*SR);duck[i:i+n]=np.minimum(duck[i:i+n],.35+.65*np.linspace(0,1,len(duck[i:i+n]))**.7)
ir=rng.normal(size=(int(.7*SR),2))*np.exp(-np.arange(int(.7*SR))/SR*8)[:,None];wet=np.stack([fftconvolve(mus[:,k]+.5*fx[:,k],ir[:,k])[:N] for k in(0,1)],1);wet*=.10*np.abs(mus).max()/np.abs(wet).max()*2.2
mix=(mus+bas*.9+wet)*duck[:,None]+drm*.75+fx*.8
mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
mix=np.tanh(mix*1.05);mix/=np.abs(mix).max()/.89;wavfile.write('mix.wav',SR,(mix*32767).astype(np.int16))
