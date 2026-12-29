import numpy as np,onnxruntime as o,glob;from PIL import Image
s=o.InferenceSession('../v4/mdl/isnet.onnx');n=s.get_inputs()[0].name;F=sorted(glob.glob('img/*'))
J={'t':(15,(.05,.18,.95,.86)),'g':(14,(.12,.28,.98,.92)),'k':(13,None),'b':(2,(.08,.2,.9,.95)),'p':(0,(.02,.02,1,1)),'s':(6,(.1,.15,.95,.95)),'m':(7,(.06,.2,.95,1)),'n':(8,(.05,.25,.95,1)),'y':(11,(.05,.1,.9,.8)),'c':(16,(.15,.1,.55,.95)),'d':(16,None),'w':(12,None)}
for k,(i,bx) in J.items():
    im=Image.open(F[i]).convert('RGB');W,H=im.size
    if bx:im=im.crop((int(bx[0]*W),int(bx[1]*H),int(bx[2]*W),int(bx[3]*H)))
    a=np.asarray(im.resize((1024,1024),3),np.float32)/255-.5;m=s.run(None,{n:a.transpose(2,0,1)[None]})[0][0,0];m=(m-m.min())/(m.max()-m.min());m=np.clip((m-.2)/.6,0,1)
    al=Image.fromarray((m*255).astype('uint8')).resize(im.size,3);im.putalpha(al);b=al.point(lambda v:255*(v>60)).getbbox();im.crop(b).save(f'cu/{k}.png')
o=Image.new('RGB',(2000,1200),(255,0,255))
for j,k in enumerate(J):
    c=Image.open(f'cu/{k}.png');r=min(480/c.width,380/c.height);c=c.resize((int(c.width*r),int(c.height*r)));o.paste(c,(j%4*500,j//4*400),c)
o.save('cu.png')
