"""Film 1 : les appareils qu'on interroge avant Omega, à la place de la personne filmée de la référence. Pièce sombre, lumière chaude.
usage : venv/bin/python ecrans.py <une|tel|portable|carton> <dossier des écrans (ecrans.cjs)> <dossier de sortie> [--essai]
Matière première CC0 (Poly Haven, python3 polyhaven.py modele … objets) : potted_plant_02, potted_plant_04, desk_lamp_arm_01."""
import sys, math, pathlib, time, os
import numpy as np, bpy
from mathutils import Vector
import decor as D
QUOI, ECR, OUT = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3]); essai = "--essai" in sys.argv; R = math.radians; t0 = time.time()
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; b = D.boite; lin = D.lin; OBJ = bpy.context.collection.objects; A = D.ASSETS
def monde(c, f): w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes["Background"]; n.inputs[0].default_value = (*lin(c), 1); n.inputs[1].default_value = f
def aire(p, vise, w, h, force, coul, visible=False):
    s = bpy.data.lights.new("aire", "AREA"); s.energy = force; s.shape = "RECTANGLE"; s.size = w; s.size_y = h; s.color = lin(coul); o = bpy.data.objects.new("aire", s); OBJ.link(o); o.location = p; o.rotation_euler = (Vector(vise) - o.location).to_track_quat("-Z", "Y").to_euler(); o.visible_camera = visible; return o
def camera(p, vise, focale, net=None, diaph=0, roulis=0):
    c = bpy.data.cameras.new("cam"); c.lens = focale; o = bpy.data.objects.new("cam", c); OBJ.link(o); o.location = p; o.rotation_euler = (Vector(vise) - o.location).to_track_quat("-Z", "Y").to_euler(); o.rotation_euler.rotate_axis("Z", R(roulis)); sc.camera = o
    if diaph: c.dof.use_dof = True; c.dof.aperture_fstop = diaph; c.dof.focus_distance = (Vector(net) - o.location).dot((Vector(vise) - o.location).normalized())
def galet(W, H, ep, ray, chant, mat, parent, p=(0, 0, 0), r=(0, 0, 0)):
    """Plaque à coins ronds, face à -y."""
    k = b(0, 0, 0, W, ep, H, mat, arr=0); at = k.data.attributes.new("bevel_weight_edge", "FLOAT", "EDGE"); v = k.data.vertices
    for i, e in enumerate(k.data.edges): d = v[e.vertices[0]].co - v[e.vertices[1]].co; at.data[i].value = 1. if abs(d[1]) > max(abs(d[0]), abs(d[2])) else 0.
    m = k.modifiers.new("r", "BEVEL"); m.width = ray; m.segments = 16; m.limit_method = "WEIGHT"; m = k.modifiers.new("a", "BEVEL"); m.width = chant; m.segments = 4; m.limit_method = "ANGLE"; m.angle_limit = R(50)
    bpy.ops.object.select_all(action="DESELECT"); k.select_set(True); bpy.context.view_layer.objects.active = k; bpy.ops.object.convert(target="MESH"); k.data.polygons.foreach_set("use_smooth", [True] * len(k.data.polygons)); k.data.set_sharp_from_angle(angle=R(32)); k.parent = parent; k.location = p; k.rotation_euler = [R(a) for a in r]; return k
def ecran(nom, W, H, force, parent, p, coin=.004):
    r = coin; q = [(sx * (W / 2 - r) + r * math.cos(R(d + k * 7.5)), sz * (H / 2 - r) + r * math.sin(R(d + k * 7.5))) for sx, sz, d in ((1, -1, -90), (1, 1, 0), (-1, 1, 90), (-1, -1, 180)) for k in range(13)]
    m = bpy.data.meshes.new(nom); m.from_pydata([(x, 0, z) for x, z in q], [], [tuple(range(len(q)))]); u = m.uv_layers.new(name="uv"); [setattr(u.data[i], "uv", (q[l.vertex_index][0] / W + .5, q[l.vertex_index][1] / H + .5)) for i, l in enumerate(m.loops)]; o = bpy.data.objects.new(nom, m); OBJ.link(o); o.parent = parent; o.location = p
    mt = bpy.data.materials.new(nom); mt.use_nodes = True; n, l = mt.node_tree.nodes, mt.node_tree.links; q = n["Principled BSDF"]; t = n.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(str(ECR / f"{nom}.png")); t.interpolation = "Cubic"; l.new(t.outputs[0], q.inputs["Emission Color"]); q.inputs["Emission Strength"].default_value = force; q.inputs["Base Color"].default_value = (.004, .004, .004, 1); q.inputs["Roughness"].default_value = .16; m.materials.append(mt); return o
def objet(ident, x, y, z, rz, e=1):
    avant = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=str(A / ident / f"{ident}.gltf")); v = D.groupe(x, y, z, rz, e)
    for o in [o for o in bpy.data.objects if o not in avant and o is not v]:
        if o.parent is None: o.parent = v
    return v
