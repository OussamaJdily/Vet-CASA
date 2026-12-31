import numpy as np,wave
R=48000;D=17;N=D*R;m=np.zeros((N,2));dr=np.zeros((N,2));rg=np.random.default_rng(5);BT=.5
def put(b,t,s,g=1,pan=0):
    i=int(max(0,t)*R);s=s[:max(0,N-i)];b[i:i+len(s),0]+=s*g*np.sqrt((1-pan)/2)*1.41;b[i:i+len(s),1]+=s*g*np.sqrt((1+pan)/2)*1.41
add=lambda t,s,g=1,p=0:put(m,t,s,g,p);dru=lambda t,s,g=1,p=0:put(dr,t,s,g,p)
T=lambda d:np.arange(int(d*R))/R
def band(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F,len(x))
nz=lambda d:rg.normal(size=int(d*R))
def click(b=2600):
    t=T(.05);return np.sin(6.283*b*t)*np.exp(-t*220)+band(nz(.05),1500,9000)*np.exp(-t*420)*.9
def whoosh(d,lo,hi,pk=.6):
    t=T(d);u=t/d;e=np.where(u<pk,(u/pk)**2.4,((1-u)/(1-pk))**1.6);return band(nz(d),lo,hi)*e
def kick(d=.34):
    t=T(d);f=48+130*np.exp(-t*38);return np.tanh(1.6*np.sin(6.283*np.cumsum(f)/R)*np.exp(-t*11))+click(3000)[:1].sum()*0*t
def thump(f0,f1,d):
    t=T(d);f=f1+(f0-f1)*np.exp(-t*26);return np.sin(6.283*np.cumsum(f)/R)*np.exp(-t*8)
def snap():
    t=T(.16);return band(nz(.16),900,6500)*(np.exp(-t*60)+.6*np.exp(-np.abs(t-.012)*300))*.9
def hat(o=0):
    d=.16 if o else .05;t=T(d);return band(nz(d),7000,15000)*np.exp(-t*(22 if o else 90))
def bass(f,d):
    t=T(d);e=np.minimum(1,t*250)*np.exp(-t*3.2)*np.minimum(1,(d-t)*60);return np.tanh(1.5*(np.sin(6.283*f*t)+.38*np.sin(12.566*f*t+.4)*np.exp(-t*7)+.14*np.sin(18.85*f*t)*np.exp(-t*12)))*e
def pluck(f,d=.6):
    t=T(d);return (np.sin(6.283*f*t)*np.exp(-t*8)+.4*np.sin(6.283*f*2.01*t)*np.exp(-t*14)+.3*np.sin(6.283*f*3.98*t)*np.exp(-t*30))*np.minimum(1,t*500)
def pop(f,d=.16):
    t=T(d);return np.sin(6.283*np.cumsum(f*(1+.7*np.exp(-t*70)))/R)*np.exp(-t*30)
n=lambda k:440*2**((k-69)/12)

