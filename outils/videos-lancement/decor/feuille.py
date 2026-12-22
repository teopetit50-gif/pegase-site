"""Vidéo 2, « une seule feuille » : la même feuille de papier à chaque étape, modelée et éclairée dans Blender (Cycles).
usage : venv/bin/python feuille.py <impressions> <sortie> <etape,…> [largeur] [échantillons]
Unité : 10 cm. Recto blanc imprimé, verso en dégradé. Le sol a la couleur du fond : ombres et reflets rouges y tombent pour de vrai.
"""
import math, sys, pathlib
import bpy
from mathutils import Vector, Matrix

IMP, SORTIE = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve(); SORTIE.mkdir(parents=True, exist_ok=True)
ETAPES = sys.argv[3].split(","); LARG = int(sys.argv[4]) if len(sys.argv) > 4 else 960; ECH = int(sys.argv[5]) if len(sys.argv) > 5 else 48
L, H, EP = 2.10, 2.97, 0.006


def image(nom, brut=False):
    i = bpy.data.images.load(str(IMP / nom), check_existing=True)
    if brut: i.colorspace_settings.name = "Non-Color"
    return i


def papier(nom, img, teinte=None, passe=0.09):
    """Papier : grain très fin, un peu de lumière qui traverse."""
    m = bpy.data.materials.new(nom); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    s = n.new("ShaderNodeOutputMaterial"); b = n.new("ShaderNodeBsdfPrincipled"); b.inputs["Roughness"].default_value = 0.62; b.inputs["Specular IOR Level"].default_value = 0.28
    t = n.new("ShaderNodeBsdfTranslucent"); x = n.new("ShaderNodeMixShader"); x.inputs[0].default_value = passe
    if img: i = n.new("ShaderNodeTexImage"); i.image = image(img); i.interpolation = "Cubic"; l.new(i.outputs[0], b.inputs["Base Color"]); l.new(i.outputs[0], t.inputs[0])
    else: b.inputs["Base Color"].default_value = t.inputs[0].default_value = (*teinte, 1)
    c, g, u = n.new("ShaderNodeTexCoord"), n.new("ShaderNodeTexNoise"), n.new("ShaderNodeBump"); g.inputs["Scale"].default_value = 75; g.inputs["Detail"].default_value = 5; u.inputs["Strength"].default_value = 0.05; u.inputs["Distance"].default_value = 0.01
    l.new(c.outputs["Object"], g.inputs["Vector"]); l.new(g.outputs[0], u.inputs["Height"]); l.new(u.outputs[0], b.inputs["Normal"])
    l.new(b.outputs[0], x.inputs[1]); l.new(t.outputs[0], x.inputs[2]); l.new(x.outputs[0], s.inputs[0]); return m


