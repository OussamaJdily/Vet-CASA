import numpy as np,wave
R=48000;N=int(7*R);m=np.zeros((N,2));rg=np.random.default_rng(3)
def add(t,s,g=1,pan=0):
    i=int(t*R);s=s[:max(0,N-i)];m[i:i+len(s),0]+=s*g*np.sqrt((1-pan)/2)*1.41;m[i:i+len(s),1]+=s*g*np.sqrt((1+pan)/2)*1.41
T=lambda d:np.arange(int(d*R))/R
def band(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F,len(x))
def click(b=2600):
    t=T(.05);return (np.sin(6.283*b*t)*np.exp(-t*220)+band(rg.normal(size=len(t)),1500,9000)*np.exp(-t*420)*.9)
def dbl(t,g):add(t-.045,click(1900),g*.6);add(t,click(2700),g)
def whoosh(d,lo,hi,pk=.7):
    t=T(d);u=t/d;e=np.where(u<pk,(u/pk)**2.4,((1-u)/(1-pk))**1.6);return band(rg.normal(size=len(t)),lo,hi)*e
def thump(f0=120,f1=46,d=.5):
    t=T(d);f=f1+(f0-f1)*np.exp(-t*28);return np.sin(6.283*np.cumsum(f)/R)*np.exp(-t*9)
def pop(f,d=.16):
    t=T(d);return np.sin(6.283*np.cumsum(f*(1+.7*np.exp(-t*70)))/R)*np.exp(-t*30)
def mar(f,d=1.4):
    t=T(d);return (np.sin(6.283*f*t)*np.exp(-t*5)+.35*np.sin(6.283*f*3.98*t)*np.exp(-t*22)+.12*np.sin(6.283*f*2*t)*np.exp(-t*9))*np.minimum(1,t*400)
n=lambda k:440*2**((k-69)/12)
add(.02,whoosh(.55,500,3800,.45),.10,.4)
dbl(.72,.42);add(.72,thump(90,42,.6),.6);add(.70,whoosh(.62,150,2600,.45),.34)
add(.98,whoosh(.42,900,7000,.85),.12)
t=T(.42);add(.98,np.sin(6.283*np.cumsum(180+520*(t/.42)**2)/R)*np.sin(3.14*t/.42)**1.2,.07)
add(1.44,pop(900),.22)
for i,(k,p) in enumerate(((62,-.1),(66,.2),(69,-.3),(74,.4),(76,-.5),(78,-.6))):add(1.47+i*.055,mar(n(k),.8),.17,p);add(1.47+i*.055,pop(340+i*40),.13,p)
add(2.06,whoosh(.38,250,3200,.93),.36);add(2.42,thump(170,44,.7),1.0);add(2.42,band(rg.normal(size=int(.12*R)),100,1500)*np.exp(-T(.12)*40),.5)
for i in range(4):add(2.47+i*.045,pop(260-i*18),.10,-.2-i*.2)
add(2.62,pop(1250,.1),.16);add(2.68,click(1300),.2,-.2)
add(2.84,whoosh(.3,700,6000,.7),.16,.6);add(3.02,thump(210,90,.2),.3,.2);add(3.1,whoosh(.2,1200,7000,.6),.1);add(3.27,click(1500),.28,.2)
for i in range(3):add(3.38+i*.04,click(1000+i*180),.13,.1)
add(3.4,whoosh(.55,600,4500,.8),.13,-.4)
dbl(3.98,.5);add(3.98,thump(110,55,.35),.45)
# the sting: D major, wide and warm
for i,k in enumerate((50,57,62,66,69,74,78)):add(4.0+i*.028,mar(n(k),2.6)*1.0,.2,(-1)**i*.35)
t=T(2.9);e=np.minimum(1,t/.25)*np.exp(-t*1.0);pad=sum(np.sin(6.283*n(k)*(1+dt)*t) for k in(50,57,62,66) for dt in(-.002,.002))*e;add(4.0,pad,.028)
for i in range(6):add(4.23+i*.05,click(2100+i*90),.12,-.3+i*.12)
add(4.72,mar(n(81),1.5),.09,.3)
# room
L=int(1.1*R);ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/R*6)[:,None];F=2**19
wet=np.stack([np.fft.irfft(np.fft.rfft(m[:,c],F)*np.fft.rfft(band(ir[:,c],250,5000),F),F)[:N] for c in(0,1)],1);m+=wet/np.abs(wet).max()*.16
m*=np.minimum(1,(N-np.arange(N))/(.5*R))[:,None];m/=np.abs(m).max()/.8
w=wave.open('score.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
