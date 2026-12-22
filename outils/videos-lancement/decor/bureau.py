"""Décor du film : un vrai bureau de travail seul sur une butte d'herbe, sous un grand ciel. Une seule scène 3D, des lumières séparées.
Chaque passe sort en lumière linéaire (.npy, fond transparent) : l'éclairage du ciel à quatre heures, puis la lampe seule, puis l'écran seul.
heures.py les additionne : la lampe peut donc s'éteindre et se rallumer à n'importe quelle heure.

usage : OBJETS=<dossier> venv/bin/python bureau.py <A|B> <soir|nuit|aube|jour|lampe|ecran> <dossier de sortie> [--essai]
  A : plan large, le bureau sous le ciel      B : plan rapproché, à la place de celui qui travaille
Matière première, CC0, Poly Haven (python3 polyhaven.py …) : ciels qwantani_dusk_2, qwantani_moonrise, kloppenheim_06, kloofendal_48d_partly_cloudy (_puresky), desk_lamp_arm_01,
bois oak_veneer_01 (oak-diff.jpg, oak-rough.jpg, oak-nor.jpg)."""
import sys, math, os, pathlib, time
import numpy as np, bpy
from mathutils import Vector
import decor as D
A = D.ASSETS; cam, passe, sortie = sys.argv[1:4]; essai = "--essai" in sys.argv; H = lambda x, y: 2.9 * D.G(x, y, -1.5, .4, 19, 8.5) - 2.88 + .16 * (D.fbm(x * .16 + 4, y * .2, 2, 9) - .1) * np.clip((np.hypot(x, y) - 1.2) / 3, 0, 1) + .02 * D.fbm(x * .9, y * .9, 3, 2)
CAMS = {"A": dict(camera=(-.55, -8.6, 1.10), vise=(-.05, 0, 1.40), focale=41), "B": dict(camera=(-.38, -2.75, 1.24), vise=(.10, 0, 1.13), focale=44)}
# ciel et cap : celui que la caméra regarde ; les mêmes dans heures.py, pour que la lumière du bureau vienne bien du ciel qu'on voit
CIELS = {"soir": ("qwantani_dusk_2_puresky", 26), "nuit": ("qwantani_moonrise_puresky", 185), "aube": ("kloppenheim_06_puresky", 48), "jour": ("kloofendal_48d_partly_cloudy_puresky", 196)}
NET = passe in ("aube", "jour")   # au matin, la pile de papier a disparu
S = dict(relief=H, camera=CAMS["A"]["camera"], profondeur=24, ouverture=.85, herbe=["#3d5620", "#5a7426", "#7f8f3a", "#6a7a2c"], ech_couleur=.35, brins=1_500_000, tassement=1.25, herbe_jusqua=.66,
         haut_herbe=.095, large_herbe=.0058, ref_dist=8, vent=.25, masque=lambda x, y: ~((np.abs(x) < .12) & (np.abs(y) < .05)))

def image(nom, couleur=True):
    im = bpy.data.images.load(str(A / nom)); im.colorspace_settings.name = "sRGB" if couleur else "Non-Color"; return im
def bois():
    m = bpy.data.materials.new("chene"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (.62, .62, .62); mp.inputs["Rotation"].default_value = (0, 0, math.radians(90)); l.new(tc.outputs["Object"], mp.inputs[0])
    t = {}
    for k, c in (("diff", True), ("rough", False), ("nor", False)):
        e = n.new("ShaderNodeTexImage"); e.image = image(f"oak-{k}.jpg", c); e.projection = "BOX"; e.projection_blend = .1; l.new(mp.outputs[0], e.inputs[0]); t[k] = e
    nm = n.new("ShaderNodeNormalMap"); nm.inputs["Strength"].default_value = .5; l.new(t["nor"].outputs[0], nm.inputs["Color"]); l.new(nm.outputs[0], b.inputs["Normal"])
    l.new(t["diff"].outputs[0], b.inputs["Base Color"]); l.new(t["rough"].outputs[0], b.inputs["Roughness"]); return m
def cylindre(x, y, z, r, h, mat, parent, seg=48, rx=0, rz=0, arr=0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=seg); o = bpy.context.object; o.location = (x, y, z); o.rotation_euler = (math.radians(rx), 0, math.radians(rz)); o.data.materials.append(mat); o.parent = parent
    for q in o.data.polygons: q.use_smooth = len(q.vertices) == 4
    if arr: b = o.modifiers.new("a", "BEVEL"); b.width = arr; b.segments = 3
    return o
def objet(ident, parent, x, y, z, rz, e=1):
    avant = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=str(A / ident / f"{ident}.gltf")); v = D.groupe(x, y, z, rz, e); v.parent = parent
    for o in [o for o in bpy.data.objects if o not in avant and o is not v]:
        if o.parent is None: o.parent = v
    return v

