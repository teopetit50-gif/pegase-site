"""Films 2, 5 et 7 : le monde 3D de la vidéo d'accueil. Films 4 et 8 : le ciel du soir et les collines fleuries de la vidéo Formation. La caméra bouge, jamais le premier plan."""
import numpy as np, cv2, math
from fonds import G, D, cles, doux, mel, c, X1, Y1, X4, Y4, grand, W, H, F, VERT
_I = {}; HAUT = (330, 560) if VERT else (190, 330)
def img(n, f=None):
    if n not in _I: _I[n] = f() if f else cv2.cvtColor(cv2.imread('monde/' + n), cv2.COLOR_BGR2RGB)
    return _I[n]
def _rgba(ch, l=0):
    def f():
        a = cv2.cvtColor(cv2.imread(ch, -1), cv2.COLOR_BGRA2RGBA).astype(F); a[..., :3] *= a[..., 3:] / 255
        if l: a = cv2.GaussianBlur(a, (0, 0), l)
        return cv2.convertScaleAbs(a)
    return f
def warp(im, s, tx, ty, bord=cv2.BORDER_REPLICATE): return cv2.warpAffine(im, np.array([[s, 0, tx], [0, s, ty]], F), (W, H), flags=cv2.INTER_CUBIC if s > .9 else cv2.INTER_LINEAR, borderMode=bord)
def sur(im, b, y0=0):
    """b : couche RGBA prémultipliée (8 bits), posée sur im à partir de la ligne y0"""
    y0 = max(0, min(int(y0), H - 2)); q = b[y0:]; a = cv2.cvtColor(255 - q[..., 3], cv2.COLOR_GRAY2RGB); im[y0:] = cv2.add(cv2.multiply(im[y0:], a, scale=1 / 255, dtype=cv2.CV_32F), q[..., :3], dtype=cv2.CV_32F); return im
def plein(a): return cv2.resize(a.astype(F), (W, H), interpolation=cv2.INTER_LINEAR)
def vers(im, cl, m): # im va vers la couleur cl selon le masque m
    m3 = cv2.cvtColor(m if m.shape == (H, W) else plein(m), cv2.COLOR_GRAY2RGB); return cv2.add(cv2.multiply(im, 1 - m3), cv2.multiply(m3, (*map(float, cl), 0)))
