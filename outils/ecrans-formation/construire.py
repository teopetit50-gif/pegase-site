"""Écrit ecrans.html : les six plans dans la fenêtre du tableau de bord de l'accueil.

Rien n'est imité. La feuille de style est celle du site
(components/accueil-sx/sx.css), les icônes sont lues dans ses composants
(components/accueil-sx/gen/*.tsx), sauf trois (icones-en-plus.html). Si l'accueil change, relancer rendre.mjs."""
import math, pathlib, re
ICI = pathlib.Path(__file__).resolve().parent
GEN = ICI / "../../components/accueil-sx/gen"

# ── les icônes du site, du JSX vers le HTML
icones = {}
for f in sorted(GEN.glob("*.tsx")):
    for m in re.finditer(r"<svg(.*?)>(.*?)</svg>", f.read_text(encoding="utf8"), re.S):
        nom = re.search(r"solar solar-([a-z0-9-]+)", m[1])
        if nom and nom[1] not in icones:
            corps = re.sub(r'(\w+)=\{"([^"]*)"\}', lambda a: re.sub("[A-Z]", lambda x: "-" + x[0].lower(), a[1]) + f'="{a[2]}"', m[2])
            icones[nom[1]] = f'<symbol id="i-{nom[1]}" viewBox="0 0 24 24" fill="none">{re.sub(chr(10) + " *", "", corps)}</symbol>'
symboles = "\n".join(icones.values()) + (ICI / "icones-en-plus.html").read_text(encoding="utf8")

ETOILE = '<svg viewBox="0 0 20 20" fill="none"><path d="M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z" fill="currentColor"/></svg>'
COCHE = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>'
def en_html(jsx):
    return re.sub(r'(\w+)=\{"([^"]*)"\}', lambda a: (a[1] if a[1] == "viewBox" else re.sub("[A-Z]", lambda x: "-" + x[0].lower(), a[1])) + f'="{a[2]}"', jsx)
BULLE = en_html(re.search(r"platform-ask-ai.*?(<svg.*?</svg>)", (GEN / "SxFiche.tsx").read_text(encoding="utf8"), re.S)[1])
CURSEUR = en_html(re.search(r'"ft-cursor.*?(<svg.*?</svg>)', (GEN / "SxAgents.tsx").read_text(encoding="utf8"), re.S)[1])

# ── les traits fins de l'attestation, tracés comme sur un billet : une courbe, tournée n fois
def anneau(r, creux, pointes, n, trait):
    pts = " ".join(f"{q * math.cos(t):.1f},{q * math.sin(t):.1f}" for k in range(721)
                   for t in [k * math.pi / 360] for q in [r * (1 - creux + creux * math.cos(pointes * t))])
    return "".join(f'<polyline points="{pts}" transform="rotate({360 / pointes / n * i:.3f})" stroke-width="{trait}"/>' for i in range(n))
OMEGA = '<stop offset="{}" stop-color="#1d0fbf"/><stop offset="{}" stop-color="#0a55ff"/><stop offset="{}" stop-color="#67caf2"/>'
ROSACE = (f'<svg viewBox="-250 -250 500 500"><defs><radialGradient id="rg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="246">{OMEGA.format(".22", ".62", "1")}</radialGradient></defs>'
          f'<g fill="none" stroke="url(#rg)">{anneau(246, .13, 18, 12, .5)}{anneau(186, .16, 14, 12, .5)}{anneau(126, .22, 10, 12, .5)}{anneau(70, .34, 8, 10, .5)}</g></svg>')