def surface(nom, w, h, ep, forme, mat, parent, c=.42, n=28, k=9):
    """Coussin ou dossier : un carré arrondi épaissi, à bords fuyants, plié par `forme(a, b)` → (x, y, z), le décalage d'épaisseur étant donné par la troisième valeur."""
    u = np.linspace(-1, 1, n + 1); U, V = np.meshgrid(u, u); a, b_ = U * np.sqrt(1 - c * V ** 2 / 2) * w / 2, V * np.sqrt(1 - c * U ** 2 / 2) * h / 2; e = ep / 2 * np.sqrt(np.clip(1 - np.maximum(abs(U), abs(V)) ** k, 0, 1))
    co = [forme(a, b_, s * e) for s in (1, -1)]; pts = np.concatenate([np.stack(q, -1).reshape(-1, 3) for q in co]); N = (n + 1) ** 2; q = lambda i, j: i * (n + 1) + j
    f = [(q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j)) for i in range(n) for j in range(n)]; f += [tuple(N + z for z in reversed(x)) for x in f]
    m = bpy.data.meshes.new(nom); m.from_pydata(pts.tolist(), [], f); m.update(); o = bpy.data.objects.new(nom, m); bpy.context.collection.objects.link(o); m.materials.append(mat); o.parent = parent
    for x in m.polygons: x.use_smooth = True
    w_ = o.modifiers.new("soude", "WELD"); w_.merge_threshold = 1e-4; o.modifiers.new("lisse", "SUBSURF").render_levels = 1; return o
def tube(nom, pts, r, mat, parent, ferme=False):
    cu = bpy.data.curves.new(nom, "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = r; cu.bevel_resolution = 6; cu.resolution_u = 16; sp = cu.splines.new("NURBS"); sp.points.add(len(pts) - 1)
    for i, x in enumerate(pts): sp.points[i].co = (*x, 1)
    sp.use_cyclic_u = ferme; sp.use_endpoint_u = not ferme; sp.order_u = 3; cu.use_fill_caps = True; o = bpy.data.objects.new(nom, cu); bpy.context.collection.objects.link(o); cu.materials.append(mat); o.parent = parent; return o
def tissu(nom, coul, trame, jour=0.):
    """Maille tricotée : petites côtes en relief ; `jour` laisse passer un peu du ciel."""
    m = D.uni(coul, .88); m.name = nom; n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]; tc = n.new("ShaderNodeTexCoord"); w = n.new("ShaderNodeTexWave"); w.bands_direction = "Z"; w.inputs["Scale"].default_value = trame; w.inputs["Distortion"].default_value = .25
    bu = n.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .35; bu.inputs["Distance"].default_value = .0015; l.new(tc.outputs["Object"], w.inputs[0]); l.new(w.outputs[1], bu.inputs["Height"]); l.new(bu.outputs[0], b.inputs["Normal"]); b.inputs["Sheen Weight"].default_value = .25
    if jour: b.inputs["Alpha"].default_value = 1 - jour
    return m
