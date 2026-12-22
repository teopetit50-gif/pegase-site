#!/usr/bin/env python3
"""Ciel de la vidéo 4 : tranche d'un ciel libre (Poly Haven, CC0), étalonnée au couchant.
usage : python3 ciel4.py <industrial_sunset_puresky_8k.hdr> <sortie.webp>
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
clair = degrade([(-1, "#b48a6e"), (2.5, "#bd9172"), (7, "#b08f74"), (13, "#9c8a74"), (22, "#837f70"), (34, "#717469"), (45, "#666c66")])   # ciel ouvert
ombre = degrade([(-1, "#94705c"), (4, "#8d6f60"), (10, "#7f6a5f"), (18, "#6d645d"), (30, "#5b5b58"), (45, "#4f5453")])                     # dessous des nuages
rose = degrade([(-1, "#e0a27a"), (5, "#dba07d"), (12, "#c99a7e"), (22, "#ac9180"), (45, "#8a887c")])                                        # bords éclairés
k = np.clip(-d, 0, 1.35)[..., None] / 1.35; r = np.clip(d, 0, 1.6)[..., None] / 1.6
out = clair * (1 - k) + ombre * k; out = out * (1 - r * .85) + rose * r * .85
soleil = np.exp(-(((a - .06) / .22) ** 2) - ((e - 2.5) / 7.5) ** 2)[..., None]; out = out * (1 + .55 * soleil * np.array([1.15, .82, .5]))
out = np.clip(out, 0, 1) ** (1 / 2.2) * 255 + np.random.default_rng(4).normal(0, .8, (H, W, 1))
cv2.imwrite(sys.argv[2], np.clip(out, 0, 255).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 98])
