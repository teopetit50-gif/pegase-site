#!/usr/bin/env python3
"""Le phare de la vidéo 4, modelé et éclairé : une tour blanche sur un îlot de roche, au soir ou au matin, sur fond transparent.
usage : venv/bin/python phare4.py <soir|jour> <sortie.png> [échantillons]
Cadre : 30 m de large (centre = la tour), de -1,5 m à 21 m de haut, 44 px par mètre. La lanterne est à 15,5 m. Vu de 104 m, œil à 3,9 m, comme dans le film."""
import sys, math, bpy
from mathutils import Vector, noise
heure, sortie = sys.argv[1], sys.argv[2]; spp = int(sys.argv[3]) if len(sys.argv) > 3 else 160; soir = heure == "soir"
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; H = 15.5
lin = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (1, 3, 5)) + (1,)

def matiere(nom, couleur, rug=.7, relief=0, ech=8, taches=None, emis=0):
    m = bpy.data.materials.new(nom); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n["Principled BSDF"]; b.inputs["Base Color"].default_value = lin(couleur); b.inputs["Roughness"].default_value = rug
    if emis: b.inputs["Emission Color"].default_value = lin(couleur); b.inputs["Emission Strength"].default_value = emis
    co = n.new("ShaderNodeTexCoord")
    if taches:
        t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = taches[1]; t.inputs["Detail"].default_value = 8; t.inputs["Roughness"].default_value = .62
        mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = taches[2]; l.new(co.outputs["Object"], mp.inputs[0]); l.new(mp.outputs[0], t.inputs["Vector"])
        r = n.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .36; r.color_ramp.elements[1].position = .66; r.color_ramp.elements[0].color = lin(taches[0]); r.color_ramp.elements[1].color = lin(couleur); l.new(t.outputs["Fac"], r.inputs[0]); l.new(r.outputs[0], b.inputs["Base Color"]); m["rampe"] = r.name
    if relief:
        t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = ech; t.inputs["Detail"].default_value = 10; t.inputs["Roughness"].default_value = .68; l.new(co.outputs["Object"], t.inputs["Vector"])
        bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = relief; bp.inputs["Distance"].default_value = .12; l.new(t.outputs["Fac"], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    return m
BLANC = matiere("chaux", "#f4f0e8", .62, .22, 5, ("#d9d1c4", 1.5, (1, 1, .16)))
FER = matiere("fer", "#38424a", .42); TOIT = matiere("ardoise", "#55606a", .6, .3, 12); PIERRE = matiere("pierre", "#b9b1a6", .85, .5, 6, ("#8f877d", 3, (1, 1, 1)))
VITRE = matiere("vitre", "#ffd9a0" if soir else "#4a5a68", .2, emis=2.6 if soir else 0); PORTE = matiere("porte", "#3f5c66", .5)
LENTILLE = matiere("lentille", "#ffe6bd" if soir else "#c9d6de", .12, emis=14 if soir else 0)

def pose(o, m, lisse=True):
    o.data.materials.clear(); o.data.materials.append(m)
    if lisse: [setattr(p, "use_smooth", True) for p in o.data.polygons]
    return o
def tour(profil, m, n=96, lisse=True):
    """Solide de révolution : profil = [(rayon, z), …]."""
    v, f = [], []
    for r, z in profil: v += [(r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z) for k in range(n)]
    for i in range(len(profil) - 1): f += [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for k in range(n)]
    me = bpy.data.meshes.new("t"); me.from_pydata(v, [], f); o = bpy.data.objects.new("t", me); S.collection.objects.link(o); pose(o, m, lisse)
    if lisse: e = o.modifiers.new("a", "EDGE_SPLIT"); e.split_angle = math.radians(34)
    return o
def boite(x, y, z, a, b, c, m, biseau=.02, rz=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z), rotation=(0, 0, rz)); o = bpy.context.object; o.scale = (a, b, c); bpy.ops.object.transform_apply(location=False, rotation=False)
    w = o.modifiers.new("b", "BEVEL"); w.width = biseau; w.segments = 2; return pose(o, m, False)
def barre(a, b, r, m):
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, vertices=12, location=(a + b) / 2); o = bpy.context.object; o.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); return pose(o, m)
def anneau(R, r, z, m):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=96, minor_segments=8, location=(0, 0, z)); return pose(bpy.context.object, m)

