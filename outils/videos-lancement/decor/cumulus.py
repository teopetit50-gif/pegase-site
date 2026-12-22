"""Le grand ciel du film 3 : un cumulus vu de près, tiré du ciel libre de droits de Poly Haven (kloofendal_48d_partly_cloudy_puresky, CC0),
recadré en perspective puis étalonné aux couleurs relevées sur la référence 2 (bleu canard, crème, gris-bleu dans l'ombre).
usage : venv/bin/python -W ignore cumulus.py <sortie.png> <azimut°> <hauteur°> <champ°> [roulis°] [miroir 0/1]   (à lancer depuis decor/)"""
import os, sys, bpy, numpy as np
from PIL import Image
sortie = sys.argv[1]; az, el, ch = (np.radians(float(x)) for x in sys.argv[2:5]); ro = np.radians(float(sys.argv[5])) if len(sys.argv) > 5 else 0; mi = len(sys.argv) > 6 and sys.argv[6] == "1"
im = bpy.data.images.load(os.path.abspath("objets/ciel8k/kloofendal_8k.hdr")); w, h = im.size
a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1, :, :3]
SEUIL = float(sys.argv[7]) if len(sys.argv) > 7 else .56
W, H = 2400, 1350; x, y = np.meshgrid((np.arange(W) + .5) / W * 2 - 1, (np.arange(H) + .5) / H * 2 - 1); t = np.tan(ch / 2)
if mi: x = -x
x, y = x * t, y * t * H / W; x, y = x * np.cos(ro) - y * np.sin(ro), x * np.sin(ro) + y * np.cos(ro)
z = np.ones_like(x); yy = -y * np.cos(el) + z * np.sin(el); zz = z * np.cos(el) + y * np.sin(el)
lon = (az + np.arctan2(x, zz)) % (2 * np.pi); lat = np.arctan2(yy, np.hypot(x, zz)); u = lon / (2 * np.pi) * w - .5; v = (.5 - lat / np.pi) * h - .5
i, j = np.floor(v).astype(int), np.floor(u).astype(int); fv, fu = (v - i)[..., None], (u - j)[..., None]; g = lambda r, c: a[np.clip(r, 0, h - 1), c % w]
P = (g(i, j) * (1 - fu) + g(i, j + 1) * fu) * (1 - fv) + (g(i + 1, j) * (1 - fu) + g(i + 1, j + 1) * fu) * fv
P = np.clip(P, 0, None); L = P @ np.array([.3, .59, .11]); sat = 1 - P[..., 0] / np.maximum(P[..., 2], 1e-4)       # le bleu du ciel est saturé, le nuage ne l'est pas
n = np.clip((SEUIL - sat) / .13, 0, 1); n = n * n * (3 - 2 * n)                                                        # part de nuage
q = np.quantile(L[n > .6], [.03, .98]) if (n > .6).any() else (L.min(), L.max()); l = np.clip((L - q[0]) / (q[1] - q[0]), 0, 1)
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)]) / 255
rampe = lambda l, pts: np.stack([np.interp(l, [p[0] for p in pts], [hexa(p[1])[c] for p in pts]) for c in range(3)], -1)
nuage = rampe(l, [(0, "#5f8299"), (.25, "#7892a2"), (.5, "#9dabae"), (.72, "#c1c2b8"), (.9, "#d5d1c3"), (1, "#ddd7c7")])
haut = np.linspace(0, 1, H)[:, None]; ciel = rampe(np.broadcast_to(haut, (H, W)), [(0, "#3c728f"), (.5, "#467b97"), (1, "#5389a1")])
O = ciel * (1 - n[..., None]) + nuage * n[..., None]
rng = np.random.default_rng(3); im8 = lambda A: Image.fromarray((np.clip(A, 0, 1) * 255 + rng.random(A.shape)).clip(0, 255).astype("uint8"))   # bruit d'un niveau : pas de bandes dans le bleu
im8(O).save(sortie)
# La trame de la révélation : points posés en losange, clairs dans les lumières, sombres dans le bleu, et un grain franc.
c = 11.6; X, Y = np.meshgrid(np.arange(W), np.arange(H)); pt = .5 + .25 * (np.cos(2 * np.pi * (X + Y) / c / 1.0) + np.cos(2 * np.pi * (X - Y) / c / 1.0)); lum = (O @ np.array([.3, .59, .11]))
gr = rng.normal(0, 1, (H, W)); gr = (gr + np.roll(gr, 1, 0) + np.roll(gr, 1, 1) + np.roll(np.roll(gr, 1, 0), 1, 1)) / 2
s = np.clip((pt - (1.02 - lum * 1.02)) * 4 + .5, 0, 1); force = np.interp(lum, [.3, .42, .6, .72, .82], [.34, .55, 1, .62, .16])
T = O + ((s - .5) * .52 * force + gr * .075)[..., None] * np.array([1, .96, .86]); T = (T - .45) * 1.08 + .45
im8(T).save(sortie.replace(".png", "-trame.png"))
