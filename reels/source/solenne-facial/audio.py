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
CH=[(50,57,61,64,69),(47,54,57,62,66),(43,50,59,62,66),(45,52,59,61,64)];RT=[26,23,31,33]
RIFF=[(0,78),(.75,81),(1.5,85),(2.5,81),(3,83),(4,81),(4.75,78),(5.5,74),(6.5,78),(7.25,76),(8,74),(8.75,78),(9.5,83),(10.5,81),(11,78),(12,76),(12.75,81),(13.5,85),(14.5,83),(15.25,81)]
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

def brushs(t0,d,g=1,p=0):
    n=int(d*SR);u=np.linspace(0,1,n);x=flt(rng.normal(size=n),[700,5200],'band');gr=.55+.45*np.abs(np.interp(np.arange(n),np.arange(0,n+400,400),rng.random(len(np.arange(0,n+400,400)))));put(fx,x*gr*np.sin(np.pi*u**.7)**.8*g,t0,1,p);t=T(d);put(fx,np.sin(2*np.pi*(120+90*u)*t)*np.sin(np.pi*u)*.25*g,t0,1,p)
def wet(t0,g=1,p=0):
    t=T(.16);put(fx,(np.sin(2*np.pi*(210*t+30*(1-np.exp(-t*60))))*np.exp(-t*32)+flt(rng.normal(size=len(t)),[1500,7000],'band')*np.exp(-t*70)*.8)*g,t0,1,p)
def peel(t0,d,g=1):
    n=int(d*SR);u=np.linspace(0,1,n);x=flt(rng.normal(size=n),[1800,9500],'band');k=np.zeros(n);q=0
    while q<n:k[int(q):int(q)+int(.004*SR)]=rng.uniform(.4,1);q+=rng.exponential(SR/(60+260*u[min(n-1,int(q))]))
    put(fx,x*(.35+k)*(.25+u)*np.minimum(1,(1-u)*12)*g,t0,1,0);put(fx,riser(d),t0,.35)
def shine(t0,g=1):
    for i,n0 in enumerate((85,88,93,97,100)):put(fx,bell(n0,1.2),t0+i*.045,.22*g,(-1)**i*.5)
def ending(T0,note):
    put(fx,riser(.7),T0-.72,.5);put(fx,whoosh(.4),T0-.26,1);put(fx,boom(),T0,1.1);put(drm,crash(2.6),T0,.5);put2(mus,sup(CH[0],N/SR-T0,2600,a=.01,r=.7),T0,.55);q=T0+1.25
    while q<N/SR-.4:
        put(drm,kick(),q,.6);kk.append(q);put(drm,hat(.06),q+.25,.35);put(mus,key((73,81,78,85)[int((q-T0)*2)%4]),q+.25,.5,.2);q+=.5
    put(fx,pop(260,2.6),T0+.36,.9)
    for i,n0 in enumerate((74,78,81,85)):put(mus,key(n0,1.6),T0+.7+i*.125,.6,(-1)**i*.4)
    put(fx,whoosh(.4),T0+.55,.45);put(fx,pop(320,2.4),T0+1.23,.7)
def month(a,e):
    for i in range(30):
        o=(i//7+(i%7)*.55)/7.4;q=a+o*(e-a-.12)+.02;wet(q,.32,(i%7-3)*.22);put(fx,bell((74,78,81,85,86,90,93,97)[min(7,int(o*8))],.3),q,.09,(i%7-3)*.22)
    put(fx,pop(300,2.4),e,1);put(fx,bell(98,1),e,.3)
kk=[];HOLE=[]
if F=='h':
    for q in range(4):put(drm,kick(),q*B,.6);kk.append(q*B);put(drm,hat(.05),q*B+.25,.35)
    pad(0,2.0,0,900,.32);wet(0.0,1.4,-.3);wet(.25,1.4,.3)
    for i,n0 in enumerate((78,None,81,85,None,83,81,None)):
        if n0:put(mus,key(n0),i*.25,.5,(-1)**i*.3)
    put(fx,whoosh(.35),1.95,.9);brushs(2.12,.42,1.5,-.3);brushs(2.5,.42,1.5,.3);put(fx,boom(.6),2.2,.7);pad(2.1,3.6,1,1700)
    put(fx,whoosh(.3),2.88,.6);peel(3.18,.6,.9);shine(3.62)
    for q in range(4):put(drm,snare(),3+q*.125 if q else 2.75,.2+q*.05)
    HOLE.append((3.9,4));kk+=groove(4,14.0)
    flicks([4.3,5.1,5.85,6.55,7.3,8.1,8.85,10.95,11.5]);put(fx,whoosh(.6),9.95,.9);put(fx,whoosh(.6),11.62,.9)
    for i in range(5):put(fx,thunk(),10.6+i*.125,.8,(i-2)*.25);wet(10.6+i*.125,.5)
    month(12.45,13.85);ending(14.5,0)
else:
    pad(0,2.0,1,520,.34)
    for q in range(4):put(drm,kick(),q*B,.42);kk.append(q*B)
    for i,n0 in enumerate((81,None,78,None,76,None,74,None)):
        if n0:put(mus,key(n0,1.4),i*.25,.5,(-1)**i*.3)
    put(fx,whoosh(.5),1.95,1);put(fx,boom(.7),2.3,.8);pad(2.3,4.0,2,1000)
    for i,n0 in enumerate((74,78,81,85,83,81)):put(mus,key(n0),2.5+i*.25,.5,(-1)**i*.3)
    put(fx,whoosh(.35),3.76,.9);kk+=groove(4,6)
    brushs(4.0,.42,1.4,-.3);brushs(4.36,.42,1.4,.3);brushs(5.05,.42,1.6,-.3);brushs(5.41,.42,1.6,.3)
    pad(6.02,7.5,3,2200);put(fx,whoosh(.35),6.0,.8);peel(6.3,.62,.9);shine(6.75)
    for q in range(6):put(drm,snare(),6.5+q*.125,.16+q*.05)
    HOLE.append((7.36,7.5));kk+=groove(7.5,22.4)
    flicks([7.9,8.7,9.45,10.15,10.9,11.7,12.45,14.25,14.95,15.65,16.35,17.05,17.8,20.05,20.8,21.55,22.2]);brushs(12.7,.4,1.7,-.3);brushs(13.04,.4,1.7,.3);peel(13.42,.62,1);shine(13.85,.8);put(fx,whoosh(.6),18.6,.9);put(fx,whoosh(.6),22.52,.9)
    for i in range(5):put(fx,thunk(),19.22+i*.125,.8,(i-2)*.25);wet(19.22+i*.125,.5)
    put(fx,boom(.7),22.75,.7);pad(22.8,25.0,2,1500);pad(25.0,27.3,3,2800)
    for i,t_ in enumerate((23.95,24.65,25.45)):put(fx,tap(),t_,1.2);put(fx,bell(81+i*4,.6),t_+.01,.32)
    for s_,n0 in RIFF[:12]:
        if s_<8.8:put(mus,key(n0),22.9+s_*B,.6,.2)
    for q in range(8):put(drm,kick(),23+q*B,.55);kk.append(23+q*B);put(drm,hat(.05),23.25+q*B,.3)
    put(fx,whoosh(.55),26.2,.9);put(fx,riser(1.1),26.25,.6)
    for q in range(6):put(drm,snare(),26.6+q*.125,.18+q*.04)
    HOLE.append((27.22,27.36));kk+=groove(27.36,29.5);month(27.36,29.3);ending(30,0)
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