# --- l'îlot : une dalle de roche fendue, basse sur l'eau
SOL = 1.75
def sol(x, y):
    d = math.sqrt((x / (12.2 if x > 0 else 10.6)) ** 2 + (y / 5.4) ** 2); bord = noise.fractal(Vector((x * .16, y * .16, 3)), .9, 2.1, 5) * .30
    f = max(0., 1 - (d + bord) ** 2.0); h = 2.75 * f ** 1.05 - .42
    q = Vector((x * .34 + y * .10, y * .5, 7)); strates = noise.ridged_multi_fractal(q, .9, 2.2, 6, 1., 2.); fente = noise.voronoi(Vector((x * .42, y * .55, 1)))[0]; cr = min(1, max(0, (fente[1] - fente[0]) * 3.2))
    h += (.30 * (strates - 1.1) - .34 * (1 - cr) + .10 * noise.fractal(Vector((x * 2.1, y * 2.1, 9)), .8, 2.1, 5)) * min(1, f * 2.6 + .15)
    m = math.floor(h / .34) * .34; h = h * .35 + (m + .34 * min(1, max(0, (h - m) / .34 * 3 - 1))) * .65     # marches usées
    for a, b, R, t in ((-12.6, -1.5, 1.1, .5), (12.9, -.6, .8, .42), (11.6, -3.2, 1.0, .5)):     # deux ou trois têtes de roche au large
        e = math.hypot((x - a) / 1.5, y - b) / R + noise.fractal(Vector((x * .9, y * .9, 4)), .9, 2.1, 4) * .35; h = max(h, t * (1 - e * e) * 1.3)
    c = math.hypot(x + .5, y * 1.1); k = min(1, max(0, (c - 2.5) / 1.5)); k = k * k * (3 - 2 * k); return (SOL - .12) * (1 - k) + h * k
P = .055; NX, NY = int(28 / P), int(12.6 / P); v = [(-14 + i * P, -6.3 + j * P, sol(-14 + i * P, -6.3 + j * P)) for j in range(NY + 1) for i in range(NX + 1)]
f = [(j * (NX + 1) + i, j * (NX + 1) + i + 1, (j + 1) * (NX + 1) + i + 1, (j + 1) * (NX + 1) + i) for j in range(NY) for i in range(NX) if max(v[j * (NX + 1) + i][2], v[(j + 1) * (NX + 1) + i + 1][2]) > -.25]
me = bpy.data.meshes.new("roche"); me.from_pydata(v, [], f); roche = bpy.data.objects.new("roche", me); S.collection.objects.link(roche)
M = matiere("roche", "#a3968a", .88, .9, 3.2, ("#6e6259", 1.1, (1, 1, 1.6))); n, l = M.node_tree.nodes, M.node_tree.links; b = n["Principled BSDF"]; r = n[M["rampe"]]
g = n.new("ShaderNodeNewGeometry"); x = n.new("ShaderNodeSeparateXYZ"); l.new(g.outputs["Position"], x.inputs[0]); mr = n.new("ShaderNodeMapRange"); mr.inputs[1].default_value = .12; mr.inputs[2].default_value = .62; l.new(x.outputs["Z"], mr.inputs[0])
mix = n.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.inputs[6].default_value = lin("#3f3834"); l.new(mr.outputs[0], mix.inputs[0]); l.new(r.outputs[0], mix.inputs[7]); l.new(mix.outputs[2], b.inputs["Base Color"]); rr = n.new("ShaderNodeMapRange"); rr.inputs[3].default_value = .28; rr.inputs[4].default_value = .9; l.new(mr.outputs[0], rr.inputs[0]); l.new(rr.outputs[0], b.inputs["Roughness"]); pose(roche, M, False)
bpy.ops.mesh.primitive_plane_add(size=300, location=(0, 0, 0)); bpy.context.object.is_holdout = True; bpy.context.object.visible_diffuse = bpy.context.object.visible_glossy = bpy.context.object.visible_shadow = False     # la ligne d’eau

# --- la tour
tour([(0, SOL - .3), (1.75, SOL - .3), (1.75, SOL + .28), (1.66, SOL + .34), (0, SOL + .34)], PIERRE)
haut = H - 1.42; prof = [(1.30, SOL + .3)] + [(.70 + .60 * (1 - t) ** 1.45, SOL + .3 + t * (haut - .5 - SOL - .3)) for t in [k / 40 for k in range(1, 41)]] + [(.74, haut - .42), (.86, haut - .2), (1.0, haut - .02), (1.0, haut)]
tour(prof, BLANC); tour([(0, haut), (1.24, haut), (1.27, haut + .03), (1.27, haut + .15), (1.22, haut + .18), (0, haut + .18)], PIERRE)
for z, e in ((haut + .62, .022), (haut + 1.06, .03)): anneau(1.17, e, z, FER)
for k in range(18): a = 2 * math.pi * k / 18; barre((1.17 * math.cos(a), 1.17 * math.sin(a), haut + .15), (1.17 * math.cos(a), 1.17 * math.sin(a), haut + 1.06), .019, FER)
tour([(.66, haut + .15), (.66, haut + .72), (.72, haut + .74), (.72, haut + .80), (0, haut + .80)], BLANC)
zb, zh = haut + .8, H + .78
for k in range(10): a = 2 * math.pi * (k + .5) / 10; barre((.62 * math.cos(a), .62 * math.sin(a), zb), (.62 * math.cos(a), .62 * math.sin(a), zh), .022, FER)
for z in (zb + (zh - zb) * .5,): anneau(.62, .016, z, FER)
tour([(.12, zb), (.12, H - .34), (.22, H - .30), (.27, H), (.22, H + .30), (.10, H + .36), (0, H + .36)], LENTILLE)
tour([(0, zh - .04), (.74, zh - .04), (.80, zh), (.80, zh + .06), (.70, zh + .14), (.62, zh + .32), (.46, zh + .56), (.26, zh + .74), (.12, zh + .82), (.09, zh + .94), (.13, zh + 1.02), (.09, zh + 1.12), (0, zh + 1.14)], FER)
barre((0, 0, zh + 1.1), (0, 0, zh + 2.1), .02, FER)
# fenêtres : embrasure, vitre en retrait, appui de pierre
for z, a in ((SOL + 3.7, -.20), (SOL + 7.1, .16), (SOL + 10.2, -.12)):
    t = (z - SOL - .3) / (haut - .5 - SOL - .3); R = .70 + .60 * (1 - t) ** 1.45; X, Y = R * math.sin(a), -R * math.cos(a)
    boite(X, Y + .06, z, .40, .16, .82, PIERRE, .03, a); boite(X * 1.01, Y - .02, z + .01, .25, .06, .64, VITRE, .01, a); boite(X * 1.01, Y - .045, z + .01, .022, .03, .64, FER, 0, a); boite(X * 1.01, Y - .045, z + .04, .25, .03, .022, FER, 0, a); boite(X * 1.03, Y - .03, z - .45, .52, .22, .07, PIERRE, .015, a)
