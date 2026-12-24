"""Un fond animé par film. FONDS[n](t) → image 1920×1080 RGB (flottants) ; t en images à 30 par seconde.
Films 1, 3, 6, 9, 10 : dégradés de la famille 21st.dev choisie par Teo (Waves, Mint Chrome Ribbons, Volcanic Shore, Kelp Forest Layers, Northern Sea), redessinés et animés.
Films 2, 5, 7 : le monde de la vidéo d'accueil. Films 4, 8 : les fonds de la vidéo Formation. Voir paysages.py.
Tout est clair : du blanc nacré et une seule lueur de couleur, douce (Teo : « plus épuré, plus blanc, plus Apple »). Les titres sont noirs."""
import numpy as np, cv2, math, os
cv2.setNumThreads(1)
VERT = bool(os.environ.get('VERT')) # VERT=1 : les mêmes fonds en hauteur, 1080 × 1920
W, H = (1080, 1920) if VERT else (1920, 1080); F = np.float32
# les recettes parlent toujours en 1920 × 1080 ; en hauteur, on y regarde une bande de 60 % de large, étirée jusqu'aux bords
KX = .6 if VERT else 1.
def vx(x): return 960 + (x / W - .5) * 1920 * KX if VERT else x
def vy(y): return y * 1080 / H if VERT else y
def grille(p): y, x = np.mgrid[0:H // p, 0:W // p].astype(F); return vx((x + .5) * p), vy((y + .5) * p)
X4, Y4 = grille(4); U, V = X4 / 1920, Y4 / 1080
X1 = vx((np.arange(W, dtype=F) + .5)[None]); Y1 = vy((np.arange(H, dtype=F) + .5)[:, None])
_g = np.random.default_rng(7); GRAIN = cv2.GaussianBlur(_g.normal(0, 1, (H, W)).astype(F), (0, 0), .55); GRAIN = (GRAIN / GRAIN.std())[..., None].repeat(3, 2); FIN = _g.normal(0, .8, (H, W, 1)).astype(F).repeat(3, 2)
def c(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], F)
def grand(a): return cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC if a.shape[0] < H * .4 else cv2.INTER_LINEAR)
GR = {1: 1.1, 3: 1., 6: 1.1, 9: 1.1, 10: 1.}
def fini(a, n=0): return cv2.convertScaleAbs(np.maximum(a + (GRAIN * GR[n] if n in GR else FIN), 0))
def doux(x, a=0., b=1.): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def mel(a, b, m): return a + (b - a) * (m[..., None] if getattr(m, 'ndim', 0) else m)
_k = [-4, 0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]; _v = [0, 0, .014, .037, .055, .08, .118, .176, .29, .486, .615, .717, .796, .857, .903, .938, .963, .98, .991, .997, 1]
def G(t, de, n=21): return float(np.interp((t - de) * 21 / n, _k, _v)) # la courbe des passages du premier plan
def D(t, de, n): x = min(max((t - de) / n, 0), 1); return x * x * x * (x * (6 * x - 15) + 10)
def cles(t, K, n=21, f=G):
    v = K[0][1] if np.isscalar(K[0][1]) else np.array(K[0][1], F)
    for de, w, *m in K[1:]: v = v + ((w if np.isscalar(w) else np.array(w, F)) - v) * f(t, de, *(m or [n]))
    return v
# ── couleurs : mélange OKLab, comme les recettes ──
_M1 = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]]); _M2 = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]]); _I1, _I2 = np.linalg.inv(_M1), np.linalg.inv(_M2)
def lab(a): a = np.asarray(a, float) / 255; a = np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4); return np.cbrt(a @ _M1.T) @ _M2.T
def rgb(l): a = np.clip(((l @ _I2.T) ** 3) @ _I1.T, 0, None); return np.clip(np.where(a <= .0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - .055), 0, 1) * 255
def pal(s): return lab([c(x) for x in s.split()])
def lut(P, pos=None):
    """P : arrêts OKLab ; pos : leur place de 0 à 1"""
    n = len(P); pos = np.linspace(0, 1, n) if pos is None else pos; z = np.interp(np.linspace(0, 1, 1024), pos, np.arange(n)); i = np.minimum(z.astype(int), n - 2); r = z - i; r = .5 * r + .5 * r * r * (3 - 2 * r); return rgb(P[i] + (P[i + 1] - P[i]) * r[:, None]).astype(F)
