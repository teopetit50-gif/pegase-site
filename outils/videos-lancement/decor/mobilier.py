"""Le fauteuil à lattes et la petite table du décor « matin », calculés par lancer de rayons sur des planches (numpy seul) :
soleil bas à gauche, ombres portées douces, lumière du ciel et reflet de l'herbe. Renvoie une image RGBA à poser derrière l'herbe.
essai : python3 mobilier.py <aperçu.jpg>"""
import numpy as np
f32 = np.float32
def rot(rx=0, ry=0, rz=0):
    a, b, c = np.radians([rx, ry, rz]); ca, sa, cb, sb, cc, sc = np.cos(a), np.sin(a), np.cos(b), np.sin(b), np.cos(c), np.sin(c)
    return np.array([[cc, -sc, 0], [sc, cc, 0], [0, 0, 1]]) @ np.array([[cb, 0, sb], [0, 1, 0], [-sb, 0, cb]]) @ np.array([[1, 0, 0], [0, ca, -sa], [0, sa, ca]])
P = []                                                           # planches : centre, demi-tailles, rotation, couleur
def groupe(x, y, z, rz, e, planches):
    G = rot(0, 0, rz)
    for (c, t, r, col) in planches: P.append((G @ np.array(c) * e + [x, y, z], np.array(t) * e / 2, G @ r, col))
def barre(a, b, l, p, col, haut=(0, 1, 0)):
    """Planche tendue de a à b, largeur l selon l'axe x du meuble, épaisseur p."""
    a, b = np.array(a, float), np.array(b, float); w = b - a; L = np.linalg.norm(w); w /= L; u = np.array([1., 0, 0]); u = u - w * (u @ w); u /= np.linalg.norm(u); v = np.cross(w, u)
    return ((a + b) / 2, (l, p, L), np.stack([u, v, w], 1), col)
BL, BO = (.80, .77, .72), (.40, .30, .215)
def fauteuil():
    q = []; inc = 15.5; ci, si = np.cos(np.radians(inc)), np.sin(np.radians(inc))
    for s in (-1, 1):
        x = s * .315
        q += [barre((x, .40, 0), (x, .335, .605), .050, .052, BL), barre((x, -.40, 0), (x, -.27, .36), .048, .055, BL)]      # pieds
        q.append(barre((x, -.215, .27), (x, -.215 - .80 * si, .27 + .80 * ci), .044, .062, BL))                                 # montants du dossier
        q.append(barre((x, .385, .625), (x, -.33, .60), .066, .030, BL)); q.append(barre((x, .36, .352), (x, -.27, .285), .034, .075, BL))   # accoudoirs, longerons
    q.append(barre((0, .37, .372), (0, -.235, .305), .60, .050, BL))                                                             # assise
    n = 9
    for k in range(n):                                               # lattes légèrement creusées : cinq facettes chacune
        h = .10 + (k + .5) * .69 / n; y0, z0 = -.205 - h * si, .27 + h * ci
        for dx, r, dy in ((-.236, -9, .004), (-.12, -4.5, -.009), (0, 0, -.0135), (.12, 4.5, -.009), (.236, 9, .004)): q.append(((dx, y0 + dy, z0), (.128, .016, .064), rot(inc + 5, 0, r), BL))
    return q
def table():
    q = [((0, 0, .425), (.86, .62, .034), np.eye(3), BO)]
    for s in (-1, 1):
        q.append(((0, s * .255, .385), (.74, .022, .055), np.eye(3), BO)); q.append(((s * .365, 0, .385), (.022, .50, .055), np.eye(3), BO))
        for r in (-1, 1): q.append(barre((s * .395, r * .275, 0), (s * .355, r * .245, .41), .040, .040, BO))
    return q
