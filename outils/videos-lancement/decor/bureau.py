"""Le même bureau, trois fois : la nuit, la nuit de plus près, le matin (vidéo 3).
Trois calques par vue, éclairés ensemble (la parallaxe reste juste) : <vue>-fond.png, <vue>-bureau.png, <vue>-avant.png.

usage : venv/bin/python bureau.py <nuit|serre|matin> <dossier> [--essai] [--calque fond,bureau,avant|tout] [--cadre x0,y0,x1,y1] [--rayons n] [--div n]
Avant : installer.sh, puis polyhaven.py (modele, matiere, ciel) pour les noms de MODELES, MATIERES et le ciel kloppenheim_06_puresky.
"""
import sys, math, pathlib, time
import numpy as np
import bpy
from mathutils import Vector, Matrix
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from decor import uni as _uni, lin, ASSETS

ICI = pathlib.Path(__file__).resolve().parent
rng = np.random.default_rng(19)
CACHE = {}
def uni(hexa, rough=.6, lum=0, metal=0):
    k = (hexa, rough, lum, metal)
    if k not in CACHE: CACHE[k] = _uni(hexa, rough, lum, metal)
    return CACHE[k]
COURANT = ["bureau"]                     # calque auquel appartiennent les objets que l'on pose
def range_(o):
    o["calque"] = COURANT[0]; return o

# ───────────── matières ─────────────
def texture(nom, echelle=1.0, teinte=None, rough=None, relief=.5, rot=0, brillant=None):
    m = bpy.data.materials.new(nom); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (echelle,) * 3; mp.inputs["Rotation"].default_value = [math.radians(a) for a in (rot if isinstance(rot, tuple) else (0, 0, rot))]
    l.new(tc.outputs["Object"], mp.inputs[0])
    def img(f, coul):
        i = n.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(str(ASSETS / nom / f"{f}.jpg")); i.projection = "BOX"; i.projection_blend = .15
        if not coul: i.image.colorspace_settings.name = "Non-Color"
        l.new(mp.outputs[0], i.inputs[0]); return i
    c = img("couleur", True); sortie = c.outputs[0]
    if teinte is not None:
        mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1; mx.inputs[7].default_value = (*(np.array(teinte)), 1); l.new(sortie, mx.inputs[6]); sortie = mx.outputs[2]
    l.new(sortie, b.inputs["Base Color"])
    if rough is None: l.new(img("rugosite", False).outputs[0], b.inputs["Roughness"])
    else: b.inputs["Roughness"].default_value = rough
    nm = n.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = relief; l.new(img("normale", False).outputs[0], nm.inputs[1]); l.new(nm.outputs[0], b.inputs["Normal"])
    if brillant: b.inputs["Coat Weight"].default_value = brillant; b.inputs["Coat Roughness"].default_value = .12
    return m

