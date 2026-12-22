"""Décor 3D original d'une vidéo Omega : colline(s) d'herbe, fleurs, objet, ciel CC0.
Rend deux calques pour la parallaxe : <nom>-sol.png (transparent) et <nom>-ciel.png.

usage : venv/bin/python decor.py <scene> <dossier de sortie> [--essai]      essai : 10 s ; plein format : 4 à 5 min
Avant : bash installer.sh, puis python3 polyhaven.py modele|ciel <id> objets (4k pour un ciel).
Les scènes sont décrites dans SCENES, tout en bas. --essai : petit rendu rapide pour cadrer.
"""
import sys, math, pathlib, time
import numpy as np
import bpy
from mathutils import Vector

ICI = pathlib.Path(__file__).resolve().parent
ASSETS = pathlib.Path(__import__("os").environ.get("OBJETS", ICI / "objets"))

# ───────────── bruit doux (valeur interpolée, sans dépendance) ─────────────
def bruit(x, y, graine=0):
    x = np.asarray(x, float); y = np.asarray(y, float)
    xi = np.floor(x).astype(np.int64); yi = np.floor(y).astype(np.int64)
    xf = x - xi; yf = y - yi
    u = xf * xf * xf * (xf * (xf * 6 - 15) + 10); v = yf * yf * yf * (yf * (yf * 6 - 15) + 10)
    def h(a, b):
        n = np.sin(a * 127.1 + b * 311.7 + graine * 74.7) * 43758.5453
        return n - np.floor(n)
    return ((h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v)
            + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v) * 2 - 1

def fbm(x, y, o=4, g=0):
    s = 0; a = 1; t = 0
    for i in range(o):
        s = s + a * bruit(x * 2 ** i, y * 2 ** i, g + i); t += a; a *= .5
    return s / t

# ───────────── matières ─────────────
def matiere(nom, rough=.75, trans=.0):
    m = bpy.data.materials.new(nom); m.use_nodes = True
    n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    a = n.new("ShaderNodeAttribute"); a.attribute_name = "Col"
    l.new(a.outputs["Color"], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    if "Specular IOR Level" in b.inputs: b.inputs["Specular IOR Level"].default_value = .25
    if trans:
        t = n.new("ShaderNodeBsdfTranslucent"); mx = n.new("ShaderNodeMixShader"); mx.inputs[0].default_value = trans
        l.new(a.outputs["Color"], t.inputs["Color"]); l.new(b.outputs[0], mx.inputs[1]); l.new(t.outputs[0], mx.inputs[2])
        l.new(mx.outputs[0], n["Material Output"].inputs["Surface"])
    return m

def maille(nom, co, faces, col, mat):
    me = bpy.data.meshes.new(nom); nf, k = faces.shape
    me.vertices.add(len(co)); me.vertices.foreach_set("co", co.astype(np.float32).ravel())
    me.loops.add(nf * k); me.loops.foreach_set("vertex_index", faces.astype(np.int32).ravel())
    me.polygons.add(nf); me.polygons.foreach_set("loop_start", np.arange(0, nf * k, k, dtype=np.int32))
    at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT")
    at.data.foreach_set("color", np.c_[col, np.ones(len(col))].astype(np.float32).ravel())
    me.update(calc_edges=True); me.materials.append(mat)
    ob = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(ob); return ob

def lin(h):  # couleur hexadécimale -> linéaire
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)

# ───────────── sol, herbe, fleurs ─────────────
def couleur_sol(s, x, y):
    n = fbm(x * s["ech_couleur"], y * s["ech_couleur"], 4, 11) * .5 + .5
    n = np.clip((n - .25) / .5, 0, 1)[:, None]
    pal = [lin(c) for c in s["herbe"]]
    k = n * (len(pal) - 1); i = np.clip(np.floor(k).astype(int), 0, len(pal) - 2); f = k - i
    P = np.array(pal); return P[i[:, 0]] * (1 - f) + P[i[:, 0] + 1] * f

