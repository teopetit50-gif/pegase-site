"""Ce qui est posé doit être immobile, au pixel. Règle 2 de REGLES.md.

   python3 -I repos.py <dossier d'images> <plans.json>

   Les images : le brouillon rendu en suite d'images (`npx remotion render … --sequence --image-format=jpeg --scale=0.5`).
   plans.json : [["nom", de, à, [x0, y0, x1, y1]], …], de et à en base 30, la zone en 1280 × 720 (sans ce qui travaille : une frappe, un curseur).
   Modèle : repos-travail.json. """
import glob, json, re, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image

F = {int(re.findall(r"(\d+)\.jp", f)[-1]): f for f in glob.glob(sys.argv[1] + "/**/*.jp*g", recursive=True)}
lit = lambda f: np.asarray(Image.open(f).convert("L"), np.int16)
faux = 0
for nom, a, b, z in json.load(open(sys.argv[2])):
    k = lit(next(iter(F.values()))).shape[1] / 1280
    x0, y0, x1, y1 = [round(v * k) for v in z]
    with ThreadPoolExecutor(4) as X: v = list(X.map(lambda n: lit(F[n])[y0:y1, x0:x1], range(2 * a, 2 * b + 1)))
    d = [int(np.abs(q - v[0]).max()) for q in v]
    n = next((j for j, x in enumerate(d) if x > 6), None); faux += n is not None
    print(f"{nom:20s} {a:4d} à {b:4d}  écart {max(d):3d}" + (f"   BOUGE dès {a + n / 2}" if n is not None else ""))
print("tout est immobile" if not faux else f"{faux} plan(s) qui bougent"); sys.exit(1 if faux else 0)
