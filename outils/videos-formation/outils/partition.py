"""partition.py : la partition du film, calée sur ses instants (secondes). Écrit son/film.json pour son.py."""
import json
T = dict(recul=3.7, play=5.75, r=[6.6, 8.75, 10.9, 13.05], mur=15.2, plonge=18.2, exo=18.95, part=23.3, ouvre=27.7, mur2=30.3, fin=33.9); FIN = 38.4
ev = []; e = lambda t, ty, **k: ev.append(dict(img=round(t * 30, 2), type=ty, **k))
voyage = lambda t, d, v=.8: e(t + d * .5, "souffle", d=round(d * 1.05, 2), vol=round(v * .34, 2))   # discret : la musique porte, le souffle accompagne
for t, n in ((.3, 5), (2.25, 5), (4.45, 5), (6.85, 5), (15.9, 5), (18.9, 7), (23.95, 6), (26.4, 8), (31.0, 9)): e(t, "rouleau", n=n, d=n * .058, vol=.55)   # les mots se posent
voyage(T["recul"], 1.0); e(T["play"], "clic"); e(T["play"] + .08, "pop", vol=.7)
for t in T["r"]: voyage(t, .75, .7)
L = lambda t0, dep, v, x: t0 + .4 + (x - dep) / v                                                                                                        # heure locale d'une vidéo -> heure du film
r = T["r"]
for x in (1.95, ): e(L(r[0], 1.6, 1.4, x), "coche", vol=.7)
e(L(r[0], 1.6, 1.4, 3.25), "clic"); e(L(r[0], 1.6, 1.4, 3.6), "coche")
e(L(r[1], 1.75, 1.4, 1.8), "clic", vol=.8)
for i in range(3): e(L(r[1], 1.75, 1.4, 2.5 + i * .42), "pop", vol=.7)
e(L(r[1], 1.75, 1.4, 3.95), "coche")
e(L(r[2], 1.5, 1.65, 1.7), "frappe", n=2, pas=2, vol=.8); e(L(r[2], 1.5, 1.65, 2.3), "rouleau", n=8, d=.36, vol=.9); e(L(r[2], 1.5, 1.65, 4.05), "clic")
e(L(r[3], 2.0, 1.75, 2.05), "clic", vol=.7); e(L(r[3], 2.0, 1.75, 2.8), "souffle", d=.6, vol=.22); e(L(r[3], 2.0, 1.75, 4.3), "clic"); e(L(r[3], 2.0, 1.75, 4.55), "coche")
voyage(T["mur"], 1.05, 1.0); e(T["mur"] + .72, "impact", vol=.55); e(T["mur"] + .75, "cloche", vol=.6)
voyage(T["plonge"], .95, 1.0)
for x in (1.25, 1.75, 2.25): e(T["exo"] + x / 1.15, "clic", vol=.75)
e(T["exo"] + 3.4 / 1.15, "clic"); e(T["exo"] + 3.65 / 1.15, "coche")
voyage(T["part"], .95, .9); e(T["part"] + .8, "impact", vol=.3)                                                                                           # les relances s'arrêtent à la porte
e(T["ouvre"], "clic"); e(T["ouvre"] + .02, "cloche", vol=.8); e(T["ouvre"] + .75, "souffle", d=.9, vol=.45)
for i in range(3): e(T["ouvre"] + 1.05 + i * .13, "coche", vol=.9)
voyage(T["mur2"], 1.05, 1.0)
for i in range(8): e(T["mur2"] + .95 + i * .075, "coche", vol=.34)
e(T["fin"] + .62, "montee", d=1.0, vol=.6); voyage(T["fin"], 1.0, 1.0); e(T["fin"] + .7, "impact", vol=.75); e(T["fin"] + .95, "cloche", vol=1)
S = lambda a, b, n, ar, ba, bt: dict(de=a, a=b, nappe=n, arpege=ar, basse=ba, batterie=bt)
sections = [S(0, 3.9, .55, .14, 0, 0), S(3.9, 6.9, .5, .3, .3, 0), S(6.9, 15.4, .46, .46, .58, .32), S(15.4, 18.4, .62, .4, .5, .18), S(18.4, 23.5, .46, .46, .56, .3), S(23.5, 27.7, .6, .1, .08, 0), S(27.7, 34.3, .58, .5, .66, .46), S(34.3, FIN, .78, .26, 0, 0)]
accords = [["D2", "A2", "F#3", "C#4", "E4"], ["B1", "F#2", "D3", "A3", "D4"], ["G1", "D3", "F#3", "B3", "D4"], ["A1", "E3", "A3", "D4", "E4"]]
json.dump(dict(duree=FIN, ips=30, bpm=112, graine=11, fondu_fin=.9, accords=accords, sections=sections, evenements=sorted(ev, key=lambda x: x["img"])), open("son/film.json", "w"), indent=1)
print(len(ev), "évènements")
