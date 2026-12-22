"""Vidéo 6 : le bureau du matin et son calendrier (Cycles, objets et textures CC0 de Poly Haven, calendrier et livres faits maison).
usage : venv/bin/python bureau.py <dossier objets> <carte.jpg> <sortie.png> [--l 960] [--spp 64] [--cadre x0,y0,x1,y1] [--echelle 1] [--soleil 0] [--passe tout|ambiance|soleil]
--cadre : portion de l'image, en fractions depuis le coin haut gauche, rendue `echelle` fois plus fine (même caméra : les agrandissements s'emboîtent au pixel)."""
import argparse, math, sys
import bpy, bmesh
from mathutils import Matrix, Vector
P = argparse.ArgumentParser(); P.add_argument("objets"); P.add_argument("carte"); P.add_argument("sortie"); P.add_argument("--l", type=int, default=960); P.add_argument("--spp", type=int, default=64)
P.add_argument("--cadre", default=""); P.add_argument("--echelle", type=float, default=1); P.add_argument("--soleil", type=float, default=0); P.add_argument("--passe", default="tout"); P.add_argument("--net", action="store_true"); P.add_argument("--gobo", action="store_true", help="seulement la lumiere : fenetre et feuillage, sur un ecran blanc"); P.add_argument("--arbre", default="-.55,.62,-1.62,2.9,1.1,3.0")
A = P.parse_args(); O = A.objets
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; D = bpy.data
r3 = lambda *a: tuple(math.radians(v) for v in a)

def noeuds(nom):
    m = D.materials.new(nom); m.use_nodes = True; n = m.node_tree; return m, n, n.nodes["Principled BSDF"]
def image(n, chemin, couleur=True, echelle=(1, 1, 1), rot=0, coord="UV"):
    t = n.nodes.new("ShaderNodeTexImage"); t.image = D.images.load(chemin, check_existing=True)
    if not couleur: t.image.colorspace_settings.name = "Non-Color"
    c = n.nodes.new("ShaderNodeTexCoord"); g = n.nodes.new("ShaderNodeMapping"); g.inputs["Scale"].default_value = echelle; g.inputs["Rotation"].default_value = (0, 0, rot)
    n.links.new(c.outputs[coord], g.inputs[0]); n.links.new(g.outputs[0], t.inputs[0]); return t
def pbr(nom, tex, echelle=1, rot=0, teinte=None, mixe=0, relief=1, rug=None, brille=.5, gamma=1, vernis=0):
    m, n, b = noeuds(nom); d = image(n, f"{O}/tex/{tex}_Diffuse.jpg", True, (echelle,) * 3, rot); s = d.outputs[0]
    if gamma != 1: g = n.nodes.new("ShaderNodeGamma"); g.inputs[1].default_value = gamma; n.links.new(s, g.inputs[0]); s = g.outputs[0]
    if teinte:
        if mixe >= 1:   # on ne garde que la luminance de la texture, teintée
            bw = n.nodes.new("ShaderNodeRGBToBW"); n.links.new(s, bw.inputs[0]); s = bw.outputs[0]
        x = n.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; x.blend_type = "MULTIPLY"; x.inputs["Factor"].default_value = 1; n.links.new(s, x.inputs[6]); x.inputs[7].default_value = (*teinte, 1); s = x.outputs[2]
    n.links.new(s, b.inputs["Base Color"])
    r = image(n, f"{O}/tex/{tex}_Rough.jpg", False, (echelle,) * 3, rot)
    if rug: q = n.nodes.new("ShaderNodeMapRange"); q.inputs[3].default_value, q.inputs[4].default_value = rug; n.links.new(r.outputs[0], q.inputs[0]); n.links.new(q.outputs[0], b.inputs["Roughness"])
    else: n.links.new(r.outputs[0], b.inputs["Roughness"])
    k = image(n, f"{O}/tex/{tex}_nor_gl.jpg", False, (echelle,) * 3, rot); nm = n.nodes.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = relief; n.links.new(k.outputs[0], nm.inputs[1]); n.links.new(nm.outputs[0], b.inputs["Normal"])
    b.inputs["Specular IOR Level"].default_value = brille; b.inputs["Coat Weight"].default_value = vernis; b.inputs["Coat Roughness"].default_value = .12; return m
def uni(nom, c, rug=.5, metal=0, brille=.5, trans=0):
    m, n, b = noeuds(nom); b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = rug; b.inputs["Metallic"].default_value = metal; b.inputs["Specular IOR Level"].default_value = brille; return m
