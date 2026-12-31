# original loop score for the card wheel, 12 s, 120 bpm. python au.py -> h.wav
import os;os.chdir('../v13')
s=open('au.py').read();a=s.index('# 0-2 nobody');exec(s[:a]);os.chdir('../v16')
N=int(12*SR);mus,bas,drm,fx=[np.zeros((N,2)) for _ in range(4)]
kk=[];HOLE=[]
kk+=groove(0,12)
for b in range(6):pad(b*2,b*2+2,b%4,1300,.2)
for r0 in(0,8):
    for q,n in RIFF:
        t_=(r0+q)*B
        if t_<11.8:put(mus,key(n,.7),t_,.5,.25*(-1)**int(q*4))
for i in range(8):
    t0=i*1.5;put(fx,whoosh(.5),t0+.975-.3,1.0,.3*(-1)**i)       # the turn, at its fastest .975 s after the hold
    for k in range(5):put(fx,tick(),t0+.80+k*.075,.35,.2)         # ratchet
    click(t0+1.42,.8);put(fx,bell((76,79,83,88,84,83,79,88)[i],.5),t0+1.44,.22,.2)
ooo([(.05,71),(.3,76),(.45,76)],.3,.3);ooo([(10.6,83),(10.8,88),(11.1,83)],.3,.3);put(fx,pop(700,1.6),10.75,.6)
t=S2[J2:].replace("mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.4","f=int(.012*SR);mix[:f]*=np.linspace(0,1,f)[:,None];mix[-f:]*=np.linspace(1,0,f)[:,None]");exec(t)
