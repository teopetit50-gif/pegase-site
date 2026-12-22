"""Les heures du décor « bureau » : ciels redressés depuis les panoramas CC0 (8k), bureau.py additionné en lumière linéaire, étalonnage. Sort des webp dans le kit.
usage : OBJETS=<dossier> python3 heures.py <dossier des passes> <dossier decor du kit> [largeur, 960 = brouillon]"""
import sys, os, pathlib
import cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
P, K = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); L = int(sys.argv[3]) if len(sys.argv) > 3 else 0; O = pathlib.Path(os.environ.get("OBJETS", "objets"))
ton = lambda x: np.clip((lambda x: (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14))(np.maximum(x, 0)), 0, 1) ** (1 / 2.2)
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
def redresse(im, cap, site, champ, W, H):
    f = W / 2 / np.tan(np.radians(champ / 2)); x, y = np.meshgrid(np.arange(W, dtype=np.float32) - W / 2, H / 2 - np.arange(H, dtype=np.float32)); p = np.radians(site)
    d = np.stack([x / f, np.cos(p) - y / f * np.sin(p), np.sin(p) + y / f * np.cos(p)], -1); d /= np.linalg.norm(d, axis=-1, keepdims=True); h, w = im.shape[:2]
    u = ((np.arctan2(d[..., 0], d[..., 1]) + np.radians(cap)) / (2 * np.pi) + .5) % 1 * w; v = (.5 - np.arcsin(d[..., 2]) / np.pi) * h
    return cv2.remap(im, u.astype(np.float32), v.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_WRAP)[..., ::-1]
def grade(a, sat=1., teinte=None, k=0., noir=0., gamma=1.):
    g = a @ np.array([.3, .59, .11], np.float32); a = g[..., None] + (a - g[..., None]) * sat; a = np.clip(a, 0, 1) ** gamma
    if teinte is not None: a = a * (1 - k) + hexa(teinte) * (.35 + .95 * g[..., None]) * k
    return np.clip(noir + a * (1 - noir), 0, 1)
# ciel : fichier, cap, site, champ, exposition (médiane visée), étalonnage · sol : exposition, gain rouge/vert/bleu, étalonnage · lampe : gain
H = {
    "soir": dict(ciel=("qwantani_dusk_2_puresky", 26, 15.5, 74, .31, dict(sat=1.36)), sol=(1.42, (1.12, .97, .88), dict(sat=1.06, teinte="#e0a58c", k=.10)), lampe=.62),
    "nuit": dict(ciel=("qwantani_moonrise_puresky", 185, 16, 74, .17, dict(sat=1.05, teinte="#3f7fae", k=.22)), sol=(.52, (.66, .90, 1.16), dict(sat=.80, teinte="#3f7a9c", k=.24)), lampe=.8),
    "aube": dict(ciel=("kloppenheim_06_puresky", 48, 15.5, 74, .50, dict(sat=1.05, teinte="#f0dcbc", k=.12)), sol=(1.75, (1.10, 1, .88), dict(sat=.84, teinte="#b7ad84", k=.08)), lampe=0),
    "jour": dict(ciel=("kloofendal_48d_partly_cloudy_puresky", 215, 20, 74, .43, dict(sat=1.08, teinte="#5aa3d6", k=.22)), sol=(1.02, (1.05, 1, .97), dict(sat=.86)), lampe=0),
}
ajoute = lambda fini, lum: 1 - (1 - fini) * (1 - ton(lum))      # la lampe s'ajoute après l'étalonnage : elle garde sa couleur chaude, même la nuit
def ecrire(nom, a, q=90): cv2.imwrite(str(K / nom), (np.clip(a, 0, 1) * 255 + np.random.default_rng(1).uniform(-.5, .5, a.shape)).clip(0, 255).astype(np.uint8)[..., [2, 1, 0, 3][:a.shape[-1]]], [cv2.IMWRITE_WEBP_QUALITY, q])
def ciel(h):
    f, cap, site, champ, med, g = H[h]["ciel"]; W = L or 2560; im = cv2.imread(str(O / "8k" / f"{f}.hdr"), -1); im = np.minimum(im, np.percentile(im, 99.9) * 1.5) if h == "nuit" else im
    a = np.maximum(redresse(im, cap, site, champ, W, W * 9 // 16), 0); a = np.minimum(a, cv2.medianBlur(a, 5) * 1.05) if h == "soir" else a; a = np.where(a < cv2.medianBlur(a, 5) * .8, cv2.medianBlur(a, 5), a) if h == "nuit" else a; a = a / np.percentile(a @ np.array([.3, .59, .11], np.float32), 50) * med; a = grade(ton(a), **g); ecrire(f"bureau-ciel-{h}.webp", a); return a
def passe(n): f = P / f"{n}.npy"; return np.load(f).astype(np.float32) if f.exists() else None
def sol(cam, h):
    e, rgb, g = H[h]["sol"]; b = passe(f"{cam}-{h}")
    if b is None: return
    al = b[..., 3:]; base = b[..., :3] * np.array(rgb, np.float32) * e; fini = lambda x: np.concatenate([x, al], -1)
    jour = grade(ton(base / np.maximum(al, .02)), **g); S = {"": jour}; la, ec = (None if x is None else x if x.shape == b.shape else cv2.resize(x, b.shape[1::-1], interpolation=cv2.INTER_AREA) for x in (passe(f"{cam}-lampe"), passe(f"{cam}-ecran")))
    if la is not None and H[h]["lampe"]: S["-lampe"] = ajoute(jour, la[..., :3] / np.maximum(al, .02) * H[h]["lampe"])
    if ec is not None and h == "nuit": S["-ecran"] = ajoute(jour, ec[..., :3] / np.maximum(al, .02) * .9)
    for k, x in S.items():
        a = fini(x)
        if L and a.shape[1] > L: a = cv2.resize(a, (L, L * 9 // 16), interpolation=cv2.INTER_AREA)
        ecrire(f"bureau-{cam}-{h}{k}.webp", a, 88)
def flou(h):
    """Le même cadre, très flou : l'arrière des cartes. Calculé une fois, jamais par le navigateur."""
    c, g = (cv2.imread(str(K / n), -1).astype(np.float32) for n in (f"bureau-ciel-{h}.webp", f"bureau-A-{h}.webp")); g = cv2.resize(g, c.shape[1::-1], interpolation=cv2.INTER_AREA); a = g[..., 3:] / 255
    x = cv2.resize(c * (1 - a) + g[..., :3] * a, (960, 540), interpolation=cv2.INTER_AREA); x = cv2.GaussianBlur(cv2.copyMakeBorder(x, 80, 80, 80, 80, cv2.BORDER_REPLICATE), (0, 0), 17)[80:-80, 80:-80]; ecrire(f"bureau-flou-{h}.webp", x[..., ::-1] / 255, 92)
if __name__ == "__main__":
    with ThreadPoolExecutor(3) as x: list(x.map(ciel, H)); list(x.map(lambda t: sol(*t), [(c, h) for c in "AB" for h in H]))
    list(map(flou, H))
