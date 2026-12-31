# bright, fast, 120. everything synthesised here
import numpy as np,scipy.io.wavfile as w
from scipy.signal import butter,sosfilt,fftconvolve
R=48000;D=21.0;M=int(R*(D+3));N=int(R*D);rng=np.random.default_rng(12);L=np.zeros(M);Q=np.zeros(M);DR=np.zeros(M);BU=np.zeros((M,2));sc=np.ones(M)
f_=lambda x,a,ty,o=2:sosfilt(butter(o,a,ty,fs=R,output='sos'),x);bp=lambda x,a,b,o=2:f_(x,[a,b],'band',o);lp=lambda x,a:f_(x,a,'low');hp=lambda x,a:f_(x,a,'high');nz=lambda d:rng.standard_normal(int(d*R));T=lambda d:np.arange(int(d*R))/R;midi=lambda n:440*2**((n-69)/12)
def put(x,t,g=1,p=0,wet=0,duck=0):
    i=int(t*R)
    if i<0:x=x[-i:];i=0
    n=min(len(x),M-i);x=x[:n]*g;l,r=x*np.sqrt((1-p)/2)*1.41,x*np.sqrt((1+p)/2)*1.41
    if duck:BU[i:i+n,0]+=l;BU[i:i+n,1]+=r
    else:L[i:i+n]+=l;Q[i:i+n]+=r
    DR[i:i+n]+=x*wet
def whoosh(d,a,b,pk=.5):
    n=int(d*R);t=np.arange(n)/n;x=nz(d);o=sum(bp(x,a*(b/a)**(i/15)*.85,min(a*(b/a)**(i/15)*1.2,20000),1)*np.exp(-((t-i/15)*7)**2) for i in range(16));return o*np.where(t<pk,(t/pk)**2,((1-t)/(1-pk))**1.5)