def par_sommet(nom, rough=.85, trans=.0):
    m = bpy.data.materials.new(nom); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    a = n.new("ShaderNodeAttribute"); a.attribute_name = "Col"; l.new(a.outputs["Color"], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    return m

_CUBE = ([(-.5, -.5, -.5), (.5, -.5, -.5), (.5, .5, -.5), (-.5, .5, -.5), (-.5, -.5, .5), (.5, -.5, .5), (.5, .5, .5), (-.5, .5, .5)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def boite(x, y, z, dx, dy, dz, mat, rot=(0, 0, 0), arr=.002, parent=None, seg=3):
    """boîte posée : (x, y) centre, z = dessous"""
    me = bpy.data.meshes.new("boite"); me.from_pydata([(a * dx, b * dy, c * dz) for a, b, c in _CUBE[0]], [], _CUBE[1]); me.materials.append(mat)
    o = bpy.data.objects.new("boite", me); bpy.context.collection.objects.link(o); o.location = (x, y, z + dz / 2); o.rotation_euler = [math.radians(a) for a in rot]
    if arr:
        b = o.modifiers.new("arrondi", "BEVEL"); b.width = arr; b.segments = seg; b.limit_method = "ANGLE"
        for p in me.polygons: p.use_smooth = True
    if parent: o.parent = parent
    return range_(o)
def lot(boites, mat):
    """des centaines de boîtes d'une même matière en un seul maillage"""
    co = []; fa = []
    for k, (x, y, z, dx, dy, dz) in enumerate(boites): co += [(x + a * dx, y + b * dy, z + c * dz) for a, b, c in _CUBE[0]]; fa += [tuple(i + 8 * k for i in f) for f in _CUBE[1]]
    me = bpy.data.meshes.new("lot"); me.from_pydata(co, [], fa); me.materials.append(mat); o = bpy.data.objects.new("lot", me); bpy.context.collection.objects.link(o); return range_(o)

def modele(ident, x, y, z, rot=0, ech=1, garder=None, incl=(0, 0), origine=None):
    """importe un modèle Poly Haven ; `garder` : préfixes des seules pièces voulues ; `origine` : point du modèle amené en (x, y, z)"""
    avant = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=str(ASSETS / ident / f"{ident}.gltf")); neufs = [o for o in bpy.data.objects if o not in avant]
    vide = bpy.data.objects.new(ident, None); bpy.context.collection.objects.link(vide)
    for o in neufs:
        if garder and o.type == "MESH" and not any(o.name.startswith(g) for g in garder): bpy.data.objects.remove(o); continue
        range_(o)
        if o.parent is None: o.parent = vide
    if origine: 
        for o in vide.children: o.location = Vector(o.location) - Vector(origine)
    vide.location = (x, y, z); vide.rotation_euler = (math.radians(incl[0]), math.radians(incl[1]), math.radians(rot)); vide.scale = (ech,) * 3
    return vide

# ───────────── papier ─────────────
PAPIER = None
def pages():
    """quatre pages imprimées, illisibles de loin, sans aucune marque"""
    from PIL import Image, ImageDraw, ImageFont
    d = ICI / "objets" / "pages"; d.mkdir(exist_ok=True, parents=True)
    fb = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; ft = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    for k, titre in enumerate(["FACTURE", "BON DE LIVRAISON", "RELEVÉ", "DEVIS"]):
        r = np.random.default_rng(k + 3); im = Image.new("RGB", (840, 1188), (246, 244, 239)); g = ImageDraw.Draw(im); F = lambda s, b=False: ImageFont.truetype(fb if b else ft, s)
        g.text((70, 70), titre, fill=(28, 28, 32), font=F(46, True)); g.text((70, 134), f"N° {r.integers(1000, 9999)}", fill=(90, 90, 96), font=F(24))
        for i in range(4): g.rectangle((520, 74 + i * 26, 520 + r.integers(140, 250), 84 + i * 26), fill=(120, 120, 126))
        for i in range(3): g.rectangle((70, 210 + i * 26, 70 + r.integers(160, 300), 220 + i * 26), fill=(150, 150, 154))
        y = 340; g.rectangle((70, y, 770, y + 40), fill=[(196, 44, 38), (52, 58, 72), (40, 40, 44), (120, 100, 70)][k])
        for i in range(13):
            y += 46; g.line((70, y + 40, 770, y + 40), fill=(206, 204, 200), width=2); g.rectangle((82, y + 14, 82 + r.integers(140, 340), y + 26), fill=(96, 96, 102)); g.rectangle((560, y + 14, 610, y + 26), fill=(130, 130, 134)); g.rectangle((680, y + 14, 756, y + 26), fill=(60, 60, 66))
        g.rectangle((520, 1000, 770, 1056), fill=(34, 34, 38)); g.text((536, 1012), "TOTAL", fill=(255, 255, 255), font=F(26, True))
        im.save(d / f"page{k}.png")
    ms = []
    for k in range(4):
        m = bpy.data.materials.new(f"page{k}"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; i = n.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(str(d / f"page{k}.png")); l.new(i.outputs[0], n["Principled BSDF"].inputs["Base Color"]); n["Principled BSDF"].inputs["Roughness"].default_value = .8; ms.append(m)
    return ms

def feuille(x, y, z, rot, k, courbe=.0, incl=(0, 0), w=.21, h=.297):
    """une feuille imprimée, légèrement cornée"""
    nx, ny = 14, 18; X, Y = np.meshgrid(np.linspace(-.5, .5, nx), np.linspace(-.5, .5, ny)); ph = rng.random(3) * 6.28
    Z = courbe * ((X * 2) ** 2 * .5 + (Y * 2) ** 2 * .35 + .25 * np.sin(X * 3 + ph[0]) + .8 * np.clip(X + Y - .55, 0, 1) ** 1.3)
    co = np.stack([X * w, Y * h, Z - Z.min()], -1).reshape(-1, 3); idx = np.arange(nx * ny).reshape(ny, nx); f = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4)
    me = bpy.data.meshes.new("feuille"); me.from_pydata(co.tolist(), [], f.tolist()); uv = me.uv_layers.new(); U = np.stack([X + .5, Y + .5], -1).reshape(-1, 2)
    for lo in me.loops: uv.data[lo.index].uv = U[lo.vertex_index]
    for p in me.polygons: p.use_smooth = True
    me.materials.append(PAGES[k % 4]); o = bpy.data.objects.new("feuille", me); bpy.context.collection.objects.link(o); o.location = (x, y, z + .0006); o.rotation_euler = (math.radians(incl[0]), math.radians(incl[1]), math.radians(rot))
    s = o.modifiers.new("e", "SOLIDIFY"); s.thickness = .0004
    return range_(o)

def pile(x, y, z, haut, rot=0, w=.21, h=.297, desordre=1.0, chemises=.05, derive=.0, graine=0, dessus=True, onglets=True):
    """Pile de documents : des centaines de liasses minces, décalées, avec chemises cartonnées et onglets qui dépassent. Rend la hauteur."""
    r = np.random.default_rng(graine + 100); co = []; fa = []; cl = []; zz = 0; b = 0; dx = dy = 0; an = 0
    chem = [lin(c) for c in ("#c9a15a", "#b4452f", "#5d6b78", "#d8c08a", "#8d3a2c")]; ong = [lin(c) for c in ("#e8452b", "#f0b429", "#3f7fb5", "#ef7d57")]
    def bloc(cx, cy, z0, sx, sy, e, a, c, bombe=0):
        nonlocal b
        ca, sa = math.cos(a), math.sin(a); P = np.array([[-sx, -sy, 0], [sx, -sy, 0], [sx, sy, 0], [-sx, sy, 0], [-sx, -sy, e], [sx, -sy, e], [sx, sy, e], [-sx, sy, e]]) * [.5, .5, 1]
        P[:, 2] += bombe * (np.abs(P[:, 0]) / sx * 2 * r.random(8)); Q = np.c_[P[:, 0] * ca - P[:, 1] * sa + cx, P[:, 0] * sa + P[:, 1] * ca + cy, P[:, 2] + z0]
        co.append(Q); fa.append(np.array([[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) + b); cl.append(np.repeat(np.array(c)[None], 8, 0)); b += 8
    while zz < haut:
        dx += r.normal(0, .0007) * desordre + derive * .0009; dy += r.normal(0, .0007) * desordre; an += r.normal(0, .002) * desordre
        if r.random() < chemises * .16 * 6 / 6:       # une chemise cartonnée, plus large, avec quelques feuilles dedans
            c = chem[r.integers(len(chem))]; bloc(dx + r.normal(0, .006), dy, zz, w * 1.1, h * 1.05, .0014, an + r.normal(0, .03), c); zz += .0016
            if onglets and r.random() < .7: bloc(dx + r.uniform(-.06, .06), dy - h * .55, zz - .001, .055, .03, .001, an, c)
            continue
        e = r.uniform(.0005, .0022); t = r.uniform(.80, .97); ton = np.array([1, .985, .95]) * lin("#f6f2e8") * t
        if r.random() < .05: ton = lin("#e9dcb8") * t
        big = r.random() < .06
        bloc(dx + r.normal(0, .0016 if not big else .012) * desordre, dy + r.normal(0, .0016 if not big else .012) * desordre, zz, w, h, e, an + r.normal(0, .008 if not big else .07) * desordre, ton); zz += e + r.uniform(.0001, .0006)
        if onglets and r.random() < .035: bloc(dx + r.uniform(-.08, .08), dy - h * .5, zz - .0006, .016, .034, .0006, an + r.normal(0, .06), ong[r.integers(4)])
    co = np.concatenate(co); fa = np.concatenate(fa); cl = np.concatenate(cl)
    me = bpy.data.meshes.new("pile"); me.from_pydata(co.tolist(), [], fa.tolist()); at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); at.data.foreach_set("color", np.c_[cl, np.ones(len(cl))].astype(np.float32).ravel()); me.materials.append(PAPIER)
    o = bpy.data.objects.new("pile", me); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (0, 0, math.radians(rot)); range_(o)
    if dessus:
        for q in range(2):
            a = math.radians(rot); px = dx * math.cos(a) - dy * math.sin(a); py = dx * math.sin(a) + dy * math.cos(a)
            feuille(x + px + r.normal(0, .008), y + py + r.normal(0, .008), z + zz + .0008 * q, rot + math.degrees(an) + r.normal(0, 7 * desordre) + (0 if h > w else 90), int(r.integers(4)), .006 + .01 * q)
    return z + zz

def classeur(x, y, z, coul, rot=0, couche=False, l=.072, incl=0):
    """classeur à levier : dos, étiquette, œillet"""
    g = bpy.data.objects.new("classeur", None); bpy.context.collection.objects.link(g); m = uni(coul, .55); blanc = uni("#efece4", .8); metal = uni("#c9c9cc", .25, metal=1); pap = uni("#e9e4d8", .9)
    boite(0, 0, 0, l, .285, .315, m, parent=g, arr=.003); boite(0, .006, .006, l - .008, .284, .303, pap, parent=g, arr=0)
    boite(0, -.1432, .15, l * .72, .0012, .125, blanc, parent=g, arr=0); boite(0, -.1440, .235, l * .5, .001, .010, uni("#2a2a2e", .8), parent=g, arr=0); boite(0, -.1440, .205, l * .38, .001, .006, uni("#7a7a80", .8), parent=g, arr=0)
    bpy.ops.mesh.primitive_torus_add(major_radius=.0115, minor_radius=.0022, location=(0, -.1435, .055), rotation=(math.pi / 2, 0, 0)); t = bpy.context.object; t.data.materials.append(metal); t.parent = g; range_(t)
    g.location = (x, y, z); g.rotation_euler = (0, math.radians(90 if couche else incl), math.radians(rot)); 
    if couche: g.rotation_euler = (Matrix.Rotation(math.radians(rot), 4, "Z") @ Matrix.Rotation(math.radians(90), 4, "Y")).to_euler(); g.location = (x, y, z + l / 2)
    return g

def tasse(x, y, z, coul="#e9e6df", rot=0, plein=True):
    g = bpy.data.objects.new("tasse", None); bpy.context.collection.objects.link(g); m = uni(coul, .22); prof = [(0, .0), (.034, 0), (.039, .004), (.041, .02), (.041, .092), (.0385, .094), (.037, .09), (.0365, .012), (0, .01)]
    n = 48; co = [(p[0] * math.cos(a), p[0] * math.sin(a), p[1]) for p in prof for a in np.linspace(0, 2 * math.pi, n, endpoint=False)]; f = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(prof) - 1) for j in range(n)]
    me = bpy.data.meshes.new("tasse"); me.from_pydata(co, [], f); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new("tasse", me); bpy.context.collection.objects.link(o); o.parent = g; range_(o)
    bpy.ops.mesh.primitive_torus_add(major_radius=.024, minor_radius=.0052, location=(.052, 0, .048), rotation=(math.pi / 2, 0, 0), major_segments=40); t = bpy.context.object; t.scale = (.85, 1.12, 1); t.data.materials.append(m); t.parent = g; range_(t)
    for p in t.data.polygons: p.use_smooth = True
    if plein: bpy.ops.mesh.primitive_cylinder_add(radius=.0372, depth=.001, location=(0, 0, .078), vertices=48); c = bpy.context.object; c.data.materials.append(uni("#1c0d06", .08)); c.parent = g; range_(c)
    g.location = (x, y, z); g.rotation_euler = (0, 0, math.radians(rot)); return g

def portable(x, y, z, rot=0, ouvert=True, ecran=2.2):
    g = bpy.data.objects.new("portable", None); bpy.context.collection.objects.link(g); alu = uni("#8f9196", .32, metal=1); noir = uni("#101114", .5)
    boite(0, 0, 0, .335, .232, .013, alu, parent=g, arr=.005); boite(0, .022, .0131, .29, .105, .0006, noir, parent=g, arr=.002)
    if ouvert:
        e = bpy.data.objects.new("ecran", None); bpy.context.collection.objects.link(e); e.parent = g; e.location = (0, .112, .014); e.rotation_euler = (math.radians(-16), 0, 0)
        boite(0, 0, 0, .335, .006, .222, alu, parent=e, arr=.004); boite(0, -.0034, .006, .322, .001, .207, noir, parent=e, arr=0)
        s = boite(0, -.0042, .012, .312, .0006, .195, uni("#cfe0ff", .6, lum=ecran), parent=e, arr=0)
    else: boite(0, 0, .0135, .335, .232, .006, alu, parent=g, arr=.004)
    g.location = (x, y, z); g.rotation_euler = (0, 0, math.radians(rot)); return g

def lampe_de_bureau(x, y, z, rot, allumee=True, force=30, incl=14, ech=1.04):
    """lampe d'architecte Poly Haven + ampoule. rot = -90 : la tête regarde vers +x ; -130 : vers la droite et la caméra. incl relève la tête."""
    modele("desk_lamp_arm_01", x, y, z, rot, ech, incl=(incl, 0))
    M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(rot), 4, "Z") @ Matrix.Rotation(math.radians(incl), 4, "X") @ Matrix.Scale(ech, 4)
    if allumee:
        p = M @ Vector(BULBE); q = M @ Vector(VISEE)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.031, location=p, segments=24, ring_count=16); a = bpy.context.object; a.data.materials.append(uni("#ffcf94", .5, lum=60)); range_(a); a.visible_shadow = False
        for p_ in a.data.polygons: p_.use_smooth = True
        L = bpy.data.lights.new("lampe", "SPOT"); L.energy = force; L.color = lin("#ffbe7a"); L.spot_size = math.radians(150); L.spot_blend = .6; L.shadow_soft_size = .022; o = bpy.data.objects.new("lampe", L); o.location = p + (q - p).normalized() * .03; o.rotation_euler = (q - p).to_track_quat("-Z", "Y").to_euler(); bpy.context.collection.objects.link(o)
