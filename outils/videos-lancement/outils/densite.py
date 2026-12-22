"""Mesure si une image est trop chargée, ou un film trop agité.

  python3 -I outils/densite.py image1.png image2.jpg film.mp4

Indice de détail : écart moyen entre pixels voisins, image réduite à 320x180.
Repères : Dayflow 1,4 en moyenne et 3,6 pour ses images les plus chargées ; nos
films refusés le 22/12, 3,4 et 4,0 en moyenne. Viser moins de 3,0 par image.
"""
import subprocess
import sys

import numpy as np

L, H = 320, 180


def lire(chemin):
    r = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", chemin, "-vf", f"fps=30,scale={L}:{H}:flags=area",
         "-pix_fmt", "gray", "-f", "rawvideo", "-"], capture_output=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(-1, H, L).astype(np.float32)


for chemin in sys.argv[1:]:
    a = lire(chemin)
    if not len(a):
        print(f"{chemin} : illisible")
        continue
    detail = np.abs(np.diff(a, axis=2)).mean((1, 2))
    if len(a) == 1:
        v = detail[0]
        print(f"{chemin} : détail {v:.1f}  {'OK' if v < 3 else 'TROP CHARGÉE'}")
        continue
    m = np.abs(np.diff(a, axis=0)).mean((1, 2))
    gestes = sum(1 for i in range(1, len(m) - 1)
                 if m[i] > 6 and m[i] == m[max(0, i - 8):i + 9].max())
    print(f"{chemin} : {len(a) / 30:.1f} s | détail moyen {detail.mean():.1f}, "
          f"images les plus chargées {np.percentile(detail, 95):.1f} | "
          f"au calme {(m < 0.6).mean() * 100:.0f} % | "
          f"grands mouvements par 10 s {gestes / len(a) * 300:.1f}")
