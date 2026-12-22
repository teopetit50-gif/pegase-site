"""Le premier plan : un bureau laqué vert contre un mur de noyer, le soleil du matin à travers un feuillage, l'ordinateur ouvert sur Omega.
usage : ../venv/bin/python -W ignore bureau.py <sortie.png> [--div n] [--rayons n]
Avant : ../polyhaven.py (walnut_veneer, white_oak_veneer, modern_arm_chair_01, potted_plant_01, potted_plant_02, book_encyclopedia_set_01) et node plans.mjs <dossier> ecran ; l'écran est lu dans ecran.png."""
import sys, math, pathlib, time
import numpy as np, bpy
from mathutils import Vector
ICI = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(ICI.parent))
import importlib.util
sp = importlib.util.spec_from_file_location("piece", ICI.parent / "bureau.py"); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B)
from decor import lin
rng = np.random.default_rng(4)
TOP = .76; MUR = .46; FAUTEUIL = ("mid_century_lounge_chair", .54, -.71, 0, 208, 1.13)
def objet(n, co, fa, mat, lisse=False):
    me = bpy.data.meshes.new(n); me.from_pydata(co, [], fa); me.materials.append(mat)
    if lisse: me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o); return o
def tour(n, prof, x, y, z, mat, k=96):
    """un objet tourné : profil (rayon, hauteur)"""
    co = [(r * math.cos(a), r * math.sin(a), h) for r, h in prof for a in np.linspace(0, 2 * math.pi, k, endpoint=False)]; fa = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(len(prof) - 1) for j in range(k)]
    o = objet(n, co, fa, mat, True); o.location = (x, y, z); return o
def verre(c, rough=.05):
    m = bpy.data.materials.new("verre"); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(c), 1); b.inputs["Transmission Weight"].default_value = 1; b.inputs["Roughness"].default_value = rough; b.inputs["IOR"].default_value = 1.45; return m
