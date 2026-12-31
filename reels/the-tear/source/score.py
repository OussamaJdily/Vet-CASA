# all sound made here from noise and sines. paper, silence, drop
import numpy as np,scipy.io.wavfile as w
from scipy.signal import butter,sosfilt,fftconvolve
R=48000;D=17.0;N=int(R*D);rng=np.random.default_rng(4);L=np.zeros(N+R*3);Q=L.copy();DR=L.copy();SD=L.copy()
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'band',fs=R,output='sos'),x)
def lp(x,a,o=2):return sosfilt(butter(o,a,'low',fs=R,output='sos'),x)
def hp(x,a,o=2):return sosfilt(butter(o,a,'high',fs=R,output='sos'),x)
nz=lambda d:rng.standard_normal(int(d*R))
def put(x,t,g=1,p=0,wet=0,bus=None):
    i=int(t*R)
    if i<0:x=x[-i:];i=0
    n=min(len(x),len(L)-i);x=x[:n]*g
    if bus is not None:bus[i:i+n]+=x
    else:L[i:i+n]+=x*np.sqrt((1-p)/2)*1.41;Q[i:i+n]+=x*np.sqrt((1+p)/2)*1.41
    DR[i:i+n]+=x*wet
def rip(d,dens,lo=500,hi=9000):
    n=int(d*R);t=np.arange(n)/R;env=np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)
    imp=np.zeros(n);k=int(d*dens);ix=rng.integers(0,n,k);imp[ix]=rng.standard_normal(k)*rng.random(k)**2*9
    kr=np.exp(-np.arange(500)/70)*rng.standard_normal(500);cr=fftconvolve(imp,kr)[:n]
    am=np.interp(t,np.arange(0,d+.02,.011),rng.random(len(np.arange(0,d+.02,.011)))**1.6)
    return hp(bp(cr*.5+rng.standard_normal(n)*am*1.3,lo,hi),300)*env
def thud(f0=120,f1=46,d=.4,k=9):t=np.arange(int(d*R))/R;return np.sin(2*np.pi*(f1*t+(f0-f1)*(1-np.exp(-t*28))/28))*np.exp(-t*k)
def whoosh(d,a,b,pk=.5):
    n=int(d*R);t=np.arange(n)/n;x=nz(d);o=np.zeros(n);B=16
    for i in range(B):
        f=a*(b/a)**(i/(B-1));o+=bp(x,f*.85,min(f*1.2,20000),1)*np.exp(-((t-i/(B-1))*7)**2)
    return o*np.where(t<pk,(t/pk)**2,((1-t)/(1-pk))**1.5)
# the tear, in three pulls like on the picture
for a,b,g in[(0,.28,.5),(.28,.85,.95),(.86,1.12,.42),(1.12,1.75,1.0),(1.76,2.02,.42),(2.02,2.65,1.05)]:put(rip(b-a+.04,2600 if g>.6 else 700),a,.17*g,.15*np.sin(a*5),.12)
for a in(.3,1.13,2.03):put(thud(90,50,.25,16),a,.20);put(rip(.07,7000,900,12000),a,.3)
put(whoosh(.7,900,250,.3),2.6,.10,.1,.2)                              # the strip falls
t=np.arange(int(1.5*R))/R;put(np.sin(2*np.pi*41*t)*np.sin(np.pi*t/1.5)**2*.16,2.75) # held breath
for a in(3.12,3.24):put(bp(nz(.03),1800,4200)*np.exp(-np.arange(int(.03*R))/260),a,.20,.1,.3)  # blink
for i in range(8):put(bp(nz(.05),700,3500)*np.exp(-np.arange(int(.05*R))/420),3.45+i*.022,.26,-.4 if i%2 else .4,.2)   # claws land
put(thud(100,55,.3,12),3.47,.4)
put(rip(.42,5200),4.05,.27,-.2,.2);put(whoosh(.52,200,3500,.95),4.06,.32,0,.2)
put(rip(.5,7000),4.57,.34,.2,.3)
# the beat: .51 s, down beat on the big opening
B=.51;T0=4.58;sc=np.ones(N+R*3);END=15.81
def kick():t=np.arange(int(.38*R))/R;return np.tanh(2.2*np.sin(2*np.pi*(45*t+150*(1-np.exp(-t*32))/32))*np.exp(-t*8))*.62+hp(nz(.38),3500)*np.exp(-t*420)*.18
def clap():
    n=int(.22*R);t=np.arange(n)/R;e=sum(np.exp(-np.maximum(t-o,0)*(260 if o<.02 else 26))*(t>=o) for o in(0,.009,.019,.027));return bp(rng.standard_normal(n),900,6500)*e*.3
