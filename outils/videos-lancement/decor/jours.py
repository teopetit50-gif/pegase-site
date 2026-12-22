"""Prépare la photo du bureau pour la vidéo : la vue large et ses deux gros plans en webp, puis les cartes d'éclairage (chaque position du feuillage divisée par celle de la photo).
usage : python3 jours.py <dossier des rendus> [k0.png k1.png ...]   (p0, p1 et p2 attendus dans le dossier)"""
import sys, os
import numpy as np
from PIL import Image
R = sys.argv[1]; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../kit/public/omega6"); lis = lambda n: Image.open(f"{R}/{n}").convert("RGB")
for i in range(3):
    if os.path.exists(f"{R}/p{i}.png"): lis(f"p{i}.png").save(f"{O}/bureau{i}.webp", quality=97, method=6)
ks = sys.argv[2:] or [f"k{i}.png" for i in range(13)]
# le bord des objets suit celui de la photo : filtre guidé (He, Sun et Tang), la photo réduite sert de guide
from scipy.ndimage import uniform_filter as U, median_filter, gaussian_filter
L = 1152; H = L * 9 // 16; G = np.asarray(lis("p0.png").resize((L, H), 3)).astype(np.float64) / 255; g = G @ [.3, .6, .1]
def guide(r, k=7, e=6e-4):
    m = lambda x: U(x, k); a = (m(g * r) - m(g) * m(r)) / (m(g * g) - m(g) ** 2 + e); b = m(r) - a * m(g); return m(a) * g + m(b)
prend = lambda n: np.asarray(lis(n).resize((L, H), 3)).astype(np.float64) + 6
ref = prend("kref.png" if os.path.exists(f"{R}/kref.png") else "k9.png")  # la photo est prise au neuvième éclairage, juste avant le plongeon
# une carte par position, en logarithme (de 0,3 à 1,9), sans perte : l'enduit reste lisse, sans bandes ni irisations.
# Sur le mur et le papier, la couleur suit la clarté selon une loi mesurée sur ces rendus (le soleil réchauffe, l'ombre refroidit) ; les matières colorées gardent leur mesure exacte.
y = lambda a: a @ [.3, .6, .1]; LOI = [.82, 1.08, 1.16]; vif = lambda a: (a.max(-1) - a.min(-1)) / a.max(-1)
for i, n in enumerate(ks):
    a = prend(n); clair = guide(median_filter(y(a) / y(ref), 5)); s = gaussian_filter(np.maximum(vif(a), vif(ref)), 2); m = np.clip((s - .2) / .14, 0, 1); m = (m * m * (3 - 2 * m))[..., None]
    loi = np.stack([clair ** p for p in LOI], -1); juste = np.stack([guide(median_filter(a[..., c] / ref[..., c], 5)) for c in range(3)], -1)
    v = (np.log2(np.clip(loi * (1 - m) + juste * m, .3, 1.9)) + 1.75) / 2.7
    Image.fromarray((np.clip(v, 0, 1) * 255).round().astype(np.uint8)).save(f"{O}/jour{i}.webp", lossless=True, method=6)
print(len(ks), "éclairages")
