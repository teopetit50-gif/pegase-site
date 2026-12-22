"""Le voile de points bleus du film de présentation : chaque calque d'un paysage du kit, en deux tons, tramé.
usage : python3 trame_bleue.py <nom du paysage>      lit et écrit dans kit/public/decor (<nom>-ciel.webp, <nom>-sol.webp → …-trame.webp)"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageFilter
D = pathlib.Path(__file__).resolve().parent.parent / "kit/public/decor"; nom = sys.argv[1]; PAS = 9
hexa = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
bornes = None
for c in ("ciel", "sol"):
    im = Image.open(D / f"{nom}-{c}.webp").convert("RGBA"); al = np.asarray(im)[..., 3]; g = np.asarray(im.convert("L").filter(ImageFilter.GaussianBlur(1.2)), float)
    m = al > 128; lo, hi = np.percentile(g[m], [2, 98]); v = np.clip((g - lo) / (hi - lo), 0, 1)
    H, W = v.shape; y, x = np.mgrid[0:H, 0:W]; r = np.asarray(Image.fromarray((v * 255).astype("uint8")).filter(ImageFilter.BoxBlur(PAS / 2)), float) / 255
    dx, dy = (x % PAS) - PAS / 2 + .5, (y % PAS) - PAS / 2 + .5; pt = np.clip(PAS * .62 * np.clip(r * 1.25 - .28, 0, 1) - np.hypot(dx, dy) + .5, 0, 1)
    fond = hexa("#2f62cf") * (1 - v[..., None]) + hexa("#86abf2") * v[..., None]; out = fond * (1 - .72 * pt[..., None]) + hexa("#eef4ff") * .72 * pt[..., None]
    o = np.dstack([out, al]).astype("uint8"); Image.fromarray(o if c == "sol" else o[..., :3]).save(D / f"{nom}-{c}-trame.webp", quality=84)
