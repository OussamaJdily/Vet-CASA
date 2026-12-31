# original score and sound design for the ghost film. python au.py -> h.wav
import sys;sys.argv=['au','h']
S2=open("../v8/au.py").read();I2=S2.index("kk=[];HOLE=[]");J2=S2.index("duck=np.ones(N)");exec(S2[:I2])
CH=[(52,59,64,67,71),(48,55,60,64,67),(45,52,57,60,64),(47,51,59,63,66)];RT=[28,24,33,35]
RIFF=[(0,76),(.5,79),(1,83),(1.75,82),(2.5,83),(3.25,79),(4,76),(4.5,79),(5,84),(5.75,83),(6.5,79),(7.25,76),(8,81),(8.5,84),(9,88),(9.75,87),(10.5,84),(11.25,81),(12,83),(12.5,87),(13,90),(13.75,87),(14.5,83),(15.25,78)]
def key(n,d=.6):   # toy celesta
    t=T(d);f=m(n);return (np.sin(2*np.pi*f*t+1.6*np.exp(-t*18)*np.sin(2*np.pi*f*4*t))*np.exp(-t*7)+.25*np.sin(2*np.pi*f*2.99*t)*np.exp(-t*16))*np.minimum(1,t*900)*.6
def ooo(pts,g=.4,pan=0):   # the ghost's voice: a theremin that slides between notes. pts=[(time,note)]
    a,z=pts[0][0],pts[-1][0];n=int((z-a)*SR);t=np.arange(n)/SR;q=np.interp(t+a,[p[0] for p in pts],[p[1] for p in pts]);k=np.ones(900)/900;q=np.convolve(np.pad(q,450,'edge'),k,'same')[450:450+n]
    f=m(q)*(1+.011*np.sin(2*np.pi*6.2*t)*np.minimum(1,t*5));p=2*np.pi*np.cumsum(f)/SR;x=(np.sin(p)+.28*np.sin(2*p)+.1*np.sin(3*p)+flt(rng.normal(size=n),[700,2600],'band')*.05)*np.minimum(1,t*22)*np.minimum(1,(t[-1]-t)*9);put(mus,x*.5,a,g,pan);put(fx,x*.3,a+.18,g*.5,-pan)
sw=lambda t,g=.9,p=0,d=.42:put(fx,whoosh(d),t-d*.55,g,p)
def click(t,g=1):put(fx,tap(),t,1.3*g);put(fx,thunk(),t,.7*g)
kk=[];HOLE=[]
# 0-2 nobody sees it
for q in range(3):put(drm,kick(),q*B,.55);kk.append(q*B);put(drm,hat(.04),q*B+.25,.35)
pad(0,1.9,0,700,.34);ooo([(0,76),(.45,76),(.55,79),(.95,78),(1.1,71),(1.5,70)],.5)
for t_ in(.12,.55,.98,1.3):put(fx,whoosh(.4),t_-.2,.6,(-1)**int(t_*7)*.6);put(fx,tick(),t_,.5)
put(fx,pop(500,1.8),1.42,.9);put(fx,riser(.55),1.43,.5);t=T(.34);put(fx,np.sin(2*np.pi*(1500*t-1700*t*t))*np.minimum(1,t*60)*.35,1.66,.8);HOLE.append((1.9,1.985))
# 2-4 alive
put(fx,boom(1.2),2,1.1);put(fx,thunk(),2,1.4);shine(2.02,1.2);kk+=groove(2,4);ooo([(2.02,64),(2.3,83),(2.75,88),(3.0,83),(3.2,83)],.5);sw(2.75,.9);put(fx,thunk(),3.02,.9)
for a in(3.42,):put(fx,pop(700,1.6),a,.6);put(fx,bell(95,.7),a,.25)
put(fx,riser(.5),3.5,.4);sw(3.96,1.1);HOLE.append((3.93,3.99))
# 4-9 services
kk+=groove(4,9)
for i,q in enumerate((4.18,4.25,4.32,4.38,4.5,4.56)):put(fx,pop(260+i*45,2.1),q,.6,(i%3-1)*.3)
sw(4.3,.5,.4);sw(5.0,.9);put(fx,boing(.4),5.22,.35)
for i,q in enumerate((5.44,5.62,5.8)):put(fx,whoosh(.28),q-.24,.5,(-1)**i*.4);put(fx,thunk(),q,.9);put(fx,bell((83,86,91)[i],.5),q,.25)
sw(5.98,.9)
for i in range(12):put(fx,tick(),6.1+i*.026,.55,rng.uniform(-.3,.3))
for i,q in enumerate((6.5,6.62,6.74,6.86)):put(fx,pop(300+i*90,2),q-.02,.75);put(fx,bell((76,79,83,88)[i],.5),q,.24)
shine(6.88,.7);sw(7.0,.9)
for i in range(4):put(fx,whoosh(.2),7.0+i*.075,.4,(i%2)*.6-.3);put(fx,tap(),7.12+i*.075,.6);put(fx,whoosh(.2),7.5+i*.06,.4,.3-(i%2)*.6);put(fx,tap(),7.62+i*.06,.6)
sw(8.0,.9);put(fx,whoosh(.3),8.16,.6);click(8.44,1.5);put(fx,boom(.6),8.44,.7);put(fx,boing(.5),8.46,.35)
for i,q in enumerate((8.5,8.58,8.66,8.74)):put(fx,pop(380+i*70,2.2),q,.7,(-1)**i*.4)
sw(8.96,1.1);HOLE.append((8.93,8.99))
# 9-14 inside the pictures
kk+=groove(9,14);ooo([(9.05,71),(9.35,76),(9.7,83),(9.95,88),(10.45,87)],.42,.2);sw(9.6,.8);sw(10.5,.9)
for i in range(5):q=10.62+i*.125;put(fx,pop(320+i*60,1.9),q,.75,.2);put(fx,bell((76,79,81,83,88)[i],.45),q,.26)
sw(11.22,.9);put(fx,pop(500,1.8),11.42,.7);put(fx,bell(95,.6),11.42,.2);sw(11.97,.9);sw(12.6,.8);put(fx,boom(.8),12.5,.7);ooo([(12.42,52),(12.75,64),(13.1,64),(13.3,63)],.6);put(fx,bell(95,.7),13.36,.25);put(fx,pop(700,1.6),13.36,.5)
# 14-17 signature
HOLE.append((13.92,13.99));put(fx,riser(.6),13.38,.4);sw(13.95,1.1);put(fx,boom(1.2),14,1.1);put(drm,crash(2.6),14,.5);put2(mus,sup(CH[0],2.95,2600,a=.01,r=.7),14,.55)
for i in range(3):put(fx,whoosh(.2),13.86+i*.09,.35)
put(fx,pop(260,2.6),14.62,1);put(fx,thunk(),14.62,1);ooo([(14.42,71),(14.62,83),(14.86,76),(15.0,76)],.42,.3);put(fx,thunk(),14.86,.7);put(fx,pop(320,2.4),15.02,.8)
q=15.
while q<16.6:put(drm,kick(),q,.6);kk.append(q);put(drm,hat(.06),q+.25,.35);q+=.5
for s_,n0 in((15.0,76),(15.25,79),(15.5,83),(15.75,82),(16.0,88)):put(mus,key(n0,1),s_,.7,.2)
put(fx,bell(95,.8),16.0,.3);put(fx,pop(700,1.6),15.98,.6)
exec(S2[J2:])
