"""Écrit ecrans.html : les six plans dans la fenêtre du tableau de bord de l'accueil.

Rien n'est imité. La feuille de style est celle du site
(components/accueil-sx/sx.css), les icônes sont lues dans ses composants
(components/accueil-sx/gen/*.tsx), sauf trois (icones-en-plus.html). Si l'accueil change, relancer rendre.mjs."""
import pathlib, re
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

def icone(m):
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

# ── une leçon : la vidéo, la liste des leçons à côté, et data-visage si quelqu'un l'explique
def lecon(m):
    a = dict(re.findall(r'data-([a-z]+)="([^"]*)"', m[1]))
    noms, rang = a["lecons"].split("|"), int(a["rang"])
    def rangee(i, nom):
        if i < rang: return f'<li class="vu"><s class="fait">{{{{coche}}}}</s><b>{nom}</b></li>'
        return f'<li{" class=ici" if i == rang else ""}><s>{i}</s><b>{nom}</b></li>'
    x, y = a["curseur"].split("|")
    return f'''<ecran data-ecran="{a["ecran"]}" data-actif="Formation" data-qui="{a["qui"]}" data-fil="Formation|{a["cours"]}|Leçon {rang}">
  <div class="corps regarde">
    <div>
      <div class="lecteur"><span class="film {a["vue"]}"><img src="vues/{a["vue"]}.webp" alt=""></span><span class="curseur" style="left:{x}px;top:{y}px">{{{{curseur-seul}}}}</span>
        <p class="sous-titre">{a["dit"]}</p>
        {"{{facecam " + a["visage"] + "}}" if "visage" in a else ""}
        <div class="commandes">{{{{pause-bold 15}}}}<u><i></i></u>{{{{volume-loud-bold 16}}}}{{{{subtitles-bold 16}}}}{{{{full-screen-outline 15}}}}</div></div>
      <div class="sous-lecteur"><h2>{noms[rang - 1]}</h2><span class="bouton">Précédente</span><span class="bouton noir">Leçon suivante</span></div>
      <p class="texte">{m[2]}</p>
    </div>
    <div class="cote"><h3>{a["cours"]}<span>{rang} sur {len(noms)}</span></h3><ol>{"".join(rangee(i, n) for i, n in enumerate(noms, 1))}<li><s>{{{{clipboard-check-outline 13}}}}</s><b>Exercice</b></li></ol></div>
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
