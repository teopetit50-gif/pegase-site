#!/usr/bin/env python3
"""Vidéo 3, après rame.py et feuilles.py : étalonne le papier et écrit les webp du kit.
usage : python3 papier.py soir | mur | suite <depli|envol> <nombre d'images> | copie <nom> …
  soir  : le bureau et les rames (soir-e0 à e4, soir-r1 à r4) dans le même papier que le mur ; l'écran éteint reçoit un reflet de la fenêtre
  mur   : mur-fond, mur-e5, mur-e6, mur-e7, mur-r6, et les cinq bandes mur-r1 à mur-r5 découpées dans e5 (elles tombent l'une après l'autre, puis e5 prend leur place)
  suite : une suite d'images à fond transparent ; le bord, granuleux parce que calculé avec peu d'échantillons, est adouci d'un demi-pixel
  copie : les autres images, telles quelles"""
import sys, pathlib, numpy as np
from PIL import Image, ImageDraw, ImageFilter
ICI = pathlib.Path(__file__).resolve().parent; R = ICI / "rendus"; K = ICI.parent / "kit/public/decor"
def papier(i):
    """moins orangé, un peu plus clair ; ce qui est franchement coloré (la tuile, le ciel) ne bouge pas"""
    P = np.asarray(i.convert("RGBA"), dtype=np.float32) / 255; c = P[..., :3]; mx = c.max(-1, keepdims=True); s = (mx - c.min(-1, keepdims=True)) / np.maximum(mx, 1e-4)
    w = 1 - np.clip((s - .34) / .2, 0, 1); w = w * w * (3 - 2 * w); y = (c * [.3, .59, .11]).sum(-1, keepdims=True); d = 1 - (1 - np.clip(y + (c - y) * .60, 0, 1)) ** 1.16
    return Image.fromarray((np.concatenate([c * (1 - w) + d * w, P[..., 3:]], -1) * 255).round().clip(0, 255).astype(np.uint8))
def reflet(i):
    """l'écran éteint renvoie la fenêtre du soir : deux battants penchés, très flous. Seuls les pixels encore couleur d'écran le reçoivent, donc les rames passent devant."""
    (x0, y0), (x1, _), (x2, y2), (x3, _) = (971, 617), (1589, 617), (1599, 1001), (961, 1001); L, H = 660, 400; g = Image.new("L", (L, H), 0); d = ImageDraw.Draw(g)
    for a, b in ((250, 392), (412, 560)):
        for h, k in ((-20, 168), (186, 330)): d.polygon([(a + 70 - .2 * h, h), (b + 70 - .2 * h, h), (b + 70 - .2 * k, k), (a + 70 - .2 * k, k)], fill=255)
    f = np.asarray(g.filter(ImageFilter.GaussianBlur(15)), dtype=np.float32) / 255; yy, xx = np.mgrid[0:H, 0:L]; f = (f * .30 * (1 - .55 * yy / H) + .11 * (1 - yy / H) * (.35 + .65 * xx / L)).astype(np.float32)
    M = np.zeros((i.height, i.width), np.float32); M[y0 - 8:y0 - 8 + H, x3 - 11:x3 - 11 + L] = f; P = np.asarray(i.convert("RGBA"), dtype=np.float32) / 255; c = P[..., :3]
    lum = c.mean(-1); w = np.clip((.30 - lum) / .08, 0, 1) * np.clip((c[..., 2] - c[..., 0] + .012) / .02, 0, 1); w = np.asarray(Image.fromarray((w * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5)), dtype=np.float32) / 255
    k = (M * w)[..., None]; o = 1 - (1 - c) * (1 - k * np.array([1, .80, .62], np.float32)); return Image.fromarray((np.concatenate([o, P[..., 3:]], -1) * 255).round().clip(0, 255).astype(np.uint8))
def soir():
    for q in ("e0", "e1", "e2", "e3", "e4", "r1", "r2", "r3", "r4"): i = papier(Image.open(R / f"soir-{q}.png")); (reflet(i) if q[0] == "e" else i).save(K / f"soir-{q}.webp", quality=92, method=5)
def mur():
    Image.open(R / "mur-fond.png").save(K / "mur-fond.webp", quality=90, method=5)
    for q in ("e5", "e6", "e7", "r6"): papier(Image.open(R / f"mur-{q}.png")).save(K / f"mur-{q}.webp", quality=94, method=5)
    e = np.asarray(papier(Image.open(R / "mur-e5.png"))).copy(); lum = e[..., :3].mean(-1)[:, 700:1500].mean(1); H = len(lum)
    c = [int(t - 40 + np.argmin(lum[t - 40:t + 40])) for t in (2070, 1850, 1640, 1430)]     # on coupe dans un creux sombre entre deux feuilles
    for k, (a, b) in enumerate([(c[0], H), (c[1], c[0]), (c[2], c[1]), (c[3], c[2]), (0, c[3])], 1):
        m = np.clip((np.arange(H) - a + 1.5) / 3, 0, 1) * np.clip((b - np.arange(H) + 1.5) / 3, 0, 1); x = e.copy(); x[..., 3] = (x[..., 3] * m[:, None]).astype(np.uint8); Image.fromarray(x).save(K / f"mur-r{k}.webp", quality=84, method=4)
def suite(n, N):
    (K / n).mkdir(exist_ok=True); flou = lambda v: np.asarray(Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1)), dtype=np.float32)
    for k in range(N):
        i = Image.open(R / n / f"{k:03d}.png").convert("RGBA"); i = papier(i) if n == "envol" else i; a = i.split()[-1]
        if a.getextrema()[0] < 255:
            P = np.asarray(i, dtype=np.float32); pm = [flou(P[..., c] * P[..., 3] / 255) for c in range(3)]; ab = flou(P[..., 3]); bord = np.asarray(a.point(lambda v: 255 if 4 < v < 251 else 0).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1)), dtype=np.float32) / 255
            co = np.stack([np.where(ab > 1, pm[c] * 255 / np.maximum(ab, 1), P[..., c]) for c in range(3)], -1); i = Image.fromarray(np.concatenate([P[..., :3] * (1 - bord[..., None]) + co * bord[..., None], (P[..., 3] * (1 - bord) + ab * bord)[..., None]], -1).round().clip(0, 255).astype(np.uint8))
        i.save(K / n / f"{k:03d}.webp", quality=86, method=4)
a = sys.argv
if a[1] == "soir": soir()
elif a[1] == "mur": mur()
elif a[1] == "suite": suite(a[2], int(a[3]))
else: [Image.open(R / f"{n}.png").save(K / f"{n}.webp", quality=90, method=5) for n in a[2:]]
