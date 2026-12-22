"""Décor de la vidéo 5 « Réglé sur vous » : un mur de fenêtres de logiciel identiques, en céramique blanche, dans une lumière rasante de matin, et une plaque rouge qui n'y entre pas.
usage : venv/bin/python mur.py <ouverture|fin> <dossier de sortie> --images a-b[:pas] [--taille LxH] [--rayons n] [--demi]   (--demi : l'instant entre deux images, pour passer à 60 i/s là où ça va vite)
Une image = 1/30 s. Tout est modelé ici ; aucune image extérieure, sauf le symbole d'Omega (kit/public/logo).
"""
import sys, math, time, pathlib, warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)
import numpy as np
import bpy
from mathutils import Vector, Euler, Matrix

ICI = pathlib.Path(__file__).resolve().parent
LOGO = ICI.parent / "kit/public/logo/omega-blanc.png"
PX, PY, TW, TH, EP = 1.44, 1.12, 1.32, 1.0, .24          # pas de la grille, taille d'une fenêtre, épaisseur
PLAQUE = (1.76, 1.0)

def lin(h): c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def borne(x): return min(1., max(0., x))
def doux(x): x = borne(x); return x * x * x * (x * (6 * x - 15) + 10)
def jet(x): return 1 - (1 - borne(x)) ** 3
def chute(x): return borne(x) ** 2.4
def mix(a, b, t): return a + (b - a) * t
def cles(t, k):
    """Valeurs clés [instant, valeur] : Hermite monotone, comme dans le kit."""
    n = len(k)
    if t <= k[0][0]: return k[0][1]
    if t >= k[-1][0]: return k[-1][1]
    i = 0
    while t >= k[i + 1][0]: i += 1
    s_ = lambda j: 0 if j < 0 or j >= n - 1 else (k[j + 1][1] - k[j][1]) / (k[j + 1][0] - k[j][0])
    def m(j):
        a, b = s_(j - 1), s_(j); return 0 if j in (0, n - 1) or a * b <= 0 else 2 * a * b / (a + b)
    h = k[i + 1][0] - k[i][0]; s = (t - k[i][0]) / h
    return (2 * s**3 - 3 * s**2 + 1) * k[i][1] + (s**3 - 2 * s**2 + s) * h * m(i) + (-2 * s**3 + 3 * s**2) * k[i + 1][1] + (s**3 - s**2) * h * m(i + 1)

# ───────────── géométrie : galets à arêtes adoucies ─────────────
def galet(S, x, y, w, h, r, z0, z1, b, seg=7, nb=4):
    """Prisme arrondi centré en (x, y), arête du dessus rabattue sur b. Ajoute à S = (sommets, faces)."""
    V, F = S; r = min(r, w / 2 - 1e-4, h / 2 - 1e-4); anneaux = []
    for z, d in [(z0, 0)] + [(z1 - b + b * math.sin(a), b - b * math.cos(a)) for a in np.linspace(0, math.pi / 2, nb + 1)]:
        rr = max(r - d, 1e-4); base = len(V); pts = 0
        for k, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
            for a in np.linspace(0, math.pi / 2, seg):
                t = a + k * math.pi / 2; V.append((x + sx * (w / 2 - r) + rr * math.cos(t), y + sy * (h / 2 - r) + rr * math.sin(t), z)); pts += 1
        anneaux.append((base, pts))
    for (a, n), (c, _) in zip(anneaux[:-1], anneaux[1:]):
        for i in range(n): F.append((a + i, a + (i + 1) % n, c + (i + 1) % n, c + i))
    a, n = anneaux[-1]; F.append(tuple(range(a, a + n)))

def maille(nom, S, mats, angle=38):
    me = bpy.data.meshes.new(nom); me.from_pydata(S[0], [], S[1]); me.update()
    me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool)); me.set_sharp_from_angle(angle=math.radians(angle))
    for m in mats: me.materials.append(m)
    return me

