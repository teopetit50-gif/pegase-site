"""Deux images 3D originales du film de présentation : la vallée (deux calques) et le lien en verre.
usage : OBJETS=<dossier des ciels> venv/bin/python vallee.py vallee|lien|lien-bleu|lien-clair <dossier de sortie> [--essai]
La vallée : collines à perte de vue, brume bleue au loin, fleurs bleues devant, arbres. Le lien : deux anneaux du symbole d'Omega, l'un bleu, l'autre clair.
"""
import sys, math, pathlib
import numpy as np
import bpy
from mathutils import Vector
import decor as D
from decor import fbm, G, lin, maille

def brume(m, teinte="#7cc4f7", portee=330., debut=26.):
    """Perspective aérienne : la matière se fond dans la couleur de l'air avec la distance."""
    n = m.node_tree.nodes; l = m.node_tree.links; out = n["Material Output"]; src = out.inputs["Surface"].links[0].from_socket
    cd = n.new("ShaderNodeCameraData"); a = n.new("ShaderNodeMath"); a.operation = "SUBTRACT"; a.inputs[1].default_value = debut; a.use_clamp = False
    b = n.new("ShaderNodeMath"); b.operation = "DIVIDE"; b.inputs[1].default_value = -portee; c = n.new("ShaderNodeMath"); c.operation = "EXPONENT"
    d = n.new("ShaderNodeMath"); d.operation = "SUBTRACT"; d.inputs[0].default_value = 1; d.use_clamp = True
    l.new(cd.outputs["View Distance"], a.inputs[0]); l.new(a.outputs[0], b.inputs[0]); l.new(b.outputs[0], c.inputs[0]); l.new(c.outputs[0], d.inputs[1])
    e = n.new("ShaderNodeEmission"); e.inputs[0].default_value = (*lin(teinte), 1); e.inputs[1].default_value = 1.75
    mx = n.new("ShaderNodeMixShader"); l.new(d.outputs[0], mx.inputs[0]); l.new(src, mx.inputs[1]); l.new(e.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], out.inputs["Surface"]); return m

_mat = D.matiere
D.matiere = lambda nom, rough=.75, trans=.0: brume(_mat(nom, rough, trans))

def relief(x, y):
    k = np.clip((y + 12) / 34, .12, 1.25)
    z = 8.2 * fbm(x * .034 + 7, y * .05 + 2, 2, 31) * k + 2.3 * np.sin(x * .055 + y * .085 + .6) * k + 9.5 * fbm(x * .012 + 4, y * .017, 2, 52) * np.clip((y - 30) / 120, 0, 1)
    return z + np.clip(y - 60, 0, 400) * .055 - 3.0 * G(x, y, 4, 26, 16, 22) + .12 * fbm(x * .5, y * .5, 2, 9)

def arbre(rng):
    """Un arbre rond : un tronc et quelques milliers de feuilles sur des boules, plus sombres dessous."""
    P = []; C = []; T = []; base = 0; boules = [(0, 0, 1.45, 1.0)] + [(rng.normal(0, .62), rng.normal(0, .5), 1.2 + rng.random() * .75, .5 + .32 * rng.random()) for _ in range(9)]
    for bx, by, bz, r in boules:
        n = int(2600 * r * r); v = rng.normal(size=(n, 3)); v /= np.linalg.norm(v, axis=1)[:, None]; q = np.array([bx, by, bz]) + v * r * (.78 + .26 * rng.random(n))[:, None] * [1, 1, .82]
        t = rng.normal(size=(n, 3)); t /= np.linalg.norm(t, axis=1)[:, None]; u = np.cross(v, t); s = .055 * (.7 + .8 * rng.random(n))[:, None]
        P.append(np.stack([q - t * s, q + t * s, q + u * s * 1.6], 1).reshape(-1, 3)); T.append(np.arange(n * 3).reshape(-1, 3) + base); base += n * 3
        k = np.clip((q[:, 2] - .5) / 1.9, 0, 1)[:, None]; C.append(np.repeat(lin("#1d4f2c") * (1 - k) + lin("#7fb044") * k, 3, 0) * np.repeat(.75 + .5 * rng.random(n), 3)[:, None])
    o = maille("arbre", np.concatenate(P), np.concatenate(T), np.clip(np.concatenate(C), 0, 1), D.matiere("feuilles", .7, .3))
    bpy.ops.mesh.primitive_cylinder_add(radius=.085, depth=1.1, location=(0, 0, .45)); tr = bpy.context.object; tr.data.materials.append(brume(D.uni("#3a2c20", .9))); return o, tr

def planter(s):
    rng = np.random.default_rng(12); modeles = [arbre(rng) for _ in range(4)]; H = s["relief"]; pose = 0
    for _ in range(2200):
        y = 14 + 230 * rng.random() ** 1.15; x = (rng.random() * 2 - 1) * (8 + y * .85); bosquet = float(fbm(np.array([x * .055]), np.array([y * .05]), 2, 77)[0])
        if bosquet < .16 or pose > 420: continue
        o, tr = modeles[rng.integers(4)]; e = (.62 + .8 * rng.random()) * (1 + y / 260); z = float(H(np.array([x]), np.array([y]))[0]); r = rng.random() * 6.28
        for src in (o, tr):
            c = src.copy(); bpy.context.collection.objects.link(c); c.rotation_euler = (0, 0, r); c.scale = (e,) * 3; c.location = (x, y, z + src.location.z * e - .1)
        pose += 1
    for o, tr in modeles: o.hide_render = tr.hide_render = True

