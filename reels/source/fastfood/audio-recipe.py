import re
src=open('../kr/audio.py').read();src=src[:src.index('R=[36')].replace('D=17.0','D=34.0')
exec(src)
B=34/72;BAR=4*B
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
# i VI III VII  in F minor
CH=[(57,60,64,69,72),(53,60,65,69,72),(48,55,64,67,72),(55,59,62,67,74)];RT=[33,29,24,31]
MEL=[(0,76),(.5,76),(1,81),(1.75,79),(2.5,76),(3.25,74),(4,72),(4.75,76),(5.5,81),(6.25,84),(7,83),(7.5,81),(8,79),(8.5,79),(9,84),(9.75,83),(10.5,79),(11.25,76),(12,74),(12.75,79),(13.5,83),(14.25,81),(15,79),(15.5,74)]
def at(bar,beat=0):return bar*BAR+beat*B
# ---- 0-2 kitchen loop
for q in range(8):put(drm,tick(),at(0,q),.7,.3);put(drm,tick(),at(0,q+.5),.4,-.3);put(bas,reese(m(33),.4),at(0,q),.32);put(drm,kick(),at(0,q),.5)
for q in range(16):put(mus,pluck([69,72,76,72,81,76,72,76][q%8],.3),at(0,q/2),.26,(-1)**q*.4)
for i in range(5):put(fx,pop(300+i*55,1.7),.24*(i+1),.5,(-1)**i*.5);put(fx,thunk(),.24*(i+1)+.03,.25)
put(fx,whoosh(.9),at(2)-.5,1);put(fx,boom(),at(2),.6)
# ---- 2-4 void + build
for b in(2,3):put2(mus,sup(CH[(b-2)*2+(0 if b==2 else 0)][1:],BAR,900 if b==2 else 1900,a=.25,r=.2),at(b),.34 if b==2 else .42)
for q in range(8):put(mus,pluck([72,76,81,79][q%4]),at(2,q),.35,(-1)**q*.4)
put(fx,riser(BAR*1.86),at(2),.55)
for q in range(4):put(drm,snare(),at(3,q*.5),.22+q*.03)
for q in range(6):put(drm,snare(),at(3,2+q*.25),.32+q*.03)
# ---- drops
def drop(b0,n,second=False):
    put(fx,boom(),at(b0),1);put(drm,crash(),at(b0),.6)
    for b in range(n):
        bar=b0+b;c=CH[b%4];r=RT[b%4]
        last=b==n-1
        if b and b%2==0:put(drm,crash(1.4),at(bar),.3)
        for q in range(4):
            put(drm,kick(),at(bar,q),1.05)
            if q%2:put(drm,clap(),at(bar,q),.7);put(drm,snare(),at(bar,q),.42)
            for h,g in((.25,.14),(.5,.5),(.75,.2)):put(drm,hat(.06 if h==.5 else .02),at(bar,q+h),g,.35 if h!=.5 else -.1)
            put(bas,growl(r+12,B*.44,6/B/2 if not second else 8/B/2),at(bar,q+.5),.5);t=T(B*.45);put(bas,np.tanh(1.6*np.sin(2*np.pi*m(r+12)*t))*env(len(t),.004,.03),at(bar,q+.5),.62)
        for s,d in((0,.7),(.75,.7),(1.5,.45),(2,.45),(2.5,.45),(3,.45),(3.5,.45)):put2(mus,sup(c,d*B,8500,r=.03),at(bar,s),.72)
        if last:
            for q in range(4):put(drm,snare(),at(bar,3+q*.25),.35+q*.08)
    for s,n0 in MEL:
        for rep in range((n+3)//4):
            z=s+rep*16
            if z<n*4:
                put(mus,lead(n0,B*.62),at(b0,z),.42);put(mus,lead(n0,B*.4),at(b0,z+.75),.10,.7)
                if second:put(mus,lead(n0+12,B*.55),at(b0,z),.17,-.4)
    for q in range(n*8):
        c=CH[(q//8)%4];put(mus,pluck(c[1+q%4]+12,.25),at(b0,q*.5+.25),.2,(-1)**q*.7)
drop(4,6);drop(12,4,True)
# ---- breakdown
put(fx,boom(.8),at(10),.6);put(fx,whoosh(.9),at(10)-.45,.7)
for b in(10,11):
    put2(mus,sup(CH[b%2*2][1:],BAR,1600 if b==10 else 3200,a=.12,r=.25),at(b),.42)
    for q in range(8):put(mus,pluck(CH[b%2*2][1+[0,2,1,3][q%4]]+12,.4),at(b,q*.5),.42,(-1)**q*.5)
for s,n0 in MEL[:12]:
    if s<7.4:put(mus,bell(n0+12 if n0<80 else n0,.9),at(10,s),.26,.2)
put(fx,riser(BAR*.97),at(11),.6)
for q in range(4):put(drm,kick(),at(11,q),.6);put(drm,snare(),at(11,q*.5),.22+.03*q)
for q in range(8):put(drm,snare(),at(11,2+q*.25 if q<4 else 3+(q-4)*.2),.3+.03*q)
# ---- outro
put(fx,boom(),at(16),1.05);put(drm,crash(3),at(16),.6)
put2(mus,sup(CH[0],BAR*1.9,2600,a=.01,r=1.4),at(16),.55)
for i,n0 in enumerate((72,76,81,84,88)):put(mus,bell(n0,1.6),at(16,1+i*.5),.3,(-1)**i*.4)
for q in range(4,7):put(mus,pluck([72,76,81][q-4]),at(16,q),.3)
FL=[8.03,8.97,9.92,10.86,11.8,14.17,15.11,16.06,17.0,17.94,19.83,20.77,21.7]
for n_,t_ in enumerate(FL):put(fx,whoosh(.42),t_-.04,.5,(-1)**n_*.3);put(fx,tap(),t_-.03,.7)
put(fx,pop(300,2),at(3),.6);put(fx,whoosh(.7),at(4)-.55,.9)
for i in range(12):put(fx,pop(260+i*40,.6),at(3)+.95+i*.045,.35,(-1)**i*.5);put(fx,whoosh(.18),at(3)+.9+i*.045,.3,(-1)**i*.5)
put(fx,whoosh(.4),at(7)-.36,1.1);put(fx,thunk(),at(7)-.02,1.5);put(fx,boom(.7),at(7)-.02,.8)
for z in range(6):put(fx,flt(rng.normal(size=int(.05*SR)),[700,6500],'band')*np.exp(-np.arange(int(.05*SR))/SR*60),at(7)-.01+z*.018,.8,(-1)**z*.4)
put(fx,whoosh(.7),at(10)-.02,.9);put(fx,thunk(),at(10)+.6,.6)
for i in range(7):put(fx,pop(280+i*45,1.7),at(10)+.6+i*.07,.25,(-1)**i*.4)
put(fx,whoosh(.6),at(12)-.4,.9);put(fx,whoosh(.4),at(13)-.2,.6);put(fx,whoosh(.6),at(14)-.35,.9)
for i in range(5):put(fx,thunk(),at(12,i*1.05),.5)
put(fx,whoosh(.4),at(13,1.6),.8);put(fx,thunk(),at(13,2.45),1.5);put(fx,boom(.7),at(13,2.45),.7)
TQ=[at(14,.5+i*.5) for i in range(7)]+[at(15,i*.22) for i in range(16)]
for i,t_ in enumerate(TQ):
    n=int(.09*SR);z=flt(rng.normal(size=n),[2500,9000],'band')*(np.sin(np.arange(n)/SR*2*np.pi*55)>0);put(fx,z,t_,.3,(-1)**i*.4);put(fx,tap(),t_+.2,.6,(-1)**i*.5)
    if i<9:put(fx,bell(88+[0,3,5,0,3,7,5,3,0][i],.8),t_,.3)
put(fx,whoosh(.6),at(16)-.45,1);put(fx,pop(300,2.4),at(16)+1.5,.6);put(fx,whoosh(.4),at(16)+.8,.5)
kicks=[at(b,q) for b in(*range(4,10),*range(12,16),11) for q in range(4)]+[at(0,q) for q in range(7)]
duck=np.ones(N)
for t in kicks:
    i=int(t*SR);n=int(B*.72*SR);s=duck[i:i+n];s[:]=np.minimum(s,.12+.88*(np.arange(len(s))/n)**1.3)
# silence before drops
gate=np.ones(N)
for b in(4,12):
    i=int((at(b)-B*.42)*SR);j=int(at(b)*SR);gate[i:j]=np.maximum(0,1-np.arange(j-i)/(.03*SR))
L=int(1.6*SR);ir=rng.normal(size=(L,2))*np.exp(-np.arange(L)/SR*3.6)[:,None]
wet=np.stack([flt(fftconvolve(mus[:,k]+.45*fx[:,k],ir[:,k])[:N],250,'high') for k in(0,1)],1);wet*=.20*np.abs(mus).max()/np.abs(wet).max()*1.6
mix=((mus*.62+wet)*(.25+.75*duck[:,None])+bas*.62*duck[:,None]+drm*.8+fx*.62)*gate[:,None]
mix[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5
mix=np.tanh(mix*.95);mix/=np.abs(mix).max()/.9;wavfile.write('r.wav',SR,(mix*32767).astype(np.int16))
for b in range(18):s=mix[int(at(b)*SR):int(at(b+1)*SR)];print(b,round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1),end=' | ')
