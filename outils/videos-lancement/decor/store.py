"""Vidéo 10, l'objet du film : un store à larges lames. Une lame porte une tâche ; quand elle est faite,
la lame se couche sur la barre du bas, le store remonte, le jour entre.
usage : venv/bin/python store.py <dossier de sortie> [--essai] [noms des cadres…]
Les textes des lames sont rendus par Chromium (lames.js) dans <sortie>/lames/.
"""
import math, pathlib, subprocess, sys
import bpy
from mathutils import Vector

ICI = pathlib.Path(__file__).resolve().parent
S = pathlib.Path(sys.argv[1]).resolve(); S.mkdir(parents=True, exist_ok=True)
ESSAI = "--essai" in sys.argv; VOULUS = [a for a in sys.argv[2:] if not a.startswith("--")]

# --- dimensions, en mètres -------------------------------------------------------------------------------
L, H_LAME, PAS, EP = 1.80, .262, .236, .013          # largeur, hauteur, écart entre deux lames, épaisseur
HAUT, Y = 2.46, -.19                                  # haut du store, distance au mur
N = 5; TACHES = ["reponses", "relances", "articles", "messages", "factures"]   # de haut en bas : celle du bas se couche d'abord
Z = [HAUT - .052 - PAS * (i + .5) for i in range(N)]; BARRE = Z[-1] - PAS / 2 - .062
OUV = (-.80, .80, BARRE - .10, HAUT - .06)            # ouverture dans le mur
TABLE = .84

TEINTES = [("#fffaf5", "#fff3e9", "#ffe8d8"), ("#fff8f1", "#ffeee1", "#ffe0cb"), ("#fff5ec", "#ffe8d8", "#ffd6bc"), ("#fff2e7", "#ffe1cd", "#ffcbac"), ("#ffefe2", "#ffdac2", "#ffbf9b")]
PILE = EP + .0085                                     # place prise par une lame couchée
def monte(n): return n * (PAS - PILE) - .014 if n < N else (HAUT - .036) - (BARRE + .070 + N * PILE)

# cadre : montée de la barre (m), nombre de lames couchées, angle des lames qui basculent (degrés, 90 = à plat),
#         caméra (position, cible, focale, ouverture, décalage vertical), point net, jour (0 = voilé, 1 = plein)
CADRES = {
    "1-baisse":   dict(monte=0, couchees=0, angles={}, cam=((-1.55, -5.3, 1.80), (-.72, 0, 1.80), 50, 0, -.050), jour=.30),
    "2-premiere": dict(monte=.066, couchees=0, angles={4: 33}, cam=((-1.04, -2.72, 1.21), (-.72, 0, 1.21), 50, 8, 0), net=(-.4, Z[3]), jour=.55),
    "3-moitie":   dict(monte=monte(2), couchees=2, angles={}, cam=((-1.55, -5.3, 1.80), (-.72, 0, 1.80), 50, 0, -.050), jour=.72),
    "4-derniere": dict(monte=monte(4), couchees=4, angles={}, cam=((-1.10, -2.95, 1.86), (-.72, 0, 1.96), 50, 8, -.02), net=(-.4, Z[0]), jour=.86),
    "5-cordon":   dict(monte=monte(4), couchees=4, angles={}, cam=((-1.36, -1.72, 1.93), (-1.12, 0, 1.955), 58, 2.4, 0), net="poignee", jour=.92),
    "6-ouvert":   dict(monte=monte(5), couchees=5, angles={}, cam=((-1.55, -5.3, 1.80), (-.72, 0, 1.80), 50, 0, -.050), jour=1),
}