def construire_sol(s, essai):
    H = s["relief"]; cam = np.array(s["camera"]); prof = s["profondeur"]
    cote = 420 if essai else 900
    # grille resserrée près de la caméra
    ty = np.linspace(0, 1, cote) ** 2.0; yy = cam[1] - 4 + ty * prof
    tx = np.linspace(-1, 1, cote)
    X = (tx[None, :] * (6 + (yy[:, None] - cam[1] + 4) * s["ouverture"])); Y = np.repeat(yy[:, None], cote, 1)
    x = X.ravel(); y = Y.ravel(); z = H(x, y)
    idx = np.arange(cote * cote).reshape(cote, cote)
    f = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4)
    ob = maille("sol", np.c_[x, y, z], f, couleur_sol(s, x, y) * .55, matiere("sol", .95))
    ob.data.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    # brins : densité forte devant, brins plus gros au loin (même taille à l'écran)
    rng = np.random.default_rng(s.get("graine", 3)); N = s["brins"] // (6 if essai else 1)
    t = rng.random(N) ** s.get("tassement", 1.7); by = cam[1] - 1 + t * (prof * s.get("herbe_jusqua", .8))
    d = by - cam[1] + 1.5; bx = (rng.random(N) * 2 - 1) * (2 + d * s["ouverture"]) + cam[0]
    m = s.get("masque"); ok = np.ones(N, bool) if m is None else m(bx, by)
    bx, by, d = bx[ok], by[ok], d[ok]; N = len(bx); bz = H(bx, by)
    gros = np.clip(d / s.get("ref_dist", 9), .75, s.get("gros_max", 14))
    h = s["haut_herbe"] * (.55 + .8 * rng.random(N)) * gros ** .55 * (1 + .5 * fbm(bx * .5, by * .5, 2, 5))
    w = s["large_herbe"] * (.7 + .6 * rng.random(N)) * gros
    a = rng.random(N) * 2 * np.pi; pen = (.25 + .55 * rng.random(N)) * h
    vent = s.get("vent", .35); px = np.cos(a) * pen + vent * h; py = np.sin(a) * pen
    cx, sx = np.cos(a + 1.57) * w / 2, np.sin(a + 1.57) * w / 2
    p = np.empty((N, 5, 3))
    p[:, 0] = np.c_[bx - cx, by - sx, bz - .01]; p[:, 1] = np.c_[bx + cx, by + sx, bz - .01]
    p[:, 2] = np.c_[bx + px * .4 - cx * .7, by + py * .4 - sx * .7, bz + h * .6]; p[:, 3] = np.c_[bx + px * .4 + cx * .7, by + py * .4 + sx * .7, bz + h * .6]
    p[:, 4] = np.c_[bx + px, by + py, bz + h * .95]
    b = np.arange(N)[:, None] * 5
    tri = np.concatenate([b + [0, 1, 3], b + [0, 3, 2], b + [2, 3, 4]], 0)
    c = couleur_sol(s, bx, by) * (.75 + .5 * rng.random(N))[:, None]
    col = np.empty((N, 5, 3)); col[:, :2] = (c * .35)[:, None]; col[:, 2:4] = (c * .9)[:, None]; col[:, 4] = c * 1.25
    maille("herbe", p.reshape(-1, 3), tri, np.clip(col.reshape(-1, 3), 0, 1), matiere("herbe", .6, .35))
    # fleurs : petites étoiles plates, par nappes
    if s.get("fleurs"):
        NF = s["n_fleurs"] // (6 if essai else 1); t = rng.random(NF) ** s.get("tassement", 1.7)
        fy = cam[1] - .5 + t * prof * s.get("herbe_jusqua", .8); d = fy - cam[1] + 1.5
        fx = (rng.random(NF) * 2 - 1) * (2 + d * s["ouverture"]) + cam[0]
        co = []; fa = []; cl = []; base = 0
        for j, hexa in enumerate(s["fleurs"]):
            champ = fbm(fx * s["ech_fleurs"] + j * 17.3, fy * s["ech_fleurs"] * .6 - j * 9.1, 3, 40 + j)
            k = (champ > s.get("seuil_fleurs", .18)) & (rng.integers(0, len(s["fleurs"]), NF) == j)
            x, y, dd = fx[k], fy[k], d[k]; n = len(x)
            if not n: continue
            g = np.clip(dd / s.get("ref_dist", 9), .8, s.get("gros_max", 14)) ** .9
            r = s["taille_fleur"] * (.6 + .8 * rng.random(n)) * g; z = H(x, y) + s["haut_herbe"] * g ** .55 * (.8 + .5 * rng.random(n))
            an = np.linspace(0, 2 * np.pi, 7)[:-1]; ro = rng.random(n) * 6.28; q = np.empty((n, 7, 3)); q[:, 0] = np.c_[x, y, z]
            for i, u in enumerate(an): q[:, i + 1] = np.c_[x + np.cos(u + ro) * r, y + np.sin(u + ro) * r * .8, z + r * .45 * np.sin(u * 2 + ro) + r * .25]
            b = np.arange(n)[:, None] * 7 + base
            fa.append(np.concatenate([b + [0, i, i % 6 + 1] for i in range(1, 7)], 0)); co.append(q.reshape(-1, 3))
            cl.append(np.repeat(np.clip(lin(hexa)[None] * (.75 + .5 * rng.random(n))[:, None], 0, 1), 7, 0)); base += n * 7
        if co: maille("fleurs", np.concatenate(co), np.concatenate(fa), np.concatenate(cl), matiere("fleurs", .7, .4))