def nappe(nom, points, nu, nv, recto, verso, ep=EP, tranche=None, biseau=0):
    """Surface imprimée : points(u, v) → position ; recto du côté de la normale."""
    v = [points(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]; f = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]
    me = bpy.data.meshes.new(nom); me.from_pydata(v, [], f); uv = me.uv_layers.new()
    for p in me.polygons:
        p.use_smooth = True
        for k in p.loop_indices: q = me.loops[k].vertex_index; uv.data[k].uv = ((q % (nu + 1)) / nu, (q // (nu + 1)) / nv)
    o = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(o)
    for m in (recto, verso, tranche or BLANC): me.materials.append(m)
    s = o.modifiers.new("ep", "SOLIDIFY"); s.thickness = ep; s.offset = -1; s.material_offset = 1; s.material_offset_rim = 2
    e = o.modifiers.new("arete", "EDGE_SPLIT"); e.split_angle = math.radians(35); return o


def profil(segments, plis, rayon=0.03, n=400):
    """Courbe d'un pli : longueurs entre plis, angle à chaque pli (degrés). Rend v (0…1) → (y, z), direction de départ +y."""
    T = sum(segments); pos, c = [], 0
    for s in segments[:-1]: c += s; pos.append(c)
    y = z = 0.0; pts = [(0.0, 0.0)]; ds = T / n
    for i in range(n):
        s = (i + 0.5) * ds; a = sum(math.radians(p) * min(1, max(0, (s - q + rayon) / (2 * rayon))) for q, p in zip(pos, plis)); y += math.cos(a) * ds; z += math.sin(a) * ds; pts.append((y, z))
    def en(v): t = min(n - 1e-6, max(0, v * n)); i = int(t); f = t - i; return (pts[i][0] * (1 - f) + pts[i + 1][0] * f, pts[i][1] * (1 - f) + pts[i + 1][1] * f)
    return en


def place(objs, pos=(0, 0, 0), tour=(0, 0, 0)):
    p = bpy.data.objects.new("pivot", None); bpy.context.collection.objects.link(p)
    for o in objs: o.parent = p
    p.location = pos; p.rotation_euler = [math.radians(a) for a in tour]; return p


def au_sol(objs, z=0.004):
    bpy.context.view_layer.update(); d = bpy.context.evaluated_depsgraph_get(); m = min((o.matrix_world @ v.co).z for o in objs for v in o.evaluated_get(d).to_mesh().vertices); return z - m


# ── les six étapes ─────────────────────────────────────────────────────────
def coin(x, y, r=.13, d0=1.22, fin=2.72):
    """Le coin bas droit s'enroule et laisse voir le verso. d0 : distance du pli au centre, sur la diagonale."""
    d = (x - y) / math.sqrt(2) - d0
    if d <= 0: return x, y, 0.0
    a = min(fin, d / r); q = d - a * r; k = (r * math.sin(a) + q * math.cos(a) - d) / math.sqrt(2); return x + k, y - k, r * (1 - math.cos(a)) + q * math.sin(a)


def devis():
    """La feuille à plat ; ses bords se soulèvent à peine."""
    def pt(u, v): x, y = (u - .5) * L, (v - .5) * H; return (x, y, .16 * v ** 5 + .17 * (1 - v) ** 4 * (.2 + u) + .10 * u ** 5)
    o = nappe("devis", pt, 60, 80, papier("r1", "devis.png"), VERSO); place([o], (0, 0, .004), (0, 0, 9)); return dict(cible=(-1.13, 0, 0), haut=64, tour=0, large=5.95)


def reserve():
    """Pliée en deux, debout : le chevalet « Réservé »."""
    e = profil([H / 2, H / 2], [-117], .022)
    def pt(u, v): y, z = e(v); a = math.radians(58.5); return ((u - .5) * L, y * math.cos(a) - z * math.sin(a), y * math.sin(a) + z * math.cos(a) + .008 * math.sin(math.pi * u))
    o = nappe("reserve", pt, 40, 400, papier("r2", "reserve2.png"), VERSO); p = place([o], (0, 0, 0), (0, 0, 33)); p.location.z = au_sol([o]); return dict(cible=(-1.30, .1, .52), haut=17, tour=0, large=5.55)


def colis():
    """Repliée en boîte, couvercle entrouvert."""
    a, b, h = 1.75, 1.25, .92; objs = []
    e = profil([b, a, b, a], [90, 90, 90], .014, 1200)   # les quatre côtés sont une seule bande pliée
    def tour(u, v): x, y = e(u); return (-a / 2 + y, b / 2 - x, v * h)
    objs.append(nappe("tour", tour, 1200, 2, papier("ra", "colis-tour.png", passe=0), BLANC, .016))
    objs.append(nappe("fond", lambda u, v: ((u - .5) * (a - .02), (v - .5) * (b - .02), .02), 1, 1, BLANC, BLANC, .01))
    # couvercle : charnière à l'arrière, languette devant, qui rentre dans la boîte
    e = profil([b + .012, .27], [-88.5], .012, 900); ouv = math.radians(.4)
    def pt(u, v): y, z = e(v); y = -y; k = max(0, (v * (b + .282) - b - .03) / .252); w = a - .001 - .03 * min(1, k * 12) - .16 * k ** 3; return ((.5 - u) * w, y * math.cos(ouv) + z * math.sin(ouv), -y * math.sin(ouv) + z * math.cos(ouv))
    c = nappe("couvercle", pt, 24, 700, papier("rc", "colis-dessus.png", passe=.05), BLANC, .02); c.location = (0, b / 2 - .001, h + .021); objs.append(c)
    p = place(objs, (0, 0, 0), (0, 0, -31)); p.location.z = au_sol(objs); return dict(cible=(-1.20, .1, .46), haut=25, tour=0, large=5.45)


def facture():
    """Dépliée : les plis se voient encore, le tiers du bas se relève et montre son verso."""
    e = profil([H / 3, H / 3, H / 3], [-20, 16], .007, 1500)
    def pt(u, v):
        x, yp, k = coin((u - .5) * L, (v - .5) * H); y, z = e(yp / H + .5); a = math.radians(10); y -= k * math.sin(a) * .4; z += k; return (x, y * math.cos(a) - z * math.sin(a), y * math.sin(a) + z * math.cos(a))
    o = nappe("facture", pt, 130, 1000, papier("r4", "facture.png"), VERSO); p = place([o], (0, -1.45, 0), (0, 0, -8)); p.location.z = au_sol([o]); return dict(cible=(-1.13, 0, .1), haut=62, tour=0, large=5.95)


def releve():
    """Réduite à une bande posée sur la tranche, qui ondule et s'enroule au bout."""
    lon, h = 7.6, .62; n = 1060; x = y = 0.0; pts = [(0, 0)]; ds = lon / n
    for i in range(n):
        s = (i + .5) * ds - 1.2; a = -.30 * math.sin(s * 1.15 + .55) * min(1, (lon - 1.2 - s) / 1.2 + .1) + (3.2 * max(0, s - 5.25) ** 1.45); x += math.cos(a) * ds; y += math.sin(a) * ds; pts.append((x, y))
    def pt(u, v): i = min(n, round(u * n)); return (pts[i][0] - 4.6, pts[i][1], v * h)
    o = nappe("releve", pt, n, 6, papier("r5", "releve.png", passe=.2), VERSO); p = place([o], (0, 0, .003), (0, 0, 0)); return dict(cible=(-.35, .1, .86), haut=31, tour=0, large=5.9, soleil=(.50, .80, -.62))


def repli():
    """La bande se replie en accordéon sur elle-même : une seule feuille, un seul endroit. Elle respire vers le haut."""
    d, w = 1.9, 1.25; a = [1.2, 178.2, 2.6, 175.6, 7.0]; e = profil([d] * 5, [a[k + 1] - a[k] for k in range(4)], .055, 2600); r = math.radians(a[0])
    def pt(u, v): x, z = e(u); return (x * math.cos(r) - z * math.sin(r) - d / 2, (v - .5) * w, x * math.sin(r) + z * math.cos(r))
    o = nappe("repli", pt, 2000, 4, papier("r6", "repli.png"), papier("v6", "verso-bande.png", passe=.24)); p = place([o], (0, 0, 0), (0, 0, 17)); p.location.z = au_sol([o]); return dict(cible=(-1.32, .05, .26), haut=35, tour=0, large=5.85)


def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True); global BLANC, VERSO
    BLANC, VERSO = papier("blanc", None, (.93, .92, .905)), papier("verso", "verso.png"); s = bpy.context.scene
    s.render.engine = "CYCLES"; s.cycles.device = "CPU"; s.cycles.samples = ECH; s.cycles.use_denoising = True; s.cycles.denoiser = "OPENIMAGEDENOISE"; s.cycles.max_bounces = 7; s.cycles.diffuse_bounces = 4; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .02
    s.render.resolution_x, s.render.resolution_y = LARG, LARG * 9 // 16; s.view_settings.view_transform = "Standard"; s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_depth = "16"
    w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.86, .93, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .60
    # une seule lumière : grande, haute, un peu derrière à gauche
    d = bpy.data.lights.new("soleil", "SUN"); d.energy = 2.1; d.angle = math.radians(11); d.color = (1, .965, .925); o = bpy.data.objects.new("soleil", d); bpy.context.collection.objects.link(o); o.rotation_euler = Vector((.56, .74, -.95)).to_track_quat("-Z", "Y").to_euler()
    # le sol prend la couleur du fond, projetée depuis la caméra
    me = bpy.data.meshes.new("sol"); g = 400; me.from_pydata([(-g, -g, 0), (g, -g, 0), (g, g, 0), (-g, g, 0)], [], [(0, 1, 2, 3)]); so = bpy.data.objects.new("sol", me); bpy.context.collection.objects.link(so)
    m = bpy.data.materials.new("sol"); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]; b.inputs["Roughness"].default_value = .9; b.inputs["Specular IOR Level"].default_value = .05; c = n.new("ShaderNodeTexCoord"); i = n.new("ShaderNodeTexImage"); i.image = image("fond.png"); i.extension = "EXTEND"; l.new(c.outputs["Window"], i.inputs[0]); l.new(i.outputs[0], b.inputs["Base Color"]); me.materials.append(m)
    return s


