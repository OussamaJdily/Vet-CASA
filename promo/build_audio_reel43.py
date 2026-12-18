import numpy as np, wave
SR=48000; DUR=43.0; N=int(SR*DUR); B=0.5  # 120 BPM
rng=np.random.default_rng(11)
L=np.zeros(N); R=np.zeros(N)
def add(sig,t,g=1.0,pan=0.0):
    i=int(round(t*SR)); 
    if i>=N or i+len(sig)<=0: return
    s=sig*g; a=max(0,-i); j=min(N,i+len(s))
    gl=np.sqrt((1-pan)/2)*1.414; gr=np.sqrt((1+pan)/2)*1.414
    L[i+a:j]+=s[a:j-i]*gl; R[i+a:j]+=s[a:j-i]*gr
T=lambda d: np.arange(int(d*SR))/SR
def filt(x,lo=None,hi=None):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR)
    if hi: X*=1/np.sqrt(1+(f/hi)**4)
    if lo: X*=1/np.sqrt(1+(lo/np.maximum(f,1))**4)
    return np.fft.irfft(X,len(x))
mtof=lambda m: 440*2**((m-69)/12)
def saw(f,t,det=(0,)):
    return sum(((f*2**(d/1200)*t+rng.random())%1)*2-1 for d in det)/len(det)
# ---------- drums
def kick():
    t=T(.5); f=48+140*np.exp(-t*32); ph=2*np.pi*np.cumsum(f)/SR
    k=np.sin(ph)*np.exp(-t*6.5); click=filt(rng.standard_normal(len(t)),2000,None)*np.exp(-t*400)*.3
    return np.tanh((k+click)*1.6)
def clap():
    t=T(.45); n=filt(rng.standard_normal(len(t)),1000,6000); e=np.exp(-t*14)*.6
    for d in (0,.01,.021): e+=np.where(t>=d,np.exp(-(t-d)*160),0)*.8
    return n*e*.55
def hat(d=.05,dec=90): t=T(d); return filt(rng.standard_normal(len(t)),8000)*np.exp(-t*dec)*.5
def snap(): t=T(.12); return filt(rng.standard_normal(len(t)),2500,9000)*np.exp(-t*45)*.6
def impact(big=1.0):
    t=T(3.0); f=30+70*np.exp(-t*5); ph=2*np.pi*np.cumsum(f)/SR
    boom=np.sin(ph)*np.exp(-t*1.6)
    n=filt(rng.standard_normal(len(t)),None,2500)*np.exp(-t*4)*.35
    crash=filt(rng.standard_normal(len(t)),5000)*np.exp(-t*1.8)*.12
    return np.tanh((boom+n+crash)*1.4*big)
def riser(d):
    t=T(d); n=rng.standard_normal(len(t)); out=np.zeros_like(n); C=4096
    for c in range(0,len(n),C):
        x=c/len(n); out[c:c+C]=filt(n[c:c+C],200+3000*x,800+12000*x**2)
    tone=np.sin(2*np.pi*np.cumsum(200+1800*(t/d)**3)/SR)*.15
    return (out*.5+tone)*(t/d)**2
def whoosh(d=.7):
    t=T(d); n=rng.standard_normal(len(t)); out=np.zeros_like(n); C=2048
    for c in range(0,len(n),C):
        x=c/len(n); fc=400+7000*np.sin(np.pi*x)**2; out[c:c+C]=filt(n[c:c+C],fc*.3,fc)
    return out*np.sin(np.pi*t/d)**2*.5
def stab(midis,d=.6,bright=4000):
    t=T(d); s=sum(saw(mtof(m),t,(-9,9)) for m in midis)/len(midis)
    s=filt(s,80,bright)*np.exp(-t*5); return s*np.minimum(1,t/.004)
def slam():
    t=T(.6); f=60+300*np.exp(-t*40); body=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
    n=filt(rng.standard_normal(len(t)),300,5000)*np.exp(-t*25)*.6
    return np.tanh((body+n)*1.5)
K=kick()
# ---------- harmony  Fm - Db - Ab - Eb  (1 bar each = 2s)
CH=[[53,56,60,63],[49,53,56,60],[48,51,56,60],[51,55,58,62]]
ROOT=[29,25,32,27]
def pad(midis,d):
    t=T(d); s=sum(saw(mtof(m+12),t,(-12,0,12)) for m in midis)/len(midis)
    s=filt(s,120,1600); return s*np.minimum(1,t/.4)*np.clip((d-t)/.5,0,1)