# ───────────── objets Poly Haven ─────────────
def poser(ident, x, y, H, rot=0, echelle=1, dz=0):
    avant = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=str(ASSETS / ident / f"{ident}.gltf"))
    neufs = [o for o in bpy.data.objects if o not in avant]; vide = bpy.data.objects.new(ident, None); bpy.context.collection.objects.link(vide)
    for o in neufs:
        if o.parent is None: o.parent = vide
    vide.location = (x, y, float(H(np.array([x]), np.array([y]))[0]) + dz); vide.rotation_euler = (0, 0, math.radians(rot)); vide.scale = (echelle,) * 3
    return vide

def ciel(s):
    w = bpy.data.worlds.new("ciel"); bpy.context.scene.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links
    e = n.new("ShaderNodeTexEnvironment"); e.image = bpy.data.images.load(str(ASSETS / f"{s['hdri']}.hdr"))
    tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(s.get("rot_ciel", 0)))
    l.new(tc.outputs["Generated"], mp.inputs["Vector"]); l.new(mp.outputs[0], e.inputs[0]); l.new(e.outputs[0], n["Background"].inputs[0])
    n["Background"].inputs[1].default_value = s.get("force_ciel", 1)

# ───────────── ciel peint : grille de couleurs relevées sur la référence + nuages étirés ─────────────
def peindre_ciel(s, W, Ht, chemin):
    from PIL import Image
    ys = [r[0] for r in s["ciel_peint"]]; C = np.array([[[int(h[i:i + 2], 16) for i in (1, 3, 5)] for h in r[1]] for r in s["ciel_peint"]], float)
    v = np.linspace(0, 1, Ht); u = np.linspace(0, 1, W); nc = C.shape[1]
    kx = u * (nc - 1); ix = np.clip(np.floor(kx).astype(int), 0, nc - 2); fx = (kx - ix)[None, :, None]; fx = fx * fx * (3 - 2 * fx)
    ky = np.interp(v, ys, range(len(ys))); iy = np.clip(np.floor(ky).astype(int), 0, len(ys) - 2); fy = (ky - iy)[:, None, None]
    im = (C[iy][:, ix] * (1 - fx) + C[iy][:, ix + 1] * fx) * (1 - fy) + (C[iy + 1][:, ix] * (1 - fx) + C[iy + 1][:, ix + 1] * fx) * fy
    for (teinte, force, ex, ey, seuil, g, haut, bas) in s.get("nuages_peints", []):
        X, Y = np.meshgrid(u * 16 / 9, v); n = fbm(X * ex, Y * ey + .35 * fbm(X * 2, Y * 3, 2, g + 9), 5, g) * .5 + .5
        m = np.clip((n - seuil) / .22, 0, 1); m = m * m * (3 - 2 * m) * np.clip((Y - haut) / .12, 0, 1) * np.clip((bas - Y) / .12, 0, 1) * force
        t = np.array([int(teinte[i:i + 2], 16) for i in (1, 3, 5)], float); im = im * (1 - m[..., None]) + t * m[..., None]
    im += np.random.default_rng(1).normal(0, .9, im.shape); Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)).save(chemin)

# ───────────── objets modelés ─────────────
def uni(hexa, rough=.6, lum=0, metal=0):
    m = bpy.data.materials.new(hexa); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; c = (*lin(hexa), 1)
    b.inputs["Base Color"].default_value = c; b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if lum: b.inputs["Emission Color"].default_value = c; b.inputs["Emission Strength"].default_value = lum
    return m
def boite(x, y, z, dx, dy, dz, mat, rx=0, ry=0, rz=0, parent=None, arr=.006):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = (dx, dy, dz); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.location = (x, y, z); o.rotation_euler = [math.radians(a) for a in (rx, ry, rz)]; o.data.materials.append(mat)
    if arr: b = o.modifiers.new("arrondi", "BEVEL"); b.width = arr; b.segments = 3
    if parent: o.parent = parent
    return o
