#!/usr/bin/env python3
"""La matière de la vidéo 4, deuxième version : des perles d'ambre posées dans une surface de porcelaine, qui fondent en un sillon puis en un trait.
Rend l'objet sur un sol blanc ; `cadres4.py` remplace ensuite ce blanc par le ciel flou du film.
usage : venv/bin/python ligne4.py <scene> <sortie.exr> [échelle %] [échantillons]     scènes : point rythme absence marge oui horizon nu-<scene> (le sol seul)
Repère : une unité = un mois. L'axe de l'objet (y = 0) tombe toujours à la même hauteur de l'image."""
import sys, math, bpy, numpy as np
from mathutils import Vector
scene, sortie = sys.argv[1], sys.argv[2]; ech = int(sys.argv[3]) if len(sys.argv) > 3 else 50; spp = int(sys.argv[4]) if len(sys.argv) > 4 else 64
nu = scene.startswith("nu-"); scene = scene.removeprefix("nu-"); MAT = sys.argv[5] if len(sys.argv) > 5 else "verre"
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
lin = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (1, 3, 5)) + (1,)
R = .40; CREUX = .17

# --- matières
def neuve(nom): m = bpy.data.materials.new(nom); m.use_nodes = True; return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes["Principled BSDF"]
SOL, n, l, b = neuve("porcelaine"); b.inputs["Base Color"].default_value = (.86, .86, .86, 1); b.inputs["Roughness"].default_value = .55; b.inputs["Specular IOR Level"].default_value = .25
AMBRE, n, l, b = neuve("ambre"); b.inputs["Roughness"].default_value = .22; b.inputs["Coat Weight"].default_value = .5; b.inputs["Coat Roughness"].default_value = .13
b.inputs["Base Color"].default_value = lin("#f4702a")
if MAT == "ambre":      # cire translucide : la lumière entre par derrière et ressort devant
    b.inputs["Subsurface Weight"].default_value = 1; b.inputs["Subsurface Radius"].default_value = (1, .32, .10); b.inputs["Subsurface Scale"].default_value = .55
    b.inputs["Emission Color"].default_value = lin("#ff7a30"); b.inputs["Emission Strength"].default_value = .10
if MAT == "verre":      # verre dépoli teinté dans la masse
    b.inputs["Base Color"].default_value = (1, .70, .40, 1); b.inputs["Transmission Weight"].default_value = 1; b.inputs["Roughness"].default_value = .28; b.inputs["IOR"].default_value = 1.38
    v = n.new("ShaderNodeVolumeAbsorption"); v.inputs["Color"].default_value = (.985, .60, .06, 1); v.inputs["Density"].default_value = {"marge": 1.5, "oui": 1.5, "horizon": 2.6}.get(scene, 2.4); l.new(v.outputs[0], n["Material Output"].inputs["Volume"])
    b.inputs["Emission Color"].default_value = lin("#ff8a3c"); b.inputs["Emission Strength"].default_value = .10

# --- formes vues de dessus : distance signée (négative dedans)
places = [k - 5.5 for k in range(12)]
def trous(x, y):
    d = np.full_like(x, 9.)
    if scene in ("point", "rythme", "absence"):
        for p in ([0] if scene == "point" else places[:9] if scene == "rythme" else places): d = np.minimum(d, np.hypot(x - p, y) - R * 1.02)
    return d
def fond(d): t = np.clip(-d / .30, 0, 1); return -CREUX * t * t * (3 - 2 * t)
def nappe(gx, gy, h, mat):
    X, Y = np.meshgrid(gx, gy); Z = h(X, Y); ny, nx = X.shape
    i = np.arange(nx * ny).reshape(ny, nx); f = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)
    me = bpy.data.meshes.new("n"); me.vertices.add(nx * ny); me.vertices.foreach_set("co", np.stack([X, Y, Z], -1).ravel().astype(np.float32))
    me.loops.add(f.size); me.loops.foreach_set("vertex_index", f.ravel().astype(np.int32)); me.polygons.add(len(f)); me.polygons.foreach_set("loop_start", np.arange(0, f.size, 4, dtype=np.int32)); me.polygons.foreach_set("use_smooth", np.ones(len(f), bool)); me.update(); me.validate()
    o = bpy.data.objects.new("n", me); S.collection.objects.link(o); me.materials.append(mat); return o
def perle(x, y=0, r=R, z=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=128, ring_count=64, location=(x, y, r - CREUX * .92 if z is None else z)); o = bpy.context.object; o.data.materials.append(AMBRE); [setattr(p, "use_smooth", True) for p in o.data.polygons]; return o

