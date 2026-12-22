# Le paysage d'ouverture (celui de la fin est dans rubans.py). Crêtes : (u, v, distance) relevés dans le cadre à l'instant t_ref ; tout le reste en découle.
def peindre(m, pal, seuils=(.34, .62, .86), k=None):
    """du vert sombre des creux au jaune des crêtes, en suivant le relief"""
    A = [lin(c)[None, None] for c in pal]; k = np.clip((.46 + .20 * m.creux + .06 * m.fin + .62 * (m.tache - .5) + .34 * (m.pli - .5) if k is None else k) + .16 * (m.grain - .5), 0, 1)[..., None]
    a, b, c = seuils; return A[0] * (1 - lisse(0, a, k)) + A[1] * lisse(0, a, k) * (1 - lisse(a, b, k)) + A[2] * lisse(a, b, k) * (1 - lisse(b, c, k)) + A[3] * lisse(b, c, k)
def fleurs(C, m, hexa, masque, densite=1.0, opaque=.85):
    """semis de touffes : le masque règle la densité, pas la transparence"""
    k = (lisse(.0, .7, masque * densite * 1.9 - .8 - .55 * m.semis) * lisse(.05, .3, masque))[..., None]; return C * (1 - opaque * k) + lin(hexa) * opaque * k * (.8 + .4 * m.grain[..., None])
def eclairer(m, C, soleil, ombre, force=1.0, amb=1.0):
    lum = m.sol * (.82 + .18 * m.fin); return C * (lin(soleil) * 2.3 * force * lum[..., None] + lin(ombre) * amb * (.62 + .34 * m.creux[..., None]))

def couleur_a(m):
    Q, d = m.quel, m.DY; n = m.tache - .5; x = np.broadcast_to(m.x, m.forme); jaune = ((Q == 1) | (Q == 2) | (Q == 0))
    k = .48 + .20 * m.creux + .05 * m.fin + .45 * n + .50 * (m.pli - .5)
    k = np.where(jaune, .92 + .45 * n + .10 * np.clip(d, -6, 0) - .42 * lisse(1.2, 5, x) * lisse(.5, 2.6, -d) , k); k = np.where((Q == 6) | (Q == 7), k - .20 + 1.1 * (m.pli - .5) - .55 * lisse(-.35, -1.2, d), k); C = peindre(m, ["#2a5f3a", "#527f2e", "#949b2a", "#b9ad2c"], k=k)
    bande = lambda i, a, z, f=.35, b=1.1: (Q == i) * lisse(a - f, a + f, d + n * b) * (1 - lisse(z - f, z + f, d + n * b))
    V = (Q == 4)[..., None]; bas = (lisse(-4.4, -1.2, x) * (1 - lisse(-1.6, -.2, d)))[..., None]; C = np.where(V, (C * .22 + lin("#2b6030") * .62) * (1 - bas) + bas * lin("#2c5a6e"), C)      # le grand versant sombre, bleu vers le bas
    C = np.where((Q == 5)[..., None], C * .45 + lin("#56713a") * .44, C); droite = lisse(.7, 2.0, x); C = np.where((Q == 5)[..., None], C * (1 - droite[..., None]) + lin("#9ba037") * droite[..., None], C)
    C = fleurs(C, m, "#6b4c9c", bande(4, -.20, .32, .16), 1.0); C = fleurs(C, m, "#5f479c", bande(4, -9, -1.5, .5) * lisse(-5, -2.5, x), .72)
    C = fleurs(C, m, "#c777a8", bande(5, -.36, .26, .2, .12) * (1 - droite), .60); C = fleurs(C, m, "#dd8f62", bande(5, -.62, -.12, .2, .15) * (1 - droite), .44); C = fleurs(C, m, "#a65aa9", bande(5, .1, .6, .2, .15) * (1 - droite), .72)
    C = fleurs(C, m, "#4d4a90", bande(5, -9, -1.0, .4) * lisse(.60, .74, m.tache), .74); C = fleurs(C, m, "#6fae9a", bande(5, -9, -.5, .3) * droite * lisse(.52, .66, m.tache), .7)
    C = fleurs(C, m, "#d06a3c", ((Q == 1) | (Q == 2)) * lisse(.60, .70, m.tache) * lisse(-4.4, -1.2, d), .85); C = fleurs(C, m, "#b8608c", bande(1, -8, -3.6, .6), .64); C = fleurs(C, m, "#6a3fa8", bande(3, -.95, .25, .2), 1.0); C = np.where((Q == 3)[..., None] & (d > .05)[..., None], C * .3 + lin("#2a5272") * .7, C)
    C = fleurs(C, m, "#cf7a5c", ((Q == 6) | (Q == 7)) * lisse(.60, .72, m.tache) * lisse(-1.0, -.3, d), .7); C = fleurs(C, m, "#5f479c", ((Q == 6) | (Q == 7)) * lisse(-.75, -1.2, d) * lisse(.42, .56, m.tache), .8)
    return eclairer(m, C, "#ffe690", "#6c90c4", .90, .95)