ALU, NOIR = D.uni("#3a3634", .30, 0, .95), D.uni("#0a0909", .28)
def portable(x, y, z, rz, image, force, ouvre=-16):
    g = D.groupe(x, y, z, rz); galet(.330, .228, .012, .014, .0022, ALU, g, (0, 0, .007), (90, 0, 0)); b(0, .030, .0134, .288, .108, .0008, NOIR, parent=g, arr=0); galet(.120, .070, .0006, .006, .0002, D.uni("#34302e", .25, 0, .9), g, (0, -.068, .0133), (90, 0, 0)); T = D.uni("#141211", .5)
    for i in range(5):
        for j in range(14): b(-.1335 + j * .02055, .074 - i * .0215, .0145, .0178, .0180, .0014, T, parent=g, arr=.0006)
    e = D.groupe(0, .113, .012); e.parent = g; e.rotation_euler = (R(ouvre), 0, 0); galet(.330, .218, .0052, .012, .0018, ALU, e, (0, .003, .111)); galet(.324, .212, .0008, .010, .0002, NOIR, e, (0, -.0002, .111)); ecran(image, .312, .195, force, e, (0, -.0010, .112)); return g
if QUOI == "une":   # l'ordinateur seul, dans le noir : son bord attrape la lumière, le titre passe derrière
    sc.render.film_transparent = True; monde("#ff9a5a", .012); portable(0, 0, 0, 20, "ecran-piles", 1.0, -14)
    m = D.uni("#1a0f0a", .22); n, l = m.node_tree.nodes, m.node_tree.links; tc = n.new("ShaderNodeTexCoord"); ln = n.new("ShaderNodeVectorMath"); ln.operation = "LENGTH"; rp = n.new("ShaderNodeMapRange"); rp.inputs[1].default_value = .16; rp.inputs[2].default_value = .44; rp.inputs[3].default_value = 1; rp.inputs[4].default_value = 0; rp.interpolation_type = "SMOOTHSTEP"; l.new(tc.outputs["Object"], ln.inputs[0]); l.new(ln.outputs["Value"], rp.inputs[0]); l.new(rp.outputs[0], n["Principled BSDF"].inputs["Alpha"]); bpy.ops.mesh.primitive_plane_add(size=2); bpy.context.object.data.materials.append(m)
    aire((-.25, .75, .75), (0, 0, .12), .7, .25, 13, "#ff9457"); aire((.75, .25, .35), (0, 0, .12), .2, .5, 3.4, "#ff7a3a"); aire((-.5, -.6, .5), (0, 0, .1), .5, .5, .9, "#ffc49a"); camera((.0, -1.02, .29), (0, 0, .112), 62); L, H = 1600, 1000
if QUOI == "tel":
    monde("#ffd2b4", .16); bpy.ops.mesh.primitive_plane_add(size=6, location=(0, .75, 1), rotation=(R(90), 0, 0)); bpy.context.object.data.materials.append(D.uni("#f3c3a2", .9)); bois = D.uni("#b98262", .42); b(0, .1, -.02, 2.4, 1.2, .04, bois, arr=.004)
    objet("potted_plant_04", .17, .40, .0, 40, 1.5); objet("potted_plant_02", -.24, .50, -.05, 0, .55)
    g = D.groupe(0, 0, .002, -13); g.rotation_euler = (R(-15), 0, R(-13)); galet(.0735, .1500, .0066, .0125, .0016, D.uni("#2a2523", .3, 0, .9), g, (0, .004, .075)); galet(.0705, .1470, .0006, .0112, .0001, NOIR, g, (0, -.0002, .075)); ecran("ecran-tel", .0678, .1443, 1.25, g, (0, -.0008, .075), .0100); b(0, .045, .030, .05, .010, .062, D.uni("#1c1817", .4), rx=28, arr=.003)
    aire((-.7, -.1, .9), (0, .5, .2), .5, .5, 11, "#ffcfae"); aire((.75, .2, .7), (0, .1, .1), .3, .6, 6, "#ff9a68"); aire((0, .35, 1.1), (0, .75, .4), .9, .2, 7, "#ffb48e"); camera((.01, -.40, .118), (.0, .0, .078), 62, (0, .012, .08), 5.6); L, H = 1030, 1826
