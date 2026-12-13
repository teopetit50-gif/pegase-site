"""Contrôle « rien d'inventé » (06/12/2026, règle de Teo : ne jamais créer ses propres designs).
Usage : python3 controle-espace2.py <Ecran.tsx> [<feuille-propre.css> ...]
1) chaque classe de l'écran doit exister dans une feuille d'espace2 (origin/main, components/espace2/**.css),
   sauf les classes eq-* de placement ;
2) une feuille propre (eq-*.css) ne porte que du placement : aucune couleur, police, bordure, rayon, fond ni ombre,
   hors remise à zéro d'un <button> (border:0, background:none, font:inherit, color:inherit), et hors restitution :
   une déclaration identique, mot pour mot, à celle qu'espace2 donne à la même classe (la remise à zéro d'une page
   copiée, comme .v2 .lin :where(button), efface parfois le style d'origine d'une brique ; on le redit tel quel)."""
import re, subprocess, sys
R = "/Users/teopetit/Desktop/all in /PEGASE/pegase-site"
fichiers = subprocess.run(["git", "-C", R, "ls-tree", "-r", "--name-only", "origin/main"], capture_output=True, text=True).stdout.split()
css = "".join(subprocess.run(["git", "-C", R, "show", "origin/main:" + f], capture_output=True, text=True).stdout for f in fichiers if "espace2" in f and f.endswith(".css"))
connues = set(re.findall(r"\.(-?[_a-zA-Z][\w-]*)", css))
remise = re.compile(r"^(border:\s*0|border:\s*none|background:\s*(none|transparent)|font:\s*inherit|font-family:\s*inherit|color:\s*inherit|font-size:\s*inherit|font-weight:\s*inherit)$")
visuel = re.compile(r"^(color|background(-color)?|border(-[a-z]+)?|font(-size|-weight)?|border-radius|box-shadow|letter-spacing|line-height|text-decoration[-a-z]*)\s*:")
norme = lambda d: re.sub(r"\s+", " ", d.strip()).lower()
def classes_finales(sel):
    """les classes du dernier élément de chaque sélecteur (« .a .b:hover, .c > .d » → b, d)"""
    vues = set()
    for part in sel.split(","):
        bouts = re.split(r"[\s>+~]+", part.strip())
        if bouts and bouts[-1]:
            vues |= set(re.findall(r"\.(-?[_a-zA-Z][\w-]*)", bouts[-1]))
    return vues
origine = {}
for sel, bloc in re.findall(r"([^{}]+)\{([^{}]*)\}", re.sub(r"/\*.*?\*/", "", css, flags=re.S)):
    for k in classes_finales(sel):
        origine.setdefault(k, set()).update(norme(d) for d in bloc.split(";") if d.strip())
mauvais = 0
for chemin in sys.argv[1:]:
    texte = open(chemin, encoding="utf-8").read()
    if chemin.endswith(".tsx") or chemin.endswith(".jsx"):
        jetons = set()
        for m in re.finditer(r'className=(?:"([^"]*)"|\{`([^`]*)`\}|\{"([^"]*)"\})', texte):
            s = re.sub(r"\$\{[^}]*\}", " ", m.group(1) or m.group(2) or m.group(3) or "")
            jetons |= set(s.split())
        inconnues = sorted(t for t in jetons if not t.startswith("eq-") and t not in connues)
        print(f"{chemin} : {len(jetons)} classes, {len(inconnues)} absentes d'espace2 {' '.join(inconnues)}")
        mauvais += len(inconnues)
    else:
        corps = re.sub(r"/\*.*?\*/", "", texte, flags=re.S)
        for sel, bloc in re.findall(r"([^{}]+)\{([^{}]*)\}", corps):
            for decl in (d.strip() for d in bloc.split(";")):
                rendu = any(norme(decl) in origine.get(k, ()) for k in classes_finales(sel) if not k.startswith("eq-"))
                if decl and visuel.match(decl) and not remise.match(decl) and not rendu:
                    print(f"{chemin} : visuel inventé  {' '.join(sel.split())[:90]} {{ {decl} }}")
                    mauvais += 1
print("RIEN D'INVENTÉ" if mauvais == 0 else f"{mauvais} écart(s) à reprendre depuis une page d'espace2")
