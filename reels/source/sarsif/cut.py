from PIL import Image,ImageDraw,ImageFilter,ImageChops,ImageEnhance
i=Image.open('cu/t.png');W,H=i.size
P=[(330,40),(338,100),(366,162),(402,200),(460,246),(544,310),(534,336),(537,366),(566,366),(582,338),(640,390),(730,450),(800,475),(W,H),(W,0),(330,0)]
m=Image.new('L',(W*3,H*3),0);ImageDraw.Draw(m).polygon([(x*3,y*3) for x,y in P],fill=255);m=m.resize((W,H),1).filter(ImageFilter.GaussianBlur(.8))
def sv(im,al,n,w):
    im=im.copy();im.putalpha(al);b=al.point(lambda v:255*(v>40)).getbbox();im=im.crop(b);k=w/im.width;im=im.resize((w,int(im.height*k)),1).filter(ImageFilter.UnsharpMask(1.5,70,2));im.save(n);print(n,b,im.size)
A=i.getchannel('A').point(lambda v:0 if v<70 else min(255,int((v-70)*1.6)))
sv(i,ImageChops.multiply(A,m),'cu/R.png',960)
lm=ImageChops.invert(m);ImageDraw.Draw(lm).rectangle((513,0,W,H),fill=0);sv(i,ImageChops.multiply(A,lm),'cu/L.png',800)
for k,w,cr in(('g',1100,None),('b',760,None),('p',760,None),('s',760,(0,0,.875,1)),('m',760,(.225,0,1,1)),('n',760,None),('c',430,None),('w',760,None)):
    q=Image.open(f'cu/{k}.png')
    if cr:q=q.crop((int(cr[0]*q.width),0,int(cr[2]*q.width),q.height))
    a=q.getchannel('A').point(lambda v:0 if v<80 else min(255,int((v-80)*1.6)));sv(q,a,f'cu/{k}2.png',w)
o=Image.new('RGB',(2000,900),(255,212,0));x=y=0
for k in'L R g2 b2 p2 s2 m2 n2 c2 w2'.split():
    q=Image.open(f'cu/{k}.png');r=min(380/q.width,420/q.height);q=q.resize((int(q.width*r),int(q.height*r)));o.paste(q,(x,y),q);x+=400
    if x>=2000:x=0;y+=450
o.save('cc.png')
