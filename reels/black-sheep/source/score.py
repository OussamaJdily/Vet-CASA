import numpy as np,wave
R=48000;D=32.4;N=int(D*R);m=np.zeros((N,2));dr=np.zeros((N,2));rg=np.random.default_rng(5);BT=.6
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
u=T(12.);w=band(nz(12.),180,900)*(.5+.5*np.sin(6.283*.17*u+1))*np.minimum(1,u*3)*np.minimum(1,(12-u)*3);add(0,w,.05)
add(0,(np.sin(6.283*n(26)*u)+.6*np.sin(6.283*n(33)*u+.3*np.sin(u*2)))*np.minimum(1,u*2)*np.minimum(1,(8.5-u).clip(0)*4),.10)
add(0,thump(120,42,.7),.6);add(0,string(n(38),2.4),.5)
for t,k in((.6,45),(.9,46),(1.2,45),(3.0,38),(3.6,46),(3.9,45),(4.5,41),(5.1,40),(5.4,38)):add(t,string(n(k),2.),.32,.15)
for i in range(9):add(i*.145,thump(170,80,.07),.16,-.5);add(i*.145,band(nz(.05),900,4000)*np.exp(-T(.05)*70),.09,-.5)
for i in range(6):add(1.55+i*.05,click(1200+i*90),.13,.1+i*.12)
add(1.55,thump(140,38,.9),.75);add(1.55,string(n(32),2.2),.4)
for i in range(26):add(2.95+i*.09+rg.uniform(-.02,.02),thump(150+rg.uniform(-20,30),70,.08),.16*(1-i/32),.3+i*.02)
v=T(2.8);add(3.7,(np.sin(6.283*n(50)*v)+np.sin(6.283*n(57)*v)+.6*np.sin(6.283*n(53)*v))*(v/2.8)**2*np.minimum(1,(2.8-v)*4),.05)
for t in(6.5,7.1,7.6):add(t,thump(75,42,.3),.55);add(t+.17,thump(68,40,.3),.36)
add(7.74,pluck(n(86),1.2),.16);add(7.74,pluck(n(87),1.2),.10)
add(7.75,whoosh(1.1,250,5200,.93),.5);v=T(1.05);add(7.8,np.sin(6.283*np.cumsum(90+260*(v/1.05)**2)/R)*(v/1.05)**2,.12)
for i in range(24):add(7.8+(i/24)**.7*.95,band(nz(.04),2000,9000)*np.exp(-T(.04)*90),.12,rg.uniform(-.7,.7))
X=8.85;add(X,thump(210,34,1.3),1.05);add(X,band(nz(.5),90,2400)*np.exp(-T(.5)*12),.5)
for i,k in enumerate((26,38,45,50,53,57)):add(X+i*.012,string(n(k),2.6),.24,(-1)**i*.3)
add(X+.2,click(2000),.2);add(9.75,whoosh(.3,700,6000,.7),.16,.4);add(10.17,click(1500),.24)
add(10.6,whoosh(.35,300,2600,.6),.18,-.6);add(10.95,pop(520),.2,-.4)
add(11.86,whoosh(.72,220,5200,.8),.42);logo_(12.6)
groove(21,43,stops=(24,));groove(43,47,ck=0);groove(48,51)
for i in range(6):
    t=15+1.2*i;add(t-.16,whoosh(.42,300,4800,.5),.24,.3);add(t+.3,thump(150,60,.25),.3);add(t+.3,pluck(n((74,77,81,77,79,82)[i]),.8),.10,.1)
    for q in range(6):add(t+.55+q*.1,band(nz(.04),900,3500)*np.exp(-T(.04)*80),.05,.7)
add(22.05,whoosh(.5,250,4600,.5),.32)
for i,t in enumerate((22.45,23.4,24.6,25.5,26.6)):
    if i:add(t-.2,whoosh(.4,500,6500,.5),.26,-.2)
    add(t+.05,thump(155,52,.35),.5);add(t+.02,string(n((50,53,57,62,50)[i]),1.6),.3)
for i in range(18):add(26.9+i*.11,thump(170,90,.06),.10,.5-i*.05)
add(28.5,whoosh(.55,250,4500,.4),.34);logo_(28.97);typing(29.4);add(30.1,whoosh(.4,700,5000,.8),.1,-.4);finale(30.6)
L=int(.9*R);ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/R*7.5)[:,None];F=2**22;mix=m+dr*.35
wet=np.stack([np.fft.irfft(np.fft.rfft(mix[:,c],F)*np.fft.rfft(band(ir[:,c],280,5200),F),F)[:N] for c in(0,1)],1);out=m+dr+wet/np.abs(wet).max()*.14
out=np.tanh(out*1.15)/1.15;out*=np.minimum(1,(N-np.arange(N))/(.5*R))[:,None];out/=np.abs(out).max()/.85
w=wave.open('m.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
