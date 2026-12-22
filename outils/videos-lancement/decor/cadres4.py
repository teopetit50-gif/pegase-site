#!/usr/bin/env python3
"""Pose l'objet rendu par ligne4.py sur le ciel flou de la vidéo 4 : le sol blanc est divisé par un sol nu, il reste l'ombre et la lumière, qu'on multiplie par le ciel.
usage : venv/bin/python cadres4.py <dossier des .exr> <dossier de sortie>"""
import sys, bpy, numpy as np
from PIL import Image
src, out = sys.argv[1:3]
def exr(f): i = bpy.data.images.load(f"{src}/{f}.exr"); w, h = i.size; a = np.empty(w * h * 4, np.float32); i.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1, :, :3]
hexa = lambda c: np.array([int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)])
# le ciel : des taches de couleur très larges (x, y, couleur, poids), en fraction de l'image. Deux teintes, l'abricot et le bleu, et un neutre.
CIEL = [(.0, .0, "#fdeadb", 1), (.45, -.05, "#f7e6e0", 1), (1.0, .0, "#c6dcf2", 1.3), (1.05, .5, "#dbe5f2", 1), (.0, .5, "#fdeade", 1), (.5, .5, "#fbf0ea", 1.1), (.0, 1.05, "#fcf7f3", 1.3), (.5, 1.05, "#faf3f1", 1), (1.0, 1.05, "#ede6ed", 1)]
FROID = [(.0, .0, "#f3ebe8", 1), (.45, -.05, "#e4e6ee", 1), (1.0, .0, "#c2d9f0", 1.3), (1.05, .5, "#d6e2f1", 1), (.0, .5, "#f9ebe3", 1), (.5, .5, "#f3f0f1", 1.1), (.0, 1.05, "#fbf7f4", 1.3), (.5, 1.05, "#f7f3f3", 1), (1.0, 1.05, "#e6e6ef", 1)]
SOIR = [(.0, .0, "#c6dcf2", 1.3), (.45, -.05, "#e2e5ee", 1), (1.0, .0, "#f6dcd6", 1), (.9, .45, "#ffcda8", 1.5), (.0, .45, "#f6e9e4", 1), (.5, .45, "#fce3d2", 1), (.0, 1.05, "#fcf7f3", 1.3), (.5, 1.05, "#fbf2ec", 1), (1.0, 1.05, "#f6e4de", 1)]
def ciel(taches, w, h, graine=4):
    y, x = np.mgrid[0:h, 0:w]; x = x / w; y = y / h; r = np.random.default_rng(graine)
    for k in range(3): a, b, c, d = r.uniform(2, 5.5, 2).tolist() + r.uniform(0, 6.28, 2).tolist(); x, y = x + .045 * np.sin(b * y * 1.6 + c + 1.7 * x), y + .05 * np.sin(a * x * 1.5 + d + 1.3 * y)     # nuages, sans bord
    s = np.zeros((h, w, 3)); p = np.zeros((h, w, 1))
    for a, b, c, q in taches: g = (q * np.exp(-(((x - a) * 1.25) ** 2 + (y - b) ** 2) / .11))[..., None] + 1e-6; s += g * hexa(c) ** 2.2; p += g
    return s / p
import os
for nom, sol, taches in (t for t in (("point", "nu-point", CIEL), ("rythme", "nu-rythme", CIEL), ("absence", "nu-absence", FROID), ("marge", "nu-absence", FROID), ("oui", "nu-oui", CIEL), ("horizon", "nu-absence", SOIR)) if os.path.exists(f"{src}/{t[0]}.exr")):
    a = exr(nom); h, w, _ = a.shape; f = exr(sol); f = np.stack([np.asarray(Image.fromarray(f[..., k]).resize((48, 27), Image.BOX).resize((w, h), Image.BICUBIC)) for k in range(3)], -1); r = a / np.maximum(f, .05); c = r * ciel(taches, w, h)
    k = .86; c = np.where(c > k, k + (1 - k) * (1 - np.exp(-(c - k) / (1 - k))), c)      # les éclats s'arrondissent au lieu de brûler
    c = np.clip(c, 0, 1) ** (1 / 2.2) * 255 + np.random.default_rng(1).uniform(-.6, .6, (h, w, 1)); Image.fromarray(np.clip(c + .5, 0, 255).astype(np.uint8)).save(f"{out}/{nom}.png")
