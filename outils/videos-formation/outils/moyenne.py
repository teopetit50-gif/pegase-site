"""moyenne.py <sous-images> <net> <a> <b> <S> : chaque image qui bouge devient la moyenne (en lumière linéaire) de ses sous-images."""
import sys, os, re
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import numpy as np
d, net, a, b, S = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:6]); F = {int(re.sub(r"\D", "", f)): f for f in os.listdir(d)}; N = {int(re.sub(r"\D", "", f)): f for f in os.listdir(net)}
G = ((np.arange(256) / 255) ** 2.0 * 65535 / S).astype(np.float32)
def f(n):
    s = None
    for k in range(S):
        x = G[np.asarray(Image.open(os.path.join(d, F[n * S + k])).convert("RGB"))]; s = x if s is None else s + x
    Image.fromarray((np.sqrt(np.clip(s / 65535, 0, 1)) * 255 + 0.5).astype(np.uint8)).save(os.path.join(net, N[n]), quality=97, subsampling=0)
with ThreadPoolExecutor(4) as ex: list(ex.map(f, range(a, b + 1)))