def boite(nom, dim, lieu, mat, arrondi=.002, rot=(0, 0, 0), uv=1.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=lieu, rotation=rot); o = bpy.context.object; o.name = nom; o.scale = dim; bpy.ops.object.transform_apply(location=False, rotation=False)
    b = bmesh.new(); b.from_mesh(o.data); u = b.loops.layers.uv.verify()
    for f in b.faces:   # projection par faces, en mètres : la fibre garde son échelle réelle
        a = max(range(3), key=lambda i: abs(f.normal[i]))
        for l in f.loops: c = l.vert.co; l[u].uv = {0: (c.y, c.z), 1: (c.x, c.z), 2: (c.x, c.y)}[a]; l[u].uv = (l[u].uv[0] / uv, l[u].uv[1] / uv)
    b.to_mesh(o.data); b.free(); o.data.materials.append(mat)
    if arrondi: v = o.modifiers.new("b", "BEVEL"); v.width = arrondi; v.segments = 4; v.limit_method = "ANGLE"; bpy.ops.object.shade_smooth(); w = o.modifiers.new("w", "WEIGHTED_NORMAL"); w.keep_sharp = True
    return o
def modele(ident, lieu, haut=None, rot=0, garde=None, incl=(0, 0), k=None):
    av = set(D.objects); bpy.ops.import_scene.gltf(filepath=f"{O}/{ident}/{ident}.gltf"); nv = [o for o in D.objects if o not in av]
    ms = [o for o in nv if o.type == "MESH" and (garde is None or any(g in o.name for g in garde))]
    for o in nv:
        if o.type == "MESH" and o not in ms: D.objects.remove(o)
    bpy.context.view_layer.update(); pts = [o.matrix_world @ Vector(c) for o in ms for c in o.bound_box]; mi = Vector(map(min, *pts)); ma = Vector(map(max, *pts)); e = k or (haut / (ma.z - mi.z) if haut else 1)
    M = Matrix.Translation(lieu) @ Matrix.Rotation(rot, 4, "Z") @ Matrix.Rotation(incl[0], 4, "X") @ Matrix.Rotation(incl[1], 4, "Y") @ Matrix.Scale(e, 4) @ Matrix.Translation(-Vector(((mi.x + ma.x) / 2, (mi.y + ma.y) / 2, mi.z)))
    for o in ms: w = o.matrix_world.copy(); o.parent = None; o.matrix_world = M @ w
    print(ident, [o.name for o in ms][:12], tuple(round(v * e, 3) for v in ma - mi)); return ms

# ———— la pièce
mur = pbr("mur", "plastered_wall_03", 1 / 1.5, teinte=(2.15, 1.20, .84), mixe=1, relief=.5, brille=.15, gamma=.82)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, .52, .5), rotation=r3(90, 0, 0)); m = bpy.context.object; m.scale = (6, 4, 1); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); m.data.materials.append(mur)
for l in m.data.uv_layers.active.data: l.uv = (l.uv[0] * 6, l.uv[1] * 4)
bois = pbr("bois", "walnut_veneer_02", 1, 0, teinte=(1.12, .84, .62), relief=.6, rug=(.24, .5), brille=.45, vernis=.12)
boite("plateau", (2.6, .74, .034), (0, .14, -.017), bois, .005, uv=1.0)
sol = uni("sol", (.10, .055, .035), .7); bpy.ops.mesh.primitive_plane_add(size=8, location=(0, 0, -.74)); bpy.context.object.data.materials.append(sol)

# ———— le calendrier : une carte épaisse dans un socle de noyer
cm, n, b = noeuds("carte"); t = image(n, A.carte); n.links.new(t.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .62; b.inputs["Specular IOR Level"].default_value = .3
no = n.nodes.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 900; bu = n.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .06; bu.inputs["Distance"].default_value = .0004; n.links.new(no.outputs[0], bu.inputs["Height"]); n.links.new(bu.outputs[0], b.inputs["Normal"])
CX, CY, CZ, W, H, TILT = .205, .20, .012, .234, .312, math.radians(9)
tr = uni("tranche", (.93, .91, .88), .8)
def carte(dy, dz, mat, dx=0, tw=0):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0)); o = bpy.context.object; o.scale = (W, H, 1); bpy.ops.object.transform_apply(scale=True)
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.subdivide(number_cuts=24); bpy.ops.object.mode_set(mode="OBJECT")
    for v in o.data.vertices: v.co.y += H / 2; v.co.z += -.0016 * (v.co.x / (W / 2)) ** 2 + .0035 * max(0, v.co.y / H) ** 2.4 * (1 + .35 * v.co.x / W)   # la carte n'est pas parfaitement plane
    o.data.materials.append(mat); o.modifiers.new("e", "SOLIDIFY").thickness = .0007; o.rotation_euler = (math.pi / 2 - TILT, 0, tw); o.location = (CX + dx, CY + dy, CZ + dz); return o
