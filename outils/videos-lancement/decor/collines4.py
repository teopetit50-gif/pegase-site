"""Les collines du film 4, peintes : des coteaux qui se recouvrent, et sur chacun des rubans d'herbe et de fleurs qui suivent
la pente et se resserrent par endroits. Deux lumières, `soir` et `jour`. À employer tramées ou floues, jamais nettes.
usage : python3 collines4.py soir|jour <dossier>      → collines4-soir-ciel-trame.webp et collines4-soir-sol-trame.webp"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.interpolate import PchipInterpolator, CubicSpline
from scipy.ndimage import gaussian_filter, zoom
W, H = 2400, 1350
lin = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])
def bruit2(rng, cx, cy, lisse=1.0):
    """Bruit doux 0..1 : cx motifs en largeur, cy en hauteur."""
    a = rng.random((max(4, int(cy) + 3), max(4, int(cx) + 3))); z = zoom(a, (H / (a.shape[0] - 2), W / (a.shape[1] - 2)), order=3)[:H, :W]; return np.clip(z, 0, 1)
def ligne(rng, n):  # bruit à une dimension, échantillonné librement
    v = rng.random(n); return CubicSpline(np.arange(n), v)
def palette(t, cs):
    p = np.array([lin(c) for c in cs]); k = np.clip(t, 0, 1) * (len(p) - 1); i = np.clip(k.astype(int), 0, len(p) - 2); f = (k - i)[..., None]; f = f * f * (3 - 2 * f); return p[i] * (1 - f) + p[i + 1] * f

def peindre(s):
    rng = np.random.default_rng(s["graine"]); X = np.linspace(0, 1, W); yy, xx = np.mgrid[0:H, 0:W]; v = yy / H; x = xx / W
    img = np.zeros((H, W, 3)); al = np.zeros((H, W)); cellule = bruit2(rng, W / 17, H / 17); semis = bruit2(rng, W / 21, H / 21); doux = bruit2(rng, 7, 5); doux2 = bruit2(rng, 16, 11)
    for k, c in enumerate(s["coteaux"]):
        px = [p[0] for p in c["crete"]]; py = [p[1] for p in c["crete"]]; crete = CubicSpline(px, py)(X) + .006 * np.interp(X, np.linspace(0, 1, 40), rng.standard_normal(40))
        serre = PchipInterpolator([p[0] for p in c["epais"]], [p[1] for p in c["epais"]])(X)          # épaisseur des rubans : là où elle fond, ils se rejoignent
        d = v - crete[None]; u = d / serre[None] + .42 * (doux - .5) + .1 * (doux2 - .5); m = np.clip(d * H / 1.6 + .5, 0, 1)
        pente = np.gradient(crete, X); jour = np.tanh(gaussian_filter(pente, 60) * s["soleil"] * 1.6)[None]
        r1 = ligne(rng, 60); r2 = ligne(rng, 160); ruban = .6 * r1(np.clip(u * c.get("f", 4.4) + 4, 0, 58)) + .4 * r2(np.clip(u * 12 + 8, 0, 158))
        t = c.get("clair", .5) + s["relief"] * (ruban - .5) + .2 * jour + .5 * np.exp(-np.clip(u, 0, 9) / .11) - s['creux'] * np.clip(u, 0, 2) / 2 + .1 * (cellule - .5)
        C = palette(t, s["herbe"])
        for j, (hexa, ou, large, force) in enumerate(c.get("fleurs", [])):  # un ruban de fleurs : position et largeur en unités de u
            b = np.exp(-(((u - ou - .22 * (doux2 - .5)) / large) ** 2)) * np.clip(bruit2(rng, 6, 5) * 2.1 - .35, 0, 1); q = np.clip((b * 1.5 - .75 * semis) / .22, 0, 1) * force
            C = C * (1 - q[..., None]) + (lin(hexa) * (.8 + .4 * cellule[..., None])) * q[..., None]
        ombre = np.clip(1 - .62 * np.exp(-np.clip(-d, 0, 1) / .035), 0, 1)[..., None] if k else 1  # le coteau de derrière s'assombrit au pied de celui-ci
        img = img * ombre * (1 - m[..., None]) + C * m[..., None]; al = np.maximum(al, m)
    brume = np.clip(1 - (v - s["horizon"]) / .3, 0, 1)[..., None] * s["brume"][1]; img = img * (1 - brume) + lin(s["brume"][0]) * brume
    img *= (1 - s["pied"] * np.clip((v - .72) / .28, 0, 1) ** 1.5)[..., None]
    return np.dstack([np.clip(img, 0, 1), al])

def ciel(s):
    p = np.array([lin(c) for c in s["ciel"][1]]); v = np.linspace(0, 1, H); g = np.stack([np.interp(v, s["ciel"][0], p[:, i]) for i in range(3)], -1)[:, None].repeat(W, 1)
    if s.get("nuage"):
        rng = np.random.default_rng(s["graine"] + 5); yy, xx = np.mgrid[0:H, 0:W]; x = xx / W; v = yy / H; n = .6 * bruit2(rng, 6, 5) + .28 * bruit2(rng, 15, 12) + .12 * bruit2(rng, 40, 30); f = np.zeros((H, W))
        for (cx, cy, rx, ry) in s["nuage"][1]: f = np.maximum(f, 1 - np.hypot((x - cx) / rx, (v - cy) / ry))
        m = np.clip((f + (n - .5) * .9 * (f > 0) - .12) / .06, 0, 1)[..., None] * s["nuage"][2]; g = g * (1 - m) + lin(s["nuage"][0]) * m
    return g + np.random.default_rng(1).normal(0, .003, g.shape)

SCENES = {
    "soir": dict(graine=7, soleil=1, relief=1.25, creux=.2, horizon=.45, brume=("#8fa0a4", .2), pied=.3,
        herbe=["#0f2c22", "#1c4427", "#3c6424", "#7f8c26", "#c0ae2c", "#dcc548"], ciel=([0, .3, .6, 1], ["#60799a", "#6c86a2", "#869cb1", "#a9b7c4"]),
        coteaux=[
            dict(crete=[(0, .56), (.18, .5), (.36, .545), (.62, .5), (.8, .455), (1, .5)], epais=[(0, .1), (.5, .16), (1, .12)], clair=.74, fleurs=[("#e08a4c", .5, .2, .8), ("#c98aa0", 1.0, .2, .6)]),
            dict(crete=[(0, .7), (.2, .64), (.42, .6), (.58, .575), (.8, .52), (1, .43)], epais=[(0, .06), (.35, .11), (.7, .24), (1, .34)], clair=.44, fleurs=[("#7752a8", .16, .13, .95), ("#c9749a", .95, .13, .85), ("#7752a8", 1.7, .16, .8)]),
            dict(crete=[(0, .57), (.14, .6), (.32, .69), (.55, .8), (.8, .9), (1, .95)], epais=[(0, .3), (.3, .2), (.7, .1), (1, .06)], clair=.4, f=2.7, fleurs=[("#8558b0", .12, .1, .95), ("#dc7a4f", .55, .1, .75), ("#c4689a", 1.0, .18, .95), ("#7752a8", 1.5, .13, .8)]),
            dict(crete=[(0, 1.06), (.3, 1.02), (.55, .955), (.8, .85), (1, .78)], epais=[(0, .06), (.5, .1), (1, .22)], clair=.52, fleurs=[("#e08a4c", .4, .14, .8), ("#8558b0", .95, .16, .9)]),
        ]),
    "jour": dict(graine=23, soleil=-1, relief=1.5, creux=.42, horizon=.45, brume=("#dfeaea", .12), pied=.16,
        herbe=["#1d4a3a", "#37703a", "#73a030", "#b9cc38", "#dfe556", "#eeee8c"], ciel=([0, .3, .6, 1], ["#b2cfe6", "#c4dbeb", "#dbe9f1", "#e9f0f2"]), nuage=("#f3f6f5", [(.93, .02, .17, .34), (1.06, .3, .2, .15)], .9),
        coteaux=[
            dict(crete=[(0, .5), (.2, .55), (.42, .59), (.66, .555), (.86, .5), (1, .52)], epais=[(0, .13), (.45, .08), (1, .16)], clair=.6, fleurs=[("#a99bc6", .8, .22, .55)]),
            dict(crete=[(0, .6), (.16, .535), (.3, .56), (.5, .66), (.72, .72), (1, .66)], epais=[(0, .2), (.25, .26), (.55, .1), (.75, .07), (1, .13)], clair=.5, f=4.6, fleurs=[("#6b52cc", .75, .1, .9), ("#a99bc6", 1.5, .2, .55)]),
            dict(crete=[(0, .83), (.22, .845), (.45, .8), (.66, .7), (.84, .6), (1, .55)], epais=[(0, .06), (.3, .09), (.6, .2), (1, .36)], clair=.44, f=5, fleurs=[("#6b52cc", .5, .08, .95), ("#b08aa8", 1.05, .12, .6)]),
            dict(crete=[(0, .76), (.2, .82), (.42, .92), (.7, .99), (1, 1.03)], epais=[(0, .28), (.3, .16), (.7, .08), (1, .06)], clair=.52, fleurs=[("#e2b04a", .8, .16, .5), ("#a99bc6", 1.3, .2, .6)]),
            dict(crete=[(0, 1.2), (.5, 1.06), (.75, .93), (1, .84)], epais=[(0, .1), (.6, .1), (1, .22)], clair=.5, fleurs=[("#6b52cc", .5, .16, .95)]),
        ]),
}
def tramer(A, c=16, point=.58):
    """Grille de la référence 3 : cases pleines, joints fins, un point clair au centre de chaque case. A : RVB ou RVBA, 0..1."""
    h, w = H // c, W // c; a4 = A.shape[2] == 4; al = A[..., 3:] if a4 else np.ones((H, W, 1))  # couleur multipliée par la transparence AVANT le flou : sinon la crête noircit
    P = gaussian_filter(np.concatenate([A[..., :3] * al, al], -1), (c * .34, c * .34, 0))[:h * c, :w * c].reshape(h, c, w, c, 4).mean((1, 3))
    B = np.repeat(np.repeat(P[..., :3] / np.maximum(P[..., 3:], .02), c, 0), c, 1); M = np.repeat(np.repeat((P[..., 3:] > .5).astype(float), c, 0), c, 1)
    yy, xx = np.mgrid[0:h * c, 0:w * c]; u = (xx % c + .5) / c - .5; v = (yy % c + .5) / c - .5; lum = (B @ np.array([.3, .59, .11]))[..., None]
    joint = (np.maximum(np.abs(u), np.abs(v)) > .5 - 1.05 / c)[..., None]; pt = np.clip((.19 - np.hypot(u, v)) * c * .7, 0, 1)[..., None]
    O = B * (1 - .13 * joint) + .13 * joint * np.where(lum > .62, .5, .9); O = O + (1 - O) * pt * point
    return np.concatenate([O, M], -1) if a4 else O

if __name__ == "__main__":
    n, d = sys.argv[1], pathlib.Path(sys.argv[2]); d.mkdir(parents=True, exist_ok=True)
    for calque, A in (("sol", peindre(SCENES[n])), ("ciel", np.clip(ciel(SCENES[n]), 0, 1))):
        Image.fromarray((np.clip(tramer(A), 0, 1) * 255).astype(np.uint8)).resize((W, H), Image.LANCZOS).save(d / f"collines4-{n}-{calque}-trame.webp", quality=90, method=5)
