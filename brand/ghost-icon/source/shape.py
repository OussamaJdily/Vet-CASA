import numpy as np,cv2,json
N=2400;s=1000/N;y,x=np.mgrid[0:N,0:N].astype(np.float32)*s
def c(px,py,r):return np.hypot(x-px,y-py)-r
def cap(a,b,ra,rb):
    ax,ay=a;bx,by=b;dx,dy=bx-ax,by-ay;t=np.clip(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1);return np.hypot(x-ax-t*dx,y-ay-t*dy)-(ra+(rb-ra)*t)
def su(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def rc(a,b,ra,rb):
    d=None
    for t in np.linspace(0,1,130):e=c(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,ra+(rb-ra)*t);d=e if d is None else np.minimum(d,e)
    return d
def ghost():
    D=(545,396);d=None
    for p,r in [((706,716),90),((502,742),114),((296,712),88)]:e=rc(D,p,238,r);d=e if d is None else su(d,e,.01+20*np.clip((y-560)/160,0,1))
    return d
def path(d,step=17):
    m=cv2.GaussianBlur((d<0).astype(np.float32),(0,0),5);cs,_=cv2.findContours((m>.5).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);p=max(cs,key=len)[:,0].astype(float)*s
    # smooth the pixel steps along the curve
    k=np.exp(-.5*(np.arange(-30,31)/10)**2);k/=k.sum();p=np.stack([np.convolve(np.r_[p[-30:,i],p[:,i],p[:30,i]],k,'valid') for i in(0,1)],1)
    L=np.r_[0,np.cumsum(np.hypot(*(np.diff(np.r_[p,p[:1]],axis=0).T)))];n=int(L[-1]/step);u=np.linspace(0,L[-1],n,endpoint=False);P=np.r_[p,p[:1]];q=np.stack([np.interp(u,L,P[:,i]) for i in(0,1)],1)
    o=f'M{q[0][0]:.1f} {q[0][1]:.1f}'
    for i in range(n):
        a,b,c_,e=q[i-1],q[i],q[(i+1)%n],q[(i+2)%n];h=b+(c_-a)/6;g=c_-(e-b)/6;o+=f'C{h[0]:.1f} {h[1]:.1f} {g[0]:.1f} {g[1]:.1f} {c_[0]:.1f} {c_[1]:.1f}'
    return o+'Z'
json.dump({'g':path(ghost())},open('shape.json','w'));print(len(open('shape.json').read()))
