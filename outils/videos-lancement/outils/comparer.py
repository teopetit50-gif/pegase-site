#!/usr/bin/env python3
"""Planches référence (en haut) / rendu (en bas), 1000 px par image.
usage : python3 comparer.py <ref/frN> <dossier des images rendues fNNN.jpg> <sortie.jpg> <img>[=<seconde de réf.>] ...
Sans « = », l'image n est comparée à l'instant n/30 de la référence."""
import sys
from PIL import Image, ImageDraw
ref, d, out, *fs = sys.argv[1:]; W, H = 1000, 562; col = 2; rows = (len(fs) + col - 1) // col
S = Image.new("RGB", (W * col + 8, rows * (H * 2 + 26)), (70, 70, 70))
for i, a in enumerate(fs):
    n, _, s = a.partition("="); n = int(n); s = float(s) if s else n / 30; x = (i % col) * (W + 8); y = (i // col) * (H * 2 + 26)
    S.paste(Image.open(f"{ref}/f_{round(s * 10) + 1:04d}.jpg").convert("RGB").resize((W, H), Image.LANCZOS), (x, y))
    S.paste(Image.open(f"{d}/f{n}.jpg").convert("RGB").resize((W, H), Image.LANCZOS), (x, y + H + 4))
    ImageDraw.Draw(S).text((x + 8, y + H + 10), f"img {n} ({n / 30:.1f} s) / réf {s:.1f} s", fill=(255, 210, 0))
S.save(out, quality=88); print(out, S.size)
