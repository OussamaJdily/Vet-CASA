import re
src=open('../kr/audio.py').read();src=src[:src.index('R=[36')]
exec(src)
B=17/32;BAR=4*B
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

def at(bar,beat=0):return bar*BAR+beat*B
def crunch(g=1):
    t=T(.2);x=np.zeros(len(t))
    for i in range(14):
        k=int(rng.uniform(0,.12)*SR);n=int(rng.uniform(.004,.016)*SR);x[k:k+n]+=rng.normal(size=n)*np.exp(-np.arange(n)/n*3)*rng.uniform(.4,1)
    return flt(x,[700,7500],'band')*g*1.6
def sizzle(d):
    n=int(d*SR);x=flt(rng.normal(size=n),5000,'high')*.22;c=np.where(rng.random(n)>.9993,rng.normal(size=n)*5,0);return (x+flt(c,[2500,11000],'band'))*env(n,.01,d*.6)
def slap(n,d):
    t=T(d);f=m(n);x=np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.5*np.sin(6*np.pi*f*t+2*np.exp(-t*30))*np.exp(-t*16);return np.tanh(2*x)*env(len(t),.003,.03)*np.exp(-t*2.5)
def cow():t=T(.16);return (np.sign(np.sin(2*np.pi*562*t))+np.sign(np.sin(2*np.pi*845*t)))*np.exp(-t*24)*.2
def oud(n,d=.4):
    N_=int(d*SR);p=int(SR/m(n));b=rng.uniform(-1,1,p);o=np.empty(N_)
    k=0
    while k<N_:
        q=min(p,N_-k);o[k:k+q]=b[:q];b=.996*.5*(b+np.roll(b,1));k+=q
    return flt(o,[200,7000],'band')*env(N_,.001,.05)*.9
RIF=[(0,74),(.5,75),(.75,78),(1.25,79),(1.5,78),(2,75),(2.5,74),(3,73),(3.5,74),(4,79),(4.5,81),(4.75,82),(5.25,81),(5.5,79),(6,78),(6.5,79),(7,75),(7.5,74)]
CH=[(62,66,69,72),(63,67,70,74)];BS=[(0,26),(.75,26),(1.5,38),(2,26),(2.5,33),(3,27),(3.5,39)]
# act 1
put(fx,boom(.8),0,.8);put(fx,crunch(),.02,1.2);put(fx,crash(1.4),0,.35)
for b in (0,1):
    for q in range(4):
        if b and q>=3:break
        put(drm,kick(),at(b,q),.85);put(drm,cow(),at(b,q+.5),.35,.4)
        if q%2:put(drm,clap(),at(b,q),.6)
        for h in(.25,.5,.75):put(drm,hat(.03),at(b,q+h),.28)
    for s,n in BS:
        if not(b and s>=2.9):put(bas,slap(n,.2),at(b,s),.5)
