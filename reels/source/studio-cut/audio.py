# original score and sound design for the scissors films. python au.py h|i
src2=open('../v8/au.py').read();i=src2.index("kk=[];HOLE=[]");j=src2.index("duck=np.ones(N)")
exec(src2[:i])
# darker, tighter world: F minor, plucked staccato
CH=[(53,56,60,63,68),(49,53,56,60,65),(51,55,58,63,67),(48,51,55,58,63)];RT=[29,25,27,24]
RIFF=[(0,84),(.5,80),(1,77),(1.75,80),(2.5,84),(3.25,87),(4,85),(4.5,80),(5,77),(5.75,80),(6.5,85),(7.25,89),(8,87),(8.5,82),(9,79),(9.75,82),(10.5,87),(11.25,91),(12,87),(12.5,84),(13,79),(13.75,84),(14.5,82),(15.25,79)]
def key(n,d=.5):
    t=T(d);f=m(n);x=np.sin(2*np.pi*f*t+2.6*np.exp(-t*26)*np.sin(2*np.pi*f*3.01*t))*np.exp(-t*9)+.35*np.sin(2*np.pi*f*2*t)*np.exp(-t*15);return x*np.minimum(1,t*900)*.62
def snip(t0,d=.17,g=1,p=0):   # blades slide, then click shut
    n=int(d*SR);u=np.linspace(0,1,n);x=flt(rng.normal(size=n),[3200,13000],'band')*(u**1.6)*(.6+.4*np.abs(np.sin(2*np.pi*38*u)));ring=sum(np.sin(2*np.pi*f*np.arange(n)/SR)*.05 for f in(4120,5630,7310))*u;put(fx,(x*.7+ring)*g,t0,1,p)
    t=T(.12);c=flt(rng.normal(size=len(t)),[2200,9000],'band')*np.exp(-t*95)+sum(np.sin(2*np.pi*f*t)*np.exp(-t*q)*a for f,q,a in((3350,48,.35),(5210,60,.25),(1480,80,.35)));put(fx,c*1.1*g,t0+d,1,p)
def rip(t0,d,g=1):   # paper opening behind the blades
    n=int(d*SR);u=np.linspace(0,1,n);x=flt(rng.normal(size=n),[900,7000],'band');gr=np.interp(np.arange(n),np.arange(0,n+300,300),rng.random(len(np.arange(0,n+300,300))));put(fx,x*gr*np.minimum(1,u*8)*np.minimum(1,(1-u)*5)*.75*g,t0)
def cutfx(a,z,n,g=1):
    st=(z-a)/n
    for i in range(n):snip(a+i*st,st*.68,1.15*g,(i-(n-1)/2)*.3)
    rip(a,z-a,.8*g);put(fx,whoosh(.42),z-.12,1*g);put(fx,boom(.8),z,.75*g)
def ending(T0,note):
    put(fx,riser(.6),T0-.62,.4);put(fx,whoosh(.4),T0-.26,1);put(fx,boom(),T0,1.1);put(drm,crash(2.6),T0,.5);put2(mus,sup(CH[0],N/SR-T0,2600,a=.01,r=.7),T0,.55);q=T0+1.25
    while q<N/SR-.4:
        put(drm,kick(),q,.6);kk.append(q);put(drm,hat(.06),q+.25,.35);put(mus,key((84,80,77,87)[int((q-T0)*2)%4]),q+.25,.5,.2);q+=.5
    put(fx,pop(260,2.6),T0+.36,.9)
    for i,n0 in enumerate((77,80,84,87)):put(mus,key(n0,1),T0+.7+i*.125,.6,(-1)**i*.4)
    snip(T0+.5,.16,1);put(fx,pop(320,2.4),T0+1.23,.7)
