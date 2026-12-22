"""Ciel du décor « film » : grands cumulus crème sur bleu profond, version nette et version tramée. Tout est calculé, sans aucune photo.
Chaque nuage est une grappe de boules (contour en chou-fleur) éclairée d'en haut à droite ; la trame agit sur la lumière elle-même,
comme sur un imprimé : l'ombre se couvre de losanges bleus, la crème garde un piqué.
usage : python3 cumulus.py <dossier decor du kit> [aperçu.jpg] [échelle, 2 = brouillon]      (pip install opencv-python-headless scipy pillow)"""
import sys, pathlib
import cv2, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
d = pathlib.Path(sys.argv[1]); ap = sys.argv[2] if len(sys.argv) > 2 else None; e = float(sys.argv[3]) if len(sys.argv) > 3 else 1
W, HH = int(2400 / e), int(1350 / e); K = .944 * e; OX, OY = -172.8, -97.2      # calque affiché à 118 % : écran = image * K + O
yy, xx = np.mgrid[0:HH, 0:W].astype(np.float32); sx, sy = xx * K + OX, yy * K + OY
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
ss = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
rng = np.random.default_rng(4)
def bruit(s, g=1.0):
    """Bruit doux, taille s en pixels d'écran."""
    s = s / K; r = max(1, int(s / 3)); n = G(rng.standard_normal((HH // r + 2, W // r + 2)).astype(np.float32), max(.6, s / r)); n /= n.std(); return cv2.resize(n, (W, HH), interpolation=cv2.INTER_CUBIC) * g

BLEU, BLEU2, OMBRE, MI, CREME = hexa("#25648a"), hexa("#4d84a1"), hexa("#53788f"), hexa("#a9bac0"), hexa("#dcd5c3")
def nuage(boules, bosses):
    """Couverture (0-1), relief et profondeur sous le contour (px d'écran)."""
    wx = bruit(46, 10) + bruit(17, 5) + bruit(6, 2.6); wy = bruit(46, 10) + bruit(17, 5) + bruit(6, 2.6); X, Y = sx + wx, sy + wy
    tout = [(x, y, r) for x, y, r in boules]
    for x, y, r in boules:
        n = int(bosses * (5 + r / 9)); th0 = rng.uniform(0, 6.28)
        for k in range(n): th = th0 + 6.2832 * k / n + rng.uniform(-.45, .45); q = rng.uniform(.10, .36); tout.append((x + np.cos(th) * r * (1.05 - q * .62), y + np.sin(th) * r * (1.05 - q * .62), r * q))
    f = np.full((HH, W), -1e3, np.float32); h = np.zeros((HH, W), np.float32)
    for x, y, r in tout:
        x0, x1, y0, y1 = [int(v) for v in (max(0, (x - r - 40 - OX) / K), min(W, (x + r + 40 - OX) / K), max(0, (y - r - 40 - OY) / K), min(HH, (y + r + 40 - OY) / K))]
        if x1 <= x0 or y1 <= y0: continue
        z = np.s_[y0:y1, x0:x1]; dd = np.hypot(X[z] - x, Y[z] - y); f[z] = np.maximum(f[z], r - dd); h[z] = np.maximum(h[z], np.sqrt(np.maximum(r * r - dd * dd, 0)))
    return ss(f, -2.2, 3.2), h, f
def lumiere(b, h, dx, dy, larg):
    """Vers la lumière (haut droit) : plus il y a de nuage devant soi, plus c'est à l'ombre."""
    o = 0
    for r, k in ((larg * .35, .3), (larg * .8, .4), (larg * 1.5, .3)): o = o + k * cv2.warpAffine(G(b, r * .55 / K, mode="nearest"), np.float32([[1, 0, -dx * r / K], [0, 1, -dy * r / K]]), (W, HH), borderMode=cv2.BORDER_REPLICATE)
    g = G(h, 9 / K); gy, gx = np.gradient(g, K); p = (-gx * .62 + gy * .62 + .5) / np.sqrt(gx * gx + gy * gy + 1)
    return (1 - o) * .95 + (p - .45) * .42
# (boules, bosses, largeur d'ombre, réglage de la lumière)
P = [
    ([(1800, 34, 34), (1860, 22, 44), (1930, 40, 52), (2000, 20, 60)], 1, 70, -.08),
    ([(980, 300, 330), (1120, 610, 420), (1240, 60, 190), (1385, 60, 118), (1420, 170, 116), (1395, 280, 100), (1480, 345, 58), (1000, 60, 120), (1090, 40, 110), (860, 60, 190), (520, 200, 330), (300, 40, 330)], 1, 260, .02),
    ([(1715, 335, 118), (1822, 322, 96), (1890, 380, 80), (1660, 440, 130), (1790, 500, 170), (1880, 600, 110), (1600, 600, 210), (1780, 700, 170), (1580, 330, 52)], 1, 190, .0),
    ([(262, 460, 104), (350, 440, 74), (455, 505, 104), (490, 590, 90), (175, 545, 98), (330, 610, 170), (440, 680, 110), (105, 600, 66)], 1, 170, .0),
    ([(742, 735, 90), (664, 762, 72), (822, 770, 80), (740, 830, 130)], 1, 110, .06),
]
trame = lambda ph, q1, q2: (np.cos((sx + sy) * 2 * np.pi / PAS + ph) * q1 + np.cos((sx - sy) * 2 * np.pi / PAS - ph) * q2) / 2
PAS = 11.6; q1, q2 = 1 + .42 * np.tanh(bruit(30)), 1 + .42 * np.tanh(bruit(30)); ph = bruit(24) * .5 + bruit(8) * .35; D = trame(ph, q1, q2) * (1 + .30 * np.tanh(bruit(16)) + .22 * bruit(4)); fin = bruit(2.0); rude = bruit(2.4); D = D + .34 * rude + .16 * bruit(7)
g1, g2 = bruit(150), bruit(60)
def teinte(t): t = np.clip(t, 0, 1)[..., None]; return np.where(t < .5, OMBRE + (MI - OMBRE) * t * 2, MI + (CREME - MI) * (t * 2 - 1))
fond = BLEU + (BLEU2 - BLEU) * (.22 + .10 * g1 + .18 * ss(sy, 350, 1000))[..., None]
net = fond.copy(); td = .21 + .07 * g2                                                         # ciel nu : trame discrète
tr = fond + (np.clip(D, -1, 1.2) * td)[..., None] * hexa("#a8c8d4") * .8
for boules, bo, larg, reg in P:
    b, h, f = nuage(boules, bo)
    if larg == 260: b = b * (.12 + .88 * ss(sx + 150 * g2 + 60 * g1 + .25 * (sy - 400), 120, 820))      # le grand nuage se dissout vers la gauche, sans bord
    t = lumiere(b, h, .74, -.67, larg) + reg + .06 * g2 + .05 * bruit(95) + .03 * bruit(26); t = ss(t, .22, .86)
    # dans l'ombre profonde le nuage se fond dans le ciel ; la trame ouvre des losanges clairs
    a = b[..., None]; net = net * (1 - a) + teinte(t) * a
    creme = ss(t, .62, .92); t2 = t + D * (.66 * (1 - creme) + .10 * creme) - np.clip(fin - .55, 0, 1.5) * .40 * creme + fin * .06
    a2 = b[..., None]; som = hexa("#264c69"); c2 = teinte(t2); c2 = c2 + (som - c2) * (np.clip(-t2 * 1.5, 0, .8))[..., None]; c2 = c2 + (hexa("#dfe4e6") - c2) * (np.clip(D - .25, 0, 1) * .42 * (1 - creme))[..., None]      # losanges clairs, presque blancs
    tr = tr * (1 - a2) + c2 * a2
net = np.clip(net + (bruit(1.6) * .010)[..., None], 0, 1); tr = np.clip(tr + (bruit(1.5) * .030)[..., None], 0, 1); tr = G(tr, (.62 / e, .62 / e, 0))
im = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), "RGB")
if e == 1: im(net).save(d / "film-ciel.webp", quality=92, method=4); im(tr).save(d / "film-ciel-trame.webp", quality=88, method=4)
if ap:
    x0, y0 = int(-OX / K), int(-OY / K); S = [Image.open(d / f"film-sol{q}.webp").convert("RGBA").resize((W, HH), Image.LANCZOS) for q in ("", "-trame")]; o = Image.new("RGB", (1920, 2164))
    for i, (c, s) in enumerate(((tr, S[1]), (net, S[0]))): c = im(c).convert("RGBA"); c.alpha_composite(s); o.paste(c.convert("RGB").crop((x0, y0, x0 + int(1920 / K), y0 + int(1080 / K))).resize((1920, 1080), Image.LANCZOS), (0, i * 1084))
    o.save(ap, quality=90)
