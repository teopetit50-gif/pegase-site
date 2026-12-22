#!/usr/bin/env python3
"""La matière du film 5 : des nappes d'orange qui se plient, sans grain (le grain se pose dans le code). Calculée, aucune image reprise.
usage : python3 decor/matiere.py            écrit kit/public/decor/matiere.webp, braise.webp et grain.png"""
import os
import numpy as np
from PIL import Image

W, H = 1280, 720
ICI = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "kit", "public", "decor")
y, x = np.mgrid[0:H, 0:W].astype(float)
x /= W; y /= H


def coul(h):
    c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255
    return c ** 2.2


def nappe(u, v, cx, cy, sx, sy, a):
    a = np.radians(a); dx, dy = (u - cx) * 16 / 9, v - cy
    p, q = dx * np.cos(a) + dy * np.sin(a), -dx * np.sin(a) + dy * np.cos(a)
    return np.exp(-((p / sx) ** 2 + (q / sy) ** 2))


def rendre(nappes, fond, tord=1.0):
    """Moyenne pondérée des nappes, dans un repère tordu par de grandes ondes : c'est ce qui fait les plis."""
    u = x + tord * (0.05 * np.sin(3.1 * y + 1.2 * x + 0.4) + 0.028 * np.sin(6.3 * y - 2.2 * x + 1.9))
    v = y + tord * (0.075 * np.sin(4.2 * x + 1.1) + 0.03 * np.sin(8.1 * x - 2.6 * y + 0.7))
    tot = np.full((H, W), fond[1]); im = tot[..., None] * coul(fond[0])
    for c, f, *g in nappes:
        k = f * nappe(u, v, *g); tot += k; im += k[..., None] * coul(c)
    return np.clip(im / tot[..., None], 0, 1) ** (1 / 2.2)


def ecrire(nom, im, flou=0):
    if flou:
        n = np.exp(-(np.arange(-3 * flou, 3 * flou + 1) / flou) ** 2 / 2); n /= n.sum()
        for axe in (0, 1):
            im = np.apply_along_axis(lambda l: np.convolve(np.pad(l, 3 * flou, "edge"), n, "valid"), axe, im)
    im = im * 255 + np.random.default_rng(5).uniform(-0.8, 0.8, im.shape)
    Image.fromarray(np.clip(im, 0, 255).astype("uint8")).save(os.path.join(ICI, nom), quality=94, method=6)


if __name__ == "__main__":
    # couleur, force, centre x, centre y, demi-axe long, demi-axe court, angle
    ecrire("matiere.webp", rendre([
        ("#fff4ea", 3.0, -0.02, 0.27, 0.40, 0.20, 80), ("#d92c06", 2.8, 0.34, 0.12, 0.62, 0.17, 116), ("#ff8a3c", 1.4, 0.24, -0.04, 0.22, 0.16, 100),
        ("#fd9a58", 2.0, 0.62, 0.24, 0.46, 0.24, 118), ("#f96f12", 2.8, 0.92, 0.10, 0.46, 0.28, 60), ("#ffd3a4", 2.4, 1.03, 0.60, 0.32, 0.13, 62),
        ("#ea2c04", 5.0, 0.14, 0.72, 0.62, 0.17, 14), ("#f04a18", 2.2, 0.55, 0.60, 0.50, 0.12, 8), ("#fb8562", 3.0, 0.60, 0.90, 0.56, 0.17, 2), ("#fd9c70", 1.8, 0.10, 1.03, 0.40, 0.12, 0), ("#e63c0a", 2.0, 1.00, 0.98, 0.34, 0.15, -20)], ("#f96a2c", 0.4), 1.15))
    # la même matière la nuit : un pli de lumière, net d'un côté, qui s'éteint de l'autre
    def pli(creux, haut, bas, force):
        s = y - (creux - 0.62 * np.clip(x - 0.18, 0, 1) ** 2.2 + 0.035 * np.sin(5.2 * x + 0.6))
        return force * np.where(s < 0, np.exp(-(s / haut) ** 2), np.exp(-(np.abs(s) / bas) ** 1.6)) * np.clip((x + 0.05) / 1.05, 0, 1) ** 1.9
    k = np.clip(pli(1.06, 0.15, 0.26, 0.98) + pli(1.42, 0.12, 0.30, 0.5), 0, 1)
    rampe = np.array([coul(c) for c in ("#000000", "#2a0800", "#9c2200", "#f24a00", "#fd8a3c", "#ffdcb8")]); pas = [0, 0.16, 0.42, 0.66, 0.84, 1]
    ecrire("braise.webp", np.stack([np.interp(k, pas, rampe[:, i]) for i in range(3)], -1) ** (1 / 2.2), 16)
    n = np.random.default_rng(9).normal(0, 1, (512, 512)); g = np.zeros((512, 512, 4), "uint8")
    g[..., :3] = np.where(n > 0, 255, 0)[..., None]; g[..., 3] = np.clip(np.abs(n) * 60, 0, 200)
    Image.fromarray(g).save(os.path.join(ICI, "grain.png"), optimize=True)
