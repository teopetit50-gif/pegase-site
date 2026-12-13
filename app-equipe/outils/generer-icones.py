#!/usr/bin/env python3
"""Fabrique src/coquille/traces.js : le tracé de chaque icône de l'app.

Deux sources, dans cet ordre :
  1. les icônes déjà dessinées dans l'image de l'accueil
     (components/accueil-sx/gen/*.tsx) : reprises au caractère près ;
  2. pour celles que l'image n'a pas (téléphone, corbeille…), le même jeu,
     Solar (480 Design, licence CC BY 4.0), lu dans le paquet @iconify-json/solar.

usage : python3 outils/generer-icones.py [chemin/vers/icons.json de @iconify-json/solar]
Sans le second argument, seules les icônes de l'accueil sont régénérées et
celles du jeu Solar déjà présentes dans traces.js sont conservées. Le fichier
donné peut n'être qu'un extrait du jeu (par exemple la réponse de
api.iconify.design/solar.json?icons=…) : les icônes qu'il n'a pas sont gardées
telles qu'elles sont dans traces.js.
"""
import json
import re
import sys
from pathlib import Path

ICI = Path(__file__).resolve().parent
GEN = ICI.parent.parent / "components" / "accueil-sx" / "gen"
SORTIE = ICI.parent / "src" / "coquille" / "traces.js"

# Icônes de l'image (et des autres écrans d'app de l'accueil).
DE_L_ACCUEIL = [
    "panel-right-outline", "alt-arrow-left-outline", "alt-arrow-right-outline", "alt-arrow-down-outline",
    "sort-vertical-bold", "magnifier-outline", "home-smile-bold", "users-group-rounded-bold",
    "calendar-date-bold", "square-share-line-outline", "dialog-2-outline", "question-circle-outline",
    "calendar-mark-outline", "calendar-outline", "document-text-outline", "history-outline",
    "users-group-rounded-outline", "transfer-horizontal-outline", "chat-round-line-outline",
    "notebook-outline", "clipboard-check-outline", "target-outline", "file-check-outline",
    "check-outline", "check-circle-bold", "arrow-right-up-outline", "info-circle-outline",
    "user-rounded-outline", "buildings-outline", "circle-dashed-outline", "user-id-outline",
    "inbox-line-bold",
]
# Icônes absentes de l'image, prises dans le même jeu.
DU_JEU_SOLAR = [
    "phone-outline", "pen-outline", "trash-bin-minimalistic-outline", "close-circle-outline",
    "add-circle-outline", "map-point-outline", "letter-outline", "link-outline", "logout-2-outline",
    "refresh-outline", "clock-circle-outline", "flag-outline", "copy-outline", "keyboard-outline",
    "undo-left-round-outline", "chat-round-line-bold", "buildings-bold",
    # La ligne « Relances » de la barre latérale (04/12/2026).
    "bell-bing-bold",
    # Une icône par étape du parcours, à la place des numéros (04/12/2026).
    "hand-shake-bold", "chat-round-dots-bold", "document-text-bold", "lightbulb-bold", "monitor-smartphone-bold",
    "videocamera-record-bold", "document-add-bold", "pen-new-square-bold", "rocket-bold", "map-point-bold",
    "clipboard-list-bold", "presentation-graph-bold", "settings-bold", "square-academic-cap-bold", "play-circle-bold",
    "refresh-circle-bold",
]
# Les trois dessins de l'image qui ne viennent pas du jeu Solar : (nom, repère dans SxFiche.tsx).
HORS_JEU = [
    ("etincelle", 'className={"sb-nav-ai"}'),
    ("trois-points", "aria-label={\"Plus d'options\"}"),
    ("bulle", 'className={"platform-ask-ai"}'),
]

KEBAB = re.compile(r"(?<=[a-z])([A-Z])")


def attribut(nom):
    if nom == "className":
        return "class"
    if nom == "viewBox":
        return nom
    return KEBAB.sub(lambda m: "-" + m.group(1).lower(), nom)


def vers_svg(jsx):
    """Balisage JSX généré (attr={"valeur"}) → balisage SVG ordinaire."""
    def remplace(m):
        return '%s="%s"' % (attribut(m.group(1)), m.group(2) if m.group(2) is not None else m.group(3))
    texte = re.sub(r'([A-Za-z-]+)=\{(?:"([^"]*)"|([0-9.]+))\}', remplace, jsx)
    return re.sub(r"\s+", " ", texte).replace("> <", "><").strip()


def attributs(balise):
    """Les attributs d'une balise <svg …> déjà convertie, style React mis à part."""
    balise = re.sub(r'style=\{\{[^}]*\}\}( as CSSProperties)?\}?', "", balise)
    return dict(re.findall(r'([A-Za-z-]+)="([^"]*)"', vers_svg(balise)))


def main():
    sources = {f.name: f.read_text(encoding="utf-8") for f in sorted(GEN.glob("*.tsx"))}
    fiche = sources["SxFiche.tsx"]
    icones = {}

    for nom in DE_L_ACCUEIL:
        motif = re.compile(r"<svg\b([^>]*solar solar-" + re.escape(nom) + r'[ "][^>]*)>(.*?)</svg>', re.S)
        trouve = motif.search(fiche) or next((m for s in sources.values() for m in [motif.search(s)] if m), None)
        if not trouve:
            sys.exit("icône introuvable dans l'accueil : " + nom)
        icones[nom] = {"corps": vers_svg(trouve.group(2)), "origine": "accueil"}

    for nom, repere in HORS_JEU:
        depart = fiche.index(repere)
        trouve = re.compile(r"<svg\b([^>]*)>(.*?)</svg>", re.S).search(fiche, depart)
        attrs = attributs(trouve.group(1))
        attrs.pop("class", None)
        icones[nom] = {"corps": vers_svg(trouve.group(2)), "attrs": attrs, "origine": "accueil"}

    anciens = {}
    if SORTIE.exists():
        brut = SORTIE.read_text(encoding="utf-8")
        debut = brut.index("{", brut.index("export const TRACES"))
        anciens = json.loads(brut[debut : brut.rindex("}") + 1])
    jeu = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))["icons"] if len(sys.argv) > 1 else None
    for nom in DU_JEU_SOLAR:
        if jeu is not None and nom in jeu:
            icones[nom] = {"corps": jeu[nom]["body"].replace("/>", " />").replace("  />", " />"), "origine": "solar"}
        elif nom in anciens:
            icones[nom] = anciens[nom]
        elif jeu is not None:
            sys.exit("icône absente du jeu Solar : " + nom)
        else:
            sys.exit("donner le chemin de icons.json pour ajouter : " + nom)

    entete = (
        "/* GÉNÉRÉ par outils/generer-icones.py — ne pas modifier à la main.\n"
        "   Icônes de l'image de l'accueil reprises telles quelles (origine « accueil ») et\n"
        "   icônes du même jeu, Solar par 480 Design, CC BY 4.0 (origine « solar »). */\n"
    )
    SORTIE.parent.mkdir(parents=True, exist_ok=True)
    SORTIE.write_text(entete + "export const TRACES = " + json.dumps(icones, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print("%d icônes écrites dans %s" % (len(icones), SORTIE.relative_to(ICI.parent)))


if __name__ == "__main__":
    main()