def groupe(x, y, z, rz=0, e=1):
    v = bpy.data.objects.new("groupe", None); bpy.context.collection.objects.link(v); v.location = (x, y, z); v.rotation_euler = (0, 0, math.radians(rz)); v.scale = (e,) * 3; return v

def bati_calme(s):
    H = s["relief"]; h = lambda x, y: float(H(np.array([x]), np.array([y]))[0])
    blanc = uni("#e9e6dc", .55); bois = uni("#6b5038", .6)
    # fauteuil bas : dossier incliné à lattes horizontales, assise, accoudoirs, quatre pieds
    f = groupe(1.0, -.2, h(1.0, -.2) + .06, -118, 1.12); P = lambda *a, **k: boite(*a, blanc, parent=f, **k)
    for y in (-.33, .33):
        P(.34, y, .19, .05, .05, .44, ry=-6); P(-.36, y, .15, .05, .05, .36, ry=14)
        P(-.02, y, .36, .74, .045, .06, ry=7); P(.0, y * 1.12, .58, .7, .075, .035, ry=4); P(.31, y * 1.1, .47, .045, .045, .24)
        P(-.5, y, .72, .05, .06, .88, ry=-20)
    for i in range(7): P(.28 - i * .095, 0, .405 - i * .0118, .075, .64, .022, ry=7)
    for i in range(8): z = .44 + i * .1; P(-.405 - (z - .40) * .364, 0, z, .022, .64, .072, ry=-20)
    # petite table
    t = groupe(-1.05, .1, h(-1.05, .1) + .05, 14, 1.05)
    for i in range(5): boite(0, -.24 + i * .12, .43, .86, .112, .032, bois, parent=t)
    boite(0, -.26, .385, .78, .03, .06, bois, parent=t); boite(0, .26, .385, .78, .03, .06, bois, parent=t)
    for x in (-.36, .36):
        for y in (-.24, .24): boite(x, y, .19, .04, .04, .42, bois, ry=4 * (1 if x > 0 else -1), parent=t)

def bati_mer(s):
    # la mer : grand plan, vagues courtes en relief, reflet du ciel
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.object; o.scale = (900, 900, 1); o.location = (0, 440, 0)
    m = bpy.data.materials.new("mer"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*lin(s["eau"]), 1); b.inputs["Roughness"].default_value = .22
    tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (.35, 1.5, 1); no = n.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 1.1; no.inputs["Detail"].default_value = 9
    bu = n.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .9; bu.inputs["Distance"].default_value = .5
    l.new(tc.outputs["Object"], mp.inputs[0]); l.new(mp.outputs[0], no.inputs["Vector"]); l.new(no.outputs[0], bu.inputs["Height"]); l.new(bu.outputs[0], b.inputs["Normal"]); o.data.materials.append(m)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    # le banc rouge, vu de dos, vide
    r = uni("#9c2417", .55); g = groupe(0, s["y_banc"], s["z_banc"], 0, 1)
    for i in range(3): boite(0, 0, .56 + i * .17, 2.5, .035, .145, r, parent=g, rx=-6)
    boite(0, .0, .93, 2.62, .075, .06, r, parent=g)
    for x in (-1.24, 1.24): boite(x, 0, .5, .085, .085, .98, r, parent=g)
    for i in range(4): boite(0, .12 + i * .12, .42, 2.45, .1, .035, r, parent=g)
    for x in (-1.24, 1.24): boite(x, .3, .64, .07, .55, .045, r, parent=g)

def confetti(nom, P, taille, mat, rng, aplati=1.0):
    """Un nuage de petits triangles orientés au hasard : feuillage, gravier, herbe qui accroche la lumière."""
    n = len(P); A = rng.normal(size=(n, 3)); A /= np.linalg.norm(A, axis=1)[:, None]; B = np.cross(A, rng.normal(size=(n, 3))); B /= np.linalg.norm(B, axis=1)[:, None]
    A[:, 2] *= aplati; B[:, 2] *= aplati; t = np.asarray(taille).reshape(-1, 1)
    V = np.stack([P + A * t, P - A * t * .5 + B * t * .8, P - A * t * .5 - B * t * .8], 1).reshape(-1, 3)
    me = bpy.data.meshes.new(nom); me.from_pydata(V.tolist(), [], np.arange(3 * n).reshape(-1, 3).tolist()); me.materials.append(mat)
    o = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(o); return o

