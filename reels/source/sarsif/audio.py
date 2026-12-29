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
CH=[(52,56,59,64,68),(53,57,60,65,69),(52,56,59,64,68),(50,57,62,65,69)];RT=[28,29,28,26]
MEL=[(0,76),(.5,77),(.75,80),(1.5,81),(2,80),(2.5,77),(3,76),(4,81),(4.5,80),(4.75,81),(5.5,84),(6,83),(6.5,81),(7,80),(8,83),(8.5,84),(8.75,83),(9.5,81),(10,80),(10.5,77),(11,80),(12,77),(12.5,80),(13,77),(13.5,76),(14,74),(14.75,77),(15.25,80)]
for q in range(8):put(drm,tick(),at(0,q*.5),.6,.3)
for q in range(4):put(drm,kick(),at(0,q),.6);put(bas,reese(m(28),.35),at(0,q),.35)
for q in range(14):put(mus,pluck([71,74,79,74][q%4],.35),at(0,q*.5),.24,(-1)**q*.4)
def stretch(d,f=150):
    n=int(d*SR);u=np.arange(n)/n;ph=np.cumsum(f*(1+1.6*u+.06*np.sin(u*70)))/SR;return (np.sin(2*np.pi*ph)*.5+flt(rng.normal(size=n),[300,2600],'band')*(.4+.6*np.sin(2*np.pi*26*u*d)**2)*.5)*np.sin(np.pi*u)**.5*.6
def sizz(d):
    n=int(d*SR);x=flt(rng.normal(size=n),[3200,14000],'band')*.35;c=np.zeros(n);c[rng.integers(0,n,int(d*160))]=rng.uniform(.4,2,int(d*160));u=np.arange(n)/n
    return (x+flt(c,[1800,9000],'band')*1.6)*np.minimum(1,u*30)*(1-u)**.8
def dum(g=1):
    t=T(.32);return np.sin(2*np.pi*(78*t+3.2*(1-np.exp(-t*40))))*np.exp(-t*13)*g
def tek(g=1):
    t=T(.09);return (np.sin(2*np.pi*920*t)*.4+flt(rng.normal(size=len(t)),[1500,7000],'band'))*np.exp(-t*55)*g
put(fx,sizz(2.0),0,.35)
for q,d in((.5,.4),(1,.42),(1.5,.45),(1.96,.7)):put(fx,stretch(d,130+q*40),q-.02,1.0)
for bar in range(8):
    for s,k,g in((0,'d',1),(.5,'t',.6),(.75,'t',.5),(1.5,'t',.8),(2,'d',.9),(2.75,'t',.5),(3,'t',.9),(3.25,'t',.4),(3.5,'t',.6)):
        t_=bar*2+s*.5
        if t_<14:put(drm,(dum if k=='d' else tek)(),t_,g*(.75 if bar<2 else .42),-.25 if k=='t' else 0)
for i in range(8):put(fx,pop(300+rng.uniform(0,500),.8),2.1+i*.06,.25,(-1)**i*.6)
put(fx,sizz(1.5),10.5,1.0);put(fx,thunk(),10.62,1.1);put(fx,thunk(),10.92,.8);put(fx,bell(92),11.0,.3)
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
FL=[4.25,5,5.65,6.3,7,7.6,8.25,9.1,11.08,11.56]
for n_,t_ in enumerate(FL):put(fx,whoosh(.4),t_-.04,.5,(-1)**n_*.3);put(fx,tap(),t_-.03,.7)
put(fx,whoosh(.7),9.95,.9);put(fx,thunk(),10.5,.6);put(fx,whoosh(.6),11.72,.9)
for i,t_ in enumerate((12.42,12.72,13.0,13.27,13.54,13.86)):put(fx,tap(),t_,1.1);put(fx,whoosh(.2),t_+.02,.4,(-1)**i*.4);put(fx,thunk(),t_+.2,.9,(-1)**i*.3);put(fx,pop(300+45*i,1.6),t_+.2,.4,(-1)**i*.5);put(fx,stretch(.2,240),t_+.2,.45)
put(fx,stretch(.55,70),14.0,1.3);put(fx,flt(whoosh(.7),900,'low'),14.0,1.4);put(fx,stretch(.5,110),14.4,.7)
put(fx,boom(),14.25,1);put(drm,crash(2.4),14.25,.5);put2(mus,sup(CH[0],2.6,2600,a=.01,r=1.3),14.25,.5)
for i,n0 in enumerate((68,71,76,80)):put(mus,bell(n0+12,1.4),15+i*.25,.24,(-1)**i*.4)
put(fx,whoosh(.4),14.85,.5);put(fx,pop(300,2.4),15.6,.6)
duck=np.ones(N)
for b in range(2,7):
    for q in range(4):i=int(at(b,q)*SR);n=int(.33*SR);s=duck[i:i+n];s[:]=np.minimum(s,.2+.8*(np.arange(len(s))/n)**1.2)
gate=np.ones(N);i=int(3.82*SR);j=int(4*SR);gate[i:j]=np.maximum(0,1-np.arange(j-i)/(.03*SR))
L=int(1.2*SR);ir=rng.normal(size=(L,2))*np.exp(-np.arange(L)/SR*4.5)[:,None]
wet=np.stack([flt(fftconvolve(mus[:,k]+.4*fx[:,k],ir[:,k])[:N],250,'high') for k in(0,1)],1);wet*=.28*np.abs(mus).max()/np.abs(wet).max()
mix=((mus*.62+wet)*(.25+.75*duck[:,None])+bas*.6*duck[:,None]+drm*.78+fx*.6)*gate[:,None]
mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.4
mix=np.tanh(mix*.95);mix/=np.abs(mix).max()/.9;wavfile.write('f.wav',SR,(mix*32767).astype(np.int16))
