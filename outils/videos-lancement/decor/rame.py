"""Le bureau de la vidéo 3 : un carnet dans la lumière du soir, des rames qui tombent dessus, un mur de papier, le même bureau au matin.
Chaque verbe est imprimé sur la tranche de sa rame, en 3D : la lumière et le grain du papier le traversent.

usage : venv/bin/python rame.py <soir|matin|mur|tuile> <dossier> <image,image...> [--essai] [--rayons n] [--div n]
  soir  : fond | e0..e4 (bureau avec 0 à 4 rames posées) | r1..r4 (la rame seule, à sa place)
  matin : fond | e0
  mur   : fond | e5 (toutes les couches) | e6 (avec la tuile) | e7 (la tuile, sans les feuilles posées) | r1..r5 (une couche seule, de bas en haut) | r6 (la tuile seule)
Avant : installer.sh ; polyhaven.py matiere walnut_veneer / painted_plaster_wall / herringbone_parquet, ciel belfast_sunset_puresky et kloppenheim_06_puresky, modele pachira_aquatica_01.
La police objets/titre.ttf est tirée de kit/public/polices/Inter.woff2 (graisse 600).
"""
import sys, math, pathlib, time
import numpy as np, bpy
from mathutils import Vector
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import bureau as B
from bureau import lin, uni, boite, texture, tasse, ASSETS, ICI
TOP = B.TOP

def encre(mot, w, h, k, corps=.056, teinte="#0b0908"):
    """matière de la tranche : couleur de chaque feuille, multipliée par le mot imprimé face caméra"""
    from PIL import Image, ImageDraw, ImageFont
    L = 2400; H = int(L * h / w); im = Image.new("L", (L, H), 255); g = ImageDraw.Draw(im); F = ImageFont.truetype(str(ASSETS / "titre.ttf"), int(corps / w * L))
    x = 0; larg = sum(g.textlength(c, font=F) * .955 for c in mot); x = (L - larg) / 2; bas = int(H * .5 + corps / w * L * .36)
    for c in mot: g.text((x, bas), c, fill=0, font=F, anchor="ls"); x += g.textlength(c, font=F) * .955
    d = ASSETS / "pages"; d.mkdir(exist_ok=True, parents=True); im.save(d / f"mot{k}.png")
    m = B.par_sommet(f"rame{k}"); n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]; src = b.inputs["Base Color"].links[0].from_socket
    tc = n.new("ShaderNodeTexCoord"); sp = n.new("ShaderNodeSeparateXYZ"); l.new(tc.outputs["Object"], sp.inputs[0]); cb = n.new("ShaderNodeCombineXYZ")
    for ax, (a, o) in (("X", (1 / w, .5)), ("Z", (1 / h, 0))):
        q = n.new("ShaderNodeMath"); q.operation = "MULTIPLY_ADD"; q.inputs[1].default_value = a; q.inputs[2].default_value = o; l.new(sp.outputs[ax], q.inputs[0]); l.new(q.outputs[0], cb.inputs["X" if ax == "X" else "Y"])
    i = n.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(str(d / f"mot{k}.png")); i.extension = "EXTEND"; i.image.colorspace_settings.name = "Non-Color"; l.new(cb.outputs[0], i.inputs[0])
    # seulement la face avant (normale vers -y), encre à 93 %, un peu mangée par le papier
    ge = n.new("ShaderNodeNewGeometry"); sn = n.new("ShaderNodeSeparateXYZ"); l.new(ge.outputs["Normal"], sn.inputs[0]); lt = n.new("ShaderNodeMath"); lt.operation = "LESS_THAN"; lt.inputs[1].default_value = -.6; l.new(sn.outputs["Y"], lt.inputs[0])
    inv = n.new("ShaderNodeMath"); inv.operation = "SUBTRACT"; inv.inputs[0].default_value = 1; l.new(i.outputs[0], inv.inputs[1]); no = n.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 900; mr = n.new("ShaderNodeMapRange"); mr.inputs[1].default_value = .3; mr.inputs[2].default_value = .55; mr.inputs[3].default_value = .93; mr.inputs[4].default_value = 1; l.new(tc.outputs["Object"], no.inputs["Vector"]); l.new(no.outputs[0], mr.inputs[0])
    a1 = n.new("ShaderNodeMath"); a1.operation = "MULTIPLY"; l.new(inv.outputs[0], a1.inputs[0]); l.new(lt.outputs[0], a1.inputs[1]); a2 = n.new("ShaderNodeMath"); a2.operation = "MULTIPLY"; l.new(a1.outputs[0], a2.inputs[0]); l.new(mr.outputs[0], a2.inputs[1])
    mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; l.new(a2.outputs[0], mx.inputs[0]); l.new(src, mx.inputs[6]); mx.inputs[7].default_value = (*lin(teinte), 1); l.new(mx.outputs[2], b.inputs["Base Color"]); return m