hat=lambda o=0:hp(nz(.16),7800)*np.exp(-np.arange(int(.16*R))/(3200 if o else 780))
def bass(f,d):
    t=np.arange(int(d*R))/R;x=np.tanh(2.6*np.sin(2*np.pi*f*t)+.7*np.sin(4*np.pi*f*t+.4));x+=.35*lp(np.sign(np.sin(2*np.pi*f*2*t))*1.,650);return x*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.03)*np.exp(-t*.7)
KP=[0,1.5,2,3.25,4,5.5,6,7];k=0
while T0+k*B<END:
    a=T0+k*B
    if k%8 in(0,3,4,6) or k%8==7 and k%16>8:
        put(kick(),a,.62);i=int(a*R);e=1-.62*np.exp(-np.arange(int(.3*R))/R*13);sc[i:i+len(e)]*=e
    if k%4==2:put(clap(),a,.95,0,.35)
    if a>7:
        for h in(0,.25,.5,.75):
            if a+h*B<END:put(hat(h==.5),a+h*B,(.09,.045,.10,.05)[int(h*4)],.25 if h in(.25,.75) else -.1)
    k+=1
# E minor, low and simple
for a,f,d in[(0,41.2,1.9),(2,41.2,.7),(3,49,.9),(4,36.7,1.9),(6,36.7,.7),(7,46.2,.9)]:
    for r in range(3):
        s=T0+(a+r*8)*B
        if s<END:put(bass(f,min(d*B,END-s)),s,.27,bus=SD)
def pluck(f,d=.5):t=np.arange(int(d*R))/R;return(np.sin(2*np.pi*f*t+1.9*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*16)))*np.exp(-t*8)*np.minimum(1,t/.003)
E_=[329.6,392,493.9,587.3,659.3,493.9,392,587.3]
for i in range(int((END-7.13)/(B/2))):
    s=7.13+i*B/2
    if i%8 in(0,3,5,6):put(pluck(E_[(i*3)%8]*(1 if i%16<8 else .891)),s,.075,.45*np.sin(i*1.7),.4)
def pad(fs,d):t=np.arange(int(d*R))/R;return sum(lp(np.sin(2*np.pi*f*t+k)+.4*np.sin(2*np.pi*f*2.003*t),2200) for k,f in enumerate(fs))*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.5)
put(pad([164.8,196,246.9],4.4),4.58,.045,0,.5,bus=SD);put(pad([146.8,185,220],4.3),8.66,.04,0,.5,bus=SD);put(pad([164.8,196,246.9,329.6],4.2),12.74,.045,0,.5,bus=SD)
# the phone
put(whoosh(.5,2500,500,.25),5.36,.12,0,.2)
sp=5.72
for i in range(6):q=5.78+1.3*(1-(1-i/6)**.7);put(whoosh(.2,500,2600+i*200,.5),q-.1,.20+.02*i,(-1)**i*.5,.15)
put(whoosh(.55,300,5000,.95),6.6,.26,0,.2);put(thud(170,52,.4,10),7.13,.55);put(bp(nz(.05),500,2600)*np.exp(-np.arange(int(.05*R))/500),7.13,.55,0,.3)
put(bp(nz(.05),500,1800)*np.exp(-np.arange(int(.05*R))/600),7.37,.4,.1,.3)   # wolf lands in the logo
for i in range(6):put(pluck([659,740,880,988,1175,1319][i],.18),7.42+i*.05,.05,(i-3)*.12,.3)
for i in range(5):put(whoosh(.3,3000,700,.35),9.17+i*1.02-.02,.13,.3,.1);put(bp(nz(.02),2000,7000)*np.exp(-np.arange(int(.02*R))/160),9.17+i*1.02,.25,0,.1)
ck=lambda:bp(nz(.03),1500,6500)*np.exp(-np.arange(int(.03*R))/150)
for a,g in((15.29,.8),(15.37,.35)):put(ck(),a,g,.1,.25)
put(pluck(659.3,1.2),15.31,.13,-.2,.6);put(pluck(987.8,1.2),15.40,.11,.2,.6);put(pad([164.8,246.9,329.6],1.6),15.35,.05,0,.6)
put(thud(80,41.2,1.2,3),15.81,.45,0,.2)
L+=SD*sc;Q+=SD*sc
ir=np.stack([rng.standard_normal(int(1.3*R))*np.exp(-np.arange(int(1.3*R))/R*4.6) for _ in range(2)]);
for b,i in((L,0),(Q,1)):b+=hp(fftconvolve(DR,ir[i])[:len(b)],250)*.035
o=np.stack([L,Q],1)[:N];o=np.tanh(o*1.25);fo=int(.35*R);o[-fo:]*=np.linspace(1,0,fo)[:,None]**1.3;o/=abs(o).max()*1.06
w.write('t17.wav',R,(o*32767).astype(np.int16))
for i in range(0,34):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
