"""Objets 3D originaux du film « Un seul stock » : le symbole d'Omega en vinyle blanc et les tuiles d'icônes.
usage : venv/bin/python volumes.py <dossier de contours.py> <sortie> symbole:<pose>|tuile:<icone>:<couleur>:<pose> … [--essai]     pose : rx,ry,rz en degrés
"""
import sys, json, math, pathlib
import numpy as np
import bpy
from mathutils import Vector
from decor import lin
src, sortie = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); essai = "--essai" in sys.argv; sortie.mkdir(parents=True, exist_ok=True)

def vide():
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (*lin("#f6f7f9"), 1); w.node_tree.nodes["Background"].inputs[1].default_value = .3; return sc
def matiere(nom, c, rough=.42, sss=0., vernis=0.):
    m = bpy.data.materials.new(nom); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(c), 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Radius"].default_value = (.12, .08, .08); b.inputs["Coat Weight"].default_value = vernis; b.inputs["Coat Roughness"].default_value = .12; return m
def lumiere(x, y, z, sx, sy, force, c):
    L = bpy.data.lights.new("a", "AREA"); L.shape = "RECTANGLE"; L.size = sx; L.size_y = sy; L.energy = force; L.color = lin(c); o = bpy.data.objects.new("a", L); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (-Vector((x, y, z))).to_track_quat("-Z", "Y").to_euler()
def rendu(sc, chemin, taille, champ, objets, pose):
    piv = bpy.data.objects.new("pivot", None); bpy.context.collection.objects.link(piv)
    for o in objets: o.parent = piv
    piv.rotation_euler = tuple(math.radians(float(v)) for v in pose.split(","))
    c = bpy.data.cameras.new("c"); c.lens = 85; co = bpy.data.objects.new("c", c); bpy.context.collection.objects.link(co); co.location = (0, 0, champ * 85 / 36); sc.camera = co
    sc.render.engine = "CYCLES"; sc.cycles.samples = 32 if essai else 160; sc.cycles.use_denoising = True; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = taille // 3 if essai else taille
    sc.view_settings.view_transform = "Standard"; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"; sc.render.filepath = str(chemin); bpy.ops.render.render(write_still=True)

def symbole(pose, k):
    sc = vide(); d = np.load(src / "symbole.npz"); me = bpy.data.meshes.new("s"); me.from_pydata(d["co"].tolist(), [], d["f"].tolist()); me.update(); me.polygons.foreach_set("use_smooth", np.ones(len(d["f"]), bool)); me.materials.append(matiere("vinyle", "#fbfbfc", .38, .12, .25)); o = bpy.data.objects.new("s", me); bpy.context.collection.objects.link(o)
    lumiere(-2.2, 3.4, 4.2, 2.2, 1.6, 120, "#ffffff"); lumiere(3.6, .4, 1.6, 1, 3.4, 44, "#cbd1da"); lumiere(-3.8, -1.2, .8, 1, 3.4, 40, "#ccd3dc"); lumiere(0, -4, 1.4, 4, 1, 26, "#dbe0e6"); lumiere(.6, 1.2, -4, 4, 4, 90, "#b1bbc8")
    rendu(sc, sortie / f"symbole-{k}.png", 1500, 2.5, [o], pose)

def tuile(icone, couleur, pose, k):
    sc = vide(); cu = bpy.data.curves.new("t", "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"; r, s = .5, .86; pts = [(sx * (s - r) + r * math.cos(a), sy * (s - r) + r * math.sin(a)) for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for a in np.radians(np.linspace(a0, a0 + 90, 20))]
    sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1); sp.points.foreach_set("co", np.array([(x, y, 0, 1) for x, y in pts], "f4").ravel()); sp.use_cyclic_u = True; cu.extrude = .1; cu.bevel_depth = .14; cu.bevel_resolution = 10; cu.materials.append(matiere("blanc", "#fcfcfd", .3, .1, .5)); t = bpy.data.objects.new("t", cu); bpy.context.collection.objects.link(t)
    ic = bpy.data.curves.new("i", "CURVE"); ic.dimensions = "2D"; ic.fill_mode = "BOTH"; e = 1.12 / 24
    for p in json.load(open(src / "icones.json"))[icone]:
        for bord in [p["ext"], *p["int"]]:
            sp = ic.splines.new("POLY"); sp.points.add(len(bord) - 1); sp.points.foreach_set("co", np.array([((x - 12) * e, (12 - y) * e, 0, 1) for x, y in bord], "f4").ravel()); sp.use_cyclic_u = True
    ic.extrude = .035; ic.bevel_depth = .012; ic.bevel_resolution = 4; ic.materials.append(matiere("icone", couleur, .3, 0, .4)); i = bpy.data.objects.new("i", ic); i.location.z = .255; bpy.context.collection.objects.link(i)
    lumiere(-2, 3.2, 4, 2.4, 1.6, 104, "#ffffff"); lumiere(3.4, 0, 2, 1, 3, 30, "#d5dae2"); lumiere(-3.4, -1.4, 1.4, 1, 3, 34, "#d6dbe2"); lumiere(0, -3.6, 1.6, 3, 1, 20, "#e3e7ec")
    rendu(sc, sortie / f"tuile-{k}.png", 560, 2.5, [t, i], pose)

for n, a in enumerate(x for x in sys.argv[3:] if not x.startswith("--")):
    p = a.split(":"); symbole(p[1], p[2] if len(p) > 2 else n) if p[0] == "symbole" else tuile(p[1], p[2], p[3], p[1])
