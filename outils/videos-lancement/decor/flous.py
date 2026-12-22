"""Versions déjà floutées d'un paysage (ciel + sol à plat, demi-taille) : le rendu n'a plus à calculer un grand flou à chaque image.
usage : python3 flous.py <dossier decor du kit> <nom> …      → <nom>-flou1.webp (doux), <nom>-flou2.webp (fond de démonstration)"""
import sys, pathlib
from PIL import Image, ImageFilter
d = pathlib.Path(sys.argv[1])
for nom in sys.argv[2:]:
    ciel = d / f"{nom}-ciel-trame.webp"; ciel = ciel if nom == "film" else d / f"{nom}-ciel.webp"      # « film » : la trame, floutée, donne les bonnes teintes moyennes
    im = Image.open(ciel).convert("RGBA"); im.alpha_composite(Image.open(d / f"{nom}-sol.webp").convert("RGBA")); im = im.convert("RGB")
    for k, r in ((1, 11), (2, 30)): im.filter(ImageFilter.GaussianBlur(r)).resize((1200, 675), Image.LANCZOS).save(d / f"{nom}-flou{k}.webp", quality=92, method=5)
# nuages seuls, doux, qui se dissolvent vers le bas : ils descendent dans le dernier plan (« film » uniquement)
if "film" in sys.argv[2:]:
    import numpy as np
    from scipy.ndimage import gaussian_filter as G
    im = Image.open(d / "film-ciel.webp").convert("RGB").crop((183, 103, 183 + 2034, 103 + 1144)).resize((1920, 1080), Image.LANCZOS).filter(ImageFilter.GaussianBlur(2.6)); a = np.asarray(im).astype(np.float32) / 255
    n = np.random.default_rng(3).standard_normal((270, 480)); b = G(n, 34); b = b / b.std() * .7 + (lambda q: q / q.std())(G(n, 12)) * .3; b = np.asarray(Image.fromarray(b.astype(np.float32)).resize((1920, 1080), Image.BICUBIC))
    y = np.arange(1080)[:, None] / 1080; t = np.clip((.80 - y + .055 * b) / .34, 0, 1); t = t * t * (3 - 2 * t); h = np.clip((y + .02 * b) / .10 + .35, 0, 1)
    Image.fromarray((np.dstack([a, t * h]) * 255 + .5).astype(np.uint8), "RGBA").save(d / "film-nues.webp", quality=90, method=5)
