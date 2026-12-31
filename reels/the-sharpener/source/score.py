# the sharpener, 96 bpm: real-sounding wood and steel first, then the groove rolls out with the websites. all synthesised here
src=open('../m32/score.py').read().split('ASK,BLD')[0].replace('D=21.0','D=21.25').replace('default_rng(12)','default_rng(38)');exec(src)
B=.625;GO=16*B;COV=25.4*B;CTA=28*B;TAP=30*B;IN=[2.0,4*B,6*B,7*B,9*B,11*B]
from numpy.random import default_rng
def scrape(d,lo,hi,rate,seed):   # blade on wood: rough grains, faster in the middle of the stroke
    r=default_rng(seed);n=int(d*R);u=np.arange(n)/R;g=np.zeros(n);p=0.
    while p<d:
        k=int(p*R);m=min(n-k,int(.012*R));g[k:k+m]+=np.exp(-np.arange(m)/(R*.0035))*r.uniform(.4,1);p+=r.uniform(.6,1.4)/rate
    a=bp(r.standard_normal(n),lo,hi)*g;b=bp(r.standard_normal(n),350,1100)*g*.6;return(a+b)*np.sin(np.pi*np.minimum(1,u/d))**.6
def wood(f=420,d=.16):
    u=T(d);return(np.sin(2*np.pi*f*u)*np.exp(-u*42)+.5*np.sin(2*np.pi*f*2.41*u)*np.exp(-u*70)+.35*bp(nz(d),900,4200)*np.exp(-u*120))
def ub(n,d):   # upright bass
    u=T(d);f=midi(n);return(np.sin(2*np.pi*f*u+.9*np.exp(-u*9)*np.sin(2*np.pi*f*2*u))+.18*bp(nz(d),700,2500)*np.exp(-u*90))*np.exp(-u*2.6)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.05)
def snap():
    u=T(.13);return bp(nz(.13),1500,5200)*(np.exp(-u*75)+.5*np.exp(-np.maximum(u-.012,0)*85)*(u>.012))
for i,(a,d) in enumerate([(.05,.55),(.62,.38),(1.0,.62),(1.62,.60),(2.28,.42),(2.85,.40),(3.3,.42),(3.85,.45),(4.35,.40),(5.2,.55),(6.35,.62),(7.4,.40)]):put(scrape(d,1700,6200,150,i),a,.50 if i<11 else .25,-.25+.05*(i%5),.10)
put(whoosh(.55,900,3600,.6),1.62,.20,.0,.15)
for i,a in enumerate(IN):put(wood([392,440,494,523,587,659][i]),a+.02,.55,-.3+i*.12,.25);put(boom(.5),a+.02,.22);put(whoosh(.36,500,2600,.8),a-.34,.16,.2,.1)
put(whoosh(1.5,2400,7600,.5),8.45,.17,0,.5)
for i,n in enumerate((77,81,84,89,93)):put(pluck(midi(n),.9,4),8.6+i*.22,.055,-.5+i*.25,.8)
W=[29,36,41,40, 34,41,38,34, 36,43,40,36, 29,33,36,28]
for b in range(4,34):
    a=b*B
    if b>=30:break
    n=W[(b-4)%16]
    if b not in(15,):put(ub(n+12 if n<34 else n,B*.95),a,.36 if b<16 else .50,0,.05,1)
    if b%2 and b>=8:put(snap(),a,.36,.1,.30)
    if b>=16:
        put(kick(),a,.62);i=int(a*R);e=1-.45*np.exp(-T(.2)*16);sc[i:i+len(e)]*=e
        for o,g in((.0,.10),(1/3*1.0,.0),(2/3,.13)):
            if g:put(hat(0),a+o*B,g,.3)
        if b%2:put(clap(),a,.36,0,.3)
        put(ub(n+12 if n<34 else n,.16),a+B*2/3,.22,0,0,1)
CH=[(53,57,60,64),(58,62,65,69),(60,64,67,70),(53,57,60,65)]
for b in range(16,28,2):
    c=CH[((b-16)//4)%4]
    for o in(2/3,1+2/3):put(stab([midi(n+12) for n in c]) if False else sum(pluck(midi(n+12),.5,8) for n in c)*.4,(b+o)*B,.15,.25*(-1)**(b//2),.35)
put(whoosh(.7,250,5200,.85),GO-.62,.42,0,.15)
for i in range(9):a=GO+i*.92*B;put(scrape(.42,1400,5200,190,40+i),a,.30,-.2,.08);put(wood(330+i*28),a+.42,.34,.2,.2)
put(whoosh(.75,220,6400,.85),COV-.1,.55,0,.2);put(boom(1.1),COV+.62,.75)
for i in range(6):put(pop(540+i*70),COV+.55+i*.05,.12,-.5+i*.2,.3)
put(whoosh(.3,900,3200,.7),CTA-.08,.2);ck=bp(nz(.03),1500,6500)*np.exp(-T(.03)*330);put(ck,TAP,1,.2,.2);put(ck,TAP+.08,.4,.2,.2)
for i,n in enumerate((41,53,57,60,64,69,77)):put(pluck(midi(n),2.2,2.0),TAP+.02+i*.035,.15,-.5+i*.16,.9)
put(ub(41,1.2),TAP+.02,.5,0,.1);put(ub(36,.6),31*B,.42);put(snap(),31*B,.36,.1,.3);put(ub(29+12,1.2),32*B,.5,0,.1);put(snap(),33*B,.3,.1,.3);put(kick(),32*B,.5)
for i,n in enumerate((53,57,60,65)):put(pluck(midi(n+12),1.2,3),32*B+i*.02,.14,-.3+i*.2,.6)
put(np.zeros(8),0,0);put(kick(),TAP+.02,.55)
L+=BU[:,0]*sc;Q+=BU[:,1]*sc
for b_,s in((L,1),(Q,2)):r2=default_rng(s);v=T(1.3);b_+=hp(fftconvolve(DR,r2.standard_normal(len(v))*np.exp(-v*4.4))[:M],260)*.034
o=np.tanh(np.stack([L,Q],1)[:N]*1.1);fo=int(.4*R);o[-fo:]*=np.linspace(1,0,fo)[:,None]**1.3;o/=abs(o).max()*1.06;w.write('t.wav',R,(o*32767).astype(np.int16))
for i in range(42):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
