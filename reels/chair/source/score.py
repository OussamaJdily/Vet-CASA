import numpy as np,wave
R=48000;D=17;N=D*R;m=np.zeros((N,2));dr=np.zeros((N,2));rg=np.random.default_rng(5);BT=17/30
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
# hook: an empty room. a chair creaks, a clock ticks
t=T(2.2);add(0,band(nz(2.2),80,700)*.5*np.minimum(1,(2.0-t).clip(0)*8),.05)
for i in range(4):add(i*BT,click(1900 if i%2 else 2500),.2,.15*(-1)**i)
def creak(d,f):
    t=T(d);p=np.sin(6.283*np.cumsum(f*(1+.25*np.sin(3.14*t/d)))/R*1);tr=(np.sin(6.283*np.cumsum(38+30*t/d)/R)>.6)*1.;return band(p*tr+.3*tr*nz(d)[:len(t)],300,3200)*np.sin(3.14*t/d)
add(.28,creak(.42,520),.13,-.25);add(1.02,creak(.34,430),.10,-.25)
LAND=3.5*BT;add(LAND-.38,whoosh(.4,250,3400,.94),.42);add(LAND,thump(180,42,.75),.95);add(LAND,band(nz(.14),100,1600)*np.exp(-T(.14)*36),.5);add(LAND+.08,creak(.2,600),.08,-.2)
add(LAND+.24,pop(1200,.1),.14);add(4.45*BT,whoosh(.26,700,6000,.7),.15,.5);add(4.45*BT+.24,whoosh(.18,1200,7000,.6),.10);add(4.45*BT+.42,click(1500),.24,.1)
add(2.75,whoosh(.6,600,4500,.85),.13,.4)
# groove from the first site to the end
G=6*BT;pr=[38,38,43,45];ch=[(62,66,69,73),(62,66,69,73),(62,67,71,74),(61,64,69,73)]
b=6
while b<30:
    t0=b*BT;k=int((b-6)//2)%4;stop=22<=b<23;last=b>=28
    if not stop and not last:
        dru(t0,kick(),.62 if b%2==0 else .0)
        if b%2==1:dru(t0,snap(),.34,.05);dru(t0+.75*BT,kick(),.34)
        else:dru(t0+.5*BT,kick(),.0)
        for h,a in((0,.05),(.25,.035),(.5,.09),(.75,.045)):dru(t0+h*BT+(.012 if h in(.25,.75) else 0),hat(h==.5 and b%4==3),a,.25)
        r=pr[k]
        for q,dv,o in(((0,.42,0),(.75,.2,12)) if b%2==0 else ((.25,.2,0),(.5,.4,7))):add(t0+q*BT,bass(n(r+o-(12 if o==7 else 0)),dv*1.6*BT),.30)
        c=ch[k]
        for q in((.5,) if b%2==0 else (0,.75)):
            for i,x in enumerate(c):add(t0+q*BT+i*.004,pluck(n(x),.35),.055,-.3+i*.2)
    b+=1
mel=[74,78,81,78,76,73]
for i in range(6):
    s=G+2*i*BT
    if i==0 or i==3:add(s-.045,click(1900),.28);add(s,click(2700),.45);add(s-.02,whoosh(.42,300,4500,.35),.26)
    elif i in(1,4):add(s-.2,whoosh(.42,350,5200,.5),.34);add(s+.12,thump(150,60,.28),.32,-.2)
    else:add(s-.2,whoosh(.44,500,6500,.5),.32,.1);add(s+.12,creak(.16,560),.06,-.3)
    add(s,pluck(n(mel[i]),.9),.17,.1);add(s+.5*BT,pluck(n(mel[i]+(-5 if i%2 else 7)),.7),.09,.3)
    for q in range(9):add(s+.42+q*.062+rg.uniform(-.012,.012),click(rg.uniform(1300,2100)),.035,-.35)
for i in range(4):
    s=(18+i)*BT;add(s-(.2 if i==0 else .06),whoosh(.34,350,5000,.5),.26,(-1)**i*.35);add(s+.07,thump(130+30*i,62,.3),.42);add(s+.02,pluck(n((62,66,69,74)[i]),.9),.2);add(s+.02,pluck(n((74,78,81,86)[i]),.7),.08)
LG=23*BT;add(LG-.62,whoosh(.6,300,5200,.8),.36);add(LG,thump(170,42,.8),.85)
for i in range(6):add(LG+.04+i*.05,pop(360+i*45),.12,(-.1,.2,-.3,.4,-.5,-.6)[i]);add(LG+.04+i*.05,pluck(n((62,66,69,74,78,81)[i]),1.1),.12,(-1)**i*.3)
for i in range(6):add(LG+.52+i*.04,click(2100+i*90),.09,-.3+i*.12)
C=26*BT;add(C-.045,click(1900),.28);add(C,click(2700),.42);add(C-.02,whoosh(.45,250,4500,.35),.28);add(C+.3,whoosh(.3,300,3000,.6),.16);add(C+.62,whoosh(.45,700,5000,.8),.10,.4)
P=28*BT;add(P-.045,click(1900),.34);add(P,click(2700),.55);add(P,thump(120,46,.6),.6)
for i,k in enumerate((38,50,57,62,66,69,74,78)):add(P+i*.02,pluck(n(k),2.2)*1.0,.17,(-1)**i*.3)
t=T(1.13);add(P,sum(np.sin(6.283*n(k)*(1+d)*t) for k in(50,57,62,66) for d in(-.002,.002))*np.minimum(1,t/.1)*np.exp(-t*1.6),.035)
L=int(.9*R);ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/R*7.5)[:,None];F=2**21;mix=m+dr*.35
wet=np.stack([np.fft.irfft(np.fft.rfft(mix[:,c],F)*np.fft.rfft(band(ir[:,c],280,5200),F),F)[:N] for c in(0,1)],1);out=m+dr+wet/np.abs(wet).max()*.14
out=np.tanh(out*1.15)/1.15;out*=np.minimum(1,(N-np.arange(N))/(.22*R))[:,None];out/=np.abs(out).max()/.85
w=wave.open('h.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
