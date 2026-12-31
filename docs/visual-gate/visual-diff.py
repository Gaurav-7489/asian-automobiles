import sys, os
from PIL import Image, ImageChops
base, cur = sys.argv[1], sys.argv[2]
bad = []
for name in sorted(os.listdir(base)):
    a = Image.open(os.path.join(base, name)).convert('RGB')
    b = Image.open(os.path.join(cur, name)).convert('RGB')
    if a.size != b.size:
        bad.append((name, 'size', a.size, b.size)); continue
    d = ImageChops.difference(a, b).getbbox()
    if d:
        area = (d[2]-d[0])*(d[3]-d[1])
        # Ignore sub-4px noise: the animated scroll indicator at the right edge.
        if area > 4: bad.append((name, 'pixels', d))
print('compared', len(os.listdir(base)), 'files;', 'differences:', len(bad) or 'none')
for x in bad: print(x)
