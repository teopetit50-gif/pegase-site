"""Sol « matin » : la butte au fauteuil du décor « calme », plus petite dans le cadre et réchauffée, + sa version très floue (ciel compris).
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
a = S[..., 3:]; c = np.where(a > .01, S[..., :3] / np.maximum(a, .01), 0).clip(0, 1); l = c @ np.array([.3, .59, .11], np.float32)
sat = c.max(-1) - c.min(-1); bl = np.clip((l - .42) / .3, 0, 1) * (sat < .2)                    # fauteuil blanc : crème, moins éclatant
c = c * (1 - bl[..., None]) + np.clip((c - .5) * 1.28 + .53, 0, 1) * np.array([1.0, .98, .94], np.float32) * bl[..., None]
br = np.clip((.36 - l) / .2, 0, 1) * (c[..., 0] >= c[..., 1] * .98); c = c * (1 + br[..., None] * np.array([1.7, 1.25, .95], np.float32))   # table : bois plus chaud
v_ = np.clip((c[..., 1] - c[..., 2]) * 5, 0, 1) * (c[..., 1] > c[..., 0] * .95); c = c * (1 - v_[..., None]) + (c * np.array([.98, .86, .92], np.float32) * .86) * v_[..., None]
sol = Image.fromarray((np.dstack([c.clip(0, 1), a[..., 0]]) * 255).astype(np.uint8), "RGBA"); sol.save(d / "matin-sol.webp", quality=92, method=5)
im = Image.open(d / "calme-ciel.webp").convert("RGBA"); im.save("/tmp/matin-ciel.png"); im.alpha_composite(sol)
g = np.random.default_rng(3).normal(0, .8, (675, 1200, 1))
for k, r in ((1, 9), (2, 17)):
    b = np.asarray(im.convert("RGB").filter(ImageFilter.GaussianBlur(r)).resize((1200, 675), Image.LANCZOS)).astype(np.float32)
    Image.fromarray((b + g).clip(0, 255).astype(np.uint8)).save(d / f"matin-flou{k}.webp", quality=95, method=5)
if len(sys.argv) > 2: im.convert("RGB").crop((183, 103, 183 + 2034, 103 + 1144)).resize((1920, 1080)).save(sys.argv[2])
