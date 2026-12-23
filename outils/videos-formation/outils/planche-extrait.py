"""planche-extrait.py <sortie.jpg> <dossier net> [...] : une ligne par extrait, dix instants pris surtout pendant les transformations (là où l'image change le plus)."""
import sys, os, re, numpy as np
from PIL import Image
D = sys.argv[2:]; w, h = 380, 214; s = Image.new("RGB", (10 * (w + 3), len(D) * (h + 3)), (60, 60, 60))
for j, d in enumerate(D):
    F = sorted(os.listdir(d), key=lambda f: int(re.sub(r"\D", "", f))); P = [Image.open(os.path.join(d, f)) for f in F]
    for p in P: p.draft("RGB", (400, 225))
    P = [p.convert("RGB").resize((w, h)) for p in P]; A = np.stack([np.asarray(p.convert("L"), np.int16) for p in P]); m = np.r_[0, np.abs(np.diff(A, axis=0)).mean((1, 2))] + .12
    c = np.cumsum(m) / m.sum()
    for i in range(10): n = min(len(P) - 1, int(np.searchsorted(c, (i + .5) / 10))); s.paste(P[n], (i * (w + 3), j * (h + 3)))
s.save(sys.argv[1], quality=86)
