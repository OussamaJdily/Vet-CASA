# the street: metal shutters, knocks, krakeb, a heavy low end. 120 bpm. all synthesised here
import json,sys;V=sys.argv[1];K=json.load(open('time.json'))[V];src=open('../m32/score.py').read().split('ASK,BLD')[0].replace('D=21.0','D=%s'%K['DUR']).replace('default_rng(12)','default_rng(34)');exec(src)
KN,PULL,GO,SH,Ln,TW,LAND,SV,SL,WIN,OP,CTA,TAP,SLAM=[K[k] for k in('KN','PULL','GO','SH','L','TW','LAND','SV','SL','WIN','OP','CTA','TAP','SLAM')];END=K['DUR']
at=lambda i:SH+(i-1)*Ln+.26+(.12 if Ln>1.5 else 0)
HIT=[np.floor(at(i)*4+.5)/4 for i in range(1,7)]
def metal(f=190,d=.5,b=11):
    u=T(d);x=sum(np.sin(2*np.pi*f*r*u+k)*np.exp(-u*b*(1+.35*k)) for k,r in enumerate((1,1.47,2.09,2.76,3.61,5.2,7.1)))/4;return x+bp(nz(d),700,5200)*np.exp(-u*42)*.7
def krak(g_=1):u=T(.09);return (sum(np.sin(2*np.pi*f*u) for f in(2480,3730,5210,6890))/4+hp(nz(.09),4500)*.5)*np.exp(-u*62)*g_
def rattle(d,up=True):          # slats running over the guide rail
    n=int(d*R);o=np.zeros(n+4000);t=0;i=0
    while t<d:
        q=t/d;v=.35+.65*np.sin(np.pi*min(1,q*1.05));c=bp(nz(.03),500+900*q*(1 if up else -.5)+300,6500)*np.exp(-T(.03)*150);j=int(t*R);o[j:j+len(c)]+=c[:len(o)-j]*v*(.8+.4*rng.random());t+=.030-.014*np.sin(np.pi*q);i+=1
    return o+np.pad(bp(nz(d),180,900)*np.sin(np.pi*np.arange(n)/n),(0,4000))*.35
