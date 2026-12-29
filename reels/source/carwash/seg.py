import numpy as np,onnxruntime as o,glob;from PIL import Image
s=o.InferenceSession('mdl/isnet.onnx');n=s.get_inputs()[0].name
for k in range(10):
    i=Image.open(f'car/{k}.jpg').convert('RGB');a=np.asarray(i.resize((1024,1024),3),np.float32)/255-.5
    m=s.run(None,{n:a.transpose(2,0,1)[None]})[0][0,0];m=(m-m.min())/(m.max()-m.min());m=np.clip((m-.12)/.76,0,1)
    al=Image.fromarray((m*255).astype('uint8')).resize(i.size,3);c=i.copy();c.putalpha(al);b=al.point(lambda v:255*(v>60)).getbbox();c=c.crop(b);c.save(f'car/{k}.png');print(k,i.size,c.size)
