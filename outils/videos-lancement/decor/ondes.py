"""Paysages originaux du film 10 : « nuit » (22 h) et « matin » (6 h) sur les mêmes collines, « jour » sur d'autres.
usage : python3 ondes.py <dossier de sortie> [nom…]   (les versions tramées sont faites ici aussi)
Collines dessinées en couches, de la plus lointaine à la plus proche. Chaque colline a une crête et une ligne basse ; les rangs de
fleurs courent entre les deux, la pente dit de quel côté est la lumière. La trame ou le flou font le reste. Dix secondes par image."""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter, map_coordinates
W, H, C = 1200, 675, 7.5                      # rendu à demi-taille, doublé à la fin ; C : une case de trame
lin = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
pas = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
X, Y = np.meshgrid(np.arange(W, dtype=np.float32) / W, np.arange(H, dtype=np.float32) / H)

class Bruit:
    def __init__(s, g): s.r = np.random.default_rng(g); s.b = [gaussian_filter(s.r.random((256, 256)).astype(np.float32), 1, mode="wrap") for _ in range(8)]; s.b = [(b - b.mean()) / b.std() for b in s.b]
    def __call__(s, i, x, y, oct=3): return sum(map_coordinates(s.b[(i + k) % 8], [(y * 2 ** k + 17 * k) % 256, (x * 2 ** k + 53 * k) % 256], order=1, mode="grid-wrap") * .55 ** k for k in range(oct)) / 1.35
    def grain(s): g = s.r.random((int(H / C) + 2, int(W / C) + 2)).astype(np.float32); return g[(Y * H / C).astype(int), (X * W / C).astype(int)] - .5

def paysage(nom, graine, collines, ciel, pal, sens, sortie, grain=1., nuage=None):
    B = Bruit(graine); g1, g2, g3 = (grain * B.grain() for _ in range(3)); P = {k: lin(v) for k, v in pal.items()}
    img = np.zeros((H, W, 3), np.float32); al = np.zeros((H, W), np.float32); L = lambda a, b, t: a + (b - a) * t[..., None]
    for i, (crete, bas, opt) in enumerate(collines):
        c = CubicSpline(*zip(*crete))(X[0]) + .006 * B(1, X[0] * 9 + 31 * i, np.zeros(W) + i * 9.); b = CubicSpline(*zip(*bas))(X[0]); w = (Y - c) / np.maximum(b - c, .05); dans = Y >= c
        dc, db = gaussian_filter(np.gradient(c, 1 / W), 16), np.gradient(b, 1 / W); q = np.clip(w, 0, 1.4); pente = (dc * (1 - q) + db * q) * sens
        n = opt.get("rangs", 9); onde = 1.1 * B(3, X * 7 + 9 * i, w * 3.4); fil = B(2, X * 5.5 + 40 * i, w * n * 1.15 + onde, 3); tache = B(7, X * 11 + 23 * i, w * 6.5 + onde * .5, 3); large = B(4, X * 3 + 71 * i, w * 2.8 + X * 2, 2)
        e = .45 + opt.get("k", 1.5) * pente * .9 + .22 * fil + .20 * tache + .24 * large + opt.get("jour", 0) - .05 + .30 * g1 + .14 * np.exp(-np.clip(w, 0, 9) * 16)
        col = L(P["bleu"][None, None], P["ombre"], pas(-.16, .16, e)); col = L(col, P["moyen"], pas(.28, .54, e)); col = L(col, P["clair"], pas(.52, .82, e)); col = L(col, P["vif"], pas(.86, 1.25, e) * .8)
        bande = B(5, X * 6.5 + 13 * i, w * n * .8 + 3 + onde, 2); brise = pas(-1.5, -.1, B(0, X * 6 + 17 * i, w * 5 + 5, 2)); sem = B(6, X * 9 + 3 * i, w * 8 + 8, 2)
        for f, s, force in opt.get("fleurs", []):
            s0, y0, ep = s if isinstance(s, tuple) else (s, None, None)
            m = pas(s0, s0 + .55, bande * (1 if f != "rose" else -1) + .5 * sem + 1.7 * g2) if y0 is None else pas(s0, s0 + .5, 1.3 - ((w - y0) / ep) ** 2 * 1.5 + .7 * sem + .55 * bande + 1.8 * g2) * brise
            col = L(col, P[f] * (.70 + .42 * np.clip(e, 0, 1.2))[..., None], m * force)
        col = col * (1 + .20 * g3)[..., None] + (g1 * .05)[..., None] * np.array([1, -.2, .9], np.float32); loin = opt.get("loin", 0); col = col * (1 - loin) + lin(ciel[2]) * loin
        img[dans] = col[dans]; al[dans] = 1
    hz = .50; t = Y / hz; fond = L(L(lin(ciel[0])[None, None], lin(ciel[1]), pas(0, .6, t)), lin(ciel[2]), pas(.5, 1, t))
    if nuage: m = nuage(B); fond = L(fond, lin("#f4f6f3"), pas(-.04, .10, m) * .92)
    o = pathlib.Path(sortie); o.mkdir(parents=True, exist_ok=True); G = lambda a, mode: Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), mode).resize((2 * W, 2 * H), Image.BICUBIC)
    G(fond, "RGB").save(o / f"{nom}-ciel.webp", quality=90); s = G(img, "RGB"); s.putalpha(G(al, "L")); s.save(o / f"{nom}-sol.webp", quality=88)
    trame(fond, np.ones_like(al)).convert("RGB").save(o / f"{nom}-ciel-trame.webp", quality=88); trame(img, al).save(o / f"{nom}-sol-trame.webp", quality=88)

