import cv2,numpy as np,sys,os
from scipy import ndimage as nd
n=int(sys.argv[1]);p=f'src/{n}_x4.png';S=4
im=cv2.imread(p) if os.path.exists(p) else cv2.resize(cv2.imread(f'src/{n}.jpg'),None,fx=4,fy=4,interpolation=cv2.INTER_LANCZOS4)
im=im.astype(np.float32)/255;H,W=im.shape[:2];lum=im.mean(2);yy,xx=np.mgrid[0:H,0:W].astype(np.float32);CO=np.array([0x4F,0x5A,0xFF],np.float32)/255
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
    b=cv2.imread(f'ball_{mode}.png',cv2.IMREAD_UNCHANGED).astype(np.float32)/255;s=int(round(2*R*1.05));b=cv2.resize(b,(s,s),interpolation=cv2.INTER_AREA);M=np.float32([[1,0,X-s/2],[0,1,Y-s/2]]);b=cv2.warpAffine(b,M,(W,H));a=b[...,3];return over(img,(b[...,:3]*k).clip(0,1),a),a
def ell(X,Y,a,b,rot=0):
    c,s=np.cos(rot),np.sin(rot);u=(xx-X)*c+(yy-Y)*s;v=-(xx-X)*s+(yy-Y)*c;return np.exp(-((u/a)**2+(v/b)**2))
if n!=2:
    m=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(m,np.round(Q+(Q-Q.mean(0))*.012).astype(int),1);w=((lum>.62)&(m>0)).astype(np.uint8);w=nd.binary_fill_holes(cv2.morphologyEx(w,cv2.MORPH_CLOSE,np.ones((9,9))));lb,k=nd.label(w);w=lb==np.argmax(np.bincount(lb.ravel())[1:])+1;w=w.astype(np.float32);Q=refine(w,Q);print(n,np.round(Q/S,1).tolist())
    mask=blur(nd.binary_dilation(w>.5,iterations=1).astype(np.float32),1.1)
if n==1:
    s,M,(w,h)=warp('s1.png',Q);im=over(im,s*.965,mask)
    px=lambda X,Y:cv2.perspectiveTransform(np.float32([[[X*1.6,Y*1.6]]]),M)[0,0]
    c=px(748,628);R=36*S;X,Y=c[0]+6*S,c[1]
    im*=(1-.34*blur(ell(X+16*S,Y+20*S,R*1.05,R*1.05),8)*1)[...,None]   # it floats off the glass
    im,a=ball(im,X,Y,R,'back')
if n==2:
    m=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(m,np.round(Q).astype(int),1)
    # wipe old text: glass goes back to black, hinge label is healed
    mm=blur(cv2.erode(m,np.ones((5,5))).astype(np.float32),1.5);im=over(im,np.zeros(3)+.012,mm)
    lab=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(lab,(np.array([(277,304),(314,298),(316,316),(279,323)])*S).astype(int),1);la=blur(lab.astype(np.float32),5);d=40*S;sl=-.146
    cp=[cv2.warpAffine(im,np.float32([[1,0,-q],[0,1,-q*sl]]),(W,H),flags=cv2.INTER_LINEAR) for q in(-d,d)];u=np.clip((xx/S-277)/39,0,1)[...,None];im=over(im,cp[0]*(1-u)+cp[1]*u,la)
    g=im.mean(2,keepdims=True);im=(g*np.array([.97,.985,1.03])*.75+im*.25)*.92      # green stone -> warm charcoal
    c=Q.mean(0);s,M,_=warp('s2.png',(c+(Q-c)*.965).astype(np.float32));im=im+s*mm[...,None]*.96
    R=43*S;X,Y=655*S,331*S;gy=Y+R*.90
    stone=1-blur((((xx<610*S)&(yy<392*S)&(xx>150*S)&(lum<.2)).astype(np.float32)),6)
    glow=ell(X-10*S,gy,150*S,46*S)*.95+ell(X-60*S,gy+20*S,260*S,90*S)*.35;im=im*(1+glow[...,None]*np.array([.2,.36,2.0]))+glow[...,None]*CO*.055
    im*=(1-.93*ell(X-9*S,gy+2*S,R*.80,R*.20))[...,None];im*=(1-.55*ell(X-34*S,gy+5*S,R*1.6,R*.34,-.05))[...,None]
    im,a=ball(im,X,Y,R,'dark',1.05)
    im+=(blur(a,46*S)*.16)[...,None]*CO
if n==3:
    s,M,_=warp('s3.png',Q);im=over(im,s*.965,mask)
    h=cv2.imread('h3.png')[...,:3].astype(np.float32)/255;h=cv2.resize(h,(W,round(409*S)),interpolation=cv2.INTER_AREA);im[:h.shape[0]]=h
    b=cv2.imread('b3.png',cv2.IMREAD_UNCHANGED).astype(np.float32)/255;bw=332*S;bh=round(bw*b.shape[0]/b.shape[1]);b=cv2.resize(b,(bw,bh),interpolation=cv2.INTER_AREA);X0=round(368*S-bw/2);Y0=round(1153*S-bh/2);r=im[Y0:Y0+bh,X0:X0+bw];im[Y0:Y0+bh,X0:X0+bw]=r*(1-b[...,3:])+b[...,:3]*b[...,3:]
    R=37*S;X,Y=616*S,(893-35.5)*S;im*=(1-.5*ell(612*S,896*S,13*S,5*S))[...,None];im,a=ball(im,X,Y,R,'back')
if n==4:
    # matte: everything dark, plus the lit screen
    BGc=np.median(im[40:300,40:600].reshape(-1,3),0);al=np.clip((BGc.mean()-.03-lum)/(BGc.mean()-.30),0,1);al=np.maximum(al,blur(nd.binary_dilation(w>.5,iterations=10).astype(np.float32),1));al[yy>405*S]=1*(xx[yy>405*S]>143*S)+al[yy>405*S]*(xx[yy>405*S]<=143*S)
    fg=im.copy();s,M,_=warp('s4.png',Q);fg=over(fg,s,mask);fg=np.where((al<.98)[...,None]&(mask<.01)[...,None],np.minimum(fg,.05),fg)
    sh=(1-.06*(yy/H))[...,None];bk=np.ones((H,W,3),np.float32)*np.array([.925,.935,.945])*sh
    R=196*S;X,Y=524*S,(404-194)*S;bk,a=ball(bk,X,Y,R,'sun');bk+=(blur(a,30*S)*(1-a)*.10)[...,None]*(CO-.5)
    im=over(bk,fg,al)
    top=ell(X+20*S,408*S,150*S,7*S)*(yy>403*S)*(al>.5);im+=top[...,None]*CO*.35
rng=np.random.default_rng(3);im=im+blur(rng.normal(size=(H,W)).astype(np.float32),.9)[...,None]*.010
out={1:(2160,2700),2:(2400,1800),3:(2160,3840),4:(2400,1797)}[n];cv2.imwrite(f'out/{n}.png',(cv2.resize(im.clip(0,1),out,interpolation=cv2.INTER_AREA)*255).round().astype(np.uint8))