BULBE = (-.022, .215, .640); VISEE = (-.022, .33, .38)

def surface(x, y, z, sx, sy, e, c, vers):
    L = bpy.data.lights.new("s", "AREA"); L.energy = e; L.color = lin(c); L.shape = "RECTANGLE"; L.size = sx; L.size_y = sy; o = bpy.data.objects.new("s", L); o.location = (x, y, z); o.rotation_euler = (Vector(vers) - o.location).to_track_quat("-Z", "Y").to_euler(); o.visible_camera = False; bpy.context.collection.objects.link(o); return o

# ───────────── la pièce ─────────────
TOP = .815
def piece(s):
    COURANT[0] = "fond"; nuit = s["nuit"]
    mur = texture("painted_plaster_wall", .55, teinte=lin("#b9a58c") * 1.15, rough=.9, relief=.35, rot=(90, 0, 0)); sol = texture("herringbone_parquet", .8, teinte=(.62, .5, .42), relief=.5, brillant=.25)
    noyer = texture("walnut_veneer", 1.1, teinte=(.86, .7, .6), rough=.42, relief=.3, rot=(0, 90, 90), brillant=.12); blanc = uni("#d9d3c6", .6); noir = uni("#17161a", .5)
    boite(0, -1.52, -.05, 12, 8, .05, sol, arr=0)
    # mur du fond percé d'une grande fenêtre (x de .42 à 2.55, z de .92 à 2.42) ; soubassement en noyer
    F = (.42, 2.62, .96, 2.46); Y = 2.35
    boite(-2.79, Y + .1, 0, 6.42, .2, 3.1, mur, arr=0); boite(4.3, Y + .1, 0, 3.36, .2, 3.1, mur, arr=0); boite(1.52, Y + .1, 0, 2.2, .2, F[2], mur, arr=0); boite(1.52, Y + .1, F[3], 2.2, .2, .7, mur, arr=0)
    for i in range(18): boite(-3.9 + i * .47, Y - .012, .1, .462, .024, .78, noyer, arr=.004)
    boite(.3, Y - .02, .88, 9, .05, .035, noyer, arr=.006); boite(.3, Y - .02, 0, 9, .04, .1, noyer, arr=.004)
    boite(-3.0, 0, 0, .2, 6, 3.1, mur, arr=0); boite(0, -1.52, 3.05, 12, 8, .05, blanc, arr=0)
    # cadre de fenêtre et stores vénitiens
    for x in (F[0], (F[0] + F[1]) / 2, F[1]): boite(x, Y + .03, F[2], .055, .07, F[3] - F[2], noir, arr=.004)
    for z in (F[2], F[3] - .055): boite((F[0] + F[1]) / 2, Y + .03, z, F[1] - F[0], .07, .055, noir, arr=.004)
    boite((F[0] + F[1]) / 2, Y - .06, F[2] - .045, F[1] - F[0] + .18, .2, .035, noyer, arr=.006)
    lame = uni("#cfc4b0", .5); n = 40
    for i in range(n):
        z = F[3] - .04 - i * .036
        if z < s["store_bas"]: break
        boite((F[0] + F[1]) / 2, Y - .035, z, F[1] - F[0] + .06, .034, .0016, lame, rot=(s["store_incl"], 0, 0), arr=0)
    if s["store_bas"] > F[2] + .1: 
        for i in range(7): boite((F[0] + F[1]) / 2, Y - .035, s["store_bas"] - .004 - i * .005, F[1] - F[0] + .06, .034, .002, lame, arr=0)
    for x in (F[0] + .35, F[1] - .35): boite(x, Y - .055, s["store_bas"] - .02, .003, .003, F[3] - s["store_bas"], uni("#d8cfbd", .8), arr=0)
    boite((F[0] + F[1]) / 2, Y - .035, F[3] - .02, F[1] - F[0] + .08, .05, .04, lame, arr=.004)
    # étagère : classeurs, cartons
    modele("steel_frame_shelves_03", -1.62, Y - .42, 0, 0, .86)
    e = .86; X0 = -1.62; tab = [(-1.0, -.06, .655), (-1.0, -.06, 1.195), (.03, 1.26, .53), (.03, 1.26, .80), (.03, 1.26, 1.375)]
    cols = ["#23242a", "#7d2419", "#2c3a49", "#c2b79f", "#3b3a3d", "#8f3322", "#1d2f33", "#a78f62"]
    r = np.random.default_rng(7)
    for (a, b, z) in [(-.98, -.06, .632), (-.98, -.06, 1.175), (.04, 1.24, .632), (.04, 1.24, 1.02), (.04, 1.24, 1.60), (-.98, 1.24, 2.31)]:
        x = X0 + a * e + .05; fin = X0 + b * e - .04
        while x < fin:
            if r.random() < .12: x += .05 + r.random() * .1; continue
            if r.random() < (.16 if nuit else .1) and fin - x > .3: pile(x + .13, Y - .46, z * e + .012, r.uniform(.06, .17), rot=r.normal(0, 4), graine=int(r.integers(999)), dessus=False); x += .28; continue
            classeur(x + .04, Y - .45, z * e + .012, cols[r.integers(len(cols))], incl=r.normal(0, .8)); x += .078
    if s.get("horloge"):
        h, m_, sec = s["horloge"]; v = modele("wall_clock", s["pos_horloge"][0], Y - .003, s["pos_horloge"][1], 0, 1.0)
        for o in v.children_recursive:   # les aiguilles : angle natif relevé sur le modèle (10 h 10)
            if "hours" in o.name: o.rotation_mode = "XYZ"; o.rotation_euler = (o.rotation_euler[0], math.radians((h % 12 + m_ / 60) * 30 - 305), o.rotation_euler[2])
            elif "minute" in o.name: o.rotation_mode = "XYZ"; o.rotation_euler = (o.rotation_euler[0], math.radians(m_ * 6 - 60), o.rotation_euler[2])
    # dehors
    if nuit:
        rr = np.random.default_rng(12); boite(8, 90, -10, 260, .1, 90, uni("#2c4f96", 1, lum=s.get("ciel_nuit", .5)), arr=0); sombres = []; lum = {}
        for k in range(34):      # immeubles : volumes sombres percés de fenêtres allumées, que la profondeur de champ change en ronds
            x = -26 + k * 2.5 + rr.normal(0, .8); hh = rr.choice([rr.uniform(-2, 4), rr.uniform(3, 9)], p=[.65, .35]); y = rr.uniform(24, 60); L = rr.uniform(3, 6); sombres.append((x, y, (hh - 8) / 2, L, 4, 8 + hh))
            for _ in range(int(max(0, hh + 5) * 2.2)): lum.setdefault((["#ffc27a", "#ffd9a6", "#ff9d4d", "#bcd4ff", "#ffb066"][rr.integers(5)], int(rr.integers(3))), []).append((x + rr.uniform(-L / 2 + .3, L / 2 - .3), y - 2.05, rr.uniform(-5, hh - .4), .34, .02, .34))
        for k in range(130): lum.setdefault((["#ff5a30", "#ffb45e", "#ffe0b0", "#ff2d1a", "#cfe2ff"][rr.integers(5)], 3), []).append((rr.uniform(-8, 30), rr.uniform(18, 26), rr.uniform(-4.5, .9), .2, .2, .2))
        lot(sombres, uni("#0a0f1c", 1))
        for (c, i), v in lum.items(): lot(v, uni(c, 1, lum=[5, 12, 24, 46][i]))
    else:
        rr = np.random.default_rng(12); plans = [[], [], []]; vitres = []
        for k in range(34):      # la même ville au matin, dans la brume
            x = -26 + k * 2.5 + rr.normal(0, .8); hh = rr.choice([rr.uniform(-2, 4), rr.uniform(3, 9)], p=[.65, .35]); y = rr.uniform(24, 60); L = rr.uniform(3, 6); plans[min(2, int((y - 24) / 12))].append((x, y, (hh - 8) / 2, L, 4, 8 + hh))
            vitres += [(x + a, y - 2.03, b, .5, .02, .55) for a in np.arange(-L / 2 + .6, L / 2 - .3, .95) for b in np.arange(-5, hh - .7, 1.15)]
        for c, v in zip(("#8d8f94", "#a3a6ab", "#bcbdbd"), plans):
            if v: lot(v, uni(c, 1, lum=.55))
        lot(vitres, uni("#6f7b88", .2, lum=.35))