def lin(h): return tuple(((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)


def matiere(nom, couleur, rugueux=.55, encre=None, passe=0., reflet=.5, degrade=None, decalque=False):
    """Mate, un peu translucide si `passe` : la lumière du dehors se devine à travers la lame."""
    m = bpy.data.materials.new(nom); m.use_nodes = True; t = m.node_tree; n, k = t.nodes, t.links; p = n["Principled BSDF"]; fin = n["Material Output"]
    p.inputs["Roughness"].default_value = rugueux; p.inputs["Specular IOR Level"].default_value = reflet; p.inputs["Base Color"].default_value = lin(couleur); fac = None
    if encre:
        im = n.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(str(encre)); im.interpolation = "Cubic"; im.extension = "CLIP"
        mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.inputs[6].default_value = lin(couleur)
        if degrade:
            uv = n.new("ShaderNodeTexCoord"); sx = n.new("ShaderNodeSeparateXYZ"); rr = n.new("ShaderNodeValToRGB"); rr.color_ramp.interpolation = "EASE"; k.new(uv.outputs["UV"], sx.inputs[0]); k.new(sx.outputs["X"], rr.inputs[0]); e = rr.color_ramp.elements; e[0].position, e[1].position = 0, 1; e[0].color, e[1].color = lin(degrade[0]), lin(degrade[-1]); mi_ = e.new(.52); mi_.color = lin(degrade[1]); k.new(rr.outputs[0], mx.inputs[6])
        k.new(im.outputs["Color"], mx.inputs[7]); k.new(im.outputs["Alpha"], mx.inputs[0]); k.new(mx.outputs[2], p.inputs["Base Color"]); fac = im.outputs["Alpha"]
    if decalque: tp = n.new("ShaderNodeBsdfTransparent"); md = n.new("ShaderNodeMixShader"); k.new(fac, md.inputs[0]); k.new(tp.outputs[0], md.inputs[1]); k.new(p.outputs[0], md.inputs[2]); k.new(md.outputs[0], fin.inputs["Surface"])
    if passe:
        tr = n.new("ShaderNodeBsdfTranslucent"); tr.inputs["Color"].default_value = lin("#fff1e2"); mi = n.new("ShaderNodeMixShader"); mi.inputs[0].default_value = passe
        if fac: q = n.new("ShaderNodeMath"); q.operation = "MULTIPLY_ADD"; q.inputs[1].default_value = -passe; q.inputs[2].default_value = passe; k.new(fac, q.inputs[0]); k.new(q.outputs[0], mi.inputs[0])
        k.new(p.outputs[0], mi.inputs[1]); k.new(tr.outputs[0], mi.inputs[2]); k.new(mi.outputs[0], fin.inputs["Surface"])
    return m


def lame(nom, mat, dos, l=L, h=H_LAME, creux=.020, r=.030):
    """Une lame bombée aux angles ronds, face vers -y, centrée sur l'origine."""
    nx, ny = 60, 28; vs, fs, uv = [], [], []
    for j in range(ny + 1):
        v = .5 - .5 * math.cos(math.pi * j / ny); z = (v - .5) * h; b = min(v * h, (1 - v) * h); ret = r - math.sqrt(max(0, r * r - (r - b) ** 2)) if b < r else 0; demi = l / 2 - ret
        for i in range(nx + 1):
            u = i / nx; x = (2 * u - 1) * demi; vs.append((x, -creux * (1 - (2 * z / h) ** 2), z)); uv.append((x / l + .5, v))
    for j in range(ny):
        for i in range(nx): a = j * (nx + 1) + i; fs.append((a, a + 1, a + nx + 2, a + nx + 1))
    me = bpy.data.meshes.new(nom); me.from_pydata(vs, [], fs); c = me.uv_layers.new()
    for b in me.loops: c.data[b.index].uv = uv[b.vertex_index]
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); o = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(o); me.materials.append(mat); me.materials.append(dos)
    s = o.modifiers.new("ep", "SOLIDIFY"); s.thickness = EP; s.offset = -1; s.material_offset = 1; s.material_offset_rim = 1; s.use_even_offset = True
    b = o.modifiers.new("arrondi", "BEVEL"); b.width = .0042; b.segments = 4; b.limit_method = "ANGLE"; b.angle_limit = math.radians(50); o.modifiers.new("n", "WEIGHTED_NORMAL").keep_sharp = False
    return o


def bloc(nom, taille, centre, mat, r=.012):
    bpy.ops.mesh.primitive_cube_add(size=1, location=centre); o = bpy.context.object; o.name = nom; o.scale = taille; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if r: b = o.modifiers.new("b", "BEVEL"); b.width = r; b.segments = 6; bpy.ops.object.shade_smooth()
    o.data.materials.append(mat); return o


def fil(x, y, z0, z1, mat, r=.0021):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=abs(z1 - z0), location=(x, y, (z0 + z1) / 2), vertices=20); o = bpy.context.object; o.data.materials.append(mat); bpy.ops.object.shade_smooth(); return o


