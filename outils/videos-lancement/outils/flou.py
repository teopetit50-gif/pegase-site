#!/usr/bin/env python3
"""Flou de mouvement en deux temps.
  plan    : python3 -I flou.py plan <images-clefs> <plan.json> <tranches>   <images-clefs> : une image jpeg par image du film, rendue sans flou.
            Fixe : 1 instant. Lent : 6. Vif : 16. Obturateur : une demi-image. Écrit un props JSON par tranche (plan-1.json…).
  montage : python3 -I flou.py montage <plan.json> <dossier> <sortie.mp4> <son.wav>   <dossier>/t1, t2… : les images de chaque tranche.
Moyenne en lumière linéaire, encodage bt709."""
import sys, glob, json, subprocess, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
if sys.argv[1] == "plan":
    F = sorted(glob.glob(sys.argv[2] + "/*.jp*g")); lit = lambda f: np.asarray(Image.open(f).convert("L").resize((480, 270), 4)).astype(np.int16)
    with ThreadPoolExecutor(4) as ex: v = list(ex.map(lit, F))
    d = [float(np.abs(a - b).mean()) for a, b in zip(v, v[1:])] + [0.0]; C = [1 if x < .004 else 6 if x < .9 else 16 for x in d]
    L = [k + i / c * .5 for k, c in enumerate(C) for i in range(c)]; n = int(sys.argv[4]); q = -(-len(L) // n)
    json.dump({"compte": C, "tranches": n}, open(sys.argv[3], "w"))
    for i in range(n): json.dump({"instants": L[i * q:(i + 1) * q]}, open(sys.argv[3].replace(".json", f"-{i + 1}.json"), "w"))
    print(len(F), "images,", len(L), "instants ; fixes", C.count(1), "lentes", C.count(6), "vives", C.count(16)); sys.exit()
P = json.load(open(sys.argv[2])); F = [f for i in range(P["tranches"]) for f in sorted(glob.glob(f"{sys.argv[3]}/t{i + 1}/*.jp*g"))]; C = P["compte"]; assert len(F) == sum(C), (len(F), sum(C)); D = np.cumsum([0] + C)
lin = ((np.arange(256) / 255) ** 2.2 * 65535).astype(np.uint32); inv = ((np.arange(65536) / 65535) ** (1 / 2.2) * 255).astype(np.float32); bruit = np.random.default_rng(3).random((1080, 1920, 3), np.float32)
def image(k):
    v = np.asarray(Image.open(F[D[k]]))
    if C[k] == 1: return v.tobytes()
    s = lin[v]
    for f in F[D[k] + 1:D[k + 1]]: s += lin[np.asarray(Image.open(f))]
    return np.clip(inv[s // C[k]] + bruit, 0, 255).astype(np.uint8).tobytes()
p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", "60", "-i", "-", "-i", sys.argv[5], "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "256k", "-shortest", "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+lanczos,format=yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv", "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-movflags", "+faststart", sys.argv[4]], stdin=subprocess.PIPE)
with ThreadPoolExecutor(4) as ex:
    for a in range(0, len(C), 16):
        for b in ex.map(image, range(a, min(len(C), a + 16))): p.stdin.write(b)
p.stdin.close(); sys.exit(p.wait())
