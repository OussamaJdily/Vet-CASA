import numpy as np,wave
R=48000;D=17;N=int(D*R);m=np.zeros((N,2));dr=np.zeros((N,2));rg=np.random.default_rng(5);BT=.66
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
def string(f,d=1.8,br=.5):
    N_=int(R/f);buf=rg.uniform(-1,1,N_);out=np.zeros(int(d*R));
    for i in range(0,len(out),N_):
        out[i:i+N_]=buf[:len(out[i:i+N_])];buf=(.5+.0)*(buf+np.roll(buf,1))*.994
    return band(out,60,5200)*np.minimum(1,np.arange(len(out))/60)

u=T(6.2);add(0,band(nz(6.2),180,900)*(.5+.5*np.sin(6.283*.25*u+1))*np.minimum(1,(6.2-u)*3),.05)
add(0,(np.sin(6.283*n(26)*u)+.6*np.sin(6.283*n(33)*u))*np.minimum(1,(4.4-u).clip(0)*4),.10)
add(0,thump(120,42,.7),.7);add(0,string(n(38),2.),.5)
T1=.55
for i in range(6):add(T1+i*.05,click(1200+i*90),.13,.1+i*.12)
add(T1,thump(140,38,.9),.75);add(T1,string(n(32),1.8),.4)
for t,k in((1.4,46),(1.75,45),(2.2,41),(2.6,40),(2.95,38)):add(t,string(n(k),1.8),.34,.15)
for i in range(24):add(1.55+i*.05,thump(150+rg.uniform(-20,30),70,.07),.15*(1-i/30),.3+i*.02)
v=T(1.7);add(1.5,(np.sin(6.283*n(50)*v)+np.sin(6.283*n(57)*v)+.6*np.sin(6.283*n(53)*v))*(v/1.7)**2*np.minimum(1,(1.7-v)*4),.05)
for t in(3.05,3.5):add(t,thump(75,42,.3),.6);add(t+.15,thump(68,40,.3),.4)
add(3.8,pluck(n(86),1.),.16);add(3.8,pluck(n(87),1.),.10)
add(3.72,whoosh(.92,250,5200,.93),.5);v=T(.88);add(3.74,np.sin(6.283*np.cumsum(90+260*(v/.88)**2)/R)*(v/.88)**2,.12)
for i in range(20):add(3.8+(i/20)**.7*.78,band(nz(.04),2000,9000)*np.exp(-T(.04)*90),.12,rg.uniform(-.7,.7))
X=4.62;add(X,thump(210,34,1.2),1.05);add(X,band(nz(.5),90,2400)*np.exp(-T(.5)*12),.5)
for i,k in enumerate((26,38,45,50,53,57)):add(X+i*.012,string(n(k),2.2),.24,(-1)**i*.3)
add(5.37,whoosh(.3,700,6000,.7),.16,.4);add(5.72,click(1500),.24)
add(5.93,whoosh(.65,220,5200,.8),.42);logo_(6.6)
groove(10,21,stops=(11,));groove(22,24)
for i in range(6):
    t=7.92+.66*i;add(t-.15,whoosh(.34,300,4800,.5),.24,.3);add(t+.2,thump(150,60,.22),.3);add(t+.2,pluck(n((74,77,81,77,79,82)[i]),.7),.11,.1)
add(11.73,whoosh(.42,250,4600,.5),.32)
for i,t in enumerate((11.98,12.5,13.,13.5)):
    if i:add(t-.16,whoosh(.32,500,6500,.5),.26,-.2)
    add(t+.03,thump(155,52,.3),.5);add(t+.02,string(n((50,53,57,62)[i]),1.3),.3)
add(13.98,whoosh(.5,250,4500,.4),.34);logo_(14.45);typing(14.9);add(15.4,whoosh(.36,700,5000,.8),.1,-.4);finale(15.84)
L=int(.9*R);ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/R*7.5)[:,None];F=2**22;mix=m+dr*.35
wet=np.stack([np.fft.irfft(np.fft.rfft(mix[:,c],F)*np.fft.rfft(band(ir[:,c],280,5200),F),F)[:N] for c in(0,1)],1);out=m+dr+wet/np.abs(wet).max()*.14
out=np.tanh(out*1.15)/1.15;out*=np.minimum(1,(N-np.arange(N))/(.5*R))[:,None];out/=np.abs(out).max()/.85
w=wave.open('m.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