def trame(a, al, c=15):
    """Une case = un aplat, un joint fin, un point clair au centre. Relevé sur la référence : 14,5 px par case en 1920. Une encoche d'une seule case dans la crête se comble : elle se lirait comme un défaut."""
    h, w = H * 2 // c, W * 2 // c; i = ((np.arange(h) + .5) * C).astype(int); j = ((np.arange(w) + .5) * C).astype(int); f = gaussian_filter(a * al[..., None], (1.6, 1.6, 0)) / np.maximum(gaussian_filter(al, 1.6), .02)[..., None]
    q = np.clip(f[i][:, j], 0, 1); m = (al[i][:, j] > .5).astype(np.float32); m = np.maximum(m, np.minimum(np.roll(m, 1, 1), np.roll(m, -1, 1))); O = np.repeat(np.repeat(q, c, 0), c, 1); M = np.repeat(np.repeat(m, c, 0), c, 1); fl = lambda z: gaussian_filter(z, (c * .36, c * .36) + (0,) * (z.ndim - 2)); O = .35 * O + .65 * fl(O * M[..., None]) / np.maximum(fl(M), .05)[..., None]; yy, xx = np.mgrid[0:h * c, 0:w * c]; u = (xx % c + .5) / c - .5; v = (yy % c + .5) / c - .5
    lum = (O @ np.array([.3, .59, .11], np.float32))[..., None]; joint = (np.maximum(abs(u), abs(v)) > .5 - 1.02 / c)[..., None]; pt = np.clip((.215 - np.hypot(u, v)) * c * .8, 0, 1)[..., None]
    O = O * (1 - .13 * joint * (lum > .5)) * (1 - .20 * joint * (lum <= .5)); O = O + (1 - O) * pt * (.54 - .2 * pas(.45, .75, lum))
    return Image.fromarray((np.clip(np.dstack([O, M]), 0, 1) * 255).astype(np.uint8), "RGBA")

