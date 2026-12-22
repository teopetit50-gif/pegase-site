"""Versions tramées d'un paysage (ciel et sol) + conversion en .webp, format lu par <Paysage>.
usage : python3 trame.py <dossier> <nom> [grille|points] [cellule en px, 12 par défaut pour 2400 px]
  grille : cases pleines, joints clairs et point au centre (collines)   points : trame deux tons serrée (ciel)"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
d = pathlib.Path(sys.argv[1]); nom = sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else "grille"; c = int(sys.argv[4]) if len(sys.argv) > 4 else 12
for calque in ("ciel", "sol"):
    im = Image.open(d / f"{nom}-{calque}.png").convert("RGBA"); W, H = im.size; w, h = W // c, H // c
    A = np.asarray(im).astype(np.float32) / 255; A[..., :3] *= A[..., 3:]
    if mode == "grille": A = gaussian_filter(A, (c * .8, c * .8, 0))  # sans ce flou, l'herbe donne une mosaïque bruitée
    P = A[:h * c, :w * c].reshape(h, c, w, c, 4).mean((1, 3))  # moyenne à la main : PIL dé-prémultiplie l'alpha et blanchit l'horizon
    al = P[..., 3:]; rgb = np.where(al > .02, P[..., :3] / np.maximum(al, .02), 0)
    B = np.repeat(np.repeat(rgb, c, 0), c, 1); a = np.repeat(np.repeat((al > .5).astype(np.float32), c, 0), c, 1)
    yy, xx = np.mgrid[0:h * c, 0:w * c]; u = (xx % c + .5) / c - .5; v = (yy % c + .5) / c - .5
    lum = (B @ np.array([.3, .59, .11]))[..., None]
    if mode == "grille":
        joint = (np.maximum(np.abs(u), np.abs(v)) > .5 - 1.05 / c)[..., None]; pt = np.clip((.16 - np.hypot(u, v)) * c * .7, 0, 1)[..., None]
        out = B * (1 - .10 * joint) + .10 * joint * np.where(lum > .62, .55, 1.0); out = out + (1 - out) * pt * .42
        out = np.clip((out - .5) * 1.06 + .515, 0, 1)
    else:
        g = np.asarray(im.convert("RGB").resize((w * c, h * c))).astype(np.float32) / 255; lg = g @ np.array([.3, .59, .11])
        r = np.hypot(((xx + yy) % c + .5) / c - .5, ((xx - yy) % c + .5) / c - .5); s = np.clip((np.sqrt(np.clip(lg, 0, 1)) * .72 - r) * c * .55, 0, 1)[..., None]
        out = np.clip(g * .58, 0, 1) * (1 - s) + np.clip(g * 1.22 + .1, 0, 1) * s
    O = np.concatenate([out, a if calque == "sol" else np.ones_like(a)], -1)
    Image.fromarray((np.clip(O, 0, 1) * 255).astype(np.uint8)).resize((W, H), Image.LANCZOS).save(d / f"{nom}-{calque}-trame.webp", quality=90, method=5)
    im.save(d / f"{nom}-{calque}.webp", quality=93, method=5)
print("ok")