# ---------- arrangement
DROP_ON=[(3,37),(41,0)]
def drums_on(t): return 3<=t<22.75 or 23.5<=t<34.75 or 35<=t<39
for bar in range(22):
    t0=bar*2.0; ci=bar%4
    add(pad(CH[ci],2.25),t0,.10 if t0>=3 else .07,pan=0)
    # rolling bass (offbeat 16ths), from 3s
    if 3<=t0<39:
        for s16 in range(16):
            if s16%4==0: continue
            tt=t0+s16*.125; 
            if not drums_on(tt): continue
            tb=T(.12); f=mtof(ROOT[ci]+12); s=saw(f,tb,(-6,6))
            s=filt(s,30,700+500*(s16%4==2))*np.exp(-tb*14); add(s,tt,.38)
        # sub
        tb=T(2.0); add(np.sin(2*np.pi*mtof(ROOT[ci])*tb)*np.minimum(1,tb/.01)*np.clip((2-tb)/.05,0,1),t0,.22)
    # pluck motif from 7s
    if 7<=t0<39:
        motif=[72,75,79,80,79,75,72,70] if ci in (0,2) else [68,72,75,77,75,72,68,67]
        for e,m in enumerate(motif):
            if (e+bar)%4==3: continue
            tp=T(.35); s=saw(mtof(m-(4 if ci==1 else 0)),tp,(-7,7)); s=filt(s,300,2500+1500*np.exp(-0))*np.exp(-tp*11)
            add(s,t0+e*.25,.05,pan=.5 if e%2 else -.5)
# drums
for i in range(int(DUR/B)):
    t=i*B
    if not drums_on(t): continue
    add(K,t,.9)
    if i%2==1: add(clap(),t,.5,pan=-.05)
    for s in range(4):
        tt=t+s*.125
        if s==2: add(hat(.18,22),tt,.35,pan=.25)
        else: add(hat(),tt,.18+.1*(s==1),pan=-.3 if s%2 else .3)
    if 23.5<=t<28.5 and i%4==3: add(snap(),t+.375,.3,pan=.4)
# hook stabs synced with kinetic words
for tw,m in [(0.0,[53,60,65]),(0.5,[53,60,65]),(0.9,[56,60,63,68]),(1.5,[49,56,61,65])]:
    add(stab(m,.8,5000),tw,.55); add(lambda_k:=filt(K,None,400),tw,.6)
add(riser(2.4),.6,.7)
# whooshes on cuts, impacts on drops, slams on trust cards
for tc in (3,7,10.5,15,19,23.5,28.5,31.5,35,39): add(whoosh(.7),tc-.5,.9,pan=rng.uniform(-.4,.4))
for tc in (12,13.5): add(whoosh(.5),tc-.3,.6,pan=rng.uniform(-.4,.4))
for tc,g in ((3,1.0),(23.5,.9),(35,1.0),(39,.9)): add(impact(g),tc,.85)
def click():
    t=T(.09); n=filt(rng.standard_normal(len(t)),2500,12000)*np.exp(-t*160)*.5
    return n+np.sin(2*np.pi*1900*t)*np.exp(-t*90)*.35
TP=23.5
for tc in (TP+78/30, TP+104/30): add(click(),tc,.9)
add(whoosh(.45),TP+104/30+.02,.55,pan=-.3)
add(riser(2.2),21.3,.55)
add(riser(2.0),33.0,.5)
# sidechain duck
duck=np.ones(N)
for i in range(int(DUR/B)):
    t=i*B
    if not drums_on(t): continue
    a=int(t*SR); d=np.minimum(1,np.arange(int(.22*SR))/(.22*SR))**1.5
    duck[a:a+len(d)]=np.minimum(duck[a:a+len(d)],.45+.55*d)
mix=np.stack([L,R],1)
# reverb
ir_t=T(2.2); ir=rng.standard_normal((len(ir_t),2))*np.exp(-ir_t*2.8)[:,None]*.018
n=len(mix)+len(ir)
wet=np.stack([np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:len(mix)] for c in range(2)],1)
mix=(mix+wet*.5)*duck[:,None]
f=np.ones(N); fo=int(2.5*SR); f[-fo:]=np.linspace(1,0,fo)**2; mix*=f[:,None]
mix/=np.max(np.abs(mix))*1.05; mix=np.tanh(mix*1.5)/np.tanh(1.5)
w=wave.open('assets/soundtrack_reel43.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32000).astype('<i2').tobytes()); w.close(); print('ok')
