"""Sol « matin » : la butte du décor « calme », plus petite dans le cadre, avec le mobilier de mobilier.py, + sa version très floue (ciel compris).
usage : python3 matin.py <dossier decor du kit>      écran = image * .944 + (-172.8, -97.2), comme pour <Paysage>"""
import sys, pathlib
import numpy as np, cv2
from PIL import Image, ImageFilter
d = pathlib.Path(sys.argv[1]); K, OX, OY = .944, -172.8, -97.2
S = np.asarray(Image.open(d / "calme-sol.webp").convert("RGBA")).astype(np.float32) / 255; S[..., :3] *= S[..., 3:]
e, ax, ay, tx, ty = .80, 1000, 1045, -8, -34                                  # échelle autour de (ax, ay) à l'écran, puis décalage
yy, xx = np.mgrid[0:1350, 0:2400].astype(np.float32); sx, sy = xx * K + OX, yy * K + OY
u = ((sx - tx - ax) / e + ax - OX) / K; v = ((sy - ty - ay) / e + ay - OY) / K
P = cv2.GaussianBlur(S, (0, 0), .45); S = cv2.remap(P, u.astype(np.float32), v.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).clip(0, 1)
a = S[..., 3:]; c = np.where(a > .01, S[..., :3] / np.maximum(a, .01), 0).clip(0, 1); 
haut = np.array([np.argmax(a[:, x, 0] > .5) for x in range(2400)], np.float32)
# le mobilier d'origine est retiré : la crête est relue de part et d'autre, puis le mobilier calculé (mobilier.py) passe derrière l'herbe
X = np.arange(2400); vert = (c[..., 1] > c[..., 0] * .93) & (c[..., 1] > c[..., 2] * 1.5) & (c[..., 1] > .17); loin = (haut > 1130) & (haut < 1349)
co = np.polyfit(X[loin] / 1200 - 1, haut[loin], 8); crete = np.polyval(co, X / 1200 - 1)
ote = (yy < crete[None] - 7) | ((yy < crete[None] + 9) & (cv2.blur(vert.astype(np.float32), (5, 5)) < .55)); a = a * (1 - ote[..., None])
hs = np.array([np.median(haut[max(0, x - 18):x + 19]) for x in range(2400)]); vise = crete + np.interp(X, [978, 1187], [hs[978] - crete[978], hs[1187] - crete[1187]])
for x in range(980, 1185):                                                    # sous l'ancienne table : la frange d'herbe est reprise juste à gauche, le long de la crête
    x2 = x - 192; y1, y2 = int(round(vise[x])) - 26, int(round(hs[x2])) - 26; g_ = min(1, (x - 979) / 12, (1185 - x) / 12); f = np.clip((48 - np.arange(48)) / 16, 0, 1)[:, None] * g_
    c[y1:y1 + 48, x] = c[y1:y1 + 48, x] * (1 - f) + c[y2:y2 + 48, x2] * f; a[y1:y1 + 48, x] = a[y1:y1 + 48, x] * (1 - f) + a[y2:y2 + 48, x2] * f
kx = (np.arange(2400) * K + OX)[None, :, None]; m3 = lambda *v: np.stack([np.interp(kx[..., 0], [560, 750, 950, 1200, 1350], q) for q in v], -1); k_ = np.array([.83, .745, .80], np.float32)
c = np.clip(c * k_ * m3([1.22, 1.2, .92, .70, .44], [1.30, 1.28, 1.08, .86, .70], [1.2, 1.2, 1.1, 1, .8]) + m3([.01] * 5, [.01] * 5, [.11, .10, .085, .065, .04]), 0, 1)
from mobilier import rendre
M = rendre(720, 300, 176, 505, 150, 268, aa=4, env=6); y0, x0 = int(crete[1235:1465].mean()) - 262, 880
F = np.zeros((1350, 2400, 4), np.float32); F[y0:y0 + 300, x0:x0 + 720] = M[..., [0, 1, 2, 3]]; F[..., :3] *= F[..., 3:]
c = (c * a + F[..., :3] * (1 - a)) / np.maximum(a + F[..., 3:] * (1 - a), 1e-4); a = a + F[..., 3:] * (1 - a)
sol = Image.fromarray((np.dstack([c.clip(0, 1), a[..., 0]]) * 255).astype(np.uint8), "RGBA"); sol.save(d / "matin-sol.webp", quality=92, method=5)
im = Image.open(d / "calme-ciel.webp").convert("RGBA"); im.save("/tmp/matin-ciel.png"); im.alpha_composite(sol)
g = np.random.default_rng(3).normal(0, .8, (675, 1200, 1))
for k, r in ((1, 9), (2, 17)):
    b = np.asarray(im.convert("RGB").filter(ImageFilter.GaussianBlur(r)).resize((1200, 675), Image.LANCZOS)).astype(np.float32)
    Image.fromarray((b + g).clip(0, 255).astype(np.uint8)).save(d / f"matin-flou{k}.webp", quality=95, method=5)
if len(sys.argv) > 2: im.convert("RGB").crop((183, 103, 183 + 2034, 103 + 1144)).resize((1920, 1080)).save(sys.argv[2])