def rame(x, y, z, haut, w, h, rot, graine, mat, desordre=.7, chemises=.0, onglets=False, fin=1.0, clair=.84):
    """une rame : des feuilles par petites liasses, tranches un peu décalées. Rend (objet, hauteur)"""
    r = np.random.default_rng(graine); co = []; fa = []; cl = []; zz = 0; b = 0; dx = dy = 0; an = 0
    chem = [lin(c) for c in ("#c9a15a", "#b4452f", "#5d6b78", "#d8c08a")]
    while zz < haut:
        dx += r.normal(0, .00035) * desordre; dy += r.normal(0, .00035) * desordre; an += r.normal(0, .0012) * desordre; dx *= .96; dy *= .96; an *= .97
        e = r.uniform(.0004, .0017) * fin; t = r.uniform(clair, .99) if fin > .5 else r.uniform(.80, 1.0) * (.93 + .07 * math.sin(zz * 900)); c = np.array([1, .985, .955]) * lin("#f7f4ec") * t; W, H_ = w, h; u, v, q = r.normal(0, .0011) * desordre, r.normal(0, .0011) * desordre, r.normal(0, .004) * desordre
        if r.random() < chemises: c = chem[r.integers(4)]; W, H_ = w * 1.03, h * 1.03; e = .0011
        elif r.random() < .05: q *= 4; u *= 5; v *= 3.5
        elif r.random() < .05: c = lin("#ecdfbd") * t
        ca, sa = math.cos(an + q), math.sin(an + q); P = np.array([[-W, -H_, 0], [W, -H_, 0], [W, H_, 0], [-W, H_, 0], [-W, -H_, e], [W, -H_, e], [W, H_, e], [-W, H_, e]]) * [.5, .5, 1]
        P[:, 2] += r.random(8) * .0003 * desordre; Q = np.c_[P[:, 0] * ca - P[:, 1] * sa + dx + u, P[:, 0] * sa + P[:, 1] * ca + dy + v, P[:, 2] + zz]
        co.append(Q); fa.append(np.array([[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) + b); cl.append(np.repeat(np.array(c)[None], 8, 0)); b += 8; zz += e + r.uniform(.00005, .00035) * min(1, fin * 1.3)
    co = np.concatenate(co); fa = np.concatenate(fa); cl = np.concatenate(cl); me = bpy.data.meshes.new("rame"); me.from_pydata(co.tolist(), [], fa.tolist()); at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); at.data.foreach_set("color", np.c_[cl, np.ones(len(cl))].astype(np.float32).ravel()); me.materials.append(mat)
    o = bpy.data.objects.new("rame", me); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (0, 0, math.radians(rot)); B.range_(o); return o, zz

def page_carnet(nom, lignes):
    """une double page réglée, avec quelques lignes à la main"""
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new("RGB", (2000, 1400), (250, 246, 236)); g = ImageDraw.Draw(im)
    for y in range(190, 1330, 62): g.line((90, y, 930, y), fill=(214, 210, 200), width=2); g.line((1070, y, 1910, y), fill=(214, 210, 200), width=2)
    main = ASSETS / "main.ttf"
    if main.exists():
        # à l'encre foncée, le trait appuyé, les lettres étirées en hauteur : la page est toujours vue de biais
        F = ImageFont.truetype(str(main), 252); ET = 1.42
        for (x, y, t) in lignes: q = Image.new("L", (1000, 420), 0); ImageDraw.Draw(q).text((20, 270), t, fill=255, font=F, anchor="ls", stroke_width=4); q = q.resize((1000, int(420 * ET)), Image.LANCZOS); im.paste((9, 11, 30), (x - 20, y - int(270 * ET)), q)
    p = ASSETS / "pages" / f"{nom}.png"; p.parent.mkdir(exist_ok=True); im.save(p); m = bpy.data.materials.new(nom); m.use_nodes = True; n = m.node_tree.nodes; i = n.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(str(p)); m.node_tree.links.new(i.outputs[0], n["Principled BSDF"].inputs["Base Color"]); n["Principled BSDF"].inputs["Roughness"].default_value = .75; return m

def carnet(x, y, z, rot, mat, w=.30, h=.21, couv="#7a1c1c", bord=.008, tranche="#ece6d6"):
    """carnet ouvert : couverture rouge sombre, deux blocs de pages bombés, signet"""
    g = bpy.data.objects.new("carnet", None); bpy.context.collection.objects.link(g); boite(0, 0, 0, w + bord, h + bord, .0035, uni(couv, .5), parent=g, arr=.0015)
    nx, ny = 81, 6; X = np.linspace(-1, 1, nx); b = np.abs(X); Z = .004 + .0125 * (np.clip(b / .16, 0, 1) ** .55) * (1 - .32 * b ** 1.6); Y = np.linspace(-.5, .5, ny); co = [(X[i] * w / 2, v * h, Z[i]) for v in Y for i in range(nx)]
    f = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]; me = bpy.data.meshes.new("pages"); me.from_pydata(co, [], f); uv = me.uv_layers.new()
    for lo in me.loops: a = co[lo.vertex_index]; uv.data[lo.index].uv = (a[0] / w + .5, a[1] / h + .5)
    for p in me.polygons: p.use_smooth = True
    me.materials.append(mat); o = bpy.data.objects.new("pages", me); bpy.context.collection.objects.link(o); o.parent = g; B.range_(o)
    # tranches : une vingtaine de feuilles par côté
    tr = uni(tranche, .85)
    for s in (-1, 1):
        n2 = 11
        for k in range(n2):
            t = (k + .5) / n2; me2 = bpy.data.meshes.new("t"); q = [(X[i] * w / 2 * (1 - .0012 * k / n2 * 4), v * (h - .0008 * (k % 3)), .0035 + (Z[i] - .0036) * t) for v in (-.5, .5) for i in range(nx) if X[i] * s >= 0]; m_ = len(q) // 2; me2.from_pydata(q, [], [(i, i + 1, m_ + i + 1, m_ + i) for i in range(m_ - 1)]); me2.materials.append(tr); o2 = bpy.data.objects.new("t", me2); bpy.context.collection.objects.link(o2); o2.parent = g; B.range_(o2)
    boite(.004, -h * .5 - .012, .001, .006, .05, .0006, uni("#c22a22", .5), rot=(0, 0, 7), parent=g, arr=0); g.location = (x, y, z); g.rotation_euler = (0, 0, math.radians(rot)); return g

