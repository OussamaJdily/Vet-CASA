# original score for the drum of cards, 15 s, 120 bpm, a flip every three beats. python au.py -> h.wav
import os;os.chdir('../v13')
s=open('au.py').read();a=s.index('# 0-2 nobody');exec(s[:a]);os.chdir('../v17')
N=int(15*SR);mus,bas,drm,fx=[np.zeros((N,2)) for _ in range(4)];kk=[];HOLE=[]
# a dry, funky stab line in three: root, fifth, octave, with a walking bass
CHD=[(52,59,64,67),(55,62,67,71),(57,64,69,72),(59,66,71,74),(48,55,64,67)]
def stab(ns,t,g):put2(mus,sup([n+12 for n in ns],.13,4200,r=.05),t,g)
for i in range(10):
    t0=i*1.5;c=CHD[(i//2)%5]
    for q,g in((0,.62),(.75,.4),(1.5,.55),(2.25,.38)):stab(c,t0+q*B,g)
    for q,n in((0,0),(.5,0),(1,12),(1.5,7),(2,0),(2.5,10)):
        t=T(.22);f=m(c[0]-12+n);put(bas,np.tanh(1.8*np.sin(2*np.pi*f*t+.5*np.sin(2*np.pi*f*t)))*np.exp(-t*6)*np.minimum(1,t*400)*.7,t0+q*B,.8)
    for q in(0,1,2):
        put(drm,kick(),t0+q*B,.75);kk.append(t0+q*B);put(drm,hat(.05),t0+q*B+.25,.42);put(drm,hat(.025),t0+q*B+.125,.18);put(drm,hat(.025),t0+q*B+.375,.2)
    put(drm,snare(),t0+1*B,.0);put2(drm,snare(),t0+2*B,.5) if np.ndim(snare())>1 else put(drm,snare(),t0+2*B,.5)
    # the flip: air, then the card lands
    put(fx,whoosh(.55),t0+.75-.32,1.15,.35*(-1)**i);put(fx,riser(.35),t0+.35,.22);click(t0+1.12,1.0)
    put(mus,key((76,79,83,88,86)[i%5],.8),t0+1.5 if t0+1.5<14.9 else 0,.55,.25)
# what happens on the cards
for k in range(5):put(fx,pop(300+k*70,2.),4*1.5-.66+k*.25,.7,(-1)**k*.3)
for k in range(5):put(fx,tick(),6*1.5*1.0-.75+k*.5-.0,.5,.3)
put(fx,tap(),7*1.5+.03,2.2);put(fx,bell(88,.7),7*1.5+.09,.35);put(fx,bell(95,.9),7*1.5+.19,.35)
shine(3*1.5-.4,.8)
ooo([(1.5-.3,76),(1.55,83),(1.8,79),(2.0,79)],.35,.3)
t=S2[J2:].replace("mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.4","f=int(.012*SR);mix[:f]*=np.linspace(0,1,f)[:,None];mix[-f:]*=np.linspace(1,0,f)[:,None]");exec(t)