def groove(b0,b1,stops=(),pr=(38,38,43,45),bass_g=.3,ck=1):
    ch=[(62,65,69,72),(62,65,69,72),(62,67,70,74),(61,64,69,72)]
    for b in range(b0,b1):
        if b in stops: continue
        t0=b*BT;k=int((b-b0)//2)%4
        if b%2==0:dru(t0,kick(),.62)
        else:dru(t0,snap(),.32,.05);dru(t0+.75*BT,kick(),.3)
        for q,a in((0,.05),(.25,.03),(.5,.09),(.75,.04)):dru(t0+q*BT,hat(q==.5 and b%4==3),a,.25)
        r=pr[k]
        for q,dv,o in(((0,.42,0),(.75,.2,12)) if b%2==0 else ((.25,.2,0),(.5,.4,-5))):add(t0+q*BT,bass(n(r+o),dv*1.6*BT),bass_g)
        if ck:
            for q in((.5,) if b%2==0 else (0,.75)):
                for i,x in enumerate(ch[k]):add(t0+q*BT+i*.004,pluck(n(x),.35),.05,-.3+i*.2)
def switch(t,g=1):add(t,click(1700),.5*g);add(t+.045,click(2600),.35*g);add(t,thump(130,55,.25),.45*g)
def keys(t,d,g=.035):
    for q in range(int(d/.07)):add(t+q*.07+rg.uniform(-.014,.014),click(rg.uniform(1300,2100)),g,-.3)
def hum(t,d,g=.05):
    u=T(d);add(t,(np.sin(6.283*100*u)+.5*np.sin(6.283*200*u)+.3*np.sin(6.283*300*u))*np.minimum(1,u*20)*np.minimum(1,(d-u)*20),g)
def finale(P):
    add(P-.045,click(1900),.34);add(P,click(2700),.55);add(P,thump(120,46,.6),.6)
    for i,k in enumerate((38,50,57,62,65,69,74,77)):add(P+i*.02,pluck(n(k),2.2),.17,(-1)**i*.3)
def typing(t):
    for i in range(4):add(t+i*.13,click(1500+i*160),.3,.2)
def logo_(LG):
    add(LG-.42,whoosh(.42,300,5200,.8),.36);add(LG,thump(170,42,.8),.85)
    for i in range(6):add(LG+.04+i*.05,pop(360+i*45),.12,(-1)**i*.3);add(LG+.04+i*.05,pluck(n((62,65,69,74,77,81)[i]),1.1),.12,(-1)**i*.3)
b=lambda k:k*BT

u=T(b(4)-.26);add(0,band(nz(len(u)/R),350,3800)[:len(u)]*(.55+.45*np.sin(6.283*5.6*u))*np.minimum(1,u*30),.10)
for i in range(10):add(i*.176,click(2100+(i%3)*250),.2,(-1)**i*.35);add(i*.176,thump(105,60,.12),.24)
for i in range(4):dru(i*BT,kick(),.45)
st=b(4)-.17;v=T(.3);add(st-.09,band(np.sign(np.sin(6.283*np.cumsum(900-1500*v)/R))*.4+nz(.3)[:len(v)]*.3,500,3800)*np.exp(-v*9),.16);add(st,thump(200,38,.95),1.);add(st,band(nz(.16),100,1800)*np.exp(-T(.16)*32),.5)
for i,k in enumerate((50,57,62,65,69)):add(b(4)+i*.012,pluck(n(k),1.3),.13,(-1)**i*.3)
groove(6,18);groove(18,22,ck=0);groove(23,31,stops=(26,))
for i,s in enumerate(list(range(6,18,2))+[18,19,20,21,22,27]):
    t=b(s);add(t-.17,whoosh(.26,400,5200,.6),.34);add(t,thump(165,55,.3),.5);add(t,click(2300),.3)
    if s<18:add(t,pluck(n((74,77,81,77,79,82)[i]),.9),.17,.1);add(t+.5*BT,pluck(n((69,74,77,74,74,77)[i]),.6),.09,.3)
    elif s<22:add(t,pluck(n((62,65,69,74)[s-18]),.7),.22);add(t,pluck(n((74,77,81,86)[s-18]),.6),.08)
logo_(b(22)+.12);typing(b(29));add(b(30),whoosh(.4,700,5000,.8),.1,-.4);finale(b(31))
L=int(.9*R);ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/R*7.5)[:,None];F=2**22;mix=m+dr*.35
wet=np.stack([np.fft.irfft(np.fft.rfft(mix[:,c],F)*np.fft.rfft(band(ir[:,c],280,5200),F),F)[:N] for c in(0,1)],1);out=m+dr+wet/np.abs(wet).max()*.14
out=np.tanh(out*1.15)/1.15;out*=np.minimum(1,(N-np.arange(N))/(.22*R))[:,None];out/=np.abs(out).max()/.85
w=wave.open('h17.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
