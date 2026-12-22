"""Prépare la photo du bureau pour la vidéo : la vue large et ses deux gros plans en webp, puis les cartes d'éclairage (chaque position du feuillage divisée par celle de la photo).
usage : python3 jours.py <dossier des rendus> [k0.png k1.png ...]   (p0, p1, p2 et kref attendus dans le dossier)"""
import sys, os
import numpy as np
from PIL import Image
R = sys.argv[1]; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../kit/public/omega6"); lis = lambda n: Image.open(f"{R}/{n}").convert("RGB")
for i in range(3):
    if os.path.exists(f"{R}/p{i}.png"): lis(f"p{i}.png").save(f"{O}/bureau{i}.webp", quality=93, method=5)
ks = sys.argv[2:] or [f"k{i}.png" for i in range(13)]
# le bord des objets suit celui de la photo : filtre guidé (He, Sun et Tang), la photo réduite sert de guide
from scipy.ndimage import uniform_filter as U, median_filter, gaussian_filter
L = 1152; H = L * 9 // 16; G = np.asarray(lis("p0.png").resize((L, H), 3)).astype(np.float64) / 255; g = G @ [.3, .6, .1]
def guide(r, k=7, e=6e-4):
    m = lambda x: U(x, k); a = (m(g * r) - m(g) * m(r)) / (m(g * g) - m(g) ** 2 + e); b = m(r) - a * m(g); return m(a) * g + m(b)
prend = lambda n: np.asarray(lis(n).resize((L, H), 3)).astype(np.float64) + 6
ref = prend("kref.png")
# la lumière suit les bords au plus près ; là où elle arrive, sa couleur reste large et retenue : sinon l'ombre éclaircie se tache de jaune
y = lambda a: a @ [.3, .6, .1]
for i, n in enumerate(ks):
    a = prend(n); clair = guide(median_filter(y(a) / y(ref), 5)); clair = np.where(clair > 1.7, 1.7 + (clair - 1.7) / (1 + (clair - 1.7) * .9), clair)
    large = np.stack([gaussian_filter(a[..., c], 14) / gaussian_filter(ref[..., c], 14) for c in range(3)], -1); large = (large / y(large)[..., None]) ** .45
    juste = np.stack([guide(median_filter(a[..., c] / ref[..., c], 5)) for c in range(3)], -1); juste = juste / np.maximum(y(juste), .02)[..., None]
    w = np.clip((gaussian_filter(clair, 5) - .95) / .4, 0, 1)[..., None]; teinte = juste * (1 - w) + large * w  # l'ombre qui gagne garde sa vraie couleur
    r = clair[..., None] * teinte; Image.fromarray((np.clip(r / 3, 0, 1) * 255).round().astype(np.uint8)).save(f"{O}/jour{i}.webp", quality=97, method=5)
print(len(ks), "éclairages")