CARTE = carte(0, 0, cm)
for k in range(1, 9): carte(.0011 * k, -.0004 * (k % 3), tr, .0005 * math.sin(k * 2.1), .0012 * math.sin(k * 1.7))
socle = pbr("socle", "walnut_veneer_02", 1, 0, teinte=(.62, .42, .30), relief=.7, rug=(.3, .55), brille=.4)
boite("socle-av", (.262, .030, .026), (CX, CY - .0185, .013), socle, .003, uv=.6); boite("socle-ar", (.262, .034, .026), (CX, CY + .031, .013), socle, .003, uv=.6)

# ———— autour
def livre(l, p, e, x, y, z, a, c):
    toile = pbr(f"toile{x}{z}", "rough_linen", 7, teinte=c, mixe=1, relief=1, brille=.2); pages = uni("pages", (.86, .80, .70), .9)
    G = [boite("p", (l - .008, p - .007, e - .006), (-.001, -.0015, 0), pages, .0008), boite("c1", (l, p, .0028), (0, 0, e / 2 - .0014), toile, .0012), boite("c2", (l, p, .0028), (0, 0, -e / 2 + .0014), toile, .0012), boite("d", (l, .0034, e), (0, -p / 2 + .0012, 0), toile, .0016)]
    # dos tourné vers nous, petit filet doré
    G.append(boite("f", (l * .16, .0004, .0016), (-l * .28, -p / 2 - .0006, 0), uni("or", (.95, .62, .28), .3, 1), 0))
    for o in G: o.matrix_world = Matrix.Translation((x, y, z + e / 2)) @ Matrix.Rotation(a, 4, "Z") @ o.matrix_world
livre(.262, .19, .031, -.275, .235, 0, math.radians(3), (.42, .60, .86)); livre(.236, .172, .024, -.268, .232, .031, math.radians(-4), (1.25, .46, .24)); livre(.214, .156, .019, -.282, .236, .055, math.radians(6), (1.22, 1.08, .92))
for o in modele("round_spectacles", (-.262, .205, .0742), rot=math.radians(18), k=1):
    for q in o.material_slots:
        print("lunettes", q.name)
        if any(z in q.name.lower() for z in ("lens", "glass")): g, n, b = noeuds("verre"); b.inputs["Transmission Weight"].default_value = 1; b.inputs["Roughness"].default_value = .0; b.inputs["IOR"].default_value = 1.06; q.material = g
modele("potted_plant_02", (.60, .30, 0), haut=.50, rot=math.radians(150))
vase = modele("ceramic_vase_04", (.405, .345, 0), haut=.215, rot=math.radians(200))
for o in vase:
    for s in o.material_slots:
        nn = s.material.node_tree; bb = nn.nodes["Principled BSDF"]; src = bb.inputs["Base Color"].links[0].from_socket if bb.inputs["Base Color"].links else None
        x = nn.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; x.blend_type = "MULTIPLY"; x.inputs["Factor"].default_value = 1; x.inputs[7].default_value = (.42, .62, .86, 1)
        if src: nn.links.new(src, x.inputs[6]); nn.links.new(x.outputs[2], bb.inputs["Base Color"])
# un gobelet émaillé rose, tourné au profil, et ses crayons
def tourne(nom, prof, lieu, mat):
    b = bmesh.new(); N = 96; R = [[b.verts.new((r * math.cos(6.28318 * k / N), r * math.sin(6.28318 * k / N), z)) for k in range(N)] for r, z in prof]
    for a, c in zip(R, R[1:]):
        for k in range(N): b.faces.new((a[k], a[(k + 1) % N], c[(k + 1) % N], c[k]))
    b.faces.new(R[0][::-1]); b.faces.new(R[-1]); me = D.meshes.new(nom); b.to_mesh(me); o = D.objects.new(nom, me); S.collection.objects.link(o); o.location = lieu; me.materials.append(mat)
    for f in me.polygons: f.use_smooth = True
    v = o.modifiers.new("s", "SUBSURF"); v.levels = v.render_levels = 2; return o
