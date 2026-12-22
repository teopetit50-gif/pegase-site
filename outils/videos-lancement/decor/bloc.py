"""Film 1 : UN objet, un bloc de quatre tiroirs, sous la lumière d'une nuit. Une image fixe par étape.
usage : venv/bin/python bloc.py <1…6> <dossier des mots (papiers.cjs)> <dossier de sortie> [--essai]
Tout est modelé ici. Sort une image linéaire (.npy), étalonnée ensuite par bloc-etalonne.py."""
import sys, math, pathlib, time, os
import numpy as np, bpy
from mathutils import Vector
import decor as D
E, PAP, OUT = int(sys.argv[1]), pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3]); essai = "--essai" in sys.argv; R = math.radians
t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; b = D.boite; lin = D.lin; OBJ = bpy.context.collection.objects

# ── l'heure : couleur du mur et du sol, lumière du ciel, soleil ou lune (élévation, azimut, couleur, force, douceur en degrés)
HEURES = {
    "soir": dict(mur="#e4cebf", ciel="#ccd3e6", amb=.70, clef=(19, -54, "#ffdfc4", 3.0, 4)),
    "nuit": dict(mur="#86a8c3", ciel="#9dbdd8", amb=.80, clef=(38, -52, "#dcedff", 1.75, 6)),
    "aube": dict(mur="#cfd3e2", ciel="#cbd7ec", amb=.82, clef=(16, -58, "#ffdcc8", 2.1, 5)),
    "matin": dict(mur="#d6dde3", ciel="#d2e1f0", amb=.80, clef=(30, -54, "#fff0de", 2.4, 4)),
    "jour": dict(mur="#dbe2e6", ciel="#d2e1f0", amb=.74, clef=(38, -52, "#fff3e4", 2.6, 3)),
}
L = HEURES[{1: "soir", 2: "nuit", 3: "nuit", 4: "aube", 5: "matin", 6: "jour"}[E]]
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (*lin(L["ciel"]), 1); w.node_tree.nodes["Background"].inputs[1].default_value = L["amb"]
def lampe(genre, force, coul, **k):
    s = bpy.data.lights.new(genre, genre); s.energy = force; s.color = lin(coul); [setattr(s, a, v) for a, v in k.items()]; o = bpy.data.objects.new(genre, s); OBJ.link(o); return o
el, az, co, fo, do = L["clef"]; s = lampe("SUN", fo, co, angle=R(do)); s.rotation_euler = Vector((math.sin(R(az)) * math.cos(R(el)), -math.cos(R(az)) * math.cos(R(el)), math.sin(R(el)))).to_track_quat("Z", "Y").to_euler()

# ── matières : une laque satinée, un intérieur corail, du papier
def laque(h, rug=.36, vernis=.22):
    m = D.uni(h, rug); q = m.node_tree.nodes["Principled BSDF"]; q.inputs["Coat Weight"].default_value = vernis; q.inputs["Coat Roughness"].default_value = .18; return m
def encre(nom, rug=.5):
    m = bpy.data.materials.new(nom); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; q = n["Principled BSDF"]; t = n.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(str(PAP / f"{nom}.png")); t.interpolation = "Cubic"; t.extension = "CLIP"; l.new(t.outputs[0], q.inputs["Base Color"]); l.new(t.outputs[1], q.inputs["Alpha"]); q.inputs["Roughness"].default_value = rug; q.inputs["Specular IOR Level"].default_value = .3; return m
BLANC, CORAIL, PAPIER, OMBRE = laque("#f1ece4"), D.uni("#f29a72", .75), D.uni("#fbf9f5", .8), D.uni("#57504a", .8)

# ── volumes
def fige(o, angle=32):
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.convert(target="MESH"); o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons)); o.data.set_sharp_from_angle(angle=R(angle)); return o
def galet(W, H, ep, ray, chant, mat, parent, p=(0, 0, 0), r=(0, 0, 0), axe=1, creux=()):
    """Un volume à coins ronds et chants adoucis, face à -y ; `creux` = volumes à retirer."""
    k = b(0, 0, 0, W, ep, H, mat, arr=0); at = k.data.attributes.new("bevel_weight_edge", "FLOAT", "EDGE"); v = k.data.vertices
    for i, e in enumerate(k.data.edges): d = v[e.vertices[0]].co - v[e.vertices[1]].co; at.data[i].value = 1. if abs(d[axe]) > max(abs(d[(axe + 1) % 3]), abs(d[(axe + 2) % 3])) else 0.
    m = k.modifiers.new("r", "BEVEL"); m.width = ray; m.segments = 20; m.limit_method = "WEIGHT"
    for c in creux: m = k.modifiers.new("c", "BOOLEAN"); m.object = c; m.solver = "EXACT"
    m = k.modifiers.new("a", "BEVEL"); m.width = chant; m.segments = 5; m.limit_method = "ANGLE"; m.angle_limit = R(50); m.use_clamp_overlap = True
    fige(k); [bpy.data.objects.remove(c) for c in creux]; k.parent = parent; k.location = p; k.rotation_euler = [R(a) for a in r]; return k