def fenetre():
    """Le logiciel que tout le monde a : une barre de titre, un menu, trois cartes, un tableau. En relief."""
    S = ([], []); z = EP; g = lambda x, y, w, h, r=.02, e=.022, b=.008: galet(S, x, y, w, h, r, z - .01, z + e, b, 5, 3)
    galet(S, 0, 0, TW, TH, .095, 0, z, .022, 9, 5)
    g(.0, .385, 1.2, .115, .045, .02)
    for i in range(3): galet(S, -.535 + i * .058, .385, .034, .034, .017, z, z + .036, .012, 5, 3)
    g(.29, .385, .42, .05, .025, .034)
    g(-.47, -.075, .26, .73, .035, .014)
    for i in range(6): g(-.485 + (.0, .015, -.02, .01, -.01, .005)[i], .225 - i * .1, .15 + (.0, .03, -.04, .02, -.02, .01)[i], .036, .016, .036)
    for i in range(3): g(-.165 + i * .3175, .175, .285, .225, .035, .022); g(-.21 + i * .3175, .22, .13, .03, .013, .042); g(-.19 + i * .3175, .14, .17, .055, .02, .05)
    g(.1525, -.2, .92, .46, .035, .016)
    for i in range(4):
        y = -.055 - i * .098; g(-.25, y, .05, .05, .025, .04); g(-.07, y, .22, .032, .014, .036); g(.2, y, .16, .032, .014, .036); g(.5, y, .1, .05, .022, .044)
    return S

# ───────────── matières ─────────────
def ceramique():
    m = bpy.data.materials.new("ceramique"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    t = n.new("ShaderNodeTexCoord"); no = n.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 5.5; no.inputs["Detail"].default_value = 7; no.inputs["Roughness"].default_value = .62
    inf = n.new("ShaderNodeObjectInfo"); ad = n.new("ShaderNodeVectorMath"); ad.operation = "ADD"; l.new(t.outputs["Object"], ad.inputs[0]); l.new(inf.outputs["Location"], ad.inputs[1]); l.new(ad.outputs[0], no.inputs["Vector"])
    r = n.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .3; r.inputs["From Max"].default_value = .72; r.inputs["To Min"].default_value = .3; r.inputs["To Max"].default_value = .56; l.new(no.outputs[0], r.inputs[0]); l.new(r.outputs[0], b.inputs["Roughness"])
    co = n.new("ShaderNodeRGB"); co.name = "teinte"; va = n.new("ShaderNodeMapRange"); va.inputs["To Min"].default_value = .86; va.inputs["To Max"].default_value = 1.1; l.new(inf.outputs["Random"], va.inputs[0])
    mu = n.new("ShaderNodeVectorMath"); mu.operation = "SCALE"; l.new(co.outputs[0], mu.inputs[0]); l.new(va.outputs[0], mu.inputs["Scale"]); l.new(mu.outputs[0], b.inputs["Base Color"])
    f = n.new("ShaderNodeTexNoise"); f.inputs["Scale"].default_value = 190; f.inputs["Detail"].default_value = 3; l.new(ad.outputs[0], f.inputs["Vector"])
    bu = n.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .16; bu.inputs["Distance"].default_value = .0022; l.new(f.outputs[0], bu.inputs["Height"]); l.new(bu.outputs[0], b.inputs["Normal"])
    return m

def email(logo=False, taille=1.0):
    m = bpy.data.materials.new("email"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*lin("#e00f06"), 1); b.inputs["Roughness"].default_value = .34; b.inputs["Coat Weight"].default_value = 1; b.inputs["Coat Roughness"].default_value = .045
    if logo:
        t = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); e = 1 / (taille * .66); mp.inputs["Scale"].default_value = (e, e, 1); mp.inputs["Location"].default_value = (.5, .5, 0); l.new(t.outputs["Object"], mp.inputs[0])
        im = n.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(str(LOGO)); im.extension = "CLIP"; l.new(mp.outputs[0], im.inputs[0])
        mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.inputs["A"].default_value = (*lin("#e00f06"), 1); mx.inputs["B"].default_value = (.93, .93, .93, 1); l.new(im.outputs["Alpha"], mx.inputs["Factor"]); l.new(mx.outputs["Result"], b.inputs["Base Color"])
    return m

def lampe(e, c, t, ty):
    L = bpy.data.lights.new("l", "AREA"); L.energy = e; L.color = lin(c); L.shape = "RECTANGLE"; L.size = t; L.size_y = ty
    o = bpy.data.objects.new("l", L); bpy.context.collection.objects.link(o); return o
def viser(o, p, v, roulis=0):
    p, v = Vector(p), Vector(v); d = (v - p).normalized(); h = Vector((0, 1, 0)); h = (h - d * h.dot(d)).normalized(); c = d.cross(h)
    e = Matrix((c, h, -d)).transposed() @ Euler((0, 0, math.radians(roulis))).to_matrix(); o.location = p; o.rotation_euler = e.to_euler("XYZ", o.rotation_euler)

