"""Verse des traductions numérotées dans le dictionnaire.

Usage : python3 -I outils/en/fusionner.py liste.json traductions.txt
- liste.json : la liste des textes (dans l'ordre de a-traduire.json) ;
- traductions.txt : une ligne par texte, « N<TAB>traduction », ou « N<TAB>= »
  pour garder le texte tel quel (nom propre, identifiant).
"""
import json, sys, os
ici = os.path.dirname(os.path.abspath(__file__))
liste = json.load(open(sys.argv[1]))
dico_p, ident_p = os.path.join(ici, "fr-en.json"), os.path.join(ici, "identiques.json")
dico, ident = json.load(open(dico_p)), json.load(open(ident_p))
n = 0
for ligne in open(sys.argv[2], encoding="utf-8"):
    ligne = ligne.rstrip("\n")
    if not ligne.strip() or "\t" not in ligne:
        continue
    num, en = ligne.split("\t", 1)
    fr = liste[int(num)]
    if en == "=":
        if fr not in ident:
            ident.append(fr)
    else:
        dico[fr] = en
    n += 1
json.dump(dico, open(dico_p, "w"), ensure_ascii=False, indent=1)
json.dump(ident, open(ident_p, "w"), ensure_ascii=False, indent=1)
print(n, "traductions versées")
