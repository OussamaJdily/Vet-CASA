# Flags isolated "spike" frames (torn/half-painted): f differs from both neighbours
# while the neighbours agree with each other.
import sys, glob
import numpy as np
from PIL import Image
d = sys.argv[1]
fs = sorted(glob.glob(f"{d}/f*.jpg"))
ims = [np.asarray(Image.open(f).convert('L').resize((240, 135)), dtype=np.float32) for f in fs]
bad = []
for i in range(1, len(ims) - 1):
    a = np.abs(ims[i] - ims[i - 1]).mean()
    b = np.abs(ims[i] - ims[i + 1]).mean()
    c = np.abs(ims[i - 1] - ims[i + 1]).mean()
    if min(a, b) > 3 * max(c, 0.4) and min(a, b) > 1.5:
        bad.append((i, round(a, 1), round(b, 1), round(c, 1)))
print(d, len(fs), 'spikes:', bad)
