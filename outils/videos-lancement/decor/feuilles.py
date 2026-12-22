"""Les feuilles qui s'envolent, en suites d'images à fond transparent (60 par seconde, flou de mouvement calculé).
  envol : des feuilles se soulèvent de la pile autour de la tuile ; l'une d'elles, la facture, vient couvrir l'objectif. Même caméra que la vue « mur » de rame.py, haut de l'image seulement.
  depli : une feuille au format d'une carte se déroule et se pose, face à la caméra. Son cadre fait 1,7 fois la carte.
usage : venv/bin/python feuilles.py <envol|depli> <dossier> [--images 0-53] [--pas 1] [--div n] [--rayons n]
La facture vient de kit : npx remotion still Facture objets/pages/facture.png et still Demande objets/pages/demande.png --frame=24
Une feuille est une surface développable : on intègre sa courbure le long d'une direction, elle plie sans jamais s'étirer."""
import sys, math, pathlib, time
import numpy as np, bpy
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import rame as R, bureau as B
from bureau import lin, ASSETS
TOP = B.TOP; ZT = TOP + .0445 * 5 + .001
e_ = lambda t: max(0., min(1., t)); dx = lambda t: e_(t) ** 2 * (3 - 2 * e_(t)); acc = lambda t: e_(t) ** 2.2; arr = lambda t: 1 - (1 - e_(t)) ** 3; mix = lambda a, b, t: a + (b - a) * t

def grille(w, h, r=0, n=44):
    """surface à plat, centrée, coins arrondis de rayon r. Rend sommets (u, v), faces."""
    m = max(8, int(n * h / w)); U, V = np.meshgrid(np.linspace(-.5, .5, n + 1), np.linspace(-.5, .5, m + 1)); P = np.c_[U.ravel() * w, V.ravel() * h]
    if r:       # les bords du quadrillage glissent sur l'arrondi
        q = np.abs(P) - np.array([w / 2 - r, h / 2 - r]); k = (q[:, 0] > 0) & (q[:, 1] > 0); L = np.maximum(q[k, 0], q[k, 1]); D = np.hypot(q[k, 0], q[k, 1]); P[k] = np.sign(P[k]) * (np.array([w / 2 - r, h / 2 - r]) + q[k] * (L / np.maximum(D, 1e-9))[:, None])
    F = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]; return P, F

def plie(P, k0, k1, dir_):
    """courbure k0 + k1·s (1/m) le long de la direction dir_ (degrés)"""
    a = math.radians(dir_); c, s = math.cos(a), math.sin(a); u = P[:, 0] * c + P[:, 1] * s; v = -P[:, 0] * s + P[:, 1] * c; S = np.linspace(u.min(), u.max(), 400); th = k0 * S + k1 * S * S / 2; ds = S[1] - S[0]; X = np.r_[0, np.cumsum(np.cos((th[1:] + th[:-1]) / 2) * ds)]; Z = np.r_[0, np.cumsum(np.sin((th[1:] + th[:-1]) / 2) * ds)]; i0 = np.interp(0, S, X), np.interp(0, S, Z)
    x = np.interp(u, S, X) - i0[0]; z = np.interp(u, S, Z) - i0[1]; return np.c_[x * c - v * s, x * s + v * c, z]

def rot(rx, ry, rz):
    a, b, c = map(math.radians, (rx, ry, rz)); X = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]]); Y = np.array([[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]]); Z = np.array([[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]]); return Z @ Y @ X

class Feuille:
    """objet animé par deux clés de forme : le début et la fin de l'obturation. Cycles calcule le flou entre les deux."""
    def __init__(s, w, h, mat, r=0, n=44):
        s.P, F = grille(w, h, r, n); me = bpy.data.meshes.new("f"); me.from_pydata([(a, b, 0) for a, b in s.P], [], F); uv = me.uv_layers.new()
        for l in me.loops: a, b = s.P[l.vertex_index]; uv.data[l.index].uv = (a / w + .5, b / h + .5)
        for p in me.polygons: p.use_smooth = True
        me.materials.append(mat); s.o = bpy.data.objects.new("f", me); bpy.context.collection.objects.link(s.o); s.o.shape_key_add(name="a"); k = s.o.shape_key_add(name="b"); s.k = me.shape_keys.key_blocks; s.me = me
        for f, v in ((.5, 0.), (1.5, 1.)): k.value = v; k.keyframe_insert("value", frame=f)
        ac = me.shape_keys.animation_data.action
        for fc in (ac.fcurves if hasattr(ac, "fcurves") else ac.layers[0].strips[0].channelbags[0].fcurves):
            for q in fc.keyframe_points: q.interpolation = "LINEAR"
    def pose(s, g, t, dt):
        for bloc, x in ((s.k["a"], t - dt), (s.k["b"], t + dt)): bloc.data.foreach_set("co", g(s.P, x).astype(np.float32).ravel())
        s.me.vertices.foreach_set("co", g(s.P, t).astype(np.float32).ravel()); s.me.update()

