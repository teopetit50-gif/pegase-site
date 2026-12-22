"""Versions déjà floutées d'un paysage (ciel + sol à plat, demi-taille) : le rendu n'a plus à calculer un grand flou à chaque image.
usage : python3 flous.py <dossier decor du kit> <nom> …      → <nom>-flou1.webp (doux), <nom>-flou2.webp (fond de démonstration)"""
import sys, pathlib
from PIL import Image, ImageFilter
d = pathlib.Path(sys.argv[1])
for nom in sys.argv[2:]:
    ciel = d / f"{nom}-ciel-trame.webp"; ciel = ciel if nom == "film" else d / f"{nom}-ciel.webp"      # « film » : la trame, floutée, donne les bonnes teintes moyennes
    im = Image.open(ciel).convert("RGBA"); im.alpha_composite(Image.open(d / f"{nom}-sol.webp").convert("RGBA")); im = im.convert("RGB")
    if nom == "film": g = im.convert("L").convert("RGB"); im = Image.blend(Image.blend(im, g, .15), Image.new("RGB", im.size, "#ffffff"), .07)      # fond de démonstration : un peu voilé, moins saturé que le paysage net
    for k, r in ((1, 11), (2, 30)): im.filter(ImageFilter.GaussianBlur(r)).resize((1200, 675), Image.LANCZOS).save(d / f"{nom}-flou{k}.webp", quality=92, method=5)
