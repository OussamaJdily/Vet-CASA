# original scores. python score.py v18|v19|v20|v21 -> <v>/h.wav
import os,sys;V=sys.argv[1];os.chdir('v13')
s=open('au.py').read();exec(s[:s.index('# 0-2 nobody')]);os.chdir('../'+V)
DUR={'v18':17,'v19':12,'v20':411/30,'v21':18,'m1':30,'m2':17,'m3':32,'m4':17,'m5':17,'m7':17,'m8':33,'m9':17,'m10':33,'m11':24,'m12':12.5,'m13':17,'m14':34,'m15':17,'m16':34,'m17':21,'m18':34}[V];N=int(DUR*SR);mus,bas,drm,fx=[np.zeros((N,2)) for _ in range(4)];kk=[];HOLE=[]
E=60/105 if V=='v20' else .5
def P(b,x,t,g=1,p=0):
    if 0<=t<DUR-.03:put(b,x,t,g,p)
def stab(ns,t,g,d=.14,c=3600):
    if t<DUR-.05:put2(mus,sup([n+12 for n in ns],d,c,r=.05),t,g)
def bs(n,t,g=.8,d=.24):
    q=T(d);f=m(n);P(bas,np.tanh(1.7*np.sin(2*np.pi*f*q+.5*np.sin(2*np.pi*f*q)))*np.exp(-q*5)*np.minimum(1,q*400)*.7,t,g)
def K(t,g=.75):P(drm,kick(),t,g);kk.append(t)
def beat(a,z,snr=True,h=.38):
    q=a;i=round(a/E)
    while q<z-.01:
        K(q);P(drm,hat(.05),q+E/2,h);P(drm,hat(.025),q+E/4,h*.4);P(drm,hat(.025),q+E*.75,h*.45)
        if snr and i%2:P(drm,snare(),q,.5)
        q+=E;i+=1
hitt=lambda t,g=1:(P(fx,thunk(),t,.9*g),P(fx,boom(.7),t,.55*g))
def line(a,z,CHS,per,pat,bp):   # chords change every `per` beats
    q=a;i=0
    while q<z-.01:
        c=CHS[i%len(CHS)]
        for k,g in pat:
            if q+k*E<z:stab(c,q+k*E,g)
        for k,n in bp:
            if q+k*E<z:bs(c[0]-12+n,q+k*E)
        q+=per*E;i+=1
Am=[(57,60,64,67),(53,57,60,64),(48,55,64,67),(55,59,62,69)];Em=[(52,59,64,67),(48,55,64,67),(55,62,67,71),(50,57,66,69)]
if V=='v18':   # warm, steady house: one bar per website
    pad(0,2,0,900,.4);K(0,.9);P(fx,boom(1.0),0,.7);K(1.0,.6);beat(2,14);line(2,14,Am,4,((.5,.5),(1.5,.42),(2.5,.5),(3.25,.34)),((0,0),(.75,0),(1.5,12),(2,7),(3,0),(3.5,10)))
    P(fx,riser(.7),1.2,.4)
    for i in range(7):
        t=2+2*i;P(fx,whoosh(.55),t-.36,1.0,.3*(-1)**i);hitt(t+.05,.7);P(fx,pop(420+i*50,2),t+.3,.5);P(mus,key((76,79,83,81,84,88,91)[i],.9),t+.06,.6,.2)
        if i<6:
            for k in range(6):P(fx,tick(),t+.45+k*.17,.28,.3)
    beat(14.5,16.5,False);line(14,16.9,[Am[0],Am[2]],4,((0,.6),(1.5,.4),(2.5,.45)),((0,0),(1.5,12),(2,7),(3,0)));click(14.62,1);shine(14.7,.7)
if V=='v19':   # one tick per word, then the long spin
    pad(0,2,0,700,.4);K(0,.6);beat(1,5.5);line(1,5.5,Em,2,((0,.55),(.75,.35)),((0,0),(.75,0),(1.5,7)))
    P(fx,whoosh(.45),.45,.8);hitt(1,.8)
    for i,t in enumerate((2,3,4,5)):P(fx,whoosh(.3),t-.36,.7,.3*(-1)**i);P(fx,thunk(),t,1);P(mus,key((79,83,86,88)[i],.8),t,.6,.2)
    P(fx,riser(.95),5.6,.6)
    for k in range(18):P(fx,tick(),5.62+.86*(k/17)**1.0,.7)
    hitt(6.5,1.5);P(drm,crash(1.6),6.5,.35);put2(mus,sup(Em[2],.8,2200,a=.01,r=.4),6.5,.5);ooo([(6.6,76),(6.9,83),(7.2,81),(7.35,81)],.4,.3)
    P(fx,whoosh(.45),7.3,1);hitt(7.7,.8);P(fx,pop(320,2.2),7.95,1);beat(7.5,8.5,False);bs(40,7.5);bs(40,8);P(fx,whoosh(.6),8.5,1.1)
    q=T(.5);P(fx,np.sin(2*np.pi*(1200*q-900*q*q))*np.minimum(1,q*40)*np.exp(-q*1.5)*.3,8.66,.7);hitt(9.15,1.5);P(fx,boing(.4),9.17,.4);P(fx,tap(),9.45,1.6);P(fx,tap(),9.62,1);shine(9.55,.8);P(fx,whoosh(.5),9.98,.9)
    for i in range(3):P(fx,thunk(),10.6+i*.07,.7)
    beat(10,11.7,False);line(9.5,11.9,[Em[0],Em[2]],4,((0,.55),(1.5,.4),(2.5,.45)),((0,0),(1.5,12),(2,7),(3,0)));P(fx,pop(300,2.4),10.75,.9)