def stylo(x, y, z, rot, lg=.142, fut="#141417"):
    g = bpy.data.objects.new("stylo", None); bpy.context.collection.objects.link(g); prof = [(0, 0), (.0008, .001), (.0032, .014), (.0042, .022), (.0046, .05), (.0046, .092), (.0049, .0925), (.0049, .137), (.0040, .142), (0, .1425)]; n = 32; co = [(p[1] - lg / 2, p[0] * math.cos(a), p[0] * math.sin(a)) for p in prof for a in np.linspace(0, 2 * math.pi, n, endpoint=False)]; mats = [uni("#c9a86a", .22, metal=1)] * 3 + [uni(fut, .18)] * 3 + [uni("#c9a86a", .22, metal=1)] + [uni(fut, .18)] * 2
    for i in range(len(prof) - 1):
        me = bpy.data.meshes.new("s"); me.from_pydata(co[i * n:(i + 2) * n], [], [(j, (j + 1) % n, n + (j + 1) % n, n + j) for j in range(n)]); me.materials.append(mats[i])
        for p in me.polygons: p.use_smooth = True
        o = bpy.data.objects.new("s", me); bpy.context.collection.objects.link(o); o.parent = g; B.range_(o)
    boite(.044, 0, .0046, .036, .0026, .0011, uni("#c9a86a", .22, metal=1), parent=g, arr=.0004); g.location = (x, y, z + .005); g.rotation_euler = (0, 0, math.radians(rot)); return g