def slam():return np.concatenate([metal(92,1.0,5)*1.0+np.pad(boom(1.1),(0,int(R*.1)))[:int(R*1.0)]])
def b808(n,d):u=T(d);f=midi(n);return np.tanh(2.4*np.sin(2*np.pi*(f*u+f*.5*(1-np.exp(-u*40))/40)))*np.exp(-u*1.7)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.03)
RT=[33,33,36,31];CH=[(57,60,64),(57,60,64),(60,64,67),(55,59,62)]
DROP=HIT[0];B=.5;stop=lambda a:(TW and LAND-.5<=a<LAND) or WIN+.0<=a<OP or a>=SLAM-.3
# street at night
u=T(DROP);amb=lp(nz(DROP),380)*.10*(1+.4*np.sin(2*np.pi*.4*u));amb[-4000:]*=np.linspace(1,0,4000);put(amb,0,1,0,.2);put(np.sin(2*np.pi*55*u)*.10*np.minimum(1,u/.02)*np.minimum(1,(DROP-u)/.05),0,1)
put(slam(),0,.55,0,.4)
for i,k in enumerate(KN):put(metal(185+6*(i%2),.5,12),k,.62,.12*(-1)**i,.55);put(lp(nz(.12),300)*np.exp(-T(.12)*30),k,1.1)
put(whoosh(.7,250,2600,.5),PULL-.25,.40,0,.2)
for j in range(6):put(metal(240+31*j,.25,20),PULL+.42+j*.09,.20,-.6+j*.24,.5);put(whoosh(.5,700,3200,.6),GO-.55+j*.075,.09,-.4+j*.16)
put(whoosh(.8,180,7000,.9),DROP-.75,.60,0,.2)
u=T(.7);put(lp(nz(.7),900)*(1+np.sin(2*np.pi*38*u))*np.sin(np.pi*u/.7),GO+.05,.30,-.3)
# groove
for n in range(int(END/B)+1):
    a=n*B
    if a+1e-6<np.floor(DROP/B)*B or stop(a):continue
    q=n%4;c=(n//4)%4
    if q==0 or q==2:
        put(kick(),a,.86);i=int(a*R);e=1-.6*np.exp(-T(.26)*13);sc[i:i+len(e)]*=e
        if q==2:put(kick(),a-.125 if a-.125>DROP else a,.30)
    if q in(1,3):put(clap(),a,1.05,0,.35);put(metal(330,.16,34),a,.13,.2,.2)
    for k,v in enumerate((1,.45,.75)):put(krak(v),a+k*B/3,.17,.45*(-1)**k,.12)      # krakeb gallop
    if q==0:
        for o,m,d in((0,0,.7),(1.5,0,.24),(2,0,.45),(3,3,.24),(3.5,-2,.24)):
            if not stop(a+o*B):put(b808(RT[c]+m,d),a+o*B,.42,0,0,1)
        for k,m in enumerate((0,1,2,1,0,2)):
            if not stop(a+k*.333) :put(pluck(midi(CH[c][m]+(12 if k%3 else 0)),.45,9),a+[0,.375,.75,1.0,1.375,1.75][k],.085,.4*(-1)**k,.4,1)
    if q in(0,2):put(stab(CH[c],.24),a+.25,.055,.3*(-1)**n,.35,1)
# six openings, each with its own sound
def shutter(a):put(rattle(.55),a-.03,.55,0,.25)
for i,h in enumerate(HIT):
    put(boom(1),h,.55);put(whoosh(.5,500,3400,.7),h-.62,.20,-.3,.1)
    for k in range(3):put(krak(.6),h-.21+k*.06,.22,.1)
    if i==0:shutter(h);u=T(.9);put(hp(nz(.05),2500)*np.exp(-T(.05)*90),h,.6);put(np.sin(2*np.pi*(5200*u+1500*u*u))*np.exp(-u*3)*np.minimum(1,u/.05),h+.05,.028,.3,.3)
    if i==1:[put(bp(nz(.07),900,5200)*np.exp(-T(.07)*55),h+k*.035,.55,-.5+k*.14,.2) for k in range(8)];put(metal(130,.5,9),h+.10,.35,0,.4)
    if i==2:u=T(.5);put(bp(nz(.5),2600,9000)*(.55+.45*np.sign(np.sin(2*np.pi*115*u)))*np.sin(np.pi*u/.5),h,.24,.2);[put(metal(210+30*k,.2,24),h+.28+k*.055,.22,-.5+k*.17,.3) for k in range(6)]
    if i==3:[put(krak(1),h+.55*(k/11)**.8,.28,-.6+k*.11,.2) for k in range(12)];put(whoosh(.55,900,3800,.5),h,.30,.3)
    if i==4:[put(pluck(midi((69,72,76,79,81,84,88,91,93,96)[k]),.3,14),h+k*.045,.15,-.6+k*.13,.35) for k in range(10)]
    if i==5:u=T(.22);put(bp(nz(.16),500,4200)*np.exp(-T(.16)*26)*(1+np.sin(2*np.pi*70*T(.16))),h,.85,0,.15);put(metal(105,.6,8),h+.03,.5,0,.4)
    for k in range(4):put(pop(760+90*k),h+.52+k*.09,.10,(-.5,.5,-.2,.2)[k],.25)
if TW:
    put(whoosh(.7,300,5200,.6),TW-.35,.45);st=(LAND-TW-.35)/6
    for k in range(6):put(whoosh(.34,3200-200*k,700,.45),TW+.42+k*st,.24,.3*(-1)**k,.1);put(tick() if 0 else bp(nz(.05),1200,5200)*np.exp(-T(.05)*110),TW+.42+k*st+st*.7,.4,0,.2)
put(whoosh(.5,400,2200,.8),LAND-.45,.34);put(slam(),LAND,.62,0,.45)
for k in range(5):a=(SV+k*SL) if k<4 else WIN;[put(bp(nz(.02),900,5200)*np.exp(-T(.02)*220),a-.1+j*.0125,.42,-.3+j*.03,.12) for j in range(20)];put(metal(150,.3,16),a+.1,.26,0,.3)
u=T(.55);put(lp(nz(.55),900)*(1+np.sin(2*np.pi*38*u))*np.sin(np.pi*u/.55),WIN-.05,.34,-.2)
for k in range(8):put(krak(.8),OP-.55+k*.058,.20,.1*(-1)**k)
put(whoosh(.6,200,8000,.95),OP-.58,.35);put(krak(1),OP-.03,.7,0,.3)
put(rattle(.62),OP,.80,0,.35);put(boom(1.3),OP+.02,.8);put(boom(1.2),OP+.46,.5)
for i,n in enumerate((45,57,64,69,72,76)):put(pluck(midi(n),1.6,2.6),OP+.02+i*.03,.15,-.5+i*.2,.8)
for i in range(6):put(pop(560+i*70),OP+.52+i*.05,.11,-.5+i*.2,.3)
put(whoosh(.3,900,3200,.7),CTA-.08,.22);ck=bp(nz(.03),1500,6500)*np.exp(-T(.03)*330);put(ck,TAP,1,.2,.2);put(ck,TAP+.08,.4,.2,.2)
for i,n in enumerate((45,57,61,64,69,73,81)):put(pluck(midi(n),2.2,2.0),TAP+.02+i*.03,.15,-.5+i*.16,.9)
put(b808(33,1.3),TAP+.02,.42)
put(rattle(.28,False),SLAM-.08,.6,0,.2);put(slam(),SLAM+.18,.85,0,.3)
L+=BU[:,0]*sc;Q+=BU[:,1]*sc
for b_,s in((L,1),(Q,2)):r2=np.random.default_rng(s);v=T(1.3);b_+=hp(fftconvolve(DR,r2.standard_normal(len(v))*np.exp(-v*4.6))[:M],260)*.034
o=np.tanh(np.stack([L,Q],1)[:N]*1.1);fo=int(.05*R);o[-fo:]*=np.linspace(1,0,fo)[:,None];o/=abs(o).max()*1.06;w.write('t%s.wav'%V,R,(o*32767).astype(np.int16))
for i in range(int(END*2)):s=o[i*R//2:(i+1)*R//2];print(f"{i/2}:{20*np.log10(np.sqrt((s**2).mean())+1e-6):.0f}",end=' ')
print()
