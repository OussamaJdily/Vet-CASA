import numpy as np,wave
R=48000;D=34;N=D*R;m=np.zeros((N,2));dr=np.zeros((N,2));rg=np.random.default_rng(5);BT=34/60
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

switch(0,.8);hum(0,1.02,.05);hum(1.07,b(6)-1.12,.05);switch(1.02,.4);switch(1.12,.4)
for i in range(6):add(b(i),click(2400 if i%2==0 else 1800),.16,.2*(-1)**i)
u=T(b(14));add(0,(np.sin(6.283*n(26)*u)+.5*np.sin(6.283*n(33)*u))*np.minimum(1,u/2)*np.minimum(1,(b(14)-.15-u).clip(0)*8),.10)
for i in range(4):add(b(2.5)+i*.05,pluck(n(62+[0,3,7,10][i]),1.4),.1,-.3+.2*i)
switch(b(6)-.05,.9)
for t,d in((b(6.1),1.2),(b(9),.45),(b(11.5),.85)):switch(t-.02,.5);add(t,whoosh(d,180,1600,.5),.34)
for i in range(3):add(b(6.5+i*.55),pluck(n((62,65,69)[i]),1.),.12,.4-.4*i)
add(b(9.75),thump(110,40,.8),.7);add(b(9.75),pluck(n(56),1.6),.2);add(b(9.75),pluck(n(62),1.6),.12)
for i in range(3):add(b(11.8+i*.36),thump(95-10*i,44,.4),.4)
switch(b(13.7),.6);G=b(14);switch(G,1);add(G+.1,click(1800),.3);add(G+.13,thump(190,40,.9),.95);add(G+.13,band(nz(.14),100,1600)*np.exp(-T(.14)*36),.5)
for i,k in enumerate((50,57,62,65,69,74)):add(G+.13+i*.012,pluck(n(k),2.),.15,(-1)**i*.3)
add(b(15.4),whoosh(.3,700,6000,.7),.18,.4);add(b(15.4)+.42,click(1500),.25)
groove(16,38);groove(38,48,ck=0);groove(50,57)
add(b(18.4),whoosh(.55,300,4200,.6),.3)
for i in range(6):
    t=b(20+3*i);switch(t,.85);add(t-.2,whoosh(.42,300,5000,.5),.3,(-1)**i*.3);keys(t+.4,1.);add(t,pluck(n((74,77,81,77,79,82)[i]),.9),.16,.1)
for i in range(4):
    t=b(38+1.5*i);switch(t,.8);add(t,pluck(n((62,65,69,74)[i]),.9),.22);add(t,pluck(n((74,77,81,86)[i]),.7),.08)
switch(b(44),1);add(b(44),thump(150,45,.7),.6)
add(b(48)-.02,whoosh(.45,250,4500,.35),.36);logo_(b(49));add(b(52)+.2,whoosh(.35,300,3000,.6),.2);typing(b(54));add(b(56),whoosh(.4,700,5000,.8),.1,-.4);finale(b(57))
L=int(.9*R);ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/R*7.5)[:,None];F=2**22;mix=m+dr*.35
wet=np.stack([np.fft.irfft(np.fft.rfft(mix[:,c],F)*np.fft.rfft(band(ir[:,c],280,5200),F),F)[:N] for c in(0,1)],1);out=m+dr+wet/np.abs(wet).max()*.14
out=np.tanh(out*1.15)/1.15;out*=np.minimum(1,(N-np.arange(N))/(.22*R))[:,None];out/=np.abs(out).max()/.85
w=wave.open('h34.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
