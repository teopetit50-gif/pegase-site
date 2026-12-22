"""Paysage de la vidéo 2, composition originale : une vallée peinte en rubans de couleur, en quatre couches (ciel, loin, milieu, près).

Chaque ruban est une crête (points u, v dans le cadre). La couleur dépend de la distance sous la crête, les coups de pinceau suivent la pente parce que
le bruit est lu dans le repère de la crête (longueur parcourue, distance). Un ruban clair traverse la vallée jusqu'à l'horizon : c'est le tracé du fil rouge
(les mêmes points sont dans kit/src/videos/omega-2/monde.ts). usage : python3 vallee_peinte.py <dossier> [--essai]   → vallee-0…3.webp, 2304 x 1296, cadre débordant de 10 %
"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d, gaussian_filter, map_coordinates, zoom
from multiprocessing import Pool

def lin(h): return (np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])) ** 2.2
def lisse(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def bruit(n, m, graine, oct=4):
    r = np.random.default_rng(graine); s = 0; tot = 0
    for o in range(oct):
        k = 2 ** o; g = zoom(r.random((n * k + 3, m * k + 3)), (1536 / (n * k + 2), 1536 / (m * k + 2)), order=3)[:1536, :1536]; s = s + g * .55 ** o; tot += .55 ** o
    s = s / tot; return np.clip((s - .5) * 2.1 + .5, 0, 1)
TRAIT, FIN, TACHE, NUE = bruit(34, 5, 4), bruit(90, 11, 7, 3), bruit(9, 13, 11), bruit(7, 4, 23, 5)
mir = lambda x: 1 - np.abs(1 - np.mod(x, 2))                                                               # le bruit se replie au lieu de sauter : aucune couture
def lire(N, a, b): return map_coordinates(N, [mir(a) * 1535, mir(b) * 1535], order=1, mode="nearest")

J, L, V, T, S = "#eeea45", "#bccf3f", "#74a038", "#38744a", "#275a5c"
G, M, O = "#cbc3c6", "#6a50c8", "#efb23a"                                                                    # gris rosé, violet, or
# (couche 1 loin, 2 milieu, 3 près ; profondeur ; crête ; rampe ; pinceau ; traînées)
R = [
 (1, .03, [(-.2, .455), (.05, .448), (.2, .436), (.30, .418), (.38, .404), (.45, .410), (.52, .432), (.60, .455), (.70, .464), (.82, .452), (.95, .44), (1.2, .45)], [(0, "#dfe6a8"), (.010, "#b9cf8c"), (.03, "#7fae86"), (.06, "#6d9f8c"), (.1, "#a9c27e")], .4, [("#d9d2d6", .008, .022, .5, .75, .5)]),
 (1, .08, [(-.2, .385), (-.05, .362), (.04, .350), (.12, .362), (.19, .395), (.26, .438), (.34, .472), (.45, .490), (.56, .494), (.68, .496), (.8, .5)], [(0, J), (.012, L), (.032, "#7da548"), (.06, "#4a8058"), (.09, "#8fae52"), (.14, "#c8cf62")], .7, [("#b8a9c4", .014, .035, .02, .2, .8), (J, .02, .05, .24, .42, .7)]),
 (1, .11, [(.42, .54), (.52, .512), (.60, .478), (.67, .430), (.735, .378), (.79, .345), (.845, .338), (.90, .358), (.97, .392), (1.05, .41), (1.2, .43)], [(0, "#e6e24a"), (.014, "#b4c644"), (.034, V), (.07, T), (.11, "#5f9146"), (.17, "#c3c95a")], .8, [(M, .018, .036, .74, .93, .9), (G, .045, .085, .66, .86, .8), (J, .012, .05, .55, .68, .7)]),
 (2, .20, [(-.2, .43), (-.04, .432), (.04, .448), (.11, .485), (.18, .534), (.25, .572), (.33, .592), (.42, .590), (.50, .574), (.58, .560), (.66, .560), (.74, .572), (.8, .585)], [(0, J), (.018, "#d7dc3d"), (.045, "#88aa3c"), (.085, "#4b8344"), (.14, "#2f6a54"), (.2, "#86a644"), (.28, L)], .85, [("#2b605c", .05, .12, .0, .24, .9), (G, .045, .10, .24, .42, .85), (O, .010, .026, .03, .16, .7)]),
 (2, .28, [(.44, .640), (.52, .614), (.60, .578), (.68, .528), (.755, .478), (.82, .452), (.88, .452), (.94, .468), (1.02, .488), (1.2, .51)], [(0, "#e4e142"), (.014, "#a6bf40"), (.034, "#52894a"), (.08, S), (.125, "#39745a"), (.17, "#9cb54a"), (.24, "#d5d460")], .75, [(M, .016, .040, .62, .80, 1.1), ("#9b86cf", .05, .075, .72, .98, .8), (G, .10, .15, .7, .95, .75)]),
 (2, .37, [(-.2, .60), (-.02, .565), (.05, .550), (.11, .556), (.17, .588), (.23, .635), (.30, .676), (.38, .698), (.47, .698), (.56, .682), (.65, .668), (.74, .668), (.82, .68)], [(0, "#e8e53e"), (.018, "#c6d23c"), (.042, "#739f3a"), (.085, "#3b7748"), (.13, "#2b6460"), (.17, "#6f9b46"), (.23, "#ccd152")], .85, [(G, .020, .058, .10, .33, .95), (J, .0, .022, .36, .62, .9), ("#24565a", .06, .12, .34, .56, .8)]),
 (2, .46, [(.50, .745), (.58, .715), (.66, .675), (.735, .620), (.80, .572), (.865, .545), (.93, .545), (1.0, .562), (1.2, .59)], [(0, "#dfe044"), (.014, "#92b13e"), (.036, "#417c4a"), (.09, "#275c58"), (.14, "#4c863f"), (.2, "#b9c84a"), (.3, "#6f9a40")], .8, [("#b6a6c6", .020, .050, .66, .90, .95), (J, .0, .016, .54, .74, .8), ("#1f4d50", .06, .13, .82, 1.1, .7)]),
 (3, .58, [(-.2, .655), (-.03, .652), (.05, .664), (.13, .704), (.20, .758), (.28, .802), (.37, .824), (.46, .824), (.55, .808), (.64, .790), (.74, .782), (.87, .79)], [(0, J), (.022, "#dbde3c"), (.05, "#9ab63c"), (.10, "#57893c"), (.16, "#336c4c"), (.22, "#7fa242"), (.32, "#c6cf4c")], .9, [(O, .020, .050, -.1, .13, .85), (G, .05, .10, .12, .34, .9), (M, .11, .15, .20, .40, .9), ("#2c6460", .10, .17, -.1, .16, .7)]),
 (3, .70, [(.42, .915), (.51, .882), (.60, .832), (.68, .766), (.755, .700), (.82, .658), (.885, .642), (.95, .650), (1.03, .672), (1.2, .70)], [(0, "#e7e444"), (.018, "#b0c53e"), (.046, "#659538"), (.11, "#397447"), (.19, "#265a52"), (.27, "#5a8c3c"), (.38, "#a8bf44")], .85, [(M, .030, .072, .70, .97, 1.15), (G, .085, .13, .62, .86, .9), ("#e9e58a", .0, .02, .5, .7, .7)]),
 (3, .85, [(-.2, .775), (-.02, .772), (.06, .786), (.14, .828), (.22, .884), (.31, .930), (.41, .950), (.51, .944), (.61, .924), (.72, .912), (.84, .912), (1.2, .92)], [(0, J), (.028, "#e4e43c"), (.066, "#bccb3c"), (.12, "#8fae3c"), (.2, "#5b8c3a"), (.3, "#3f7540")], .95, [(O, .03, .09, -.1, .15, .9), (G, .08, .16, .14, .40, .85), ("#9a87c0", .12, .19, .36, .62, .85), ("#ece78c", .02, .10, .40, .66, .7)]),
 (3, 1.0, [(.50, 1.07), (.58, 1.02), (.66, .966), (.74, .912), (.82, .870), (.90, .850), (.98, .854), (1.2, .88)], [(0, "#e8e54a"), (.02, "#aec43e"), (.052, "#55893e"), (.11, "#2e6846"), (.2, "#24544c")], .85, [(M, .035, .10, .80, 1.2, 1.1), (G, .012, .040, .68, .9, .9)]),
]
def ruban(ar):
    (_, p, pts, rampe, force, trainees), i, W, H = ar; Y, X = np.mgrid[0:H, 0:W].astype(np.float32); U = -.1 + 1.2 * (X + .5) / W; Q = -.1 + 1.2 * (Y + .5) / H
    pu, pv = np.array(pts).T; xs = np.linspace(-.35, 1.35, 3401); c = gaussian_filter1d(np.interp(xs, pu, pv), 50, mode="nearest"); c = c + .0024 * np.sin(xs * 31 + i * 2.1) + .0011 * np.sin(xs * 73 + i)
    pente = np.gradient(c, xs) / (16 / 9); arc = np.cumsum(np.sqrt(1 + pente ** 2)) * (xs[1] - xs[0]); d = (Q - np.interp(U, xs, c)) / np.sqrt(1 + np.interp(U, xs, pente) ** 2); a = np.interp(U, xs, arc)
    n1 = lire(TRAIT, d * 1.35 + i * .137, a * .62 + i * .31) - .5; n2 = lire(FIN, d * 1.2 + i * .21, a * .7 + i * .17) - .5; n3 = lire(TACHE, d * 1.6 + i * .4, a * .9 + i * .23) - .5
    dedans = lisse(-.0006, .0008, d);
    if pu[0] > 0: dedans = dedans * lisse(pu[0] + .01, pu[0] + .10, U + .05 * n1 - .6 * np.maximum(0, d))
    if pu[-1] < 1: dedans = dedans * (1 - lisse(pu[-1] - .10, pu[-1] - .01, U + .05 * n1 + .6 * np.maximum(0, d)))
    k = np.maximum(0, d + force * (.070 * n1 + .030 * n2 + .040 * n3) * lisse(0, .03, d)); C = np.stack([np.interp(k, [r[0] for r in rampe], [lin(r[1])[j] for r in rampe]) for j in range(3)], -1)
    for (hexa, d0, d1, u0, u1, dens) in trainees:
        w = (d1 - d0) * .3 + .003; m = lisse(d0 - w, d0 + w, d) * (1 - lisse(d1 - w, d1 + w, d)) * lisse(u0 - .02, u0 + .09, U + .06 * n2) * (1 - lisse(u1 - .09, u1 + .02, U + .06 * n2)); g = lisse(.36, .60, m * dens * .74 + .55 * n1 + .35 * n2 + .20 * n3 * (d1 - d0 > .05)); g = (g * np.minimum(1, m * 2.2))[..., None]; C = C * (1 - .92 * g) + lin(hexa) * .92 * g
    fin = lire(FIN, d * 5.3 + i * .4, a * 1.9) - .5                                                          # poils du pinceau
    C = C * (1 + .26 * n2 + .16 * n1 + .16 * fin)[..., None] * (1 + .10 * lisse(.006, 0, d))[..., None]
    b = np.interp(p, [0, .12, .3], [.42, .20, 0]); C = C * (1 - b) + lin("#cfdfe6") * b                       # l'air bleuit le lointain
    return doux(C), dedans.astype(np.float32)
def doux(im, air=.07):
    """étalonnage : jaunes et violets moins vifs, ombres relevées, lumière du matin"""
    g = np.clip(im, 0, 1) ** (1 / 2.2); L = (g @ np.array([.30, .59, .11], np.float32))[..., None]; mx = g.max(-1, keepdims=True); mn = g.min(-1, keepdims=True); sat = (mx - mn) / np.maximum(mx, 1e-3)
    k = 1 - .16 - .34 * sat * lisse(.45, .9, mx); g = L + (g - L) * k; g = g + (1 - g) * air; g = g * np.array([1.012, 1.0, .985], np.float32); return (np.clip(g, 0, 1) ** 2.2).astype(np.float32)
def ciel(W, H):
    Y, X = np.mgrid[0:H, 0:W].astype(np.float32); U = -.1 + 1.2 * (X + .5) / W; Q = -.1 + 1.2 * (Y + .5) / H; g = lambda c: lin(c)[None, None]
    q = lisse(-.05, .50, Q)[..., None]; im = g("#9fc0dc") * (1 - q) + g("#e6eeec") * q
    a = U * 1.05 + .10 * np.sin(Q * 5 + 1); b = Q * 1.9 - .22 * np.sin(U * 2.6 + .7) - .10 * U                 # nuages en longs coups de pinceau, plus denses à droite et près de l'horizon
    n = .72 * lire(NUE, b * .62 + .13, a * .36 + .2) + .28 * lire(TRAIT, b * 1.1 + .4, a * .5 + .3) + .10 * (lire(FIN, b * 2.2, a * .7) - .5); m = lisse(.44, .80, n + .20 * lisse(.15, .85, U) * lisse(.42, .02, np.abs(Q - .20)) - .14 * lisse(.45, .0, U)) * lisse(.50, .30, Q)
    o = lisse(.50, .85, lire(NUE, b * .62 + .13 - .03, a * .36 + .2)); C = g("#ffffff") * (1 - .22 * o[..., None]) + g("#c4d3e2") * .22 * o[..., None]; im = im * (1 - .9 * m[..., None]) + C * .9 * m[..., None]
    return im.astype(np.float32)
if __name__ == "__main__":
    d = pathlib.Path(sys.argv[1]); d.mkdir(parents=True, exist_ok=True); essai = "--essai" in sys.argv; W, H = (1152, 648) if essai else (2304, 1296)
    with Pool(4) as pl: rub = pl.map(ruban, [(r, i, W, H) for i, r in enumerate(R)], chunksize=1)
    enc = lambda x: (np.clip(x, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8); r = np.random.default_rng(3); C = ciel(W, H); Image.fromarray(enc(C * (1 + .012 * r.normal(size=(H, W, 1))))).save(d / "vallee-0.webp", quality=92, method=5); tout = C.copy()
    for k in (1, 2, 3):
        im = np.zeros((H, W, 3), np.float32); A = np.zeros((H, W, 1), np.float32)
        for (rr, (c, m)) in zip(R, rub):
            if rr[0] != k: continue
            m = m[..., None]; im = im * (1 - m) + c * m; A = A + m - A * m
        im = im * (1 + .028 * r.normal(size=(H, W, 1))); tout = tout * (1 - A) + im; Image.fromarray(np.concatenate([enc(im / np.maximum(A, 1e-3)), (A * 255 + .5).astype(np.uint8)], -1), "RGBA").save(d / f"vallee-{k}.webp", quality=90, method=5)
    e = int(W / 12); Image.fromarray(enc(tout)).crop((e, int(H / 12), W - e, H - int(H / 12))).save(d / "vallee-apercu.jpg", quality=90); print("vallee", W, H)