for s,n in RIF[:14]:put(mus,oud(n),at(0,s),.6,(-1)**int(s*4)*.25)
put(fx,whoosh(.35),at(0,1.6),.5)
for i in range(8):t=at(0,2)+i*B/2+0;put(fx,crunch(),t,1.25,(-1)**i*.4);put(fx,whoosh(.2),t,.45);put(mus,mar(m(86-i*2-(i>4)),.3),t,.35,(-1)**i*.4)
t=T(.6);put(fx,np.sin(2*np.pi*np.cumsum(330*2**(-t*2.4))/SR)*np.exp(-t*4),at(1,2),.4)
put(fx,riser(B*1.9),at(1,2),.5)
for q in range(6):put(drm,snare(),at(1,3+q/6),.2+.05*q)
def groove(b0,n,lift=0):
    put(fx,boom(),at(b0),1);put(drm,crash(),at(b0),.55)
    for b in range(b0,b0+n):
        for q in range(4):
            put(drm,kick(),at(b,q),1.05);put(drm,cow(),at(b,q+.5),.3,.5)
            if q%2:put(drm,clap(),at(b,q),.85);put(drm,snare(),at(b,q),.4)
            for h,g in((.25,.2),(.5,.55),(.75,.25)):put(drm,hat(.06 if h==.5 else .02),at(b,q+h),g,-.3 if h==.5 else .3)
        for s,nn in BS:put(bas,slap(nn,.24),at(b,s),.72);put(bas,growl(nn+12,.16,7),at(b,s),.22)
        for s,c in((0,0),(.75,0),(1.5,0),(2.5,0),(3,1),(3.5,1)):put2(mus,sup(CH[c],.17,6500,a=.003,r=.05),at(b,s),.75)
    for s,nn in RIF:
        for r in range((n+1)//2):
            if s+r*8<n*4:
                put(mus,oud(nn),at(b0,s+r*8),.7,.2);put(mus,lead(nn+lift,.2),at(b0,s+r*8),.26,-.2)
groove(2,2);groove(4,2);groove(6,1,12)
def slam(t,g=1):put(fx,thunk(),t,1.1*g);put(fx,boom(.5),t,.4*g);put(fx,splat(),t,.7*g);put(fx,whoosh(.2),t-.18,.6*g)
for q in range(7):slam(at(2,q))
put(fx,crunch(.9),at(2,1),1.1);put(fx,sizzle(1.0),at(2,2),1.0);put(fx,squeak(.2,300,500),at(2,3),.3);put(fx,splat(),at(2,4)+.03,1);put(fx,crunch(),at(2,5),1);put(fx,bell(86),at(2,6),.35)
put(fx,whoosh(.4),at(2,7)-.1,.7);put(fx,splat(),at(2,7),1.4);put(fx,squeak(.4,260,900),at(2,7),.35)
put(fx,whoosh(.6),at(4)-.3,.9);put(fx,whoosh(.5),at(4,2)-.25,.8)
for i in range(5):put(fx,pop(300+i*60,1.7),at(4,2+i*.4),.5,(-1)**i*.5)
put(fx,whoosh(.5),at(5)-.25,.8)
for i in range(6):put(fx,tap(),at(5,.25+i*.5),1.1);put(fx,pop(420+i*50,1.5),at(5,.25+i*.5),.35)
put(fx,tap(),at(5,3.25),1.4);put(fx,bell(93),at(5,3.25),.45)
for i in range(8):t=at(6,i*.375);put(fx,thunk(),t,.8);put(fx,pop(260+i*55,1.8),t,.55,(-1)**i*.4);put(mus,mar(m([74,75,78,79,81,82,85,86][i]),.4),t,.6);put(fx,whoosh(.2),t-.17,.4)
# outro
put(fx,boom(),at(7),1);put(drm,crash(2.4),at(7),.6);put(fx,crunch(),at(7),1.2)
for q in range(4):
    put(drm,kick(),at(7,q),.95)
    if q%2:put(drm,clap(),at(7,q),.8)
    for h in(.25,.5,.75):put(drm,hat(.03),at(7,q+h),.32)
for s,nn in BS:put(bas,slap(nn,.24),at(7,s),.68)
for s,nn in RIF[:9]:put(mus,oud(nn),at(7,s),.75,.2)
for s,c in((0,0),(1.5,0),(3,1),(3.5,0)):put2(mus,sup(CH[c],.2,5000,a=.003,r=.06),at(7,s),.7)
put(fx,bell(86),at(7,1),.4);put(fx,bell(90),at(7,1.25),.3);put(fx,pop(300,2.4),at(7,1),.6);put(fx,whoosh(.45),at(7,3.2),.8)
duck=np.ones(N)
for b in range(8):
    for q in range(4):
        i=int(at(b,q)*SR);n=int(.24*SR);s=duck[i:i+n];s[:]=np.minimum(s,.3+.7*np.linspace(0,1,len(s))**.8)
gate=np.ones(N);i=int((at(2)-B*.3)*SR);j=int(at(2)*SR);gate[i:j]=np.maximum(0,1-np.arange(j-i)/(.02*SR))
L=int(.9*SR);ir=rng.normal(size=(L,2))*np.exp(-np.arange(L)/SR*6)[:,None]
wet=np.stack([flt(fftconvolve(mus[:,k]+.4*fx[:,k],ir[:,k])[:N],300,'high') for k in(0,1)],1);wet*=.2*np.abs(mus).max()/np.abs(wet).max()
bas_=np.stack([flt(bas[:,k],35,'high') for k in(0,1)],1)
mix=((mus*.8+bas_*.75+wet)*duck[:,None]+drm*.72+fx*.62)*gate[:,None]
f=int(.02*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
mix=np.tanh(mix*.95);mix/=np.abs(mix).max()/.89;wavfile.write('mix.wav',SR,(mix*32767).astype(np.int16))