def dent(r, creux, n): return " ".join(f"{(r + creux * math.cos(n * t)) * math.cos(t):.2f},{(r + creux * math.cos(n * t)) * math.sin(t):.2f}" for k in range(720) for t in [k * math.pi / 360])
SCEAU = (f'<svg viewBox="-60 -60 120 120"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1">{OMEGA.format("0", ".55", "1")}</linearGradient><path id="tour" d="M0 41.5A41.5 41.5 0 1 1 .01 41.5"/></defs>'
         f'<polygon points="{dent(56, 1.5, 44)}" fill="url(#sg)"/><g fill="none" stroke="#fff"><circle r="50.5" stroke-width=".7"/><circle r="35" stroke-width=".7"/><g stroke-opacity=".38">{anneau(34, .2, 12, 8, .4)}</g></g>'
         f'<circle r="21" fill="url(#sg)"/><circle r="21" fill="none" stroke="#fff" stroke-width=".7"/><text fill="#fff" font-size="7.6" font-weight="600" textLength="252" lengthAdjust="spacing"><textPath href="#tour">OMEGA  •  ATTESTATION DE SUIVI  •  2026  •</textPath></text>'
         f'<image href="../../public/logo-pegase.png" x="-12" y="-12" width="24" height="24" style="filter:brightness(0) invert(1)"/></svg>')
POINTS = '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><circle cx="2" cy="7" r="1.2"/><circle cx="7" cy="7" r="1.2"/><circle cx="12" cy="7" r="1.2"/></svg>'

def icone(m):
    if m[1] in ("rosace", "sceau", "points"): return {"rosace": ROSACE, "sceau": SCEAU, "points": POINTS}[m[1]]
    if m[1] == "curseur": return f'<span class="ft-cursor">{CURSEUR}<b>Vous</b></span>'
    if m[1] == "curseur-seul": return f'<span class="ft-cursor">{CURSEUR}</span>'
    if m[1] == "facecam": return f'<span class="facecam"><img src="visages/{m[3]}.jpg" alt=""></span>'
    if m[1] == "etoile": return ETOILE
    if m[1] == "coche": return COCHE
    if m[1] == "cc": return '<span class="st">ST</span>'
    if f'id="i-{m[1]}"' not in symboles: raise SystemExit(f"icône inconnue : {m[1]}")
    t = m[2] or 16
    return f'<svg class="solar {m[3] or ''}" style="width:{t}px;height:{t}px"><use href="#i-{m[1]}"/></svg>'

# ── la fenêtre : barre du haut, menu, fil d'Ariane (balisage de SxFiche.tsx)
MENU = [("home-smile-bold", "Accueil", ""), ("inbox-line-bold", "À valider", '<em class="is-badge">3</em>')]
GESTION = [("users-group-rounded-bold", "Ventes"), ("wallet-money-bold", "Achats"), ("calendar-date-bold", "Stock"),
           ("shield-check-bold", "Banque"), ("chart-2-bold", "Comptabilité"), ("document-text-bold", "Documents")]
def ligne(i, nom, actif, plus=""):
    return f'<li{" class=is-active" if nom == actif else ""}>{{{{{i}}}}}<span>{nom}</span>{plus}</li>'
