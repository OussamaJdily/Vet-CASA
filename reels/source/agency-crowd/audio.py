import sys
F=sys.argv[1]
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

N=int((17 if F=='h' else 34)*SR);mus,bas,drm,fx=[np.zeros((N,2)) for _ in range(4)]
def step(g=1):
    t=T(.06);f=rng.uniform(150,330);return (np.sin(2*np.pi*f*t)*np.exp(-t*90)*.8+flt(rng.normal(size=len(t)),[900,rng.uniform(3000,6500)],'band')*np.exp(-t*rng.uniform(90,170))*.7)*g
def walk(a,z,rate0,rate1,g=.3):
    t=a
    while t<z:
        u=(t-a)/(z-a);t+=rng.exponential(1/(rate0+(rate1-rate0)*u));
        if t<z:put(fx,step(g*rng.uniform(.3,1)),t,1,rng.uniform(-.9,.9))
CH=[(52,59,62,66,71),(48,55,59,64,67),(55,59,62,66,74),(50,57,61,64,69)];RT=[28,24,31,26]
RIFF=[(0,83),(.5,78),(1.5,81),(2,78),(2.75,74),(3.5,76),(4,79),(4.5,76),(5.5,78),(6,74),(6.75,71),(7.5,74),(8,83),(8.5,78),(9.5,81),(10,86),(10.75,83),(11.5,81),(12,81),(12.5,78),(13.5,76),(14,73),(14.75,76),(15.5,78)]
def key(n,d=.9):
    t=T(d);f=m(n);x=sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t+.3*k)*np.exp(-t*(3+2.4*k))/k**1.15 for k in range(1,9));return x*np.minimum(1,t*700)*.5
def groove(t0,t1,full=True):
    b=0;put(fx,boom(),t0,1);put(drm,crash(),t0,.5);k=[]
    while t0+b*B<t1-.01:
        t_=t0+b*B;bar=b//4;c=CH[bar%4];r=RT[bar%4]
        put(drm,kick(),t_,1);k.append(t_);put(drm,hat(.06),t_+.25,.5,-.2);put(drm,hat(.02),t_+.125,.16,.35);put(drm,hat(.02),t_+.375,.22,.35)
        if b%2:put(drm,clap(),t_,.75);put(drm,snare(),t_,.22)
        tt=T(.21);put(bas,np.tanh(1.7*np.sin(2*np.pi*m(r+12)*tt))*env(len(tt),.004,.03),t_+.25,.75);put(bas,growl(r+12,.19,5),t_+.25,.2)
        if b%4==0:
            for s,d in((0,.55),(.75,.5),(1.5,.4),(2.75,.5)):
                if t_+s*B<t1-.1:put2(mus,sup(c,d*B,5200,r=.05),t_+s*B,.5)
        if b%16==0:
            for s,n0 in RIFF:
                if t_+s*B<t1-.05:put(mus,key(n0),t_+s*B,.62,.15);put(mus,key(n0),t_+(s+.75)*B,.16,-.6)
        b+=1
    return k
def pad(a,z,c,cut,g=.36):put2(mus,sup(CH[c][1:],z-a,cut,a=.3,r=.25),a,g)
def flicks(L):
    for i,t_ in enumerate(L):put(fx,whoosh(.36),t_-.04,.42,(-1)**i*.3);put(fx,tap(),t_-.03,.6)
def ending(T0,note):
    walk(T0-.5,T0-.05,60,190,.42);put(fx,riser(.7),T0-.72,.5);put(fx,whoosh(.4),T0-.26,1);put(fx,boom(),T0,1.1);put(drm,crash(2.6),T0,.5);put2(mus,sup(CH[0],N/SR-T0,2600,a=.01,r=.7),T0,.55)
    q=T0+1.25
    while q<N/SR-.4:
        put(drm,kick(),q,.6);kk.append(q);put(drm,hat(.06),q+.25,.35);put(mus,key((71,78,74,81)[int((q-T0)*2)%4]),q+.25,.5,.2);q+=.5
    put(fx,pop(260,2.6),T0+.36,.9)
    for i,n0 in enumerate((71,78,83,86)):put(mus,key(n0,1.6),T0+.7+i*.125,.6,(-1)**i*.4)
    put(fx,whoosh(.4),T0+.55,.45);put(fx,pop(320,2.4),T0+1.23,.7)