def printer(a,e,N0):
    for i in range(N0):
        q=a+.35+(i/N0)**(1/1.35)*(e-.1-a-.35);t=T(.07);put(fx,flt(rng.normal(size=len(t)),[1300,5200],'band')*(np.sin(2*np.pi*90*t)>0)*np.minimum(1,(.07-t)*60)*.6,q,.9);put(fx,bell((77,80,84,85,87,89,92,96)[min(7,int(i/N0*8))],.35),q+.05,.14,(-1)**i*.3)
    snip(e-.24,.24,1.4);put(fx,whoosh(.5),e+.02,.8);put(fx,pop(300,2.4),e+.14,1)
def clips(a):
    for k in range(3):
        for j in range(3):put(fx,thunk(),a+.55+k*.25+j*.125,.5,(j-1)*.3)
kk=[];HOLE=[]
if F=='h':
    for q in range(3):put(drm,kick(),q*B,.6);kk.append(q*B);put(drm,hat(.05),q*B+.25,.35)
    pad(0,1.5,0,800,.3)
    for i,n0 in enumerate((84,None,80,77,None,80)):
        if n0:put(mus,key(n0),i*.25,.55,(-1)**i*.3)
    snip(.36,.14,1.2);snip(.86,.14,1.2);cutfx(1.5,2.5,4);put(fx,riser(1),1.5,.45)
    HOLE.append((2.42,2.5));kk+=groove(2.5,7);flicks([3.15,3.85,4.5,5.1,5.75,6.35,8.7,9.4,10.1]);cutfx(7,7.75,3);pad(7,7.75,0,3000);HOLE.append((7.68,7.75));kk+=groove(7.75,10.5);clips(7.75);cutfx(10.5,11.25,3);pad(10.5,11.25,2,3000);HOLE.append((11.18,11.25));kk+=groove(11.25,13.8);printer(11.15,13.85,13);ending(14.5,0)
else:
    for q in range(3):put(drm,kick(),q*B,.6);kk.append(q*B);put(fx,tap(),q*B+.5,1);put(fx,whoosh(.35),q*B+.42,.55)
    pad(0,1.55,0,700,.3)
    for i in range(6):put(fx,tick() if 'tick' in globals() else hat(.02),i*.25,.4)
    cutfx(1.55,2.45,3);put(fx,riser(.9),1.55,.4);kk+=groove(2.45,3.3)
    for i in range(6):put(fx,pop(240+i*30,2.2),2.62+i*.08,.45,(-1)**i*.3)
    cutfx(3.3,4.1,3);kk+=groove(4.1,4.95)
    for i in range(4):put(fx,thunk(),4.35+i*.07,.6)
    cutfx(4.95,5.7,3);pad(5.7,7.4,3,2200)
    for i,n0 in enumerate((77,80,84,87,89,92)):put(mus,key(n0),5.75+i*.25,.6,(-1)**i*.3)
    put(fx,riser(.9),6.6,.6)
    for q in range(6):put(drm,snare(),6.75+q*.125,.16+q*.05)
    HOLE.append((7.42,7.5));kk+=groove(7.5,12);flicks([7.85,8.55,9.2,9.8,10.45,11.05,13.75,14.4,15.05,15.7,16.35,17.0,19.6,20.3,20.95,21.7]);cutfx(12,12.9,4);HOLE.append((12.82,12.9));kk+=groove(12.9,17.85);cutfx(17.85,18.6,3);HOLE.append((18.53,18.6));kk+=groove(18.6,22.05);clips(18.6);cutfx(22.05,22.85,3);pad(22.85,25.9,1,1700)
    for i in range(6):put(drm,kick(),22.9+i*B,.5);kk.append(22.9+i*B);put(drm,hat(.05),23.15+i*B,.3)
    for s_,n0 in RIFF[:9]:put(mus,key(n0),22.9+s_*B*.75,.55,.2)
    for i,t_ in enumerate((24.2,25.2)):put(fx,tap(),t_,1.2);put(fx,bell(84+i*3,.6),t_+.01,.32)
    cutfx(25.85,26.65,4);put(fx,riser(.8),25.85,.45);HOLE.append((26.57,26.65));kk+=groove(26.65,29.3);printer(26.65,29.35,16);ending(30,0)
exec(src2[j:])
