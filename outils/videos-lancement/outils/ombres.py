"""Les grandes ombres, en images : `python3 -I ombres.py <dossier> 840x509 520x420 ...`
Au-dessus d'un certain flou, le navigateur coupe net l'ombre CSS d'une grande carte (visible au format final, --scale=2).
Ici l'ombre est calculée une fois, à demi-taille, avec un grain d'un demi-niveau contre les paliers. Marge : 120 points autour de la carte."""
import sys
import numpy as np
from PIL import Image
M, DY, FLOU, RETRAIT, OP, C = 120, 42, 90, 40, 0.33, (60, 42, 26)
for t in sys.argv[2:]:
    l, h = map(int, t.split("x")); k = 2; L, H = (l + 2 * M) // k, (h + 2 * M) // k
    y, x = np.mgrid[0:H, 0:L] * float(k) + k / 2
    a = ((x > M + RETRAIT) & (x < M + l - RETRAIT) & (y > M + DY + RETRAIT) & (y < M + DY + h - RETRAIT)).astype(float)
    s = FLOU / 2 / k; r = np.arange(-int(4 * s), int(4 * s) + 1); g = np.exp(-r * r / 2 / s / s); g /= g.sum()
    for axe in (0, 1): a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, len(r) // 2), g, "valid"), axe, a)
    bord = np.minimum.reduce([x, y, 2 * M + l - x, 2 * M + h - y]) / 24; a *= np.clip(bord, 0, 1)
    b = np.zeros((H, L, 4), "uint8"); b[..., :3] = C; b[..., 3] = np.clip(a * OP * 255 + np.random.default_rng(3).uniform(0, 1, a.shape) * (a > 0.002), 0, 255)
    Image.fromarray(b).save(f"{sys.argv[1]}/ombre-{t}.png", optimize=True)
