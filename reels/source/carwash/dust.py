import numpy as np;from PIL import Image,ImageFilter,ImageDraw
R=np.random.default_rng(4)
def noise(w,h,o):
    z=np.zeros((h,w))
    for k,a in o:
        s=Image.fromarray(R.random((max(2,h//k),max(2,w//k))).astype('float32'));z+=a*np.asarray(s.resize((w,h),3))
    return z/sum(a for _,a in o)
for k in(0,3,4,5,6,8):
    c=Image.open(f'car/{k}.png').convert('RGBA');W=1460 if k==3 else 760;c=c.resize((W,round(c.height*W/c.width)),1)
    if k==3:c=c.filter(ImageFilter.UnsharpMask(1.2,60,2))
    A=np.asarray(c).astype(float);h,w=A.shape[:2];al=A[...,3]/255
    al=np.clip((al-.25)/.6,0,1);A[...,3]=al*255;Image.fromarray(A.astype('uint8')).save(f'fx/c{k}.png')
    lum=A[...,:3].mean(2)/255;y=np.linspace(0,1,h)[:,None]
    n=noise(w,h,[(160,1),(60,.8),(22,.6),(8,.35)]);g=noise(w,h,[(2,1),(1,1)])
    d=np.clip(.74+.42*(n-.5)+.10*y+.10*(g-.5),0,.93)
    st=np.asarray(Image.fromarray(R.random((1,w//5)).astype('float32')).resize((w,1),3));d-=.10*np.clip(st-.7,0,1)*3*np.clip(y*1.3,0,1)
    sp=Image.new('L',(w*2,h*2),0);D=ImageDraw.Draw(sp)
    for _ in range(int(w*1.5)):
        yy=h*2*(1-abs(R.normal(0,.22)));xx=R.uniform(0,w*2);r=abs(R.normal(0,1))*w/330+1;D.ellipse((xx-r,yy-r*1.15,xx+r,yy+r*1.15),fill=int(R.uniform(120,255)))
    sp=np.asarray(sp.resize((w,h),1)).astype(float)/255
    mud=np.clip(sp*.8+np.clip((y-.80)/.2,0,1)*(.35+.9*n)*.75,0,1)
    col=np.stack([214-24*n,198-26*n,170-28*n],2)*(.9+.2*lum[...,None]);col=col*(1-mud[...,None]*.9)+np.array([112,84,58])*mud[...,None]*.9
    d=np.maximum(d,mud*.93);Image.fromarray(np.dstack([np.clip(col,0,255),d*al*255]).astype('uint8')).save(f'fx/d{k}.png')
# foam clumps, 2x supersampled
for i in range(4):
    N=640;im=Image.new('RGBA',(N,N),(0,0,0,0))
    for j in range(1100):
        r=R.uniform(16,74)*(1-j/1100)**1.15+4;a=R.uniform(0,6.28);q=abs(R.normal(0,.36))*N*.5
        if q>N*.42-r*.4:continue
        x,y=N/2+np.cos(a)*q,N/2+np.sin(a)*q*.9;b=Image.new('RGBA',(int(2*r)+2,)*2);yy,xx=np.mgrid[0:b.height,0:b.width];d=np.hypot(xx-r,yy-r)/r;l=np.hypot(xx-r*.65,yy-r*.6)/r
        v=np.clip(255-34*np.clip(l-.25,0,1.4)-26*(d>.9),200,255);im.alpha_composite(Image.fromarray(np.dstack([v*.975,v*.99,np.minimum(255,v*1.01),np.clip((1-d)*r*.9,0,1)*245]).astype('uint8')),(max(0,int(x-r)),max(0,int(y-r))))
    im.resize((320,320),1).save(f'fx/f{i}.png')
o=Image.new('RGB',(1460,1380),(233,233,230));c=Image.open('fx/c3.png');o.paste(c,(0,0),c);d=Image.open('fx/d3.png');o.paste(d,(0,0),d)
for i in range(4):f=Image.open(f'fx/f{i}.png');o.paste(f,(i*350,1000),f)
o.save('fx/t.png')