# écran du portable, coins dans le monde : l'interface s'y pose ensuite en CSS (matrix3d)
PORTABLE = (0, .235, 0)
def piece(s):
    B.COURANT[0] = "fond"; mur = texture("painted_plaster_wall", .55, teinte=lin("#d9cbb6") * 1.15, rough=.9, relief=.3, rot=(90, 0, 0)); sol = texture("herringbone_parquet", .8, teinte=(.8, .68, .58), relief=.5, brillant=.25); noir = uni("#2a2522", .5); noyer = texture("walnut_veneer", 1.1, teinte=(.95, .8, .68), rough=.42, relief=.3, rot=(0, 90, 90))
    boite(0, .5, -.05, 14, 9, .05, sol, arr=0); Y = 2.7; F = (-.62, 2.9, .72, 2.9)
    boite(F[0] - 2.5, Y + .1, 0, 5, .2, 3.4, mur, arr=0); boite(F[1] + 2, Y + .1, 0, 4, .2, 3.4, mur, arr=0); boite((F[0] + F[1]) / 2, Y + .1, 0, F[1] - F[0], .2, F[2], mur, arr=0)
    for x in np.linspace(F[0], F[1], 4): boite(x, Y + .03, F[2], .05, .07, F[3] - F[2], noir, arr=0)
    boite((F[0] + F[1]) / 2, Y - .06, F[2] - .04, F[1] - F[0] + .16, .26, .04, noyer, arr=.006)
    # à gauche, des étagères de classeurs, fondues dans le flou
    for z in (.62, 1.02, 1.42, 1.82): boite(-1.75, Y - .2, z, 1.9, .34, .03, noyer, arr=0)
    r = np.random.default_rng(4); cols = ["#2b2c33", "#8a2a1f", "#35475a", "#cdbfa2", "#4a474b", "#a4452f", "#b89b66"]
    for z in (.65, 1.05, 1.45):
        x = -2.62
        while x < -.86:
            if r.random() < .16: x += .06 + r.random() * .16; continue
            boite(x, Y - .2, z, .072, .27, .3, uni(cols[r.integers(7)], .6), arr=0); boite(x, Y - .337, z + .14, .05, .002, .11, uni("#eee9df", .8), arr=0); x += .079
    B.modele("pachira_aquatica_01", -.62, Y - .62, .0, 0, 1.05, garder=["pachira_aquatica_01_bark_c", "pachira_aquatica_01_leaves_c"], origine=(2.05, .1, 0))
    # la ville, très loin : la profondeur de champ n'en garde que des masses
    rr = np.random.default_rng(12); plans = [[], [], []]
    for k in range(40): x = -34 + k * 2.6 + rr.normal(0, .8); hh = rr.choice([rr.uniform(-3, 1.5), rr.uniform(1, 5)], p=[.65, .35]); y = rr.uniform(34, 80); plans[min(2, int((y - 34) / 16))].append((x, y, (hh - 12) / 2, rr.uniform(3, 6), 4, 12 + hh))
    me = bpy.data.meshes.new("ciel"); me.from_pydata([(-160, 140, -40), (160, 140, -40), (160, 140, 110), (-160, 140, 110)], [], [(0, 1, 2, 3)]); m = bpy.data.materials.new("ciel"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; tc = n.new("ShaderNodeTexCoord"); sp = n.new("ShaderNodeSeparateXYZ"); mr = n.new("ShaderNodeMapRange"); mr.inputs[1].default_value = -14; mr.inputs[2].default_value = 62; ra = n.new("ShaderNodeValToRGB"); em = n.new("ShaderNodeEmission"); em.inputs[1].default_value = s["ciel_lum"]
    for i, (pos, h) in enumerate(s["ciel"]):
        e = ra.color_ramp.elements[i] if i < 2 else ra.color_ramp.elements.new(pos); e.position = pos; e.color = (*lin(h), 1)
    l.new(tc.outputs["Object"], sp.inputs[0]); l.new(sp.outputs[2], mr.inputs[0]); l.new(mr.outputs[0], ra.inputs[0]); l.new(ra.outputs[0], em.inputs[0]); l.new(em.outputs[0], n["Material Output"].inputs[0]); me.materials.append(m); o = bpy.data.objects.new("ciel", me); bpy.context.collection.objects.link(o); o.visible_diffuse = o.visible_shadow = False; B.range_(o)
    for c, v in zip(s["ville"], plans): B.lot([(x, y, z - 6, l, d, h) for x, y, z, l, d, h in v], uni(c, 1, lum=s["ville_lum"]))

def plateau(s):
    B.COURANT[0] = "plan"; noyer = texture("walnut_veneer", 1.25, teinte=s["bois"], rough=.38, relief=.25, rot=(0, 0, 90), brillant=.2); boite(0, .02, TOP - .03, 2.3, 1.04, .03, noyer, arr=.006); boite(0, .1, .0, 1.9, .8, TOP - .04, uni("#3a332e", .7), arr=0)


def portable(s):
    B.portable(PORTABLE[0], PORTABLE[1], TOP, PORTABLE[2], ecran=1)
    for o in bpy.data.objects:      # l'écran : éteint et brillant le soir ; au matin, un gris clair que l'interface recouvrira
        for m in (o.material_slots if o.type == "MESH" else []):
            if m.material and m.material.name.startswith("#cfe0ff"): m.material = uni(s["ecran"], .22 if s["ecran_lum"] == 0 else .6, lum=s["ecran_lum"])

def soir(s):
    piece(s); plateau(s); portable(s); carnet(0, -.075, TOP, -3, page_carnet("carnet-soir", [])); stylo(.085, -.10, TOP + .0145, 62); tasse(.285, .03, TOP, rot=-35); z = TOP
    for k, (m, h, dx, dy, r) in enumerate([("Ressaisir.", .074, .004, -.075, -1.6), ("Vérifier.", .076, -.007, -.079, 2.1), ("Répondre.", .072, .008, -.073, -2.6), ("Classer.", .075, -.003, -.078, 1.3)]):
        B.COURANT[0] = f"r{k + 1}"; o, zz = rame(dx, dy, z, h, .297, .21, r, 40 + k, encre(m, .297, .076, k)); z += zz

def matin(s):
    piece(s); plateau(s); portable(s); carnet(-.02, -.085, TOP, -5, page_carnet("carnet-matin", [(74, 430, "Conseiller."), (92, 830, "Vendre."), (80, 1230, "Décider.")])); stylo(.155, -.115, TOP + .001, 74); tasse(.285, .03, TOP, rot=-35)

def tuile(x, y, z, c=.062, e=.011, incl=-7):
    """la tuile du logo, en émail : elle a une épaisseur, un arrondi, un reflet"""
    from PIL import Image
    im = Image.open(ICI.parent / "kit" / "public" / "logo" / "omega-blanc.png").convert("RGBA"); L = 1200; k = int(L * .60); q = im.crop(im.getbbox()); ec = k / max(q.size); q = q.resize((int(q.width * ec), int(q.height * ec)), Image.LANCZOS); f = Image.new("L", (L, L), 0); f.paste(q.getchannel("A"), ((L - q.width) // 2, (L - q.height) // 2)); p = ASSETS / "pages" / "symbole.png"; f.save(p)
    m = bpy.data.materials.new("email"); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]; tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Location"].default_value = (.5, .5, 0); mp.inputs["Scale"].default_value = (1 / c, 1 / c, 1); i = n.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(str(p)); i.image.colorspace_settings.name = "Non-Color"; i.extension = "CLIP"
    ge = n.new("ShaderNodeSeparateXYZ"); l.new(tc.outputs["Object"], ge.inputs[0]); av = n.new("ShaderNodeMath"); av.operation = "GREATER_THAN"; av.inputs[1].default_value = e * .49; l.new(ge.outputs["Z"], av.inputs[0]); mu = n.new("ShaderNodeMath"); mu.operation = "MULTIPLY"
    l.new(tc.outputs["Object"], mp.inputs[0]); l.new(mp.outputs[0], i.inputs[0]); l.new(i.outputs[0], mu.inputs[0]); l.new(av.outputs[0], mu.inputs[1]); mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; l.new(mu.outputs[0], mx.inputs[0]); mx.inputs[6].default_value = (.46, .0035, .0004, 1); mx.inputs[7].default_value = (.86, .84, .82, 1); l.new(mx.outputs[2], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .42; b.inputs["Specular IOR Level"].default_value = .3; b.inputs["Coat Weight"].default_value = .18; b.inputs["Coat Roughness"].default_value = .1
    n_ = 14; ra = c * .235; pts = [((c / 2 - ra) * sx + ra * math.cos(a0 + a), (c / 2 - ra) * sy + ra * math.sin(a0 + a)) for sx, sy, a0 in ((1, 1, 0), (-1, 1, math.pi / 2), (-1, -1, math.pi), (1, -1, 1.5 * math.pi)) for a in np.linspace(0, math.pi / 2, n_)]; N = len(pts)
    me = bpy.data.meshes.new("tuile"); me.from_pydata([(u, v, -e / 2) for u, v in pts] + [(u, v, e / 2) for u, v in pts], [], [tuple(range(N - 1, -1, -1)), tuple(range(N, 2 * N))] + [(j, (j + 1) % N, N + (j + 1) % N, N + j) for j in range(N)]); me.materials.append(m); o = bpy.data.objects.new("tuile", me); bpy.context.collection.objects.link(o); bv = o.modifiers.new("b", "BEVEL"); bv.width = e * .22; bv.segments = 4; bv.limit_method = "ANGLE"; bv.angle_limit = math.radians(50)
    for q in me.polygons: q.use_smooth = True
    a = math.radians(90 + incl); o.rotation_euler = (a, 0, 0); o.location = (x, y, z + c / 2 * math.cos(math.radians(incl)) + e / 2 * abs(math.sin(math.radians(incl)))); return B.range_(o)

# les feuilles posées en haut de la pile : (x, y, rotation, page). La première est la facture. feuilles.py les fait partir d'ici.
DEPART = [(.02, .02, 6, "facture"), (-.135, -.05, 0, 0), (.14, -.03, 9, 1), (-.09, .07, -14, 2), (.10, .08, 12, 3), (-.15, .06, 22, 0), (.155, .05, -20, 1), (.0, .10, 4, 2), (-.05, .02, -8, 3), (.06, .03, 10, 0), (-.12, .0, 14, 1), (.13, .01, -12, 2)]
hauteur = lambda i: .0006 + .0003 * (len(DEPART) - i)
def posees(z):
    """les mêmes feuilles, encore à plat"""
    B.COURANT[0] = "f5"
    for i, (x, y, r, p) in enumerate(DEPART):
        n = f"page-{p}"; m = bpy.data.materials.get(n) or bpy.data.materials.new(n)
        if not m.use_nodes or "img" not in m.node_tree.nodes: m.use_nodes = True; g = m.node_tree.nodes.new("ShaderNodeTexImage"); g.name = "img"; g.image = bpy.data.images.load(str(ASSETS / "pages" / ("facture.png" if p == "facture" else f"page{p}.png"))); b = m.node_tree.nodes["Principled BSDF"]; m.node_tree.links.new(g.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .72; b.inputs["Specular IOR Level"].default_value = .25
        me = bpy.data.meshes.new("posee"); me.from_pydata([(-.105, -.1485, 0), (.105, -.1485, 0), (.105, .1485, 0), (-.105, .1485, 0)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new()
        for l, c in zip(me.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[l.index].uv = c
        me.materials.append(m); o = bpy.data.objects.new("posee", me); bpy.context.collection.objects.link(o); o.location = (x, y, z + hauteur(i)); o.rotation_euler = (0, 0, math.radians(r)); B.range_(o)

def mur(s):
    piece(s); plateau(s); z = TOP; p = B.par_sommet("papier-mur")
    for k in range(5): B.COURANT[0] = f"r{k + 1}"; o, zz = rame([.0, -.006, .005, -.004, .003][k], -.02, z, .0445, .43, .30, [.6, -.9, .7, -.5, .8][k], 70 + k, p, desordre=.62, chemises=.0022, fin=.27); z += zz
    s["sommet"] = z; posees(z); B.COURANT[0] = "r6"; tuile(0, -.075, z + .0045)

VUES = {
    "soir": dict(f=soir, camera=(0, -1.36, TOP + .235), focale=49, taille=(2560, 1600), horizon=.36, point=1.2, diaph=2.6, diaph_fond=.75, hdri="belfast_sunset_puresky", rot_ciel=110, force_ciel=.6, montants=[(-.46, 0, .05, 3), (.40, 0, .05, 3), (0, .62, 3, .06), (-1.0, 0, .05, 3), (1.0, 0, .3, 3)], soleil=(10, (.88, .36, -.27), "#ffae70"), ville=("#8f6a66", "#b3867a", "#cf9f86"), ville_lum=.7, ciel=[(0, "#ffcf7e"), (.62, "#f0a27e"), (.22, "#ffb35c"), (1, "#8f94bd")], ciel_lum=1.7, bois=(.58, .47, .38), ecran="#0c0d11", ecran_lum=0, expo=.12),
    "matin": dict(f=matin, camera=(0, -1.36, TOP + .235), focale=49, taille=(2560, 1600), horizon=.36, point=1.42, diaph=4, diaph_fond=.75, hdri="kloppenheim_06_puresky", rot_ciel=200, force_ciel=1.1, montants=[(-.30, 0, .05, 3), (.42, 0, .05, 3), (0, .46, 3, .06), (-1.0, 0, .06, 3), (1.1, 0, .06, 3)], soleil=(13, (-.82, .36, -.44), "#ffe6c2"), ville=("#a9b2bb", "#bcc5cc", "#cfd6da"), ville_lum=1.7, ciel=[(0, "#f6f3ea"), (.62, "#bfdaf0"), (.22, "#eef5f7"), (1, "#8fbbe2")], ciel_lum=2.3, bois=(.86, .66, .52), ecran="#e9edf2", ecran_lum=.7, expo=.42),
    "mur": dict(f=mur, camera=(0, -.62, TOP + .0445 * 5 + .075), focale=54, taille=(2160, 2386), horizon=.158, point=.47, diaph=5.6, diaph_fond=.5, hdri="belfast_sunset_puresky", rot_ciel=110, force_ciel=.6, montants=[(-.46, 0, .05, 3), (.40, 0, .05, 3), (0, .62, 3, .06), (-1.0, 0, .05, 3), (1.0, 0, .3, 3)], soleil=(10, (.88, .36, -.27), "#ffae70"), ville=("#8f6a66", "#b3867a", "#cf9f86"), ville_lum=.7, ciel=[(0, "#ffcf7e"), (.62, "#f0a27e"), (.22, "#ffb35c"), (1, "#8f94bd")], ciel_lum=1.7, bois=(.58, .47, .38), ecran="#0c0d11", ecran_lum=0, expo=.12),
}

def scene(vue, essai=False, div=None, rayons=None):
    s = VUES[vue]; bpy.ops.wm.read_factory_settings(use_empty=True); B.CACHE.clear(); sc = bpy.context.scene; B.PAPIER = B.par_sommet("papier")
    w = bpy.data.worlds.new("monde"); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; e = n.new("ShaderNodeTexEnvironment"); e.image = bpy.data.images.load(str(ASSETS / f"{s['hdri']}.hdr")); tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(s["rot_ciel"])); l.new(tc.outputs["Generated"], mp.inputs[0]); l.new(mp.outputs[0], e.inputs[0]); l.new(e.outputs[0], n["Background"].inputs[0]); n["Background"].inputs[1].default_value = s["force_ciel"]
    L = bpy.data.lights.new("soleil", "SUN"); L.energy = s["soleil"][0]; L.angle = math.radians(1.1); L.color = lin(s["soleil"][2]); o = bpy.data.objects.new("soleil", L); o.rotation_euler = Vector(s["soleil"][1]).to_track_quat("-Z", "Y").to_euler(); bpy.context.collection.objects.link(o)
    # montants d'une fenêtre hors champ : ils coupent le soleil et posent des bandes d'ombre sur le plateau
    d_ = Vector(s["soleil"][1]).normalized(); lat = d_.cross(Vector((0, 0, 1))).normalized(); hau = lat.cross(d_); ce = Vector((0, 0, TOP + .1)) - d_ * 2.4; B.COURANT[0] = "gobo"
    for u, v, lu, lv in s["montants"]:
        q = [ce + lat * (u + a * lu / 2) + hau * (v + b * lv / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; me = bpy.data.meshes.new("gobo"); me.from_pydata([tuple(x) for x in q], [], [(0, 1, 2, 3)]); g = bpy.data.objects.new("gobo", me); bpy.context.collection.objects.link(g); B.range_(g); g.visible_diffuse = g.visible_glossy = g.visible_camera = False
    s["f"](s); c = bpy.data.cameras.new("cam"); c.lens = s["focale"]; c.sensor_width = 36; c.sensor_fit = "HORIZONTAL"; co = bpy.data.objects.new("cam", c); bpy.context.collection.objects.link(co); co.location = s["camera"]; co.rotation_euler = (math.pi / 2, 0, 0); sc.camera = co
    W, H = s["taille"]; c.shift_y = -(.5 - s["horizon"]) * H / W; c.dof.use_dof = True; c.dof.focus_distance = s["point"]; c.dof.aperture_fstop = s["diaph"]; c.clip_end = 500
    d = div or (4 if essai else 1); sc.render.resolution_x = int(W / d); sc.render.resolution_y = int(H / d); sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = rayons or (32 if essai else 64); sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .05 if essai else .02; sc.cycles.use_denoising = True; sc.cycles.denoiser = "OPENIMAGEDENOISE"; sc.cycles.max_bounces = 6; sc.cycles.sample_clamp_indirect = 6; sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = s.get("look", "AgX - Medium High Contrast"); sc.view_settings.exposure = s["expo"]; sc.render.image_settings.file_format = "PNG"; return s, sc, c

def rendre(vue, sortie, images, essai=False, div=None, rayons=None):
    t0 = time.time(); s, sc, c = scene(vue, essai, div, rayons); sortie = pathlib.Path(sortie); sortie.mkdir(parents=True, exist_ok=True)
    for q in images:
        nb = 0 if q == "fond" else int(q[1:]) if vue == "soir" else (0 if vue == "matin" else 6 if q in ("e6", "e7", "r6") else 5)
        for o in bpy.data.objects:
            if o.type != "MESH": continue
            k = o.get("calque", "fond"); r = int(k[1:]) if k[0] == "r" and k[1:].isdigit() else 0
            o.hide_render = r > nb or (k == "f5" and q not in ("e5", "e6", "r5")); o.visible_camera = k != "gobo" and (q == "tout" or (k == "fond" if q == "fond" else k == q or (q == "r5" and k == "f5") if q[0] == "r" else k in ("plan", "f5") or 0 < r <= nb))
        c.dof.aperture_fstop = s["diaph_fond"] if q == "fond" else s["diaph"]; tr = q not in ("fond", "tout"); sc.render.film_transparent = tr; sc.render.image_settings.color_mode = "RGBA" if tr else "RGB"
        dd = (div or (4 if essai else 1)) * (2 if q == "fond" and not essai else 1); sc.render.resolution_x = int(s["taille"][0] / dd); sc.render.resolution_y = int(s["taille"][1] / dd)
        sc.render.filepath = str(sortie / f"{vue}-{q}.png"); bpy.ops.render.render(write_still=True); print(vue, q, round(time.time() - t0), "s", flush=True)

if __name__ == "__main__":
    a = sys.argv; opt = lambda n, d=None: a[a.index(n) + 1] if n in a else d
    rendre(a[1], a[2], a[3].split(","), "--essai" in a, float(opt("--div", 0)) or None, int(opt("--rayons", 0)) or None)
