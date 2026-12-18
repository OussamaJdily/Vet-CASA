import numpy as np, wave
SR=48000; DUR=44.0; N=int(SR*DUR); BPM=120; B=60/BPM
rng=np.random.default_rng(7)
L=np.zeros(N); R=np.zeros(N)
def add(sig,t,gain=1.0,pan=0.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if i>=N: return
    s=sig[:j-i]*gain
    L[i:j]+=s*np.sqrt((1-pan)/2)*1.414; R[i:j]+=s*np.sqrt((1+pan)/2)*1.414
def onepole_lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); p=0.0
    for k in range(len(x)): p=(1-a)*x[k]+a*p; y[k]=p
    return y
def lp_fast(x,fc):  # FFT brickwall-ish lowpass with soft rolloff
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/np.sqrt(1+(f/fc)**4); return np.fft.irfft(X,len(x))
def hp_fast(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/np.sqrt(1+(fc/np.maximum(f,1))**4); return np.fft.irfft(X,len(x))
def bp_fast(x,lo,hi): return hp_fast(lp_fast(x,hi),lo)
t1=lambda d: np.arange(int(d*SR))/SR
# --- drums
def kick():
    t=t1(0.45); f=45+90*np.exp(-t*28); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*7)+0.3*np.sin(ph)*np.exp(-t*40)
def hat(open_=False):
    t=t1(0.25 if open_ else 0.06); n=hp_fast(rng.standard_normal(len(t)),7000)
    return n*np.exp(-t*(14 if open_ else 70))*0.5
def clap():
    t=t1(0.35); n=bp_fast(rng.standard_normal(len(t)),900,5000)
    env=np.exp(-t*18); 
    for d in (0.0,0.012,0.024): env+=np.where(t>=d,np.exp(-(t-d)*120),0)*0.6
    return n*env*0.5
K=kick(); 
def whoosh(dur=0.9, rev=False):
    t=t1(dur); n=rng.standard_normal(len(t))
    # sweep band by chunked filtering
    out=np.zeros_like(n); C=2048
    for c in range(0,len(n),C):
        x=c/len(n); fc=300+6000*(x**2 if not rev else (1-x)**2)
        seg=n[c:c+C]; out[c:c+C]=lp_fast(seg,fc)
    env=np.sin(np.pi*np.clip(t/dur,0,1))**2
    return out*env*0.35
def impact():
    t=t1(2.0); f=38+60*np.exp(-t*6); ph=2*np.pi*np.cumsum(f)/SR
    boom=np.sin(ph)*np.exp(-t*2.2)
    n=lp_fast(rng.standard_normal(len(t)),1800)*np.exp(-t*5)*0.25
    return (boom+n)*0.9
# --- harmony: Dm9 - Bbmaj7 - Fmaj7/A - C6 (2 bars each = 4s? use 1 bar = 2s each)
def mtof(m): return 440*2**((m-69)/12)
chords=[[50,53,57,60,64],[46,50,53,57,62],[45,48,53,57,60],[48,52,55,57,62]]
roots=[38,34,33,36]
def pad_note(m,dur):
    t=t1(dur); s=np.zeros_like(t)
    for det in (-0.08,0.0,0.08):
        ph=2*np.pi*mtof(m+det)*t+rng.uniform(0,6.28)
        s+=2/np.pi*np.arctan(np.tan(ph/2+1e-9))*0  # placeholder
        s+=((ph/(2*np.pi))%1*2-1)
    s=lp_fast(s,1400)
    a=np.minimum(1,t/0.35); r=np.minimum(1,(dur-t)/0.6); return s*a*np.clip(r,0,1)/3
bar=2*B*2  # 2 seconds per bar at 120bpm? 4 beats*0.5=2s
for b in range(int(DUR/2)):
    t0=b*2.0; ci=(b)%4
    for m in chords[ci]: add(pad_note(m+12,2.3),t0,0.05, pan=rng.uniform(-.5,.5))
    # bass: 8th notes from bar 2
    if 2<=b<20:
        for e in range(8):
            tt=t1(0.24); f=mtof(roots[ci]+ (12 if e%4==3 else 0))
            s=np.sin(2*np.pi*f*tt)+0.25*np.sin(4*np.pi*f*tt)
            s*=np.minimum(1,tt/0.005)*np.exp(-tt*6)
            add(s,t0+e*0.25,0.32 if e%2 else 0.42)
# pluck arp sparkle
arp=[74,77,81,84,81,77,76,72]
for b in range(2,20):
    for e in range(8):
        if (e+b)%3==0: continue
        tt=t1(0.4); m=arp[(e+b)%8]-(2 if b%4==1 else 0)
        s=np.sin(2*np.pi*mtof(m)*tt)*np.exp(-tt*9)
        add(s,b*2.0+e*0.25+0.125,0.06,pan=0.6 if e%2 else -0.6)
# drums
for beat in range(int(DUR/B)):
    t=beat*B
    if t>=40.0: break
    if t<4.0:
        if beat%2==0: add(lp_fast(K,300),t,0.35)
        continue
    add(K,t,0.85)
    add(hat(),t+B/2,0.5,pan=0.3)
    if beat%4 in (1,3): add(clap(),t,0.45,pan=-0.1)
    if beat%8==7: add(hat(True),t+B/2,0.35,pan=0.3)
    for s16 in (0.25,0.75):
        if t>=9: add(hat(),t+B*s16,0.18,pan=-0.4)
# FX
for tc in (4,9,14,20,25,31,36,40): add(whoosh(0.8),tc-0.6,1.0,pan=rng.uniform(-.3,.3))
for tc in (0.0,4.0,36.0,40.0): add(impact(),tc,0.8)
add(whoosh(3.5),0.5,0.6)  # riser into drop
# sidechain pump on pad/bass bed (simple global duck on kicks)
duck=np.ones(N)
for beat in range(8,80):
    i=int(beat*B*SR); d=np.minimum(1,np.arange(int(0.25*SR))/(0.25*SR))
    duck[i:i+len(d)]=np.minimum(duck[i:i+len(d)],0.55+0.45*d)
mix=np.stack([L*duck,R*duck],1)
# simple stereo reverb via convolution with decaying noise
ir_t=t1(1.8); ir=rng.standard_normal((len(ir_t),2))*np.exp(-ir_t*3.2)[:,None]*0.02
from numpy.fft import rfft, irfft
n=len(mix)+len(ir)
wet=np.stack([irfft(rfft(mix[:,c],n)*rfft(ir[:,c],n),n)[:len(mix)] for c in range(2)],1)
mix=mix+wet*0.6
# fade out end
f=np.ones(N); fo=int(2.0*SR); f[-fo:]=np.linspace(1,0,fo)**2; mix*=f[:,None]
mix/=np.max(np.abs(mix))*1.12
mix=np.tanh(mix*1.3)/np.tanh(1.3)
w=wave.open('assets/soundtrack.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32000).astype('<i2').tobytes()); w.close()
print('ok')