def scene(W, H, rayons):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; r = s.render
    r.engine = "CYCLES"; c = s.cycles; c.samples = rayons; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.transmission_bounces = 0; c.caustics_reflective = False; c.sample_clamp_indirect = 4
    r.resolution_x, r.resolution_y = W, H; r.use_persistent_data = True; r.use_motion_blur = True; r.motion_blur_shutter = .5; r.image_settings.file_format = "PNG"
    s.view_settings.view_transform = "Khronos PBR Neutral"
    s.world = bpy.data.worlds.new("m"); s.world.use_nodes = True
    cam = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", cam); bpy.context.collection.objects.link(o); s.camera = o; cam.dof.use_dof = True
    return s, o

class Mur:
    def __init__(self, W, H, rayons, nx, ny0, ny1, trou, fin=False):
        self.s, self.cam = scene(W, H, rayons); self.cer = ceramique(); me = maille("fenetre", fenetre(), [self.cer]); self.t = {}
        for j in range(ny0, ny1):
            for i in range(-nx, nx + 1):
                o = bpy.data.objects.new("f", me); bpy.context.collection.objects.link(o); self.t[(i, j)] = o
        self.bouche = [self.t.pop(trou)]; self.bouche[0].location = (trou[0] * PX, trou[1] * PY, 0); self.bouche[0].hide_render = True
        S = ([], []); d = 90; S[0].extend([(-d, -d, 0), (d, -d, 0), (d, d, 0), (-d, d, 0)]); S[1].append((0, 1, 2, 3))
        self.fond = bpy.data.materials.new("fond"); self.fond.use_nodes = True; self.bf = self.fond.node_tree.nodes["Principled BSDF"]; self.bf.inputs["Roughness"].default_value = .7
        p = bpy.data.objects.new("p", maille("p", S, [self.fond])); bpy.context.collection.objects.link(p); self.plan = p
        S = ([], []); w, h = (1.0, 1.0) if fin else PLAQUE; galet(S, 0, 0, w, h, .225 if fin else .16, 0, EP + (.03 if fin else .0), .03, 14, 7)
        self.pl = bpy.data.objects.new("plaque", maille("plaque", S, [email(fin)])); bpy.context.collection.objects.link(self.pl)
        self.cle, self.froid, self.haut, self.rase = lampe(1, "#fff5ea", 7, 2.4), lampe(1, "#e6edf2", 14, 9), lampe(1, "#ffffff", 16, 16), lampe(1, "#ffd9cf", 6, .5); self.haut2 = lampe(1, "#ffffff", 14, 14)
    def rouge(self, c): self.pl.data.materials[0].node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*c, 1)
    def teinte(self, c, fond, monde):
        self.cer.node_tree.nodes["teinte"].outputs[0].default_value = (*c, 1); self.bf.inputs["Base Color"].default_value = (*fond, 1)
        b = self.s.world.node_tree.nodes["Background"]; b.inputs[0].default_value = (*monde[0], 1); b.inputs[1].default_value = monde[1]

MATIN, SOL, BLANC, PAPIER = lin("#efedeb"), lin("#e6e3e0"), lin("#f1efed"), lin("#f6f4f2")      # tout est clair : l'épaisseur vient de l'ombre, pas du noir
CIEL = lin("#f7f8f9")
T0 = (0, 2)                                                  # la place vide
CX, CY = T0[0] * PX, T0[1] * PY

def vue_plaque(t):
    """5,0 → 7,8 : où la caméra veut voir la plaque. Largeur en pixels (écran de 1920), centre en x, inclinaison. Les mêmes formules sont dans Monde.tsx (`plaque5`) : la tuile dessinée prend le relais à 7,76, en plein mouvement."""
    k = doux((t - 7.5) / .62); return mix(1130 * (1 + .012 * (t - 6.45)), 150, k), mix(960, 598, k), math.radians(27) * (1 - doux((t - 7.4) / .34))