ciel_a = bezier_ciel([(0, ["#667c9a", "#6c84a0", "#6f87a2"]), (.15, ["#70849e", "#7088a3", "#758ca6"]), (.3, ["#7c90a5", "#8095ab", "#869ab2"]), (.55, ["#93a4b6", "#97a8ba", "#9cadbe"])])
def camera_a(t):  # t : secondes ; -3,2 → 0 pour la seconde ouverture, 0 → 9,5 pour la première
    e = np.clip(t, 0, 9) / 2.2; return (0.0, 5.2 + .34 * t, 3.6 + .40 * e ** .9, .285 + .045 * min(e, 1.6))
SCENES = {
 "a": dict(f=1.0, etendue=(34, 62), t_ref=0, plis=.22, camera=camera_a, soleil=(-.62, .42, .56), brume=420, couleur_brume=lin("#b8c0a8"), couleur=couleur_a, ciel=lambda U, V, t: ciel_a(U, V), cellules=160,
  cretes=[
   dict(pts=[(-.6, .47, 50), (.2, .47, 48), (.7, .465, 46), (1, .470, 46), (1.6, .46, 46)], avant=(4, .3), arriere=(3, .5), lisse=1, plis=.5),          # 0 lointain
   dict(pts=[(-.2, .62, 36), (.12, .47, 36), (.2, .385, 36), (.29, .352, 36), (.38, .39, 36), (.47, .50, 36), (.7, .62, 36)], avant=(3.5, .45), arriere=(3, .6), lisse=1.1, plis=.15),   # 1 dôme
   dict(pts=[(.1, .66, 24), (.3, .56, 24), (.42, .485, 24), (.58, .443, 24), (.72, .455, 24), (.82, .52, 24), (1.0, .62, 24), (1.4, .75, 24)], avant=(3.6, .42), arriere=(3, .5), lisse=.9, plis=.12),  # 2 colline centrale
   dict(pts=[(.55, .80, 17), (.7, .62, 17), (.755, .49, 18), (.80, .515, 18), (.88, .60, 17), (.95, .68, 16), (1.2, .85, 15)], avant=(1.6, .6), arriere=(1.8, .6), lisse=.45),   # 3 arête violette
   dict(pts=[(-.6, .33, 9.5), (0, .345, 9.2), (.1, .385, 9.0), (.2, .46, 8.7), (.32, .565, 8.2), (.45, .69, 7.6), (.58, .83, 6.8), (.72, .98, 6), (1.0, 1.3, 5)], avant=(2.2, .34), arriere=(1.6, .7), lisse=.7, plis=.35),  # 4 grand versant sombre
   dict(pts=[(-.6, .60, 5.2), (0, .60, 4.9), (.12, .64, 4.7), (.25, .71, 4.5), (.38, .82, 4.2), (.5, .945, 4.0), (.62, .99, 3.9), (.8, .90, 4.2), (1.0, .77, 4.8), (1.5, .6, 5.5)], avant=(1.5, .45), arriere=(1.3, .6), lisse=.5, plis=.4),  # 5 bande rose
   dict(pts=[(.35, .80, 13), (.5, .70, 13), (.62, .69, 13), (.72, .66, 13), (.8, .62, 13), (.9, .60, 13), (1.0, .57, 13), (1.4, .5, 13)], avant=(1.6, .4), arriere=(1.4, .5), lisse=.6),  # 6
   dict(pts=[(.4, .86, 9.5), (.55, .80, 9.5), (.7, .79, 9.5), (.85, .74, 9.5), (1.0, .69, 9.5), (1.4, .6, 9.5)], avant=(1.4, .4), arriere=(1.2, .5), lisse=.6),  # 7
  ]),
}