kk=[];HOLE=[]
if F=='h':
    walk(0,2.0,46,70,.42)
    for q in range(4):put(drm,kick(),q*B,.55);kk.append(q*B)
    for i,n0 in enumerate((71,None,74,78,None,76,74,None)):
        if n0:put(mus,key(n0),i*.25,.42,(-1)**i*.3)
    HOLE.append((2.03,2.32));put(fx,thunk(),2.0,1.3);put(fx,whoosh(.3),2.0,.7);put(fx,pop(420,2),2.3,.6)
    pad(2.35,4,1,1900);walk(2.4,3.9,30,170,.5);put(fx,riser(1.55),2.42,.6)
    for q in range(6):put(drm,snare(),3+q*.125 if q>1 else 2.75+q*.25,.18+q*.04)
    HOLE.append((3.86,4));kk+=groove(4,14.0)
    flicks([4.25,5.05,5.75,6.45,7.15,7.9,8.75,11.08,11.56]);put(fx,whoosh(.6),9.95,.9);put(fx,whoosh(.6),11.66,.9);walk(10.4,11.6,60,20,.45)
    for i,t_ in enumerate((12.4,12.67,12.93,13.18,13.42,13.65,13.87)):put(fx,tap(),t_,1.1);put(fx,bell((78,81,83,86,90,93,95)[i],.5),t_+.01,.3,(-1)**i*.3)
    walk(12.1,14,50,80,.4);ending(14.5,0)
else:
    walk(0,2.0,40,46,.42)
    for q in range(4):put(drm,kick(),q*B,.5);kk.append(q*B)
    for i,n0 in enumerate((71,78,None,76,None,74,78,None)):
        if n0:put(mus,key(n0),i*.25,.42,(-1)**i*.3)
    put(fx,whoosh(.5),1.98,1);put(fx,boom(.7),2.0,.7);walk(2.0,2.9,190,10,.5)
    pad(2.6,5.0,0,700,.3)
    for t_ in(3.78,3.98):put(fx,step(1.3),t_,1)
    for i in range(5):put(drm,tick(),2.6+i*.5,.6,.2)
    put(fx,whoosh(.45),3.86,.9);put(fx,thunk(),4.1,.9)
    put(fx,whoosh(.35),5.02,.9);put(fx,thunk(),5.05,1.2);put(fx,bell(90,1),5.1,.4)
    pad(5.05,7.4,1,2200);walk(5.4,7.3,14,190,.5);put(fx,riser(2.2),5.15,.6)
    for q in range(4):put(drm,snare(),6+q*.25,.18+q*.03)
    for q in range(4):put(drm,snare(),7+q*.125,.3+q*.04)
    HOLE.append((7.38,7.5));kk+=groove(7.5,22.4)
    flicks([7.85,8.65,9.35,10.05,10.75,11.5,12.35,14.1,14.85,15.55,16.25,17,17.75,20.1,20.75,21.4,22.05]);put(fx,whoosh(.8),12.85,1.1);walk(12.8,13.7,150,150,.55);put(fx,whoosh(.6),18.6,.9);walk(19.3,20.6,60,15,.45);put(fx,whoosh(.6),22.52,.9)
    put(fx,boom(.7),22.75,.7);pad(22.8,25.0,2,1500);pad(25.0,27.3,3,2800);walk(22.9,26.3,55,75,.42)
    for i in range(3):put(fx,thunk(),23.15+i*.12,.9,(i-1)*.5);put(fx,bell(83+i*4,.8),23.17+i*.12,.25,(i-1)*.5)
    for s,n0 in RIFF[:15]:
        if s<9:put(mus,key(n0),22.9+s*B,.6,.2)
    for q in range(8):put(drm,kick(),23.5+q*B,.55);kk.append(23.5+q*B)
    put(fx,whoosh(.55),26.2,.9);put(fx,riser(1.2),26.2,.6)
    for q in range(6):put(drm,snare(),26.6+q*.125,.18+q*.04)
    HOLE.append((27.22,27.36));kk+=groove(27.36,29.4)
    for i in range(22):put(fx,pop(300+i*32,.8),27.4+i*.052,.2,(-1)**i*.6);put(fx,bell((71,74,78,81,83,86,90,93,95,98,102)[i//2],.35),27.4+i*.052,.09,(-1)**i*.6)
    ending(30,0)
duck=np.ones(N)
for t in kk:
    i=int(t*SR);n=int(.34*SR);s=duck[i:i+n];s[:]=np.minimum(s,.22+.78*(np.arange(len(s))/n)**1.2)
gate=np.ones(N)
for a,z in HOLE:i,j=int(a*SR),int(z*SR);gate[i:j]=np.maximum(0,1-np.arange(j-i)/(.03*SR))
L=int(1.3*SR);ir=rng.normal(size=(L,2))*np.exp(-np.arange(L)/SR*4.2)[:,None]
wet=np.stack([flt(fftconvolve(mus[:,k]+.35*fx[:,k],ir[:,k])[:N],260,'high') for k in(0,1)],1);wet*=.26*np.abs(mus).max()/np.abs(wet).max()
mix=((mus*.66+wet)*(.25+.75*duck[:,None])+bas*.6*duck[:,None]+drm*.78+fx*.6)*gate[:,None]
mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.4
mix=np.tanh(mix*.95);mix/=np.abs(mix).max()/.9;wavfile.write(F+'.wav',SR,(mix*32767).astype(np.int16))
for a in np.arange(0,N/SR,2):s=mix[int(a*SR):int((a+2)*SR)];print(int(a),round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1),end=' | ')
print()
