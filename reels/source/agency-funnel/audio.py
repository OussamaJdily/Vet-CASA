import re
src=open('../kr/audio.py').read();src=src[:src.index('R=[36')]
exec(src)
B=.5;BAR=4*B
def saw(f,d,ph=0):
    n=int(d*SR);dt=f/SR;p=(ph+dt*np.arange(n))%1;x=2*p-1
    a=p<dt;q=p[a]/dt;x[a]-=q+q-q*q-1;b=p>1-dt;q=(p[b]-1)/dt;x[b]-=q*q+q+q+1;return x
env=lambda n,a,r:np.minimum(1,np.arange(n)/SR/a)*np.minimum(1,(n-np.arange(n))/SR/r)
def sup(ns,d,cut=7000,det=.012,a=.004,r=.05):   # stereo supersaw
    n=int(d*SR);L=np.zeros(n);R_=np.zeros(n)
    for note in ns:
        for i,k in enumerate(np.linspace(-1,1,7)):
            x=saw(m(note)*(1+det*k),d,rng.random());L+=x*(1-.5*max(0,k));R_+=x*(1+.5*min(0,k))
    e=env(n,a,r);o=np.stack([flt(flt(v,cut,'low'),170,'high')*e for v in(L,R_)],1);return o/(len(ns)*3.2)
def put2(b,x,t,g=1):
    i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
def pluck(n,d=.34):
    t=T(d);x=saw(m(n),d)+saw(m(n)*1.006,d)+.6*saw(m(n)*2,d);lo=flt(x,1400,'low');hi=flt(x,7000,'low');e=np.exp(-t*13);return (lo*(1-e)+hi*e)*np.exp(-t*7)*np.minimum(1,t*900)*.3
def lead(n,d):
    t=T(d);v=m(n)*(1+.004*np.sin(2*np.pi*5.5*t)*np.minimum(1,t*3));p=np.cumsum(v)/SR;x=sum(((p*k)%1)*2-1 for k in(1,1.007,.993,2.002));return flt(np.tanh(x*.6),[300,8500],'band')*env(len(t),.006,.04)*.42
def snare():
    t=T(.25);return (flt(rng.normal(size=len(t)),[1100,9000],'band')*np.exp(-t*19)*.8+np.sin(2*np.pi*(190*t+2*(1-np.exp(-t*50))))*np.exp(-t*24)*.7)
def crash(d=2.2):
    t=T(d);return flt(rng.normal(size=len(t)),4200,'high')*np.exp(-t*2.4)*.5
def boom(g=1):
    t=T(1.6);return np.tanh(2.4*np.sin(2*np.pi*(40*t+16*(1-np.exp(-t*8)))))*np.exp(-t*2.7)*g
def riser(d):
    n=int(d*SR);u=np.linspace(0,1,n);x=rng.normal(size=n);o=np.zeros(n);k=12
    for i in range(k):
        a,b=int(n*i/k),int(n*(i+1)/k);s=max(0,a-2000);f=300*2**(i*.42);o[a:b]=flt(x[s:b],[f,min(20000,f*3)],'band')[a-s:]
    ph=np.cumsum(220*2**(u*2.2))/SR;return (o*.8+.22*(((ph%1)*2-1)+((ph*1.01%1)*2-1)))*u**1.8
def growl(n,d,rate):
    t=T(d);x=saw(m(n),d)+saw(m(n)*1.008,d)+np.sign(np.sin(2*np.pi*m(n)/1*t))*.5;l=.5-.5*np.cos(2*np.pi*rate*t);a=flt(x,300,'low');b=flt(x,[500,2800],'band');return np.tanh((a+b*l*1.6)*1.1)*env(len(t),.004,.02)

def at(b,q=0):return b*BAR+q*B
def crunch(g=1):
    t=T(.18);x=np.zeros(len(t))
    for i in range(12):
        k=int(rng.uniform(0,.1)*SR);n=int(rng.uniform(.004,.014)*SR);x[k:k+n]+=rng.normal(size=n)*np.exp(-np.arange(n)/n*3)*rng.uniform(.4,1)
    return flt(x,[700,6500],'band')*g*1.3
CH=[(57,60,64,67,71),(53,57,60,64,69),(60,64,67,71,74),(55,59,62,66,69)];RT=[33,29,24,31]
MEL=[(0,76),(.75,79),(1.5,83),(2.25,81),(3,79),(4,76),(4.75,81),(5.5,84),(6.25,83),(7,81),(8,79),(8.75,83),(9.5,86),(10.25,84),(11,83),(12,81),(12.5,83),(13,86),(13.5,88),(14,86),(14.75,83),(15.25,81)]
for q in range(8):put(drm,tick(),at(0,q*.5),.6,.3)
for q in range(4):put(drm,kick(),at(0,q),.6);put(bas,reese(m(33),.35),at(0,q),.35)
for q in range(14):put(mus,pluck([69,72,76,79][q%4],.35),at(0,q*.5),.24,(-1)**q*.4)
def marble(f,g=1):
    t=T(.07);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.71*t))*np.exp(-t*85)*g+flt(rng.normal(size=len(t)),[2500,9000],'band')*np.exp(-t*400)*g*.6
def rain(a,z,n,g=.3,p=1.0):
    for u in rng.uniform(0,1,n)**p:put(fx,marble(rng.uniform(1300,3600),g*rng.uniform(.35,1)),a+(z-a)*u,1,rng.uniform(-.8,.8))
