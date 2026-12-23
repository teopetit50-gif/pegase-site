"""Cherche les morceaux d'image perdus pendant un rendu en grand (une zone blanche, une ou deux images de suite).
   Compare chaque image du rendu final à la même image du brouillon, zone par zone.
   python3 -I trous.py <dossier du rendu final> <dossier du brouillon, avec ou sans sous-dossiers>
   À refaire avant chaque montage : le navigateur en perd sans rien signaler."""
import glob, re, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image

W, H, C = 480, 270, 30
SEUIL = 14  # écart de couleur moyenne d'une zone : au-dessous, c'est la compression ou la finesse du texte


def liste(d):
    return {int(re.findall(r"(\d+)\.jp", f)[-1]): f for f in glob.glob(d + "/**/*.jp*g", recursive=True)}


def petite(f):
    a = Image.open(f)
    a.draft("RGB", (W, H))
    return np.asarray(a.convert("RGB").resize((W, H), Image.BOX), np.float32)


def ecart(x):
    i, a, b = x
    moy = lambda f: petite(f).reshape(H // C, C, W // C, C, 3).mean((1, 3))
    d = np.abs(moy(a) - moy(b)).max(2)
    return i, float(d.max()), int((d > SEUIL).sum())


if __name__ == "__main__":
    A, B = liste(sys.argv[1]), liste(sys.argv[2])
    manque = sorted(set(B) - set(A))
    with Pool(4) as p:
        R = p.map(ecart, [(i, A[i], B[i]) for i in sorted(set(A) & set(B))], 32)
    mauvais = [r for r in R if r[2]]
    print(f"{len(R)} images comparées, {len(manque)} absentes du rendu final, {len(mauvais)} à revoir")
    for i, m, n in mauvais:
        print(f"  image {i} ({i / 60:.2f} s)  écart {m:.0f}  zones {n}/{W // C * (H // C)}")
