"""Vidéo 5 « Réglé sur vous », deuxième version : UN objet, une plaque de porcelaine blanche, qui prend la forme de l'entreprise qui s'en sert.
usage : venv/bin/python plaque.py <dossier de sortie> [--etapes 1,2,…] [--taille LxH] [--rayons n]
Six étapes : toutes pareilles, une se soulève, on écrit dessus, deux dépôts, un plan d'architecte, la tuile d'Omega. « Omega » reste dans sa tranche de l'étape 2 à la fin.
Tout est modelé ici ; seules images extérieures : le symbole d'Omega (kit/public/logo) et la police Inter Display (libre).
"""
import sys, math, time, pathlib
import numpy as np
import bpy
from mathutils import Vector, Matrix
from mur import galet, maille, lampe, viser, scene, lin, LOGO

POLICE = "/usr/share/fonts/opentype/inter/InterDisplay-%s.otf"
W, H, EP, R = 3.3, 2.1, .30, .17                       # la plaque : largeur, profondeur, épaisseur, rayon
ENCRE, GRIS, ROUGE = "#1b1a1c", "#756e6b", "#cf0a05"

def matiere(nom, c, rug=.42, vernis=0., grain=.0, sss=0.):
    m = bpy.data.materials.new(nom); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*lin(c), 1); b.inputs["Roughness"].default_value = rug; b.inputs["Coat Weight"].default_value = vernis; b.inputs["Coat Roughness"].default_value = .12
    if sss: b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Radius"].default_value = (.06, .035, .025); b.inputs["Subsurface Scale"].default_value = .6
    if grain:
        f = n.new("ShaderNodeTexNoise"); f.inputs["Scale"].default_value = 160; f.inputs["Detail"].default_value = 3; t = n.new("ShaderNodeTexCoord"); l.new(t.outputs["Object"], f.inputs["Vector"])
        bu = n.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = grain; bu.inputs["Distance"].default_value = .0018; l.new(f.outputs[0], bu.inputs["Height"]); l.new(bu.outputs[0], b.inputs["Normal"])
    return m

def droit(o, p, v):
    """La caméra regarde v depuis p, l'horizon à plat."""
    d = (Vector(v) - Vector(p)).normalized(); c = d.cross(Vector((0, 0, 1))).normalized(); o.location = p; o.rotation_euler = Matrix((c, c.cross(d), -d)).transposed().to_euler()
def poser(me, x=0, y=0, z=0, parent=None):
    o = bpy.data.objects.new(me.name, me); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.parent = parent; return o
def dalle(S, w, h, r, ep, b, seg=16, nb=9):
    """La plaque : fermée dessous, arêtes douces des deux côtés, elle peut se tourner dans tous les sens."""
    V, F = S; an = []
    prof = [(b - b * math.sin(a), b - b * math.cos(a)) for a in np.linspace(math.pi / 2, 0, nb + 1)] + [(ep - b + b * math.sin(a), b - b * math.cos(a)) for a in np.linspace(0, math.pi / 2, nb + 1)]
    for z, d in prof:
        an.append(len(V)); rr = max(r - d, 1e-4)
        for k, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
            for a in np.linspace(0, math.pi / 2, seg): t = a + k * math.pi / 2; V.append((sx * (w / 2 - r) + rr * math.cos(t), sy * (h / 2 - r) + rr * math.sin(t), z))
    n = 4 * seg; F.append(tuple(range(an[0] + n - 1, an[0] - 1, -1))); F.append(tuple(range(an[-1], an[-1] + n)))
    for a, c in zip(an[:-1], an[1:]):
        for i in range(n): F.append((a + i, a + (i + 1) % n, c + (i + 1) % n, c + i))
def bloc(nom, mat, x, y, w, h, r, z0, z1, b=.02, parent=None, seg=10, nb=6):
    S = ([], []); galet(S, 0, 0, w, h, r, z0, z1, b, seg, nb); return poser(maille(nom, S, [mat]), x, y, 0, parent)

def texte(s, x, y, z, corps, mat, graisse="SemiBold", ou="LEFT", debout=False, parent=None, serre=.965, ep=.0016):
    """Encre posée sur la matière : une très fine épaisseur, pour qu'elle prenne la lumière et les ombres."""
    c = bpy.data.curves.new("t", "FONT"); p = POLICE % graisse; c.font = next((f for f in bpy.data.fonts if f.filepath == p), None) or bpy.data.fonts.load(p)
    c.body = s; c.size = corps; c.align_x = ou; c.space_character = serre; c.extrude = ep; c.resolution_u = 12; c.materials.append(mat)
    o = bpy.data.objects.new("t", c); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.parent = parent; o.scale.y = 1.42 if debout else 1.12       # vu de biais, le texte se tasse : on lui rend sa hauteur
    if debout: o.rotation_euler = (math.pi / 2, 0, 0)
    return o
def largeur(o): bpy.context.view_layer.update(); return o.dimensions.x

