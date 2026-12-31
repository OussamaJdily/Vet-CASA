src=open('dust.py').read();exec(src[:src.index("for k in(0,3")])
w,h=1240,1300;y=np.linspace(0,1,h)[:,None]
n=noise(w,h,[(260,1),(90,.8),(30,.5),(8,.25)]);g=noise(w,h,[(2,1),(1,1)])
a=np.clip(.9+.22*(n-.5)+.05*(g-.5),0,.97)
sp=Image.new('L',(w*2,h*2),0);D=ImageDraw.Draw(sp)
for _ in range(1500):
    yy=h*2*(1-abs(R.normal(0,.3)));xx=R.uniform(0,w*2);r=min(26,abs(R.normal(0,1))*7+2);D.ellipse((xx-r,yy-r*1.1,xx+r,yy+r*1.1),fill=int(R.uniform(90,230)))
    if r>13:D.rounded_rectangle((xx-r*.25,yy,xx+r*.25,yy+r*R.uniform(3,9)),r*.25,fill=120)
m=np.asarray(sp.resize((w,h),1)).astype(float)/255*.8
col=np.stack([222-26*n,208-28*n,182-32*n],2)*(1+.05*(g[...,None]-.5));col=col*(1-m[...,None])+np.array([122,94,66])*m[...,None]
Image.fromarray(np.dstack([np.clip(col,0,255),np.maximum(a,m*.95)*255]).astype('uint8')).save('fx/glass.png')
for k in(6,):
    c=Image.open(f'car/{k}.png').convert('RGBA');W=1300;c=c.resize((W,round(c.height*W/c.width)),1)
    if k==3:c=c.filter(ImageFilter.UnsharpMask(1.2,60,2))
    A=np.asarray(c).astype(float);h,w=A.shape[:2];al=A[...,3]/255
    al=np.clip((al-.25)/.6,0,1);A[...,3]=al*255;Image.fromarray(A.astype('uint8')).save(f'fx/h{k}.png')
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
    d=np.maximum(d,mud*.93);Image.fromarray(np.dstack([np.clip(col,0,255),d*al*255]).astype('uint8')).save(f'fx/hd{k}.png')