D.SCENES["vallee"] = dict(relief=relief, camera=(0, -15, 10.4), vise=(0, 30, 6.6), focale=30, profondeur=330, ouverture=.95, hdri="kloofendal_48d_partly_cloudy_puresky", rot_ciel=165, expo=.25,
    herbe=["#2d6a3a", "#4d9440", "#86bb4c", "#3f8a55"], ech_couleur=.07, brins=1_700_000, tassement=2.3, herbe_jusqua=.42, haut_herbe=.2, large_herbe=.02, ref_dist=8, gros_max=20, vent=.3,
    fleurs=["#6f9df0", "#8fb6ff", "#b9d2ff"], n_fleurs=1_500_000, ech_fleurs=.06, seuil_fleurs=.0, fondu_fleurs=.42, rayons=48, taille_fleur=.03, bati=planter, soleil=(4.6, 63, 62, "#fff0d0"),
    ciel_etalonne=[(0, "#22b2ea"), (.3, "#58c8f2"), (.55, "#9fdcf5"), (.78, "#dcf1fa"), (1, "#ffffff")])

def lien(sortie, essai, garde="deux"):
    """Deux ellipses croisées, passées l'une dans l'autre, comme dans le symbole. Verre épais, fond transparent."""
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; tc = n.new("ShaderNodeTexCoord"); se = n.new("ShaderNodeSeparateXYZ"); ra = n.new("ShaderNodeValToRGB"); l.new(tc.outputs["Generated"], se.inputs[0]); l.new(se.outputs[0], ra.inputs[0]); l.new(ra.outputs[0], n["Background"].inputs[0])
    for i, (q, h) in enumerate([(0, "#ffffff"), (1, "#eaf3ff"), (.42, "#8db9ff"), (.6, "#ffffff")]): e = ra.color_ramp.elements[i] if i < 2 else ra.color_ramp.elements.new(q); e.position = q; e.color = (*lin(h), 1)
    def verre(teinte, dens, base):
        m = bpy.data.materials.new("verre"); m.use_nodes = True; n = m.node_tree.nodes; b = n["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(base), 1); b.inputs["Roughness"].default_value = .025; b.inputs["IOR"].default_value = 1.42; b.inputs["Transmission Weight"].default_value = 1
        v = n.new("ShaderNodeVolumeAbsorption"); v.inputs["Color"].default_value = (*lin(teinte), 1); v.inputs["Density"].default_value = dens; m.node_tree.links.new(v.outputs[0], n["Material Output"].inputs["Volume"]); return m
    def anneau(a, b, ep, mat, rz, ry, loc):
        N, M = 220, 48; t = np.linspace(0, 2 * np.pi, N, endpoint=False); u = np.linspace(0, 2 * np.pi, M, endpoint=False); c = np.c_[a * np.cos(t), b * np.sin(t), 0 * t]; tg = np.c_[-a * np.sin(t), b * np.cos(t), 0 * t]; tg /= np.linalg.norm(tg, axis=1)[:, None]; no = np.c_[tg[:, 1], -tg[:, 0], 0 * t]
        p = (c[:, None] + ep * (np.cos(u)[None, :, None] * no[:, None] + np.sin(u)[None, :, None] * np.array([0, 0, 1.]))).reshape(-1, 3); i = np.arange(N * M).reshape(N, M); f = np.stack([i, np.roll(i, -1, 0), np.roll(np.roll(i, -1, 0), -1, 1), np.roll(i, -1, 1)], -1).reshape(-1, 4)
        o = maille("anneau", p, f, np.ones((len(p), 3)), mat); o.data.polygons.foreach_set("use_smooth", np.ones(len(f), bool)); o.rotation_mode = "ZYX"; o.rotation_euler = (math.radians(ry), 0, math.radians(rz)); o.location = loc
    if garde != "clair": anneau(1.5, .8, .235, verre("#2f7bff", .9, "#8fbcff"), 45, 24, (.62, .5, 0))
    if garde != "bleu": anneau(1.5, .8, .235, verre("#b9cbe0", .5, "#ffffff"), 45, -24, (-.62, -.5, 0))
    for (x, y, z, sx, sy, f, c) in [(-4, 3, 5, 5, 1.4, 420, "#ffffff"), (5, -2, 4, 1.2, 5, 300, "#dbe9ff"), (0, 6, 1, 7, 1, 260, "#ffffff"), (-6, -4, 2, 1, 5, 200, "#9cc2ff")]:
        L = bpy.data.lights.new("a", "AREA"); L.shape = "RECTANGLE"; L.size = sx; L.size_y = sy; L.energy = f; L.color = lin(c); o = bpy.data.objects.new("a", L); o.location = (x, y, z); o.rotation_euler = (-Vector((x, y, z))).to_track_quat("-Z", "Y").to_euler(); bpy.context.collection.objects.link(o)
    c = bpy.data.cameras.new("c"); c.lens = 70; co = bpy.data.objects.new("c", c); bpy.context.collection.objects.link(co); co.location = (0, -2.2, 11.4); co.rotation_euler = (-co.location).to_track_quat("-Z", "Y").to_euler(); sc.camera = co
    sc.render.engine = "CYCLES"; sc.cycles.samples = 48 if essai else 220; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 16; sc.cycles.transmission_bounces = 14; sc.render.film_transparent = True; sc.cycles.film_transparent_glass = False
    sc.render.resolution_x = sc.render.resolution_y = 360 if essai else 1100; sc.view_settings.view_transform = "Standard"; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    pathlib.Path(sortie).mkdir(parents=True, exist_ok=True); sc.render.filepath = str(pathlib.Path(sortie) / ("lien.png" if garde == "deux" else f"lien-{garde}.png")); bpy.ops.render.render(write_still=True)

if __name__ == "__main__":
    e = "--essai" in sys.argv; lien(sys.argv[2], e, sys.argv[1][5:] or "deux") if sys.argv[1].startswith("lien") else D.rendre("vallee", sys.argv[2], e)