def ouverture(m, t):
    """0 → 2,7 : le champ de fenêtres. 2,7 → 5,0 : la plaque n'entre pas. 5,0 → 7,8 : la rangée s'écarte, la grille se vide, la plaque reste seule sur le blanc, vue de trois quarts ; puis la caméra passe à l'aplomb et s'éloigne."""
    A = t < 2.7; ec = doux((t - 5.0) / .6); jour = doux((t - 5.4) / 1.05); W = EP
    for (i, j), o in m.t.items():
        x, y = i * PX, j * PY
        if j == T0[1]: x += math.copysign((PLAQUE[0] - TW) / 2 + .0, i) * ec
        d = math.hypot((x - CX) * .8, y - CY); v = doux((t - 5.98 - d * .07) / .5); o.location = (x, y, -(EP + .06) * v); o.hide_render = v >= 1
    # la plaque : elle descend, bute, essaie dans l'autre sens, bute encore ; puis la rangée s'ouvre et elle se pose
    pose, haut, inc = .152, .56, 9.4
    h = cles(t, [(2.6, 2.3), (2.95, 1.2), (3.3, pose + .02), (3.37, pose + .035), (3.46, pose), (3.92, pose), (4.2, haut), (4.3, haut), (4.52, pose + .02), (4.59, pose + .03), (4.68, pose), (5.15, pose)])
    ry = cles(t, [(2.6, -24), (3.27, -inc - 3), (3.42, -inc + .8), (3.52, -inc), (3.92, -inc), (4.22, 3), (4.5, inc + 3), (4.63, inc - .8), (4.73, inc), (5.2, inc), (5.6, 0)])
    rx = cles(t, [(2.6, 12), (3.3, 1), (3.45, 0), (4.2, 3), (4.55, 0), (5.6, 0)]); rz = cles(t, [(2.6, 20), (3.3, -2.2), (3.92, -2.2), (4.25, 3), (4.6, 1.8), (5.15, 1.8), (5.55, 0)]); dx = cles(t, [(2.6, .7), (3.3, .09), (3.92, .09), (4.4, -.09), (5.15, -.09), (5.55, 0)])
    z = h if t < 5.25 else mix(pose, .02, chute((t - 5.25) / .36)); m.pl.location = (CX + dx, CY, z); m.pl.rotation_euler = [math.radians(a) for a in (rx, ry, rz)]; m.pl.hide_render = A
    for o in m.bouche: o.hide_render = not A
    # caméra
    c = m.cam.data
    if A:
        k = t / 2.7; av = t * .62 + 1.1 * max(0, (t - 2.35) / .35) ** 3; c.lens = 40; p = (-4.6 + av * .72, -9.2 + av, 2.55 - .1 * t); v = (p[0] + 3.0, p[1] + 9, -1.35); viser(m.cam, p, v, 5 + k); c.dof.focus_distance = 7.2; c.dof.aperture_fstop = .55
    else:
        u = doux((t - 5.0) / 1.5); fr = math.exp(-(t - 2.7) / .2); der = (t - 2.7) * .05
        p0 = Vector((CX - 1.55 - 2.6 * fr + der, CY - 4.7 - 1.6 * fr + der, 4.05)); v0 = Vector((CX - .82 - 2.1 * fr + der, CY - .1 - 1.2 * fr, 0)); w, ex, inc2 = vue_plaque(t); D = 50 / 36 * 1920 * PLAQUE[0] / w; v1 = Vector((CX + (960 - ex) / (50 / 36 * 1920) * D, CY, EP + .02)); p1 = v1 + Vector((0, -D * math.sin(max(inc2, .0003)), D * math.cos(inc2)))
        p = p0.lerp(p1, u); v = v0.lerp(v1, u); c.lens = 50; viser(m.cam, p, v, mix(-1, 0, u)); c.dof.focus_distance = (p - Vector((CX, CY, .3))).length; c.dof.aperture_fstop = mix(.7, 5, u)
    # lumière : un trait rasant qui glisse ; puis le plein jour
    n = 1 - jour; bal = t * .55
    if A: viser(m.cle, (-12 + bal * 1.6, 15, 3.0), (-1 + bal * 1.6, 2, 0)); m.cle.data.energy = 11800
    else: viser(m.cle, (CX - 7.5 + (t - 2.7) * .5, CY + 6.5, 2.7), (CX - .3, CY, 0)); m.cle.data.energy = 2900 * n + 2300 * jour
    viser(m.froid, (13, 3 if A else 9, 6), (0, 3, 0)); m.froid.data.energy = (700 if A else 300) * n
    viser(m.rase, (CX + 5.2, CY + 4.4, 2.2), (CX, CY, .3)); m.rase.data.energy = (0 if A else 210) * n
    viser(m.haut, (CX - 12, CY + 9, 13), (CX, CY, 0)); m.haut.data.energy = 1500 * jour; viser(m.haut2, (CX + 13, CY + 3, 12), (CX, CY, 0)); m.haut2.data.energy = 700 * jour
    m.rouge(lin("#e00f06") * n + lin("#cf0d04") * jour); m.teinte(MATIN * n + BLANC * jour, SOL * n + PAPIER * jour, (CIEL * n + np.ones(3) * jour, mix(.68 if A else .5, .62, jour)))