def chaise(parent, x, y, rz):
    """Une chaise de bureau à roulettes, dossier en maille, modelée ici. L'avant regarde +y."""
    g = D.groupe(x, y, 0, rz); g.parent = parent; b = D.boite; noir, cadre_, alu = D.uni("#26282b", .5), D.uni("#5d6166", .45), D.uni("#c9cbce", .28, 0, .9); C = lambda *a, **k: cylindre(*a, **k)
    # piétement à cinq branches, roulettes doubles, vérin
    for i in range(5):
        t = math.radians(18 + 72 * i); c, s = math.cos(t), math.sin(t); tube("branche", [(c * .03, s * .03, .115), (c * .16, s * .16, .108), (c * .29, s * .29, .082)], .0165, alu, g); C(c * .29, s * .29, .062, .009, .04, noir, g, 20)
        for d in (-1, 1): C(c * .305 - s * .016 * d, s * .305 + c * .016 * d, .028, .028, .017, noir, g, 32, 90, 18 + 72 * i, .004)
    C(0, 0, .13, .038, .07, alu, g, 40, arr=.006); C(0, 0, .22, .026, .16, noir, g, 40, arr=.003); C(0, 0, .34, .015, .14, alu, g, 32); b(0, -.01, .405, .19, .24, .035, noir, parent=g, arr=.012)
    # assise : bord avant tombant
    surface("assise", .50, .47, .072, lambda a, q, e: (a, q + .015, .458 + e - .55 * np.clip(q - .10, 0, 1) ** 2 * 3 + .10 * a ** 2 * np.clip(1 - q * 2, 0, 1)), tissu("laine", "#8b9096", 260), g, c=.5)
    # dossier : maille dans un cadre, creux des reins, haut légèrement en arrière
    prof = lambda a, q: -.215 + .62 * a ** 2 - .10 * np.clip(q, 0, 1) - .16 * np.clip(q + .06, -1, 0) ** 2 + .018 * np.exp(-((q + .12) / .10) ** 2); W, Hh, Z0 = .445, .41, .725
    surface("maille", W, Hh, .012, lambda a, q, e: (a, prof(a, q) + e, Z0 + q), tissu("maille", "#a3a8ad", 420, .12), g, c=.5, k=40)
    th = np.linspace(0, 2 * np.pi, 64, endpoint=False); cc, ss = np.cos(th), np.sin(th); m = np.maximum(abs(cc), abs(ss)); U, V = cc / m, ss / m; a, q = U * np.sqrt(1 - .25 * V ** 2) * W / 2, V * np.sqrt(1 - .25 * U ** 2) * Hh / 2
    tube("cadre", [(float(i), float(prof(i, j)), float(Z0 + j)) for i, j in zip(a, q)], .0115, cadre_, g, True)
    # l'épine qui porte le dossier, et la barre des reins
    tube("epine", [(0, -.05, .40), (0, -.20, .395), (0, -.285, .44), (0, -.262, .56), (0, -.238, .66)], .017, cadre_, g); tube("reins", [(-.205, prof(-.205, -.10) - .012, .655), (-.10, prof(-.10, -.10) - .022, .655), (0, prof(0, -.10) - .024, .655), (.10, prof(.10, -.10) - .022, .655), (.205, prof(.205, -.10) - .012, .655)], .011, cadre_, g)
    for d in (-1, 1): tube("bras", [(d * .10, -.02, .405), (d * .245, -.02, .405), (d * .282, -.03, .43), (d * .284, -.04, .55), (d * .280, -.03, .635)], .0125, cadre_, g); b(d * .280, .0, .648, .072, .235, .024, noir, parent=g, arr=.011)
    return g