rain(0,2.05,170,.26)
for i,(q,f) in enumerate(((0,76),(.25,79),(.5,81),(1,83),(1.25,86),(1.5,88))):put(fx,pop(260+i*50,1.2),q,.45,(i%3-1)*.5);put(fx,bell(f+12,.5),q,.16,(i%3-1)*.5)
put(fx,thunk(),1.97,1);rain(2.0,2.6,70,.32)
for i in range(16):put(fx,pop(320+i*45,.8),2.65+i*.05,.16,(-1)**i*.6)
for i,q in enumerate((10.62,10.87,11.12)):put(fx,whoosh(.25),q-.25,.6,(i-1)*.5);put(fx,thunk(),q,1.1,(i-1)*.4);put(fx,bell((88,91,95)[i],.8),q+.02,.3,(i-1)*.4)
for i in range(22):put(fx,pop(420+i*22,.7),10.95+i*.037,.14,(-1)**i*.5)
put(fx,whoosh(.6),1.7,.9);put(fx,boom(.8),2.15,.6)
put2(mus,sup(CH[0][1:],2,1500,a=.3,r=.1),2,.4)
put(fx,whoosh(.45),2.98,.9)
put(fx,bell(88),2.5,.35);put(fx,riser(1.7),2.2,.5);put(fx,whoosh(.5),3.55,.9)
for q in range(4):put(drm,snare(),3+q*.25,.2+q*.05)
put(fx,boom(),4,1);put(drm,crash(),4,.5)
for b in range(2,8):
    c=CH[b%4];r=RT[b%4]
    for q in range(4):
        t_=at(b,q)
        if t_>=14.2:continue
        if 14<=t_:pass
        put(drm,kick(),t_,1);put(drm,hat(.06),t_+.25,.5,-.2);put(drm,hat(.02),t_+.125,.18,.3);put(drm,hat(.02),t_+.375,.2,.3)
        if q%2:put(drm,clap(),t_,.75);put(drm,snare(),t_,.3)
        put(bas,growl(r+12,.2,5),t_+.25,.35);tt=T(.22);put(bas,np.tanh(1.6*np.sin(2*np.pi*m(r+12 if r<33 else r)*tt))*env(len(tt),.004,.03),t_+.25,.7)
    for s,d in((0,.6),(.75,.6),(1.5,.45),(2.5,.45),(3.25,.6)):
        if at(b,s)<14.1:put2(mus,sup(c,d*B,6500,r=.04),at(b,s),.62)
for rep in(0,1):
    for s,n0 in MEL:
        z=4+(s+rep*16)*B
        if z<14:put(mus,lead(n0,B*.6),z,.26);put(mus,pluck(n0+12,.3),z,.28,.3)
FL=[4.25,5.05,5.65,6.3,7,7.65,8.25,8.85,11.08,11.56]
for n_,t_ in enumerate(FL):put(fx,whoosh(.4),t_-.04,.5,(-1)**n_*.3);put(fx,tap(),t_-.03,.7)
put(fx,whoosh(.7),9.95,.9);put(fx,thunk(),10.5,.6);put(fx,whoosh(.6),11.72,.9)
for i,t_ in enumerate((12.4,12.67,12.93,13.18,13.42,13.65,13.87)):put(fx,tap(),t_,1.1);put(fx,bell((81,83,86,88,91,93,95)[i],.5),t_+.01,.26,(-1)**i*.3);rain(t_+.15,t_+.7,22+4*i,.3)
rain(13.95,14.4,170,.34);put(fx,riser(.5),13.9,.45);put(fx,whoosh(.4),14.02,1);put(fx,pop(170,3),14.42,1)
put(fx,boom(),14.42,1);put(drm,crash(2.4),14.25,.5);put2(mus,sup(CH[0],2.6,2600,a=.01,r=1.3),14.25,.5)
for i,n0 in enumerate((71,76,79,83)):put(mus,bell(n0+12,1.4),15+i*.25,.24,(-1)**i*.4)
put(fx,whoosh(.4),14.85,.5);put(fx,pop(300,2.4),15.6,.6)
duck=np.ones(N)
for b in range(2,7):
    for q in range(4):i=int(at(b,q)*SR);n=int(.33*SR);s=duck[i:i+n];s[:]=np.minimum(s,.2+.8*(np.arange(len(s))/n)**1.2)
gate=np.ones(N);i=int(3.82*SR);j=int(4*SR);gate[i:j]=np.maximum(0,1-np.arange(j-i)/(.03*SR))
L=int(1.2*SR);ir=rng.normal(size=(L,2))*np.exp(-np.arange(L)/SR*4.5)[:,None]
wet=np.stack([flt(fftconvolve(mus[:,k]+.4*fx[:,k],ir[:,k])[:N],250,'high') for k in(0,1)],1);wet*=.28*np.abs(mus).max()/np.abs(wet).max()
mix=((mus*.62+wet)*(.25+.75*duck[:,None])+bas*.6*duck[:,None]+drm*.78+fx*.6)*gate[:,None]
mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.4
mix=np.tanh(mix*.95);mix/=np.abs(mix).max()/.9;wavfile.write('g.wav',SR,(mix*32767).astype(np.int16))
