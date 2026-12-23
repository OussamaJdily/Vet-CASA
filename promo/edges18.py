# Colour of the page's own margin at the top and bottom of each phone frame: film18.html runs it on under the clock and into the rounded corners.
from PIL import Image;import numpy as np,json,glob,sys
from concurrent.futures import ProcessPoolExecutor
SKIP=next((int(x[7:]) for x in sys.argv if x.startswith('--skip=')),0) # rows to pass over at the top, such as a progress line
def f(p):
    a=np.asarray(Image.open(p).convert('RGB'))
    return [np.median(np.concatenate([r[:,4:16],r[:,-16:-4]],1).reshape(-1,3),0).tolist() for r in(a[SKIP:SKIP+6],a[-6:])]
if __name__=='__main__':
    with ProcessPoolExecutor() as e:
        for c,n in([(x,None) for x in sys.argv[1:] if not x.startswith('-')] or [('p_visit',333),('p_talk',150),('y_home',454),('y_contact',132)]): # up to the tap: what follows is the next page
            x=np.array(list(e.map(f,sorted(glob.glob(f'clips/{c}/[0-9]*.jpg'))[:n],chunksize=20)));k=4
            json.dump(np.stack([x[max(0,i-k):i+k+1].mean(0) for i in range(len(x))]).round().astype(int).tolist(),open(f'clips/{c}/edge.json','w'))