email, n, b = noeuds("email"); no = n.nodes.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 160; ra = n.nodes.new("ShaderNodeValToRGB"); ra.color_ramp.elements[0].position = .30; ra.color_ramp.elements[0].color = (.30, .13, .10, 1); ra.color_ramp.elements[1].position = .36; ra.color_ramp.elements[1].color = (.86, .50, .46, 1)
co_ = n.nodes.new("ShaderNodeTexCoord"); n.links.new(co_.outputs["Object"], no.inputs[0]); n.links.new(no.outputs[0], ra.inputs[0]); n.links.new(ra.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .28; b.inputs["Coat Weight"].default_value = .4; b.inputs["Coat Roughness"].default_value = .08
GX, GY = -.045, .30
tourne("gobelet", [(.030, 0), (.0345, .001), (.0365, .004), (.0375, .03), (.0385, .06), (.0390, .088), (.0388, .0915), (.0370, .0925), (.0354, .091), (.0350, .085), (.0345, .05), (.033, .008), (.02, .006)], (GX, GY, 0), email)
def crayon(a, incl, L, c):
    bois_ = uni("cedre", (.72, .48, .30), .7); lac = uni("laque", c, .25, brille=.6); mine = uni("mine", (.05, .05, .05), .4); r = .0036
    def cyl(r1, r2, z0, z1, m, n_=6):
        bpy.ops.mesh.primitive_cone_add(vertices=n_, radius1=r1, radius2=r2, depth=z1 - z0, location=(0, 0, (z0 + z1) / 2)); o = bpy.context.object; o.data.materials.append(m)
        if n_ == 6: v = o.modifiers.new("b", "BEVEL"); v.width = .0006; v.segments = 2
        return o
    G = [cyl(r, r, 0, L - .017, lac), cyl(r * .97, .0011, L - .017, L - .004, bois_, 24), cyl(.0011, .0002, L - .004, L, mine, 12)]
    for o in G: bpy.context.view_layer.update(); o.matrix_world = Matrix.Translation((GX - .020 * math.cos(a), GY - .020 * math.sin(a), .008)) @ Matrix.Rotation(incl, 4, Vector((-math.sin(a), math.cos(a), 0))) @ o.matrix_world
crayon(.3, .30, .175, (.90, .20, .06)); crayon(1.7, .26, .158, (.92, .55, .14)); crayon(2.9, .31, .168, (.16, .30, .62)); crayon(4.4, .27, .180, (.10, .10, .11)); crayon(5.4, .22, .150, (.84, .42, .40))

# ———— la lumière : un soleil bas à travers une fenêtre et un arbre, le ciel en appoint
az, el = math.radians(-52), math.radians(24)
dirs = Vector((math.cos(el) * math.sin(-az) * 1, math.cos(el) * math.cos(az), -math.sin(el)))  # la lumière va vers +x (droite), +y (mur), bas
so = D.lights.new("soleil", "SUN"); so.energy = 10.5; so.angle = math.radians(.6); so.color = (1, .81, .60); oo = D.objects.new("soleil", so); S.collection.objects.link(oo); oo.rotation_euler = dirs.to_track_quat("-Z", "Y").to_euler()
cible = Vector((.05, .5, .22)); noir = uni("cadre", (.02, .02, .02), 1)
def dans_fenetre(d, u, v, lu, lv, e=.03):   # barre perpendiculaire au soleil, à la distance d de la scène
    c = cible - dirs * d; M = dirs.to_track_quat("-Z", "Y").to_matrix().to_4x4(); o = boite("barre", (lu, lv, e), (0, 0, 0), noir, 0); o.matrix_world = Matrix.Translation(c) @ M @ Matrix.Translation((u, v, 0)); o.visible_camera = False; o.visible_diffuse = False; o.visible_glossy = False; return o
for u in (-.92, -.30, .32, .94): dans_fenetre(1.9, u, 0, .045, 3)
for v in (-.52, .06, .64): dans_fenetre(1.9, 0, v, 3, .04)
dans_fenetre(1.9, 0, 1.75, 6, 2.2); dans_fenetre(1.9, -2.42, 0, 3, 6); dans_fenetre(1.9, 2.44, 0, 3, 6)
AR = list(map(float, A.arbre.split(",")))
arbre = modele("tree_small_02", (0, 0, 0), haut=AR[5], rot=AR[4]); c = cible - dirs * AR[3]
for o in arbre: o.matrix_world = Matrix.Translation(c + Vector(AR[:3])) @ Matrix.Rotation(math.radians(1.6 * A.soleil), 4, dirs) @ Matrix.Rotation(math.radians(.9 * A.soleil), 4, "Z") @ o.matrix_world; o.visible_camera = False; o.visible_diffuse = False; o.visible_glossy = False
w = D.worlds.new("w"); S.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.62, .74, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .16
def nappe(nom, lieu, vers, taille, e, c):
    l = D.lights.new(nom, "AREA"); l.shape = "RECTANGLE"; l.size, l.size_y = taille; l.energy = e; l.color = c; o = D.objects.new(nom, l); S.collection.objects.link(o); o.location = lieu; o.rotation_euler = (Vector(vers) - Vector(lieu)).to_track_quat("-Z", "Y").to_euler(); o.visible_camera = False; return o
ciel = nappe("fenetre", (-1.7, -1.0, 1.0), (0, .3, .1), (1.3, 1.5), 15, (.80, .89, 1)); rebond = nappe("rebond", (1.5, -1.2, .5), (.1, .3, .1), (1.5, 1.2), 5, (1, .76, .58))
if A.passe == "ambiance": so.energy = 0
if A.passe == "soleil": ciel.data.energy = rebond.data.energy = 0; w.node_tree.nodes["Background"].inputs[1].default_value = 0

# ———— la caméra
ca = D.cameras.new("c"); co = D.objects.new("c", ca); S.collection.objects.link(co); S.camera = co; ca.lens = 58; co.location = (.02, -1.30, .335); co.rotation_euler = (Vector((.02, .30, .176)) - co.location).to_track_quat("-Z", "Y").to_euler()
ca.dof.use_dof = not A.net; ca.dof.focus_object = CARTE; ca.dof.aperture_fstop = 5.6
S.render.engine = "CYCLES"; C = S.cycles; C.samples = A.spp; C.use_adaptive_sampling = True; C.adaptive_threshold = .012; C.use_denoising = True; C.denoiser = "OPENIMAGEDENOISE"; C.max_bounces = 8; C.diffuse_bounces = 5; C.sample_clamp_indirect = 6; C.caustics_reflective = C.caustics_refractive = False
S.render.resolution_x = A.l; S.render.resolution_y = round(A.l * 9 / 16); S.render.resolution_percentage = round(100 * A.echelle)
if A.cadre: x0, y0, x1, y1 = map(float, A.cadre.split(",")); R = S.render; R.use_border = R.use_crop_to_border = True; R.border_min_x, R.border_max_x, R.border_min_y, R.border_max_y = x0, x1, 1 - y1, 1 - y0
S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.view_settings.exposure = .15
if A.sortie.endswith(".exr"): S.render.image_settings.file_format = "OPEN_EXR"; S.render.image_settings.color_depth = "16"
else: S.render.image_settings.file_format = "PNG"; S.render.image_settings.color_depth = "16"
# où tombe la case du 1 (fractions de l'image) : sert au plongeon de la caméra
from bpy_extras.object_utils import world_to_camera_view as vers
bpy.context.view_layer.update(); X = lambda px, py: CARTE.matrix_world @ Vector(((px / 1536 - .5) * W, (1 - py / 2048) * H, 0))
for nom, px, py in (("case-hg", 279.4, 1225), ("case-bd", 474.8, 1371), ("un", 312, 1262), ("carte-hg", 0, 0), ("carte-bd", 1536, 2048)): q = vers(S, co, X(px, py)); print(nom, round(q.x, 5), round(1 - q.y, 5))
if A.gobo:
    for o in list(D.objects):
        if o.type == "MESH" and not o.name.startswith("barre") and "tree" not in o.name: D.objects.remove(o)
    ec = dans_fenetre(0, 0, 0, 5, 5, .01); ec.data.materials[0] = uni("ecran", (.8, .8, .8), 1); ec.visible_camera = ec.visible_diffuse = True
    ca.type = "ORTHO"; ca.ortho_scale = 2.3; ca.dof.use_dof = False; co.matrix_world = Matrix.Translation(cible - dirs * .5) @ dirs.to_track_quat("-Z", "Y").to_matrix().to_4x4(); S.view_settings.view_transform = "Standard"; S.view_settings.look = "None"; S.view_settings.exposure = -1.35; so.color = (1, 1, 1); so.angle = math.radians(1.1); S.render.resolution_y = S.render.resolution_x
S.render.filepath = A.sortie; bpy.ops.render.render(write_still=True)