def mobilier(s):
    COURANT[0] = "bureau"; nuit = s["nuit"]
    modele("metal_office_desk", 0, 0, 0, 180)
    noyer = texture("walnut_veneer", 1.25, teinte=(.92, .74, .62), rough=.34, relief=.25, rot=(0, 0, 90), brillant=.3); boite(0, 0, .786, 2.04, .97, .028, noyer, arr=.006)
    COURANT[0] = "bureau"; modele("mid_century_lounge_chair", *s["fauteuil"])

def nuit(s):
    piece(s); mobilier(s); COURANT[0] = "bureau"; p = s.get("plus", 1.0)
    lampe_de_bureau(*s.get("pos_lampe", (-.42, .40)), TOP + .06, s.get("rot_lampe", -128), force=s["lampe"])
    portable(.13, .06, TOP, 172, ecran=2.6)
    # piles, de gauche à droite
    pile(-.80, -.12, TOP, .34 * p, rot=4, graine=1, derive=.3); pile(-.55, -.24, TOP, .17 * p, rot=-9, graine=2); pile(-.87, .24, TOP, .52 * p, rot=-3, graine=3, derive=.5)
    pile(.56, .16, TOP, .46 * p, rot=5, graine=4, derive=-.4); pile(.83, -.10, TOP, .60 * p, rot=-4, graine=5, derive=.2); pile(.60, -.23, TOP, .24 * p, rot=11, graine=6); pile(.86, .26, TOP, .40 * p, rot=2, graine=7)
    # sur le plateau
    for (x, y, r, k) in [(-.22, -.27, 14, 0), (-.13, -.22, -8, 1), (.14, -.30, 5, 3), (.34, -.22, -21, 2), (-.33, .1, 40, 2)]: feuille(x, y, TOP + .001 + .0009 * k, r, k, .008)
    tasse(-.33, -.30, TOP, rot=200); tasse(.36, -.02, TOP, "#8f2a1c", rot=30); tasse(-.06, .32, TOP, "#d9d4c8", 80)
    modele("stationery_supplies", .02, -.33, TOP + .002, 24, garder=["stationery_supplies_pen_red"]); modele("vintage_stapler", -.02, -.38, TOP + .01, -160)
    classeur(.60, -.23, TOP + .24 * p + .006, "#7d2419", rot=96, couche=True); classeur(-.55, -.24, TOP + .17 * p + .006, "#23242a", rot=82, couche=True)
    COURANT[0] = "bureau"
    # au sol : cartons d'archives qui débordent
    modele("cardboard_box_01", -1.30, -.12, .0, 12, 1.15); modele("cardboard_box_01", -1.28, -.10, .39, -8, 1.05); pile(-1.28, -.12, .74, .16, rot=9, graine=11)
    modele("cardboard_box_01", 1.36, .0, .0, 100, 1.2); pile(1.35, -.03, .40, .34, rot=-6, graine=12)
    COURANT[0] = "avant"
    if s.get("avant"):
        for a in s["avant"]:
            if a[0] == "pile": pile(*a[1:4], a[4], rot=a[5], graine=a[6])
            else: classeur(*a[1:5], rot=a[5], couche=True)
    # lumière : ville bleue par la fenêtre, couloir chaud derrière la caméra
    surface(1.5, 2.18, 1.72, 2.0, 1.4, s["bleu"], "#6f97ff", (1.5, -4, 1.0)); surface(-2.2, -3.4, 2.5, 2.2, 1.4, s["couloir"], "#ff9a55", (0, .4, .9)); surface(3.2, -1.6, 2.4, 1.4, 1.4, s["couloir"] * .28, "#ff8a4a", (.6, 0, .9))
    surface(-1.6, 1.3, 2.5, .8, .3, s["couloir"] * .35, "#ffb070", (-1.6, 2.3, 1.2))

