#!/usr/bin/env python3
"""Planche de comparaison : l'exemple à gauche, le nôtre à droite, un plan par ligne. Sortie HORS du dépôt : elle montre la vidéo d'un tiers.
usage : python3 planche-exemple.py <exemple.mp4> <dossier des images NNNNN.jpg> <sortie, sans extension> <seconde,seconde,…> [lignes par feuille, 5] [largeur d'une image, 1280]
Une seconde précédée de « + » est un plan à nous : la case de gauche reste vide. Images : outils/images.mjs."""
import io, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
ex, d, out, inst = sys.argv[1:5]; n = int(sys.argv[5]) if len(sys.argv) > 5 else 5; W = int(sys.argv[6]) if len(sys.argv) > 6 else 1280
H, B = W * 9 // 16, 44; F = ImageFont.load_default(24)
def ligne(i, t):
    o = Image.new("RGB", (2 * W + 12, H + B), (24, 24, 24)); p = ImageDraw.Draw(o); a_nous = t.startswith("+")
    p.text((8, 8), f"{i + 1} - " + ("plan Omega, absent de l'exemple" if a_nous else f"exemple, {t} s"), font=F, fill=(235, 235, 235)); p.text((W + 20, 8), "Omega", font=F, fill=(235, 235, 235))
    if not a_nous:
        r = subprocess.run(["ffmpeg", "-v", "error", "-ss", t, "-i", ex, "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True, check=True).stdout
        o.paste(Image.open(io.BytesIO(r)).convert("RGB").resize((W, H), Image.LANCZOS), (0, B))
    o.paste(Image.open(f"{d}/{i:05d}.jpg").convert("RGB").resize((W, H), Image.LANCZOS), (W + 12, B)); return o
T = inst.split(",")
for k in range(0, len(T), n):
    L = [ligne(i, T[i]) for i in range(k, min(k + n, len(T)))]; o = Image.new("RGB", (L[0].width, sum(l.height + 10 for l in L)), (24, 24, 24)); y = 0
    for l in L: o.paste(l, (0, y)); y += l.height + 10
    o.save(f"{out}-{k // n + 1}.jpg", quality=90); print(f"{out}-{k // n + 1}.jpg")