def epure(im, kl, kc, flou, haut=0., vert=(-.05, 0, .30), blanc=(254, 254, 254)):
    """en clair : on garde kl de l'écart de lumière au blanc et kc de la couleur ; flou doux (sigma en pixels) ; plus blanc en haut, derrière la phrase"""
    q = 4 if flou > 9 else 2 if flou > 3 else 1; im = im if q == 1 else cv2.resize(im, (W // q, H // q), interpolation=cv2.INTER_AREA); l = np.array([[.2126, .7152, .0722]]).repeat(3, 0); im = cv2.transform(im, np.hstack([np.eye(3) * kc + (kl - kc) * l, np.array(blanc, float)[:, None] * (1 - kl)]).astype(F))
    v = np.maximum(im[..., 1] - im[..., 2], 0); im = im + v[..., None] * np.array(vert, F) # la prairie : vert d'eau, jamais kaki
    if haut: im = im + (np.array(blanc, F) - im) * (haut * np.exp(-((np.arange(H // q, dtype=F)[:, None, None] * q - HAUT[0]) / HAUT[1]) ** 2)).astype(F)
    im = cv2.GaussianBlur(im, (0, 0), flou / q) if flou else im; return np.minimum(im if q == 1 else grand(im), 255)
PRE = (-.12, .30, .55)
def derive(t): return 92 * math.sin(t / 200 + .4), 1.15 + .02 * math.sin(t / 240)
def monde(t, y, fl):
    fl = 0.
    x, s = derive(t); b = min(max(fl, 0), 1) * 2; y = min(max(y, 0), 2790); N = ['monde.jpg', 'monde-f1.jpg', 'monde-f2.jpg']
    def un(n): im = img(n); e = im.shape[1] / 1920; return warp(im, s / e, 960 - 960 * s + x, 540 - (540 + y) * s)
    i = min(int(b), 1); r = b - i
    if r < .02: return un(N[i]).astype(F)
    return un(N[i + 1]).astype(F) if r > .98 else cv2.addWeighted(un(N[i]), 1 - r, un(N[i + 1]), r, 0, dtype=cv2.CV_32F)
def butte(im, t, oy, tasse, fl, gx=0):
    if oy > 1000: return im
    x, s = derive(t); k = .86; n = 'butte-tasse' if tasse else 'butte'
    src = img(n + '-f', _rgba(f'monde/{n}-vert.png')); s = 1 + (s - 1.15) * .6
    b = warp(src, k * s, 960 - 1280 * k * s + 300 + gx + x * .3, 150 + oy - 200 * (s - 1), cv2.BORDER_CONSTANT); return sur(im, b, 150 + oy - 560)
def etat(P, i, t):
    p = P[i]
    if p[1] != 'va' or i == 0: return p[2]
    a = etat(P, i - 1, t); k = G(t, p[0], p[3] if len(p) > 3 else 21); v = {q: a[q] + (p[2][q] - a[q]) * k for q in a if q != 'tasse'}; v['tasse'] = p[2]['tasse'] if k > .5 else a['tasse']; return v
def cadre(e): return e
def plan(P, i, t):
    e, h = cadre(etat(P, i, t)), .5; v = abs(etat(P, i, t + h)['y'] - etat(P, i, t - h)['y']) # vitesse verticale : le lointain se floute pendant le trajet
    im = monde(t, e['y'], max(e['fl'], min(v / 70, 1))); im = butte(im, t, e['oy'], e['tasse'], e['fl']); h = e.get('h')
    if h is not None: # la lumière du jour : matin rosé, plein jour, fin de journée dorée
        g = np.array([np.interp(h, [0, 1, 2], [.98, 1, 1.05]), np.interp(h, [0, 1, 2], [.86, 1, .86]), np.interp(h, [0, 1, 2], [.98, 1, .80])], F); f = abs(h - 1)
        im = cv2.multiply(im, (*map(float, g), 0)); cl = c('#ffb9a0') if h < 1 else c('#ffa866'); im = vers(im, cl, np.exp(-(((X4 - 1500) / 1150) ** 2 + ((Y4 - 900) / 520) ** 2)) * (.40 * f))
    return im
def masque(gen, t, de):
    if gen == 'tache': r = D(t, de - 2, 19) * 2150; f = 260 + r * .35; return doux(r + f * .2 - np.hypot(X4 - 960, (Y4 - 520) * 1.15), -f * .5, f * .5)
    if gen == 'leve': m = G(t, de, 24); return doux(Y1 - (1080 + 380 - m * 1900), -330, 330) * np.ones_like(X1)
    m = G(t, de, 24); return doux(X1 - (1920 + 420 - m * 2780), -400, 400) * np.ones_like(Y1) # glisse
def suite(P, t):
    i = max(k for k, p in enumerate(P) if t >= p[0]); de, gen = P[i][:2]; im = plan(P, i, t)
    if i and gen != 'va' and t < de + 26: a = plan(P, i - 1, t); m = masque(gen, t, de).astype(F); m = cv2.cvtColor(plein(m) if m.shape != (H, W) else m, cv2.COLOR_GRAY2RGB); im = cv2.add(a, cv2.multiply(cv2.subtract(im, a), m))
    return im
def v(y, fl=0., oy=1100, tasse=0, h=None): d = dict(y=y, fl=fl, oy=oy, tasse=tasse); return d if h is None else {**d, 'h': h}

# ── 2. REMPLACER OU GARDER : on part de la prairie, on monte au ciel, on revient à la même prairie. ──
P2 = [(0, '', v(2010)), (64, 'va', v(2150, .6)), (130, 'va', v(1130, .25), 26), (184, 'va', v(2010, .12), 26), (248, 'va', v(2150, .5)), (296, 'tache', v(180, .15)), (362, 'leve', v(2790, .55)), (446, 'tache', v(420, .7)), (527, 'va', v(1130, .75), 24), (605, 'va', v(2150, .7), 26),
      (737, 'leve', v(2790, .5)), (839, 'va', v(2010, .3), 26), (899, 'tache', v(1130, .3)), (977, 'va', v(2010, .1), 26), (1031, 'va', v(1130, 0), 26), (1170, 'va', v(1000, 0), 30)]
def f2(t): return epure(suite(P2, t), .27, .38, 0, .30, PRE)
# ── 5. RACONTEZ VOTRE JOURNÉE : une journée passe, du matin au soir, puis le matin suivant, la tasse est posée. ──
P5 = [(0, '', v(1330, .1, 120, h=0.)), (88, 'va', v(1130, .2, 210, h=.45), 26), (188, 'va', v(20, .3, 1100, h=1.), 28), (248, 'tache', v(2330, .7, h=1.)), (316, 'va', v(2600, .8, h=1.), 24), (356, 'va', v(2300, .7, h=1.25), 24), (458, 'va', v(1130, .5, h=1.6), 26), (506, 'leve', v(2790, .6, h=1.4)),
      (614, 'tache', v(1130, .4, h=.1)), (670, 'va', v(1330, .15, 120, 1, h=.35), 28), (740, 'va', v(1180, .3, 1100, h=.8), 26), (788, 'glisse', v(2420, .8, h=1.)), (868, 'tache', v(1330, 0, 120, 1, h=1.75))]
def f5(t): return epure(suite(P5, t), .26, .38, 0, .34, PRE)
# ── 8. L'ENTREPRISE GRANDIT : la caméra recule à chaque étape ; on voit de plus en plus grand. ──
S8 = [(0, 2.25), (43, 2.05), (103, 1.98), (178, 1.9), (238, 1.82), (298, 1.72), (373, 1.5), (433, 1.44), (508, 1.33), (565, 1.27), (628, 1.21), (745, 1.08), (805, 1.03), (898, .92), (1033, .86, 40)]
FL8 = [(0, .0), (43, 1.), (238, .1), (298, 1.), (373, .1), (433, 1.), (898, 0.)]
CI8 = [(0, [c('#5f4a80'), c('#8d7099'), c('#e9b0a4')]), (238, [c('#65508a'), c('#94759f'), c('#efb9a4')], 40), (373, [c('#5b4c88'), c('#8b74a6'), c('#f3bfa8')], 40), (745, [c('#6a4d84'), c('#9c749c'), c('#f7c4a2')], 40), (898, [c('#614c88'), c('#9474a2'), c('#f9caa8')], 40)]
def f8(t):
    s = cles(t, S8, 26) * (1.004 - .012 * math.sin(t / 210)); fl = 0.; x = 26 * math.sin(t / 220 + .3); ch = '/home/user/pegase-site/outils/videos-lancement/kit/public/decor/collines-sol.webp'
    yh = np.interp(s, [.86, 1.1, 1.5, 2.25], [735, 748, 770, 800]) # la crête, toujours sous les phrases
    p = cles(t, CI8, 40); k = np.clip(Y4 / yh, 0, 1); ci = mel(p[0], p[1], doux(k, 0, .95)); so = np.exp(-((1 - k) / .17) ** 2) * (.55 + .45 * np.exp(-((X4 - 1250 - 120 * math.sin(t / 260)) / 700) ** 2)); im = grand(mel(ci, p[2], .9 * so))
    A = img('sol', _rgba(ch)); B = img('sol-f', _rgba(ch, 3)); tx = 960 - 1215 * s + x; ty = yh - 600 * s
    b = warp(A, s, tx, ty, cv2.BORDER_CONSTANT) if fl < .98 else None
    if fl > .02: b2 = warp(B, s, tx, ty, cv2.BORDER_CONSTANT); b = b2 if fl >= .98 else cv2.addWeighted(b, 1 - fl, b2, fl, 0)
    return epure(sur(im, b, yh - 110 * s - 60), .20, .36, 0, .28)
# ── 4. LE CLIENT QUI NE COMMANDE PLUS : août est en fleurs ; de mois en mois les collines s'en vont et le ciel se vide ; Omega ramène la lumière, puis les fleurs. ──
SOL = '/home/user/pegase-site/outils/videos-lancement/kit/public/decor/collines-sol.webp'
HA4 = [(0, 850), (28, 905), (58, 965), (88, 1110), (133, 1300), (891, 930, 34), (1018, 900, 34)] # la crête des collines
CA4 = [(0, (420, 330)), (28, (330, 290)), (58, (230, 240)), (88, (120, 180)), (133, (60, 90)), (253, (330, 40)), (373, (520, 170)), (418, (430, 300), 28), (448, (250, 210)), (538, (60, 300)), (598, (330, 330)), (718, (500, 260)), (756, (420, 120)), (876, (200, 200)), (891, (330, 330), 34), (1018, (240, 240), 34)] # où regarde la caméra dans le ciel
TE4 = [(0, (1.05, 1.0, .93)), (28, (1.03, .98, .97)), (58, (.98, .96, 1.01)), (88, (.90, .93, 1.02)), (133, (.84, .89, 1.0)), (253, (.86, .90, .99)), (373, (.82, .87, .98)), (418, (1.02, .98, .97), 28), (538, (.95, .95, 1.01)), (598, (1.02, .98, .97)), (718, (1.05, 1.0, .94)), (891, (1.07, 1.01, .93), 34)]
def f4(t):
    S = img('soir', lambda: cv2.cvtColor(cv2.imread('nets/soir.webp'), cv2.COLOR_BGR2RGB)); cx, cy = cles(t, CA4); s = .98 + .012 * math.sin(t / 210); x = cx + 34 * math.sin(t / 150 + .6); y = cy + 10 * math.sin(t / 190)
    te = cles(t, TE4); im = cv2.multiply(warp(S, s, -x * s, -y * s), (*map(float, te), 0), dtype=cv2.CV_32F); gx = 960 + 620 * math.sin(t / 170 + 1.1); so = np.exp(-((X4 - gx) / 760) ** 2 - ((Y4 - 760 + cy * .4) / 330) ** 2) * (.20 + .06 * math.sin(t / 47)); im = vers(im, c('#ffd9b4'), so)
    yh = cles(t, HA4)
    if yh > 1260: return epure(im, .25, .40, 0, .20)
    k = .93; b = warp(img('sol4', _rgba(SOL)), k, 960 - 1215 * k + (cx - 250) * -.35 + 20 * math.sin(t / 160), yh - 600 * k, cv2.BORDER_CONSTANT); b = cv2.multiply(b, (*map(float, te), 1)); return epure(sur(im, b, yh - 160), .25, .40, 0, .20)
# ── 7. DEMANDEZ : lundi, au ras de la prairie ; chaque jour qui passe, le ciel défile ; avec Omega on revient à lundi, et on y reste. ──
P7 = [(0, '', v(1650, .0)), (86, 'va', v(1600, .2)), (148, 'va', v(1120, .25), 24), (210, 'va', v(560, .3), 24), (276, 'va', v(30, .2), 24), (334, 'va', v(1650, .1), 34), (410, 'va', v(1730, 0)), (448, 'va', v(1600, .5)), (520, 'va', v(1680, .6)), (584, 'va', v(1560, .6)), (658, 'va', v(1700, .1)), (710, 'va', v(1640, .25)), (768, 'va', v(1730, .5)), (874, 'va', v(1600, .3)), (916, 'va', v(1700, .55)), (1022, 'va', v(1650, .1)), (1072, 'va', v(1620, 0)), (1120, 'va', v(1500, 0), 30)]
def f7(t): return epure(suite(P7, t), .27, .38, 0, .35, PRE)
# ── EN HAUTEUR (VERT=1, 1080 × 1920) : le paysage est vu de loin, presque aussi large qu'en 16:9 (demande de Teo, 25/12 : « trop zoomé, les champs »). ──
# Une image réduite se prend dans une copie déjà réduite : sans ça, l'herbe et les fleurs scintillent.
if VERT:
    def reduit(n, k, f): return img(f'{n}@{k}', lambda: (lambda a: cv2.resize(a, None, fx=k, fy=k, interpolation=cv2.INTER_AREA))(img(n, f)))
    def loin(n, f, s, tx, ty): # entre deux tailles de copie, un mélange : pas de saut de netteté pendant un recul
        K = (1, .72, .52); s = float(s)
        if s >= 1: return warp(img(n, f), s, tx, ty, cv2.BORDER_CONSTANT)
        i = 0 if s > .72 else 1; a, b = K[i], K[i + 1]; m = min(max((a - s) / (a - b), 0), 1); A = warp(reduit(n, a, f) if a < 1 else img(n, f), s / a, tx, ty, cv2.BORDER_CONSTANT)
        return A if m < .02 else cv2.addWeighted(A, 1 - m, warp(reduit(n, b, f), s / b, tx, ty, cv2.BORDER_CONSTANT), m, 0)
    def derive(t): return 62 * math.sin(t / 200 + .4), .78 + .012 * math.sin(t / 240)
    def monde(t, y, fl):
        x, s = derive(t); haut = float(np.interp(y, [0, 1130, 2010, 2790], [0, .30, .72, 1])) * (3900 - 1920 / s); return warp(reduit('monde.jpg', .8, None), s / .8, 540 - 960 * s + x, -haut * s).astype(F)
    def butte(im, t, oy, tasse, fl, gx=0):
        if oy > 1000: return im
        x, s = derive(t); k = .60; n = 'butte-tasse' if tasse else 'butte'; src = img(n + '-f', _rgba(f'monde/{n}-vert.png')); s = 1 + (s - .78) * .6; y0 = 1920 - 1440 * k + (oy - 120) * 1.4 + 40
        return sur(im, loin(n + '-f', None, k * s, 540 - 1280 * k * s + gx + x * .3, y0), max(y0, 0))
    def cadre(e): # quand la butte et la chaise sont là, on lève les yeux : du ciel derrière elles, pas la prairie
        m = min(max((1100 - e['oy']) / 800, 0), 1); return {**e, 'y': e['y'] * (1 - m * m * (3 - 2 * m))}
    _m = masque
    def masque(gen, t, de):
        if gen != 'tache': return _m(gen, t, de)
        r = D(t, de - 2, 19) * 2350; f = 260 + r * .35; y, x = np.mgrid[0:H // 4, 0:W // 4].astype(F) * 4; return doux(r + f * .2 - np.hypot(x - 540, y - 860), -f * .5, f * .5)
    def crete(yh): return 1920 - (1080 - yh) * 1.45
    def f8(t):
        s0 = cles(t, S8, 26) * (1.004 - .012 * math.sin(t / 210)); s = s0 * .66; x = 26 * math.sin(t / 220 + .3); yh = np.interp(s0, [.86, 1.1, 1.5, 2.25], [735, 748, 770, 800])
        p = cles(t, CI8, 40); k = np.clip(Y4 / yh, 0, 1); ci = mel(p[0], p[1], doux(k, 0, .95)); so = np.exp(-((1 - k) / .17) ** 2) * (.55 + .45 * np.exp(-((X4 - 1250 - 120 * math.sin(t / 260)) / 700) ** 2)); im = grand(mel(ci, p[2], .9 * so)); yh = np.interp(s0, [.84, 1.1, 1.5, 2.25], [1512, 1494, 1484, 1512])
        return epure(sur(im, loin('sol', _rgba(SOL), s, 540 - 1215 * s + x, yh - 600 * s), yh - 110 * s - 60), .20, .36, 0, .28)
    def cielhaut(): # le ciel du soir prolongé de 660 lignes vers le haut : le dégradé continue, de plus en plus doucement
        a = cv2.cvtColor(cv2.imread('nets/soir.webp'), cv2.COLOR_BGR2RGB).astype(F); L = cv2.GaussianBlur(a[:240], (0, 0), 24); h0 = L[40:41]; p = (L[40:41] - L[200:201]) / 160; q = np.arange(700, 0, -1, dtype=F)[:, None, None]; e = h0 + p * 260 * (1 - np.exp(-q / 260))
        g = np.random.default_rng(4).normal(0, .8, (700, 2560, 1)).astype(F); m = np.linspace(0, 1, 80, dtype=F)[:, None, None]; o = np.vstack([e + g, a[40:]]); o[700:780] = (h0 - p * np.arange(80, dtype=F)[:, None, None]) * (1 - m) + a[40:120] * m; return np.clip(o, 0, 255).astype(np.uint8)
    def f4(t):
        S = img('soir-haut', cielhaut); cx, cy = cles(t, CA4); s = 1.0 + .010 * math.sin(t / 210); x = 420 + cx * 1.4 + 40 * math.sin(t / 150 + .6); y = 40 + cy * .33 + 6 * math.sin(t / 190); y = min(max(y, 0), 2100 * s - 1920)
        te = cles(t, TE4); im = cv2.multiply(warp(S, s, -x, -y), (*map(float, te), 0), dtype=cv2.CV_32F); gx = 960 + 420 * math.sin(t / 170 + 1.1); so = np.exp(-((X4 - gx) / 560) ** 2 - ((Y4 - 760 + cy * .4) / 330) ** 2) * (.20 + .06 * math.sin(t / 47)); im = vers(im, c('#ffd9b4'), so); yh = crete(cles(t, HA4))
        if yh > 2060: return epure(im, .25, .40, 0, .20)
        k = .72; b = loin('sol', _rgba(SOL), k, 540 - 1215 * k + (cx - 250) * -.35 + 20 * math.sin(t / 160), yh - 600 * k); b = cv2.multiply(b, (*map(float, te), 1)); return epure(sur(im, b, yh - 160), .25, .40, 0, .20)
FONDS = {2: f2, 4: f4, 5: f5, 7: f7, 8: f8}