def cadre(s, cible, haut, tour, large, focale=85, soleil=None):
    """Caméra : hauteur en degrés, largeur vue à la distance de la cible."""
    if soleil: bpy.data.objects["soleil"].rotation_euler = Vector(soleil).to_track_quat("-Z", "Y").to_euler(); bpy.data.lights["soleil"].energy *= .92; s.world.node_tree.nodes["Background"].inputs[1].default_value *= 1.18   # plus bas : l'ombre dépasse derrière la bande
    c = bpy.data.cameras.new("cam"); c.lens = focale; o = bpy.data.objects.new("cam", c); bpy.context.collection.objects.link(o); dist = large * focale / 36; e, t = math.radians(haut), math.radians(tour); v = Vector(cible)
    o.location = v + Vector((math.sin(t) * math.cos(e), -math.cos(t) * math.cos(e), math.sin(e))) * dist; o.rotation_euler = (v - o.location).to_track_quat("-Z", "Y").to_euler(); c.dof.use_dof = True; c.dof.focus_distance = dist; c.dof.aperture_fstop = 1.1; s.camera = o


for nom in ETAPES:
    s = scene(); cadre(s, **globals()[nom]()); s.render.filepath = str(SORTIE / f"{nom}.png"); bpy.ops.render.render(write_still=True)
    print("rendu", nom, flush=True)
