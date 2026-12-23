# python3 join16.py v16 out.mp4 : averages the sub-frames of each cut and encodes the film.
import sys,os,subprocess,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
d=f'frames/{sys.argv[1]}/'
def fr(i):
    p=d+f'{i:05d}'
    a=[p+'.jpg'] if os.path.exists(p+'.jpg') else [f'{p}_{k}.jpg' for k in range(8)]
    x=[np.asarray(Image.open(f).convert('RGB'),np.float32) for f in a]
    return (x[0] if len(x)==1 else np.sqrt(sum(v*v for v in x)/len(x))+.5).clip(0,255).astype(np.uint8).tobytes()
N=1+max(int(x[:5]) for x in os.listdir(d))
f=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 60 -i - -an -c:v libx264 -preset medium -crf 17 -maxrate 18M -bufsize 36M -vf noise=c0s=3:c0f=t,scale=out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -pix_fmt yuv420p -movflags +faststart {sys.argv[2]}'.split(),stdin=subprocess.PIPE)
with ThreadPoolExecutor(3) as ex:
    for k in range(0,N,12):
        for b in ex.map(fr,range(k,min(N,k+12))):f.stdin.write(b)
f.stdin.close();sys.exit(f.wait())
