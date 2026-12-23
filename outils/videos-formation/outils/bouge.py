"""bouge.py <dossier net> : les images où quelque chose bouge, en segments [[a, b], …]."""
import sys, os, json, re
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import numpy as np
d = sys.argv[1]; F = sorted((int(re.sub(r"\D", "", f)), f) for f in os.listdir(d) if f.endswith(".jpg"))
def lit(f): im = Image.open(os.path.join(d, f)); im.draft("RGB", (im.width // 2, im.height // 2)); return np.asarray(im.convert("RGB"), np.int16)
with ThreadPoolExecutor(4) as ex:
    out, prec, bouge = [], None, set()
    for (n, f), a in zip(F, ex.map(lambda x: lit(x[1]), F)):
        if prec is not None and np.abs(a - prec).max() > 6: bouge.add(n - 1)
        prec = a
for n in sorted(bouge):
    if out and n - out[-1][1] <= 2: out[-1][1] = n
    else: out.append([n, n])
print(json.dumps(out))