def bureau():
    g = D.groupe(0, 0, float(H(np.array([0.]), np.array([0.]))[0]) - .012, -13); b = D.boite; rng = np.random.default_rng(5)
    noir, blanc, gris, alu = D.uni("#17181a", .42), D.uni("#dcd9d2", .5), D.uni("#b9b7b1", .5), D.uni("#b4b6b9", .32, 0, .9)
    P = 0.74
    b(0, 0, P - .0175, 1.62, .78, .035, bois(), parent=g, arr=.004)
    # piétement acier à gauche, caisson à trois tiroirs à droite
    for y in (-.33, .33): b(-.755, y, (P - .035) / 2, .04, .04, P - .035, noir, parent=g, arr=.004)
    b(-.755, 0, .06, .04, .66, .03, noir, parent=g, arr=.003); b(-.755, 0, P - .055, .04, .66, .04, noir, parent=g, arr=.003); b(-.2, .33, P - .055, 1.1, .03, .04, noir, parent=g, arr=.003)
    b(.555, .01, .37, .42, .66, .60, blanc, parent=g, arr=.006); b(.555, .01, .04, .36, .58, .05, noir, parent=g)
    for i, (z, h) in enumerate(((.605, .118), (.478, .118), (.24, .34))): b(.555, -.327, z, .404, .022, h, blanc, parent=g, arr=.004); b(.555, -.352, z + h / 2 - .032, .13, .014, .010, noir, parent=g, arr=.003)
    b(-.2, .30, .50, 1.06, .014, .36, blanc, parent=g, arr=.003)
    # l'ordinateur ouvert, face à celui qui travaille
    o = D.groupe(.03, -.05, P, 4); o.parent = g
    b(0, 0, .009, .345, .238, .014, alu, parent=o, arr=.005); b(0, .022, .0165, .296, .112, .0016, noir, parent=o, arr=.0005); b(0, -.080, .0163, .118, .066, .001, D.uni("#a3a5a8", .3, 0, .7), parent=o, arr=.0004)
    for i in range(5):
        for j in range(13): b(-.137 + j * .0228, .066 - i * .0212, .0178, .0195, .0178, .0018, D.uni("#1d1e21", .55), parent=o, arr=.0008)
    e = D.groupe(0, .118, .014); e.parent = o; e.rotation_euler = (math.radians(-17), 0, 0)
    b(0, .004, .114, .345, .007, .228, alu, parent=e, arr=.004); b(0, -.0002, .116, .336, .0012, .218, noir, parent=e, arr=.0005)
    m = bpy.data.materials.new("ecran"); m.use_nodes = True; q = m.node_tree.nodes["Principled BSDF"]; q.inputs["Base Color"].default_value = (.012, .013, .016, 1); q.inputs["Roughness"].default_value = .12
    if passe == "ecran": q.inputs["Emission Color"].default_value = (*D.lin("#fff1e6"), 1); q.inputs["Emission Strength"].default_value = 9
    b(0, -.0012, .117, .322, .0012, .201, m, parent=e, arr=0)
    # le papier : une vraie pile, un peu de travers, deux chemises, quelques feuilles à gauche
    z = P; papier = [D.uni(c, .85) for c in ("#f1efe9", "#ece9e1", "#f5f3ee")]; che = [D.uni("#c98f5a", .8), D.uni("#8aa0ab", .8)]
    for i in range(0 if NET else 46): h = rng.uniform(.0016, .0044); b(.50 + rng.normal(0, .0042), .07 + rng.normal(0, .0042), z + h / 2, .212, .298, h, papier[i % 3], rz=rng.normal(-5, 1.5), parent=g, arr=0); z += h
    for i, c in enumerate([] if NET else che): b(.503, .072, z + .0016, .236, .312, .0032, c, rz=-3 - 5 * i, parent=g, arr=.0006); z += .0036
    for i in range(0 if NET else 9): b(.505 + rng.normal(0, .005), .072 + rng.normal(0, .005), z + .0012, .21, .297, .0024, papier[i % 3], rz=rng.normal(3, 2.2), parent=g, arr=0); z += .0025
    z = P
    for i in range(1 if NET else 6): b(-.41 + rng.normal(0, .008), -.13 + rng.normal(0, .008), z + .0009, .21, .297, .0018, papier[i % 3], rz=rng.normal(9, 3), parent=g, arr=0); z += .0019
    cylindre(-.40, -.12, z + .005, .0046, .142, noir, g, 20, 90, -38)
    # tasse, carnet
    t = cylindre(-.225, .12, P + .046, .040, .092, D.uni("#f2efe8", .25), g, 64, arr=.004); t2 = cylindre(-.225, .12, P + .088, .035, .012, D.uni("#2a1a10", .2), g, 48)
    bpy.ops.mesh.primitive_torus_add(major_radius=.026, minor_radius=.0055, major_segments=40, minor_segments=14); a = bpy.context.object; a.location = (-.270, .115, P + .046); a.rotation_euler = (math.radians(90), 0, math.radians(8)); a.data.materials.append(D.uni("#f2efe8", .25)); a.parent = g
    for q in a.data.polygons: q.use_smooth = True
    b(.295, -.19, P + .009, .135, .2, .018, D.uni("#7a1f1a", .55), rz=-9, parent=g, arr=.003)
    # la lampe, pincée au bord gauche ; sa tête au-dessus des feuilles
    L = objet("desk_lamp_arm_01", g, *LAMPE[:3], LAMPE[3], LAMPE[4]); chaise(g, *CHAISE)
    bpy.context.view_layer.update(); la = next(o for o in L.children_recursive if o.type == "MESH"); idx = [i for i, m in enumerate(la.data.materials) if "light" in m.name][0]
    vs = {v for q in la.data.polygons if q.material_index == idx for v in q.vertices}; c = sum((la.matrix_world @ la.data.vertices[v].co for v in vs), Vector()) / len(vs); print("ampoule", [round(k, 3) for k in c])
    m = la.data.materials[idx]; q = m.node_tree.nodes["Principled BSDF"]; coul = (*D.lin("#ffd29a"), 1)
    for k in ("Emission Color", "Emission Strength"):
        for li in list(q.inputs[k].links): m.node_tree.links.remove(li)
    q.inputs["Emission Color"].default_value = coul; q.inputs["Emission Strength"].default_value = 26 if passe == "lampe" else 0
    if passe == "lampe":
        s = bpy.data.lights.new("lampe", "POINT"); s.energy = 42; s.shadow_soft_size = .035; s.color = D.lin("#ffcf96"); o = bpy.data.objects.new("lampe", s); o.location = c + Vector((0, 0, -.045)); bpy.context.collection.objects.link(o)