def kick():u=T(.3);return np.tanh(2.2*np.sin(2*np.pi*(49*u+150*(1-np.exp(-u*36))/36))*np.exp(-u*9.5))*.72+hp(nz(.3),3500)*np.exp(-u*430)*.16
def clap():u=T(.2);e=sum(np.exp(-np.maximum(u-o,0)*(260 if o<.02 else 28))*(u>=o) for o in(0,.009,.019,.027));return bp(nz(.2),1000,7000)*e*.3
hat=lambda o:hp(nz(.17),8200)*np.exp(-T(.17)*(17 if o else 66))
def bass(n,d):u=T(d);f=midi(n);return np.tanh(2*np.sin(2*np.pi*f*u)+.9*np.sin(4*np.pi*f*u+.5)+.35*np.sin(6*np.pi*f*u))*np.exp(-u*2.6)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.02)
def stab(ns,d=.2):u=T(d);x=sum(lp(np.mod(u*midi(n),1)+np.mod(u*midi(n)*1.007,1)-1,3400) for n in ns);return x*np.exp(-u*11)*np.minimum(1,u/.003)*np.minimum(1,(d-u)/.03)
def pluck(f,d=.5,b=9):u=T(d);return sum(np.sin(2*np.pi*f*h*u)*np.exp(-u*b*(1+.5*h))/h**1.2 for h in range(1,7))*np.minimum(1,u/.002)
def boom(g_=1):u=T(.9);return np.sin(2*np.pi*(46*u+90*(1-np.exp(-u*20))/20))*np.exp(-u*4.2)*g_
pop=lambda f=600:(lambda u:np.sin(2*np.pi*(f*u+f*3*u*u))*np.exp(-u*34)*np.minimum(1,u/.002))(T(.12))
ASK,BLD,ARR,REAL,FAN,SRV,OPEN,IDEA,WALL,LOGO,CTA,TAP=1.5,3,4.25,4.5,6,9.5,12,13.5,15,18,19,19.75
B=.5;CH=[(60,64,67,71),(59,62,67,71),(57,60,64,67),(57,60,65,69)];RT=[36,43,33,41]
# beat: light at first, full from REAL, a breath before the logo
for b in range(41):
    a=b*B
    if a>=TAP+.3:break
    q=b%4;brk=1.5<=a<2 or 2.5<=a<3 or 4<=a<4.5 or 17.5<=a<18;full=a>=4.5
    if not brk:
        if full or q in(0,2):
            put(kick(),a,.74);i=int(a*R);e=1-.62*np.exp(-T(.26)*14);sc[i:i+len(e)]*=e
        if q in(1,3):put(clap(),a,.95 if full else .6,0,.3)
        if full:
            for h in(0,.25,.5,.75):put(hat(h==.5),a+h*B,(.05,.05,.13,.06)[int(h*4)],.3*(-1)**int(h*4))
        elif a>0:put(hat(0),a+.25,.09,.2)
    c=(b//4)%4
    if not brk and q==0:
        for o,n,d in((0,0,.35),(.75,0,.2),(1.5,12,.3),(2.5,0,.3),(3,7,.2),(3.5,12,.3)):
            if a+o*B<TAP and not(4<=a+o*B<4.5 or 17.5<=a+o*B<18 or 1.5<=a+o*B<2 or 2.5<=a+o*B<3):put(bass(RT[c]+n,d),a+o*B,.34 if a+o*B>=4.5 else .24,0,0,1)
    if not brk and full:
        for o in((0,.75) if q%2==0 else(.5,)):put(stab(CH[c]),a+o*B,.050,.3*(-1)**b,.3,1)
    if full and not brk:
        for k in range(2):
            n=CH[c][(b*2+k*3)%4]+12*(1+(b+k)%2);put(pluck(midi(n),.5,8),a+k*.25,.06,.5*np.sin(b*1.3+k),.45,1)
# hook
put(boom(),0,.5);[put(pop(420+i*38),.0+i*.03,.10,(i-5)*.12,.2) for i in range(11)]
u=T(.45);put(bp(nz(.45),1500,5200)*(.5+.5*np.sin(u*62))*np.sin(np.pi*u/.45),.38,.22,.1,.1)   # the ring is drawn
put(whoosh(.35,700,3000,.6),ASK-.15,.3);put(boom(.8),ASK,.4)
for i,n in enumerate((67,63)):put(pluck(midi(n),.7,5),ASK+.42+i*.16,.24,.1,.5)                 # a question
put(whoosh(.5,2500,500,.4),BLD-.2,.3,.4,.1)
for i in range(9):put(pop(500+i*30),BLD+.08+i*.026,.07,-.4+i*.08,.15);put(pop(640+i*30),BLD+.32+i*.026,.07,-.3+i*.09,.15)
put(pop(900),BLD+.72,.2,.5,.3);put(whoosh(.62,180,7000,.92),ARR-.36,.62,0,.2)
put(boom(1.2),REAL,.75);put(whoosh(.75,5000,250,.1),REAL,.36,.3,.3)
for i in range(4):put(bp(nz(.09),300,2600)*np.exp(-T(.09)*42),REAL+i*.075,.42,-.5+i*.33,.25)
put(whoosh(.45,400,4000,.9),FAN-.42,.4);put(boom(.9),FAN,.5);put(whoosh(.7,3000,600,.25),FAN,.3,-.3,.2)
def tick():u=T(.05);return bp(nz(.05),1200,5200)*np.exp(-u*120)
for i in range(6):put(whoosh(.24,900,3600,.7),FAN+.5+i*.5-.18,.17,.3*(-1)**i,.1);put(tick(),FAN+.5+i*.5,.34,0,.15)
put(whoosh(.4,600,5000,.9),SRV-.36,.36)
for i in range(4):
    a=SRV+i*.5;u=T(.3);put(np.sin(2*np.pi*(120*u+(300+90*i)*u*u))*np.exp(-u*9)*np.minimum(1,u/.01),a-.12,.22,0,.15);put(boom(.7),a,.3)
put(whoosh(.35,500,4500,.85),OPEN-.3,.34)
for s,d in((OPEN,1),(IDEA,-1)):
    for i in range(9):put(pluck(midi((60,62,64,67,69,72,74,76,79)[i if d>0 else 8-i]+12),.4,10),s+i*.045,.11,-.5+i*.12,.35)
put(whoosh(.5,300,3500,.8),WALL-.4,.34);put(boom(1),WALL,.55)
for a in(.42,1.3,1.8,2.3):put(whoosh(.5,500,2600,.6),WALL+a,.26,.4*(-1)**int(a*2),.15)
put(whoosh(.62,250,7500,.94),LOGO-.5,.55,.2,.2)
put(boom(1.3),LOGO+.34,.8);put(bp(nz(.06),300,1800)*np.exp(-T(.06)*50),LOGO+.34,.6,0,.3)
for i in range(6):put(pop(560+i*70),LOGO+.38+i*.05,.13,-.5+i*.2,.3)
put(whoosh(.3,900,3200,.7),CTA-.08,.22);ck=bp(nz(.03),1500,6500)*np.exp(-T(.03)*330);put(ck,TAP,1,.2,.2);put(ck,TAP+.08,.4,.2,.2)
for i,n in enumerate((48,60,64,67,71,76,83)):put(pluck(midi(n),1.6,2.8),TAP+.02+i*.03,.13,-.5+i*.16,.8)
u=T(1.1);put(np.sin(2*np.pi*65.4*u)*np.exp(-u*3.4)*np.minimum(1,u/.004),TAP+.02,.42)
L+=BU[:,0]*sc;Q+=BU[:,1]*sc
for b_,s in((L,1),(Q,2)):
    r2=np.random.default_rng(s);v=T(1.2);b_+=hp(fftconvolve(DR,r2.standard_normal(len(v))*np.exp(-v*5))[:M],280)*.032
o=np.tanh(np.stack([L,Q],1)[:N]*1.15);fo=int(.3*R);o[-fo:]*=np.linspace(1,0,fo)[:,None]**1.3;o/=abs(o).max()*1.06;w.write('t21.wav',R,(o*32767).astype(np.int16))
for i in range(42):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
