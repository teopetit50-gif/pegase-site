"""Second paysage de la vidéo 2 : des collines en rubans, peintes à la résolution de la trame (160 x 90 cellules).

Chaque ruban est une crête (points relevés dans le cadre) : jaune au sommet, vert sur le flanc, bleu-vert au creux. Les coups de pinceau
suivent la pente, parce que le bruit est lu dans le repère de la crête (longueur parcourue, distance sous la crête). La vallée se creuse
pendant que la caméra avance. usage : python3 rubans.py <dossier> [--image t…]   (planches b-NN.webp, 225 images de 29,4 à 36,9 s)
"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d, map_coordinates, zoom
from multiprocessing import Pool

def lin(h): return (np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])) ** 2.2
def lisse(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def bruit(n, m, graine, oct=3):
    r = np.random.default_rng(graine); s = 0; tot = 0
    for o in range(oct):
        k = 2 ** o; g = zoom(r.random((n * k + 3, m * k + 3)), (1024 / (n * k + 2), 1024 / (m * k + 2)), order=3)[:1024, :1024]; s = s + g * .55 ** o; tot += .55 ** o
    s = s / tot; return np.clip((s - .5) * 2.0 + .5, 0, 1)
TRAIT, FIN, TACHE = bruit(34, 5, 4), bruit(90, 12, 7, 2), bruit(9, 14, 11)
def lire(N, a, b): return map_coordinates(N, [np.mod(a, 1) * 1023, np.mod(b, 1) * 1023], order=1, mode="wrap")

J, L, V, T, S = "#ecec3c", "#b4cc3a", "#6f9c34", "#3c7448", "#2c5a58"        # jaune, citron vert, vert, vert profond, bleu-vert
# (profondeur 0 loin → 1 près, crête, rampe [(distance, couleur)…], force du pinceau, traînées [(couleur, d0, d1, u0, u1, densité)])
R = [
 (.05, [(-.2, .47), (.5, .468), (.57, .452), (.62, .455), (.68, .462), (.74, .455), (.82, .462), (.88, .435), (.94, .42), (1.2, .405)], [(0, "#d5dc74"), (.012, L), (.03, V), (.05, "#41744a"), (.09, "#90a852")], .5, [("#c9c4c0", .006, .03, .55, .66, .5), ("#8f86a8", .012, .04, .86, .97, .5)]),
 (.10, [(.24, .46), (.28, .40), (.31, .355), (.345, .328), (.385, .322), (.42, .335), (.455, .362), (.48, .41), (.51, .455), (.56, .48), (.7, .52)], [(0, "#dfe04a"), (.012, "#a9b944"), (.035, "#77904c"), (.07, "#a7b05a"), (.12, "#c9c860"), (.2, "#aab84c")], .8, [("#8f7fa0", .012, .045, .28, .36, .85), ("#bdb6b4", .04, .10, .32, .44, .8), ("#4c6f4c", .02, .04, .28, .335, .6), (J, .01, .05, .43, .53, .75)]),
 (.18, [(-.2, .40), (0, .372), (.05, .357), (.10, .356), (.15, .372), (.19, .40), (.24, .408), (.29, .405), (.35, .43), (.42, .475), (.5, .507), (.58, .515), (.68, .495), (.78, .488), (.88, .47), (.94, .452), (1.2, .43)], [(0, J), (.022, "#d8dc36"), (.045, "#7ea236"), (.085, "#4c7f3c"), (.14, "#3b6a44"), (.2, "#7c9a3e"), (.3, L)], .8, [("#345f48", .05, .15, -.1, .17, .9), (J, .01, .13, .16, .31, .85), ("#e0b437", .015, .03, .08, .2, .5), ("#2f6262", .015, .05, .86, 1.1, .6), ("#bdb7ae", .06, .13, .2, .29, .7)]),
 (.26, [(.24, .45), (.30, .462), (.36, .487), (.42, .50), (.48, .507), (.54, .53), (.6, .56), (.7, .6)], [(0, "#c8d24a"), (.012, "#86a644"), (.026, "#3f7358"), (.075, S), (.10, "#6e9a4a"), (.14, "#c5c878"), (.2, "#cfd07c")], .55, [("#c6c0b8", .0, .12, .26, .345, .85), ("#b9b0bd", .02, .16, .29, .37, .7)]),
 (.34, [(.40, .74), (.44, .695), (.48, .655), (.52, .61), (.56, .572), (.60, .553), (.65, .547), (.70, .552), (.75, .572), (.80, .605), (.86, .62)], [(0, "#a3be48"), (.008, "#5e9050"), (.018, "#3a7060"), (.06, "#2f6460"), (.075, "#7fa548"), (.09, "#3d7452"), (.13, "#a9bf44")], .5, [("#5f43c4", .010, .030, .485, .665, 1.25), ("#8d78c0", .008, .034, .455, .50, .8), ("#a79fc2", .058, .070, .62, .78, .6)]),
 (.38, [(.11, .43), (.15, .405), (.19, .42), (.23, .468), (.27, .535), (.31, .592), (.35, .632), (.40, .662), (.46, .684), (.52, .70), (.6, .72)], [(0, J), (.016, "#d3da3c"), (.034, "#a3b648"), (.055, "#b9bf74"), (.085, "#d9da5a"), (.11, "#8fa94a"), (.16, "#c6cc56")], .9, [("#b6adb8", .022, .050, .22, .42, .95), ("#8f84a2", .060, .078, .25, .36, .7), ("#5f8c4a", .036, .05, .16, .27, .8), ("#cfc6b6", .012, .040, .36, .5, .8), ("#e6bc3c", .0, .012, .17, .26, .6)]),
 (.42, [(-.2, .50), (.0, .508), (.06, .513), (.12, .535), (.18, .555), (.23, .575), (.28, .615), (.33, .665), (.38, .70), (.44, .717), (.50, .714), (.56, .69), (.62, .657), (.68, .64), (.76, .625), (.84, .59), (.9, .56)], [(0, "#dfe23c"), (.016, "#cfd83a"), (.035, "#87a83c"), (.065, "#54853e"), (.10, "#3a6e4c"), (.14, "#8aa644"), (.2, L)], .8, [("#b9b2b6", .02, .06, .22, .33, .85), ("#3f704a", .02, .06, -.1, .15, .7), (J, .0, .02, .36, .58, .9), ("#2f6262", .012, .032, .6, .7, .75), ("#e2b23a", .0, .012, .05, .2, .4)]),
 (.50, [(.24, .62), (.29, .68), (.33, .735), (.38, .785), (.43, .805), (.49, .80), (.55, .775), (.61, .735), (.67, .70), (.74, .67), (.80, .625), (.85, .57), (.9, .53)], [(0, "#a8c03e"), (.012, "#5b8a40"), (.03, "#356a50"), (.075, "#2f6058"), (.095, "#6f9a42"), (.12, "#d4d85a"), (.18, "#b6c84a")], .65, [("#bfb4bd", .040, .075, .46, .56, .9), ("#e0e04c", .0, .016, .55, .8, .7), ("#24504c", .015, .06, .3, .44, .7)]),
 (.60, [(.60, .97), (.65, .885), (.70, .805), (.75, .725), (.79, .655), (.83, .59), (.87, .54), (.91, .512), (.95, .503), (1.0, .507), (1.25, .54)], [(0, "#dfe046"), (.012, "#a5bd3e"), (.035, "#6c9838"), (.09, "#48803a"), (.18, "#33683c"), (.30, "#4f8438"), (.4, "#8fae3e")], .75, [("#9d7f9e", .020, .044, .66, .86, 1.0), ("#3a7466", .046, .085, .66, .80, .9), ("#2c5a3e", .10, .24, .9, 1.2, .65)]),
 (.66, [(.34, .80), (.39, .858), (.44, .885), (.50, .885), (.56, .862), (.62, .83), (.68, .80), (.76, .785)], [(0, "#c9d446"), (.012, "#6f9a48"), (.026, "#3b7062"), (.075, "#33666a"), (.095, "#93ae4c"), (.13, "#d9da74")], .5, []),
 (.80, [(-.2, .66), (0, .655), (.06, .642), (.13, .637), (.19, .645), (.24, .67), (.29, .72), (.34, .79), (.39, .86), (.44, .915), (.50, .935), (.56, .93), (.62, .895), (.68, .855), (.76, .83), (.86, .815), (1.2, .78)], [(0, J), (.03, "#e2e336"), (.065, "#c0cd3a"), (.12, "#b0bf44"), (.2, "#98ab3e"), (.3, "#87993a"), (.42, "#6d8a38")], .95, [("#e8b431", .035, .13, -.1, .12, .85), ("#b9aeb4", .13, .30, .16, .33, .75), ("#94849e", .16, .28, .20, .30, .8), ("#e9e684", .03, .20, .36, .60, .8), ("#cbbcae", .06, .16, .42, .62, .55), ("#5d8a34", .20, .42, -.1, .22, .7), ("#dc9c3a", .05, .10, .10, .24, .35)]),
 (1.0, [(.54, 1.08), (.585, .975), (.62, .915), (.67, .865), (.73, .838), (.80, .824), (.88, .82), (.95, .812), (1.2, .77)], [(0, "#e3e24c"), (.016, "#a9c03c"), (.045, "#4e8440"), (.085, "#2f6540"), (.15, "#2a5a48"), (.25, "#3d7044")], .8, [("#b7a8b4", .008, .062, .81, 1.05, .95), ("#5b3fc0", .045, .115, .83, 1.2, 1.15), ("#2d6a66", .05, .12, .66, .78, .7), ("#1f4636", .09, .2, .8, 1.2, .7)]),
]
def nuage(U, W, t):
    g = lambda c: lin(c)[None, None]; q = lisse(0, .46, W)[..., None]; im = g("#bcd2e4") * (1 - q) + g("#dee8ec") * q; e = (t - 32.4) / 4; q = 1 / 60; u, v = np.floor(U / q * 1.7778) * q / 1.7778 + .022 * e, np.floor(W / q) * q
    n = zoom(np.random.default_rng(41).random((9, 14)), (12, 12), order=3)[np.clip((v * 80).astype(int), 0, 107), np.clip((u * 142).astype(int), 0, 167)] - .5
    e1 = u - np.interp(v, [0, .06, .12, .2, .28, .36, .5], [.715, .735, .765, .80, .785, .80, .86]); e2 = np.interp(u, [.70, .82, .87, .93, 1.0], [-.05, -.05, .11, .125, .10])
    m = lisse(-.004, .012, np.minimum(e1 + n * .13, (v - e2) * .6 + n * .07)); m = np.where((np.abs(u - .967) < .006) & (np.abs(v - .184) < .010), .35, m); m = m * (1 - .62 * lisse(.27, .44, v)); return im * (1 - .92 * m[..., None]) + g("#eef4f3") * .92 * m[..., None]

MAILLE = [(19, 12.8), (31.6, 12.76), (32, 12.66), (33, 12.64), (34, 12.65), (35, 12.69), (36, 12.84), (37, 13.0)]
SUR = 4; W, H = 160 * SUR, 90 * SUR
def image(t):
    z0 = 1920 / (160 * float(np.interp(t, *zip(*MAILLE)))); Y, X = np.mgrid[0:H, 0:W]; U = .5 + ((X + .5) / W - .5) / z0; Q = .5 + ((Y + .5) / H - .5) / z0; e = max(-.3, (t - 32.4) / 4); im = nuage(U, Q, t); sol = np.zeros((H, W))
    h = .035 * (1 - lisse(31.5, 33.2, t))                                                                     # le paysage finit de monter à l'arrivée
    for i, (p, pts, rampe, force, trainees) in enumerate(R):
        # la vallée se creuse, les bords montent ; le près bouge plus que le loin
        s = 1 + (.012 + .085 * p) * e; u = .5 + (U - .5) / s; pu, pv = np.array(pts).T; xs = np.linspace(-.3, 1.3, 1601); c = gaussian_filter1d(np.interp(xs, pu, pv), 17, mode="nearest"); ondul = .0035 * np.sin(xs * 41 + i * 2.1) + .0022 * np.sin(xs * 83 + i)
        c = c + ondul; mid = 1 - ((xs - .53) / .5) ** 2; amp = np.interp(p, [0, .1, .2, .34, .5, .66, .8, 1], [0, .04, .16, .46, .48, .38, .14, -.06]); c = .46 + (c - .46) * (1 + amp * e) + e * (.012 * mid - np.interp(p, [0, .2, .5, .8, 1], [.004, .02, .034, .0, .045])) + h * (.4 + p)
        bord = (xs < pu[0]) | (xs > pu[-1]); pente = np.gradient(c, xs) / (16 / 9); arc = np.cumsum(np.sqrt(1 + pente ** 2)) * (xs[1] - xs[0]); cc = np.interp(u, xs, c); d = (Q - cc) / np.sqrt(1 + np.interp(u, xs, pente) ** 2); a = np.interp(u, xs, arc)
        dedans = lisse(-.0012, .0022, d) * (1 - np.interp(u, xs, bord.astype(float)))
        n1 = lire(TRAIT, d * 1.35 + i * .137, a * .62 + i * .31) - .5; n2 = lire(FIN, d * 1.2 + i * .21, a * .8 + i * .17) - .5; n3 = lire(TACHE, d * 1.6 + i * .4, a * .9 + i * .23) - .5
        if pu[0] > 0: dedans = dedans * lisse(pu[0], pu[0] + .085, u + .05 * n1)
        if pu[-1] < 1: dedans = dedans * (1 - lisse(pu[-1] - .09, pu[-1], u + .05 * n1))
        k = np.maximum(0, d + force * (.074 * n1 + .034 * n2 + .040 * n3) * lisse(0, .03, d)); C = np.stack([np.interp(k, [r[0] for r in rampe], [lin(r[1])[j] for r in rampe]) for j in range(3)], -1)
        for (hexa, d0, d1, u0, u1, dens) in trainees:
            w = (d1 - d0) * .3 + .003; m = lisse(d0 - w, d0 + w, d) * (1 - lisse(d1 - w, d1 + w, d)) * lisse(u0 - .02, u0 + .07, u + .06 * n2) * (1 - lisse(u1 - .07, u1 + .02, u + .06 * n2)); g = lisse(.36, .62, m * dens * .74 + .55 * n1 + .35 * n2 + .22 * n3 * (d1 - d0 > .05)); g = (g * np.minimum(1, m * 2.2))[..., None]; C = C * (1 - .92 * g) + lin(hexa) * .92 * g
        C = C * (1 + .24 * n2 + .16 * n1)[..., None]; m = dedans[..., None]; im = im * (1 - m) + C * m; sol = np.maximum(sol, dedans)
    M = lambda x: x.reshape(90, SUR, 160, SUR, -1).mean((1, 3)); o = np.clip(M(np.clip(im, 0, 1)), 0, 1) ** (1 / 2.2); s = M(sol); g = o.mean(-1, keepdims=True); o = o + s * ((g - o) * .13 + .018); r = np.random.default_rng(21); n1, n3 = r.normal(size=(90, 160, 1)), r.normal(size=(90, 160, 3)); return np.clip(o * (1 + s * (.030 * n1 + .026 * n3)), 0, 1)
def _un(a): Image.fromarray((image(a[0]) * 255 + .5).astype(np.uint8)).save(a[1])
if __name__ == "__main__":
    d = pathlib.Path(sys.argv[1]); d.mkdir(parents=True, exist_ok=True)
    if "--image" in sys.argv: [_un((float(t), d / f"b-{t}.png")) for t in sys.argv[sys.argv.index("--image") + 1:]]
    else:
        tmp = d / ".b"; tmp.mkdir(exist_ok=True); n = 225
        with Pool(4) as p: p.map(_un, [(29.4 + i / 30, tmp / f"{i:04d}.png") for i in range(n)], chunksize=4)
        for k in range(0, n, 30):
            A = Image.new("RGB", (960, 450)); [A.paste(Image.open(tmp / f"{min(k + i, n - 1):04d}.png"), (i % 6 * 160, i // 6 * 90)) for i in range(30)]; A.save(d / f"b-{k // 30:02d}.webp", quality=93, method=6)
        [f.unlink() for f in tmp.iterdir()]; tmp.rmdir(); print("b", n, "images")
