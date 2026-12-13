#!/usr/bin/env python3
"""Recopie, sans les retoucher, les règles CSS de la fenêtre d'app de l'accueil.

Source : components/accueil-sx/sx.css (la feuille de l'image de référence).
Sortie : app-equipe/styles/omega.css.

Rien n'est réécrit : chaque règle gardée sort telle qu'elle est dans la source,
dans le même ordre, avec ses @media et son @layer. On ne garde que les
sélecteurs qui dessinent la fenêtre (sb-*) et les quelques platform-* dont elle
se sert (barre d'outils, puce de statut, avatars). Si l'image change sur
l'accueil, relancer ce script : `npm run styles`.
"""
import re
from pathlib import Path

ICI = Path(__file__).resolve().parent
SOURCE = ICI.parent.parent / "components" / "accueil-sx" / "sx.css"
SORTIE = ICI.parent / "styles" / "omega.css"

GARDE = re.compile(
    r"\.sb-(app|topbar|window-controls|traffic|history|sidebar|workspace|search|nav|entity-dot|user|record|"
    r"breadcrumb|block|upcoming|icon-tile|when|cards|card\b|doc|terms|total|activity-head|timeline)"
    r"|\.platform-(app\b|panel-header|payroll-tools|tool-divider|ask-ai|status|header-avatars|header-pill)"
    r"|data-slot=.?avatar"
    # règle générale de l'accueil qui touche aussi les boutons et avatars de la fenêtre
    r"|:where\(a,button,input,select,textarea,label,summary,\[data-slot\]\)"
)
# Familles de l'accueil qui ne servent pas dans l'app (autres illustrations de la page).
ECARTE = re.compile(r"platform-(onboarding|leave-|agent-note|question|requester|payroll(?!-tools)|panel:has)|:not\(\.sb-app\)")


def blocs(texte):
    """Découpe en (en-tête, corps) au premier niveau d'accolades."""
    sortie, i, n = [], 0, len(texte)
    while i < n:
        j = texte.find("{", i)
        if j < 0:
            break
        profondeur, k = 1, j + 1
        while k < n and profondeur:
            profondeur += texte[k] == "{"
            profondeur -= texte[k] == "}"
            k += 1
        sortie.append((texte[i:j].strip(), texte[j + 1 : k - 1].strip()))
        i = k
    return sortie


def selecteurs(entete):
    """Découpe une liste de sélecteurs sur ses virgules de premier niveau."""
    sortie, profondeur, courant = [], 0, ""
    for c in entete:
        profondeur += c in "(["
        profondeur -= c in ")]"
        if c == "," and profondeur == 0:
            sortie.append(courant.strip())
            courant = ""
        else:
            courant += c
    if courant.strip():
        sortie.append(courant.strip())
    return sortie


def extraire(liste, contexte, regles):
    for entete, corps in liste:
        if entete.startswith(("@media", "@supports", "@layer")):
            extraire(blocs(corps), contexte + [entete], regles)
        elif not entete.startswith("@"):
            gardes = [s for s in selecteurs(entete) if GARDE.search(s) and not ECARTE.search(s)]
            if gardes:
                regles.append((contexte, gardes, corps))


def main():
    source = re.sub(r"/\*.*?\*/", "", SOURCE.read_text(encoding="utf-8"), flags=re.S)
    regles = []
    extraire(blocs(source), [], regles)
    lignes = [
        "/* GÉNÉRÉ par outils/extraire-css.py — ne pas modifier à la main.",
        "   Les règles de la fenêtre d'app de l'accueil d'omegaai.fr, recopiées telles",
        "   quelles depuis components/accueil-sx/sx.css (%d règles)." % len(regles),
        "   Ce que l'app ajoute ou change est dans app.css, jamais ici. */",
        "",
    ]
    for contexte, gardes, corps in regles:
        regle = ",\n".join(gardes) + " {" + corps + "}"
        for entete in reversed(contexte):
            regle = entete + " {\n" + regle + "\n}"
        lignes.append(regle)
    SORTIE.parent.mkdir(parents=True, exist_ok=True)
    SORTIE.write_text("\n".join(lignes) + "\n", encoding="utf-8")
    print("%d règles écrites dans %s (%d octets)" % (len(regles), SORTIE.relative_to(ICI.parent), SORTIE.stat().st_size))


if __name__ == "__main__":
    main()
