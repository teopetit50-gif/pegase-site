"""Vidéo 3, nouvelle version : six images fixes. Un seul objet, la pile, dans un espace vide ; la lumière va du soir au matin.
usage : ../venv/bin/python -W ignore cadres.py <1..6[,…]> <dossier> [--div n] [--rayons n]
La pile est posée sur le carnet ; chaque étape lui retire une rame, la dernière montre le carnet. Même objet, même place, même caméra (l'image 1 la voit de face).
Avant : node pages.mjs"""
import sys, math, pathlib, time
import numpy as np, bpy
from mathutils import Vector
ICI = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(ICI.parent))
import bureau as B, rame as R
from bureau import lin, uni, boite
PAGES = ICI.parent / "objets/pages"; W, H = .297, .21; HB = .043; MOTS = ["Classer.", "Répondre.", "Vérifier.", "Ressaisir."]      # de bas en haut : on lit la pile de haut en bas, dans l'ordre où elle se règle
ROUGE = "#c23a30"; POSES = [(.002, .001, .9), (-.0035, -.002, -1.3), (.0045, .0015, 1.5), (-.002, -.001, -.8)]
def papier(nom, rough=.78):
    m = bpy.data.materials.new(nom); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]; i = n.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(str(PAGES / f"c-{nom}.png")); i.extension = "EXTEND"; l.new(i.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    no = n.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 420; no.inputs["Detail"].default_value = 3; bu = n.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .05; bu.inputs["Distance"].default_value = .0004; tc = n.new("ShaderNodeTexCoord"); l.new(tc.outputs["Object"], no.inputs["Vector"]); l.new(no.outputs[0], bu.inputs["Height"]); l.new(bu.outputs[0], b.inputs["Normal"]); return m
def feuille(nom, x, y, z, rot=0, forme=None, w=W, h=H, ep=.00022, mat=None):
    """une feuille : la texture à plat, la forme (u, v) → hauteur en mètres, une vraie épaisseur"""
    nx, ny = 97, 69; me = bpy.data.meshes.new(nom); u, v = np.meshgrid(np.linspace(0, 1, nx), np.linspace(0, 1, ny)); zz = np.zeros_like(u) if forme is None else forme(u, v); co = np.c_[((u - .5) * w).ravel(), ((v - .5) * h).ravel(), zz.ravel()]
    me.from_pydata(co.tolist(), [], [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]); uv = me.uv_layers.new()
    U, V = u.ravel(), v.ravel()
    for lo in me.loops: uv.data[lo.index].uv = (U[lo.vertex_index], V[lo.vertex_index])
    for p in me.polygons: p.use_smooth = True
    me.materials.append(mat or papier(nom)); o = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (0, 0, math.radians(rot)); s = o.modifiers.new("ep", "SOLIDIFY"); s.thickness = ep; s.offset = 1; return o
def coin(a, r=.38, cu=1, cv=0):
    """un coin qui se relève"""
    return lambda u, v: a * np.clip(1 - np.hypot((u - cu) * 1.41, v - cv) / r, 0, 1) ** 2
def base():
    """le carnet ouvert, enfoui sous la pile : il est là depuis la première image, on n'en voit que la tranche et le signet"""
    R.carnet(0, 0, 0, 0, papier("carnet"), couv=ROUGE, bord=.004, tranche="#fffaf0"); return .0158
def pile(n, mots):
    z = base()
    for k in range(n): dx, dy, ro = POSES[k]; o, zz = R.rame(dx, dy, z, HB, W, H, ro, 60 + k, R.encre(MOTS[k], W, HB, f"c{k}", corps=.0228, teinte="#33251d") if mots else B.par_sommet(f"r{k}"), desordre=.16, clair=.95, fin=.52); z += zz
    return z
# deux teintes, un neutre : la pêche du soir, le bleu très pâle du matin, le papier
def melange(a, b, t): return tuple(x + (y - x) * t for x, y in zip(a, b))
def scene(k, div, rayons):
    bpy.ops.wm.read_factory_settings(use_empty=True); B.CACHE.clear(); sc = bpy.context.scene; t = {1: 0, 2: .12, 3: .34, 4: .58, 5: .8, 6: 1}[k]; soir, matin = lambda a, b: melange(lin(a), lin(b), t), None
    # le vide : un sol qui remonte en courbe, sans horizon
    r, n = 1.6, 40; prof = [(-6, 0), (1.6, 0)] + [(1.6 + r * math.sin(a), r - r * math.cos(a)) for a in np.linspace(0, math.pi / 2, n)[1:]] + [(1.6 + r, 9)]; me = bpy.data.meshes.new("vide"); me.from_pydata([(x, y, z) for x in (-12, 12) for y, z in prof], [], [(i, i + 1, len(prof) + i + 1, len(prof) + i) for i in range(len(prof) - 1)])
    for p in me.polygons: p.use_smooth = True
    m = bpy.data.materials.new("vide"); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*soir("#f9f0e6", "#f2f5f7"), 1); b.inputs["Roughness"].default_value = 1; b.inputs["Specular IOR Level"].default_value = 0; me.materials.append(m); o = bpy.data.objects.new("vide", me); bpy.context.collection.objects.link(o)
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (*soir("#ede8ec", "#e2edf8"), 1); w.node_tree.nodes["Background"].inputs[1].default_value = .66 + .18 * t
    def surface(pos, vers, taille, coul, force):
        l = bpy.data.lights.new("l", "AREA"); l.shape = "DISK"; l.size = taille; l.color = coul; l.energy = force; o = bpy.data.objects.new("l", l); bpy.context.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(vers) - Vector(pos)).to_track_quat("-Z", "Y").to_euler(); return o
    # une seule source : basse et chaude à droite le soir, haute et claire à gauche le matin
    a = math.radians(206 - 72 * t); surface((1.9 * math.cos(a), 1.5 * math.sin(a), 1.25 + .25 * t), (0, 0, .05), .95, soir("#ffd3a6", "#fff0dc"), 46 - 13 * t)
    z = {1: 4, 2: 4, 3: 3, 4: 2, 5: 1, 6: 0}[k]; cible, pitch, larg, dy, dx = None, -58, .64, 0, 300
    if k <= 5: z = pile(z, k == 1)
    if k == 1: cible, pitch, larg, dy = (0, -H / 2, .098), -9, .60, 0
    if k == 2: feuille("facture", 0, 0, z + .0006, .5, coin(.016)); cible, dy = (0, 0, z), -190
    if k == 3:
        feuille("releve", 0, 0, z + .0006, -.4); feuille("facture2", .001, H - .0125, z + .0022, .3, lambda u, v: .006 * np.clip(v - .1, 0, 1) ** 2)
        feuille("onglet", W / 2 + .0315, -.0615, z + .0004, -.4, lambda u, v: .007 * u ** 2, w=.076, h=.0279); cible, dy, dx = (0, 0, z), -30, 215
    if k == 4: feuille("lettre", 0, 0, z + .0006, .4, coin(.010, cu=0)); R.stylo(.1335, .006, z + .001, 80, fut=ROUGE); cible, dy = (0, 0, z), -70
    if k == 5:
        ro = -.6; pe = uni("#f2b592", .7); boite(.011, 0, z, W + .036, H + .012, .0006, pe, arr=.0003, rot=(0, 0, ro)); feuille("lettre", .092, .001, z + .0012, ro, lambda u, v: .0045 * np.clip((u - .42) / .58, 0, 1) ** 2)
        feuille("chemise", -.0175, 0, z + .0022, ro, lambda u, v: .013 * np.clip((u - .35) / .65, 0, 1) ** 2.2, w=W - .021, h=H + .012, ep=.0006); cible, dy, dx = (.045, 0, z), -40, 290
    if k == 6: z = base(); cible, larg, dy = (.008, 0, z), .555, -10
    c = bpy.data.cameras.new("c"); c.lens = 85; c.sensor_width = 36; co = bpy.data.objects.new("c", c); bpy.context.collection.objects.link(co); d = larg * 85 / 36; pr = math.radians(pitch); co.location = Vector(cible) + Vector((0, -math.cos(pr) * d, -math.sin(pr) * d)); co.rotation_euler = (math.pi / 2 + pr, 0, 0); c.shift_x = -dx / 1920; c.shift_y = dy / 1920; sc.camera = co
    c.dof.use_dof = True; c.dof.focus_distance = d; c.dof.aperture_fstop = 9 if k == 1 else 5.6; c.clip_end = 100
    q = sc.render; q.engine = "CYCLES"; q.resolution_x, q.resolution_y = int(1920 / div), int(1080 / div); y = sc.cycles; y.device = "CPU"; y.samples = rayons; y.use_adaptive_sampling = True; y.adaptive_threshold = .015; y.use_denoising = True; y.denoiser = "OPENIMAGEDENOISE"; y.max_bounces = 8; y.sample_clamp_indirect = 8; y.caustics_reflective = y.caustics_refractive = False
    sc.view_settings.view_transform = "Khronos PBR Neutral"; sc.view_settings.exposure = .30 - .06 * t; q.image_settings.file_format = "PNG"; q.image_settings.color_depth = "8"; q.dither_intensity = 1.6; q.image_settings.color_mode = "RGB"; return sc
if __name__ == "__main__":
    a = sys.argv; opt = lambda n, d: float(a[a.index(n) + 1]) if n in a else d; out = pathlib.Path(a[2]); out.mkdir(parents=True, exist_ok=True)
    for k in map(int, a[1].split(",")): t0 = time.time(); sc = scene(k, opt("--div", 1), int(opt("--rayons", 160))); sc.render.filepath = str(out / f"{k}.png"); bpy.ops.render.render(write_still=True); print("cadre", k, round(time.time() - t0, 1), "s", flush=True)
