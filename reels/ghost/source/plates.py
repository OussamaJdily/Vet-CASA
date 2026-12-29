import cv2,numpy as np,sys,os
from scipy import ndimage as nd
n=int(sys.argv[1]);p=f'src/{n}_x4.png';S=4
im=cv2.imread(p) if os.path.exists(p) else cv2.resize(cv2.imread(f'src/{n}.jpg'),None,fx=4,fy=4,interpolation=cv2.INTER_LANCZOS4)
im=im.astype(np.float32)/255;H,W=im.shape[:2];lum=im.mean(2);yy,xx=np.mgrid[0:H,0:W].astype(np.float32);CO=np.array([0x55,0x4D,0xFE],np.float32)/255
Q={1:[(142,215),(607,219),(606,518),(141,518)],2:[(141,103),(403,85),(422,290),(159,328)],3:[(175,512),(517,514),(573,990),(206,1008)],4:[(296,156),(567,152),(509,363),(230,360)]}[n];Q=np.array(Q,np.float32)*S
def over(b,c,a):a=a[...,None];return b*(1-a)+c*a
def blur(m,s):return cv2.GaussianBlur(m,(0,0),s)
def refine(mask,Q):   # fit the four screen edges on the white area
    L=[]
    for i in range(4):
        a,b=Q[i],Q[(i+1)%4];d=(b-a)/np.linalg.norm(b-a);nrm=np.array([d[1],-d[0]]);P=[]
        for u in np.linspace(.12,.6 if (n==3 and i==3) else .88,60):
            if n==3 and i==3:u=1-u      # left edge: hand covers the bottom
            if n==1 and i==0 and .4<u<.6:continue   # notch
            c=a+(b-a)*u;t=np.arange(-26,26,.5);s=nd.map_coordinates(mask,[c[1]+nrm[1]*t,c[0]+nrm[0]*t],order=1);k=np.where(s<.5)[0];k=k[k>30] if s[52]>.5 else k
            k=np.where((s[:-1]>=.5)&(s[1:]<.5))[0]
            if len(k):P.append(c+nrm*t[k[-1]])
        v=cv2.fitLine(np.array(P,np.float32),cv2.DIST_HUBER,0,.01,.01).ravel();L.append(v)
    o=[]
    for i in range(4):
        a,b=L[i-1],L[i];A=np.array([[a[0],-b[0]],[a[1],-b[1]]]);t=np.linalg.solve(A,b[2:]-a[2:]);o.append(a[2:]+a[:2]*t[0])
    return np.array(o,np.float32)