class Studio:
    """Un sol sans fin, une seule fenêtre de jour à gauche, un rien de rose à droite."""
    def __init__(s, L, Ht, rayons):
        s.s, s.cam = scene(L, Ht, rayons); s.s.render.use_motion_blur = False; c = s.s.cycles; c.max_bounces = 6; c.diffuse_bounces = 4
        s.porc = matiere("porcelaine", "#faf8f6", .38, .35, .10, .12); s.mince = matiere("mince", "#faf8f6", .38, .3, .06); s.encre = matiere("encre", ENCRE, .55); s.gris = matiere("gris", GRIS, .6); s.rouge = matiere("rouge", ROUGE, .3, 1.); s.grave = matiere("grave", "#6d6562", .7)
        s.sol = matiere("sol", "#e8e5e3", .9); S = ([], []); d = 60; S[0].extend([(-d, -d, 0), (d, -d, 0), (d, d, 0), (-d, d, 0)]); S[1].append((0, 1, 2, 3)); poser(maille("sol", S, [s.sol]))
        b = s.s.world.node_tree.nodes["Background"]; b.inputs[0].default_value = (*lin("#f8f8f9"), 1); b.inputs[1].default_value = .7
        s.cle = lampe(8600, "#fffcf8", 6.5, 6.5); viser(s.cle, (-17, 13.5, 14), (0, 0, 0))
        s.rose = lampe(38, "#ffaca4", 8, 4); viser(s.rose, (8.5, 3.0, 2.6), (2.2, .6, 0))
        s.cote = lampe(130, "#eaf0f6", 8, 5); viser(s.cote, (-4, -9, 7), (0, 0, 0))
    def camera(s, vise=(0, 0, EP), large=6.7, haut=54, azimut=0, ecran=(960, 418), focale=85, f=9.):
        """large : largeur de scène vue à hauteur de l'objet, sur 1920 pixels. ecran : où tombe le point visé."""
        c = s.cam.data; c.lens = focale; c.sensor_width = 36; D = focale / 36 * large; a, z = math.radians(haut), math.radians(azimut); v = Vector(vise)
        p = v + Vector((math.sin(z) * math.cos(a), -math.cos(z) * math.cos(a), math.sin(a))) * D; droit(s.cam, p, v); c.shift_x = -(ecran[0] - 960) / 1920; c.shift_y = (ecran[1] - 540) / 1920
        c.dof.focus_distance = D; c.dof.aperture_fstop = f
    def plaque(s, w=W, h=H, x=0, y=0, z=0, r=R, mat=None, nom=True, encre=None, corps=.14):
        S = ([], []); dalle(S, w, h, r, EP, .035); o = poser(maille("plaque", S, [mat or s.porc]), x, y, z)
        if nom: texte("Omega", -w / 2 + max(.2, r * 1.05), -h / 2 - .0005, EP * .5 - corps * .5, corps, encre or s.grave, "SemiBold", "LEFT", True, o, .98, .002)
        return o

# ───────────── les six étapes ─────────────
PAS = 1.2
def file(s, leve=0., seule=3):
    """Des plaques debout, toutes pareilles, l'une derrière l'autre, qui se perdent dans le jour. `leve` : l'une d'elles sort du rang.
    Sa tranche du dessus porte « Omega » : quand elle bascule vers nous pour se coucher, c'est sa tranche avant."""
    terne = matiere("terne", "#e8e4e1", .5, .1, .1)          # celles de tout le monde : un ton plus bas
    for i in range(0, 30):
        elle = leve > 0 and i == seule; o = s.plaque(nom=elle, corps=.16, encre=s.encre, mat=s.porc if elle else terne); o.rotation_euler.x = -math.pi / 2; o.location = (0, i * PAS, H / 2 + (leve if i == seule else 0))
    s.rose.data.energy = 0; s.camera((0, seule * PAS, 1.35), 15.2, 23, -44, (1085, 396), 70, 1.1)
def e1(s): file(s)
def e2(s): file(s, 1.62)
def e3(s):
    o = s.plaque(); z = EP + .0012; k = .335
    texte("Nous sommes grossistes,", -1.4, .12, z, k, s.encre, parent=o); a = texte("avec", -1.4, -.34, z, k, s.encre, parent=o)
    x = -1.4 + largeur(a) + .25 * k; b = texte("deux dépôts.", x, -.34, z, k, s.rouge, parent=o); bloc("curseur", s.rouge, x + largeur(b) + .07, -.225, .02, .34, .011, EP - .01, EP + .012, .006, o)
    s.camera()
def carton(s, x, y, o, c=.36, tour=0):
    b = bloc("carton", s.carton, x, y, c, c * .92, .022, EP - .02, EP + c * .8, .014, o, 6, 4); b.rotation_euler.z = math.radians(tour)
    bloc("bande", s.ruban, 0, 0, .05, c * .92 + .003, .003, EP + c * .8 - .07, EP + c * .8 + .0016, .001, b, 3, 2)
