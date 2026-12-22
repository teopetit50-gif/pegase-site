"""Nuages du dernier plan (« omegaai.fr ») : grands cumulus peints, flous comme une photo ancienne, qui descendent dans le cadre et se dissolvent dans le ciel.
Trois calques transparents : fin-nues.webp (ceux qui se posent) et fin-passe.webp (la nappe qui traverse vite), et ouverture-nues.webp (les voiles de la première demi-seconde). Tout est calculé.
usage : python3 nues.py <dossier decor du kit> [aperçu.jpg]"""
import sys, pathlib
import cv2, numpy as np
from PIL import Image
d = pathlib.Path(sys.argv[1]); e = 1.5; rng = np.random.default_rng(11)
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
ss = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
G = lambda a, s: cv2.GaussianBlur(a, (0, 0), s / e)
def monde(W, H, y0):
    global w, h, sx, sy, Y0; w, h, Y0 = int(W / e), int(H / e), y0; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); sx, sy = xx * e, yy * e + y0
def bruit(s, g=1.0):
    r = max(1, int(s / e / 3)); n = cv2.GaussianBlur(rng.standard_normal((h // r + 3, w // r + 3)).astype(np.float32), (0, 0), max(.6, s / e / r)); return cv2.resize(n / n.std(), (w, h), interpolation=cv2.INTER_CUBIC) * g
CREME, MI, OMBRE, BLEU, FOND = hexa("#dbd6c4"), hexa("#aabcb9"), hexa("#6d8c9d"), hexa("#4a7f99"), hexa("#2b6d93")
def teinte(t):
    t = np.clip(t, 0, 1)[..., None]; a, b, c, k = BLEU, OMBRE, MI, CREME
    return np.where(t < .3, a + (b - a) * t / .3, np.where(t < .62, b + (c - b) * (t - .3) / .32, c + (k - c) * (t - .62) / .38))
def amas(boules, bosses, dou):
    wx = bruit(70, 9) + bruit(26, 4) + bruit(10, 1.2); wy = bruit(70, 9) + bruit(26, 4) + bruit(10, 1.2); X, Y = sx + wx, sy + wy; tout = [b for b in boules]
    for x, y, r in boules:
        n = int(bosses * (4 + r / 26)); t0 = rng.uniform(0, 6.28)
        for k in range(n): th = t0 + 6.2832 * k / n + rng.uniform(-.4, .4); q = rng.uniform(.24, .46); tout.append((x + np.cos(th) * r * (1.05 - q * .82), y + np.sin(th) * r * (1.05 - q * .82), r * q))
    f = np.full((h, w), -1e3, np.float32); z = np.zeros((h, w), np.float32)
    for x, y, r in tout: q = np.hypot(X - x, Y - y); f = np.maximum(f, r - q); z = np.maximum(z, np.sqrt(np.maximum(r * r - q * q, 0)))
    return ss(f, -dou, dou), z
def eclaire(b, z, larg, vers=(.45, -.89)):
    o = 0
    for r, k in ((larg * .4, .35), (larg * .9, .4), (larg * 1.6, .25)): o = o + k * cv2.warpAffine(G(b, r * .6), np.float32([[1, 0, -vers[0] * r / e], [0, 1, -vers[1] * r / e]]), (w, h), borderMode=cv2.BORDER_REPLICATE)
    g = G(z, 11); gy, gx = np.gradient(g, e); p = (gx * -vers[0] + gy * -vers[1] + .45) / np.sqrt(gx * gx + gy * gy + 1); return (1 - o) * .95 + (p - .4) * .34
def pose(im, al, b, c): b = b[..., None]; return im * (1 - b) + c * b, 1 - (1 - al) * (1 - b[..., 0])

def tache(xs, ys, vals, wv=1.0):
    """petite grille de valeurs peinte à la main, étirée en douceur, bords rongés par le bruit"""
    M = np.array(vals, np.float32); fx = np.interp(sx + g2 * 26 * wv + g3 * 12 * wv, xs, range(len(xs))).astype(np.float32); fy = np.interp(sy + bruit(80) * 24 * wv + bruit(34) * 11 * wv, ys, range(len(ys))).astype(np.float32)
    return G(cv2.remap(M, fx, fy, cv2.INTER_LINEAR), 13)

# ---- calque posé : écran 0..1920 × -760..1080
monde(1920, 1840, -760); al = np.zeros((h, w), np.float32); g1, g2, g3 = bruit(190), bruit(80), bruit(34)
grain = lambda k=1: (bruit(26) * .020 + bruit(11) * .016 + bruit(5) * .006) * k
im = np.broadcast_to(FOND, (h, w, 3)).astype(np.float32) * (1 + .10 * ss(sy, -40, 420))[..., None] + ((g1 * .018 + g2 * .016 + grain(.8))[..., None])
al = np.maximum(al, ss(sx, 1080, 1330) * ss(620 - sy + g2 * 26, 0, 300) * .96)                                       # le bleu profond entre les deux nuages
# grande masse de gauche : crête crème, ventre bleu moucheté, un peu de lilas en haut
b, z = amas([(1035, 90, 205), (1105, 265, 172), (1190, 425, 112), (760, 210, 220), (500, 230, 260), (240, 200, 300), (40, 200, 320), (900, -160, 260), (520, -260, 330), (150, -300, 320), (1000, -430, 240), (700, -560, 280), (930, 420, 260), (650, 480, 300), (330, 470, 320), (60, 480, 320)], 1, 11)
t = tache([-200, 0, 200, 380, 520, 680, 840, 1000, 1160, 1300], [-760, -300, 0, 90, 170, 260, 350, 450, 560, 700],
  [[.5] * 10, [.5, .5, .55, .6, .7, .75, .85, .9, .9, .85], [.14, .18, .50, .56, .62, .74, .90, .97, .97, .92], [.12, .16, .46, .66, .86, .95, .92, .97, 1, .96], [.10, .14, .32, .56, .84, .58, .66, .88, .98, .96],
   [.08, .12, .22, .44, .42, .24, .40, .66, .90, .93], [.08, .10, .16, .30, .24, .16, .30, .46, .78, .92], [.10, .10, .14, .20, .18, .20, .30, .36, .60, .84], [.14, .14, .16, .20, .24, .27, .32, .36, .46, .66], [.2] * 10])
t = t + g2 * .035 + g3 * .040 + grain(1.7) + .10 * (eclaire(b, z, 190) - .5); b = b * (1 - .96 * ss(sy + g2 * 22, 440, 620) * ss(sx, 960, 1130)); im, al = pose(im, al, b * (.80 + .20 * ss(sx, 900, 1150)), teinte(t) + grain(.6)[..., None])
# petit nuage en haut à droite
b, z = amas([(1665, 74, 52), (1750, 78, 70), (1850, 60, 84), (1950, 20, 110)], 1, 14); t = .80 - .55 * ss(sy + g2 * 14, 40, 170) + g3 * .05 + grain(1.4); im, al = pose(im, al, b * .88 * (1 - .8 * ss(sy + g2 * 16, 60, 165)), teinte(t))
# cumulus de droite : dôme crème, corps gris-vert, plein et doux
b, z = amas([(1545, 448, 134), (1700, 446, 126), (1420, 520, 116), (1795, 580, 116), (1590, 640, 210), (1320, 590, 116), (1740, 700, 170), (1450, 720, 190), (1240, 548, 84), (1230, 650, 130)], 1, 10); b = b * (1 - ss(sy + g2 * 30 + g3 * 14, 540, 730) * ss(1400 - sx + g2 * 40, 0, 250))
hautd = np.interp(sx, [1180, 1300, 1420, 1545, 1700, 1800, 1910], [470, 462, 385, 312, 322, 440, 590]).astype(np.float32); t = .97 - .36 * ss(sy - hautd + g2 * 20 + g3 * 9, 26, 190) - .10 * ss(sx, 1330, 1240) + g3 * .026 + g2 * .022 + grain(1.1)
im, al = pose(im, al, b, teinte(t) * .985 + grain(.4)[..., None])
bas = np.interp(sx, [0, 900, 1250, 1500, 1920], [760, 760, 800, 850, 850]); al = al * (1 - ss(sy + g1 * 26 + g2 * 18, bas - 330, bas)) * ss(sy + g1 * 60, -760, -420)
im = cv2.GaussianBlur(im, (0, 0), 2.2); al = cv2.GaussianBlur(al, (0, 0), 2.6)
Image.fromarray((np.dstack([im.clip(0, 1), al.clip(0, 1)]) * 255 + .5).astype(np.uint8), "RGBA").save(d / "fin-nues.webp", quality=90, method=5); posee = np.dstack([im, al])

# ---- nappe qui traverse : 1920 × 1000, large et diffuse
monde(1920, 1000, 0); g1, g2, g3 = bruit(200), bruit(90), bruit(36)
t = tache([0, 240, 480, 720, 960, 1200, 1440, 1920], [0, 160, 300, 440, 580, 720, 1000],
  [[.40, .45, .42, .34, .34, .4, .4, .4], [.62, .66, .60, .50, .44, .50, .46, .40], [.86, .84, .78, .74, .62, .62, .46, .38], [.84, .88, .70, .60, .60, .58, .40, .34], [.84, .84, .60, .40, .36, .46, .36, .30], [.78, .72, .44, .30, .26, .34, .30, .26], [.6, .5, .4, .3, .2, .2, .2, .2]], 1.5)
D, M_, C = hexa("#5c8299"), hexa("#9db6bd"), hexa("#cfd2c8"); t = np.clip(t + g2 * .06 + g3 * .045 + grain(1.2), 0, 1)[..., None]; im = np.where(t < .5, D + (M_ - D) * t / .5, M_ + (C - M_) * (t - .5) / .5)
al = ss(sy + g1 * 50 + g2 * 24, 60, 300) * ss(1000 - sy + g1 * 40 + g2 * 26, 60, 300) * (.90 - .22 * ss(sx, 1300, 1920) + g2 * .05).clip(0, 1); al = al * ss(sy, 0, 80) * ss(1000 - sy, 0, 80)
im = cv2.GaussianBlur(im, (0, 0), 4); al = cv2.GaussianBlur(al, (0, 0), 8)
Image.fromarray((np.dstack([im.clip(0, 1), al.clip(0, 1)]) * 255 + .5).astype(np.uint8), "RGBA").save(d / "fin-passe.webp", quality=88, method=5)
# ---- voiles de l'ouverture : 1920 × 1300, pâles et très flous
monde(1920, 1300, 0); g1, g2 = bruit(170), bruit(70); fil = cv2.GaussianBlur(rng.standard_normal((h, w)).astype(np.float32), (0, 0), sigmaX=30, sigmaY=48); fil /= fil.std()
gros, _ = amas([(60, 640, 220), (190, 900, 190), (40, 960, 230), (330, 640, 150), (560, 60, 330), (900, 120, 330), (400, 340, 210), (740, 430, 230), (560, 600, 160), (1300, 40, 300), (1080, 330, 190), (90, 160, 190), (1760, 200, 240), (1870, 420, 150), (1500, 250, 150)], .5, 62)
fin, _ = amas([(1585, 850, 118), (1655, 768, 86), (1720, 705, 52), (1770, 668, 34), (1215, 1040, 112), (1290, 1075, 84), (1370, 1100, 40)], .2, 17)
al = np.maximum(gros * (.56 + .15 * fil + .13 * g1 + .07 * g2).clip(.10, .92), fin * (.78 + .08 * g1 + .07 * fil).clip(0, .95)) * ss(1290 - sy, 0, 60); im = np.broadcast_to(hexa("#b5cfda"), (h, w, 3)) + (fil * .012)[..., None]
al = cv2.GaussianBlur(al, (0, 0), 8); Image.fromarray((np.dstack([im.clip(0, 1), al.clip(0, 1) * .92]) * 255 + .5).astype(np.uint8), "RGBA").save(d / "ouverture-nues.webp", quality=86, method=5); ouv = np.dstack([im, al * .92])
if len(sys.argv) > 2:
    H = np.array([[94, 145, 167], [88, 140, 162], [75, 132, 152]], np.float32) / 255; c = np.stack([np.interp(np.arange(1920), [0, 960, 1920], H[:, i]) for i in range(3)], -1)[None].repeat(1080, 0)
    p = cv2.resize(posee, (1920, 1840))[760:]; o = c * (1 - p[..., 3:]) + p[..., :3] * p[..., 3:]
    q = cv2.resize(np.dstack([im, al]), (1920, 1000)); c2 = c.copy(); c2[80:] = c[80:] * (1 - q[..., 3:]) + q[..., :3] * q[..., 3:]
    u = cv2.resize(ouv.astype(np.float32), (1920, 1300))[:1080]; c3 = c * (1 - u[..., 3:]) + u[..., :3] * u[..., 3:]; Image.fromarray((np.vstack([o, c2, c3]).clip(0, 1) * 255).astype(np.uint8)).save(sys.argv[2], quality=90)