if QUOI == "portable":
    monde("#ffb27a", .075); bpy.ops.mesh.primitive_plane_add(size=9, location=(0, 1.7, 1), rotation=(R(90), 0, 0)); bpy.context.object.data.materials.append(D.uni("#7a5236", .9)); b(0, .2, -.02, 3.2, 1.3, .04, D.uni("#3a2115", .32), arr=.004); etag = D.uni("#2a1a12", .6)
    for z in (.10, .40): b(-.62, 1.50, z, .92, .26, .022, etag)
    rng = np.random.default_rng(4); x = -1.04
    while x < -.34: e_, h_ = rng.uniform(.018, .042), rng.uniform(.13, .22); [b(x, 1.50, .111 + h_ / 2, e_, .16, h_, D.uni(["#7a4a30", "#a86a42", "#3f3a36", "#8c5a3a", "#5a3324"][rng.integers(5)], .8))]; x += e_ + (.12 if rng.random() < .10 else .002)
    objet("potted_plant_04", -.86, 1.48, .411, 0, 1.0); objet("potted_plant_02", .52, .72, 0, 30, .95); portable(0, 0, 0, -7, "ecran-article", 1.15, -15)
    for p, r, f in (((-.42, 1.40, .475), .055, 26), ((.30, 1.45, .40), .070, 24)):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=p); o = bpy.context.object; o.data.materials.append(D.uni("#ffdcae", .5, f * .22)); bpy.ops.object.shade_smooth(); s = bpy.data.lights.new("l", "POINT"); s.energy = f * .55; s.shadow_soft_size = r * 1.1; s.color = lin("#ffb06a"); q = bpy.data.objects.new("l", s); OBJ.link(q); q.location = p; o.visible_shadow = False
    aire((-.9, .5, .75), (0, 0, .1), .5, .4, 13, "#ffb07a"); aire((.9, .3, .6), (0, 0, .1), .3, .5, 8, "#ff9a60"); aire((0, -.8, .9), (0, 0, .1), .8, .4, 2.0, "#ffd2ac"); camera((.10, -.66, .235), (.0, .06, .122), 50, (0, .10, .12), 4.2); L, H = 1836, 1032
if QUOI == "carton":   # l'objet en relief qui dépasse de la fiche de stock : dessus clair, flancs orange
    sc.render.film_transparent = True; monde("#fff1e6", .40); g = D.groupe(0, 0, 0, 34); W, P, H = .30, .30, .20
    flanc, clair, ruban = D.uni("#ff7a2b", .5), D.uni("#ffffff", .5), D.uni("#ff6a14", .4)
    b(0, 0, H / 2, W, P, H, flanc, parent=g, arr=.012)
    for s_ in (-1, 1): b(s_ * W / 4, 0, H + .006, W / 2 - .003, P + .008, .014, clair, parent=g, arr=.005)
    b(0, 0, H + .0145, .052, P + .012, .004, ruban, parent=g, arr=.0015)
    for s_ in (-1, 1): b(0, s_ * (P / 2 + .0025), H - .030, .052, .004, .078, ruban, parent=g, arr=.0015)
    b(.082, -P / 2 - .002, .062, .084, .003, .062, clair, parent=g, arr=.001)
    for i, l_ in enumerate((.060, .044, .052)): b(.082 - (.060 - l_) / 2, -P / 2 - .0042, .078 - i * .015, l_, .001, .006, ruban, parent=g, arr=0)
    aire((-.7, -.9, 1.3), (0, 0, .1), .8, .8, 40, "#fff6ee"); aire((1.1, -.2, .7), (0, 0, .1), .5, .7, 5, "#ffd9bd"); camera((0, -1.55, 1.02), (0, 0, .098), 85); L, H = 900, 760
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; k = float(os.environ.get("ECHELLE", .5 if essai else 1)); sc.render.resolution_x, sc.render.resolution_y = int(L * k), int(H * k); sc.cycles.samples = 48 if essai else 130; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .015; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 7; sc.cycles.sample_clamp_indirect = 3
sc.view_settings.view_transform = "Raw"; sc.render.image_settings.file_format = "OPEN_EXR"; sc.render.image_settings.color_mode = "RGBA"; sc.render.image_settings.color_depth = "16"; OUT.mkdir(parents=True, exist_ok=True); sc.render.filepath = str(OUT / f"{QUOI}.exr"); bpy.ops.render.render(write_still=True)
im = bpy.data.images.load(sc.render.filepath); im.colorspace_settings.name = "Non-Color"; a = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], 4)[::-1]; pathlib.Path(sc.render.filepath).unlink()
al = np.clip(a[..., 3:], 0, 1); x = np.maximum(a[..., :3] / np.maximum(al, 1e-4), 0); p = x.max(-1, keepdims=True); q = np.where(p < .7, p, 1 - .09 / (p + .3 - .7)); y = x * q / np.maximum(p, 1e-6); g = 1 - 1 / (.18 * np.maximum(p - q, 0) + 1); y = y * (1 - g) + q * g; y = np.where(y <= .0031308, y * 12.92, 1.055 * np.maximum(y, 1e-9) ** (1 / 2.4) - .055)
from PIL import Image
v = np.concatenate([y, al], -1) if QUOI in ("une", "carton") else y; Image.fromarray((np.clip(v, 0, 1) * 255 + .5).astype(np.uint8)).save(OUT / f"{QUOI}.png"); print(f"{QUOI} : {time.time() - t0:.0f} s")