def teinte(L, v): return cv2.remap(L[None], np.clip(v, 0, 1).astype(F) * 1023, np.zeros_like(v, F), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
_B = np.random.default_rng(3).random((256, 256)).astype(F)
def bruit(x, y):
    i, j = np.floor(x), np.floor(y); a, b = x - i, y - j; a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b); i, j = i.astype(np.int32) & 255, j.astype(np.int32) & 255; k, l = (i + 1) & 255, (j + 1) & 255
    p, q = _B[j, i], _B[l, i]; p = p + (_B[j, k] - p) * a; q = q + (_B[l, k] - q) * a; return p + (q - p) * b
def fbm(x, y, o=5):
    v, a = 0, .5
    for _ in range(o): v = v + a * bruit(x, y); x, y, a = x * 2.03 + 17, y * 2.03 + 9.2, a * .5
    return v

def ombre(im, f, y=215, l=760, h=230): # la lumière baisse un peu derrière une phrase : un dégradé très large, sans bord
    return im * (1 - f * np.exp(-((X4 - 960) / l) ** 2 - ((Y4 - y) / h) ** 2))[..., None]

# ── 1. LA NUIT : « Waves ». La couleur est celle de l'heure affichée : braise le soir, pétrole la nuit, or au matin. ──
N1, N2, RET, PAS1 = 215, 659, 313, 786
def heure(t):
    cran = lambda de: G(de + (t - de) * 2, de); nuit = lambda de: sum(cran(de + k * 4.3) for k in range(8))
    return 18 + sum(cran(d) for d in (3, 11.5, 20, 28.5)) + nuit(N1) - 8 * G(t, RET) + nuit(N2) + cran(PAS1 + 8) + cran(PAS1 + 20) + 14 * G(958 + (t - 958) * .8, 958) + 8 * D(t, 1066, 96)
_soir, _brune, _nuit, _aube, _jour = pal('#fbfcfd #f2f6f9 #e1e9f0 #c4d5e2 #a7c0d5'), pal('#f8fafc #ebf1f6 #d2dfea #aec6d9 #8caec8'), pal('#f4f7fa #dfe9f1 #bdd2e2 #92b3cc #719aba'), pal('#fdfdfe #f1f6fc #dbecfa #b8dbf6 #90c7f0'), pal('#ffffff #f7fafe #e5f3fc #c9e5fa #a8d6f7')
_HP = [(18, _soir, .02), (20, _soir, -.04), (22, _brune, -.10), (24, _nuit, -.10), (28.5, _nuit, -.04), (30, _aube, -.02), (32, _jour, -.02), (38, _jour, 0.), (42, _soir, 0.), (44, _soir, -.04), (46, _brune, -.10), (48, _nuit, -.08), (51.5, _nuit, -.04), (54, _aube, -.06)]
def f1(t):
    q = heure(t); i = min(sum(q >= h[0] for h in _HP) - 1, len(_HP) - 2); a, b = _HP[i], _HP[i + 1]; m = min(max((q - a[0]) / (b[0] - a[0]), 0), 1); m = m * m * (3 - 2 * m); P, dy = a[1] + (b[1] - a[1]) * m, a[2] + (b[2] - a[2]) * m
    s = t / 30 + q * .55; px, py = (U - .5) * 1.78 * 1.15, (V - .5) * 1.15
    y = V + np.sin(U * 5.4 + s * .8) * .07 + (fbm(px * 2 + s * .1 + 4, py * 2 + s * .07) - .5) * .42 + dy; return grand(cv2.GaussianBlur(teinte(lut(P), (y - .02) / 1.02), (0, 0), 7))

# ── 3. LES ÉQUIPES : « Mint Chrome Ribbons ». Un ruban de couleur par personne, tous ensemble quand ils sont prêts. ──
P3 = dict(log=pal('#eceef1 #fafbfc #dde1e6 #f1f3f5 #ffffff'), remi=pal('#e8eff6 #fafcfd #cfdfee #b9d3ec #fafdff'), alice=pal('#e2effa #fbfdff #c4e0f6 #a0cdf2 #f8fcff'), paul=pal('#e5eaef #fafbfc #c8d5df #adc1d0 #f8fafc'), tous=pal('#dfeef9 #fcfeff #bbdcf5 #92c7ef #f6fbff'))
E3 = [(0, 'log'), (76, 'remi'), (662, 'alice'), (758, 'paul'), (852, 'tous'), (1010, 'remi'), (1076, 'tous')]
def f3(t):
    P = cles(t, [(d, P3[n]) for d, n in E3]); s = t / 240 + .33 * sum(G(t, d, 32) for d, _ in E3[1:]) + .10 * sum(G(t, d, 28) for d in (184, 256, 392, 450, 544, 588, 700, 800, 920, 968))
    z = V * 1.55 + U * .35 + s; tri = np.arcsin(.93 * np.sin(2 * math.pi * (z + .10 * np.sin(2 * math.pi * z)))) / 1.2; w = .03 * np.sin(2 * math.pi * (U * .8 - s * .5))
    g = U * .80 + V * .34 + .155 * tri + w - .07 + .03 * math.sin(t / 130); return grand(cv2.GaussianBlur(teinte(lut(P, [0, .26, .52, .78, 1]), g), (0, 0), 11))