# Une colline : crête, ligne basse (points x, y en fraction de l'image), réglages. Fleurs : (couleur, seuil ou (seuil, place dans la pente, épaisseur), force)
SOIR = [
    ([(0, .50), (.3, .47), (.6, .49), (.8, .46), (1, .48)], [(0, .7), (.5, .68), (1, .7)], dict(loin=.38, jour=.10, k=1.0, rangs=6, fleurs=[("orange", .8, .5)])),
    ([(0, .56), (.14, .50), (.30, .405), (.42, .43), (.55, .52), (.8, .62), (1, .66)], [(0, .78), (.3, .66), (.6, .74), (1, .86)], dict(k=.95, jour=.16, rangs=8, fleurs=[("orange", .75, .75), ("rose", 1.1, .6)])),
    ([(0, .70), (.25, .64), (.45, .565), (.62, .455), (.76, .40), (.88, .43), (1, .50)], [(0, .92), (.35, .88), (.7, .72), (1, .74)], dict(k=.8, jour=.12, rangs=11, fleurs=[("orange", .55, .85), ("violet", (.45, .26, .13), .95), ("rose", (.85, .66, .10), .7)])),
    ([(0, .455), (.10, .475), (.22, .56), (.36, .665), (.52, .735), (.74, .775), (1, .80)], [(0, .80), (.2, .84), (.45, .90), (.75, .96), (1, .98)], dict(k=.75, jour=-.26, rangs=8, fleurs=[("violet", (.25, .02, .09), 1.), ("violet", (.40, .52, .10), .9), ("orange", (.95, .74, .07), .7)])),
    ([(0, .93), (.3, .90), (.5, .835), (.68, .755), (.84, .70), (1, .665)], [(0, 1.1), (.4, 1.08), (.7, 1.0), (1, .90)], dict(k=.85, jour=.00, rangs=12, fleurs=[("orange", (.7, .16, .10), .8), ("violet", (.62, .62, .13), .8)])),
    ([(0, .735), (.12, .765), (.28, .845), (.44, .925), (.62, .965), (.8, .95), (1, .885)], [(0, 1.06), (.3, 1.12), (.6, 1.2), (1, 1.15)], dict(k=.8, jour=.02, rangs=7, fleurs=[("rose", (.05, .17, .17), .95), ("orange", (.40, .04, .09), .9), ("violet", (.6, .42, .12), .7)])),
]
MIDI = [
    ([(0, .47), (.3, .485), (.55, .455), (.8, .475), (1, .45)], [(0, .7), (.5, .66), (1, .7)], dict(loin=.26, jour=.06, k=1.2, rangs=9, fleurs=[("rose", 1.0, .4)])),
    ([(0, .60), (.2, .56), (.40, .475), (.52, .435), (.62, .455), (.76, .53), (1, .62)], [(0, .80), (.3, .70), (.6, .66), (1, .82)], dict(k=1.2, jour=.02, rangs=13, fleurs=[("rose", (.75, .62, .14), .7), ("violet", (.8, .36, .08), .75)])),
    ([(0, .425), (.10, .41), (.20, .435), (.33, .53), (.48, .635), (.70, .69), (1, .67)], [(0, .72), (.22, .73), (.5, .81), (.8, .82), (1, .78)], dict(k=.62, jour=.13, rangs=17, fleurs=[("rose", (.62, .30, .12), .75), ("violet", (.55, .62, .08), .9), ("orange", (1.0, .85, .10), .6)])),
    ([(0, .90), (.3, .86), (.5, .775), (.66, .65), (.80, .53), (.90, .475), (1, .465)], [(0, 1.05), (.4, 1.00), (.62, .90), (.84, .74), (1, .72)], dict(k=.62, jour=-.14, rangs=18, fleurs=[("rose", (.60, .40, .09), .75), ("violet", (.42, .72, .08), .95)])),
    ([(0, .60), (.12, .60), (.25, .665), (.38, .775), (.54, .875), (.76, .925), (1, .90)], [(0, .96), (.22, 1.02), (.5, 1.10), (1, 1.15)], dict(k=.62, jour=.13, rangs=17, fleurs=[("orange", (.85, .22, .09), .6), ("rose", (.70, .56, .12), .8), ("violet", (1.0, .80, .06), .7)])),
    ([(0, 1.02), (.4, 1.01), (.62, .945), (.80, .845), (.92, .785), (1, .775)], [(0, 1.2), (.5, 1.2), (1, 1.08)], dict(k=.7, jour=-.20, rangs=13, fleurs=[("violet", (.10, .18, .20), 1.)])),
]
NUIT = dict(vif="#dcc94c", clair="#b9a634", moyen="#768329", ombre="#2b542c", bleu="#33566a", violet="#6e4fa0", rose="#b866b2", orange="#d8885c")
MATIN = dict(vif="#fff9a0", clair="#f3ea6c", moyen="#b4c85c", ombre="#5d9463", bleu="#537f93", violet="#8877c0", rose="#e79cc0", orange="#f4b094")
JOUR = dict(vif="#f3ef76", clair="#ccd548", moyen="#8fae3c", ombre="#3f7342", bleu="#3a6a6e", violet="#6a57cc", rose="#b3a2c4", orange="#dcae4c")
def nuage(B):
    a = B(0, X * 9 + 2, Y * 5, 4); m = sum(np.exp(-((X - x) / l) ** 2 - ((Y - y) / h) ** 2) for x, y, l, h in [(.755, .09, .055, .05), (.80, .15, .06, .06), (.86, .20, .08, .07), (.93, .255, .08, .07), (.80, .30, .03, .025), (.985, .19, .05, .10)])
    return m + .10 * a - .52
if __name__ == "__main__":
    s = sys.argv[1]; q = sys.argv[2:] or ["nuit", "matin", "jour"]
    if "nuit" in q: paysage("nuit", 5, SOIR, ("#5f7a9b", "#738cab", "#8ea4bf"), NUIT, 1, s, .66)
    if "matin" in q: paysage("matin", 5, SOIR, ("#aac7e6", "#bfd6eb", "#d9e7f1"), MATIN, 1, s, .56)
    if "jour" in q: paysage("jour", 8, MIDI, ("#b4cce2", "#c5d8e8", "#dde8ee"), JOUR, -1, s, .34, nuage)