def plaque(cote, rayon, ep, y, mat):
    """Carré posé sur la pointe, coins arrondis, face vers la caméra (−y)."""
    q = cote / 2 - rayon; pts = [(cx * q + rayon * math.cos(a), cz * q + rayon * math.sin(a)) for k, (cx, cz) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))) for a in np.linspace(k * math.pi / 2, (k + 1) * math.pi / 2, 12)]
    c = math.sqrt(.5); pts = [((x - z) * c, (x + z) * c) for x, z in pts]; n = len(pts)
    me = bpy.data.meshes.new("plaque"); me.from_pydata([(x, y - ep / 2, z) for x, z in pts] + [(x, y + ep / 2, z) for x, z in pts], [], [list(range(n)), list(range(2 * n - 1, n - 1, -1))] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)]); me.materials.append(mat)
    o = bpy.data.objects.new("plaque", me); bpy.context.collection.objects.link(o); return o

def bati_panneaux(s):
    from mathutils import Matrix
    rng = np.random.default_rng(4); noir = uni("#0b0b0c", .5); jaune = uni("#f2bc1c", .75); poteau = uni("#c9ccd0", .5, metal=.3)
    fonte = bpy.data.fonts.load(s["fonte"]) if s.get("fonte") else None; SOL = -1.6
    for x, z, sens, penche, lignes in s["panneaux"]:
        M = Matrix.Translation((x, 0, z)) @ Matrix.Rotation(math.radians(penche), 4, "Y"); g = []
        g.append(boite(0, .05, -1.4, .15, .04, 2.4, poteau)); g.append(plaque(1.0, .13, .03, .012, noir)); g.append(plaque(.945, .105, .03, 0, jaune))
        g.append(boite(-sens * .06, -.02, .24, .44, .008, .085, noir, arr=0)); me = bpy.data.meshes.new("fl"); k = sens
        me.from_pydata([(k * .33, -.022, .24), (k * .13, -.022, .335), (k * .13, -.022, .145)], [], [(0, 1, 2)]); me.materials.append(noir); fo = bpy.data.objects.new("fl", me); bpy.context.collection.objects.link(fo); g.append(fo)
        for zl, t, taille in lignes:
            cu = bpy.data.curves.new("txt", "FONT"); cu.body = t; cu.size = taille; cu.align_x = "CENTER"; cu.align_y = "CENTER"; cu.extrude = .002; cu.offset = .004
            if fonte: cu.font = fonte
            o = bpy.data.objects.new("txt", cu); o.data.materials.append(noir); o.location = (0, -.022, zl); o.rotation_euler = (math.pi / 2, 0, 0); o.scale = (.8, 1, 1); bpy.context.collection.objects.link(o); g.append(o)
        bpy.context.view_layer.update()
        for o in g: o.matrix_world = M @ o.matrix_world
    # au loin : un mur clair baigné de rose, un muret, des arbustes à guirlandes, un massif, un tronc
    mur = uni("#cdb4b6", .9); feuille = uni("#1a0c10", .7); D = 44
    boite(13.5, D, SOL + 4.3, 27, .5, 8.6, mur, arr=0); boite(-12, D - 1, SOL + 1.8, 24, 1.2, 3.6, mur, arr=0); boite(-9.5, D - 3, SOL + .5, 13, 3, 1, mur, arr=0); boite(-7.2, D - 2, SOL + 1.5, 9, 1.4, 3, mur, arr=0)
    for x in (4.2, 9.5, 17): boite(x, D - .4, SOL + 4.3, .35, .5, 8.6, mur, arr=0)
    for x, h in ((-10.2, 5.6), (-7.4, 4.6), (-4.6, 4.2)):  # arbustes en pot, sur le muret
        bz = SOL + 3; boite(x, D - 2, bz + .55, 1.1, 1.1, 1.1, uni("#b9a49c", .9), arr=.15); boite(x, D - 2, bz + h * .5, .1, .1, h, feuille, arr=0)
        th = rng.uniform(0, 6.28, 1500); u = rng.random(1500) ** .5; C = np.array([x, D - 2, bz + 1.4 + h * .45]); P = np.stack([np.cos(th) * u * 1.15, np.sin(th) * u, rng.uniform(-1, 1, 1500) * h * .42], 1); P[:, :2] *= np.sqrt(np.clip(1 - (P[:, 2:3] / (h * .47)) ** 2, .05, 1)); confetti("ar", P + C, rng.uniform(.06, .16, 1500), feuille, rng)
        for k in range(34):
            q = P[rng.integers(1500)] * 1.06 + C; bpy.ops.mesh.primitive_uv_sphere_add(radius=.04, segments=8, ring_count=6, location=(q[0], D - 3.3, q[2])); bpy.context.object.data.materials.append(uni("#e9ffe6", 1, lum=5))
    for x, l, h in ((13.5, 5.5, 4.2), (18.5, 4, 5), (8.6, 2.4, 2.2), (-19, 4, 3)):  # massifs
        n = 9000; th = rng.uniform(0, 6.28, n); u = rng.random(n) ** .4; P = np.stack([x + np.cos(th) * u * l, D - 4 + np.sin(th) * u * 1.6, SOL + np.abs(rng.normal(0, .5, n)) * h * np.sqrt(np.clip(1 - u ** 2 * np.cos(th) ** 2, .02, 1))], 1); confetti("ma", P, rng.uniform(.08, .22, n), feuille, rng)
    boite(-15.6, D - 9, 5, 1.5, 1.2, 18, uni("#0d0507", 1), ry=2, arr=0); boite(-14.2, D - 9, 10, .5, .5, 9, uni("#0d0507", 1), ry=24, arr=0)
    # sol : terre sombre et herbe rase mouchetée
    boite(0, 40, SOL - .02, 160, 110, .02, uni("#120a0d", .85), arr=0)
    n = 150000; d = 5 + 42 * rng.random(n) ** 1.5; P = np.stack([rng.uniform(-.55, .55, n) * d * 1.1, d - 6.6, SOL + rng.random(n) * .05 + .01], 1); confetti("sol", P, d * rng.uniform(.0006, .0026, n), uni("#c4bcc4", .4), rng, .7)
    def lampe(x, y, z, vise, e, c, t): L = bpy.data.lights.new("l", "AREA"); L.energy = e; L.color = lin(c); L.size = t; o = bpy.data.objects.new("l", L); o.location = (x, y, z); o.rotation_euler = (Vector(vise) - o.location).to_track_quat("-Z", "Y").to_euler(); bpy.context.collection.objects.link(o)
    lampe(-.6, -6, 2.6, (0, 0, .3), 300, "#fff0d6", .8)                                 # face des panneaux
    lampe(6.5, D - 7, SOL + .8, (5.4, D, SOL + 4.6), 1500, "#ffd9e4", 1.5)             # le point blanc
    lampe(14, D - 14, SOL + 2, (15, D, SOL + 4), 3400, "#f0104a", 5); lampe(-9, D - 13, SOL + 2, (-9, D, SOL + 2), 2000, "#f00c40", 5)
    lampe(-22, 14, 5, (2, 16, SOL), 1500, "#c9d6ff", 3); lampe(20, 24, 4, (0, 20, SOL), 1100, "#ff6d8c", 3)

