"""Décor « film » : grands cumulus crème sur bleu profond, colline d'herbe, version nette et version tramée.
Ciel : cumulus photographiés de Poly Haven (« clarens_midday », CC0, 8k .hdr), découpés, replacés et réétalonnés.
Sol : la colline 3D déjà rendue pour le décor « nuages » (nuages-sol.webp), recalée et réétalonnée.
usage : python3 film.py <clarens_midday_8k.hdr> <dossier decor du kit> [aperçu, sans extension]      (pip install opencv-python-headless scipy pillow)
Le .hdr se télécharge avec : python3 polyhaven.py (ou https://polyhaven.com/a/clarens_midday, 8k HDR)."""
import sys, pathlib
import cv2, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, gaussian_filter1d as G1
hdr, d = sys.argv[1], pathlib.Path(sys.argv[2])
W, HH = 2400, 1350; rng = np.random.default_rng(7)
K = .944; OX, OY = -172.8, -97.2                      # calque affiché à 118 % dans un cadre de 1920 : écran = image * K + O
H = cv2.imread(hdr, cv2.IMREAD_UNCHANGED).astype(np.float32)[..., ::-1].copy()
yy, xx = np.mgrid[0:HH, 0:W].astype(np.float32); sx, sy = xx * K + OX, yy * K + OY    # coordonnées écran 1920 × 1080
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
ss = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def bruit(s, g=1.0):
    n = G(rng.standard_normal((HH // 2, W // 2)).astype(np.float32), s / 2); n /= n.std(); return cv2.resize(n, (W, HH)) * g

def nuage(az, el, ppd, cx, cy, miroir=False, rot=0.0):
    """Vue de l'HDR posée pour que la direction (az, el) tombe en (cx, cy) à l'écran, ppd px d'écran par degré."""
    f = ppd * 180 / np.pi; x, y = (sx - cx) / f, -(sy - cy) / f
    if miroir: x = -x
    r = np.radians(rot); x, y = x * np.cos(r) - y * np.sin(r), x * np.sin(r) + y * np.cos(r)
    n = np.sqrt(x * x + y * y + 1); X, Y, Z = x / n, y / n, 1 / n; e = np.radians(el)
    Y, Z = Y * np.cos(e) + Z * np.sin(e), -Y * np.sin(e) + Z * np.cos(e)
    u = ((np.arctan2(X, Z) / (2 * np.pi) + az / 360 + .5) % 1 * H.shape[1]).astype(np.float32); v = ((.5 - np.arcsin(np.clip(Y, -1, 1)) / np.pi) * H.shape[0]).astype(np.float32)
    I = cv2.remap(H, u, v, cv2.INTER_CUBIC, borderMode=cv2.BORDER_WRAP); I = np.maximum(I, 1e-4)
    blanc = ss(I[..., 0] / I[..., 2], .50, .80); lum = I @ np.array([.3, .59, .11], np.float32)
    return blanc, lum
def zone(cx, cy, rx, ry, doux=.25, wob=.12):
    th = np.hypot((sx - cx) / rx, (sy - cy) / ry) + N1 * wob; return 1 - ss(th, 1 - doux, 1 + doux)
N1 = bruit(60)

bleu = np.ones((HH, W, 1), np.float32) * hexa("#3a7392"); bleu = bleu * (1 + .05 * bruit(260)[..., None]); bleu = bleu * (1 - ss(sy, 200, 900) * .10)[..., None] + hexa("#5b8ba3") * (ss(sy, 300, 1000) * .16)[..., None]
ciel = bleu.astype(np.float32)
OMBRE, MI, CLAIR = hexa("#6b8493"), hexa("#a3b1b1"), hexa("#d8d2c1")
def poser(ciel, b, l, z, lo, hi, force=1.0, om=OMBRE):
    t = ss(l, lo, hi)[..., None]; c = np.where(t < .5, om + (MI - om) * t * 2, MI + (CLAIR - MI) * (t * 2 - 1))
    a = (b * z * force)[..., None]; return ciel * (1 - a) + c * a
# voile bleu-gris au centre et à gauche : base du grand nuage
v = ss(N1 * .5 + bruit(150) * .7, -.6, 1.2) * zone(860, 330, 760, 420, .6)
ciel = ciel * (1 - v[..., None] * .55) + OMBRE * v[..., None] * .55
P = [  # az, el, px/deg, cx, cy, zone(cx, cy, rx, ry, doux), seuils de lumière, miroir, rotation, part de la photo dans l'éclairage
    (-97.0, 24, 22, 1880, 60, (1900, 30, 190, 90, .4), (.35, 1.0), False, 0, .6),
    (-164.0, 38, 27, 1230, 470, (1120, 330, 800, 640, .16), (.10, 1.0), False, 0, .35),
    (-124.5, 16.0, 34, 1740, 560, (1800, 560, 420, 420, .14), (.05, .95), False, -14, .35),
    (-63.0, 43.0, 32, 330, 540, (330, 560, 290, 260, .14), (.10, .95), False, 0, .35),
    (-129.0, 30.0, 34, 740, 770, (740, 770, 230, 170, .2), (.05, .95), False, 0, .4),
]
for az, el, ppd, cx, cy, z, (lo, hi), mi, rot, ph in P:
    b, l = nuage(az, el, ppd, cx, cy, mi, rot); b = b * zone(*z); m = np.percentile(l[b > .8], 90)
    # soleil en haut à droite : ce qui a du ciel devant soi de ce côté s'éclaire en crème, le reste passe à l'ombre
    e = sum(np.clip(G(b, r) - G(np.roll(b, (int(r * 1.0), -int(r * 1.9)), (0, 1)), r), 0, 1) * k for r, k in ((22, .8), (60, 1.1), (110, .9)))
    fin = l / m - G(l / m, 26); t = np.clip(l / m, 0, 1.2) * ph + e * (1 - ph) * 1.25 + fin * .55 + .05 * N1
    ciel = poser(ciel, b, t, 1, lo, hi)
ciel = np.clip(ciel, 0, 1); ciel = np.clip(ciel + (bruit(1.2) * .012)[..., None], 0, 1)

# sol : recalé colonne par colonne sur le profil voulu, réétalonné en olive
S = np.asarray(Image.open(d / "nuages-sol.webp").convert("RGBA")).astype(np.float32) / 255
hor = G1((S[..., 3] > .5).argmax(0).astype(np.float32), 14, mode="nearest")
pts = np.array([(-180, 500), (0, 540), (160, 590), (300, 634), (440, 690), (560, 730), (740, 785), (930, 826), (1140, 832), (1350, 838), (1480, 820), (1600, 792), (1740, 742), (1920, 700), (2100, 668)], np.float32)
cible = (G1(np.interp(np.arange(W) * K + OX, pts[:, 0], pts[:, 1]).astype(np.float32), 30, mode="nearest") - OY) / K
ech = (HH - hor) / (HH - cible)                       # étire sous l'horizon : le bas de l'image reste en place
src = hor[None] + (yy - cible[None]) * ech[None]
S[..., :3] *= S[..., 3:]; S = cv2.remap(S, xx, src.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
al = np.clip(S[..., 3:], 0, 1); rgb = np.clip(S[..., :3] / np.maximum(al, .03), 0, 1)
l = G(rgb @ np.array([.3, .59, .11], np.float32), 1.0); a1 = al[..., 0]; moy = G(l * a1, 90) / np.maximum(G(a1, 90), .02); l = l / np.maximum(moy, .02) * (moy * .55 + .45 * moy[a1 > .9].mean()); l = np.where(a1 > .02, l, 0)
l = np.clip(l / np.percentile(l[a1 > .9], 99), 0, 1.15)[..., None]
sombre, vert, vif = hexa("#23270f"), hexa("#565c2e"), hexa("#949c58")
sol = np.where(l < .5, sombre + (vert - sombre) * l * 2, vert + (vif - vert) * (l * 2 - 1))
touffe = G1(G1(rng.standard_normal((HH, W)).astype(np.float32), 16, axis=0), 7, axis=1); touffe /= touffe.std()
sol *= (1 + .16 * np.tanh(touffe) + .12 * np.tanh(bruit(30)))[..., None]
sol *= .92 * (1 - .20 * ss(sx, 1300, 1900) + .05 * N1)[..., None]
SA = np.concatenate([np.clip(sol, 0, 1), al], -1)

# trame : losanges diagonaux, serrés ; forts dans les bleus et les demi-teintes, réduits à un grain dans les crèmes
lc = G(ciel @ np.array([.3, .59, .11], np.float32), 3); chaud = np.clip((ciel[..., 0] - ciel[..., 2]) * 6 + .3, 0, 1); chaud = G(chaud, 2)
pas = 11.0 / K; u = (xx + yy) * 2 * np.pi / pas; w = (xx - yy) * 2 * np.pi / pas
q1, q2 = 1 + .38 * np.tanh(bruit(34)), 1 + .38 * np.tanh(bruit(34)); ph = bruit(26) * .5
t = (np.cos(u / 1 + ph) * q1 + np.cos(w / 1 - ph) * q2) / 2
amp = .30 * (1 - .62 * ss(lc, .62, .80)) * (.72 + .28 * ss(lc, .30, .46)); amp = amp * (1 + .22 * bruit(18))
g = bruit(1.1)
tr = ciel + (t * amp)[..., None] * np.array([.95, 1.0, 1.0], np.float32) + (g * (.022 + .012 * ss(lc, .58, .75)))[..., None]
tr = np.clip(tr, 0, 1); tr = G(tr, (.7, .7, 0))
sg = np.clip(SA[..., :3] * (1 + bruit(1.3)[..., None] * .10) * 1.02 + bruit(1.5)[..., None] * .018, 0, 1)
# liseré de papier déchiré, sous l'herbe
bord = al[..., 0]; haut = cv2.dilate(bord, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (19, 19))); haut = G(haut, 1.6)
haut = ss(haut * (1 + bruit(5) * .14 + bruit(22) * .14), .42, .70)
A2 = np.maximum(bord, haut)[..., None]; ST = np.concatenate([sg * al + hexa("#eeebdf") * (1 - al), A2], -1)

im = lambda a, m: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), m)
im(ciel, "RGB").save(d / "film-ciel.webp", quality=92, method=5); im(tr, "RGB").save(d / "film-ciel-trame.webp", quality=88, method=5)
im(SA, "RGBA").save(d / "film-sol.webp", quality=90, method=5); im(ST, "RGBA").save(d / "film-sol-trame.webp", quality=88, method=5)
def ecran(c, s):
    a = np.asarray(Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8))).astype(np.float32) / 255; o = a * (1 - s[..., 3:]) + s[..., :3] * s[..., 3:]
    x0, y0 = int(-OX / K), int(-OY / K); return Image.fromarray((np.clip(o, 0, 1) * 255).astype(np.uint8)).crop((x0, y0, x0 + int(1920 / K), y0 + int(1080 / K))).resize((1920, 1080), Image.LANCZOS)
if len(sys.argv) > 3: ecran(tr, ST).save(sys.argv[3] + "-trame.jpg", quality=92); ecran(ciel, SA).save(sys.argv[3] + "-net.jpg", quality=92)
