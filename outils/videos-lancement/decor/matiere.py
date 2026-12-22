"""La matière des feuilles, en image fixe : taches de couleur très floues qui se mélangent (mêmes formules que le nuanceur de Verre.ts).
usage : python3 matiere.py <graine> <largeur> <hauteur> <sortie.png>"""
import sys
import numpy as np
from PIL import Image
# orange brûlé, orange clair, saumon, rose, ciel, crème
PALETTE = np.array([[0xe9, 0x5f, 0x38], [0xf7, 0x9c, 0x5c], [0xf6, 0xa7, 0x8b], [0xf9, 0xc9, 0xd6], [0xa6, 0xc8, 0xe6], [0xfb, 0xe6, 0xda]]) / 255.
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.clip(c, 0, None) ** (1 / 2.4) - .055)
def matiere(graine, w, h, couleurs=None, etire=1.6, net=1.0, palette=None):
    r = np.random.default_rng(graine); y, x = np.mgrid[0:h, 0:w].astype(np.float32); x = x / h; y = y / h; a = w / h
    for k in range(3):
        f = 1.3 + k * .9; p1, p2, p3, p4 = r.uniform(0, 6.28, 4); x, y = x + .16 / (k + 1) * np.sin(f * 3.1 * y + p1) * np.cos(f * 1.3 * x + p2), y + .13 / (k + 1) * np.sin(f * 2.3 * x + p3 + .6 * np.sin(f * y + p4))
    C = lin(PALETTE if palette is None else np.array([[int(c[i:i + 2], 16) for i in (0, 2, 4)] for c in palette.split()]) / 255.); idx = couleurs or [0, 3, 4, 1, 2, 0, 3, 4, 5]; num = np.zeros((h, w, 3)); den = np.full((h, w), 1e-6)
    for i, c in enumerate(idx):
        cx, cy = r.uniform(-.05, a + .05), r.uniform(-.05, 1.05); s = r.uniform(.2, .42) / net
        d = ((x - cx) / etire) ** 2 + (y - cy) ** 2; p = np.exp(-d / (s * s)) ** 1.6 * r.uniform(.7, 1.3); num += p[..., None] * C[c]; den += p
    o = srgb(num / den[..., None]); g = r.normal(0, .006, (h, w, 1)); return np.clip(o + g, 0, 1)
if __name__ == "__main__":
    g, w, h, s = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; Image.fromarray((matiere(g, w, h) * 255).astype(np.uint8)).save(s); print(s)