def pose(nom, parent, W, H, p, r=(0, 0, 0), rug=.5):
    """Une encre posée sur une face : coin bas gauche en p."""
    m = bpy.data.meshes.new(nom); m.from_pydata([(0, 0, 0), (W, 0, 0), (W, 0, H), (0, 0, H)], [], [(0, 1, 2, 3)]); u = m.uv_layers.new(name="uv"); [setattr(u.data[i], "uv", c) for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]
    o = bpy.data.objects.new(nom, m); OBJ.link(o); m.materials.append(encre(nom, rug)); o.parent = parent; o.location = p; o.rotation_euler = [R(a) for a in r]; o.visible_shadow = False; return o
def studio():
    """Sol et mur d'un seul tenant, sans angle ni ligne."""
    Y0, r = 1.7, 1.6; pts = [(-9., 0.), (Y0, 0.)] + [(Y0 + r * math.sin(a), r - r * math.cos(a)) for a in np.linspace(0, math.pi / 2, 40)[1:]] + [(Y0 + r, 9.)]; m = bpy.data.meshes.new("studio"); m.from_pydata([(x, y, z) for y, z in pts for x in (-14, 14)], [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(pts) - 1)]); m.polygons.foreach_set("use_smooth", [True] * len(m.polygons)); OBJ.link(bpy.data.objects.new("studio", m)); m.materials.append(D.uni(L["mur"], .95))
def camera(pos, vise, focale, dx=0, dy=0, net=None, diaph=0):
    c = bpy.data.cameras.new("cam"); c.lens = focale; c.shift_x = dx; c.shift_y = dy; o = bpy.data.objects.new("cam", c); OBJ.link(o); o.location = pos; o.rotation_euler = (Vector(vise) - o.location).to_track_quat("-Z", "Y").to_euler(); sc.camera = o
    if diaph: c.dof.use_dof = True; c.dof.aperture_fstop = diaph; c.dof.focus_distance = (Vector(net) - o.location).dot((Vector(vise) - o.location).normalized())

# ── le bloc : quatre façades affleurantes, une coupelle pour le doigt, un mot imprimé ; rien d'autre
BW, BH, BP, J, EF = 1.04, .84, .54, .005, .026; TW, TH = (BW - J) / 2, (BH - J) / 2; Z0 = .022
CASES = {"paiements": (0, 1), "factures": (1, 1), "devis": (0, 0), "contrats": (1, 0)}
def bloc(ouvre={}, tourne=-20, mots=True, embleme=None):
    g = D.groupe(0, 0, 0, tourne); b(0, .01, Z0 / 2, BW - .10, BP - .10, Z0, OMBRE, parent=g); T = {}; cr = []
    for i, j in CASES.values(): c = b((i - .5) * (TW + J), -.03, Z0 + TH / 2 + j * (TH + J), TW - .028, BP - .02, TH - .028, OMBRE, arr=0); cr.append(c)
    D_ = BP - EF - .003; corps = galet(BW, BH, D_, .012, .004, BLANC, g, (0, (EF + .003) / 2, 0), axe=1)   # le corps, plein
    corps.location = (0, (EF + .003) / 2, Z0 + BH / 2)
    for c in cr: c.parent = g
    bpy.context.view_layer.update()
    for c in cr: m = corps.modifiers.new("c", "BOOLEAN"); m.object = c; m.solver = "EXACT"; c.hide_render = True
    for nom, (i, j) in CASES.items():
        o = ouvre.get(nom, 0); t = D.groupe((i - .5) * (TW + J), -BP / 2 - o, Z0 + TH / 2 + j * (TH + J)); t.parent = g; T[nom] = t; r, d = .027, .0095; Rs = (r * r + d * d) / (2 * d); cu = (TW / 2 - .066, TH / 2 - .066)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=Rs, location=(cu[0], -EF / 2 - Rs + d, cu[1])); boule = bpy.context.object
        galet(TW, TH, EF, .011, .0022, BLANC, t, (0, EF / 2, 0), creux=[boule] if nom != embleme else [boule][:0]); 
        if nom == embleme: bpy.data.objects.remove(boule)
        if mots and nom != embleme: pose(nom, t, .240, .052, (-TW / 2 + .040, -.0004, TH / 2 - .066 - .026), rug=.6)
        if o:
            P = BP - .07; h = TH - .085; zc = -.018
            for s in (-1, 1): b(s * (TW / 2 - .026), EF + P / 2, zc, .010, P, h, CORAIL, parent=t, arr=.0015)
            b(0, EF + P / 2, zc - h / 2 + .004, TW - .05, P, .008, CORAIL, parent=t); b(0, EF + P - .005, zc, TW - .05, .010, h, CORAIL, parent=t, arr=.0015); b(0, EF + .003, zc, TW - .05, .006, h, CORAIL, parent=t)
    return g, T
