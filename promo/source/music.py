import numpy as np, wave
SR=48000; D=52.0; N=int(SR*D)
L=np.zeros(N); Rr=np.zeros(N)
rng=np.random.default_rng(7)
BPM=116; B=60/BPM; OFF=4.8-9*B   # downbeat lands on 4.8 s (first store shot)
def idx(t): return int(t*SR)
def add(sig,t,gain=1.0,pan=0.0):
    i=idx(t); 
    if i>=N: return
    s=sig[:N-i]*gain; l=np.sqrt(0.5*(1-pan)); r=np.sqrt(0.5*(1+pan))
    L[i:i+len(s)]+=s*l; Rr[i:i+len(s)]+=s*r
def env(n,a,d,sus=0.0):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))*np.exp(-t/d); return e
def onepole(x,c):
    y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc+=c*(x[i]-acc); y[i]=acc
    return y
def hz(m): return 440*2**((m-69)/12)
# --- instruments
def kick():
    n=int(.35*SR); t=np.arange(n)/SR; f=45+110*np.exp(-t*28); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*9)*1.0
def hat(o=False):
    n=int((.18 if o else .05)*SR); x=rng.standard_normal(n); x=x-np.convolve(x,np.ones(6)/6,'same')
    return x*np.exp(-np.arange(n)/SR/((.06) if o else .012))*.35
def clap():
    n=int(.25*SR); x=rng.standard_normal(n); x=x-np.convolve(x,np.ones(3)/3,'same'); t=np.arange(n)/SR
    e=np.exp(-t/.06)*(1+.6*np.exp(-((t-.012)/.004)**2)); return x*e*.28
def ep(m,dur=.5,vel=1.0):
    n=int((dur+.6)*SR); t=np.arange(n)/SR; f=hz(m)
    s=np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*2*f*t)*np.exp(-t*6)+.12*np.sin(2*np.pi*3*f*t+.3)*np.exp(-t*9)+.08*np.sin(2*np.pi*f*1.003*t)
    e=np.minimum(1,t/.004)*np.exp(-t/0.45); e[int(dur*SR):]*=np.exp(-(t[int(dur*SR):]-dur)/0.12)
    return s*e*.12*vel
def bass(m,dur):
    n=int((dur+.05)*SR); t=np.arange(n)/SR; f=hz(m)
    s=np.tanh(1.6*(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t)))
    e=np.minimum(1,t/.006)*np.minimum(1,np.maximum(0,(dur+.05-t)/.04)); return s*e*.22
def pad(ms,dur):
    n=int(dur*SR); t=np.arange(n)/SR; s=np.zeros(n)
    for m in ms:
        for d in (-.07,.07): s+=np.sin(2*np.pi*hz(m)*(1+d/100)*t+rng.random()*6)
    e=np.minimum(1,t/(dur*.5))*np.minimum(1,(dur-t)/.25); return s*e*.035
def whoosh(dur=.75,up=True):
    n=int(dur*SR); x=rng.standard_normal(n); t=np.arange(n)/SR
    c=np.linspace(.02,.35,n) if up else np.linspace(.35,.02,n)
    y=np.empty(n); acc=0
    for i in range(n): acc+=c[i]*(x[i]-acc); y[i]=acc
    e=np.sin(np.pi*np.clip(t/dur,0,1))**2; return y*e*.9
def click():
    n=int(.04*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*2400*t)*np.exp(-t/.004)+rng.standard_normal(n)*np.exp(-t/.002)*.5)*.35
def key():
    n=int(.03*SR); t=np.arange(n)/SR; return (rng.standard_normal(n)*np.exp(-t/.003))*.18
def chime(m):
    n=int(2.2*SR); t=np.arange(n)/SR; s=np.zeros(n)
    for k,a in ((1,1),(2.01,.4),(3.0,.18),(4.2,.08)): s+=a*np.sin(2*np.pi*hz(m)*k*t)
    return s*np.minimum(1,t/.003)*np.exp(-t/.7)*.12