def warp(f,Q,k=1):
    s=cv2.imread(f,cv2.IMREAD_UNCHANGED).astype(np.float32)/255;h,w=s.shape[:2];s=blur(s,.6);M=cv2.getPerspectiveTransform(np.array([(0,0),(w,0),(w,h),(0,h)],np.float32),Q);return cv2.warpPerspective(s[...,:3],M,(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE),M,(w,h)
def ball(img,X,Y,R,mode,k=1):
    mode=mode if os.path.exists(f'ball_{mode}.png') else 'dark';b=cv2.imread(f'ball_{mode}.png',cv2.IMREAD_UNCHANGED).astype(np.float32)/255;s=int(round(2*R*1.05));b=cv2.resize(b,(s,s),interpolation=cv2.INTER_AREA);M=np.float32([[1,0,X-s/2],[0,1,Y-s/2]]);b=cv2.warpAffine(b,M,(W,H));a=b[...,3];b[...,0]+=.10*b[...,2]*(1-b[...,0]);b[...,1]+=.05*b[...,2]*(1-b[...,1]);return over(img,(b[...,:3]*k).clip(0,1),a),a
def who(f,X,Y,R,fw=3.3,cy=.32):   # the character, head centre at X,Y
    b=cv2.imread(f,cv2.IMREAD_UNCHANGED).astype(np.float32)/255;h0,w0=b.shape[:2];q=R/(w0/fw)
    if q<.6:k_=max(q*1.0,.05);b=cv2.resize(b,None,fx=k_,fy=k_,interpolation=cv2.INTER_AREA);h0,w0=b.shape[:2];q=R/(w0/fw)
    b=cv2.warpAffine(b,np.float32([[q,0,X-q*w0/2],[0,q,Y-q*(h0/2-cy*w0/fw)]]),(W,H),flags=cv2.INTER_CUBIC).clip(0,1);b[...,0]+=.06*b[...,2]*(1-b[...,0]);return b[...,:3].clip(0,1),b[...,3]
def gh(X,Yb,h):   # chosen ghost: centre X, lowest point Yb, height h (px); its coral dot is drawn apart
    g=cv2.imread('G.png',cv2.IMREAD_UNCHANGED).astype(np.float32)/255;g[...,:3]*=g[...,3:];f=h/698/2
    if f<.7:g=cv2.resize(g,None,fx=f,fy=f,interpolation=cv2.INTER_AREA);r=2*f;q=1
    else:r=2*f;q=f
    g=cv2.warpAffine(g,np.float32([[q,0,X-(502-160)*r],[0,q,Yb-(856-120)*r]]),(W,H),flags=cv2.INTER_CUBIC).clip(0,1);a=g[...,3];return g[...,:3]/np.maximum(a,1e-3)[...,None],a
def shade(c,a,Yb,h,k=.22):   # sits in the red light of the scene: warmer and a touch darker toward the hem
    t=np.clip((yy-(Yb-h))/h,0,1)[...,None]**1.5;return c*(1-k*t*np.array([.95,.95,.35]))
def dot(b,X,Y,r):
    a=np.clip(r-np.hypot(xx-X,yy-Y)+.5,0,1);return over(b+halo(X,Y,r*2.0,.30)*(1-a)[...,None],CO,a)
def ell(X,Y,a,b,rot=0):
    c,s=np.cos(rot),np.sin(rot);u=(xx-X)*c+(yy-Y)*s;v=-(xx-X)*s+(yy-Y)*c;return np.exp(-((u/a)**2+(v/b)**2))
if n!=2:
    m=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(m,np.round(Q+(Q-Q.mean(0))*.012).astype(int),1);w=((lum>.62)&(m>0)).astype(np.uint8);w=nd.binary_fill_holes(cv2.morphologyEx(w,cv2.MORPH_CLOSE,np.ones((9,9))));lb,k=nd.label(w);w=lb==np.argmax(np.bincount(lb.ravel())[1:])+1;w=w.astype(np.float32);Q=refine(w,Q);print(n,np.round(Q/S,1).tolist())
    mask=blur(nd.binary_dilation(w>.5,iterations=1).astype(np.float32),1.1)

KT=np.array([(0,18,18,18),(.17,26,20,20),(.33,43,24,26),(.5,61,29,32),(.67,84,35,39),(.83,105,40,46),(1,126,45,52)],np.float32)
def grad(t,gain=1):   # the logo's own gradient, sampled from the file
    return np.stack([np.interp(t,KT[:,0],KT[:,k]) for k in(3,2,1)],-1).astype(np.float32)/255*gain
def halo(X,Y,R,k):r=np.hypot(xx-X,yy-Y)/R;return (k/(1+(r*1.0)**2.6)*np.clip(1.6-r*.22,0,1))[...,None]*CO
def cut(im,bgthr=.60):  # subject off the pale wall
    bg=cv2.resize(im,None,fx=.125,fy=.125,interpolation=cv2.INTER_AREA).mean(2);bg=np.where(bg>.8,bg,0);ww=(bg>0).astype(np.float32);bg=blur(bg,30)/np.maximum(blur(ww,30),1e-3);bg=cv2.resize(bg,(W,H))
    solid=lum<bgthr
    if n==1:pl=np.zeros((H,W),np.uint8);cv2.fillPoly(pl,[np.array([(2300,2168),(2440,2168),(2456,2172),(2468,2190),(2665,2545),(2672,2565),(2671,2590),(2655,2618),(2630,2632),(2300,2634)])],1,cv2.LINE_8);solid|=pl>0
    solid|=nd.binary_dilation(w>.5,iterations=6);lb,k=nd.label(solid);c=np.bincount(lb.ravel());c[0]=0;solid=c[lb]>40000
    solid=nd.binary_fill_holes(solid);core=nd.binary_erosion(solid,iterations=5);al=np.clip((bg-.05-lum)/(bg-.05-.42),0,1);band=nd.binary_dilation(solid,iterations=3)
    al=np.where(core,1,np.where(band,al,0)).astype(np.float32);al=blur(al,.8)
    # edge pixels carry the white wall: replace them with the colour just inside
    ins=nd.binary_erosion(solid,iterations=9).astype(np.float32);f=blur(im*ins[...,None],5)/np.maximum(blur(ins,5),1e-3)[...,None];e=np.clip(blur((~nd.binary_erosion(solid,iterations=8)).astype(np.float32),2),0,1)
    if n==1:pa=blur(pl.astype(np.float32),1.2);reg=(xx>2300)&(yy>2175)&(yy<2660);al=np.where(reg,pa,al).astype(np.float32)
    return over(im,np.where((blur(ins,5)>.01)[...,None],np.minimum(f,im+.05),np.minimum(im,.2)),e),al,solid
def rim(al,dx,dy,w_=5,k=1):  # back light on edges facing (dx,dy)
    g=blur(al,w_);gx=cv2.Sobel(g,cv2.CV_32F,1,0,ksize=3);gy=cv2.Sobel(g,cv2.CV_32F,0,1,ksize=3);q=np.clip(-(gx*dx+gy*dy),0,None);q=q/np.percentile(q[q>1e-3],97);return (np.clip(q,0,1.2)*al*k)[...,None]
if n==1:
    fg,al,so=cut(im);t=np.clip((yy/H-.40)/.60,0,1);bk=grad(t)+halo(W*.52,H*.74,H*.26,.11)
    fg=fg*(.80+.0*fg);red=np.clip((yy/H-.55)/.3,0,1)[...,None]
    fg=fg*(1-red*.35)+fg*red*.35*np.array([.45,.5,2.2])+rim(al,0,1,9)*CO*.55+rim(al,0,-1,4)*np.array([.62,.6,.75])*.42+rim(al,1,0,4)*CO*.35+rim(al,-1,0,4)*CO*.3
    im=over(bk,fg,al);s,M,_=warp('g1.png',Q);s=s*1.04;im=over(im,s,mask)
    px=lambda X,Y:cv2.perspectiveTransform(np.float32([[[X*1.6,Y*1.6]]]),M)[0,0]
    s=s*1;h=126*S;X,Yb=px(1325,1152);c,a=gh(X,Yb,h);c=shade(c,a,Yb,h)
    im+=halo(X,Yb-h*.5,h*.72,.42)*np.maximum(mask,.55)[...,None]
if n==2:
    m=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(m,np.round(Q).astype(int),1)
    # wipe old text: glass goes back to black, hinge label is healed
    mm=blur(cv2.erode(m,np.ones((5,5))).astype(np.float32),1.5);im=over(im,np.zeros(3)+.012,mm)
    lab=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(lab,(np.array([(277,304),(314,298),(316,316),(279,323)])*S).astype(int),1);la=blur(lab.astype(np.float32),5);d=40*S;sl=-.146
    cp=[cv2.warpAffine(im,np.float32([[1,0,-q],[0,1,-q*sl]]),(W,H),flags=cv2.INTER_LINEAR) for q in(-d,d)];u=np.clip((xx/S-277)/39,0,1)[...,None];im=over(im,cp[0]*(1-u)+cp[1]*u,la)
    g=im.mean(2,keepdims=True);im=(g*np.array([.95,.95,1.03])*.92+im*.08)*.80      # green stone -> warm charcoal
    c=Q.mean(0);s,M,_=warp('t2.png',(c+(Q-c)*1.0).astype(np.float32));im=over(im,s,blur(cv2.warpPerspective(np.ones((2000,2000),np.float32),cv2.getPerspectiveTransform(np.float32([(0,0),(2000,0),(2000,2000),(0,2000)]),(c+(Q-c)*.955).astype(np.float32)),(W,H)),1.0))
    sc=1-blur(cv2.erode(m,np.ones((5,5))).astype(np.float32),2);t=np.clip((yy/H-.42)/.58,0,1);wall=(1-np.clip((yy/H-.60)/.1,0,1))
    G=grad(t);im=over(im,im*(1+t[...,None]*np.array([-.42,-.42,.38]))+(G-18/255)*.42,sc);im*=np.clip(.62+.5*np.clip((yy/H-.05)/.5,0,1),0,1)[...,None]*sc[...,None]+1-sc[...,None]
    K=2944/2400;im=over(im,im*np.array([1.0,1.0,.86]),sc*np.clip((yy-H*.5)/(H*.1),0,1))
    h=400*K;X,Yb=2128*K,1200*K;gy=1262*K
    glow=(ell(X-60*K,gy,420*K,120*K)*.75+ell(X,gy+130*K,330*K,200*K)*.42)*sc;im=im*(1+glow[...,None]*np.array([.22,.26,2.5]))
    im*=(1-.72*ell(X-25*K,gy-4*K,150*K,26*K,-.2))[...,None];im*=(1-.38*ell(X-70*K,gy-4*K,270*K,52*K,-.18))[...,None]
    c,a=gh(X,Yb,h);c=shade(c,a,Yb,h);im+=halo(X,Yb-h*.5,h*.62,.26)*sc[...,None]
if n==3:
    fg,al,so=cut(im,.74);t=np.clip((yy/H-.36)/.64,0,1);bk=grad(t)+halo(W*.5,H*.84,H*.22,.12)
    red=np.clip((yy/H-.50)/.35,0,1)[...,None];fg=fg*.85;fg=fg*(1-red*.3)+fg*red*.3*np.array([.45,.5,2.2])+rim(al,0,1,9)*CO*.4+rim(al,0,-1,4)*np.array([.62,.6,.75])*.42+rim(al,1,0,4)*CO*.42+rim(al,-1,0,4)*CO*.42
    cutY=np.clip((yy-420*S)/(20*S),0,1);al=al*cutY;im=over(bk,fg,al);s,M,_=warp('t3.png',Q);im=over(im,s*1.04,mask)
    def put(f,X0,Y0,bw):
        global im
        b=cv2.imread(f,cv2.IMREAD_UNCHANGED).astype(np.float32)/255;bh=round(bw*b.shape[0]/b.shape[1]);b=cv2.resize(b,(bw,bh),interpolation=cv2.INTER_AREA);r=im[Y0:Y0+bh,X0:X0+bw];im[Y0:Y0+bh,X0:X0+bw]=r*(1-b[...,3:])+b[...,:3]*b[...,3:]
    put('u3.png',0,0,W);put('v3.png',round(368*S-166*S),round(1153*S-40*S),332*S)
    h=140*S;X,Yb=622*S,889*S;c,a=gh(X,Yb,h);c=shade(c,a,Yb,h);im+=halo(X,Yb-h*.5,h*.62,.42)*(1-mask)[...,None];im*=(1-.40*ell(616*S,897*S,14*S,8*S))[...,None];
if n==4:
    BGc=np.median(im[40:300,40:600].reshape(-1,3),0);al=np.clip((BGc.mean()-.03-lum)/(BGc.mean()-.30),0,1);al=np.maximum(al,blur(nd.binary_dilation(w>.5,iterations=10).astype(np.float32),1));al[yy>405*S]=1*(xx[yy>405*S]>143*S)+al[yy>405*S]*(xx[yy>405*S]<=143*S);al=al.astype(np.float32)
    fg=im.copy();fg=np.where((al<.98)[...,None]&(mask<.01)[...,None],np.minimum(fg,.05),fg);out_=(mask<.5)[...,None]
    pale=np.clip((lum-.35)/.3,0,1)[...,None]*(yy>385*S)[...,None];fg=fg*(1-pale)+pale*lum[...,None]*np.array([.22,.2,.85])*.55   # pale reflections turn coral
    ped=np.clip((yy-404*S)/(8*S),0,1)[...,None];fg=fg*(1-ped)+ped*fg*np.array([.62,.62,1.5])
    top=ell(X0:=536*S,406*S,170*S,6*S)*(yy>402*S)*(al>.5);fg+=top[...,None]*CO*.6
    fg+=rim(al,-1,-.4,4)*np.array([.6,.58,.72])*.30*out_+rim(al,1,-.2,4)*CO*.5*out_
    fg=over(fg,warp('t4.png',Q)[0]*1.04,mask)
    t=np.clip((yy/H-.36)/.50,0,1);h=372*S;X,Yb=569*S,393*S;bk=grad(t)+halo(X,Yb-h*.45,h*.56,.40);pass
    c,a=gh(X,Yb,h);c=shade(c,a,Yb,h,.30);sha=blur(al,14*S)*np.clip((yy-100*S)/(60*S),0,1);c=c*(1-.35*sha*(a>.5))[...,None];im=over(bk,fg,al);ALF=al.copy()
    K=2944/2400;y0,y1=int(1300*K),int(1346*K);col=im[y0:y1,int(2090*K):int(2150*K)].mean(1,keepdims=True);ed=np.clip((np.arange(y0,y1)-1302.5*K)/2.5,0,1)[:,None]   # clean table strip
    xs=np.arange(W);m_=(np.clip((xs-1784*K)/3,0,1)*np.clip((2060*K-xs)/(120*K),0,1))[None]*ed*np.clip((y1-np.arange(y0,y1))/4,0,1)[:,None]
    gl=np.exp(-((xs-1880*K)/(150*K))**2)[None,:,None]*np.clip((np.arange(y0,y1)-1310*K)/(10*K),0,1)[:,None,None]*CO*.22;im[y0:y1]=over(im[y0:y1],col+gl,m_.astype(np.float32))
print('GHOST',n,X/W,Yb/H,h/H)
if n==4:
    ALF=np.maximum(ALF,(np.clip((yy-1302*K)/3,0,1)*(xx>1700*K)));cv2.imwrite('out/p4b.png',(cv2.resize(bk.clip(0,1),(2400,1797),interpolation=cv2.INTER_AREA)*255).astype(np.uint8));cv2.imwrite('out/p4f.png',(cv2.resize(np.dstack([im.clip(0,1),ALF.clip(0,1)]),(2400,1797),interpolation=cv2.INTER_AREA)*255).astype(np.uint8))
rng=np.random.default_rng(3);im=im+blur(rng.normal(size=(H,W)).astype(np.float32),.9)[...,None]*.010
out={1:(2160,2700),2:(2400,1800),3:(2160,3840),4:(2400,1797)}[n];cv2.imwrite(f'out/p{n}.png',(cv2.resize(im.clip(0,1),out,interpolation=cv2.INTER_AREA)*255).round().astype(np.uint8))