def matin(s):
    piece(s); mobilier(s); COURANT[0] = "bureau"
    lampe_de_bureau(*s.get("pos_lampe", (-.42, .40)), TOP + .06, s.get("rot_lampe", -128), allumee=False); portable(.10, .04, TOP, 176, ecran=1.2)
    pile(.70, -.02, TOP, .012, rot=3, graine=31, desordre=.25, chemises=0, onglets=False, dessus=False); feuille(.70, -.02, TOP + .0135, 3, 0, .002)
    modele("stationery_supplies", .905, -.05, TOP + .002, 88, garder=["stationery_supplies_pen_red"]); tasse(.40, -.12, TOP, rot=-30); classeur(-.86, .1, TOP, "#7d2419", rot=84, couche=True); classeur(-.86, .1, TOP + .074, "#c2b79f", rot=80, couche=True)
    modele("potted_plant_02", -1.42, .55, 0, 40, 1.35)
    COURANT[0] = "fond"; modele("pachira_aquatica_01", 2.72, 1.62, .0, 0, 1.15, garder=["pachira_aquatica_01_bark_c", "pachira_aquatica_01_leaves_c"], origine=(2.05, .1, 0))
    COURANT[0] = "avant"
    surface(1.5, 2.18, 1.72, 2.1, 1.45, s["ciel"], "#dbe8ff", (1.5, -4, 1.0)); surface(-1.5, -3.4, 2.6, 3.4, 1.8, s["remplissage"], "#ffe3c4", (0, .4, .9))

