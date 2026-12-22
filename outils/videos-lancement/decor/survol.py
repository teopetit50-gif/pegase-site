"""Survol 3D de collines, rendu directement à la résolution de la trame (une cellule = un pixel).

La référence 3 ne montre pas une image fixe tramée : c'est un vrai survol, vu à travers une grille fixe. Ici le relief est
un champ de hauteurs original (des crêtes placées dans le cadre, puis reprojetées dans l'espace), éclairé une fois,
puis parcouru par une caméra qui avance : la parallaxe est vraie. Une image par 1/30 s, 0,2 s de calcul chacune.

usage : python3 survol.py <scene> <dossier> [--image <t> [--plein]] [--de t0 --a t1]     t en secondes de la vidéo
"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
from multiprocessing import Pool

AR = 16 / 9
def lin(h): c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return c ** 2.2
def lisse(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
# côté d'une cellule à l'écran (px pour 1920 de large), relevé sur la référence ; la même table est dans kit/src/videos/omega-2/Trame.tsx
MAILLE = [(-3.2, 12.6), (-1.7, 12.54), (-1.2, 12.25), (-.7, 12.25), (-.2, 12.32), (0, 13.76), (.5, 14.02), (1, 14.3), (1.5, 14.59), (2, 14.83), (2.5, 15.0), (3, 15.1), (4, 15.22), (5, 15.32), (6, 15.46), (7, 15.62), (8, 15.75), (19, 12.8), (31.6, 12.76), (32, 12.66), (33, 12.64), (34, 12.65), (35, 12.69), (36, 12.84), (37, 13.0)]
def maille(t): return float(np.interp(t, *zip(*MAILLE)))
def bruit(forme, ech, graine, octaves=3, etire=(1, 1)):
    """bruit doux, 0..1 centré sur 0,5 ; ech = taille d'une tache en mailles de la carte, etire = étirement (y, x)"""
    r = np.random.default_rng(graine); s = np.zeros(forme, np.float32); t = 0
    for o in range(octaves):
        e = ech / 2 ** o; n = [max(4, int(f / (e * k)) + 4) for f, k in zip(forme, etire)]
        g = zoom(r.random(n).astype(np.float32), [(f + 2) / (m - 3) for f, m in zip(forme, n)], order=3)[:forme[0], :forme[1]]
        a = .5 ** o; s += a * g; t += a
    s /= t; return np.clip((s - .5) * 1.9 + .5, 0, 1)

