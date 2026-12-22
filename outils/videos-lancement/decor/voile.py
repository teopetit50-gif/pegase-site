"""Deux nuages détourés et floutés (RGBA), qui filent devant l'objectif à l'ouverture.   usage : python3 voile.py <dossier decor du kit>"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
d = pathlib.Path(sys.argv[1]); A = np.asarray(Image.open(d / "film-ciel.webp").convert("RGB")).astype(np.float32) / 255
ss = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
for k, (x0, y0, w, h) in enumerate(((230, 440, 640, 440), (1250, 60, 800, 700)), 1):
    I = A[y0:y0 + h, x0:x0 + w]; b = ss(I[..., 0] / I[..., 2], .62, .90); yy, xx = np.mgrid[0:h, 0:w]
    r = np.hypot((xx - w / 2) / (w * .5), (yy - h / 2) / (h * .5)); a = G(b * (1 - ss(r, .55, 1)), 9) * .82; l = G(I.mean(-1), 9)[..., None]
    c = np.array([.60, .74, .80]) * (1 - l) + np.array([.82, .89, .92]) * l
    Image.fromarray((np.dstack([c, a]).clip(0, 1) * 255).astype(np.uint8), "RGBA").save(d / f"voile-{k}.webp", quality=90)