def image(px, rough=.8, lum=0, relief=0):
    m = bpy.data.materials.new("img"); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]; i = n.new("ShaderNodeTexImage"); i.image = px; i.extension = "EXTEND"; b.inputs["Roughness"].default_value = rough
    if lum: b.inputs["Base Color"].default_value = (0, 0, 0, 1); l.new(i.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = lum
    else: l.new(i.outputs[0], b.inputs["Base Color"])
    if relief: u = n.new("ShaderNodeBump"); u.inputs["Strength"].default_value = relief; u.inputs["Distance"].default_value = .002; l.new(i.outputs[0], u.inputs["Height"]); l.new(u.outputs[0], b.inputs["Normal"])
    return m
def peinture(n, w, h, f):
    """une toile peinte par nous : f(u, v, bruit) → couleur linéaire"""
    g = np.random.default_rng(len(n)); v, u = np.mgrid[0:h, 0:w]; u = u / w; v = v / h
    def bruit(e, a=1): q = g.random((int(h / e) + 3, int(w / e * a) + 3)); y = v * (q.shape[0] - 2); x = u * (q.shape[1] - 2); i, j = y.astype(int), x.astype(int); dy, dx = y - i, x - j; dy = dy * dy * (3 - 2 * dy); dx = dx * dx * (3 - 2 * dx); return (q[i, j] * (1 - dx) + q[i, j + 1] * dx) * (1 - dy) + (q[i + 1, j] * (1 - dx) + q[i + 1, j + 1] * dx) * dy
    a = np.ones((h, w, 4), np.float32); a[..., :3] = f(u, v, bruit); im = bpy.data.images.new(n, w, h, float_buffer=True); im.colorspace_settings.name = "Linear Rec.709"; im.pixels.foreach_set(a.ravel()); im.pack(); return im
def carre(x, y, z, w, h, mat, rx=90):
    o = objet("carre", [(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [(0, 1, 2, 3)], mat); o.data.uv_layers.new(); o.data.uv_layers[0].data.foreach_set("uv", [0, 0, 1, 0, 1, 1, 0, 1]); o.location = (x, y, z); o.rotation_euler = (math.radians(rx), 0, 0); return o
def cadre(x, z, w, h, px, bois, passe=0, ep=.016, relief=0):
    y = MUR - .02
    for dx, dz, a, b in ((0, h / 2 + ep / 2, w + 2 * ep, ep), (0, -h / 2 - ep / 2, w + 2 * ep, ep)): B.boite(x + dx, y, z + dz - b / 2, a, .028, b, bois, arr=.0015)
    for s in (-1, 1): B.boite(x + s * (w / 2 + ep / 2), y, z - h / 2, ep, .028, h, bois, arr=.0015)
    if passe: B.boite(x, y + .006, z - h / 2, w, .002, h, B.uni("#efe7d8", .9), arr=0)
    carre(x, y + .004, z, w - 2 * passe, h - 2 * passe, image(px, .85, relief=relief))
def scene(div, rayons):
    bpy.ops.wm.read_factory_settings(use_empty=True); B.CACHE.clear(); sc = bpy.context.scene
    noyer = B.texture("walnut_veneer", 1.35, teinte=(1.32, 1.06, .74), rough=.42, relief=.35, rot=(0, 90, 90), brillant=.25); chene = B.texture("walnut_veneer", 1.6, teinte=(1.1, .84, .56), rough=.4, relief=.3, rot=(0, 90, 0), brillant=.25); laiton = B.uni("#b98a3e", .28, metal=1)
    # le mur : panneaux de noyer, joints fins
    for i in range(-5, 6): B.boite(i * .43 + .1, MUR + .02, -.1, .427, .04, 2.9, noyer, arr=.0015)
    B.boite(0, MUR + .06, -.1, 6, .02, 3, B.uni("#1d0f08", .9), arr=0); B.boite(0, -1, -.12, 7, 5, .1, B.texture("herringbone_parquet", 1.2, teinte=(.7, .5, .36), relief=.4, brillant=.2), arr=0)
    # le plateau laqué vert, un piétement en noyer
    vert = bpy.data.materials.new("laque"); vert.use_nodes = True; n, l = vert.node_tree.nodes, vert.node_tree.links; b = n["Principled BSDF"]; t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = 3.2; t.inputs["Detail"].default_value = 5; r = n.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .32; r.color_ramp.elements[0].color = (*lin("#17452f"), 1); r.color_ramp.elements[1].position = .72; r.color_ramp.elements[1].color = (*lin("#2f6b4c"), 1); tc = n.new("ShaderNodeTexCoord"); l.new(tc.outputs["Object"], t.inputs[0]); l.new(t.outputs[0], r.inputs[0]); l.new(r.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .3; b.inputs["Coat Weight"].default_value = .45; b.inputs["Coat Roughness"].default_value = .06; bu = n.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .05; bu.inputs["Distance"].default_value = .004; l.new(t.outputs[0], bu.inputs["Height"]); l.new(bu.outputs[0], b.inputs["Normal"])
    B.boite(.08, .06, TOP - .036, 1.66, .66, .036, vert, arr=.006); B.boite(.08, -.18, TOP - .10, 1.40, .03, .062, chene, arr=.003); B.boite(.08, .33, TOP - .10, 1.40, .03, .062, chene, arr=.003)
    for x in (-.56, .72):
        for y in (-.18, .33): B.boite(x, y, 0, .055, .055, TOP - .036, chene, arr=.004)
    # l'ordinateur, tourné vers nous
    alu = B.uni("#5f5a58", .34, metal=1); noir = B.uni("#0e0e10", .5); touche = B.uni("#17171a", .55); px, py = .02, .015
    B.boite(px, py, TOP, .335, .232, .011, alu, arr=.004); B.boite(px, py + .028, TOP + .0108, .285, .108, .0008, noir, arr=.0005); B.boite(px, py - .074, TOP + .0108, .115, .066, .0006, B.uni("#6c6664", .3, metal=1), arr=.0005)
    B.lot([(px - .134 + j * .0191 + i * .003, py + .070 - i * .0190, TOP + .0118, .0165, .0160, .0014) for i in range(5) for j in range(14) if .0 <= j * .0191 + i * .003 < .27], touche)
    e = bpy.data.objects.new("ecran", None); bpy.context.collection.objects.link(e); e.location = (px, py + .112, TOP + .012); e.rotation_euler = (math.radians(-14), 0, 0)
    B.boite(0, 0, 0, .335, .005, .222, alu, parent=e, arr=.003); B.boite(0, -.0029, .004, .329, .0008, .214, noir, parent=e, arr=.002); im = bpy.data.images.load(str(ICI / "ecran.png")); s = carre(0, -.0036, .112, .319, .1995, image(im, .3, lum=.95)); s.parent = e
    # la lampe en papier
    m = bpy.data.materials.new("papier"); m.use_nodes = True; q = m.node_tree.nodes["Principled BSDF"]; q.inputs["Base Color"].default_value = (*lin("#f6ecdc"), 1); q.inputs["Roughness"].default_value = .9; q.inputs["Subsurface Weight"].default_value = .5; q.inputs["Subsurface Radius"].default_value = (.05, .035, .02); q.inputs["Emission Color"].default_value = (*lin("#ffdcae"), 1); q.inputs["Emission Strength"].default_value = .10
    R = .118; prof = []
    for i in range(0, 241): a = -math.pi / 2 + math.pi * i / 240; o = .0016 * abs(math.sin(i / 240 * math.pi * 17)); prof.append(((R - .002 + o) * math.cos(a) * 1.02, (R - .002 + o) * math.sin(a) * .93))
    tour("globe", prof, -.475, .13, TOP + .175, m, 128); tour("pied", [(0, 0), (.040, 0), (.042, .004), (.040, .070), (.036, .075), (0, .075)], -.475, .13, TOP, B.texture("white_oak_veneer", 3, teinte=(1.1, .95, .78), rough=.5, relief=.2, brillant=.15))
    # un verre d'ambre, un pot à crayons, une coupe en laiton
    tour("ambre", [(0, 0), (.036, 0), (.041, .004), (.043, .084), (.040, .085), (.037, .010), (0, .009)], -.285, .07, TOP, verre("#f0a45c"))
    tour("pot", [(0, 0), (.031, 0), (.033, .003), (.033, .092), (.030, .092), (.029, .01), (0, .01)], .305, .13, TOP, B.uni("#161416", .4))
    for i, c in enumerate(("#d9863a", "#2b2a2c", "#c23f22", "#e9dcc6", "#c69a55", "#3b5a48")):
        a = i / 6 * 6.28; bpy.ops.mesh.primitive_cylinder_add(radius=.0036, depth=.165, location=(.305 + .014 * math.cos(a), .13 + .014 * math.sin(a), TOP + .092), rotation=(.10 * math.sin(a) * -1, .16 * math.cos(a), 0), vertices=8); bpy.context.object.data.materials.append(B.uni(c, .4))
    tour("coupe", [(0, .004), (.02, 0), (.034, .006), (.052, .026), (.0535, .027), (.050, .026), (.033, .009), (0, .007)], .275, -.035, TOP, laiton)
    # les livres, le vase et ses branches
    for k, (c, w, h, d, dx, ro) in enumerate((("#1d3f3d", .265, .036, .19, 0, 2), ("#b5662f", .235, .026, .17, -.006, -5))): B.boite(.575 + dx, .02, TOP + (0 if k == 0 else .036), w, d, h, B.uni(c, .6), rot=(0, 0, ro), arr=.002); B.boite(.575 + dx + .003, .02 + .004, TOP + (.004 if k == 0 else .040), w - .004, d - .004, h - .008, B.uni("#e8dcc4", .9), rot=(0, 0, ro), arr=0)
    terre = B.uni("#c9a98a", .85); tour("vase", [(0, 0), (.034, 0), (.050, .015), (.066, .050), (.068, .078), (.058, .108), (.034, .128), (.024, .142), (.024, .156), (.029, .164), (.025, .164), (.020, .15), (.0, .14)], .66, .22, TOP, terre)
    co, fa, cf, ff = [], [], [], []
    for k in range(15):
        a = rng.uniform(0, 6.28); inc = rng.uniform(.12, .55); p = Vector((.66, .22, TOP + .155)); d = Vector((math.cos(a) * inc, math.sin(a) * inc * .5 - .05, 1)).normalized(); L = rng.uniform(.20, .36); n = 9; b0 = len(co)
        for i in range(n + 1):
            w = .0013 * (1 - i / n * .6)
            for q_ in range(4): co.append(tuple(p + Vector((w * math.cos(q_ * 1.57), w * math.sin(q_ * 1.57), 0))))
            if i > 2:
                for _ in range(int(rng.integers(3, 8))):
                    c = p + Vector(rng.normal(0, .011, 3)); r_ = rng.uniform(.0022, .0046); b1 = len(cf); u = Vector(rng.normal(0, 1, 3)).normalized(); v = u.cross(Vector(rng.normal(0, 1, 3))).normalized(); w2 = u.cross(v); cf += [tuple(c + r_ * z_) for z_ in (u, v, w2, -u, -v, -w2)]; ff += [(b1 + i0, b1 + i1, b1 + i2) for i0, i1, i2 in ((0, 1, 2), (1, 3, 2), (3, 4, 2), (4, 0, 2), (1, 0, 5), (3, 1, 5), (4, 3, 5), (0, 4, 5))]
            p = p + d * L / n; d = (d + Vector(rng.normal(0, .09, 3))).normalized()
        fa += [(b0 + i * 4 + q_, b0 + i * 4 + (q_ + 1) % 4, b0 + (i + 1) * 4 + (q_ + 1) % 4, b0 + (i + 1) * 4 + q_) for i in range(n) for q_ in range(4)]
    objet("branches", co, fa, B.uni("#6a4a26", .8)); objet("fleurs", cf, ff, B.uni("#d9a13a", .8))
    # au mur : trois tableaux à nous, un plat de laiton
    c1, c2, c3, c4, c5 = (np.array(lin(c)) for c in ("#efe3cd", "#c25a26", "#231d1c", "#cf8f4e", "#8fa3a0")); dou = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)[..., None]
    def grand(u, v, br): g = br(9) * .5 + br(30) * .5; f = c1 * (.86 + .2 * g[..., None]); e = (br(26) - .5) * .05; m1 = dou(np.hypot((u - .30) * 1.45, v - .56) + e * .5, .275, .265); f = f * (1 - m1) + c2 * (.8 + .35 * g[..., None]) * m1; m2 = dou(v + e, .42, .41) * dou(-u + e, -.44, -.43) * dou(u + e, .93, .92) * dou(-v + e, -.09, -.08); f = f * (1 - m2) + c3 * (.8 + .7 * g[..., None]) * m2; m3 = dou(np.hypot((u - .77) * 1.45, v - .72) + e * .4, .105, .10); return f * (1 - m3) + c4 * (.85 + .3 * g[..., None]) * m3
    def petit(u, v, br): g = br(7) * .5 + br(24) * .5; l_ = .46 + .07 * np.sin(u * 5 + 1) + (br(60) - .5) * .08; ciel = c1 * .9 + (c5 - c1) * (v * .6)[..., None]; col = np.array(lin("#5b6f3c")) * (.6 + .9 * g[..., None]); m1 = dou(v, l_ + .006, l_ - .006); f = ciel * (.9 + .2 * g[..., None]) * (1 - m1) + col * m1; m2 = dou(v + .1 * np.sin(u * 7), .26, .24); return f * (1 - m2) + np.array(lin("#34482a")) * (.7 + .6 * g[..., None]) * m2
    def affiche(u, v, br): g = br(12); f = np.array(lin("#f3e8d6")) * (.95 + .08 * g[..., None]); 
    def affiche(u, v, br):
        g = br(12); f = np.broadcast_to(np.array(lin("#f3e8d6")), u.shape + (3,)) * (.95 + .08 * g[..., None])
        for k in range(4): m = dou(np.hypot((u - .5) * .76, v - (.30 + k * .135)), .205, .202) * dou(-v, -(.30 + k * .135), -(.30 + k * .135) + .002); f = f * (1 - m) + np.array(lin(("#b9521f", "#cf7a34", "#dfa65a", "#ecd0a0")[3 - k])) * m
        return f
    noirci = B.uni("#1b1512", .5); cadre(-.02, 1.375, .60, .40, peinture("grand", 1200, 800, grand), chene, ep=.018, relief=.5); cadre(-.73, 1.30, .30, .40, peinture("affiche", 760, 1000, affiche), noirci, ep=.012); cadre(.72, 1.50, .27, .19, peinture("petit", 900, 640, petit), chene, passe=.022, ep=.016, relief=.4)
    p_ = tour("plat", [(0, .012), (.05, .011), (.075, .008), (.088, .004), (.0985, 0), (.100, .001), (.0985, .003), (.089, .008), (.05, .015), (0, .016)], .455, MUR - .004, 1.27, B.uni("#c79a55", .42, metal=.65)); p_.rotation_euler = (math.radians(90), 0, 0)
    # le fauteuil, de dos, au premier plan ; une plante qui entre à gauche
    B.modele(FAUTEUIL[0], *FAUTEUIL[1:])
    B.modele("potted_plant_01", -.99, .02, -.03, 40, 1.45, garder=["potted_plant_01_leaves", "potted_plant_01_stem"])
    # le soleil du matin, bas, à travers un feuillage hors champ
    d = Vector((.86, .62, -.50)).normalized(); L = bpy.data.lights.new("s", "SUN"); L.energy = 13; L.angle = math.radians(.9); L.color = lin("#ffc98a"); o = bpy.data.objects.new("s", L); o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler(); bpy.context.collection.objects.link(o); lat = d.cross(Vector((0, 0, 1))).normalized(); ha = lat.cross(d); ce = Vector((0, .3, 1.05)) - d * 2.4; co, fa = [], []
    def feuille(u, v, L_, l_, a): b_ = len(co); ca, sa = math.cos(a), math.sin(a); P = [(0, 0), (.3, .5), (.62, .42), (1, 0), (.62, -.42), (.3, -.5)]; co.extend(tuple(ce + lat * (u + ca * x * L_ - sa * y * l_) + ha * (v + sa * x * L_ + ca * y * l_)) for x, y in P); fa.append(tuple(range(b_, b_ + 6)))
    for k in range(34):      # des branches qui traversent, laissant de grandes trouées
        u, v = rng.uniform(-1.5, 1.5), rng.choice([rng.uniform(.28, .95), rng.uniform(-.95, -.25)]); a = rng.uniform(-.9, .9)
        for j in range(9): feuille(u + j * .045 * math.cos(a), v + j * .045 * math.sin(a), rng.uniform(.09, .15), rng.uniform(.035, .06), a + (-1) ** j * rng.uniform(.5, 1.0))
    g = objet("feuillage", co, fa, B.uni("#203018", 1)); g.visible_camera = g.visible_diffuse = g.visible_glossy = g.visible_transmission = False
    for (u, v, w_, h_) in ((-.62, 0, .05, 3), (.95, 0, .05, 3), (0, .42, 4, .045)): me = objet("montant", [tuple(ce + lat * (u + a_ * w_ / 2) + ha * (v + b_ * h_ / 2)) for a_, b_ in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(0, 1, 2, 3)], B.uni("#111111", 1)); me.visible_camera = me.visible_diffuse = me.visible_glossy = False
    B.COURANT[0] = "bureau"; B.surface(-1.9, -1.7, 2.0, 1.6, 1.6, 16, "#ffd3a0", (0, .2, .9)); B.surface(1.9, -2.2, 1.7, 1.4, 1.4, 6, "#ffdcb8", (.2, .2, .8))
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (*lin("#c9a27c"), 1); w.node_tree.nodes["Background"].inputs[1].default_value = .22
    c = bpy.data.cameras.new("c"); c.lens = 50; co_ = bpy.data.objects.new("c", c); bpy.context.collection.objects.link(co_); co_.location = (.02, -2.40, 1.14); co_.rotation_euler = (math.radians(85.9), 0, 0); sc.camera = co_; c.dof.use_dof = True; c.dof.focus_distance = 2.42; c.dof.aperture_fstop = 5.6
    q = sc.render; q.engine = "CYCLES"; q.resolution_x, q.resolution_y = int(1920 / div), int(1080 / div); y = sc.cycles; y.device = "CPU"; y.samples = rayons; y.use_adaptive_sampling = True; y.adaptive_threshold = .015; y.use_denoising = True; y.denoiser = "OPENIMAGEDENOISE"; y.max_bounces = 10; y.transmission_bounces = 8; y.sample_clamp_indirect = 8; y.caustics_reflective = y.caustics_refractive = False
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = .15; q.image_settings.file_format = "PNG"; q.dither_intensity = 1.2; q.image_settings.color_mode = "RGB"; return sc
if __name__ == "__main__":
    a = sys.argv; opt = lambda n, d: a[a.index(n) + 1] if n in a else d; t0 = time.time(); sc = scene(float(opt("--div", 1)), int(opt("--rayons", 200))); sc.render.filepath = str(pathlib.Path(a[1]).resolve()); bpy.ops.render.render(write_still=True); print("image", round(time.time() - t0, 1), "s", flush=True)