# --- harmony: Fmaj9 | Am7 | Dm9 | Bbmaj7  (2 bars each)
CH=[(53,[65,69,72,76,79]),(57,[64,67,72,76]),(50,[65,69,72,76]),(46,[65,69,74,77])]
def chord_at(bar): return CH[(bar//2)%4]
# ---------- 120 BPM timeline (52 s) ----------
def impact(g=1.0,t0=0):
    k=kick(); n=int(.9*SR); x=rng.standard_normal(n); tt=np.arange(n)/SR
    nz=onepole(x,.08)*np.exp(-tt/.25)*.6; out=np.zeros(n); out[:len(k)]+=k*1.2; out+=nz; return out*g
def riser(dur):
    n=int(dur*SR); x=rng.standard_normal(n); t=np.arange(n)/SR
    c=np.linspace(.01,.5,n); y=np.empty(n); acc=0
    for i in range(n): acc+=c[i]*(x[i]-acc); y[i]=acc
    tone=np.sin(2*np.pi*np.cumsum(np.linspace(200,900,n))/SR)*.15
    return (y+tone)*(t/dur)**2*.8
# HOOK 0-3: hit on every flash cut, driving hats, rising plucks
for i in range(6):
    tc=i*.5; add(kick()*(1.0 if i else 1.2),tc,.9); add(clap(),tc+.25,.7,.05)
    add(hat(),tc+.125,.6,.3); add(hat(),tc+.375,.6,-.3)
    for j,m in enumerate([72,76,79][:1+i%3]): add(ep(m+(i//2)*2,.2,.8),tc+.02+j*.06,1.6,(j-1)*.3)
add(pad([65,69,72,76],3.2),0.0,2.4)
add(riser(.9),2.1,.8)
# LOGO 3-5
add(impact(),3.0,1.1); add(chime(77),3.1,2.4); add(chime(84),3.13,1.4)
add(pad([65,69,72,76,79],2.2),3.0,2.6)
add(whoosh(.6),4.5,.5,.2)
# WORDMARK 5-7: hats + build
for k in range(8): add(hat(),5+k*.25,.5+k*.05,(-1)**k*.3)
for j,m in enumerate([65,69,72,76]): add(ep(m,.3,.8),5.05+j*.004,1.2,(j-2)*.15)
add(riser(1.5),5.5,.9)
# GROOVE 7 -> 45
B=0.5; start=7.0; end=45.0
beat=0; t=start
while t<end-1e-6:
    bar=beat//4; pos=beat%4; root,notes=chord_at(bar)
    brk = 32.0<=t<35.0          # search: breakdown (no kick / clap)
    feat= t>=41.0               # features: accent every beat
    if not brk: add(kick(),t,.85 if not feat else 1.0)
    add(hat(),t+B/2,.9,.3); add(hat(),t+B*.75,.35,-.3)
    if pos in (1,3) and not brk: add(clap(),t,1.0,.05)
    if pos==3 and bar%2==1: add(hat(True),t+B/2,.6,.2)
    if not brk:
        for k,(o,dl) in enumerate(((0,.45),(.5,.2),(.75,.22))):
            mm=root if not (pos==3 and k==2) else root+7
            add(bass(mm-12 if mm>48 else mm,B*dl),t+B*o,1.0)
    if pos in (0,2):
        for j,m in enumerate(notes): add(ep(m,B*.35,.9),t+B*.5+j*.004,1.0 if not brk else .7,(j-2)*.15)
    if pos==3 and bar%2==0:
        for j,m in enumerate(notes[:3]): add(ep(m+12,B*.2,.5),t+B*.25,1.0,.4)
    beat+=1; t=start+beat*B
add(pad([62,65,69,72],3.0),32.0,2.0)
add(riser(1.0),34.0,.8)
add(impact(.9),7.0); add(impact(.8),35.0)
for c in (41,42,43,44): add(impact(.55),c)
for m,c in zip((72,76,79,84),(41,42,43,44)): add(chime(m),c+.02,.5)
# WALL 45-48: riser on the zoom, resolve on the reveal
add(riser(1.6),45.2,.9); add(whoosh(1.2),45.4,.6)
add(impact(1.0),46.85)
add(pad([65,69,72,76,79],5.5),46.8,3.4)
for j,m in enumerate([53-12,65,69,72,76,79]): add(ep(m,2.5,1.0),46.85+j*.01,2.2,(j-3)*.12)
# END 48-52
add(impact(.8),48.05); add(chime(77),48.1,2.6); add(chime(84),48.13,1.6)
for j,m in enumerate([72,76,79]): add(ep(m,.3,.6),49.15+j*.08,1.2,(j-1)*.3)
# --- SFX
for c in (7,15,19,27,32,41,45): add(whoosh(.7),c-.5,.45,-.2)
for c in (23,35): add(whoosh(.9),c-.6,.7,.2)
for c in (8.1,9.2,10.3,11.6,13.0,14.4,28.2,29.8,32.3): add(click(),c,1.0,.25)
for k in range(5): add(key(),32.6+k*.2,1.2,.2)
# sidechain duck everything but kick using kick grid (approx)
duck=np.ones(N)
k=0
while start+k*B<end:
    i=idx(start+k*B); n=int(.22*SR); seg=1-.35*np.exp(-np.arange(n)/SR/.07)
    j=min(N,i+n); duck[i:j]*=seg[:j-i]; k+=1
mix=np.stack([L,Rr],1)*duck[:,None]
# fade in/out, soft clip
fi=int(.02*SR); mix[:fi]*=np.linspace(0,1,fi)[:,None]
fo=int(1.2*SR); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=np.tanh(mix*1.05)/1.05
mix/=np.max(np.abs(mix))*1.12
pcm=(mix*32767).astype(np.int16)
w=wave.open('out/music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
print('ok', D)
