# Original soundtrack and interface sounds, synthesized from scratch and timed to events.json.
# Also builds the 15 s ad cut: python3 audio2.py
import json, numpy as np, wave
SR=48000; B=60/102; rng=np.random.default_rng(3)
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def hp(x,fc): return x-lp(x,fc)
def kick(): t=tt(.35); return np.sin(2*np.pi*(48*t+75*(1-np.exp(-t*30))/30))*np.exp(-t*11)
def hat(): t=tt(.05); return hp(rng.standard_normal(len(t)),7500)*np.exp(-t*85)
def snap(): t=tt(.18); return lp(hp(rng.standard_normal(len(t)),1500),6500)*np.exp(-t*28)
def pad(ns,d):
    t=tt(d); s=sum(np.sin(2*np.pi*hz(n)*(1+c)*t+rng.random()*6) for n in ns for c in (-.0025,0,.0025))
    return s*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.6)/len(ns)/3
def bass(n,d): t=tt(d); return (np.sin(2*np.pi*hz(n)*t)+.25*np.sin(4*np.pi*hz(n)*t))*np.minimum(1,t/.01)*np.exp(-t*2.3)
def pluck(n): t=tt(.7); return (np.sin(2*np.pi*hz(n)*t)+.3*np.sin(6*np.pi*hz(n)*t)*np.exp(-t*12))*np.exp(-t*7)*np.minimum(1,t/.004)
def whoosh():
    t=tt(.6); n=rng.standard_normal(len(t))
    return (lp(n,900)*(1-t/.6)+lp(hp(n,900),5000)*(t/.6))*np.sin(np.pi*t/.6)**3
def tap(): t=tt(.05); return np.sin(2*np.pi*(1100*t-4000*t*t))*np.exp(-t*110)
def keyc(): t=tt(.025); return (hp(rng.standard_normal(len(t)),3000)*.6+np.sin(2*np.pi*2300*t)*.4)*np.exp(-t*240)
chords=[[57,60,64,67,71],[53,57,60,64,67],[48,55,59,64,67],[55,59,62,64,69]]
def synth(D,events,path,drums=(2.8,None)):
    L=np.zeros(int(SR*D)); R=L.copy(); end=drums[1] or D-5
    def add(t,s,g,pan=0):
        i=max(0,int(t*SR))
        if i>=len(L): return
        s=s[:len(L)-i]; L[i:i+len(s)]+=s*g*(1-pan); R[i:i+len(s)]+=s*g*(1+pan)
    for k in range(int(D/(4*B))+1):
        c=chords[k%4]; s=k*4*B
        add(s,pad(c,4*B+.3),.15)
        for b,d in ((0,1.4),(1.75,.5),(2.5,1.2)):
            if drums[0]<=s+b*B<end: add(s+b*B,bass(c[0]-12,d*B),.27)
        for e in range(8):
            x=s+e*B/2
            if not drums[0]<=x<end: continue
            add(x+(B*.05 if e%2 else 0),hat(),.06 if e%2 else .04,.35 if e%2 else -.35)
            if e%2==0: add(x,kick(),.46)
            if e in (2,6): add(x,snap(),.15,.1)
        for i,(b,n) in enumerate(((0,4),(.75,3),(1.5,2),(2.5,4),(3,1))): add(s+b*B,pluck(c[n]+12),.075,(-.4,.4)[i%2])
    for kind,t in events:
        if kind=='cut' and t>0: add(t-.15,whoosh(),.2)
        elif kind=='tap': add(t,tap(),.28)
        elif kind=='key': add(t,keyc(),.12,rng.uniform(-.2,.2))
        elif kind=='chime':
            for i,n in enumerate((76,81,85,88)): add(t+i*.08,pluck(n),.2)
    add(0,whoosh(),.25); add(1.55,kick(),.8); add(1.55,pluck(81),.2)
    m=np.tanh(np.stack([L,R],1)*1.1); n=np.arange(len(L))
    m*=(np.minimum(1,n/(SR*.05))*np.minimum(1,(len(L)-n)/(SR*1.2)))[:,None]; m*=.89/np.abs(m).max()
    w=wave.open(path,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()

info=json.load(open('events.json')); ev=info['events']; S=info['scenes']
synth(info['dur'],ev,'music2.wav')
# ad cut: hook, the animation, size + bag, confirmation, Arabic dark, call to action
shop=S[3]; taps=[t for k,t in ev if k=='tap' and shop[0]<=t<shop[0]+shop[1]]
chime=next(t for k,t in ev if k=='chime')
parts=[(0,2.8),(S[1][0]+S[1][1]*.52,2.2),(taps[3]-.3,2.0),(chime-.6,2.0),(S[5][0]+S[5][1]*.62,2.2),(S[7][0]+.6,3.8)]
off=0; ev2=[]
for a,d in parts:
    ev2.append(['cut',off]); ev2+=[[k,t-a+off] for k,t in ev if k!='cut' and a<=t<a+d]; off+=d
synth(off,ev2,'music_ad.wav',(0,off-3.8))
json.dump(parts,open('adparts.json','w'))