# ── 6. LE FAUX RIB : « Volcanic Shore » du côté de la fausse, « Northern Sea » du côté de la vraie. ──
_A = np.array([0, .14, .28, .42, .56, 1]); _O = np.array([.92, .77648, .46, .14352, 0, 0])
def nappes(fond, L, ry=.508, rx=1.5):
    """la recette « Layers » : des nappes elliptiques superposées, la première au-dessus"""
    im = np.empty((*U.shape, 3), F); im[:] = c(fond)
    for cx, cy, h in reversed(L): r = np.hypot((U - cx) / rx, (V - cy) / ry); im += (c(h) - im) * np.interp(r, _A, _O).astype(F)[..., None]
    return im
E6 = [(0, (0, 0)), (150, (30, 90)), (250, (-1500, 90)), (380, (60, 0)), (522, (0, 0)), (610, (1700, 0)), (868, (1050, 0)), (1000, (0, 0)), (1072, (1900, 0))]
# en hauteur, la vraie est toujours en haut et la fausse toujours en bas : la séparation suit les deux factures
E6V = [(0, 17.7), (168, -38.8, 17), (252, -1100), (522, 17.7), (606, 1100), (868, 620), (1003, 17.7), (1040, 1100)]
def f6(t):
    s = t / 120; o = lambda k, a=.05: a * math.sin(s * (.7 + .13 * k) + k * 1.7); j = .05 * sum(G(t, d, 30) for d, _ in E6[1:]) ; j = .05 * math.sin(j * 40)
    B = nappes('#f3f4f6', [(.55 + o(1), .04 + j, '#fafafb'), (.43 + o(2), .27 + j, '#e8eaed'), (.55 + o(3), .56 + o(4, .03) - j, '#b9bfc8'), (.48 + o(5), .79 + o(6, .03) - j, '#d0d4da'), (.56 + o(7), 1.0, '#f7f8f9')])
    A = nappes('#f0f7fc', [(.45 - o(1), .04 + j, '#f9fbfe'), (.57 - o(2), .28 + j, '#e0eefa'), (.45 - o(3), .56 + o(5, .03) - j, '#a4cff1'), (.52 - o(4), .80 + o(3, .03) - j, '#c6e2f7'), (.44 - o(6), 1.0, '#f8fbff')])
    if VERT: return grand(cv2.GaussianBlur(A + (B - A) * doux(Y4 - 540 - cles(t, E6V, 26) + 45 * np.sin((X4 - 960) / 260 + s), -420, 420)[..., None], (0, 0), 8))
    d0, ang = cles(t, E6, 26); r = math.radians(ang); d = (X4 - 960) * math.cos(r) + (Y4 - 540) * math.sin(r) - d0 + 60 * np.sin(Y4 / 300 + s); return grand(cv2.GaussianBlur(A + (B - A) * doux(d, -420, 420)[..., None], (0, 0), 8))

# ── 9. OMEGA ATTEND : « Kelp Forest Layers ». Le niveau monte quand Omega travaille, et s'arrête quand Omega s'arrête. ──
def S9(y): return .78 * y + 88.2 # le repère de la ligne du seuil
# en hauteur : la surface suit la ligne du film image par image (unités de sa scène, 1280 de haut)
_L9 = [float(x) for x in '656:923 657:929.7 658:934.2 659:937 660:938.1 661:938 670:938 671:937.1 672:931.4 673:918.1 674:896.1 675:865.8 676:828.8 677:787.4 678:744.6 679:703.2 680:666.2 681:635.9 682:613.9 683:600.6 684:594.9 685:594 718:594 719:591.1 720:583.1 721:566.2 722:535.8 723:494.9 724:457.3 725:428.2 726:406.4 727:390 728:377.9 729:368.9 730:362.4 731:357.8 732:354.7 733:352.7 734:352 778:352 779:356.3 780:368.4 781:393.8 782:439.5 783:501.1 784:557.7 785:601.4 786:634.1 787:658.8 788:677.1 789:690.5 790:700.3 791:707.3 792:712 793:714.9 794:716'.replace(' ', ':').split(':')]
def niveauV(t):
    y = cles(t, [(0, 1000), (4, 900, 60), (62, 800), (118, 690, 90), (226, 640), (447, 500), (500, 380, 60), (566, 640), (638, .84375 * 938, 20)])
    l = .84375 * float(np.interp(t, _L9[::2], _L9[1::2])); y = min(y, l) if t < 670 else l
    return cles(t, [(0, y), (838, 380, 60), (926, 900), (992, 560, 30)])
