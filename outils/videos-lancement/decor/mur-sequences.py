#!/usr/bin/env python3
"""Du mur calculé (mur.py, 30 i/s) aux suites à 60 i/s que lit la vidéo 5.
usage : python3 mur-sequences.py monter <dossier des png : ouverture/ et fin/>     → deux films de garde, decor/mur-ouverture.mp4 et mur-fin.mp4
        python3 mur-sequences.py poser                                                                  → les webp, dans kit/public/decor/omega5/
Un instant manquant est d'abord cherché parmi les images « --demi » de mur.py, puis calculé par compensation de mouvement ; jamais à cheval sur la coupe (image 81)."""
import pathlib, subprocess, sys
import numpy as np
from PIL import Image
ICI = pathlib.Path(__file__).resolve().parent; KIT = ICI.parent / "kit/public/decor/omega5"; L, H = 1600, 900
def lire(p): return np.asarray(Image.open(p).convert("RGB").resize((L, H), Image.LANCZOS))
def entre(ims, n):
    """n-1 images calculées entre deux images données ; rend la suite complète, les originales intactes"""
    if len(ims) < 2: return list(ims)
    x = [ims[0]] * 2 + list(ims) + [ims[-1]] * 3                       # le filtre perd les bords : on les prolonge
    r = subprocess.run(["ffmpeg", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{L}x{H}", "-r", "10", "-i", "-", "-vf", f"minterpolate=fps={10 * n}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], input=b"".join(i.tobytes() for i in x), capture_output=True, check=True).stdout
    t = L * H * 3; S = [np.frombuffer(r[k * t:(k + 1) * t], np.uint8).reshape(H, L, 3) for k in range(len(r) // t)]
    c = [np.abs(S[k].astype(int) - ims[1]).mean() for k in range(len(S))][: 5 * n]; d = int(np.argmin(c)) - n     # où tombe la première image
    o = [];
    for i in range(len(ims) - 1): o.append(ims[i]); o += [S[d + i * n + j] for j in range(1, n)]
    return o + [ims[-1]]
def film(suite, sortie):
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{L}x{H}", "-r", "60", "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "13", "-pix_fmt", "yuv444p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-vf", "scale=out_color_matrix=bt709", str(sortie)], stdin=subprocess.PIPE)
    for i in suite: p.stdin.write(i.tobytes())
    p.stdin.close(); p.wait(); print(sortie.name, len(suite), "images", sortie.stat().st_size // 1000, "ko")
def monter(src):
    o, f = src / "ouverture", src / "fin"; P = lambda d, n, i: d / f"{n}-{i:04d}.png"
    def soixante(d, n, a, b):
        s = entre([lire(P(d, n, i)) for i in range(a, b + 1)], 2)
        for i in range(a, b + 1):
            q = d / f"{n}-{i:04d}d.png"
            if q.exists():
                if 2 * (i - a) + 1 < len(s): s[2 * (i - a) + 1] = lire(q)
                else: s.append(lire(q))
        return s
    A = soixante(o, "ouverture", 0, 80); A += [A[-1]] * (162 - len(A)); film(A + soixante(o, "ouverture", 81, 201), ICI / "mur-ouverture.mp4")
    B = soixante(f, "fin", 0, 48); B = B[:97]; film(B + entre([lire(P(f, "fin", i)) for i in range(48, 161, 4)], 8)[1:], ICI / "mur-fin.mp4")
def poser():
    for n in ("ouverture", "fin"):
        d = KIT / n; d.mkdir(parents=True, exist_ok=True); r = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(ICI / f"mur-{n}.mp4"), "-vf", "scale=in_color_matrix=bt709", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE); k = 0
        while len(b := r.stdout.read(L * H * 3)) == L * H * 3: Image.frombytes("RGB", (L, H), b).save(d / f"{k:04d}.webp", quality=93, method=2); k += 1
        print(n, k, "images")
if __name__ == "__main__": monter(pathlib.Path(sys.argv[2])) if sys.argv[1] == "monter" else poser()