# la maison du gardien, accolée
mx, mz = 2.75, SOL - .05; boite(mx, .1, mz + 1.05, 3.1, 2.5, 2.1, BLANC, .03)
for s in (-1, 1):
    o = boite(mx, .1 + s * .68, mz + 2.62, 3.4, 1.74, .09, TOIT, .01); o.rotation_euler = (-s * math.radians(38), 0, 0)
me = bpy.data.meshes.new("pignon"); me.from_pydata([(x, y, z) for x in (mx - 1.55, mx + 1.55) for y, z in ((-1.15, mz + 2.08), (1.35, mz + 2.08), (.1, mz + 3.08))], [], [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2)]); o = bpy.data.objects.new("p", me); S.collection.objects.link(o); pose(o, BLANC, False)
boite(mx + .95, .1, mz + 3.2, .42, .5, 1.0, PIERRE, .03)
boite(mx - .55, -1.17, mz + .86, .66, .08, 1.62, PORTE, .015); boite(mx + .62, -1.16, mz + 1.18, .74, .1, .84, PIERRE, .02); boite(mx + .62, -1.2, mz + 1.18, .58, .06, .68, VITRE, .01); boite(mx + .62, -1.225, mz + 1.18, .025, .04, .68, FER, 0); boite(mx + .62, -1.225, mz + 1.2, .58, .04, .025, FER, 0)

# --- la lumière : le soleil est bas, à gauche, un peu derrière ; le ciel remplit les ombres
W = bpy.data.worlds.new("ciel"); S.world = W; W.use_nodes = True; n, l = W.node_tree.nodes, W.node_tree.links; co = n.new("ShaderNodeTexCoord"); sx = n.new("ShaderNodeSeparateXYZ"); l.new(co.outputs["Generated"], sx.inputs[0]); r = n.new("ShaderNodeValToRGB"); l.new(sx.outputs["Z"], r.inputs[0]); e = r.color_ramp.elements
pts = [(0., "#c79c94"), (.02, "#ffcfa4"), (.22, "#f0c2b6"), (.55, "#b9b0c6")] if soir else [(0., "#b4c6dc"), (.02, "#fff2e0"), (.22, "#dfe8f4"), (.55, "#a9c6ea")]
e[0].position, e[0].color = pts[0][0], lin(pts[0][1]); e[1].position, e[1].color = pts[1][0], lin(pts[1][1])
for q, c in pts[2:]: k = e.new(q); k.color = lin(c)
l.new(r.outputs[0], n["Background"].inputs["Color"]); n["Background"].inputs["Strength"].default_value = .78 if soir else .92
L = bpy.data.lights.new("soleil", "SUN"); L.energy = 4.2 if soir else 3.3; L.color = lin("#ffc48c" if soir else "#fff0da")[:3]; L.angle = math.radians(2.4); o = bpy.data.objects.new("soleil", L); S.collection.objects.link(o); az, el = math.radians(-98 if soir else -122), math.radians(9 if soir else 28)
o.rotation_euler = (-Vector((math.sin(az) * math.cos(el), math.cos(az) * math.cos(el), math.sin(el)))).to_track_quat("-Z", "Y").to_euler()

D = 104; larg, bas, haute = 30., -1.5, 22.5; C = bpy.data.cameras.new("c"); cam = bpy.data.objects.new("c", C); S.collection.objects.link(cam); S.camera = cam; cam.location = (0, -D, 3.9); cam.rotation_euler = (math.radians(90), 0, 0); C.sensor_width = 36; C.lens = 36 * D / larg; C.clip_end = 400; C.shift_y = (bas + haute / 2 - 3.9) / larg
S.render.engine = "CYCLES"; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.render.film_transparent = True; S.render.resolution_x = int(larg * 44); S.render.resolution_y = int(haute * 44); S.view_settings.view_transform = "Standard"; S.render.image_settings.file_format = "PNG"; S.render.image_settings.color_mode = "RGBA"; S.render.filepath = sortie; bpy.ops.render.render(write_still=True)
