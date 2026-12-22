#!/usr/bin/env python3
"""Ciel de la vidéo 4 : tranche d'un ciel libre (Poly Haven, CC0), étalonnée au couchant doré ou au matin.
Les deux plaques partagent les mêmes nuages : la mer passe de l'une à l'autre sans que rien ne bouge.
usage : python3 ciel4.py <industrial_sunset_puresky_8k.hdr> <sortie.webp> <soir|jour>
La plaque reste en longitude/latitude (120° de large, de -1° à 45° de hauteur) : la mer calculée dans Remotion s'en sert
à la fois comme ciel et comme reflet."""
import sys, cv2, numpy as np
im = cv2.imread(sys.argv[1], cv2.IMREAD_ANYDEPTH | cv2.IMREAD_COLOR)[..., ::-1].astype(np.float32)
h, w = im.shape[:2]; W, H = 3072, 1178
lon = np.radians(np.linspace(208, 328, W)); lat = np.radians(np.linspace(45, -1, H)); mx, my = np.meshgrid(lon, lat)
c = cv2.remap(im, ((mx / (2 * np.pi)) % 1 * w).astype(np.float32), ((.5 - np.maximum(my, .002) / np.pi) * h).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_WRAP)
L = np.log(np.maximum(c @ np.array([.21, .72, .07], np.float32), 1e-4))
# relief des nuages = écart à une lumière très lissée ; la lumière elle-même est redessinée
bas = cv2.GaussianBlur(L, (0, 0), 260); d = L - bas; d = np.clip(d / (np.percentile(np.abs(d), 97) + 1e-6), -1.35, 1.6)
hexa = lambda s: (np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)]) / 255) ** 2.2
e = np.degrees(my); a = np.linspace(0, 1, W)[None, :]
def degrade(pts):
    xs = [p[0] for p in pts]; return np.stack([np.interp(e, xs, [hexa(p[1])[k] for p in pts]) for k in range(3)], -1)
TONS = {
    # ciel ouvert ; dessous des nuages ; bords éclairés ; lueur du soleil
    "soir": ([(-1, "#ffd3a6"), (2.5, "#ffd2a8"), (7, "#fdcbab"), (13, "#f3c3b4"), (22, "#dcbcc2"), (34, "#c0b4c8"), (45, "#aab0cb")],
             [(-1, "#f2b492"), (4, "#eeb097"), (10, "#dfa79c"), (18, "#c9a1a5"), (30, "#aea0b2"), (45, "#9a9cb8")],
             [(-1, "#ffe2bd"), (5, "#ffe3c4"), (12, "#ffdfc9"), (22, "#f8d8cf"), (45, "#e2d2da")], (.26, np.array([1.1, .70, .42]))),
    "jour": ([(-1, "#fff1dc"), (2.5, "#fdf0df"), (7, "#eff0ea"), (13, "#dbe9f0"), (22, "#c0dcee"), (34, "#a3cbe8"), (45, "#8dbce2")],
             [(-1, "#f3e4d2"), (4, "#eee3d6"), (10, "#e2e2e0"), (18, "#d0dbe4"), (30, "#b9cedf"), (45, "#a6c2da")],
             [(-1, "#fffaf0"), (5, "#fffaf1"), (12, "#fffbf5"), (22, "#fffcf8"), (45, "#f8fbff")], (.10, np.array([1., .9, .7])))}
ciel, dessous, bords, (force, teinte) = TONS[sys.argv[3] if len(sys.argv) > 3 else "soir"]
clair, ombre, rose = degrade(ciel), degrade(dessous), degrade(bords)
k = np.clip(-d, 0, 1.35)[..., None] / 1.35; r = np.clip(d, 0, 1.6)[..., None] / 1.6
out = clair * (1 - k) + ombre * k; out = out * (1 - r * .85) + rose * r * .85
soleil = np.exp(-(((a - .06) / .22) ** 2) - ((e - 2.5) / 7.5) ** 2)[..., None]; out = out * (1 + force * soleil * teinte)
out = np.clip(out, 0, 1) ** (1 / 2.2) * 255 + np.random.default_rng(4).normal(0, .8, (H, W, 1))
cv2.imwrite(sys.argv[2], np.clip(out, 0, 255).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 96])