def rendre(vue, sortie, essai=False, calque="tout", cadre=None, rayons=None, div=None):
    global PAPIER, PAGES
    s = VUES[vue]; t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; PAPIER = par_sommet("papier"); PAGES = pages()
    w = bpy.data.worlds.new("monde"); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links
    if s["nuit"]: n["Background"].inputs[0].default_value = (*lin("#101a30"), 1); n["Background"].inputs[1].default_value = .25
    else:
        e = n.new("ShaderNodeTexEnvironment"); e.image = bpy.data.images.load(str(ASSETS / f"{s['hdri']}.hdr")); tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(s["rot_ciel"])); l.new(tc.outputs["Generated"], mp.inputs[0]); l.new(mp.outputs[0], e.inputs[0]); l.new(e.outputs[0], n["Background"].inputs[0]); n["Background"].inputs[1].default_value = s["force_ciel"]
        L = bpy.data.lights.new("soleil", "SUN"); L.energy = s["soleil"][0]; L.angle = math.radians(.6); L.color = lin(s["soleil"][3]); o = bpy.data.objects.new("soleil", L); o.rotation_euler = Vector(s["soleil"][1:3] and (s["soleil"][1][0], s["soleil"][1][1], s["soleil"][1][2])).to_track_quat("-Z", "Y").to_euler(); bpy.context.collection.objects.link(o)
    (nuit if s["nuit"] else matin)(s)
    c = bpy.data.cameras.new("cam"); c.lens = s["focale"]; co = bpy.data.objects.new("cam", c); bpy.context.collection.objects.link(co); co.location = s["camera"]; co.rotation_euler = (Vector(s["vise"]) - co.location).to_track_quat("-Z", "Y").to_euler(); sc.camera = co
    c.dof.use_dof = True; c.dof.focus_distance = s["diaph"][0]; c.dof.aperture_fstop = s["diaph"][1]; c.dof.aperture_blades = 0
    W, H = s.get("taille", (2880, 1620)); d = div or ((4 if s["nuit"] and W > 2500 else 3.2) if essai else 1); sc.render.resolution_x = int(W / d); sc.render.resolution_y = int(H / d)
    sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = rayons or (40 if essai else s.get("rayons", 160)); sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .05 if essai else .018; sc.cycles.use_denoising = True; sc.cycles.denoiser = "OPENIMAGEDENOISE"; sc.cycles.max_bounces = 8; sc.cycles.sample_clamp_indirect = 6; sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = s.get("look", "AgX - Medium High Contrast"); sc.view_settings.exposure = s.get("expo", 0)
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_depth = "8"; sortie = pathlib.Path(sortie); sortie.mkdir(parents=True, exist_ok=True)
    if cadre: sc.render.use_border = True; sc.render.use_crop_to_border = True; sc.render.border_min_x, sc.render.border_min_y, sc.render.border_max_x, sc.render.border_max_y = cadre[0], 1 - cadre[3], cadre[2], 1 - cadre[1]
    ordre = ["tout"] if calque == "tout" else calque.split(",")
    for q in ordre:
        for o in bpy.data.objects:
            if o.type == "MESH": o.visible_camera = q == "tout" or o.get("calque", "fond") == q
        tr = q in ("bureau", "avant"); sc.render.film_transparent = tr; sc.render.image_settings.color_mode = "RGBA" if tr else "RGB"
        sc.render.filepath = str(sortie / f"{vue}-{q}{'-detail' if cadre else ''}.png"); bpy.ops.render.render(write_still=True); print(vue, q, round(time.time() - t0), "s", flush=True)

