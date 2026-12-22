"""Télécharge un modèle (gltf 2k) ou un ciel (hdr) CC0 de Poly Haven.
usage : python polyhaven.py modele <id> <dossier>  |  python polyhaven.py ciel <id> <dossier> [4k]"""
import sys, json, urllib.request, pathlib
UA = {"User-Agent": "Mozilla/5.0"}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=90).read()
genre, ident, dossier = sys.argv[1:4]
d = pathlib.Path(dossier); d.mkdir(parents=True, exist_ok=True)
f = json.loads(get(f"https://api.polyhaven.com/files/{ident}"))
if genre == "ciel":
    r = sys.argv[4] if len(sys.argv) > 4 else "4k"
    (d / f"{ident}.hdr").write_bytes(get(f["hdri"][r]["hdr"]["url"])); print(d / f"{ident}.hdr")
else:
    g = f["gltf"]["2k"]["gltf"]; base = d / ident; base.mkdir(exist_ok=True)
    (base / f"{ident}.gltf").write_bytes(get(g["url"]))
    for rel, v in g["include"].items():
        p = base / rel; p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(get(v["url"]))
    print(base / f"{ident}.gltf")
