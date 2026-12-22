#!/usr/bin/env python3
"""Du mur calculé (mur.py, 30 i/s) aux suites à 60 i/s que lit la vidéo 5.
usage : python3 mur-sequences.py monter <dossier des png : ouverture/ et fin/>     → deux films de garde, decor/mur-ouverture.mp4 et mur-fin.mp4
        python3 mur-sequences.py poser                                                                  → les webp, dans kit/public/decor/omega5/
Les images calculées peuvent être espacées (une sur trois là où presque rien ne bouge). Un instant manquant est d'abord cherché parmi les images « --demi » de mur.py, puis calculé par compensation de mouvement ; jamais à cheval sur la coupe (image 81)."""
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
def soixante(d, n, a, b):
    """de l'image a à l'image b (30 i/s) → toutes les 1/60 s, quels que soient les pas : on découpe en tronçons de pas constant"""
    I = [i for i in range(a, b + 1) if (d / f"{n}-{i:04d}.png").exists()]; assert I[0] == a and I[-1] == b, (n, a, b, I[:1], I[-1:]); S = {}; k = 0
    while k < len(I) - 1:
        pas = I[k + 1] - I[k]; f = k + 1
        while f + 1 < len(I) and I[f + 1] - I[f] == pas: f += 1
        for q, im in enumerate(entre([lire(d / f"{n}-{i:04d}.png") for i in I[k:f + 1]], 2 * pas)): S[2 * (I[k] - a) + q] = im
        k = f
    for i in range(a, b + 1):
        if (q := d / f"{n}-{i:04d}d.png").exists(): S[2 * (i - a) + 1] = lire(q)
    return [S[k] for k in range(2 * (b - a) + 1)]
def monter(src):
    o, f = src / "ouverture", src / "fin"; A = soixante(o, "ouverture", 0, 80); A += [A[-1]] * (162 - len(A))
    film(A + soixante(o, "ouverture", 81, 236), ICI / "mur-ouverture.mp4"); film(soixante(f, "fin", 0, 160), ICI / "mur-fin.mp4")
def poser():
    for n in ("ouverture", "fin"):
        d = KIT / n; d.mkdir(parents=True, exist_ok=True); [q.unlink() for q in d.glob("*.webp")]; r = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(ICI / f"mur-{n}.mp4"), "-vf", "scale=in_color_matrix=bt709", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE); k = 0
        while len(b := r.stdout.read(L * H * 3)) == L * H * 3: Image.frombytes("RGB", (L, H), b).save(d / f"{k:04d}.webp", quality=93, method=2); k += 1
        print(n, k, "images")
if __name__ == "__main__": monter(pathlib.Path(sys.argv[2])) if sys.argv[1] == "monter" else poser()