VUES = {
    "nuit": dict(nuit=True, camera=(-.12, -3.05, 1.36), vise=(.02, 0, 1.035), focale=36.5, diaph=(2.85, 1.35), store_bas=1.32, store_incl=18, horloge=(19, 42, 0), pos_horloge=(.16, 1.93), fauteuil=(.22, 1.0, 0, -24, 1.08),
                 lampe=150, bleu=70, couloir=26, expo=.95, ciel_nuit=.42, taille=(3072, 1728), pos_lampe=(-.33, .40), avant=[("classeur", -.80, -1.66, .60 + .074 * i, c, a) for i, (c, a) in enumerate([("#1b1c20", 70), ("#5e1b12", 84), ("#17242a", 62), ("#1b1c20", 78)])]),
    "serre": dict(nuit=True, plus=1.5, camera=(.5, -2.05, 1.34), vise=(.0, .05, 1.12), focale=42, diaph=(2.05, 1.2), store_bas=1.32, store_incl=18, horloge=(21, 17, 0), pos_horloge=(.16, 1.93), fauteuil=(.22, 1.0, 0, -24, 1.08), taille=(2016, 1248),
                  lampe=150, bleu=70, couloir=26, expo=.95, ciel_nuit=.42, avant=[]),
    "matin": dict(nuit=False, camera=(-.12, -3.05, 1.36), vise=(.02, 0, 1.02), focale=39, diaph=(2.85, 1.25), store_bas=2.12, store_incl=4, horloge=(8, 2, 0), pos_horloge=(.16, 1.93), fauteuil=(.20, .98, 0, -14, 1.08), taille=(2016, 1248),
                  hdri="kloppenheim_06_puresky", rot_ciel=200, force_ciel=1.6, soleil=(38, (-.52, -.78, -.33), None, "#ffc88c"), ciel=95, remplissage=34, expo=.62, look="AgX - Medium High Contrast"),
}
if __name__ == "__main__":
    a = sys.argv; opt = lambda n, d=None: a[a.index(n) + 1] if n in a else d
    rendre(a[1], a[2], "--essai" in a, opt("--calque", "tout"), [float(v) for v in opt("--cadre").split(",")] if "--cadre" in a else None, int(opt("--rayons", 0)) or None, float(opt("--div", 0)) or None)
