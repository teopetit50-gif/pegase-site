"""couleurs.py : le premier plan prend la couleur du fond de son film.
Chaque pixel = un gris (le plus petit de r, v, b) + une couleur pure. Seule la couleur pure change, selon sa teinte : orange, rouge, rose, violet et ambre
passent dans la famille du film ; les blancs, les gris, les verts et les bleus ne bougent pas. Un mélange (bord de lettre, transparence) reste un mélange."""
import numpy as np, cv2
c = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
#            violet     rose       rouge      orange     ambre
FAM = dict(ardoise=('#17386F', '#1F4E94', '#2660B0', '#2A6BC4', '#6FA9E3'),
           bleu=('#10408F', '#175BC2', '#1B6BDB', '#1D74E8', '#62B2F5'),
           azur=('#0B4A86', '#0F6BB4', '#127DCB', '#148ADB', '#66C1F0'),
           ciel=('#0F4385', '#125AAB', '#1469C0', '#1672CE', '#6FBAEA'),
           pre=('#14564B', '#1A7359', '#1F865F', '#238F62', '#8ACB8B'),
           canard=('#0B4C68', '#0B6A84', '#0C7C91', '#0E8899', '#84D2C0'),
           rose=('#7C3F93', '#A5468E', '#B94C86', '#C35588', '#EFA592'),
           mauve=('#4637A0', '#6249C4', '#7051D2', '#7658D8', '#B79AEE'))
FILM = {1: 'ardoise', 2: 'pre', 3: 'bleu', 4: 'rose', 5: 'ciel', 6: 'bleu', 7: 'canard', 8: 'mauve', 9: 'azur', 10: 'bleu'}
SRC = [(264, '#5a12d8'), (331, '#c80f5a'), (358, '#ee2436'), (379, '#f77332'), (396, '#e89a28')]
def pure(h): # la couleur pure d'une teinte : une composante à 1, une à 0
    h = (h % 360) / 60; x = 1 - abs(h % 2 - 1); return np.array([(1, x, 0), (x, 1, 0), (0, 1, x), (0, x, 1), (x, 0, 1), (1, 0, x)][int(h)], np.float32)
def table(fam):
    P = [(252 - 8, pure(244))]
    for (h, s), t in zip(SRC, FAM[fam]): s = c(s); m = s.min(); P.append((h, (c(t) - m) / (s.max() - m)))
    P += [(414, pure(54))]; hs = [p[0] for p in P]; T = np.empty((2048, 3), np.float32)
    for i in range(2048):
        h = i * 360 / 2048; q = h if h > 100 else h + 360
        T[i] = pure(h) if q < hs[0] or q > hs[-1] else [np.interp(q, hs, [p[1][k] for p in P]) for k in range(3)]
    return T[None]
_T = {}
def ronds(t, s, v):
    """les trois ronds rouge, jaune et vert d'une fenêtre gardent leurs couleurs : les cadres du rouge et du jaune"""
    m = cv2.inRange(cv2.merge([t, s, v]), (116, .12, 25), (142, 1.01, 256)); L = []
    if not cv2.countNonZero(m): return L
    n, _, q, k = cv2.connectedComponentsWithStats(m)
    for i in range(1, n):
        x, y, w, h, a = map(int, q[i])
        if not (4 <= w <= 40 and abs(w - h) <= 2 and a > .6 * w * h): continue
        cx, cy = k[i]; yy = int(round(cy))
        for e in np.arange(1.3, 2.3, .05):
            xj, xr = int(round(cx - e * w)), int(round(cx - 2 * e * w))
            if xr < 1: break
            if 34 < t[yy, xj] < 54 and s[yy, xj] > .1 and (t[yy, xr] < 14 or t[yy, xr] > 346) and s[yy, xr] > .08:
                g = int(w * .5) + 2; L.append((max(xr - g, 0), max(yy - g, 0), xj + g, yy + g)); break
    return L
def recolore(a, n):
    """a : image rgba 8 bits prémultipliée ; rend la même, aux couleurs du film n"""
    if n not in _T: _T[n] = table(FILM[n])
    x, y, w, h = cv2.boundingRect(a[..., 3])
    if not w: return a
    z = a[y:y + h, x:x + w]; r = cv2.cvtColor(z, cv2.COLOR_RGBA2RGB).astype(np.float32); t, s, v = cv2.split(cv2.cvtColor(r, cv2.COLOR_RGB2HSV)); ch = v * s
    p = cv2.remap(_T[n], t * (2048 / 360), np.zeros_like(t), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP); o = cv2.add(cv2.multiply(p, cv2.merge([ch] * 3)), cv2.merge([v - ch] * 3)); o = cv2.convertScaleAbs(cv2.max(o, 0)); o = cv2.min(o, cv2.cvtColor(z[..., 3], cv2.COLOR_GRAY2RGB))
    for x0, y0, x1, y1 in ronds(t, s, v): o[y0:y1 + 1, x0:x1 + 1] = z[y0:y1 + 1, x0:x1 + 1, :3]
    b = a.copy(); b[y:y + h, x:x + w, :3] = o; return b