def lueur(t, force, coul="#ffcc98"):
    a = lampe("AREA", force, coul, shape="RECTANGLE", size=TW - .08, size_y=.22); a.parent = t; a.location = (0, EF + .17, -TH / 2 + .05); a.rotation_euler = (R(180), 0, 0)
FW, FH = .330, .250
def fiche(parent, p, r=(0, 0, 0), bouton=False):
    """La fiche : un montant, et au matin un bouton. p = milieu du bord bas."""
    f = D.groupe(*p); f.parent = parent; f.rotation_euler = [R(a) for a in r]; galet(FW, FH, .0022, .014, .0007, PAPIER, f, (0, 0, FH / 2)); k = (FW - .056) / 1700; pose("fiche", f, 1700 * k, 460 * k, (-FW / 2 + .028, -.0014, FH - .020 - 460 * k), rug=.8)
    if bouton: galet(.160, .052, .013, .0258, .0034, laque("#ee3d33", .26, .6), f, (-FW / 2 + .030 + .080, -.0078, .084)); pose("valider", f, .134, .0402, (-FW / 2 + .043, -.0145, .084 - .0201), rug=.4)
    return f

studio(); LARGE = dict(pos=(0, -6.2, 1.30), vise=(0, 0, .44), focale=83, dx=-.200, dy=.004)
if E == 1: bloc(); camera(**LARGE)
if E == 2: g, T = bloc({"factures": .26}); lueur(T["factures"], 6.5); fiche(T["factures"], (0, .13, .105), (-5, 0, 0)); camera(**LARGE)
if E == 3:
    g, T = bloc({"paiements": .27, "factures": .27}, tourne=-14); [lueur(T[n], 5.5) for n in ("paiements", "factures")]
    f = fiche(g, (.02, -.42, .925), (-6, -6, 3)); camera((-.10, -3.0, 1.62), (0, -.2, .95), 72, dx=-.335, dy=.03, net=(0, -.5, 1.0), diaph=5)
if E == 4:
    g, T = bloc({"paiements": .25, "contrats": .22}); lueur(T["paiements"], 4.5); lueur(T["contrats"], 4.5); fiche(T["paiements"], (0, .13, .105), (-5, 0, 0)); camera(**LARGE)
if E == 5:
    g, T = bloc({"paiements": .30}, tourne=-14); lueur(T["paiements"], 2.5, "#fff0e2"); fiche(T["paiements"], (0, .13, .150), (-6, 0, 0), bouton=True); camera((-.10, -3.0, 1.62), (0, -.2, .95), 80, dx=-.375, dy=.055, net=(-.3, -.6, 1.0), diaph=5)
if E == 6:
    g, T = bloc(mots=False, embleme="paiements"); c = .175; galet(c, c, .012, c * .225, .002, laque("#ff2700", .28, .5), T["paiements"], (0, -.006, 0)); pose("embleme", T["paiements"], c * .64, c * .64, (-c * .32, -.0124, -c * .32), rug=.3); camera(**LARGE)

sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; W = int(os.environ.get("LARGE", 960 if essai else 1920)); sc.render.resolution_x, sc.render.resolution_y = W, W * 9 // 16
sc.cycles.samples = int(os.environ.get("ECH", 48 if essai else 224)); sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .012; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 8; sc.cycles.diffuse_bounces = 5; sc.cycles.sample_clamp_indirect = 4
sc.view_settings.view_transform = "Raw"; sc.render.image_settings.file_format = "OPEN_EXR"; sc.render.image_settings.color_mode = "RGB"; sc.render.image_settings.color_depth = "16"; OUT.mkdir(parents=True, exist_ok=True)
sc.render.filepath = str(OUT / f"cadre-{E}.exr"); bpy.ops.render.render(write_still=True); im = bpy.data.images.load(sc.render.filepath); im.colorspace_settings.name = "Non-Color"; a = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(a)
np.save(OUT / f"cadre-{E}.npy", a.reshape(im.size[1], im.size[0], -1)[::-1, :, :3].astype(np.float16)); pathlib.Path(sc.render.filepath).unlink(); print(f"cadre {E} : {time.time() - t0:.0f} s")
