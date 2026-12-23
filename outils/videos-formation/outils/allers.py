"""allers.py <dossier net> : sur les images sources, où une image revient presque à l'avant-dernière (tremblement), et dérive pendant les arrêts."""
import sys, os, re, numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
d = sys.argv[1]; F = sorted(os.listdir(d), key=lambda f: int(re.sub(r"\D", "", f)))
def lit(f): im = Image.open(os.path.join(d, f)); im.draft("L", (480, 270)); return np.asarray(im.convert("L"), np.int16)
with ThreadPoolExecutor(4) as ex: I = np.stack(list(ex.map(lit, F)))
m = np.abs(np.diff(I, axis=0)).mean((1, 2)); a = np.abs(I[2:] - I[:-2]).mean((1, 2))
t = [(i + 1, round(float(m[i]), 2), round(float(m[i + 1]), 2), round(float(a[i]), 2)) for i in range(len(a)) if m[i] > .1 and m[i + 1] > .1 and a[i] < .35 * min(m[i], m[i + 1])]
s = [(i, round(float(m[i]), 2)) for i in range(1, len(m) - 1) if m[i] > .6 and m[i] > 4 * max(m[i - 1], m[i + 1])]
print(len(F), "images | tremblements", t, "| sauts isolés", s, "| images immobiles", int((m < .01).sum()))