# --- la surface, creusée : un seul maillage, serré près de l'objet
def axe(d, pas): c = np.arange(-d, d + pas, pas); loin = d + np.geomspace(pas, 90, 60); return np.concatenate([-loin[::-1], c, loin])
serre = {"point": (.7, .7, .004), "rythme": (6.2, .7, .008), "absence": (6.2, .7, .008)}.get(scene, (.5, .5, .1))
nappe(axe(serre[0], serre[2]), axe(serre[1], serre[2]), (lambda x, y: np.zeros_like(x)) if nu else (lambda x, y: fond(trous(x, y))), SOL)
def baguette(xs, rs, zs):
    """Du verre étiré : un solide de révolution couché, d'épaisseur rs et d'axe à la hauteur zs le long de xs."""
    n = 160; v = np.array([(x, r * math.cos(2 * math.pi * k / n), z + r * math.sin(2 * math.pi * k / n)) for x, r, z in zip(xs, rs, zs) for k in range(n)]); m = len(xs)
    f = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
    me = bpy.data.meshes.new("b"); me.from_pydata(v.tolist(), [], f + [tuple(reversed(range(n))), tuple(range((m - 1) * n, m * n))]); o = bpy.data.objects.new("b", me); S.collection.objects.link(o); me.materials.append(AMBRE); [setattr(q, "use_smooth", True) for q in me.polygons]
    q = o.modifiers.new("n", "WELD"); q.merge_threshold = 1e-5; return o
FIL = .055
if not nu:
    if scene in ("point", "rythme", "absence"): [perle(p) for p in ([0] if scene == "point" else places[:9])]
    if scene == "marge":        # épaisse à gauche, un fil à droite
        x = np.concatenate([np.linspace(-14, -7.4, 30), np.linspace(-7.3, 6, 600), np.linspace(6.2, 14, 30)]); u = np.clip((x + 7.2) / 11.6, 0, 1); r = FIL + (.74 - FIL) * (1 - u * u * (3 - 2 * u)); baguette(x, r, r - .012)
    if scene == "oui":
        a = np.linspace(0, math.pi / 2, 60); r = .86; L = 1.12; baguette(np.concatenate([-L - r * np.cos(a), L + r * np.sin(a)]), np.maximum(np.concatenate([r * np.sin(a), r * np.cos(a)]), 1e-3), np.full(120, r - .02))
    if scene == "horizon": baguette(np.linspace(-12, 12, 40), np.full(40, FIL), np.full(40, FIL - .012)); perle(4.5, 0, .6, .56)

# --- lumière : un soleil bas derrière à gauche, le ciel en face
def aire(pos, vise, taille, w, coul):
    li = bpy.data.lights.new("a", "AREA"); li.shape = "DISK"; li.size = taille; li.energy = w; li.color = lin(coul)[:3]; o = bpy.data.objects.new("a", li); S.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(vise) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()
so = bpy.data.lights.new("s", "SUN"); so.energy = 3.1; so.angle = math.radians(9); so.color = lin("#ffe9d2")[:3]; o = bpy.data.objects.new("s", so); S.collection.objects.link(o); o.rotation_euler = (Vector((0, 0, 0)) - Vector((-5, 7.5, 6.2))).to_track_quat("-Z", "Y").to_euler()
# la boîte à lumière, dans l'axe du soleil : un long reflet doux sur le verre
bo = bpy.data.lights.new("b", "AREA"); bo.shape = "RECTANGLE"; bo.size = 34; bo.size_y = 5; bo.energy = 6200; bo.color = lin("#fff6ec")[:3]; q = bpy.data.objects.new("b", bo); S.collection.objects.link(q); q.location = (-4, 12, 10.4); q.rotation_euler = (Vector((0, 0, 0)) - Vector((0, 12, 10.4))).to_track_quat("-Z", "Y").to_euler(); q.visible_diffuse = False; q.visible_transmission = False
W = bpy.data.worlds.new("w"); S.world = W; W.use_nodes = True; W.node_tree.nodes["Background"].inputs[0].default_value = lin("#dfe8f6"); W.node_tree.nodes["Background"].inputs[1].default_value = .72

# --- caméra fixe
ca = bpy.data.cameras.new("c"); cam = bpy.data.objects.new("c", ca); S.collection.objects.link(cam); S.camera = cam; inc = math.radians(33); D = {"point": 10.5, "rythme": 29.8}.get(scene, 40); ca.lens = 98 if scene == "point" else 104
cx = {"point": -.82, "rythme": -1.5, "oui": -2.75}.get(scene, 0); cam.location = (cx, -D * math.cos(inc), D * math.sin(inc) + (.18 if scene == "point" else 0)); cam.rotation_euler = (math.radians(90) - inc, 0, 0); ca.shift_y = -.03
S.render.engine = "CYCLES"; C = S.cycles; C.samples = spp; C.use_denoising = True; C.denoiser = "OPENIMAGEDENOISE"; C.max_bounces = 14; C.transmission_bounces = 12; C.caustics_refractive = True; C.caustics_reflective = False; C.sample_clamp_indirect = 6; C.adaptive_threshold = .01
S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = 1920, 1080, ech; S.view_settings.view_transform = "Standard"
S.view_layers[0].use_pass_object_index = True
S.render.image_settings.file_format = "OPEN_EXR" if sortie.endswith("exr") else "PNG"; S.render.filepath = sortie; bpy.ops.render.render(write_still=True)