VAR = 1
def e4(s):
    s.carton, s.ruban = [(s.mince, matiere("ruban", ROUGE, .4)), (matiere("carton", "#ddcfbd", .75, 0, .2), matiere("ruban", "#f4ede3", .4)), (s.mince, s.encre)][VAR]; g = .28; wn, ws = 2.12, 1.28; w0 = wn + ws + g
    for w, x, nom, n, col in [(wn, -w0 / 2 + wn / 2, "Dépôt nord", 8, 4), (ws, w0 / 2 - ws / 2, "Dépôt sud", 4, 2)]:
        o = s.plaque(w=w, x=x, nom=n == 8); P = .46; x0 = -w / 2 + .34
        for i in range(n): carton(s, x0 + (i % col) * P, .66 - (i // col) * .52, o)
        texte(nom, -w / 2 + .16, -.84, EP + .0012, .175, s.gris, "Medium", parent=o); t = texte(str(n), w / 2 - .16, -.86, EP + .0012, .58, s.encre, "SemiBold", "RIGHT", parent=o)
    s.camera()
def e5(s):
    o = s.plaque(); k = .00485; X = lambda x: (x - 320) * k; Y = lambda y: (205 - y) * k + .22; z = EP
    def mur(x0, y0, x1, y1, e, h, i=[0]):
        i[0] += 1; a, b = min(x0, x1), max(x0, x1); c, d = min(y0, y1), max(y0, y1); hz = a == b; w = e if hz else b - a; l = d - c if hz else e
        bloc("mur", s.mince, X((a + b) / 2), Y((c + d) / 2), w * k, l * k, .004, z - .01, z + h, .003, o, 3, 2)
        if h > .2: bloc("dessus", s.trait, X((a + b) / 2), Y((c + d) / 2), w * k, l * k, .004, z + h - .002, z + h + .004 + (i[0] % 7) * .0002, .001, o, 3, 2)
    s.trait = matiere("trait", "#463f41", .6); HM, HB = .28, .09
    for l in [(55, 70, 112, 70), (182, 70, 292, 70), (362, 70, 440, 70), (536, 70, 585, 70), (580, 65, 580, 118), (580, 196, 580, 255), (585, 250, 548, 250), (424, 250, 395, 250), (400, 245, 400, 270), (400, 326, 400, 345), (405, 340, 338, 340), (256, 340, 214, 340), (166, 340, 55, 340), (60, 345, 60, 312), (60, 268, 60, 146), (60, 98, 60, 65)]: mur(*l, 11, HM)
    for l in [(230, 70, 230, 198), (230, 242, 230, 340), (60, 190, 168, 190), (204, 190, 230, 190), (60, 250, 168, 250), (204, 250, 230, 250), (400, 70, 400, 128), (230, 205, 292, 205)]: mur(*l, 6, HM)
    for l in [(112, 70, 182, 70), (292, 70, 362, 70), (440, 70, 536, 70), (580, 118, 580, 196), (400, 270, 400, 326), (256, 340, 338, 340), (424, 250, 548, 250), (60, 268, 60, 312), (60, 98, 60, 146)]: mur(*l, 9, HB)
    m = lambda x, y, w, h, ht, r=.02: bloc("meuble", s.mince, X(x + w / 2), Y(y + h / 2), w * k, h * k, r, z - .01, z + ht, .012, o, 6, 4)
    for a in [(82, 88, 62, 74, .06), (76, 258, 72, 54, .06), (270, 122, 88, 32, .10), (430, 104, 82, 46, .10)]: m(*a)
    texte("Maison Lemoine", -W / 2 + .2, -.86, EP + .0012, .175, s.encre, "SemiBold", parent=o); texte("Permis déposé", W / 2 - .2, -.86, EP + .0012, .175, s.gris, "Medium", "RIGHT", parent=o)
    s.camera()
def e6(s):
    from mur import email
    T = 2.05; m = email(True, T); [setattr(e.inputs["A"], "default_value", (*lin(ROUGE), 1)) for e in m.node_tree.nodes if e.bl_idname == "ShaderNodeMix"]; m.node_tree.nodes["Principled BSDF"].inputs["Coat Roughness"].default_value = .1; bl = matiere("blanc", "#fdeeee", .5)
    s.plaque(T, T, r=.46, mat=m, encre=bl, corps=.155); s.camera()

if __name__ == "__main__":
    a = sys.argv; dos = pathlib.Path(a[1]); dos.mkdir(parents=True, exist_ok=True); op = lambda k, d: a[a.index(k) + 1] if k in a else d; VAR = int(op("--variante", "1")); L, Ht = map(int, op("--taille", "1920x1080").split("x"))
    for n in op("--etapes", "1,2,3,4,5,6").split(","):
        d = time.time(); s = Studio(L, Ht, int(op("--rayons", "160"))); {"1": e1, "2": e2, "3": e3, "4": e4, "5": e5, "6": e6}[n](s)
        s.s.render.filepath = str((dos / f"e{n}.png").resolve()); bpy.ops.render.render(write_still=True); print(f"étape {n} : {time.time() - d:.0f} s", flush=True)