def fin(m, t):
    """Même cadrage que la plaque qui n'entrait pas, soleil de l'autre côté : la tuile d'Omega descend, ralentit et glisse exactement dans sa place. 0,92 : elle est posée. La gauche est noyée de lumière : le texte y vit."""
    TI = .92; z = cles(t, [(.05, 2.9), (.46, .62), (TI, 0)]); k = doux((t - .02) / .56)
    m.pl.location = (CX - .1 * (1 - k), CY + .5 * (1 - k), z); m.pl.rotation_euler = (math.radians(-9 * (1 - k)), math.radians(12 * (1 - k)), math.radians(-14 * (1 - k)))
    choc = math.exp(-max(0, t - TI) / .22) * (t >= TI)
    for (i, j), o in m.t.items():
        x, y = i * PX, j * PY
        if j == T0[1]: x -= math.copysign((TW - 1.0) / 2, i)
        d = math.hypot(x - CX, y - CY); q = max(0, t - TI - d * .04); o.location = (x, y, -.022 * math.sin(min(q, .6) * 11) * math.exp(-q * 6) * math.exp(-d * .16) if q > 0 else 0); o.hide_render = False
    c = m.cam.data; u = 1 - math.exp(-max(0, t) / .9); der = t * .035
    p = Vector((CX - 1.9 + .35 * u + der, CY - 4.3 - .25 * u, 3.75 + .2 * u)); v = Vector((CX - 1.02 + .16 * u + der, CY - .16, 0)); c.lens = 50; viser(m.cam, p, v, -1); c.dof.focus_distance = (p - Vector((CX, CY, .3))).length; c.dof.aperture_fstop = .7
    lum = doux((t + .15) / .6)
    viser(m.cle, (CX + 7.2 - t * .32, CY + 6.2, 2.6), (CX + .5, CY + .2, 0)); m.cle.data.energy = 2900 * lum; viser(m.froid, (CX - 11, CY + 7, 5), (CX - 2, CY, 0)); m.froid.data.energy = 420
    viser(m.rase, (CX + 1.6, CY - 1.5, 2.6), (CX, CY, .3)); m.rase.data.energy = (26 + 30 * choc) * lum; m.haut.data.energy = m.haut2.data.energy = 0
    m.rouge(lin("#ec1000")); m.teinte(MATIN, SOL, (CIEL, .5 + .5 * (1 - lum)))

if __name__ == "__main__":
    a = sys.argv; nom, dos = a[1], pathlib.Path(a[2]); dos.mkdir(parents=True, exist_ok=True); op = lambda k, d: a[a.index(k) + 1] if k in a else d
    W, H = map(int, op("--taille", "1920x1080").split("x")); pl = op("--images", "0-0"); pas = int(pl.split(":")[1]) if ":" in pl else 1; x, y = map(int, pl.split(":")[0].split("-"))
    m = Mur(W, H, int(op("--rayons", "40")), 15, -9, 24, T0, nom == "fin"); dec = .5 if "--demi" in a else 0; f = {"ouverture": ouverture, "fin": fin}[nom]; coupe = 81
    for i in range(x, y + 1, pas):
        s = m.s; d = time.time(); s.frame_set(i)
        # flou de mouvement : on pose deux clés, début et fin d'obturation ; jamais à cheval sur la coupe
        for o in [m.cam, m.pl]: o.animation_data_clear()
        for q in (i, i + 1):
            f(m, (q + dec if not (nom == "ouverture" and i + dec < coupe <= q + dec) else i + .999) / 30)
            for o in [m.cam, m.pl]: o.keyframe_insert("location", frame=q); o.keyframe_insert("rotation_euler", frame=q)
        f(m, (i + dec) / 30); s.render.filepath = str(dos / (f"{nom}-{i:04d}" + ("d" if dec else "") + ".png")); bpy.ops.render.render(write_still=True); print(f"{nom} {i} {time.time() - d:.1f} s", flush=True)
