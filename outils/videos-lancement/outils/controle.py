#!/usr/bin/env python3
"""Contrôle d'un film fini : tout ce qu'une machine peut vérifier dans REGLES.md, en une commande.
usage : python3 -I outils/controle.py <film.mp4> [--details] [--brouillon]
--brouillon : ne juge ni le format ni le son.
Chaque ligne commence par « bon », « à voir » ou « faux ». « faux » se corrige ; « à voir » se regarde à l'image indiquée (base 30)."""
import re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
V = sys.argv[1]; DET = "--details" in sys.argv; BR = "--brouillon" in sys.argv; W, H = 320, 180
def dit(etat, nom, quoi): print(f"{etat:7s} {nom:22s} {quoi}")
def suites(m, mini):
    out, d = [], None
    for i, v in enumerate(list(m) + [False]):
        if v and d is None: d = i
        if not v and d is not None:
            if i - d >= mini: out.append((d, i - 1))
            d = None
    return out
def liste(s): return ", ".join(f"{a} à {b}" for a, b in s[:12]) + (" …" if len(s) > 12 else "")

# les trois lectures du fichier partent ensemble
T = ThreadPoolExecutor(3)
J = T.submit(lambda: subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-show_entries", "stream=codec_type,width,height,r_frame_rate,nb_read_packets,color_space:format=duration,size", "-of", "default=nw=1", V], capture_output=True, text=True).stdout)
Q = T.submit(lambda: subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", V, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr)
Z = T.submit(lambda: subprocess.run(["ffmpeg", "-v", "error", "-i", V, "-an", "-vf", f"scale={W}:{H}:flags=fast_bilinear,fps=60", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout)
# fichier
j = J.result()
g = lambda k: (re.search(k + r"=(\S+)", j) or [0, "?"])[1]
ok = g("width") == "1920" and g("height") == "1080" and g("r_frame_rate") == "60/1" and g("color_space") == "bt709"
dit("bon" if ok or BR else "faux", "format", f"{g('width')} × {g('height')}, {g('r_frame_rate')} i/s, {g('color_space')}, {g('nb_read_packets')} images, {float(g('duration')):.1f} s, {int(g('size')) / 1e6:.1f} Mo")
# son
s = Q.result()
I, P = re.findall(r"I:\s+(-?[\d.]+) LUFS", s), re.findall(r"Peak:\s+(-?[\d.]+) dBFS", s)
if I and P: dit("bon" if -15.5 <= float(I[-1]) <= -11.5 and float(P[-1]) <= -.5 else "faux", "son", f"{I[-1]} LUFS (viser -14, de -15,5 à -11,5), crête {P[-1]} dB (viser -1, -0,5 au plus)")
elif not BR: dit("faux", "son", "aucune piste sonore")

r = Z.result()
A60 = np.frombuffer(r, np.uint8).reshape(-1, H, W, 3); A = A60[::2]; n = len(A)
L = A.astype(np.float32) @ np.float32([.299, .587, .114])
cont = (np.abs(np.diff(L, axis=2))[:, :-1] + np.abs(np.diff(L, axis=1))[:, :, :-1]) > 14          # contours nets
encre = cont.reshape(n, -1).mean(1)
d = np.r_[0, np.abs(np.diff(L, axis=0)).reshape(n - 1, -1).mean(1)]

# carte blanche vide : un grand aplat blanc au centre, presque rien dedans
vide = []
for k in range(n):
    c = L[k, 40:150, 60:260]; b = c >= 250; v = False
    if b.mean() > .12:
        y, x = np.nonzero(b); x0, x1, y0, y1 = *np.percentile(x, [2, 98]).astype(int), *np.percentile(y, [2, 98]).astype(int)
        z = c[y0 + 3:max(y1 - 3, y0 + 4), x0 + 3:max(x1 - 3, x0 + 4)]; v = z.size > 0 and (z < 205).mean() < .004
    vide.append(v)
q = suites(vide, 3); pire = max([b - a + 1 for a, b in q], default=0)
dit("bon" if not q else "faux" if pire > 5 else "à voir", "carte vide", "jamais plus de deux images" if not q else "images " + liste(q))
# écran vide : aucun contour nulle part
q = suites(encre[: n - 8] < .0012, 4); dit("bon" if not q else "à voir", "écran vide", "jamais plus de trois images" if not q else "images " + liste(q))
# coupes : pic de différence ; ce qui précède doit être déjà lancé
med = np.array([np.median(d[max(0, i - 6):i + 7]) for i in range(n)])
C = [i for i in range(2, n - 2) if d[i] > 12 and d[i] > 3.2 * max(d[i - 1], d[i + 1], .5) and d[i] > 5 * (med[i] + .3)]
arret = [i for i in C if d[i - 1] < .35 and d[i - 2] < .35]
dit("bon" if not arret else "à voir", "coupes visibles", f"{len(C)}" + (f" ({', '.join(map(str, C))})" if C and DET else "") + (f" ; sur une image arrêtée : {', '.join(map(str, arret))}" if arret else ", toutes dans un mouvement" if C else ""))
# éclairs : l'image entière saute de clair à sombre
m = L.reshape(n, -1).mean(1); saut = np.abs(np.diff(m)) > 45; q = [i for i in range(n - 30) if saut[i:i + 30].sum() > 3]
dit("bon" if not q else "faux", "éclairs", "trois par seconde au plus" if not q else f"trop rapprochés vers l'image {q[0]}")
# saccade : une image répétée au milieu d'un mouvement (à 60 i/s)
D = np.r_[0, np.abs(np.diff(A60.astype(np.int16), axis=0)).reshape(len(A60) - 1, -1).mean(1)]
q = [i // 2 for i in range(3, len(D) - 3) if D[i] < .02 and min(D[i - 2], D[i - 1], D[i + 1], D[i + 2]) > .6]
dit("bon" if not q else "faux", "saccade", "aucune image répétée" if not q else "image répétée vers " + ", ".join(map(str, q[:12])))
# calme et agitation
calme = (d < .6).mean(); gg = len(suites(d > 6, 2)) / (n / 30) * 10
dit("bon" if calme >= .12 else "à voir", "calme", f"{calme * 100:.0f} % du film presque immobile (12 % au moins), {gg:.1f} grands mouvements par 10 s")
e = cont[-1]; f = 0
while f < n - 1 and e.any() and (cont[n - 1 - f] & e).sum() / max((cont[n - 1 - f] | e).sum(), 1) > .8: f += 1   # le texte et le logo, pas la lumière derrière
dit("bon" if f >= 24 else "à voir", "fin", f"logo et adresse immobiles pendant {f / 30:.1f} s (0,8 s au moins)")
# couleurs vives, par teinte, sur une image toutes les dix
B = A[::10].astype(np.float32) / 255; mx, mn = B.max(3), B.min(3); sat = (mx - mn) / np.maximum(mx, 1e-3); viv = (sat > .55) & (mx > .45)
R, G, Bb = B[..., 0], B[..., 1], B[..., 2]; c = np.maximum(mx - mn, 1e-3)
t = np.where(mx == R, (G - Bb) / c % 6, np.where(mx == G, (Bb - R) / c + 2, (R - G) / c + 4)) * 60
N = [("rouge", 345, 15), ("orange", 15, 45), ("jaune", 45, 70), ("vert", 70, 165), ("turquoise", 165, 195), ("bleu", 195, 250), ("violet", 250, 290), ("rose", 290, 345)]; out = []
for nom, a, b in N:
    z = viv & ((t >= a) | (t < b) if a > b else (t >= a) & (t < b)); p = z.reshape(len(B), -1).mean(1); q = (p > .002).mean()
    if q > .04: out.append((q, nom, p[p > .002].mean()))
out.sort(reverse=True); dit("bon" if len(out) <= 1 else "à voir", "couleurs vives", " ; ".join(f"{nom} {q * 100:.0f} % du film" for q, nom, _ in out) or "aucune")