def fenetre(m):
    a = dict(re.findall(r'data-([a-z]+)="([^"]*)"', m[1]))
    qui, poste, sigle = a["qui"].split("|")
    fil = a["fil"].split("|")
    ariane = "{{alt-arrow-right-outline 12}}".join(f'<li{" aria-current=page" if i == len(fil) - 1 else ""}>{x}</li>' for i, x in enumerate(fil))
    return f'''<section data-ecran="{a["ecran"]}" class="platform-section"><div class="platform-illustration sb-stage"><div class="sb-visual"><div class="platform-glass sb-glass"><div class="platform-app sb-app">
<div class="sb-topbar"><div class="sb-window-controls"><span class="sb-traffic"><i></i><i></i><i></i></span>{{{{panel-right-outline 16 sb-topbar-toggle}}}}<span class="sb-history">{{{{alt-arrow-left-outline 16}}}}{{{{alt-arrow-right-outline 16 is-disabled}}}}</span></div></div>
<aside class="sb-sidebar">
  <div class="sb-workspace"><span class="sb-workspace-mark">L</span><strong>Maison Laurent</strong>{{{{sort-vertical-bold 14}}}}</div>
  <div class="sb-search">{{{{magnifier-outline 15}}}}<span>Rechercher</span><kbd>⌘K</kbd></div>
  <ul class="sb-nav">{"".join(ligne(i, n, a["actif"], p) for i, n, p in MENU)}<li class="sb-nav-ai">{ETOILE}<span>Demander à Omega</span></li></ul>
  <p class="sb-nav-label">Gestion</p>
  <ul class="sb-nav">{"".join(ligne(i, n, a["actif"]) for i, n in GESTION)}</ul>
  <div class="sb-sidebar-foot"><ul class="sb-nav">{ligne("square-academic-cap-bold", "Formation", a["actif"])}{ligne("settings-minimalistic-bold", "Réglages", a["actif"])}</ul>
    <div class="sb-user"><span class="sb-user-avatar"><img src="../../public/accueil-sx/avatar-{sigle}.svg" alt=""></span><div><strong>{qui}</strong><small>{poste}</small></div></div></div>
</aside>
<div class="sb-app-main"><div class="sb-record">
  <div class="platform-panel-header sb-record-header"><ol class="sb-breadcrumb">{ariane}</ol><div class="platform-payroll-tools"><button>{{{{question-circle-outline 18}}}}</button><span class="platform-tool-divider"></span><button class="platform-ask-ai">{BULLE}Demander à l'IA</button></div></div>
  <div class="contenu">{m[2]}</div>
</div></div></div></div></div></div></section>'''

# ── une leçon : la vidéo prend toute la page, la suivante attend dessous.
# data-visage : la personne qui explique, dans un carré posé sur l'écran.
def lecon(m):
    a = dict(re.findall(r'data-([a-z]+)="([^"]*)"', m[1]))
    noms, rang = a["lecons"].split("|"), int(a["rang"])
    x, y = a["curseur"].split("|")
    return f'''<ecran data-ecran="{a["ecran"]}" data-actif="Formation" data-qui="{a["qui"]}" data-fil="Formation|{a["cours"]}|{noms[rang - 1]}">
  <div class="corps regarde">
    <div class="video"><span class="film {a["vue"]}"><img src="vues/{a["vue"]}.webp" alt=""></span><span class="curseur" style="left:{x}px;top:{y}px">{{{{curseur-seul}}}}</span>
      {"{{facecam " + a["visage"] + "}}" if "visage" in a else ""}
      <p class="sous-titre">{a["dit"]}</p>
      <div class="commandes">{{{{pause-bold 17}}}}<u><i></i></u>{{{{volume-loud-bold 17}}}}{{{{subtitles-bold 17}}}}{{{{full-screen-outline 16}}}}</div></div>
    <div class="dessous"><div><h2>{noms[rang - 1]}</h2><p>{m[2]}</p></div>
      <div class="suite"><span class="couv {a["vue"]}"><img class="ecran-pose" src="vues/{a["vue"]}.webp" alt=""><i class="jouer">{{{{play-bold 12}}}}</i></span><div><small>À suivre</small><b>{noms[rang]}</b></div></div></div>
  </div>
</ecran>'''

corps = (ICI / "plans.html").read_text(encoding="utf8")
corps = re.sub(r"<lecon ([^>]*)>(.*?)</lecon>", lecon, corps, flags=re.S)
corps = re.sub(r"<ecran ([^>]*)>(.*?)</ecran>", fenetre, corps, flags=re.S)
corps = re.sub(r"\{\{([\w-]+)(?: (\d+))?(?: ([\w-]+))?\}\}", icone, corps)
# espaces insécables : ponctuation double, guillemets, montants (texte seul)
def insecable(m):
    t = re.sub(r" ([:;?!»€])", "\u00a0\\1", m[0]).replace("« ", "«\u00a0")
    return re.sub(r"(?<=\d) (?=\d{3}\b)", "\u00a0", t)
tete, script = corps.split("<script>", 1)
corps = re.sub(r">[^<>]+<", insecable, tete) + "<script>" + script
(ICI / "ecrans.html").write_text(corps.replace("<!--ICONES-->", symboles), encoding="utf8")
