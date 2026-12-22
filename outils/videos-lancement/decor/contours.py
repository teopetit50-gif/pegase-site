"""Prépare les volumes du film « Un seul stock » : symbole d'Omega gonflé (maillage) et icônes en contours fermés.
usage : python contours.py <omega-noir.png> <icones-traits.json> <dossier de sortie>     (shapely, scikit-image, scipy)
"""
import sys, json, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt, zoom
from skimage.measure import marching_cubes
from shapely.geometry import LineString
from shapely.ops import unary_union
logo, traits, sortie = sys.argv[1:4]; sortie = pathlib.Path(sortie); sortie.mkdir(parents=True, exist_ok=True)

# symbole : chaque ruban est gonflé comme un ballon, l'épaisseur vient de la distance au bord ; les fentes du symbole restent des sillons
a = np.array(Image.open(logo).convert("RGBA").resize((400, 400), Image.LANCZOS))[..., 3] / 255.; n = a.shape[0]
fin = zoom(a, 2, order=1); d = distance_transform_edt(fin > .5) - distance_transform_edt(fin <= .5); d = gaussian_filter(zoom(d, .5, order=1) / 2, 1.1)
R = 30.; q = np.clip(d / R, -1, 1); h = np.where(q > 0, R * 1.02 * np.sqrt(np.clip(1 - (1 - q) ** 2, 0, 1)), d * 1.6)
Z = 76; z = np.arange(Z) - Z / 2 + .5; vol = gaussian_filter(h[..., None] - np.abs(z)[None, None, :], .9)
v, f, _, _ = marching_cubes(np.pad(vol, 2, constant_values=-9), 0.35)
v = v - np.array([n / 2 + 2, n / 2 + 2, Z / 2 + 1.5]); co = np.c_[v[:, 1], -v[:, 0], v[:, 2]] / (n / 2); np.savez_compressed(sortie / "symbole.npz", co=co.astype("f4"), f=f[:, ::-1].astype("i4")); print("symbole", len(co), "points")

# icônes : traits de 2 unités sur 24, arrondis, fondus ensemble
out = {}
for nom, formes in json.load(open(traits)).items():
    u = unary_union([LineString(t).buffer(1.02, quad_segs=10) if len(t) > 1 else LineString([t[0], (t[0][0] + .01, t[0][1])]).buffer(1.02) for g in formes for t in g]).simplify(.012)
    out[nom] = [{"ext": list(p.exterior.coords)[:-1], "int": [list(i.coords)[:-1] for i in p.interiors]} for p in (u.geoms if u.geom_type == "MultiPolygon" else [u])]
json.dump(out, open(sortie / "icones.json", "w")); print("icônes", list(out))
