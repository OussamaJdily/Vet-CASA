# Original soundtrack: soft 96 bpm groove with transitions and clicks, synthesized from scratch.
import numpy as np, wave
SR=48000; D=36.5; B=60/96
L=np.zeros(int(SR*D)); R=np.zeros_like(L); rng=np.random.default_rng(7)
def add(t,s,g=1,pan=0):
    i=int(t*SR)
    if i>=len(L): return
    s=s[:len(L)-i]; L[i:i+len(s)]+=s*g*(1-pan); R[i:i+len(s)]+=s*g*(1+pan)
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def hp(x,fc): return x-lp(x,fc)
def kick():
    t=tt(.35); return np.sin(2*np.pi*(48*t+70*(1-np.exp(-t*30))/30))*np.exp(-t*11)
def hat(d=.05): t=tt(d); return hp(rng.standard_normal(len(t)),7000)*np.exp(-t*80)
def snap(): t=tt(.18); return lp(hp(rng.standard_normal(len(t)),1500),6000)*np.exp(-t*28)
def pad(notes,d):
    t=tt(d); s=sum(np.sin(2*np.pi*hz(n)*(1+c)*t+rng.random()*6) for n in notes for c in (-.0025,0,.0025))
    env=np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6); return s*env/len(notes)/3
def bass(n,d): t=tt(d); return (np.sin(2*np.pi*hz(n)*t)+.25*np.sin(4*np.pi*hz(n)*t))*np.minimum(1,t/.01)*np.exp(-t*2.2)
def pluck(n): t=tt(.7); return (np.sin(2*np.pi*hz(n)*t)+.3*np.sin(6*np.pi*hz(n)*t)*np.exp(-t*12))*np.exp(-t*7)*np.minimum(1,t/.004)
chords=[[57,60,64,67,71],[53,57,60,64,67],[48,55,59,64,67],[55,59,62,64,69]]
bar=4*B
for k in range(int(D/bar)+1):
    c=chords[k%4]; s=k*bar
    add(s,pad(c,bar+.3),.16)
    groove = s>=2.4 and s<32
    if groove:
        for b,d in ((0,1.4),(1.75,.5),(2.5,1.2)): add(s+b*B,bass(c[0]-12,d*B),.30)
        for b in (0,2,2.5): add(s+b*B,kick(),.55)
        for b in (1,3): add(s+b*B,snap(),.16,.1)
        for e in range(8): add(s+e*B/2+(B*.06 if e%2 else 0),hat(),.07 if e%2 else .045,.35 if e%2 else -.35)
    if s>=2.4:
        for i,(b,n) in enumerate(((0,4),(.75,3),(1.5,2),(2.5,4),(3,1))): add(s+b*B,pluck(c[n]+12),.085,(-.4,.4)[i%2])
def whoosh():
    t=tt(.75); n=rng.standard_normal(len(t)); e=np.sin(np.pi*t/.75)**3
    return (lp(n,900)*(1-t/.75)+lp(hp(n,900),5000)*(t/.75))*e
for x in (2.6,10.0,15.4,20.0,27.0,32.2): add(x-.15,whoosh(),.22)
def click(): t=tt(.03); return (hp(rng.standard_normal(len(t)),2500)*.6+np.sin(2*np.pi*1900*t))*np.exp(-t*220)
for x in (15.4+1.3,15.4+2.6,20+1.1,20+2.7,20+4.6): add(x,click(),.3)
for i,n in enumerate((76,81,88)): add(20+4.65+i*.07,pluck(n),.12)
add(32.3,pad([48,55,60,64,67,74],4.2),.2)
m=np.stack([L,R],1); m=np.tanh(m*1.1)
f=np.minimum(1,np.arange(len(L))/(SR*.3))*np.minimum(1,(len(L)-np.arange(len(L)))/(SR*1.6))
m=m*f[:,None]; m*=.89/np.abs(m).max()
w=wave.open('music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
