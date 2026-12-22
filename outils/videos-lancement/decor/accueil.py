"""Le décor du film « demandes clients » : la butte du décor « calme », un petit bureau d'accueil vide et son téléphone rouge.
usage : venv/bin/python accueil.py <dossier de sortie> [--essai]      rend accueil-sol.png et accueil-ciel.png
Avant : python3 polyhaven.py modele small_wooden_table_01 objets ; idem painted_wooden_chair_01 ; ciel kloofendal_48d_partly_cloudy_puresky objets 4k.
"""
import sys, math
import numpy as np
import bpy
import decor as D

def telephone(p, e=1.):
    """Un téléphone à cadran, modelé : socle galbé, fourche, combiné, cadran."""
    r = D.uni("#d8261a", .28); s = D.uni("#7d120b", .4); b = D.uni("#f3efe6", .4)
    def loft(prof, larg, mat):  # une section arrondie extrudée le long de y
        N = 28; P = []; F = []
        for i, (y, z0, z1, w) in enumerate(prof):
            for k in range(N):
                t = 2 * math.pi * k / N; c, q = math.cos(t), math.sin(t); n = 3.4
                P.append((w * math.copysign(abs(c) ** (2 / n), c), y, (z0 + z1) / 2 + (z1 - z0) / 2 * math.copysign(abs(q) ** (2 / n), q)))
        m = len(prof)
        for i in range(m - 1):
            for k in range(N): F.append((i * N + k, i * N + (k + 1) % N, (i + 1) * N + (k + 1) % N, (i + 1) * N + k))
        F += [tuple(range(N))[::-1], tuple((m - 1) * N + k for k in range(N))]
        me = bpy.data.meshes.new("loft"); me.from_pydata(P, [], F); me.update(); [setattr(f, "use_smooth", True) for f in me.polygons]; me.materials.append(mat)
        o = bpy.data.objects.new("loft", me); bpy.context.collection.objects.link(o); o.parent = p; return o
    loft([(-.115, 0, .02, .1), (-.11, 0, .035, .105), (-.05, 0, .075, .105), (.02, 0, .115, .09), (.075, 0, .125, .085), (.1, 0, .11, .085), (.105, 0, .09, .08)], 0, r)
    for x in (-.055, .055): D.boite(x, .035, .13, .022, .05, .035, s, parent=p, arr=.006)
    bpy.ops.mesh.primitive_cylinder_add(radius=.052, depth=.012, location=(0, -.045, .085), rotation=(math.radians(40), 0, 0), vertices=48); o = bpy.context.object; o.data.materials.append(b); o.parent = p
    bpy.ops.mesh.primitive_cylinder_add(radius=.022, depth=.018, location=(0, -.046, .087), rotation=(math.radians(40), 0, 0), vertices=32); o = bpy.context.object; o.data.materials.append(r); o.parent = p
    # le combiné : une poignée en arc et deux écouteurs
    cu = bpy.data.curves.new("c", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = .0165; cu.bevel_resolution = 6; sp = cu.splines.new("BEZIER"); sp.bezier_points.add(2)
    for q, (x, z, h) in zip(sp.bezier_points, [(-.115, .158, .03), (0, .19, .06), (.115, .158, .03)]): q.co = (x, .035, z); q.handle_left = (x - h, .035, z - (.012 if x < 0 else -.012 if x > 0 else 0)); q.handle_right = (x + h, .035, z + (.012 if x < 0 else -.012 if x > 0 else 0))
    o = bpy.data.objects.new("poignee", cu); o.data.materials.append(r); bpy.context.collection.objects.link(o); o.parent = p
    for x in (-.115, .115):
        bpy.ops.mesh.primitive_cylinder_add(radius=.034, depth=.045, location=(x, .035, .145), vertices=40); o = bpy.context.object; o.data.materials.append(r); o.parent = p; m = o.modifiers.new("a", "BEVEL"); m.width = .012; m.segments = 4; m.limit_method = "ANGLE"; bpy.ops.object.shade_smooth()

def bati(s):
    H = s["relief"]; T = s["table"]; C = s["chaise"]; D.poser(T[0], T[1], T[2], H, *T[3:]); D.poser(C[0], C[1], C[2], H, *C[3:])
    dg = bpy.context.evaluated_depsgraph_get(); ok, loc, *_ = bpy.context.scene.ray_cast(dg, (T[1] + s["tel"][0], T[2] + s["tel"][1], 9), (0, 0, -1)); print("plateau", ok, tuple(round(v, 3) for v in loc))
    telephone(D.groupe(loc[0], loc[1], loc[2], s["tel"][2], s["tel"][3]))

D.SCENES["accueil"] = dict(D.SCENES["calme"], bati=bati, table=("small_wooden_table_01", .3, -1.2, 14, 1.28, -.03), chaise=("painted_wooden_chair_01", 1.62, -1.15, -50, 1.28, -.05), tel=(-.05, 0, 24, 1.5), rayons=110, vise=(-.2, 0, 5.95), camera=(-.2, -13, 3.3), soleil=(4.4, 60, 32, "#ffe2b8"))
if __name__ == "__main__": D.rendre("accueil", sys.argv[1], "--essai" in sys.argv)
