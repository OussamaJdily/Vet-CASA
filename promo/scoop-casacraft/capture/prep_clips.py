"""Resample the timestamped screencast frames in capture/raw/<clip> to 30 fps sequences in assets/clips/<clip>."""
import json, os, shutil
FPS = 30
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = os.path.join(ROOT, 'capture', 'raw')
for c in sorted(os.listdir(raw)):
    m = json.load(open(os.path.join(raw, c, 'meta.json'))); fr = m['frames']
    d = os.path.join(ROOT, 'assets', 'clips', c); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    n = int(fr[-1]['t'] * FPS) + 1; j = 0
    for i in range(n):
        while j + 1 < len(fr) and fr[j + 1]['t'] <= i / FPS: j += 1
        shutil.copy(os.path.join(raw, c, fr[j]['file']), os.path.join(d, f'{i + 1:04d}.jpg'))
    json.dump({'frames': n, 'fps': FPS, 'w': m['w'], 'h': m['h'], 'events': m['events']}, open(os.path.join(d, 'clip.json'), 'w'))
    print(c, n)
