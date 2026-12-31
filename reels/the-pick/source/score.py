import numpy as np,wave
R=48000;D=11;N=int(D*R);m=np.zeros((N,2));dr=np.zeros((N,2));rg=np.random.default_rng(5);BT=.55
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

def string(f,d=1.8,br=.5):
    N_=int(R/f);buf=rg.uniform(-1,1,N_);out=np.zeros(int(d*R));
    for i in range(0,len(out),N_):
        out[i:i+N_]=buf[:len(out[i:i+N_])];buf=(.5+.0)*(buf+np.roll(buf,1))*.994
    return band(out,60,5200)*np.minimum(1,np.arange(len(out))/60)

def wood(f,g_=1):
    t=T(.22);return (np.sin(6.283*f*t)*np.exp(-t*34)+.5*np.sin(6.283*f*2.76*t)*np.exp(-t*60))*np.minimum(1,t*900)
def slide(f0,f1,d):
    t=T(d);f=f0*(f1/f0)**(t/d);return np.sin(6.283*np.cumsum(f)/R)*np.minimum(1,t*60)*np.minimum(1,(d-t)*30)
# low walking bass under the count, a plucked note for every point: left low, right high
for t,k in((.0,38),(.31,45),(.62,43),(.95,50),(1.27,41),(1.62,38),(2.28,45),(2.62,43),(2.95,50),(3.25,41),(3.62,38)):add(t,string(n(k),.9),.42,-.1)
for i,(t,s) in enumerate(((.62,0),(.95,1),(1.27,0),(1.62,1),(2.62,0),(2.95,1),(3.25,0),(3.62,1))):
    k=(65,74,64,77,65,74,68,81)[i];add(t+.03,string(n(k),.8),.34,-.55 if s==0 else .55);add(t+.03,wood(n(k+12)),.16,-.55 if s==0 else .55);add(t-.05,whoosh(.16,900,5200,.5),.09,-.4 if s==0 else .4)
for i in range(4):add(1.95+i*.08,wood(1500+i*60),.07,.4)
for t in(2.3,2.42):add(t,wood(700),.10)
# held breath: soft roll and a rising string while one eye peeks
v=T(.62);add(3.8,band(nz(.62),160,1400)*(v/.62)**2*(.6+.4*np.sin(6.283*17*v)),.16);add(3.8,(np.sin(6.283*n(69)*v)+np.sin(6.283*n(70)*v))*(v/.62)**2,.05)
add(3.98,slide(700,980,.12),.08,-.2)
# he looks
O=4.42;add(O,thump(150,46,.6),.7)
for i,k in enumerate((50,62,66,69,74,78,81)):add(O+i*.018,string(n(k),1.3),.24,(-1)**i*.35)
for i in range(5):add(O+.32+i*.098,pop(620+60*(i%2),.09),.13,.1)
for i,k in enumerate((74,78,81)):add(O+.33+i*.13,string(n(k),.5),.16,.3)
# the slow turn, and the tongue
add(5.2,whoosh(.18,500,3800,.5),.16,-.3);add(5.3,string(n(41),.7),.36);add(5.48,string(n(40),.7),.36)
v=T(.46);rs=np.tanh(4*np.sin(6.283*np.cumsum(62+16*np.sin(6.283*7*v)-18*v/.46)/R))*(.6+.4*np.sin(6.283*23*v));add(5.69,band(rs+.25*nz(.46),90,1900)*np.minimum(1,v*60)*np.minimum(1,(.46-v)*22),.30,-.35)
# back, stretch, leap, hug
add(6.27,whoosh(.18,500,4200,.5),.16,.2);add(6.4,slide(300,760,.17),.14);add(6.55,whoosh(.24,400,6000,.7),.34,.1)
H=6.74;add(H,thump(150,60,.35),.6,.2);add(H,band(nz(.12),300,2600)*np.exp(-T(.12)*30),.25,.3)
for i in range(4):add(H+.1+i*.155,slide(900+80*(i%2),1250+60*(i%2),.09),.05,.35)
for i,k in enumerate((62,66,69,74)):add(H+.05+i*.09,string(n(k),.9),.2,.2)
for i in range(10):add(6.62+i*.026,wood(260-i*10),.16,-.7)
# jump into the chair
J=7.42;add(J-.1,slide(260,190,.1),.12);add(J,slide(240,1050,.28),.16);add(J,whoosh(.5,250,5600,.8),.42)
X=7.92;add(X,thump(210,38,1.1),1.);add(X,band(nz(.4),90,2400)*np.exp(-T(.4)*14),.42)
for i,k in enumerate((38,50,57,62,66,69,74)):add(X+i*.012,string(n(k),2.2),.26,(-1)**i*.3);add(X+i*.03,pluck(n(k+12),1.2),.08,(-1)**i*.4)
add(8.1,whoosh(.22,900,6500,.7),.16,.4);add(8.36,click(1500),.24);keys(8.82,.72,.05)
for i in range(2):add(8.5+i*.1,pop(480+i*90),.14)
add(8.85,pop(560),.2);add(9.4,click(2000),.5);add(9.4,thump(130,55,.3),.45)
for i,k in enumerate((74,78,81,86)):add(9.42+i*.03,pluck(n(k),1.2),.12,.2)
for t,k in((8.47,43),(8.75,45),(9.02,50),(9.57,43),(9.85,45),(10.12,38)):add(t,string(n(k),1.2),.36)
for t in(8.47,9.02,9.57,10.12):dru(t,kick(),.45);dru(t+.275,snap(),.26)
add(10.4,wood(1100),.12);add(10.12,string(n(62),1.),.2,.2);add(10.12,string(n(66),1.),.2,-.2)
L=int(.9*R);ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/R*7.5)[:,None];F=2**22;mix=m+dr*.35
wet=np.stack([np.fft.irfft(np.fft.rfft(mix[:,c],F)*np.fft.rfft(band(ir[:,c],280,5200),F),F)[:N] for c in(0,1)],1);out=m+dr+wet/np.abs(wet).max()*.14
out=np.tanh(out*1.15)/1.15;out*=np.minimum(1,(N-np.arange(N))/(.5*R))[:,None];out/=np.abs(out).max()/.85
w=wave.open('m.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