def papier(image=None, blanc="#fbfaf7", verso=.92, clair=0.):
    m = bpy.data.materials.new("papier"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]; b.inputs["Roughness"].default_value = .72; b.inputs["Specular IOR Level"].default_value = .25; col = lin(blanc)
    b.inputs["Base Color"].default_value = (*col, 1); out = n["Material Output"]
    if image:
        i = n.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(str(image)); g = n.new("ShaderNodeNewGeometry"); mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; l.new(g.outputs["Backfacing"], mx.inputs[0]); l.new(i.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = (*(np.array(col) * verso), 1); l.new(mx.outputs[2], b.inputs["Base Color"]); src = mx.outputs[2]
    tr = n.new("ShaderNodeBsdfTranslucent"); tr.inputs[0].default_value = (*(np.array(col) * .9), 1); ms = n.new("ShaderNodeMixShader"); ms.inputs[0].default_value = .22; l.new(b.outputs[0], ms.inputs[1]); l.new(tr.outputs[0], ms.inputs[2]); l.new(ms.outputs[0], out.inputs[0])
    if clair: b.inputs["Emission Color"].default_value = (1, 1, 1, 1); b.inputs["Emission Strength"].default_value = clair
    return m

def boucle(fs, sc, sortie, a, b, pas, regle=None):
    sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .55; sc.frame_set(1); sortie.mkdir(parents=True, exist_ok=True)
    for k in range(a, b + 1, pas):
        t0 = time.time(); t = k / 60
        if regle: regle(t)
        for F, g in fs: F.pose(g, t, .5 / 60)
        sc.render.filepath = str(sortie / f"{k:03d}.png"); bpy.ops.render.render(write_still=True); print("image", k, round(time.time() - t0, 1), "s", flush=True)

def envol(sortie, a, b, pas, div, rayons):
    s, sc, c = R.scene("mur", False, 1, rayons)
    for o in list(bpy.data.objects):      # le décor reçoit les ombres sans être vu ; la tuile découpe ce qui passe derrière elle
        if o.type == "MESH":
            k = o.get("calque", "fond")
            if k == "f5": bpy.data.objects.remove(o); continue
            o.visible_camera = k in ("r5", "plan", "r6"); o.is_shadow_catcher = k != "r6"; o.is_holdout = k == "r6"
    sc.render.film_transparent = True; sc.render.image_settings.color_mode = "RGBA"
    W, H = 2160, 1215; c.shift_y = -((1215 / 2) - .158 * 2386) / 2160; sc.render.resolution_x = int(1440 / div); sc.render.resolution_y = int(810 / div); c.dof.aperture_fstop = 9
    zc = sc.camera.location.z; c.clip_start = .01; fs = []; pg = [papier(ASSETS / "pages" / f"page{i}.png") for i in range(4)]
    rg = np.random.default_rng(3)
    # la facture : posée à plat derrière la tuile, elle se lève par le bord lointain et vient se placer devant l'objectif.
    # À FIN secondes elle est droite, de face, à .255 m : le point (455, 330) de la page est au centre de l'écran du film. La carte du film prend sa place à cet instant.
    FIN = .78; mf = papier(ASSETS / "pages" / "facture.png"); bs = mf.node_tree.nodes["Principled BSDF"]; l_ = mf.node_tree.links; l_.new([x for x in mf.node_tree.nodes if x.type == "MIX"][0].outputs[2], bs.inputs["Emission Color"]); x0, y0, r0, _ = R.DEPART[0]
    def hero(P, t):
        v = e_((t - .02) / (FIN - .02)); u = dx(v) * .6 + arr(v) * .4; Q = plie(P, 7.5 * math.sin(math.pi * min(1, u)) ** .8 * (1 - v ** 6), 0, 90) @ rot(mix(0, 90, dx(v * 1.06)), 0, mix(r0, 0, arr(v))).T
        d = mix(.62 + y0, .255, u); z = mix(ZT + R.hauteur(0), zc - .0856, arr(v * .5) / .875 if v < 1 else 1) + .035 * math.sin(math.pi * v); return Q + np.array([mix(x0, -.0065, u), -.62 + d, z])
    fs.append((Feuille(.21, .297, mf), hero))
    # les autres : chacune a son moment, sa sortie, son inclinaison finale, sa courbure et la direction du pli
    liste = [(.00, (-.52, -.50, .30), (62, -46, 40), 9, 20), (.05, (.50, -.46, .34), (58, 52, -35), 8, 160), (.12, (-.30, -.36, .52), (80, -28, -60), 10, 60), (.16, (.26, -.30, .50), (74, 30, 55), 9, 120), (.24, (-.62, -.10, .34), (50, -70, 20), 11, 10), (.28, (.60, -.06, .36), (52, 66, -24), 10, 170), (.20, (.05, -.12, .60), (96, 8, 30), 8, 90), (.34, (-.40, -.52, .16), (70, -58, 48), 9, 35), (.38, (.44, -.52, .14), (66, 60, -50), 9, 145), (.46, (-.44, -.30, .44), (84, -40, 30), 10, 50), (.50, (.46, -.28, .46), (86, 42, -28), 9, 130)]
    for i, (de, P1, ang, kp, di) in enumerate(liste, 1):
        x, y, r0, pp = R.DEPART[i]; P0 = np.array([x, y, ZT + R.hauteur(i)]); P1 = np.array([P1[0], P1[1] + .02, ZT + P1[2]]); du = .80 + .1 * rg.random()
        def g(P, t, P0=P0, P1=P1, de=de, du=du, r0=r0, ang=ang, kp=kp, di=di):
            u = e_((t - de) / du); m = u ** 1.9 if u < 1 else 1; Q = plie(P, kp * min(1, u * 4.5) * (1 - .35 * u), 0, di); Q[:, 2] -= Q[:, 2].min() * min(1, u * 8) * (1 - u); w = dx(u * 1.05); Q = Q @ rot(ang[0] * w, ang[1] * w, r0 + ang[2] * w).T; Q[:, 2] -= min(0, Q[:, 2].min()) * (1 - dx(u * 2)); L = P0 + (P1 - P0) * np.array([m, m, dx(u * .86) / dx(.86)]); L[2] += .02 * math.sin(math.pi * min(1, u * 1.4)); return Q + L
        fs.append((Feuille(.21, .297, pg[pp], n=30), g))
    def regle(t): v = e_((t - .3) / .4); c.dof.focus_distance = mix(.5, .26, dx(v)); bs.inputs["Emission Strength"].default_value = .55 * dx((t - .35) / .43)
    boucle(fs, sc, sortie, a, b, pas, regle)

def depli(sortie, a, b, pas, div, rayons, w=940, h=880):
    """la carte fait 1 unité de large ; caméra de face, le cadre vaut 1,7 carte"""
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; B.COURANT[0] = "x"; k = h / w
    wo = bpy.data.worlds.new("m"); sc.world = wo; wo.use_nodes = True; wo.node_tree.nodes["Background"].inputs[0].default_value = (1, .985, .96, 1); wo.node_tree.nodes["Background"].inputs[1].default_value = .60
    L = bpy.data.lights.new("s", "SUN"); L.energy = 1.95; L.angle = math.radians(9); o = bpy.data.objects.new("s", L); o.rotation_euler = (math.radians(38), math.radians(-24), 0); bpy.context.collection.objects.link(o)
    c = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", c); bpy.context.collection.objects.link(co); co.location = (0, 0, 3.4); c.sensor_width = 36; c.lens = 36 * 3.4 / 1.7; c.sensor_fit = "HORIZONTAL"; sc.camera = co
    N = 42 / 60
    def g(P, t):
        u = e_(t / (N - .04)); q = arr(u); Q = plie(P, mix(5.2, 0, q ** .85), mix(-5, 0, q), 68); Q = Q @ rot(mix(58, 0, q), mix(-34, 0, q), mix(26, 0, q)).T; return Q + np.array([mix(-.02, 0, q), mix(.30, 0, q), mix(.55, 0, dx(u)) + .08 * math.sin(math.pi * u)])
    # imprimée de la demande du client ; en fin de course la lumière s'efface et il ne reste que la page, identique à la carte du film
    m = papier(ASSETS / "pages" / "demande.png", "#ffffff"); nd, lk = m.node_tree.nodes, m.node_tree.links; em = nd.new("ShaderNodeEmission"); mx = nd.new("ShaderNodeMixShader"); sortie_ = nd["Material Output"]; src = sortie_.inputs[0].links[0].from_socket
    lk.new([x for x in nd if x.type == "TEX_IMAGE"][0].outputs[0], em.inputs[0]); lk.new(src, mx.inputs[1]); lk.new(em.outputs[0], mx.inputs[2]); lk.new(mx.outputs[0], sortie_.inputs[0])
    def regle(t): mx.inputs[0].default_value = dx((t - .30) / .32)
    F = Feuille(1, k, m, r=38 / w, n=60)
    sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = rayons or 40; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.render.film_transparent = True; sc.view_settings.view_transform = "Standard"; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    sc.render.resolution_x = int(1.7 * w / div * .8); sc.render.resolution_y = int(1.7 * h / div * .8); boucle([(F, g)], sc, sortie, a, b, pas, regle)

if __name__ == "__main__":
    a = sys.argv; opt = lambda n, d=None: a[a.index(n) + 1] if n in a else d; i0, i1 = map(int, opt("--images", "0-53" if a[1] == "envol" else "0-41").split("-"))
    (envol if a[1] == "envol" else depli)(pathlib.Path(a[2]), i0, i1, int(opt("--pas", 1)), float(opt("--div", 1)), int(opt("--rayons", 0)) or (28 if a[1] == "envol" else 40))