if V=='v20':   # pendulum: a soft tick at each end, a sweep through the middle
    for i in range(10):
        t=i*2*E;P(fx,thunk(),t,.6);P(fx,tick(),t,1.2,(-.4,.4)[i%2]);K(t,.7);P(drm,hat(.05),t+E*1.5,.3);P(drm,hat(.04),t+E*.5,.3)
        if i<9:P(fx,whoosh(.8),t+E-.42,.75,(-.3,.3)[i%2])
        c=Em[(i//2)%4];bs(c[0]-12,t);bs(c[0]-12+(7,12)[i%2],t+E*1.5)
        if i%2:put2(mus,sup([n+12 for n in c],.5,3000,a=.005,r=.2),t,.5);P(mus,key((83,84,86,90,88)[i//2],1),t,.8,.3);P(drm,snare(),t,.4)
        else:P(mus,key((76,76,79,78,76)[i//2],.6),t,.4,-.3)
    z=18*E;hitt(z,1.2);P(drm,crash(2),z,.35);P(fx,pop(260,2.6),z+.5,.9);P(fx,boing(.4),z+.52,.35);ooo([(z+.45,64),(z+.8,83),(z+1.1,79),(z+1.4,79)],.4,.3);shine(z+1.05,.8);beat(z+2*E,z+6*E,False,.3);line(z,z+5.8*E,[Em[0]],4,((0,.55),(1.5,.4),(2.5,.45)),((0,0),(1.5,12),(2,7),(3,0)))
if V=='v21':   # trap-ish, darker; the black scenes drop to sub
    pad(0,2.9,0,900,.4);P(fx,whoosh(.6),0,.7)
    for i,q in enumerate((.95,1.15,1.35,1.55)):hitt(q,.7);P(mus,key((76,79,83,88)[i],.7),q,.6)
    P(fx,boom(1.1),.0,.6)
    for a in(0,2.6,6.6,9.8,14.1):
        for k in range(12 if a in(0,2.6) else 6):P(fx,tick(),a+.12+k*.045,.3,rng.uniform(-.3,.3))
    for a,z in((1.0,6),(7.5,11.5),(13,17.5)):
        beat(a,z);line(a,z,Em,4,((.5,.5),(1.75,.38),(2.5,.45)),((0,0),(.75,0),(1.5,12),(2.75,7),(3.5,10)))
        q=a+E*1.5
        while q<z-.3:
            for k in range(3):P(drm,hat(.02),q+k*E/6,.28)
            q+=4*E
    for t in(3,15.5):P(fx,whoosh(.55),t-.32,1.2);hitt(t+.1,.8)
    for t in(6,7.5,11.5,13):P(fx,whoosh(.6),t-.38,1.1);hitt(t+.02,1.1)
    for a in(6,11.5):
        P(fx,boom(1.4),a+.02,1.1);K(a+.02,.9);pad(a,a+1.4,2,500,.35)
        for i in range(3):P(fx,thunk(),a+.5+i*.15,.9);P(fx,bell((71,76,83)[i],.8),a+.5+i*.15,.25)
    for a,n in((4,5),(8.5,3),(13.7,4)):
        for i in range(n):P(fx,thunk(),a+i*.18,.6);P(mus,key((76,79,83,86,88)[i],.6),a+i*.18,.45,.2)
    ooo([(4.9,79),(5.2,76),(5.7,64),(5.85,64)],.35,.3);P(fx,pop(320,2.2),9.95,.9);P(fx,pop(500,2),14.25,.7);P(fx,boing(.4),15.7,.35);shine(15.95,1);P(fx,pop(280,2.4),16.35,1)
if V=='m1':   # one story: tension, the hit, the drop, the breath, the finale
    # 0-4 search: heartbeat, keys, a held chord
    pad(0,4,0,620,.42);pad(4,6.6,2,480,.42)
    for q in np.arange(0,6,1.0):K(q,.5);K(q+.28,.28)
    for k in range(14):
        P(fx,tick(),max(0,-.35+(k+1)/15),.75,rng.uniform(-.2,.2));P(fx,tap(),max(0,-.35+(k+1)/15),.4)
    for i,q in enumerate((0.,1.,2.)):P(mus,key((76,79,83)[i],1.2),q,.5,.2)
    for i in range(3):P(fx,pop(250-i*25,1.8),1.75+i*.16,.8,.2);P(fx,thunk(),1.78+i*.16,.6)
    P(fx,whoosh(.4),1.9,.6);P(mus,key(71,1.2),2.2,.6);P(mus,key(70,1.4),3.0,.55)
    # 4-6.7 the ghost
    P(fx,whoosh(.6),3.65,1);P(fx,boom(1.4),4.05,1.0);ooo([(4.2,76),(4.6,79),(5.0,75),(5.5,71),(5.9,70)],.42,-.2)
    P(fx,riser(.9),5.8,.7);n=T(.6);P(fx,np.sin(2*np.pi*(2400*n-1500*n*n))*np.minimum(1,n*30)*.22,6.1,.9)
    HOLE.append((6.64,6.71));P(fx,boom(1.6),6.72,1.4);P(fx,thunk(),6.72,1.6);P(drm,crash(2),6.72,.45);shine(6.76,1.4);ooo([(6.9,64),(7.2,76),(7.5,83),(7.8,83)],.45,.2);put2(mus,sup(Em[0],1.1,2600,a=.01,r=.3),6.75,.5)
    for i in range(8):P(drm,snare(),7.0+i*.125,.12+.045*i)
    P(fx,riser(.9),7.05,.6);HOLE.append((7.93,7.99))
    # 8-16 the drop
    P(fx,boom(1.3),8,1.2);P(drm,crash(2.4),8,.5);beat(8,18);line(8,18,Em,4,((0,.62),(.75,.4),(1.5,.55),(2.75,.42),(3.5,.4)),((0,0),(.5,0),(1,12),(1.5,0),(2,7),(2.75,0),(3.25,10),(3.5,12)))
    for q in np.arange(8,18,.5):
        for k in range(1,4):P(drm,hat(.018),q+k*.125,.16)
    for i,(o,n) in enumerate(((0,83),(.75,86),(1.5,88),(2.25,86),(3,83),(3.5,79))*5):
        q=8+(i//6)*2+o*.5
        if q<18:P(mus,key(n-(0,4,0,5,0)[i//6],.7),q,.42,.25*(-1)**i)
    for i in range(4):P(fx,whoosh(.4),8.2+i*.45,.5,(-1)**i*.6)
    for i in range(6):P(fx,thunk(),10+i,1.3);P(fx,pop(380+i*50,1.8),10.02+i,.6);P(fx,whoosh(.35),10.05+i,.55,.3*(-1)**i)
    P(fx,whoosh(.7),15.7,1);P(fx,boom(1),16,.9);shine(16.5,.9)
    for k in (17.5,17.625,17.75,17.875):P(drm,snare(),k,.3)
    # 18-24 three promises
    for a in(18,20,22):P(fx,whoosh(.55),a-.36,1);hitt(a+.04,1)
    beat(18,24,True,.3);line(18,24,Am,4,((.5,.5),(1.5,.4),(2.5,.48)),((0,0),(.75,0),(1.5,12),(2.5,7),(3.5,10)))
    P(fx,whoosh(.4),18.55,.6);click(19.0,1.2);shine(19.05,1)
    for i,n in enumerate((22.55,22.95,23.35)):P(fx,bell((83,88,91)[i],.8),n,.45,.2);P(fx,bell((88,91,95)[i],.7),n+.09,.35,-.2);P(fx,thunk(),n,.7)
    # 24-27 breath, the ghost moves in
    P(fx,whoosh(.55),23.66,1);P(fx,boom(1.2),24.02,1);pad(24,26.9,1,900,.45);put2(mus,sup(Em[1],2.6,2400,a=.02,r=.5),24,.42)
    for q in(24,25,26):K(q,.6)
    for i,n in enumerate((76,79,83,88,86,83)):P(mus,key(n,1),24.25+i*.375,.6,.2*(-1)**i)
    ooo([(24.6,64),(24.9,79),(25.3,83),(25.6,83)],.42,.2);P(fx,pop(300,2.2),24.95,.8);P(fx,riser(.9),25.95,.55)
    for i in range(6):P(drm,snare(),26.2+i*.125,.1+.04*i)
    HOLE.append((26.93,26.99))
    # 27-30 logo
    P(fx,boom(1.4),27,1.3);P(drm,crash(2.4),27,.5);shine(27.2,1.2);P(fx,pop(280,2.4),27.65,1);beat(27,29.4);line(27,29.4,[Em[0],Em[2]],4,((0,.62),(.75,.4),(1.5,.5),(2.5,.45)),((0,0),(.75,0),(1.5,12),(2,7),(3,10)))
    for i,n in enumerate((76,79,83,88)):P(mus,key(n,1),27.02+i*.25,.6,.2)
    P(fx,whoosh(.45),29.55,.9)
if V=='m2':   # the 17 s cut: every edit has its own sound
    # 0-2.75 search
    pad(0,2.75,0,700,.42)
    for q in np.arange(0,2.6,.5):K(q,.5);P(drm,hat(.03),q+.25,.22)
    for k in range(14):P(fx,tick(),max(0,-.35+(k+1)/15*.87),.8,rng.uniform(-.2,.2));P(fx,tap(),max(0,-.35+(k+1)/15*.87),.4)
    P(fx,whoosh(.35),1.28,.8);P(mus,key(71,1),1.5,.6)
    for i in range(3):P(fx,pop(250-i*25,1.8),1.52+i*.11,.8,.2);P(fx,thunk(),1.52+i*.11,.7)
    for i in range(4):P(drm,snare(),2.375+i*.09,.10+.06*i)
    # 2.75-4 ghost, star falls
    P(fx,boom(1.1),2.75,1.0);P(drm,crash(1.2),2.75,.2);pad(2.75,3.95,2,520,.42);ooo([(2.9,76),(3.15,79),(3.4,75),(3.65,71)],.42,-.2)
    P(fx,riser(.9),3.05,.7);n=T(.5);P(fx,np.sin(2*np.pi*(2400*n-1700*n*n))*np.minimum(1,n*30)*.22,3.47,.9);HOLE.append((3.92,3.99))
    # 4 impact, slow motion, tail
    P(fx,boom(1.6),4,1.5);P(fx,thunk(),4,1.7);P(drm,crash(2),4,.5);shine(4.06,1.4);put2(mus,sup(Em[0],1.0,2600,a=.01,r=.3),4.02,.5);ooo([(4.2,64),(4.45,76),(4.7,83)],.45,.2)
    for i in range(4):P(drm,snare(),4.5+i*.125,.14+.06*i)
    P(fx,whoosh(.45),4.75,1);HOLE.append((4.95,4.995))
    # 5-11 drop, montage
    P(fx,boom(1.2),5,1.2);P(drm,crash(2),5,.45);beat(5,11);line(5,11,Em,4,((0,.62),(.75,.4),(1.5,.55),(2.75,.42),(3.5,.4)),((0,0),(.5,0),(1,12),(1.5,0),(2,7),(2.75,0),(3.25,10),(3.5,12)))
    for q in np.arange(5,11,.5):
        for k in range(1,4):P(drm,hat(.018),q+k*.125,.16)
    P(fx,riser(.7),5.3,.6)
    for i,c in enumerate((6,6.75,7.5,8,8.5,9)):P(fx,whoosh(.3),c-.2,.95,.5*(-1)**i);P(fx,thunk(),c,1.4);P(fx,pop(380+i*50,1.8),c+.02,.6);P(mus,key((76,79,83,84,88,91)[i],.8),c,.6,.2*(-1)**i)
    for i in range(4):P(drm,snare(),9.0+i*.125,.12+.06*i)
    P(fx,boom(1.1),9.5,1.1);P(drm,crash(1.6),9.5,.35);shine(9.9,.9);P(fx,whoosh(.45),10.72,1)
    # 11-15 three promises
    hitt(11.02,1);beat(11,14.9,True,.3);line(11,14.9,Am,4,((.5,.5),(1.5,.4),(2.5,.48)),((0,0),(.75,0),(1.5,12),(2.5,7),(3.5,10)))
    P(fx,whoosh(.3),11.55,.6);click(11.75,1.2);P(fx,thunk(),11.78,1);shine(11.8,1)
    for c in(12.5,13.5):P(fx,whoosh(.35),c-.22,1);hitt(c+.02,1)
    for i,n in enumerate((13.75,14,14.25)):P(fx,bell((83,88,91)[i],.8),n,.45,.2);P(fx,bell((88,91,95)[i],.7),n+.08,.35,-.2);P(fx,thunk(),n,.8)
    P(fx,whoosh(.45),14.7,1);HOLE.append((14.95,14.995))
    # 15-17 logo
    P(fx,boom(1.4),15,1.3);P(drm,crash(2),15,.5);shine(15.2,1.2);P(fx,pop(280,2.4),15.65,1);beat(15,16.6);line(15,16.6,[Em[0],Em[2]],4,((0,.62),(.75,.4),(1.5,.5),(2.5,.45)),((0,0),(.75,0),(1.5,12),(2,7),(3,10)))
    for i,n in enumerate((76,79,83,88)):P(mus,key(n,1),15.02+i*.25,.6,.2)
    P(fx,whoosh(.45),16.55,.9)
if V=='m3':   # the bridge: a lonely music box, then the band arrives with the ghost
    def scr(d):n=T(d);return rng.normal(0,1,len(n))*np.minimum(1,n*60)*np.minimum(1,(d-n)*30)*(.5+.5*np.sin(2*np.pi*11*n))*.05
    pad(0,9,0,560,.34);pad(9,13.6,2,620,.34);pad(13.6,20.4,1,460,.36)
    mel=[(0,76),(.5,79),(1.5,83),(2.5,79),(3,76),(4,74),(4.5,76),(5,79),(6,83),(7,81),(7.5,79),(8.5,76),(9.5,79),(9.9,81),(10.3,83),(10.7,88),(14,76),(14.5,75),(15.5,71),(16.5,67),(18.75,71),(19.25,76),(19.75,79)]
    for q,n in mel:P(mus,key(n,1.4),q,.55,.18*np.sin(q*3))
    for q in np.arange(0,9,1.0):P(drm,hat(.03),q+.5,.2);K(q,.32)
    for a in(.5,2.95,5.0,7.35):
        P(fx,whoosh(.3),a-.34,.45);P(fx,scr(.55),a,1);P(fx,thunk(),a+.5,1.1);P(fx,pop(330,1.8),a+.62,.6,.2)
        for k in range(5):P(fx,tick(),a+k*.1,.6)
    for i,q in enumerate((9.5,9.9,10.3,10.7)):P(fx,bell((76,79,83,88)[i],.8),q+.05,.5,(-.3,-.1,.1,.3)[i]);P(fx,pop(400+i*60,1.8),q,.6)
    # the wire tries, then snaps
    for i in range(3):P(fx,scr(.6),11.75+i*.35,.9);P(fx,boing(.4),11.8+i*.35,.35)
    P(fx,riser(.9),12.6,.45);P(fx,boing(.5),13.48,.8);P(fx,boom(.9),13.55,.9)
    for i,q in enumerate(np.arange(13.7,15.0,.24)):P(fx,tap(),q,.75,(-1)**i*.2)
    for i,q in enumerate(np.arange(15.6,17.0,.24)):P(fx,tap(),q,.75-.45*i/6,-.3)
    P(fx,boom(1.2),16.0,.5)
    for q in(17.2,18.2):K(q,.35)
    for i in range(6):P(fx,tick(),18.7+i*.25,.7)
    P(fx,riser(.9),19.55,.7);P(fx,whoosh(.6),20.35,.9)
    for i in range(4):P(drm,snare(),20.5+i*.125,.12+.06*i)
    ooo([(20.55,64),(20.8,79)],.42,-.2);HOLE.append((20.94,20.99))
    # 21-30 the ghost builds
    P(fx,boom(1.4),21,1.3);P(drm,crash(2.2),21,.45);shine(21.05,1.1);beat(21,29.5);line(21,29.9,Em,4,((0,.6),(.75,.4),(1.5,.52),(2.75,.42),(3.5,.4)),((0,0),(.5,0),(1,12),(1.5,0),(2,7),(2.75,0),(3.25,10),(3.5,12)))
    for q in np.arange(21,29.5,.5):
        for k in(1,3):P(drm,hat(.018),q+k*.125,.16)
    for i,q in enumerate(np.arange(21,25,.25)):P(mus,key((76,79,83,88)[i%4]-(0,4,0,5)[i//4],.7),q,.4,.25*(-1)**i)
    for a in(21.55,22.1):P(fx,whoosh(.35),a,.6);P(fx,thunk(),a+.5,1.1)
    for i,q in enumerate((22.15,22.75,23.65,24.25)):P(fx,pop(360+i*50,2),q,.9);P(fx,bell((79,83,88,91)[i],.8),q+.03,.45,.2*(-1)**i)
    P(fx,riser(.7),24.6,.5);shine(25.0,1.3);P(fx,boom(1.1),25.0,.8);P(drm,crash(1.6),25.0,.35)
    for q,n in((25.55,83),(26.6,88)):P(fx,thunk(),q,1.1);P(mus,key(n,1),q,.7);P(fx,pop(300,2.2),q+.2,.7)
    ooo([(25.8,79),(26.8,83)],.42,.2)
    for i,q in enumerate(np.arange(25.8,29.4,.25)):P(fx,tap(),q,.45,(-1)**i*.25)
    for i,n in enumerate((76,79,83,88,86,83,88,91)):P(mus,key(n,1),27.5+i*.25,.5,.2*(-1)**i)
    click(28.45,1);shine(28.55,1);
    for i in range(7):P(fx,bell((88,91,95,93,88,91,95)[i],.6),28.5+i*.2,.22,.3*(-1)**i)
    P(fx,whoosh(.45),29.7,1);HOLE.append((29.94,29.99))
    P(fx,boom(1.4),30,1.3);P(drm,crash(2),30,.45);shine(30.2,1.1);P(fx,pop(280,2.4),30.55,1);beat(30,31.6);line(30,31.6,[Em[0],Em[2]],4,((0,.6),(.75,.4),(1.5,.5),(2.5,.45)),((0,0),(.75,0),(1.5,12),(2,7),(3,10)))
    for i,n in enumerate((76,79,83,88)):P(mus,key(n,1),30.02+i*.25,.55,.2)
    P(fx,whoosh(.45),31.55,.8)
if V=='m3':
    e=int(20.4*SR);mus[:e]*=1.75;fx[:e]*=1.45;drm[:e]*=1.6
if V in('m12','m13'):   # the clock: tick, tock, everything, silence, hits
    P(fx,boom(1.1),0,1.1);hitt(0,.9);P(fx,whoosh(.35),.1,.9);P(fx,thunk(),.42,.8);P(fx,tick(),.6,.7);pad(.4,9.0,0,300,.55)
    for i in range(8):
        a=(1,2,3,4,5,6,7,8.05)[i];P(fx,whoosh(.16),max(0,a-.05),.55,.3*(-1)**i);click(a+.1,1.7);P(fx,thunk(),a+.1,1.1);P(fx,tick(),a+.1,1.6)
        if i<7:
            P(fx,pop(300+i*45,1.6),a+.19,.8,.25*(-1)**i);P(mus,key((57,60,64,67,69,72,76)[i],1.4),a+.18,.62,.2*(-1)**i)
            for k in range(5):P(fx,tap(),a+.28+k*.045,.5,.2)
            click(a+.5,.55);P(fx,tick(),a+.6,.5)
            bs((33,33,29,29,36,36,31)[i],a+.1,.5,.7);P(drm,hat(.02),a+.35,.12+.02*i);P(drm,hat(.02),a+.85,.12+.02*i)
    P(fx,riser(3),5.9,.35)
    for n in(69,72,76,81):P(mus,key(n,1.6),8.25,.5)
    shine(8.27,1.1);P(fx,bell(88,1),8.27,.5);P(fx,boom(1),8.25,.7)
    D=4.42 if V=='m13' else 0
    if D:
        P(fx,whoosh(.5),8.72,1.3);P(fx,boom(1.2),9.12,1)
        for i in range(6):
            a=9.12+i*.73;P(fx,whoosh(.4),a+.02,1,.4*(-1)**i);click(a,1.4);P(fx,thunk(),a+.38,1.2);P(drm,kick(),a,.9);P(drm,snare(),a+.38,.35);P(drm,hat(.03),a+.19,.3);P(drm,hat(.03),a+.56,.3)
            for k in range(8):P(fx,tick(),a+.03+k*.045,.55,.6*np.sin(k*.8))
            put2(mus,sup([(57,60,64),(53,57,60),(48,55,64),(55,59,62),(57,60,64),(53,57,60)][i],.55,2200,a=.004,r=.2),a,.4);bs((33,29,36,31,33,29)[i],a,.9,.5);P(mus,key((81,77,79,83,84,81)[i],1),a+.38,.5,.2*(-1)**i)
    P(fx,riser(.55),8.65+D,.7);P(fx,whoosh(.42),8.98+D,1.4);HOLE.append((9.33+D,9.41+D))
    for a,h in((9.44+D,1.3),(9.61+D,1.4),(9.85+D,1.9)):hitt(a,h);P(drm,snare(),a,.6*h/1.3)
    P(fx,boom(1.8),9.86+D,1.6);P(drm,crash(2.2),9.85+D,.45);put2(mus,sup([57,60,64,69,76],1.4,2600,a=.004,r=.8),9.86+D,.55);bs(33,9.86+D,1.1,1.3)
    P(fx,pop(260,2.4),10.28+D,.8)
    for k in range(12):P(fx,tap(),10.42+D+k*.025,.5,.15)
    P(fx,whoosh(.35),10.9+D,.6);click(11.42+D,2);P(fx,thunk(),11.43+D,1);P(mus,key(81,1.2),11.43+D,.6);P(mus,key(84,1),11.6+D,.45)
    pad(9.9+D,12.45+D,0,900,.6)
if V=='m18':   # 120 bpm. few sounds, all on the cut
    PT=((0,.5),(.75,.35),(1.5,.45),(2.5,.4),(3.25,.32));BP_=((0,0),(.75,0),(1.5,12),(2,0),(2.75,7),(3.5,10))
    for q in (0,.25,.5,2,2.2,3,3.12):P(fx,thunk(),q+.03,.9);P(drm,kick(),q,.55)
    for q in (0,1,2,3):bs(33,q,.35,.55)
    for q in np.arange(1,2,.25):P(drm,hat(),q,.35)
    P(fx,whoosh(.3),1.85,.5);P(fx,whoosh(.35),3.0,.6)
    for k in range(13):P(fx,tick(),3.36+k*.025,1.1,.15*(-1)**k)
    P(fx,whoosh(.4),3.7,1.1);HOLE.append((3.9,3.96))
    # nothing, old, loading: the beat is missing
    P(fx,boom(1.4),4,1.1);bs(33,4,1,.8);P(fx,thunk(),4.15,1)
    P(fx,whoosh(.35),5.5,1);P(fx,thunk(),5.6,1);bs(33,5.5,1,.8)
    for q,n in((5.75,72),(5.95,73),(6.15,69)):P(mus,key(n,.5),q,.4)
    P(fx,thunk(),7,1);bs(33,7,1,.8)
    for q in np.arange(7.1,8.45,.125):P(fx,tick(),q,.8,.2)
    HOLE.append((8.42,8.49));hitt(8.5,.9);P(fx,thunk(),8.58,.8);P(fx,thunk(),8.78,.8);bs(33,8.5,1,.8);P(mus,key(57,1.6),8.6,.5);P(mus,key(64,1.6),8.8,.4)
    P(fx,thunk(),10.05,.9);P(drm,kick(),10,.6);P(drm,kick(),10.5,.6);P(fx,riser(.9),10.05,.8);P(fx,whoosh(.4),10.7,1.2);HOLE.append((10.93,10.99))
    hitt(11,1.4);P(fx,boom(1.4),11,1);beat(11,24.4,True,.42);line(11,24.4,Am,4,PT,BP_);P(drm,crash(1.6),11,.3)
    for i in range(6):
        a=11+i*1.5
        if i:P(fx,whoosh(.45),a+.02,1.1,.3*(-1)**i);P(fx,thunk(),a+.45,1.1)
        P(mus,key((69,72,67,76,74,72)[i],1.2),a+.18,.5,.2*(-1)**i);P(mus,key((76,79,74,81,79,76)[i],1),a+.68,.32,-.2*(-1)**i)
    for a in(20,21.5):P(fx,whoosh(.5),a,1.2);P(fx,thunk(),a+.45,1.2);P(mus,key(76 if a==20 else 81,1.2),a+.2,.5)
    P(fx,whoosh(.7),23,1.1);P(fx,thunk(),23.6,1.1);P(fx,riser(.5),23.95,.6);HOLE.append((24.42,24.49))
    hitt(24.5,1.1);P(fx,whoosh(.5),24.6,1);P(fx,thunk(),25.05,1.6);P(fx,boom(1.4),25.1,1.2);P(drm,snare(),25.1,.6);put2(mus,sup([57,64,69,72,76],1.5,2600,a=.004,r=.8),25.1,.5)
    P(mus,key(76,1.4),25.3,.5);P(mus,key(81,1.4),25.55,.4);beat(26.5,28.4,True,.36);line(26.5,28.4,[Am[2]],4,PT,BP_);P(fx,whoosh(.45),26.5,1)
    for i in range(4):P(fx,thunk(),27.02+i*.17,.9);P(mus,key((69,72,76,79)[i],1),27.02+i*.17,.45,.2*(-1)**i)
    bs(33,28.5,1.2,.8);P(fx,boom(1.2),28.5,.8)
    for q in(28.54,28.68,29.0):P(fx,thunk(),q,.9);P(drm,kick(),q,.5)
    for q in np.arange(29.25,30.4,.25):P(fx,tick(),q,.9,.2)
    P(fx,riser(.8),29.6,.7);P(fx,whoosh(.35),30.1,1);HOLE.append((30.43,30.49))
    hitt(30.5,1.5);P(fx,boom(1.4),30.5,1.1);P(drm,crash(1.8),30.5,.35);beat(30.5,33.6,True,.4);line(30.5,33.6,[Am[2],Am[3]],4,PT,BP_);P(fx,whoosh(.35),31.05,.7);click(32.12,2);P(drm,snare(),32.12,.5);P(mus,key(81,1),32.14,.5);P(mus,key(88,.8),32.2,.3)
if V=='m17':   # 120 bpm. few sounds, all on the cut
    PT=((0,.5),(.75,.35),(1.5,.45),(2.5,.4),(3.25,.32));BP_=((0,0),(.75,0),(1.5,12),(2,0),(2.75,7),(3.5,10))
    for q in (0,.25,.5,2,2.2,3,3.12):P(fx,thunk(),q+.03,.9);P(drm,kick(),q,.55)
    for q in (0,1,2,3):bs(33,q,.35,.55)
    for q in np.arange(1,2,.25):P(drm,hat(),q,.35)
    P(fx,whoosh(.3),1.85,.5);P(fx,whoosh(.35),3.0,.6)
    for k in range(13):P(fx,tick(),3.36+k*.025,1.1,.15*(-1)**k)
    P(fx,whoosh(.4),3.7,1.1);HOLE.append((3.9,3.96))
    hitt(4,1.2);beat(4,14.4,True,.42);line(4,14.4,Am,4,PT,BP_)
    for i in range(6):
        a=4+i*1.5
        if i:P(fx,whoosh(.45),a+.02,1.1,.3*(-1)**i);P(fx,thunk(),a+.45,1.1)
        P(mus,key((69,72,67,76,74,72)[i],1.2),a+.18,.5,.2*(-1)**i);P(mus,key((76,79,74,81,79,76)[i],1),a+.68,.32,-.2*(-1)**i)
    P(fx,whoosh(.7),13.0,1.1);P(fx,thunk(),13.6,1.1);P(fx,riser(.5),13.95,.6);HOLE.append((14.42,14.49))
    hitt(14.5,1.1);P(fx,whoosh(.5),14.6,1);P(fx,thunk(),15.05,1.6);P(fx,boom(1.4),15.1,1.2);P(drm,snare(),15.1,.6);put2(mus,sup([57,64,69,72,76],1.5,2600,a=.004,r=.8),15.1,.5)
    P(mus,key(76,1.4),15.3,.5);P(mus,key(81,1.4),15.55,.4);beat(16.5,20.6,True,.36);line(16.5,20.6,[Am[2],Am[3]],4,PT,BP_)
    P(fx,whoosh(.45),16.5,1)
    for i in range(4):P(fx,thunk(),17.02+i*.17,.9);P(mus,key((69,72,76,79)[i],1),17.02+i*.17,.45,.2*(-1)**i)
    hitt(18.5,1.3);P(fx,boom(1.4),18.5,1);P(fx,whoosh(.35),19.05,.7);click(20.12,2);P(drm,snare(),20.12,.5);P(mus,key(81,1),20.14,.5);P(mus,key(88,.8),20.2,.3)
if V=='m15':   # hand cuts the word, seven hits, six live sites, all of them, wait
    P(fx,boom(1.4),.0,1.2);hitt(.02,1.3);P(fx,riser(.3),.02,.6);P(fx,whoosh(.5),.28,1.6);P(fx,thunk(),.72,1.3)
    PT=((0,.5),(.75,.35),(1.5,.45),(2.5,.4),(3.25,.32));BP_=((0,0),(.75,0),(1.5,12),(2,0),(2.75,7),(3.5,10))
    for i in range(7):
        a=1+i*.5
        for k in range(5):P(fx,tick(),a+k*.035,.7,.4*np.sin(i))
        P(fx,thunk(),a+.07,1.3);P(fx,pop(260+i*35,2),a+.08,.8);P(mus,key((57,60,64,67,69,72,76)[i],1.2),a+.06,.7,.25*(-1)**i);P(drm,kick(),a,.8);P(drm,hat(),a+.25,.5)
        if i:P(fx,whoosh(.2),a-.02,.5)
    hitt(4.52,1.5);P(fx,boom(1.5),4.5,1.2);put2(mus,sup([57,60,64,69,76],.7,2800,a=.004,r=.5),4.5,.6);P(drm,crash(1.3),4.5,.4);P(fx,riser(.55),4.6,.7);HOLE.append((5.12,5.19))
    beat(5.2,12.88,True,.4);line(5.2,12.88,Am,4,PT,BP_);P(fx,boom(1.2),5.2,1)
    for i in range(6):
        a=5.2+i*1.28;P(fx,whoosh(.5),a,1.2,.4*(-1)**i)
        for k in range(12):P(fx,tick(),a+k*.042,.55,.5*np.sin(k*.55))
        P(fx,thunk(),a+.5,1.2);P(fx,bell((76,79,81,84,86,88)[i],1),a+.52,.4);click(a+.86,1.5)
        for k in range(4):P(mus,key((69,72,76,79)[(i+k)%4]+12*(k==3),.7),a+.5+k*.19,.28,.3*(-1)**k)
    P(fx,whoosh(.6),12.88,1.4)
    for i in range(6):P(fx,pop(300+i*45,2),12.92+i*.035,.7)
    P(fx,riser(.7),12.95,1);P(fx,whoosh(.35),13.62,1.4);HOLE.append((13.9,13.96));e=13.98
    for q,z in((0,1.3),(.17,1.4),(.36,2)):hitt(e+q,z);P(fx,boom(1.3),e+q,z*.6);P(drm,snare(),e+q,.6)
    P(drm,crash(2),e+.36,.45);put2(mus,sup([60,64,67,72,76],1.6,2800,a=.004,r=.9),e+.36,.55);bs(36,e+.36,1,1)
    P(fx,pop(420,2),e+.9,.8);click(e+1.83,1.9);P(fx,bell(88,1.1),e+1.88,.45);beat(e+.86,16.8,True,.3);P(fx,whoosh(.2),16.8,.6)
if V=='m16':   # one night: shutter, tick, night groove, a bell for each client, sunrise
    def rattle(d):n=T(d);return rng.normal(0,1,len(n))*(.5+.5*np.sign(np.sin(2*np.pi*38*n)))*np.minimum(1,n*30)*.12
    S0=7;SD=2;SE=19;D=.3
    P(mus,key(72,1),.02,.5);P(mus,key(76,1),.25,.5);P(fx,rattle(.3),.7,2.2);hitt(1,1.7);P(fx,boom(2),1,1.7);P(drm,snare(),1,.5)
    pad(1,7,0,420,.7);P(fx,whoosh(1.5),2.05,.6)
    for q in np.arange(1.5,7,.5):P(fx,tick(),q,1.1,.3*(-1)**int(q*2))
    P(mus,key(57,2),3.65,.8);P(mus,key(64,2),3.67,.5);P(fx,boom(1.4),3.65,.8);P(mus,key(69,2),4.6,.45);P(fx,riser(1.6),5.3,.55);P(fx,whoosh(.8),6.3,1.1);HOLE.append((6.9,6.98))
    PT=((0,.5),(.75,.35),(1.5,.45),(2.5,.4),(3.25,.32));BP_=((0,0),(.75,0),(1.5,12),(2,0),(2.75,7),(3.5,10))
    beat(7,19,True,.34);line(7,19,Am,4,PT,BP_);P(drm,crash(1.4),7,.3);P(fx,boom(1.2),7,1)
    for i in range(6):
        a=S0+i*SD
        if i:P(fx,whoosh(.6),a+.02,1.2,.3*(-1)**i)
        for k in range(12):P(fx,tick(),a+k*.05,.5,.3*np.sin(k))
        P(fx,thunk(),a+.66,1.1);P(fx,whoosh(.4),a+.95,.35);click(a+1.3,1.8)
        P(fx,pop(320+i*40,2),a+1.41,.9);P(fx,bell((81,84,79,83,88,84)[i],1.1),a+1.43,.55);P(fx,bell((88,91,86,90,95,96)[i],1),a+1.53,.4)
        for k in range(4):P(mus,key((69,72,76,79)[(i+k)%4]+12*(k==3),.8),a+.75+k*.25,.3,.3*(-1)**k)
    P(fx,whoosh(1.1),19.0,1.2);pad(19,25,1,800,.8);HOLE.append((20.0,20.08));beat(20.1,23.2,True,.36);line(20.1,23.2,[Am[1],Am[2]],4,PT,BP_)
    for i in range(6):
        a=20.1+i*.52;P(fx,whoosh(.3),a,.8,.4*(-1)**i);P(fx,thunk(),a+.3,.9);P(fx,bell((76,79,81,84,86,88)[i],.8),a+.3,.32)
        for k in range(8):P(fx,tick(),a+k*.04,.45,.4*np.sin(k*.8))
    P(fx,whoosh(1.2),23.25,.9);P(fx,riser(1.2),23.2,.8);P(fx,boom(1.6),24.4,1.1);P(drm,crash(2),24.4,.4);put2(mus,sup([60,64,67,72,79],2,2800,a=.02,r=.8),24.4,.5)
    P(fx,whoosh(1.2),25.2,1);P(fx,rattle(.6),26.33,1.8);hitt(26.95,.9)
    beat(24.4,28.3,True,.36);line(24.4,28.3,[Am[2],Am[3]],4,PT,BP_)
    for i in range(6):P(fx,pop(320+i*50,2),26.95+i*.12,.8);P(fx,bell((81,84,88,91,93,96)[i],.9),26.97+i*.12,.4,.25*(-1)**i)
    P(fx,whoosh(.6),28.15,1.2);P(fx,riser(.5),28.2,.5);HOLE.append((28.7,28.78))
    P(fx,boom(1.6),28.8,1.3);hitt(29.3,1.8);P(fx,boom(2),29.3,1.5);P(drm,snare(),29.3,.8);P(drm,crash(2.4),29.3,.45);put2(mus,sup([60,64,67,72,76],1.8,2800,a=.004,r=1),29.3,.55);bs(36,29.3,1.1,1)
    for q,n in((29.45,79),(29.9,76),(30.4,84),(30.9,79)):P(mus,key(n,1.4),q,.55)
    beat(29.8,33.6,True,.3);line(29.8,33.6,[Am[2],Am[3]],4,PT,BP_);P(fx,whoosh(.4),31.25,.6);click(31.8,1.9);P(fx,bell(88,1.2),31.85,.45);P(mus,key(91,1.2),32.3,.35);P(fx,whoosh(.4),33.65,.6)
if V=='m14':   # one night: shutter, tick, night groove, a bell for each client, sunrise
    def rattle(d):n=T(d);return rng.normal(0,1,len(n))*(.5+.5*np.sign(np.sin(2*np.pi*38*n)))*np.minimum(1,n*30)*.12
    S0=7;SD=2.6;SE=20
    P(mus,key(72,1),.02,.5);P(mus,key(76,1),.25,.5);P(fx,rattle(.3),.7,2.2);hitt(1,1.7);P(fx,boom(2),1,1.7);P(drm,snare(),1,.5)
    pad(1,7,0,420,.7);P(fx,whoosh(1.5),2.05,.6)
    for q in np.arange(1.5,7,.5):P(fx,tick(),q,1.1,.3*(-1)**int(q*2))
    P(mus,key(57,2),3.65,.8);P(mus,key(64,2),3.67,.5);P(fx,boom(1.4),3.65,.8);P(mus,key(69,2),4.6,.45);P(fx,riser(1.6),5.3,.55);P(fx,whoosh(.8),6.3,1.1);HOLE.append((6.9,6.98))
    PT=((0,.5),(.75,.35),(1.5,.45),(2.5,.4),(3.25,.32));BP_=((0,0),(.75,0),(1.5,12),(2,0),(2.75,7),(3.5,10))
    beat(7,20,True,.34);line(7,20,Am,4,PT,BP_);P(drm,crash(1.4),7,.3);P(fx,boom(1.2),7,1)
    for i in range(5):
        a=S0+i*SD
        if i:P(fx,whoosh(.6),a+.02,1.2,.3*(-1)**i)
        for k in range(12):P(fx,tick(),a+k*.05,.5,.3*np.sin(k))
        P(fx,thunk(),a+.66,1.1);P(fx,whoosh(.4),a+.95,.35);click(a+1.75,1.8)
        P(fx,pop(320+i*40,2),a+1.86,.9);P(fx,bell((81,84,79,83,88)[i],1.1),a+1.88,.55);P(fx,bell((88,91,86,90,95)[i],1),a+1.98,.4)
        for k in range(4):P(mus,key((69,72,76,79)[(i+k)%4]+12*(k==3),.8),a+.75+k*.25,.3,.3*(-1)**k)
    P(fx,whoosh(1.4),20.05,1);pad(20,24.6,1,700,.8)
    for i in range(18):P(fx,tick(),20.4+i*.2,.6,.4*(-1)**i)
    for q in np.arange(20,24,.5):P(drm,kick(),q,.45)
    for i,n in enumerate((64,67,69,72)):P(mus,key(n,1.8),21.5+i*.35,.6,.2*(-1)**i)
    P(fx,riser(1.4),22.7,.8);P(fx,boom(1.6),24.1,1.1);P(drm,crash(2),24.1,.4);put2(mus,sup([60,64,67,72,79],2,2800,a=.02,r=.8),24.1,.5)
    P(fx,whoosh(1.2),24.7,1);P(fx,rattle(.6),25.98,1.8);hitt(26.6,.9)
    beat(24.1,28,True,.36);line(24.1,28,[Am[2],Am[3]],4,PT,BP_)
    for i in range(5):P(fx,pop(320+i*50,2),26.55+i*.16,.8);P(fx,bell((81,84,88,91,96)[i],.9),26.57+i*.16,.4,.25*(-1)**i)
    P(fx,whoosh(.6),27.85,1.2);P(fx,riser(.5),27.9,.5);HOLE.append((28.4,28.48))
    P(fx,boom(1.6),28.5,1.3);hitt(29.0,1.8);P(fx,boom(2),29,1.5);P(drm,snare(),29,.8);P(drm,crash(2.4),29,.45);put2(mus,sup([60,64,67,72,76],1.8,2800,a=.004,r=1),29,.55);bs(36,29,1.1,1)
    for q,n in((29.15,79),(29.6,76),(30.1,84),(30.6,79)):P(mus,key(n,1.4),q,.55)
    beat(29.5,33.4,True,.3);line(29.5,33.4,[Am[2],Am[3]],4,PT,BP_);P(fx,whoosh(.4),30.95,.6);click(31.5,1.9);P(fx,bell(88,1.2),31.55,.45);P(mus,key(91,1.2),32,.35);P(fx,whoosh(.4),33.55,.6)
if V=='m11':   # quiet: soft chords, a few piano notes, one low hit
    for a,z,i,c in((0,2.7,0,420),(2.7,7.0,1,560),(7.1,10.6,2,760),(10.6,14.1,3,760),(14.1,17.2,1,700),(17.2,20.35,0,640),(20.4,23.9,2,900)):pad(a,z,i,c,.75)
    P(fx,boom(1.6),0,.35)
    for q,n in((.05,64),(.8,67),(1.6,72),(3.05,76),(3.6,72),(4.0,79),(4.75,76),(5.5,67)):P(mus,key(n,2.4),q,.6,.12)
    P(fx,tick(),3.05,.6);P(fx,whoosh(1.4),5.4,.3)
    for i in range(5):
        a=7.1+i*1.75
        P(fx,thunk(),a+.28,.5);P(mus,key((79,76,74,71,72)[i],2.4),a+.1,.7,.15*(-1)**i);P(mus,key((72,67,67,62,64)[i],2),a+.9,.4,-.15*(-1)**i);bs((36,36,31,31,29)[i],a+.1,.55,1.2)
        if i:P(fx,whoosh(.5),a-.02,.3)
    P(fx,whoosh(1.4),15.9,.3)
    for i,n in enumerate((64,67,72,76)):P(mus,key(n+0,2),17.3+i*.5,.7,.15*(-1)**i);P(fx,tick(),17.3+i*.5,.6)
    P(mus,key(79,1.6),19.55,.45);HOLE.append((20.3,20.38))
    P(fx,boom(2),20.4,1.1);P(fx,thunk(),20.4,1);bs(36,20.4,.9,1.6);P(mus,key(72,2.6),20.4,.8);P(mus,key(76,2.4),21.05,.7);P(mus,key(79,2.2),21.5,.55);P(mus,key(84,1.8),22.2,.4)
if V in('m9','m10'):   # the cursor: clicks are the drums, then the bite drops the beat
    X=V=='m10';oE,bE,dE,kE,wE,jE,EN=(2.5,7,10,11.5,19.5,25.5,33) if X else (1.5,3.5,5,6,10,12,17)
    PT=((0,.62),(.5,.34),(1.25,.5),(1.5,.4),(2.5,.55),(3.25,.42));BP_=((0,0),(.75,0),(1.25,12),(1.5,0),(2,3),(2.75,0),(3,7),(3.5,10))
    # the client arrives
    P(fx,boom(1.2),0,.7);pad(0,oE,0,620,.5);P(mus,key(69,1.4),.05,.6);P(mus,key(76,1.4),.3,.5);P(fx,whoosh(.55),oE-1.05,.9);click(oE-.36,1.6);P(fx,whoosh(.35),oE-.36,.9)
    # site after site
    CT=[.5,1,1.5,2,2.5,3,3.25,3.5,3.75,4] if X else [.5,1,1.25,1.5]
    for q in np.arange(oE,bE-.4,.5):P(drm,kick(),q,.55);bs(33,q,.5,.35);P(drm,hat(.025),q+.25,.28);P(drm,hat(.018),q+.375,.16)
    P(fx,whoosh(.3),oE-.05,.7)
    for i,c in enumerate(CT):click(oE+c,1.7);P(fx,pop(420-i*22,.7),oE+c+.02,.7);P(fx,whoosh(.22),oE+c+.03,.5,.4*(-1)**i);P(mus,key((69,68,65,64,62,60,59,57,56,52)[i],.7),oE+c,.55,.2*(-1)**i)
    P(fx,whoosh(.5),bE-.45,.7)
    # dark
    pad(bE,dE-.15,0,360,.6);P(fx,boom(1.8),bE,1.0)
    D=dE-bE
    for q in np.arange(bE+.1,dE-.45,.5):P(drm,kick(),q,.3);P(drm,kick(),q+.16,.18)
    P(mus,key(57,2),bE+D*.42,.7);P(mus,key(63,2),bE+D*.42+.03,.45);P(fx,riser(D*.42),dE-.2-D*.42,.8);HOLE.append((dE-.15,dE-.02))
    # bite
    P(fx,boom(2),dE,1.9);hitt(dE,1.9);P(drm,snare(),dE,1);P(drm,crash(2.4),dE,.5);P(fx,thunk(),dE+.03,1.6);bs(33,dE,1,.8);put2(mus,sup([57,60,64,69],.8,2600,a=.004,r=.5),dE,.55);click(dE+.01,1.5)
    P(fx,riser(.5),kE-.55,.6);P(fx,whoosh(.45),kE-.42,1.2);P(drm,snare(),kE-.25,.3);P(drm,snare(),kE-.125,.42)
    # real work
    beat(kE,wE,True,.42);line(kE,wE,Am,4,PT,BP_)
    n=int(round(wE-kE))
    for i in range(n):
        a=kE+i;hitt(a,1.1);P(fx,whoosh(.4),a-.3,.9,.3*(-1)**i)
        if i%2==0:P(drm,crash(1),a,.2)
        kd=(('t','r','b','s','c','r','d','g') if X else ('t','r','c','g'))[i]
        if kd=='t':
            for k in range(14):P(fx,pop(240+k*34,1.5),a+.03+k*.04,.34,.5*np.sin(k))
        if kd=='r':P(fx,riser(.5),a+.1,.55);P(fx,thunk(),a+.6,.9)
        if kd in'bg':
            for k in range(4):click(a+k*.25,1.6);P(mus,key((69,72,76,81)[k]+(12 if kd=='g' else 0),.7),a+k*.25,.5,.25*(-1)**k)
        if kd=='s':
            for k in range(11):P(fx,tick(),a+.1+k*.07,.6)
        if kd=='c':
            for k in range(7):
                P(fx,whoosh(.2),a+k*.115,.35);P(fx,thunk(),a+k*.115+.40,.5,.5*(-1)**k)
            for k in range(20):P(fx,tick(),a+.05+k*.045,.4,rng.uniform(-.6,.6))
        if kd=='d':P(fx,whoosh(.9),a,1);P(fx,riser(.8),a+.1,.5)
        for k in range(4):P(mus,key((81,76,84,79)[(i+k)%4],.6),a+.125+k*.25,.24,.3*(-1)**k)
    # four jobs
    d=(jE-wE)/4;beat(wE,jE,True,.42);line(wE,jE,[Am[1],Am[2],Am[0],Am[3]] if X else [Am[1],Am[3]],4 if X else 2,PT,BP_)
    for i in range(4):
        a=wE+i*d;hitt(a,1.2);P(fx,whoosh(.3),a-.22,.8,.3*(-1)**i);P(mus,key((77,79,81,84)[i],1),a,.6)
        if i==0:click(a+.05*d,1.3);P(fx,riser(.34*d),a+.08*d,.4);click(a+.46*d,1.5);P(fx,pop(300,2),a+.47*d,.8)
        if i==1:
            for k,u in enumerate((.28,.5,.72)):click(a+u*d,1.5);P(fx,bell((81,84,88)[k],.8),a+u*d+.02,.4)
        if i==2:
            for k in range(13):P(fx,tap(),a+(.04+.32*k/13)*d,.8 if X else .5,(-1)**k*.2)
            for k,u in enumerate((.42,.58,.74)):P(fx,pop(300+k*110,2),a+(u+.05)*d,.8);P(mus,key((76,81,84)[k],.8),a+(u+.06)*d,.5)
        if i==3:P(fx,riser(.55*d),a+.03*d,.45);P(fx,thunk(),a+.62*d,1.2);shine(a+.63*d,.7)
    # everything into one window, and he closes it
    b=jE+(1.5 if X else 1)
    for i in range(20 if X else 14):u=i/(20 if X else 14)*(b-jE-.76)+.36;P(fx,pop(240+i*30,1.6),jE+u,.45,rng.uniform(-.5,.5));P(fx,whoosh(.2),jE+u-.2,.25)
    pad(jE,b-.17,1,800,.5);P(fx,riser(b-jE-.25),jE+.05,.8);HOLE.append((b-.16,b-.02))
    P(fx,boom(2),b,1.9);hitt(b,1.9);P(drm,snare(),b,.95);P(drm,crash(2.6),b,.5);P(fx,thunk(),b+.02,1.5);put2(mus,sup([57,60,64,69,76],1.6,2800,a=.004,r=.9),b,.6);bs(33,b,1.4,1);shine(b+.15,.8)
    P(fx,whoosh(.25),b+.42,.5);P(fx,thunk(),b+.55,.9);P(mus,key(81,1.6),b+.5,.6);P(fx,whoosh(.3),b+.95,.6);P(fx,pop(260,2.4),b+1.15,.7);click(b+1.5,1.8);P(mus,key(84,1.4),b+1.5,.6);P(mus,key(76,1.2),b+1.75,.4)
    beat(b+1,EN-1,True,.3);line(b+1,EN-1,[Am[0],Am[1]],4,PT,BP_);P(fx,whoosh(.9),EN-.98,1);P(fx,riser(.5),EN-.55,.2)
if V=='m8':   # the hunt, the long film: dread, silence, the bite, the run, the wall, the name
    pad(0,9.6,0,480,.55);P(fx,boom(1.6),0,.9)
    for i in range(18):
        a=i*.5
        P(drm,kick(),a,.38+.012*i);bs(28 if i<7 or i>13 else 24,a,.5,.4)
        if i>4:P(drm,hat(.03),a+.25,.14+.01*i)
    for i,q in enumerate(np.arange(.1,9,.21)):P(fx,tick(),q,.26,(-1)**i*.4)
    P(fx,whoosh(1.2),2.55,1.0);P(fx,whoosh(.35),3.45,.35);P(mus,key(64,1.8),3.5,.5);P(fx,whoosh(.35),4.2,.35);P(mus,key(63,1.8),4.25,.5)
    P(fx,whoosh(1.3),5.65,1.1);P(fx,boom(1.8),6.4,1.1)
    for i,q in enumerate(np.arange(6,8.6,.07)):P(fx,tick(),q,.2,rng.uniform(-.8,.8))
    for a in(6.55,7.05):P(fx,whoosh(.3),a-.1,.5);P(fx,thunk(),a+.12,1.0);P(mus,key(59 if a>7 else 60,1.5),a+.1,.55)
    P(fx,whoosh(.9),8.45,1.1);P(fx,riser(.75),9.0,.8);P(fx,whoosh(.5),9.1,.5);HOLE.append((9.79,9.965))
    P(fx,boom(2),10,1.9);hitt(10,1.9);P(drm,snare(),10,1.0);P(drm,crash(2.4),10,.5);P(fx,thunk(),10.03,1.6);bs(28,10,1.4,.9);put2(mus,sup([64,67,71,76],.9,2600,a=.004,r=.6),10,.55)
    for i in range(5):P(fx,thunk(),10.45+i*.06,.28,(-1)**i*.4)
    P(fx,riser(.7),10.95,.6);P(fx,whoosh(.5),11.2,1.2);P(fx,pop(300,2),11.62,.6);P(drm,snare(),11.75,.3);P(drm,snare(),11.875,.4)
    PT=((0,.62),(.75,.42),(1.5,.55),(2.75,.42),(3.5,.5));BP_=((0,0),(.5,0),(.75,12),(1.5,0),(2,7),(2.75,10),(3,12),(3.5,3))
    beat(12,18,True,.42);line(12,18,Em,4,PT,BP_)
    for i in range(7):
        a=12+i;P(fx,whoosh(.4),a-.3,1.0,.3*(-1)**i);hitt(a,1.0 if i%2 else 1.25)
        if i%2==0:P(drm,crash(1),a,.2)
        if i<6:
            P(fx,pop(380+i*45,1.9),a+.6,.55,.2);P(mus,key((76,79,83,81,84,88)[i],1),a+.04,.6,.2);P(mus,key((83,86,90,88,91,95)[i],.8),a+.29,.38,-.2)
            for k in range(3):P(drm,hat(.02),a+.875+k*.04,.25)
    pad(18,19.1,1,700,.45);bs(24,18,.9,.8);P(fx,whoosh(.3),18.5,.5);P(fx,thunk(),18.62,1.1);P(fx,riser(.6),18.4,.6);HOLE.append((18.93,18.985))
    P(fx,boom(1.6),19,1.4);hitt(19,1.4);P(drm,crash(2.2),19,.45)
    for i in range(26):P(fx,pop(260+i*26,1.7),19.02+i*.045,.34,rng.uniform(-.7,.7))
    for i in range(10):P(mus,key((64,67,71,76,79,83,88,91,95,100)[i],1),19.05+i*.1,.42,(-1)**i*.35)
    beat(19,21.5,True,.45);line(19,21.5,[Em[2],Em[3]],4,PT,BP_);P(fx,riser(.7),21.2,.6);P(fx,whoosh(.6),21.4,1.2)
    beat(22,27,True,.45);line(22,27,[Em[0],Em[1],Em[2]],4,PT,BP_)
    for i,a in enumerate((22,23.5,24.5,26)):P(fx,whoosh(.35),a-.25,1,.3*(-1)**i);hitt(a+.03,1.3);P(drm,crash(1),a,.2);P(fx,boing(.25),a+.08,.14);P(mus,key((76,79,83,88)[i],1.2),a+.03,.6)
    for i in range(3):click(23.8+i*.25,1.1);P(fx,bell((83,86,91)[i],.9),23.82+i*.25,.45,.2)
    for i in range(3):P(fx,whoosh(.18),24.98+i*.25,.6);P(fx,pop(300+i*110,2),25.12+i*.25,.9);P(mus,key((79,83,88)[i],.9),25.14+i*.25,.6)
    shine(25.7,.8);P(fx,thunk(),26.2,.8)
    P(fx,whoosh(.5),26.9,1.1);pad(27,28.4,0,700,.4);P(fx,whoosh(.5),27.4,.6);P(fx,riser(.75),27.6,.7);HOLE.append((28.30,28.465))
    P(fx,boom(2),28.5,1.8);hitt(28.5,1.9);P(drm,snare(),28.5,.9);P(drm,crash(2.4),28.5,.5);P(fx,thunk(),28.52,1.4);put2(mus,sup([64,67,71,76],1.6,2800,a=.004,r=.9),28.5,.6);bs(28,28.5,1.4,1);shine(28.65,.8)
    for a,n in((29.25,79),(29.5,83)):P(fx,whoosh(.25),a-.05,.5);P(mus,key(n,1.6),a+.05,.6);P(fx,thunk(),a+.08,.7)
    beat(30,32,False,.3);line(30,32,[Em[0]],4,((0,.55),(1.5,.4),(2.5,.45)),((0,0),(.75,12),(1.5,0),(2,7),(3,0)));P(fx,whoosh(.3),30.22,.7);P(fx,pop(260,2.4),30.45,.7);click(31,1.3);P(mus,key(88,1.4),31,.6);P(mus,key(83,1.2),31.25,.4);P(fx,whoosh(1.1),31.95,1.0);P(fx,riser(.5),32.4,.2)
if V=='m7':   # the hunt: almost nothing, silence, the bite, then it runs
    pad(0,4.2,0,500,.55);P(fx,boom(1.4),0,.9)
    for i in range(8):
        a=i*.5
        if a<4:P(drm,kick(),a,.42);bs(28,a,.55,.4);P(drm,hat(.03),a+.25,.16)
    for i,q in enumerate(np.arange(.1,4.1,.21)):P(fx,tick(),q,.32,(-1)**i*.4)
    P(fx,whoosh(1.1),1.6,1.0);P(mus,key(64,1.6),2.5,.5);P(mus,key(63,1.6),3.0,.5);P(fx,whoosh(.35),2.45,.35);P(fx,whoosh(.35),2.95,.35)
    P(fx,riser(.8),3.5,.75);P(fx,whoosh(.6),3.6,.6);HOLE.append((4.30,4.465))
    P(fx,boom(1.8),4.5,1.8);hitt(4.5,1.9);P(drm,snare(),4.5,1.0);P(drm,crash(2.2),4.5,.5);P(fx,thunk(),4.53,1.6);bs(28,4.5,1.2,.7);put2(mus,sup([64,67,71,76],.6,2600,a=.004,r=.4),4.5,.55)
    for i in range(5):P(fx,thunk(),4.95+i*.06,.28,(-1)**i*.4)
    P(fx,riser(.5),5.15,.6);P(fx,whoosh(.5),5.2,1.2);P(fx,pop(300,2),5.62,.6);P(drm,snare(),5.75,.3);P(drm,snare(),5.875,.4)
    beat(6,12,True,.42);line(6,12,Em,4,((0,.62),(.75,.42),(1.5,.55),(2.75,.42),(3.5,.5)),((0,0),(.5,0),(.75,12),(1.5,0),(2,7),(2.75,10),(3,12),(3.5,3)))
    for i in range(7):
        a=6+i;P(fx,whoosh(.4),a-.3,1.0,.3*(-1)**i);hitt(a,1.0 if i%2 else 1.25)
        if i%2==0:P(drm,crash(1),a,.2)
        if i<6:
            P(fx,pop(380+i*45,1.9),a+.6,.55,.2);P(mus,key((76,79,83,81,84,88)[i],1),a+.04,.6,.2);P(mus,key((83,86,90,88,91,95)[i],.8),a+.29,.38,-.2)
            for k in range(3):P(drm,hat(.02),a+.875+k*.04,.25)
    for i in range(4):
        a=12+i*.42;P(fx,whoosh(.25),a-.12,.8,.4*(-1)**i);P(fx,thunk(),a+.05,1.3);P(drm,snare(),a+.05,.55);bs((28,31,35,38)[i],a+.05,1,.3);stab(Em[(0,2,1,3)[i]],a+.05,.6)
    P(fx,riser(.55),13.55,.5);P(fx,whoosh(.55),13.85,1.1);P(fx,whoosh(.35),14.25,.6);HOLE.append((14.83,14.96))
    P(fx,boom(1.8),15,1.6);hitt(15,1.8);P(drm,snare(),15,.8);P(drm,crash(2),15,.45);P(fx,thunk(),15.02,1.4);put2(mus,sup([64,67,71,76],1.2,2800,a=.004,r=.7),15,.6);bs(28,15,1.2,.8);shine(15.12,.8)
    P(fx,whoosh(.25),15.2,.7);P(fx,pop(260,2.4),15.42,.6);click(15.75,1.3);P(mus,key(88,1.2),15.75,.6);P(mus,key(83,1),16,.4);K(15.5,.6);K(16,.6);P(fx,whoosh(.9),16.05,1.0);P(fx,riser(.5),16.4,.25)
if V=='m5':   # the two brothers: dry, funky, every cut on the beat
    P(fx,boom(.8),0,.5);bs(40,0,.7);P(fx,whoosh(.3),.06,.6);P(fx,bell(88,1.4),.34,.9);P(fx,thunk(),.34,.9);shine(.36,.9);P(mus,key(83,1.2),.5,.6);P(mus,key(88,1.2),.75,.6);P(fx,tick(),.98,1)
    for q in(0,.5,1):K(q,.6);P(drm,hat(.04),q+.25,.35)
    hitt(1.5,1.3);bs(28,1.5,1,.7);P(fx,pop(200,2.4),1.62,1);P(fx,thunk(),2.0,1.7);P(drm,snare(),2.0,.7);P(mus,key(64,1.2),2.0,.8);P(mus,key(63,1.2),2.36,.7);bs(27,2.36,.9,.5);P(fx,tick(),2.4,1)
    P(fx,riser(.7),2.3,.5);P(fx,whoosh(.35),2.95,1);hitt(3.3,1.5);P(drm,crash(1.2),3.3,.25);P(fx,boing(.4),3.33,.4);P(fx,whoosh(.4),3.52,.8);P(fx,thunk(),3.86,1.2);ooo([(3.55,76),(3.8,83)],.35,.1)
    for i in range(9):P(fx,tap(),3.74+i*.045,.9,(-1)**i*.35);P(fx,pop(300+i*35,1.6),3.76+i*.045,.22,(-1)**i*.3)
    for i in range(4):P(drm,snare(),4.05+i*.11,.12+.08*i)
    beat(4.5,10.5);line(4.5,7.5,Em,2,((0,.6),(.75,.4),(1.5,.5)),((0,0),(.5,0),(.75,12),(1.25,0),(1.5,7)))
    line(7.5,10.5,[Em[0],Em[1],Em[0]],2,((.5,.55),(1.25,.4)),((0,0),(.25,0),(.75,10),(1,12),(1.5,3),(1.75,5)))
    for i in range(3):
        a=4.5+i;P(fx,whoosh(.35),a-.26,.9);hitt(a+.1,1.0);P(fx,boing(.25),a+.11,.22);P(fx,pop(420+i*60,1.8),a+.3,.6,.3)
        for k,n in enumerate((76,79,83)):P(mus,key(n+(0,3,7)[i],.7),a+.25+k*.125,.4,.25)
        P(fx,whoosh(.25),a+.72,.5)
        b=7.5+i;P(fx,whoosh(.4),b-.3,.9,.3);P(fx,thunk(),b+.1,.7);P(fx,riser(.25),b+.27,.35);click(b+.5,1.2);P(fx,pop(260+i*40,2.4),b+.5,1.1);P(fx,bell((83,86,88)[i],.9),b+.53,.6,.2);P(fx,bell((88,91,95)[i],.9),b+.62,.5,-.2);P(fx,whoosh(.2),b+.62,.4)
    P(fx,riser(.6),10.4,.6);P(fx,whoosh(.4),10.45,1);bs(40,10.5,1,.4);K(10.5);HOLE.append((10.94,10.99))
    P(fx,boom(1.5),11,1.4);hitt(11,1.6);P(drm,crash(2),11,.45);shine(11.03,1.2);P(fx,whoosh(.35),11.12,.5);P(fx,thunk(),11.62,1.0);ooo([(11.1,83),(11.3,88)],.42,.2)
    line(11,12,[Em[2]],2,((0,.6),(.75,.45),(1.5,.5)),((0,0),(.75,12),(1.5,7)));K(11.5);P(drm,snare(),11.5,.5)
    for i in range(4):P(drm,snare(),11.6+i*.1,.1+.08*i)
    beat(12,14);line(12,14,[Em[0],Em[3]],2,((0,.6),(.5,.4),(.75,.4),(1.5,.55)),((0,0),(.5,12),(.75,0),(1,7),(1.5,10),(1.75,12)))
    for i in range(4):P(fx,whoosh(.25),11.88+i*.5,.7,.3*(-1)**i);hitt(12+i*.5,.7);P(mus,key((76,79,83,88)[i]+12*0,.8),12+i*.5,.7)
    for i,q in enumerate(np.arange(12,13.95,.2)):P(fx,tap(),q,.5,(-1)**i*.3)
    P(fx,whoosh(.4),13.95,1.1);hitt(14.36,1.3);P(drm,crash(1.6),14.36,.3)
    for i in range(9):P(fx,tap(),14.32+i*.04,.8,(-1)**i*.35)
    beat(14.5,16.5);line(14.5,16.6,[Em[0],Em[2]],2,((0,.6),(.75,.4),(1.5,.5)),((0,0),(.75,0),(1,12),(1.5,7)))
    P(fx,pop(260,2.6),15.02,1.1);click(15.75,1.2);shine(15.78,1);P(mus,key(88,1.2),15.75,.6);P(mus,key(83,1),16,.5);P(fx,riser(.45),16.5,.4);P(fx,whoosh(.4),16.58,.9)
if V=='m4':   # the bridge in 17 s: tight plucks, snap, silence, drop at 8
    def scr(d):n=T(d);return rng.normal(0,1,len(n))*np.minimum(1,n*60)*np.minimum(1,(d-n)*30)*(.5+.5*np.sin(2*np.pi*11*n))*.05
    pad(0,3.9,0,700,.5);pad(3.9,4.75,2,760,.5);pad(5.1,7.9,1,520,.5)
    for q in np.arange(0,4,.5):K(q,.5);P(drm,hat(.03),q+.25,.3)
    for i,n in enumerate((76,79,83,79,76,81,79,74)):P(mus,key(n,1.1),i*.5,.8,.2*(-1)**i)
    for i,a in enumerate((.22,1.17,2.12,3.07)):
        P(fx,whoosh(.28),max(0,a-.26),.7);P(fx,scr(.35),a,1.4);P(fx,thunk(),a+.27,1.5);P(fx,pop(300+i*50,1.8),a+.36,.9,.2)
    for i in range(3):P(fx,scr(.35),3.95+i*.17,1.3);P(fx,boing(.4),3.97+i*.17,.4)
    P(fx,riser(.7),4.05,.6);P(fx,boing(.5),4.7,1);P(fx,boom(1),4.77,1.1)
    for i,q in enumerate(np.arange(5.0,5.7,.17)):P(fx,tap(),q,1.0,(-1)**i*.2)
    P(mus,key(75,1.2),5.8,.8);P(mus,key(71,1.2),6.2,.75);P(mus,key(67,1.4),6.6,.7)
    for i,q in enumerate(np.arange(6.2,6.95,.14)):P(fx,tap(),q,1.0-.13*i,-.3)
    for q,n in((7.0,71),(7.25,76),(7.5,79)):P(mus,key(n,1),q,.75);P(fx,tick(),q,1)
    P(fx,riser(.9),7.0,.8);P(fx,whoosh(.45),7.5,1);ooo([(7.62,64),(7.8,79)],.42,-.2)
    for i in range(4):P(drm,snare(),7.5+i*.115,.14+.07*i)
    HOLE.append((7.94,7.99))
    P(fx,boom(1.4),8,1.3);P(drm,crash(2.2),8,.45);shine(8.05,1.1);beat(8,14.7);line(8,14.9,Em,4,((0,.6),(.75,.4),(1.5,.52),(2.75,.42),(3.5,.4)),((0,0),(.5,0),(1,12),(1.5,0),(2,7),(2.75,0),(3.25,10),(3.5,12)))
    for q in np.arange(8,14.5,.5):
        for k in(1,3):P(drm,hat(.018),q+k*.125,.16)
    for i,q in enumerate(np.arange(8,11,.25)):P(mus,key((76,79,83,88)[i%4]-(0,4,0)[i//4],.7),q,.42,.25*(-1)**i)
    for a in(8.41,8.82):P(fx,whoosh(.3),a,.6);P(fx,thunk(),a+.38,1.1)
    for i,q in enumerate((8.86,9.31,9.99,10.44)):P(fx,pop(360+i*50,2),q,.9);P(fx,bell((79,83,88,91)[i],.8),q+.03,.45,.2*(-1)**i)
    P(fx,riser(.6),10.45,.5);shine(11,1.3);P(fx,boom(1.1),11,.9);P(drm,crash(1.6),11,.35)
    P(fx,thunk(),11.5,1.1);P(mus,key(88,1),11.5,.7);P(fx,pop(300,2.2),11.8,.7);ooo([(11.7,79),(12,83)],.42,.2)
    for i,q in enumerate(np.arange(11.75,14.4,.21)):P(fx,tap(),q,.45,(-1)**i*.25)
    for i,n in enumerate((76,79,83,88,86,83,88,91)):P(mus,key(n,1),12.5+i*.25,.5,.2*(-1)**i)
    click(13.55,1);shine(13.65,1)
    for i in range(6):P(fx,bell((88,91,95,93,88,91)[i],.6),13.62+i*.165,.22,.3*(-1)**i)
    P(fx,whoosh(.45),14.7,1);HOLE.append((14.94,14.99))
    P(fx,boom(1.4),15,1.3);P(drm,crash(2),15,.45);shine(15.2,1.1);P(fx,pop(280,2.4),15.55,1);beat(15,16.6);line(15,16.6,[Em[0],Em[2]],4,((0,.6),(.75,.4),(1.5,.5),(2.5,.45)),((0,0),(.75,0),(1.5,12),(2,7),(3,10)))
    for i,n in enumerate((76,79,83,88)):P(mus,key(n,1),15.02+i*.25,.55,.2)
    P(fx,whoosh(.45),16.55,.8)
t=S2[J2:].replace("mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.4","f=int(.012*SR);mix[:f]*=np.linspace(0,1,f)[:,None];mix[-f:]*=np.linspace(1,0,f)[:,None]");exec(t)