class Monde:
    def __init__(m, s):
        m.s = s; m.pas = s.get("pas", .025) * (1.8 if "--essai" in sys.argv else 1); X, Y = s["etendue"]; m.x0 = -X; nx, ny = int(2 * X / m.pas), int(Y / m.pas); m.forme = (ny, nx)
        x = (np.arange(nx) * m.pas - X).astype(np.float32)[None]; y = (np.arange(ny) * m.pas).astype(np.float32)[:, None]
        c0 = s["camera"](s["t_ref"]); H = []; DY = []; S = []
        serp = (bruit(m.forme, 3.2 / m.pas, 5, 2) - .5) * s.get("serpente", .9)          # les crêtes ondulent
        for r in s["cretes"]:
            P = np.array(r["pts"], float); D = P[:, 2]; Xw = c0[0] + (P[:, 0] - .5) * D / s["f"]; Zw = c0[2] - (P[:, 1] - c0[3]) * D / (s["f"] * AR); Yw = c0[1] + D
            o = np.argsort(Xw); xs = np.linspace(-X, X, nx)
            cy = np.interp(xs, Xw[o], Yw[o]); cz = np.interp(xs, Xw[o], Zw[o]); k = r.get("lisse", .6) / m.pas
            cy = gaussian_filter(cy, k, mode="nearest").astype(np.float32); cz = gaussian_filter(cz, k, mode="nearest").astype(np.float32)
            dy = y - cy[None] + serp * min(1, D.mean() / 14); u = np.abs(dy); wa, pa = r.get("avant", (1.6, .5)); wr, pr = r.get("arriere", (1.2, .7))
            t = np.where(dy < 0, u / wa, u / wr); g = t * t / (1 + t); H.append(cz[None] - np.where(dy < 0, pa * wa, pr * wr) * g); DY.append(dy); S.append(x)
        H = np.stack(H); k = s.get("raideur", 5.); mx = H.max(0); m.quel = H.argmax(0)
        h = mx + np.log(np.exp(k * (H - mx)).sum(0)) / k; m.DY = np.take_along_axis(np.stack(DY), m.quel[None], 0)[0]; del H, DY
        # plis : de longues ondulations couchées dans le sens des crêtes, ce sont elles qui font les filets de lumière
        g0 = bruit(m.forme, 1.15 / m.pas, 31, 2, (1.0, 5.0)); iy = (m.DY * .85 + m.quel * 7.3 + 60) / m.pas % (2 * ny - 2); iy = np.where(iy > ny - 1, 2 * ny - 2 - iy, iy); pli = map_coordinates(g0, [iy, np.broadcast_to(np.arange(nx)[None], m.forme)], order=1); pli = gaussian_filter(pli, .10 / m.pas); fp = np.array([r.get("plis", 1.) for r in s["cretes"]], np.float32)[m.quel]; h += (pli - .5) * s.get("plis", .16) * gaussian_filter(fp, .25 / m.pas) * lisse(1, 6, y) * (1 + y / 30)
        touffe = bruit(m.forme, .11 / m.pas, 8, 2, (1.7, 1)); m.lisse = h.copy(); h = h + (touffe - .5) * s.get("touffes", .05); m.h = h.astype(np.float32); m.pli = pli; m.x = x; m.y = y
        # lumière : soleil rasant, ombres portées, creux et bosses
        gy, gx = np.gradient(m.lisse, m.pas); gy2, gx2 = np.gradient(h, m.pas); gx = .72 * gx + .28 * gx2; gy = .72 * gy + .28 * gy2
        L = np.array(s["soleil"], float); L /= np.linalg.norm(L); n = np.sqrt(gx ** 2 + gy ** 2 + 1); lam = (-gx * L[0] - gy * L[1] + L[2]) / n
        ombre = np.zeros(m.forme, np.float32); pas_px = 3
        for i in range(1, 90):
            d = i * pas_px * (1 + i / 45); dx, dyy = L[0] / np.hypot(L[0], L[1]) * d, L[1] / np.hypot(L[0], L[1]) * d; up = d * m.pas * L[2] / np.hypot(L[0], L[1])
            iy = np.clip(np.arange(ny) + int(round(dyy)), 0, ny - 1); ix = np.clip(np.arange(nx) + int(round(dx)), 0, nx - 1)
            np.maximum(ombre, np.clip((m.lisse[np.ix_(iy, ix)] - m.lisse - up) / (.05 + d * m.pas * .05), 0, 1), out=ombre)
        m.sol = np.clip(lam, 0, 1) * (1 - s.get("ombres", .85) * ombre); m.creux = np.clip((m.lisse - gaussian_filter(m.lisse, 1.1 / m.pas)) / .32, -1, 1); m.fin = np.clip((m.lisse - gaussian_filter(m.lisse, .32 / m.pas)) / .05, -1, 1)
        m.grain = bruit(m.forme, .06 / m.pas, 77, 2); m.tache = bruit(m.forme, .95 / m.pas, 12, 3, (2.6, 1.15)); m.semis = np.random.default_rng(3).random(m.forme).astype(np.float32); m.semis = gaussian_filter(m.semis, (1.3, .8)); m.semis = (m.semis - m.semis.mean()) / m.semis.std()
        fin = np.random.default_rng(9).random(m.forme).astype(np.float32); gros = zoom(np.random.default_rng(10).random([n // 6 + 2 for n in m.forme]).astype(np.float32), 6, order=1)[:ny, :nx]
        m.brin = .5 * (fin - .5) + 1.1 * (gros - .5) * lisse(8, 26, y)          # brins : une maille devant, une touffe au loin
        alb = s["couleur"](m) * (1 + s.get("brins", .5) * m.brin[..., None]); m.C = np.clip(alb, 0, 4).astype(np.float32)
    def image(m, t, w=160, sur=4):
        s = dict(m.s); cx, cy, cz, vh = s["camera"](t); W = w * sur; Ht = int(round(w / AR)) * sur; z0 = 1 if "--plein" in sys.argv else 1920 / (w * maille(t)); s["f"] = s["f"] * z0; vh = .5 + (vh - .5) * z0      # la trame déborde du cadre : on élargit d'autant le champ
        u = (np.arange(W) + .5) / W; yk = np.geomspace(s.get("pres", 1.2), s["etendue"][1] - cy - .5, 1500)
        PX = (cx + (u[None] - .5) / s["f"] * yk[:, None] - m.x0) / m.pas; PY = np.repeat(((cy + yk) / m.pas)[:, None], W, 1)
        z = map_coordinates(m.h, [PY, PX], order=1, mode="nearest"); v = (vh + s["f"] * AR * (cz - z) / yk[:, None]) * Ht
        env = np.minimum.accumulate(v, 0); im = np.zeros((Ht, W, 3), np.float32); ciel = np.ones((Ht, W), bool); rows = np.arange(Ht) + .5; KK = np.zeros((Ht, W)); 
        for c in range(W):
            k = np.searchsorted(-env[:, c], -rows, side="left"); ok = k < len(yk); ciel[:, c] = ~ok; k = np.minimum(k, len(yk) - 1); k0 = np.maximum(k - 1, 0)
            a, b = env[k0, c], env[k, c]; f = np.where(a - b > 1e-6, (a - rows) / np.maximum(a - b, 1e-6), 1); KK[:, c] = k0 + np.clip(f, 0, 1) * (k - k0)
        yy = np.interp(KK, np.arange(len(yk)), yk); px = (cx + (u[None] - .5) / s["f"] * yy - m.x0) / m.pas; py = (cy + yy) / m.pas
        for i in range(3): im[..., i] = map_coordinates(m.C[..., i], [py, px], order=1, mode="nearest")
        br = (1 - np.exp(-yy / s.get("brume", 60)))[..., None]; im = im * (1 - br) + s["couleur_brume"] * br
        V, U = np.mgrid[0:Ht, 0:W]; cl = s["ciel"](.5 + ((U + .5) / W - .5) / z0, .5 + ((V + .5) / Ht - .5) / z0, t); im = np.where(ciel[..., None], cl, im)
        R = lambda a: a.reshape(Ht // sur, sur, w, sur, -1).mean((1, 3)); sol = 1 - R(ciel.astype(np.float32)); o = R(np.clip(im, 0, 1)) ** (1 / 2.2)
        # la trame de la référence n'est pas lisse : chaque cellule tire un peu plus clair, plus sombre ou plus coloré que sa voisine
        r = np.random.default_rng(21); n1 = r.normal(size=(Ht // sur, w, 1)); n3 = r.normal(size=(Ht // sur, w, 3)); g = o.mean(-1, keepdims=True); f = g + (o - g) * (1 + s.get("sature", .06) * sol); f = .42 + (f - .42) * (1 + s.get("contraste", .05) * sol)
        return np.clip(f * (1 + sol * s.get("semis", .62) * (.075 * n1 + .055 * n3)), 0, 1)

def bezier_ciel(rangs):
    vs = [r[0] for r in rangs]; C = np.array([[lin(h) for h in r[1]] for r in rangs])
    def f(U, V):
        n = C.shape[1]; k = np.clip(U * (n - 1), 0, n - 1.001); i = k.astype(int); a = (k - i)[..., None]; out = 0
        lignes = [C[j][i] * (1 - a) + C[j][i + 1] * a for j in range(len(vs))]; o = lignes[0]
        for j in range(1, len(vs)): q = np.clip((V - vs[j - 1]) / (vs[j] - vs[j - 1]), 0, 1)[..., None]; o = np.where((V >= vs[j - 1])[..., None], lignes[j - 1] * (1 - q) + lignes[j] * q, o)
        return o
    return f

exec((pathlib.Path(__file__).parent / "survol_scenes.py").read_text())

_M = None
def _un(a):
    t, chemin = a; Image.fromarray((np.clip(_M.image(t, _M.s.get("cellules", 160)), 0, 1) * 255 + .5).astype(np.uint8)).save(chemin)
if __name__ == "__main__":
    nom, dossier = sys.argv[1:3]; d = pathlib.Path(dossier); d.mkdir(parents=True, exist_ok=True); arg = lambda k, x: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else x
    _M = Monde(SCENES[nom])
    if "--image" in sys.argv: [_un((float(t), d / f"{nom}-{t}.png")) for t in sys.argv[sys.argv.index("--image") + 1:] if t[:2] != "--"]
    else:      # planches de 30 images (6 x 5), une par seconde de décor : <scene>-<seconde>.webp dans le dossier
        t0, t1 = arg("--de", 0), arg("--a", 1); n = int(round((t1 - t0) * 30)); tmp = d / f".{nom}"; tmp.mkdir(exist_ok=True)
        with Pool(4) as p: p.map(_un, [(t0 + i / 30, tmp / f"{i:04d}.png") for i in range(n)], chunksize=4)
        for k in range(0, n, 30):
            A = Image.new("RGB", (960, 450))
            for i in range(30): A.paste(Image.open(tmp / f"{min(k + i, n - 1):04d}.png"), (i % 6 * 160, i // 6 * 90))
            A.save(d / f"{nom}-{k // 30:02d}.webp", quality=93, method=6)
        for f in tmp.iterdir(): f.unlink()
        tmp.rmdir(); print(nom, n, "images")
