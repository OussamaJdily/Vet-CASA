# into the thorns: wind, dry thorns, a small heartbeat, then the wolf. all synthesised here
src=open('score-instruments.py').read().split('ASK,BLD')[0].replace('D=21.0','D=22.0').replace('default_rng(12)','default_rng(39)');exec(src)
from numpy.random import default_rng
def rustle(d,lo,hi,dens,seed):
    r=default_rng(seed);n=int(d*R);g=np.zeros(n)
    for p in r.uniform(0,d*.95,int(dens*d)):
        k=int(p*R);m=min(n-k,int(.02*R));g[k:k+m]+=np.exp(-np.arange(m)/(R*.004))*r.uniform(.2,1)**2
    return bp(r.standard_normal(n),lo,hi)*g*np.sin(np.pi*np.arange(n)/n)**.4
def brushs(d,seed):
    r=default_rng(seed);u=T(d);return bp(r.standard_normal(len(u)),900,5200)*np.sin(np.pi*u/d)**.8*(1+.5*np.sin(u*150))
def drum(f=62,d=1.0,g=9):
    u=T(d);return np.sin(2*np.pi*(f*u+f*.09*(1-np.exp(-u*22))))*np.exp(-u*g*.45)+.35*bp(nz(d),180,1400)*np.exp(-u*32)
def crack(seed):
    u=T(.35);return hp(default_rng(seed).standard_normal(len(u)),700)*(np.exp(-u*60)+.5*np.exp(-np.maximum(u-.05,0)*70)*(u>.05)+.3*np.exp(-np.maximum(u-.11,0)*60)*(u>.11))
def pad(ns,d,a=.6):
    u=T(d);o=0
    for n in ns:
        f=midi(n)
        for k in(-.06,.05):o=o+sum(np.sin(2*np.pi*f*2**(k/12)*h*u+h)/h**1.7 for h in(1,2,3,4))
    return o/len(ns)/2*np.minimum(1,u/a)*np.minimum(1,(d-u)/.5)
# wind on the paper, open and lonely
r0=default_rng(5);n0=int(4.6*R);u0=np.arange(n0)/R;put(bp(r0.standard_normal(n0),260,900)*(.6+.4*np.sin(u0*1.9))*np.minimum(1,u0/.2)*np.minimum(1,(4.6-u0)/.5),0,.10,-.2,.3)
put(pad((38,45,50),4.7),0,.13,0,.3)
for i in range(6):put(brushs(.15,i),.12+i*.138,.34,-.4+.05*i,.15)                      # 2026 is painted
put(drum(70,.8),.12,.55)
for i,(n,a) in enumerate(((74,1.0),(77,1.25),(76,1.6))):put(pluck(midi(n),1.2,3),a,.10,.2,.7)
for i,a in enumerate((1.9,2.1,2.3,2.45,2.72,2.98,3.24,3.5)):put(drum(150,.12,60),a,.13,-.2+.05*i,.1)
put(rustle(2.0,1400,7000,90,2),2.35,.55,.25,.2);put(whoosh(.4,500,2600,.7),2.2,.2)
put(rustle(.55,900,6000,260,3),3.85,.75,0,.2);put(drum(48,1.1),4.08,.7);put(crack(4),4.05,.22,.2,.3)
# the dark: heart
put(pad((26,38,41),3.0,.8),4.35,.30,0,.2)
for i,a in enumerate((4.5,5.15,5.75,6.3,6.75)):put(drum(52,.35,16),a,.42+.05*i);put(drum(48,.3,18),a+.17,.28+.05*i)
put(rustle(2.4,700,3800,34,6),4.45,.4,-.3,.4)
for i,n in enumerate((69,74,77,81)):put(pluck(midi(n),2.2,2),5.1+i*.07,.11,-.3+i*.2,.9)   # the mark wakes up
put(whoosh(.7,300,2400,.9),6.35,.25);put(crack(8),6.94,.75,.1,.35);put(drum(58,.8),6.94,.7);put(rustle(.5,1200,7000,200,9),6.95,.6,.2,.3)
# the eyes: nearly silent
put(pad((74,81),1.0,.1),7.15,.05,0,.6)
for a in(7.25,7.62):put(drum(50,.35,14),a,.55);put(drum(46,.3,16),a+.16,.35)
put(whoosh(.75,90,900,.8),7.62,.65);put(boom(1.4),8.05,.8)
put(pad((26,33,38,41),1.9,.5),8.4,.36,0,.25);put(rustle(1.2,500,2600,60,12),8.6,.35,-.3,.3)
def growl(d):
    u=T(d);f=46+9*np.sin(u*2.4);ph=2*np.pi*np.cumsum(f)/R;s=np.sign(np.sin(ph))*.5+np.sin(ph*.5);return bp(s+.6*nz(d),90,700)*(.55+.45*np.sin(2*np.pi*23*u))*np.sin(np.pi*u/d)
