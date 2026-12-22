"""Étalonnage des images de bloc.py : exposition, épaule douce dans les hautes lumières, sRGB. usage : python3 -I bloc-etalonne.py <dossier> [n…]"""
import sys, pathlib
import cv2, numpy as np
D = pathlib.Path(sys.argv[1]); EXPO = {}
def neutre(x, s=.76, d=.15):   # les teintes restent justes, seules les hautes lumières se tassent
    x = np.maximum(x, 0); m = x.min(-1, keepdims=True); x = x - np.where(m < .08, m - 6.25 * m * m, .04); p = x.max(-1, keepdims=True); k = 1 - s; np_ = np.where(p < s, p, 1 - k * k / np.maximum(p + k - s, 1e-3)); y = x * np_ / np.maximum(p, 1e-6); g = 1 - 1 / (d * (p - np_) + 1); return np.where(p < s, x, y * (1 - g) + np_ * g)
for n in [int(a) for a in sys.argv[2:]] or range(1, 7):
    f = D / f"cadre-{n}.npy"
    if not f.exists(): continue
    a = np.load(f).astype(np.float32); a = cv2.resize(a, (1920, 1080), interpolation=cv2.INTER_AREA) if a.shape[1] > 1920 else a; a = a * EXPO.get(n, 1.); a = np.clip(neutre(a), 0, 1); a = np.where(a <= .0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - .055); a = a * 255 + np.random.default_rng(1).uniform(-.5, .5, a.shape); cv2.imwrite(str(D / f"cadre-{n}.png"), a.clip(0, 255).astype(np.uint8)[..., ::-1]); print(n, "médiane", np.median(a, (0, 1)).round())