def rendre(nom, sortie, essai=False):
    s = SCENES[nom]; t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    if s.get("hdri"): ciel(s)
    else:
        w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; tc = n.new("ShaderNodeTexCoord"); se = n.new("ShaderNodeSeparateXYZ"); r = n.new("ShaderNodeValToRGB")
        for i, (pos, h) in enumerate(s["monde"]):
            e = r.color_ramp.elements[i] if i < 2 else r.color_ramp.elements.new(pos)
            e.position = pos; e.color = (*lin(h), 1)
        l.new(tc.outputs["Generated"], se.inputs[0]); l.new(se.outputs[2], r.inputs[0]); l.new(r.outputs[0], n["Background"].inputs[0]); n["Background"].inputs[1].default_value = s.get("force_ciel", 1)
    if s.get("relief") and s.get("herbe"): construire_sol(s, essai)
    if s.get("bati"): s["bati"](s)
    for o in s.get("objets", []): poser(o[0], o[1], o[2], s["relief"], *o[3:])
    if s.get("soleil"):
        L = bpy.data.lights.new("soleil", "SUN"); L.energy = s["soleil"][0]; L.angle = math.radians(1.2); L.color = lin(s["soleil"][3])
        o = bpy.data.objects.new("soleil", L); o.rotation_euler = (math.radians(s["soleil"][1]), 0, math.radians(s["soleil"][2])); bpy.context.collection.objects.link(o)
    c = bpy.data.cameras.new("cam"); c.lens = s["focale"]; co = bpy.data.objects.new("cam", c); bpy.context.collection.objects.link(co); co.location = s["camera"]
    
    if s.get("diaph"): c.dof.use_dof = True; c.dof.focus_distance = s["diaph"][0]; c.dof.aperture_fstop = s["diaph"][1]
    co.rotation_euler = (Vector(s["vise"]) - co.location).to_track_quat("-Z", "Y").to_euler(); sc.camera = co
    W, Ht = s.get("taille", (2400, 1350)); sc.render.resolution_x, sc.render.resolution_y = (W // 4, Ht // 4) if essai else (W, Ht)
    sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = 24 if essai else s.get("rayons", 72)
    sc.cycles.use_denoising = True; sc.cycles.max_bounces = 6; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = s.get("look", "AgX - Medium High Contrast"); sc.view_settings.exposure = s.get("expo", 0)
    sortie = pathlib.Path(sortie); sortie.mkdir(parents=True, exist_ok=True)
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"; sc.render.film_transparent = not s.get("plein")
    sc.render.filepath = str(sortie / f"{nom}-sol.png"); bpy.ops.render.render(write_still=True); print("sol", round(time.time() - t0), "s")
    if s.get("plein"): return
    if s.get("ciel_peint"): peindre_ciel(s, sc.render.resolution_x, sc.render.resolution_y, sortie / f"{nom}-ciel.png"); return
    for o in list(bpy.data.objects):
        if o.type in ("MESH", "EMPTY"): bpy.data.objects.remove(o)
    sc.render.film_transparent = False; sc.render.image_settings.color_mode = "RGB"; sc.cycles.samples = 8
    sc.render.filepath = str(sortie / f"{nom}-ciel.png"); bpy.ops.render.render(write_still=True); print("ciel", round(time.time() - t0), "s")
    if s.get("ciel_etalonne"):  # la luminance du ciel est reportée sur les couleurs relevées dans la référence
        from PIL import Image
        im = np.asarray(Image.open(sc.render.filepath).convert("RGB")).astype(float); lu = im @ np.array([.55, .35, .1]); a, b = np.percentile(lu, [1, 99.3]); lu = np.clip((lu - a) / (b - a), 0, 1)
        pos = [q[0] for q in s["ciel_etalonne"]]; co = np.array([[int(q[1][i:i + 2], 16) for i in (1, 3, 5)] for q in s["ciel_etalonne"]], float)
        Image.fromarray(np.stack([np.interp(lu, pos, co[:, k]) for k in range(3)], -1).astype(np.uint8)).save(sc.render.filepath)

G = lambda x, y, cx, cy, sx, sy: np.exp(-((x - cx) / sx) ** 2 - ((y - cy) / sy) ** 2)
SCENES = {
    # Réf. 2 : une seule butte tout en bas, un fauteuil à lattes, une petite table, un grand ciel bleu canard.
    "calme": dict(
        relief=lambda x, y: 3.2 * G(x, y, 0, 0, 9, 9) + .06 * fbm(x * .9, y * .9, 3, 2), camera=(-.2, -13, 2.0), vise=(-.2, 0, 6.35), focale=36, profondeur=26, ouverture=.75,
        hdri="kloofendal_48d_partly_cloudy_puresky", rot_ciel=200, expo=0, herbe=["#38501a", "#566f22", "#7d8c36", "#667529"], ech_couleur=.35, brins=900_000, tassement=1.0, herbe_jusqua=.62,
        haut_herbe=.1, large_herbe=.011, ref_dist=11, vent=.25, soleil=(3.4, 58, -62, "#ffeccb"), bati=bati_calme,
        ciel_peint=[(0, ["#5c8da6", "#51899d", "#4c8397"]), (.25, ["#6595aa", "#6494a8", "#518b9f"]), (.5, ["#6d9cad", "#6897aa", "#5d92a5"]), (.7, ["#79a3b3", "#6f9ead", "#6a99aa"]), (1, ["#8aadb9", "#80a7b3", "#7ca4b1"])]),
    # Réf. 2, révélation, démonstration (très flou) et dernier plan : deux versants d'herbe et de gros nuages crème.
    "nuages": dict(
        relief=lambda x, y: 4.6 * G(x, y, -11, 6, 10, 14) + 3.9 * G(x, y, 13, 8, 9, 15) + 1.2 * G(x, y, 2, 24, 14, 8) + .22 * fbm(x * .35, y * .35, 3, 4), camera=(0, -14, 3.4), vise=(0, 6, 5.5), focale=30, profondeur=60, ouverture=.95,
        hdri="kloofendal_48d_partly_cloudy_puresky", rot_ciel=165, expo=-.1, herbe=["#2f4a22", "#4d6a2a", "#74843a", "#5b6f2f"], ech_couleur=.16, brins=1_300_000, tassement=1.5, haut_herbe=.2, large_herbe=.018, ref_dist=9, gros_max=12, vent=.35,
        soleil=(3.0, 54, -48, "#ffeccb"), ciel_etalonne=[(0, "#4a8298"), (.3, "#5a8da5"), (.55, "#86a9b8"), (.78, "#c4ccc4"), (1, "#ece7d8")]),
    # Réf. 4 : la mer au couchant, un banc rouge vide, vu de dos. L'horizon est à 77 % de la hauteur.
    "mer": dict(
        camera=(0, -7.6, 1.62), vise=(0, 0, 2.62), focale=42, bati=bati_mer, y_banc=-2.4, z_banc=.44, eau="#5a7470", expo=.05, look="AgX - Base Contrast",
        monde=[(0, "#6d6a60"), (1, "#7a7a6c"), (.5, "#b48f74"), (.62, "#9a866f")], force_ciel=1.0, soleil=(1.6, 74, 150, "#ffc79a"),
        ciel_peint=[(0, ["#747468", "#7c7a6d", "#817d6d"]), (.2, ["#7e7566", "#877f70", "#8a806f"]), (.4, ["#8e806f", "#938673", "#98846f"]), (.6, ["#99816b", "#a58a73", "#b88c6a"]), (.76, ["#a0836b", "#a2846b", "#ac8667"]), (1, ["#a0836b", "#a2846b", "#ac8667"])],
        nuages_peints=[("#b98a72", .5, 1.3, 9, .55, 3, .06, .5), ("#6a675e", .3, .9, 7, .56, 8, .0, .4)]),
    # Réf. 5 : la route de nuit, deux panneaux jaunes. Une seule image (pas de calques).
    "panneaux": dict(
        camera=(0, -6.6, .7), vise=(0, 0, .7), focale=44, bati=bati_panneaux, plein=True, monde=[(0, "#000000"), (1, "#0a0508")], force_ciel=.3, diaph=(6.6, 1.6), look="AgX - High Contrast", expo=.2,
        fonte="/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        panneaux=[(-.86, .33, -1, 1.5, [(.02, "GARDER", .27), (-.2, "MON LOGICIEL", .135)]), (.86, .36, 1, -2.5, [(.02, "REMPLACER", .235), (-.2, "MON LOGICIEL", .135)])]),
    # Collines en fleurs à perte de vue.
    "collines": dict(
        relief=lambda x, y: 5.2 * fbm(x * .05 + 3, y * .045, 2, 21) * np.clip((y + 14) / 26, .25, 1) + np.clip(y, 0, 90) * .05 + 1.9 * np.sin(x * .08 + y * .1) * np.clip((y + 6) / 30, 0, 1), camera=(0, -14, 6.2), vise=(0, 22, 5.6), focale=30, profondeur=120, ouverture=.95,
        hdri="kloofendal_48d_partly_cloudy_puresky", rot_ciel=120, expo=.35, herbe=["#2c5528", "#6f921c", "#bdbb24", "#e2d534", "#5a8a22"], ech_couleur=.09, brins=1_600_000, tassement=1.6, haut_herbe=.22, large_herbe=.02, ref_dist=8, gros_max=16, vent=.3,
        fleurs=["#a65cd0", "#ee8f6a", "#f0803a", "#7a5fe0"], n_fleurs=1_100_000, ech_fleurs=.085, seuil_fleurs=.33, taille_fleur=.03, soleil=(3.6, 56, 60, "#ffe9c2"),
        ciel_peint=[(0, ["#667c9a", "#6c84a0", "#748ba4"]), (.15, ["#70849e", "#7088a3", "#768da6"]), (.3, ["#7c90a5", "#8095ab", "#869ab2"]), (1, ["#a9b7c4", "#a9b7c4", "#afbcc8"])]),
}
if __name__ == "__main__":
    rendre(sys.argv[1], sys.argv[2], "--essai" in sys.argv)
