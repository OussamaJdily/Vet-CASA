import cv2,numpy as np
D='/tmp/claude-0/s/770544335226/scratchpad/dev/'; O='/home/user/Vet-CASA/promo/assets/'
def rr(shape,x0,y0,x1,y1,r):  # rounded rect mask, antialiased
    m=np.zeros(shape,np.uint8); a=[int(round(v)) for v in (x0,y0,x1,y1,r)]; x0,y0,x1,y1,r=a
    cv2.rectangle(m,(x0+r,y0),(x1-r,y1),255,-1); cv2.rectangle(m,(x0,y0+r),(x1,y1-r),255,-1)
    for c in ((x0+r,y0+r),(x1-r,y0+r),(x0+r,y1-r),(x1-r,y1-r)): cv2.circle(m,c,r,255,-1)
    return m
for f,(ox,oy),thr in (('a',(96,124),150),('b',(10,220),112)):
    im=cv2.imread(D+f+'4.png'); g=im.max(2); body=(g<thr).astype(np.uint8)
    cs,_=cv2.findContours(body,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(cs,key=cv2.contourArea)
    m=np.zeros(g.shape,np.uint8); cv2.drawContours(m,[c],-1,255,-1)
    if f=='b':  # laptop base is convex: hull of everything below the hinge removes ragged edges
        y=int((646-oy)*4); pts=c[c[:,0,1]>=y]; b=np.zeros_like(m); cv2.fillConvexPoly(b,cv2.convexHull(pts),255); m[y:]=b[y:]
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5))); m=cv2.erode(m,np.ones((3,3)),iterations=2); m=cv2.GaussianBlur(m,(0,0),1.6)
    S=lambda x,y:((x-ox)*4,(y-oy)*4)
    if f=='a':
        hole=rr(g.shape,*S(128.5,152),*S(567.5,1074),55*4); hole[rr(g.shape,*S(301.5,166.5),*S(396,202),17.6*4)>0]=0
    else:
        hole=np.zeros(g.shape,np.uint8); a=S(101,246.5); b=S(635.5,612.5); cv2.rectangle(hole,tuple(map(int,a)),tuple(map(int,b)),255,-1)
        hole[rr(g.shape,*S(336,238),*S(400,258.5),5*4)>0]=0
    hole=cv2.GaussianBlur(hole,(0,0),1.4)
    alpha=(m.astype(float)*(255-hole)/255).astype(np.uint8)
    o=cv2.resize(np.dstack([im,alpha]),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); cv2.imwrite(O+('iphone.png' if f=='a' else 'macbook.png'),o); print(f,o.shape,cv2.boundingRect(c))