def niveau(t):
    if VERT: return niveauV(t)
    y = cles(t, [(0, 1000), (4, 900, 60), (62, 800), (118, 690, 90), (226, 640), (447, 500), (500, 380, 60), (566, 640), (640, S9(996))])
    n = min(max((t - 670) / 15, 0), 1); y = y + (S9(444) - S9(996)) * n * n * n * (10 - 15 * n + 6 * n * n)
    return cles(t, [(0, y), (718, S9(252)), (778, S9(660)), (838, 380, 60), (926, 900), (992, 560, 30)])
def f9(t):
    y = niveau(t) / 1080; s = t / 130; o = lambda k, a=.06: a * math.sin(s * (.7 + .11 * k) + k * 1.9)
    L = lut(pal('#fcfeff #f4f9fd #dcedf9 #afd6f1 #c9e4f6 #e3f1fb #f8fcff')); on = y + .035 * np.sin(U * 4.2 + s) + .02 * np.sin(U * 9 - s * 1.3); d = V - on
    v = np.where(d < 0, .30 + d * .55, .30 + .20 * doux(d, 0, .05) + np.maximum(d, 0) * .62) + .05 * (fbm(U * 2.4 + s * .1, V * 3 - s * .06) - .5) * 2
    im = teinte(L, np.clip(v, .02, 1)); bord = np.exp(-((U - .5 - o(1)) / .62) ** 4)[..., None]; return grand(cv2.GaussianBlur(im + (c('#ffffff') - im) * (1 - bord) * .5 * doux(V, .02, .5)[..., None], (0, 0), 9))

# ── 10. LE MOT DE PASSE : « Northern Sea ». La nuit, la lumière se referme à chaque essai ; au matin elle revient, et s'ouvre quand elle entre. ──
_mer, _ferme, _matin = pal('#d2d8de #dee4e8 #eceef1 #f5f6f8 #fcfcfd #ffffff'), pal('#bac5cd #ccd5db #dfe3e8 #edeff2 #f9fafb #ffffff'), pal('#98cbf2 #b9dcf7 #d7ecfb #edf6fd #fafcff #ffffff')
def f10(t):
    P = cles(t, [(0, _mer), (184, _ferme), (302, _mer), (366, _ferme), (450, _mer), (626, _ferme), (654, _mer), (730, _matin, 30)]); serre = cles(t, [(0, .12), (127, .16), (184, .24), (203, .26), (302, .16), (368, .24), (392, .29), (412, .34), (432, .39), (450, .18), (530, .14), (630, .34), (654, .20), (730, .10, 30), (868, -.05, 36), (985, .07, 30), (1060, .10, 30)])
    a = math.radians(cles(t, [(0, 205), (302, 192), (450, 214), (730, 158, 36), (868, 144, 40), (1060, 160, 40)]) + 7 * math.sin(t / 95)); x, y = (U - .5) * 1.78, V - .5; g = .5 + (x * math.cos(a) + y * math.sin(a)) / 2.05 + .035 * np.sin(y * 4 + t / 60) - serre
    return grand(cv2.GaussianBlur(teinte(lut(P, [0, .28, .48, .66, .84, 1]), g), (0, 0), 6))

BL = {1: .16, 3: .14, 6: .10, 9: .10, 10: .10} # part de blanc en plus
def _bl(f, k): return lambda t: cv2.addWeighted(f(t).astype(F), 1 - k, np.zeros((H, W, 3), F), 0, 254 * k)
FONDS = {n: _bl(f, BL[n]) for n, f in {1: f1, 3: f3, 6: f6, 9: f9, 10: f10}.items()}
def pose(fond8, rgba):
    """premier plan prémultiplié par-dessus le fond"""
    a = cv2.cvtColor(255 - rgba[..., 3], cv2.COLOR_GRAY2RGB); return cv2.add(cv2.multiply(fond8, a, scale=1 / 255), rgba[..., :3])