def tourne(profil, x, y, z, mat, seg=72):
    """Pièce tournée (poignée du cordon) : profil = [(rayon, hauteur)…]."""
    vs = [(r * math.cos(2 * math.pi * i / seg), r * math.sin(2 * math.pi * i / seg), h) for r, h in profil for i in range(seg)]
    fs = [(j * seg + i, j * seg + (i + 1) % seg, (j + 1) * seg + (i + 1) % seg, (j + 1) * seg + i) for j in range(len(profil) - 1) for i in range(seg)]
    me = bpy.data.meshes.new("poignee"); me.from_pydata(vs, [], fs); me.polygons.foreach_set("use_smooth", [True] * len(fs)); o = bpy.data.objects.new("poignee", me); bpy.context.collection.objects.link(o); o.location = (x, y, z); me.materials.append(mat); return o


def scene(c):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; j = c["jour"]
    mur = matiere("mur", "#f1f1f0", .92, reflet=.15); bois = matiere("table", "#f1efec", .62, reflet=.3); blanc = matiere("rail", "#f7f6f3", .42); tranche = matiere("tranche", "#fbf6ef", .5, passe=.25); corde = matiere("corde", "#e9e4dc", .8); accent = matiere("accent", "#f2572a", .34)
    # mur percé d'une fenêtre : quatre pans, tableau profond
    x0, x1, z0, z1 = OUV; e = .30
    for n, t, p in [("g", (6, e, 5), (x0 - 3, e / 2, 2)), ("d", (6, e, 5), (x1 + 3, e / 2, 2)), ("h", (x1 - x0, e, 3), ((x0 + x1) / 2, e / 2, z1 + 1.5)), ("b", (x1 - x0, e, 3), ((x0 + x1) / 2, e / 2, z0 - 1.5))]: bloc("mur" + n, t, p, mur, 0)
    bloc("table", (14, 2.4, .09), (0, -1.2, TABLE - .045), bois, .012)
    for t, p in [((.045, .05, z1 - z0), (x0 + .0225, .21, (z0 + z1) / 2)), ((.045, .05, z1 - z0), (x1 - .0225, .21, (z0 + z1) / 2)), ((x1 - x0 - .09, .046, .045), ((x0 + x1) / 2, .21, z0 + .0225)), ((x1 - x0 - .09, .046, .045), ((x0 + x1) / 2, .21, z1 - .0225))]: bloc("cadre", t, p, blanc, .006)
    # le store
    bloc("caisson", (L + .22, .115, .088), (-.075, Y, HAUT + .012), blanc, .016)
    b = BARRE + c["monte"]; bloc("barre", (L + .012, .060, .092), (0, Y, b), blanc, .020)
    et = lame("marque", matiere("marque", "#1b1c21", .42, S / "lames/omega.png", decalque=True), blanc, L * .5, .070, 0, .002); et.modifiers.clear(); et.visible_shadow = False; et.location = (-L * .25 + .02, Y - .0306, b)
    for i in range(N):
        rang = N - 1 - i; vide = rang < c["couchees"]; m = matiere(TACHES[i], TEINTES[i][1], .5, None if vide else S / f"lames/{TACHES[i]}.png", .42, degrade=TEINTES[i]); o = lame(TACHES[i], m, tranche)
        if rang < c["couchees"]: o.location = (0, Y, b + .070 + rang * PILE); o.rotation_euler.x = math.radians(-90); o.location.x = [0, .004, -.003, .003, 0][rang]
        else: o.location = (0, Y, (b + .060 + H_LAME / 2 * math.cos(math.radians(c["angles"][i])) if i in c["angles"] else Z[i])); o.rotation_euler.x = math.radians(-c["angles"].get(i, 7))
    for x in (-.875, .875): fil(x, Y + .012, b, HAUT, corde)
    # le cordon : plus le store monte, plus la poignée descend
    zc = 2.10 - .30 * c["monte"] / (5 * PAS); xc = -L / 2 - .085; yc = Y - .06
    fil(xc, yc, zc + .10, HAUT - .03, corde, .0030); bloc("sortie", (.022, .022, .03), (xc, yc + .012, HAUT - .038), blanc, .006)
    pr = [(0, .100), (.007, .100), (.0115, .0975), (.0142, .092), (.0152, .084), (.0166, .040), (.0178, -.010), (.0180, -.030), (.0172, -.0385), (.0145, -.0445), (.0090, -.0480), (0, -.0490)]; lis = []
    for q in range(len(pr) - 1):
        for s in range(8): t = s / 8; lis.append((pr[q][0] + (pr[q + 1][0] - pr[q][0]) * t, pr[q][1] + (pr[q + 1][1] - pr[q][1]) * t))
    po = tourne(lis + [pr[-1]], xc, yc, zc, accent); po.modifiers.new("s", "SMOOTH").iterations = 6
    # dehors : un ciel de matin, très doux
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 3.4, 1.7), rotation=(math.radians(90), 0, 0)); ciel = bpy.context.object; ciel.scale = (13, 8, 1); m = bpy.data.materials.new("ciel"); m.use_nodes = True; t = m.node_tree; t.nodes.clear()
    co = t.nodes.new("ShaderNodeTexCoord"); se = t.nodes.new("ShaderNodeSeparateXYZ"); ra = t.nodes.new("ShaderNodeValToRGB"); em = t.nodes.new("ShaderNodeEmission"); fi = t.nodes.new("ShaderNodeOutputMaterial"); cr = ra.color_ramp; cr.interpolation = "EASE"
    cr.elements[0].position = .25; cr.elements[0].color = lin("#ffd0b0"); cr.elements[1].position = .64; cr.elements[1].color = lin("#b0d4ef")
    for po_, co_ in [(.345, "#ffe1ce"), (.43, "#fffaf4"), (.53, "#dbebf7")]: cr.elements.new(po_).color = lin(co_)
    t.links.new(co.outputs["Generated"], se.inputs[0]); br = t.nodes.new("ShaderNodeTexNoise"); br.inputs["Scale"].default_value = 3.4; br.inputs["Detail"].default_value = 1.2; br.inputs["Roughness"].default_value = .35; t.links.new(co.outputs["Generated"], br.inputs["Vector"]); ad = t.nodes.new("ShaderNodeMath"); ad.operation = "MULTIPLY_ADD"; ad.inputs[1].default_value = .42; t.links.new(br.outputs[0], ad.inputs[0]); mo = t.nodes.new("ShaderNodeMath"); mo.operation = "SUBTRACT"; mo.inputs[1].default_value = .21; t.links.new(se.outputs["Y"], mo.inputs[0]); t.links.new(mo.outputs[0], ad.inputs[2]); t.links.new(ad.outputs[0], ra.inputs[0]); t.links.new(ra.outputs[0], em.inputs[0]); em.inputs[1].default_value = 1.0 + .18 * j; t.links.new(em.outputs[0], fi.inputs[0]); ciel.data.materials.append(m); ciel.visible_shadow = False; ciel.visible_diffuse = True
    def lampe(type, nom, **k):
        d = bpy.data.lights.new(nom, type); o = bpy.data.objects.new(nom, d); bpy.context.collection.objects.link(o)
        for a, v in k.items(): setattr(d, a, v)
        return o
    so = lampe("SUN", "soleil", energy=1.5 + 1.9 * j, angle=math.radians(3.4), color=lin("#ffdcb4")[:3]); so.rotation_euler = Vector((-.34, -.80, -.62)).to_track_quat("-Z", "Y").to_euler()
    a = lampe("AREA", "face", energy=150, size=5.5, color=lin("#eef2f8")[:3]); a.location = (-2.6, -5.2, 4.6); a.rotation_euler = (Vector((0, 0, 1.4)) - a.location).to_track_quat("-Z", "Y").to_euler()
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = lin("#e9eff7"); w.node_tree.nodes["Background"].inputs[1].default_value = .78
    # caméra
    pos, cible, foc, ouv, dec = c["cam"]; cd = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cd); bpy.context.collection.objects.link(cam); sc.camera = cam; cam.location = pos; cam.rotation_euler = (Vector(cible) - Vector(pos)).to_track_quat("-Z", "Y").to_euler(); cd.lens = foc; cd.shift_y = dec
    if ouv: cd.dof.use_dof = True; cd.dof.aperture_fstop = ouv; vise = Vector((xc, yc, zc)) if c["net"] == "poignee" else Vector((c["net"][0], Y, c["net"][1])); cd.dof.focus_distance = (vise - Vector(pos)).length
    sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = 28 if ESSAI else 72; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.max_bounces = 7; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02; cy.sample_clamp_indirect = 6
    sc.view_settings.view_transform = "Khronos PBR Neutral"; sc.render.resolution_x, sc.render.resolution_y = (960, 540) if ESSAI else (1920, 1080); sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_depth = "8" if ESSAI else "16"; sc.render.dither_intensity = 1
    sc.render.filepath = str(S / f"{c['nom']}.png"); bpy.ops.render.render(write_still=True)


if not (S / "lames/omega.png").exists(): subprocess.run(["node", str(ICI / "lames.js"), str(S / "lames")], check=True)
for nom, c in CADRES.items():
    if VOULUS and not any(v in nom for v in VOULUS): continue
    scene(dict(c, nom=nom)); print("rendu", nom, flush=True)
