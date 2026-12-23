#!/usr/bin/env python3
"""Monte un film rendu en tronçons, sans que le texte posé batte.
usage : python3 monter.py <liste.txt de tronçons> <repos.json> <son.wav> <sortie.mp4> [gain en dB]

La compression redessine le bord des lettres au milieu d'une phrase immobile. Ici, chaque arrêt déclaré dans repos.json
devient une seule et même image (la moyenne de l'arrêt), et les images-clés ne tombent plus que dans un mouvement, jamais
pendant un arrêt. Qualité constante (-qp) : une image fixe n'est plus retouchée (film 10 ; compter 0,45 à 0,9 Mo par seconde).
Le son est limité pour que la crête reste sous -1 dB après l'encodage."""
import json, subprocess, sys
import numpy as np

liste, repos, son, sortie = sys.argv[1:5]
gain = sys.argv[5] if len(sys.argv) > 5 else "0"
W, H = 1920, 1080
R = json.load(open(repos))
R = R.get("repos", R) if isinstance(R, dict) else R
Z = [(int(a * 2), int(b * 2), [int(c * 1.5) for c in z]) for _, a, b, z in R]
VF = f"scale={W}:{H}:flags=area+accurate_rnd+full_chroma_int:in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv444p"


def lire():
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-f", "concat", "-safe", "0", "-i", liste, "-vf", VF, "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    k = 0
    while len(x := p.stdout.read(W * H * 3)) == W * H * 3:
        yield k, np.frombuffer(x, np.uint8).reshape(3, H, W)
        k += 1
    if p.wait():
        sys.exit("lecture interrompue")


coupe = lambda im, z: im[:, z[1]:z[3], z[0]:z[2]]
somme = [np.zeros((3, z[3] - z[1], z[2] - z[0]), np.uint32) for _, _, z in Z]
total = 0
for k, im in lire():
    total += 1
    for i, (a, b, z) in enumerate(Z):
        if a <= k <= b:
            somme[i] += coupe(im, z)
# une image-clé au milieu de chaque mouvement d'au moins six images, entre deux arrêts
pose = np.zeros(total + 1, bool)
for a, b, _ in Z:
    pose[max(0, a - 8):b + 9] = True
cles, k = [0], 0
while k < total:
    if pose[k]:
        k += 1
        continue
    f = k
    while f < total and not pose[f]:
        f += 1
    if f - k >= 6 and (k + f) // 2 - cles[-1] >= 30:
        cles.append((k + f) // 2)
    k = f
CLES = ",".join(f"{c / 60:.4f}" for c in cles)
fixe = [np.round(s / (b - a + 1)).astype(np.uint8) for s, (a, b, _) in zip(somme, Z)]

e = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "yuv444p", "-s", f"{W}x{H}", "-r", "60", "-color_range", "tv", "-colorspace", "bt709", "-i", "-", "-i", son,
    "-map", "0:v", "-map", "1:a", "-vf", "format=yuv420p", "-af", f"volume={gain}dB,alimiter=limit=0.74:level=false:attack=2:release=60", "-ar", "48000", "-c:a", "aac", "-b:a", "320k",
    "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv", "-c:v", "libx264", "-preset", "slow", "-qp", "12", "-force_key_frames", CLES,
    "-x264-params", "keyint=9999:scenecut=0:bframes=0:ipratio=1.0:deblock=-1,-1:no-fast-pskip=1:no-dct-decimate=1", "-movflags", "+faststart", sortie], stdin=subprocess.PIPE)
prolonge = 0
for k, im in lire():
    im = im.copy()
    for (a, b, z), f in zip(Z, fixe):
        if a - 8 <= k <= b + 8:
            v = coupe(im, z)
            if not a <= k <= b:  # juste avant ou après l'arrêt : même image à la compression près
                d = np.maximum(v[0], f[0]) - np.minimum(v[0], f[0])
                if d.max() > 24 or (d > 12).sum() > 60:
                    continue
                prolonge += 1
            v[:] = f
    e.stdin.write(im.tobytes())
e.stdin.close()
if e.wait():
    sys.exit("encodage interrompu")
print(f"{total} images, {len(Z)} arrêts figés, {prolonge} images voisines rattachées, {len(cles)} images-clés : {sortie}")