put(growl(1.35),8.85,.42,0,.15);put(whoosh(.5,300,5000,.95),9.95,.35)
# out
put(crack(14),10.4,.9,0,.3);put(boom(1.6),10.4,.95);put(drum(55,1.2),10.4,.9);put(rustle(1.2,900,8000,320,15),10.4,.95,.2,.3)
BT=.55
for i in range(5):
    a=10.95+i*BT*.82;put(drum(46,.9),a,.95);put(rustle(.4,800,5200,140,20+i),a,.4,.1,.2)
    for o in(.41,.61):put(drum(82,.3,18),a+o*BT*.9,.34,.25*(-1)**i)
put(pad((38,45,50,53),2.0,.3),10.95,.34,0,.3);put(pad((34,41,46,50),.9,.2),12.2,.3,0,.3)
# 2027
T5=12.9;put(boom(1.5),T5,.85);put(pad((38,45,50,57,62,65),2.9,.12),T5,.55,0,.4)
for i in range(6):put(brushs(.13,40+i),T5+.12+i*.12,.36,-.2+.08*i,.15)
for i in range(4):put(drum(52,.9),T5+i*.65,.8)
for i,n in enumerate((74,77,81,86)):put(pluck(midi(n),2,2),T5+.3+i*.3,.13,-.3+i*.2,.8)
b0=default_rng(6);nb=int(2.8*R);ub_=np.arange(nb)/R;put(bp(b0.standard_normal(nb),300,1100)*np.sin(np.pi*ub_/2.8),T5,.10,.2,.3)
put(whoosh(.45,300,5200,.95),15.08,.38)
# nine sites, nine hits, then the groove
for i in range(9):
    a=15.5+i*.165;put(drum((78,92,70)[i%3],.4,14),a,.62,-.35+.35*(i%3));put(clap(),a,.22,-.35+.35*(i%3),.2);put(pluck(midi((62,65,69,74,77,81,74,81,86)[i]),.8,5),a,.16,-.4+.4*(i%3),.4)
q=60/112/1
for i in range(int((22-16.98)/q)):
    a=16.98+i*q
    if a>21.3:break
    put(kick(),a,.70 if a<21 else .4)
    if i%2:put(clap(),a,.40,0,.3)
    for o in(.5,.75):put(hat(0),a+o*q,.10,.3)
    for o in(.5,.75):
        put(bass((38,38,34,36)[(i//2)%4],.2),a+o*q,.34,0,0,1)
put(whoosh(.35,500,4200,.8),16.95,.35);put(boom(1.0),17.14,.7)
for i in range(4):put(brushs(.1,60+i),17.22+i*.1,.34)
put(whoosh(.5,250,6000,.9),18.02,.5);put(boom(1.3),18.42,.8)
for i,n in enumerate((62,65,69,74,77)):put(pluck(midi(n),2.0,2),18.45+i*.05,.17,-.4+i*.2,.7)
for i in range(6):put(pop(520+i*70),18.6+i*.06,.12,-.5+i*.2,.3)
put(whoosh(.3,900,3200,.7),19.02,.2);ck=bp(nz(.03),1500,6500)*np.exp(-T(.03)*330);put(ck,20.2,1,.2,.2);put(ck,20.28,.4,.2,.2)
for i,n in enumerate((50,57,62,66,69,74,78)):put(pluck(midi(n),1.8,2),20.22+i*.035,.15,-.5+i*.16,.9)
put(drum(52,1.2),20.22,.6)
L+=BU[:,0]*sc;Q+=BU[:,1]*sc
for b_,s in((L,1),(Q,2)):r2=default_rng(s);v=T(1.8);b_+=hp(fftconvolve(DR,r2.standard_normal(len(v))*np.exp(-v*3.2))[:M],220)*.036
o=np.tanh(np.stack([L,Q],1)[:N]*1.15);fo=int(.35*R);o[-fo:]*=np.linspace(1,0,fo)[:,None]**1.3;print('nan',np.isnan(o).sum());o/=abs(o).max()*1.06;w.write('t.wav',R,(o*32767).astype(np.int16))
for i in range(44):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
