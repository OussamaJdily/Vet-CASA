from PIL import Image,ImageFilter;import numpy as np,sys,shutil,os
for k in range(3):
    p=f'pr/cuke_{k}.png';o=f'pr/raw_cuke_{k}.png'
    if not os.path.exists(p):continue
    if not os.path.exists(o):shutil.copy(p,o)
    a=np.asarray(Image.open(o).convert('RGBA')).astype(float)/255;c=a[...,:3]**1.0;L=(c*[.30,.59,.11]).sum(-1,keepdims=True);c=L+(c-L)*.60;c=c*[.97,.92,.86];L=np.clip(L,0,1)
    bl=np.asarray(Image.fromarray((L[...,0]*255).astype('uint8')).filter(ImageFilter.GaussianBlur(14))).astype(float)[...,None]/255;c=c+(L-bl)*.55   # local contrast so the seeds read
    a[...,:3]=np.clip(c,0,1);Image.fromarray((a*255).astype('uint8')).save(p)