CHAISE = tuple(float(v) for v in os.environ.get('CHAISE', '-.36,-.45,-12').split(','))
LAMPE = (-.50, .335, .74, float(os.environ.get('RZ', 90)), 1.0)

t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
if passe in CIELS: h, r = CIELS[passe]; D.ciel(dict(hdri=h, rot_ciel=-90 - r))
else: w = bpy.data.worlds.new("noir"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0, 0, 0, 1)
D.construire_sol(S, essai); bureau()
k = CAMS[cam]; c = bpy.data.cameras.new("cam"); c.lens = k["focale"]; co = bpy.data.objects.new("cam", c); bpy.context.collection.objects.link(co); co.location = k["camera"]; co.rotation_euler = (Vector(k["vise"]) - co.location).to_track_quat("-Z", "Y").to_euler(); sc.camera = co
if cam == "B": c.dof.use_dof = True; c.dof.focus_distance = 3.0; c.dof.aperture_fstop = 2.8
from bpy_extras.object_utils import world_to_camera_view as vue
bpy.context.view_layer.update(); ec = next(o for o in bpy.data.objects if o.type == 'MESH' and o.data.materials and o.data.materials[0].name == 'ecran')
W, Ht = (3840, 2160); sc.render.resolution_x, sc.render.resolution_y = (960, 540) if essai else (W, Ht); print('ecran', [[round(q.x, 4), round(1 - q.y, 4)] for q in (vue(sc, co, ec.matrix_world @ Vector((a, -.0006, b))) for a, b in ((-.161, .1005), (.161, .1005), (.161, -.1005), (-.161, -.1005)))]); sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = 24 if essai else 48; sc.cycles.adaptive_threshold = .015
sc.cycles.use_denoising = True; sc.cycles.max_bounces = 7; sc.cycles.sample_clamp_indirect = 6; sc.view_settings.view_transform = "Raw"; sc.render.film_transparent = True; pathlib.Path(sortie).mkdir(parents=True, exist_ok=True)
sc.render.image_settings.file_format = "OPEN_EXR"; sc.render.image_settings.color_mode = "RGBA"; sc.render.image_settings.color_depth = "16"; C_ = [a[8:] for a in sys.argv if a.startswith("--cadre=")]
if C_: sc.render.use_border = True; sc.render.border_min_x, sc.render.border_max_x, y0, y1 = map(float, C_[0].split(",")); sc.render.border_min_y, sc.render.border_max_y = 1 - y1, 1 - y0
if os.environ.get("ECH"): sc.cycles.samples = int(os.environ["ECH"])
if os.environ.get("LARGE"): sc.render.resolution_x = int(os.environ["LARGE"]); sc.render.resolution_y = sc.render.resolution_x * 9 // 16
sc.render.filepath = str(pathlib.Path(sortie) / f"{cam}-{passe}.exr"); bpy.ops.render.render(write_still=True)
im = bpy.data.images.load(sc.render.filepath); im.colorspace_settings.name = "Non-Color"; a = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(a)
np.save(sc.render.filepath[:-4] + ".npy", a.reshape(im.size[1], im.size[0], 4)[::-1].astype(np.float16)); os.remove(sc.render.filepath); print(cam, passe, round(time.time() - t0), "s")
