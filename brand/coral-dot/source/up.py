import ncnn,numpy as np,cv2,sys,time
n=sys.argv[1];im=cv2.imread(f'src/{n}.jpg')[:,:,::-1].astype(np.float32)/255
net=ncnn.Net();net.opt.num_threads=1;net.opt.use_vulkan_compute=False;net.load_param('esr/models/realesrgan-x4plus.param');net.load_model('esr/models/realesrgan-x4plus.bin')
H,W=im.shape[:2];T=128;P=14;bad=0;out=np.zeros((H*4,W*4,3),np.float32);t0=time.time();k=0;tot=-(-H//T)*-(-W//T)
pad=np.pad(im,((P,P+T),(P,P+T),(0,0)),'reflect')
for y in range(0,H,T):
    for x in range(0,W,T):
        q=pad[y:y+T+2*P,x:x+T+2*P]
        B=cv2.resize(q,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC)
        if cv2.GaussianBlur(q,(0,0),2).std(axis=(0,1)).max()<.012 or (n=='3' and y+T<=400):r=B
        else:
            a=np.ascontiguousarray(q.transpose(2,0,1));mt=ncnn.Mat(a).clone();e=net.create_extractor();e.input('data',mt);_,o=e.extract('output');r=np.array(o).transpose(1,2,0).copy()
            r=r+cv2.GaussianBlur(B,(0,0),24)-cv2.GaussianBlur(r,(0,0),24)   # keep the photo's own tones, no tile seams
            d=np.abs(cv2.resize(r,(q.shape[1],q.shape[0]),interpolation=cv2.INTER_AREA)-q).mean()
            if not d<.03:bad+=1;r=B
        r=r[P*4:-P*4,P*4:-P*4];h=min(T,H-y)*4;w=min(T,W-x)*4;out[y*4:y*4+h,x*4:x*4+w]=r[:h,:w];k+=1;print(n,k,tot,round(time.time()-t0),flush=True)
cv2.imwrite(f'src/{n}_x4.png',(out.clip(0,1)*255).round().astype(np.uint8)[:,:,::-1]);print('DONE',n,'bad',bad,flush=True)