def rendre(W, H, ech, cx_f, cx_t, sol, aa=5, env=6, graine=2):
    """W×H pixels ; ech = pixels par mètre ; cx_* = abscisse du meuble ; sol = ordonnée des pieds."""
    P.clear(); D = 9.0; x0 = (cx_f + cx_t) / 2
    groupe((cx_f - x0) / ech, 0, 0, 148, 1, fauteuil()); groupe((cx_t - x0) / ech, .15, 0, 57, .92, table())
    C = np.array([p[0] for p in P], f32); T = np.array([p[1] for p in P], f32); R = np.array([p[2] for p in P], f32); col = np.array([p[3] for p in P], f32)
    g = np.random.default_rng(graine); o0 = np.array([0, -D, .18], f32)
    ys, xs = np.mgrid[0:H * aa, 0:W * aa]; px = (xs + .5) / aa; py = (ys + .5) / aa
    d = np.stack([(px - x0) / ech, np.full(px.shape, D), (sol - py) / ech - .18], -1).reshape(-1, 3).astype(f32); d /= np.linalg.norm(d, axis=1, keepdims=True)
    def tir(o, d, tout=True):
        n = len(d); t = np.full(n, 1e9, f32); q = np.full(n, -1, np.int32); ax = np.zeros(n, np.int8); sg = np.zeros(n, f32)
        for k in range(len(C)):
            a = (o - C[k]) @ R[k]; b = d @ R[k]; b = np.where(np.abs(b) < 1e-7, 1e-7, b); i = 1 / b; m = np.abs(i) * T[k]; c = -a * i; n1 = c - m; tn = n1.max(1); tf = (c + m).min(1)
            h = (tn < tf) & (tn > 1e-4) & (tn < t); t[h] = tn[h]; q[h] = k
            if tout: ax[h] = n1[h].argmax(1); sg[h] = -np.sign(b[h, ax[h]])
        return t, q, ax, sg
    out = np.zeros((len(d), 4), f32); par = 400000
    S = np.array([-.60, -.66, .46], f32); S /= np.linalg.norm(S); U = np.cross(S, [0, 0, 1]); U /= np.linalg.norm(U); V = np.cross(S, U)
    for z in range(0, len(d), par):
        dd = d[z:z + par]; t, q, ax, sg = tir(o0[None], dd); h = np.nonzero(q >= 0)[0]
        if not len(h): continue
        k = q[h]; N = R[k][np.arange(len(h)), :, ax[h]] * sg[h, None]; p = o0 + dd[h] * t[h, None] + N * 1.5e-3; r = g.uniform(-1, 1, (2, len(h), 1)).astype(f32) * .028
        s = S + U * r[0] + V * r[1]; nl = np.clip((N * S).sum(1), 0, 1); vu = tir(p, s.astype(f32), False)[1] < 0
        L = (nl * vu)[:, None] * np.array([1.36, 1.20, .97], f32)
        for _ in range(env):
            w = g.standard_normal((len(h), 3)).astype(f32); w /= np.linalg.norm(w, axis=1, keepdims=True); w = w + N * 1.001; w /= np.linalg.norm(w, axis=1, keepdims=True)
            lib = tir(p, w, False)[1] < 0; haut = np.clip(w[:, 2:] * 1.6 + .5, 0, 1)
            L += np.where(lib[:, None], np.array([.050, .066, .024], f32) * (1 - haut) + np.array([.215, .335, .42], f32) * haut, .016) / env * .92
        # veinage léger du bois et de la peinture
        l = ((p - C[k])[:, None] @ R[k])[:, 0]; v = 1 + .05 * np.sin(l[:, 2] * 9 + l[:, 0] * 260 + k) * (col[k][:, 0] < .5)
        out[z + h, :3] = L * col[k] * v[:, None]; out[z + h, 3] = 1
    a = out.reshape(H, aa, W, aa, 4).mean((1, 3)); c = a[..., :3] / np.maximum(a[..., 3:], 1e-4); c = c / (1 + c * .22); return np.dstack([np.clip(c, 0, 1) ** (1 / 2.2), a[..., 3]])
if __name__ == "__main__":
    import sys, time; from PIL import Image
    t = time.time(); a = rendre(760, 300, 172, 545, 215, 262, aa=3, env=4); f = np.array([112, 160, 177]) / 255; b = a[..., :3] * a[..., 3:] + f * (1 - a[..., 3:])
    Image.fromarray((b * 255).astype(np.uint8)).resize((1520, 600), Image.LANCZOS).save(sys.argv[1]); print(round(time.time() - t, 1), "s")
