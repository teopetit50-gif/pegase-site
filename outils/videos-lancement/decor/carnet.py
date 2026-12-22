#!/usr/bin/env python3
"""Vidéo 3 : au matin, la caméra monte et bascule vers le carnet, jusqu'à ce que les trois mots se lisent.
usage : venv/bin/python carnet.py <dossier> [--images 0-101] [--pas n] [--div d] [--rayons r] | carnet.py <dossier> --fin [--rayons r] | carnet.py --mesures
La première image est exactement le cadrage de Matin.tsx (décor matin-e0 vu par un cadre de 1920 × 1080) ; la dernière est tenue à l'écran, recalculée plus grande par --fin.
Le plan proche est à fond transparent. Le fond, très flou, est la même image matin-fond, redressée d'après le plan du mur. `--mesures` écrit kit/src/videos/omega-3/descente.json : les coins de l'écran de l'ordinateur (c), le mur (m) et la montée du titre (h), image par image."""
import sys, math, json, pathlib, time
import numpy as np, bpy
from mathutils import Vector, Matrix
import rame as R
ICI = pathlib.Path(__file__).resolve().parent; N = 102; TOP = R.TOP
def doux(x): return x * x * x * (x * (6 * x - 15) + 10)
def fini(x): return doux(min(1, max(0, x)) ** .8)      # départ doux, fin plus longue
# A : le cadre de Matin.tsx (centre 1622, 930, échelle S) ramené à une vraie caméra ; B : au-dessus de la page de gauche
S = 1.045 * 1.005; A = dict(loc=(0, -1.36, TOP + .235), pitch=0, lens=49 * 2560 * S / 1920, sx=342 * S / 1920, sy=-354 * S / 1920, foc=1.42, dia=4)
B_ = dict(loc=(-.013, -.60, TOP + .40), pitch=-36.2, lens=61, sx=0, sy=0, foc=.66, dia=15)
def pose(u): return {k: (tuple(a + (b - a) * u for a, b in zip(A[k], B_[k])) if k == "loc" else A[k] + (B_[k] - A[k]) * u) for k in A}
def regle(sc, c, u):
    p = pose(u); o = sc.camera; o.location = p["loc"]; o.rotation_euler = (math.pi / 2 + math.radians(p["pitch"]), 0, 0); c.lens = p["lens"]; c.shift_x = p["sx"]; c.shift_y = p["sy"]; c.dof.focus_distance = p["foc"]; c.dof.aperture_fstop = p["dia"]; return p
def projette(p, X, W=1920, H=1080):
    a = math.radians(p["pitch"]); d = Vector(X) - Vector(p["loc"]); y = d.y * math.cos(a) + d.z * math.sin(a); z = -d.y * math.sin(a) + d.z * math.cos(a); f = p["lens"] / 36 * W; return (W / 2 + f * d.x / y - p["sx"] * W, H / 2 - f * z / y + p["sy"] * W)
def coins_ecran():
    """les quatre coins de l'écran, dans la pièce : le plus grand quadrilatère de la matière « écran »"""
    for o in bpy.data.objects:
        if o.type == "MESH" and any(m.material and m.material.name.startswith("#e9edf2") for m in o.material_slots):
            V = [o.matrix_world @ v.co for v in o.data.vertices]; return o, V
if __name__ == "__main__":
    a = sys.argv; opt = lambda n, d=None: a[a.index(n) + 1] if n in a else d
    s, sc, c = R.scene("matin", False, None, int(opt("--rayons", 16))); bpy.context.view_layer.update()
    if "--mesures" in a:
        o, V = coins_ecran(); p = pose(0); q = [projette(p, v) for v in V]; print(o.name, len(V)); print([tuple(round(x, 1) for x in y) for y in q][:12])
        J = json.load(open(ICI.parent / "kit/src/videos/omega-3/ecran.json"))["coins"]; print("attendu", [(round(960 + (x - 1622) * S, 1), round(540 + (y - 930) * S, 1)) for x, y in J])
        C = [min(V, key=lambda v: (projette(p, v)[0] - (960 + (x - 1622) * S)) ** 2 + (projette(p, v)[1] - (540 + (y - 930) * S)) ** 2) for x, y in J]
        Y = 1.6; F0 = p["lens"] / 36 * 1920; u = lambda x, y: ((x - 960) / F0 + p0["sx"] * 1920 / F0, -(y - 540) / F0 + p0["sy"] * 1920 / F0); p0 = p; d = Y - p["loc"][1]      # un point de l'écran au départ -> le point du mur qu'il montre
        MUR = [(p["loc"][0] + a_ * d, Y, p["loc"][2] + b_ * d) for a_, b_ in (u(*z) for z in ((0, 0), (1920, 0), (1920, 1080), (0, 1080)))]; ti = (p["loc"][0], Y, TOP + .5); y0 = projette(p, ti)[1]; D = []
        for i in range(N): p = pose(fini(i / (N - 1))); D.append(dict(c=[[round(v, 2) for v in projette(p, x)] for x in C], m=[[round(v, 1) for v in projette(p, x)] for x in MUR], h=round(projette(p, ti)[1] - y0, 1)))
        json.dump(D, open(ICI.parent / "kit/src/videos/omega-3/descente.json", "w"), separators=(",", ":")); print("dernier", D[-1]); sys.exit()
    fin = "--fin" in a; out = pathlib.Path(a[1]); out.mkdir(parents=True, exist_ok=True); div = float(opt("--div", 1.333)); W, H = (2400, 1350) if fin else (round(1920 / div), round(1080 / div)); r = sc.render; r.resolution_x, r.resolution_y = W, H
    for o in bpy.data.objects:
        if o.type == "MESH": k = o.get("calque", "fond"); o.visible_camera = k == "plan"; o.hide_render = k[0] == "r" and k[1:].isdigit()
    r.film_transparent = True; r.image_settings.color_mode = "RGBA"; r.use_persistent_data = True; sc.cycles.adaptive_threshold = .03 if fin else .06; r.use_motion_blur = not fin; r.motion_blur_shutter = .5; r.motion_blur_position = "CENTER"
    i0, i1 = (N - 1, N - 1) if fin else map(int, opt("--images", f"0-{N - 1}").split("-"))
    for i in range(i0, i1 + 1, int(opt("--pas", 1))):
        t0 = time.time(); sc.camera.animation_data_clear(); c.animation_data_clear()
        for k, fr in ((-1, 0), (0, 1), (1, 2)):
            regle(sc, c, fini((i + k) / (N - 1)))
            for ch in ("location", "rotation_euler"): sc.camera.keyframe_insert(ch, frame=fr)
            for ch in ("lens", "shift_x", "shift_y"): c.keyframe_insert(ch, frame=fr)
        sc.frame_set(1); r.filepath = str(out / ("fin.png" if fin else f"{i:03d}.png")); bpy.ops.render.render(write_still=True); print("image", i, round(time.time() - t0, 1), "s", flush=True)
