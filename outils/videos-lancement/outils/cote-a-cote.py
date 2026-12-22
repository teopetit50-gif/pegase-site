#!/usr/bin/env python3
"""Met une transition de la référence AU-DESSUS de la nôtre, à la même heure, image par image.
usage : python3 cote-a-cote.py <référence.mp4> <début s> <la nôtre.mp4> <début s> <durée s> <sortie.jpg> [pas en ms, 33] [colonnes, 6]
Lire la planche colonne par colonne : au même instant, les deux images doivent être au même point du geste
(même part du chemin faite, même flou, même recouvrement entre ce qui sort et ce qui entre)."""
import subprocess, sys
from PIL import Image, ImageDraw
ref, a, nous, b, duree, sortie = sys.argv[1], float(sys.argv[2]), sys.argv[3], float(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
pas = float(sys.argv[7]) if len(sys.argv) > 7 else 33; col = int(sys.argv[8]) if len(sys.argv) > 8 else 6
L, H = 480, 270; n = int(duree * 1000 / pas) + 1
def lire(f, t0):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t0), "-i", f, "-t", str(duree + .1), "-vf", f"fps=60,scale={L}:{H}:force_original_aspect_ratio=decrease:flags=lanczos,pad={L}:{H}:-1:-1", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    t = L * H * 3; I = [Image.frombytes("RGB", (L, H), r[i * t:(i + 1) * t]) for i in range(len(r) // t)]
    return [I[min(len(I) - 1, round(k * pas * 60 / 1000))] for k in range(n)]
R, N = lire(ref, a), lire(nous, b); lig = (n + col - 1) // col
P = Image.new("RGB", (col * (L + 4), lig * (2 * H + 14)), (200, 0, 120)); d = ImageDraw.Draw(P)
for k in range(n):
    x, y = (k % col) * (L + 4), (k // col) * (2 * H + 14); P.paste(R[k], (x, y)); P.paste(N[k], (x, y + H + 2))
    d.rectangle((x, y, x + 66, y + 15), fill=(0, 0, 0)); d.text((x + 4, y + 2), f"+{k * pas:.0f} ms", fill=(255, 240, 0))
P.save(sortie, quality=88); print(sortie, P.size, f"{n} instants")
