#!/usr/bin/env python3
"""La feuille des pages refaites sur efferd dashboard-12 (13/12/2026).

Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là que je voulais ». Les pages refaites
reprennent donc le balisage de la référence avec ses classes (Tailwind v4 + style shadcn « nova » d'efferd).
Ce script ne recalcule rien : pour chaque classe écrite dans les nouvelles pages, il recopie la règle telle
qu'elle est dans la feuille d'efferd.com (reference/efferd-site.css, relevée le 12/12), plus les jetons
de la page (reference/jetons.css).

Isolement : les anciennes feuilles de l'app sont hors calque et l'emportent sur tout calque. Les règles
recopiées perdent donc leurs calques et gagnent un identifiant (posé sur <html> par src/main.jsx) qui
garde l'ordre des calques d'origine :
    base (préflight)  ->  #omega .efd …        (seulement dans les pages refaites)
    components (cn-*) ->  #omega …
    utilities         ->  #omega#omega …
Une ancienne règle n'a aucun identifiant : elle perd toujours face aux règles recopiées.

Usage : python3 outils/efferd-tw/generer.py   (écrit src/v2/efferd/tw.css)
"""
import pathlib
import re
import sys

ICI = pathlib.Path(__file__).resolve().parent
APP = ICI.parent.parent
REF = ICI / 'reference' / 'efferd-site.css'
JETONS = ICI / 'reference' / 'jetons.css'
SORTIE = APP / 'src' / 'v2' / 'efferd' / 'tw.css'
SOURCES = [APP / 'src' / 'v2' / 'efferd']
CONTEXTE = {'dark', 'style-nova', 'group', 'peer'}


# ——— lecture de la feuille en arbre : (tete, corps | enfants) ———
def lire(s):
    i, n = 0, len(s)

    def bloc(i):
        """i après '{' ; rend (noeuds, position après '}')."""
        noeuds = []
        while True:
            while i < n and s[i] in ' \n\t\r':
                i += 1
            if i >= n:
                return noeuds, i
            if s.startswith('/*', i):
                i = s.find('*/', i) + 2
                continue
            if s[i] == '}':
                return noeuds, i + 1
            j = i
            prof_par = 0
            while j < n:
                c = s[j]
                if c == '\\':
                    j += 2
                    continue
                if c in '"\'':
                    q = c
                    j += 1
                    while j < n and s[j] != q:
                        if s[j] == '\\':
                            j += 1
                        j += 1
                elif c in '([':
                    prof_par += 1
                elif c in ')]':
                    prof_par -= 1
                elif prof_par == 0 and c in '{;}':
                    break
                j += 1
            tete = s[i:j].strip()
            if j >= n or s[j] in ';}':
                if tete:
                    noeuds.append(('decl', tete))
                i = j + 1 if j < n and s[j] == ';' else j
                continue
            enfants, k = bloc(j + 1)
            noeuds.append(('at' if tete.startswith('@') else 'regle', tete, enfants))
            i = k

    return bloc(0)[0]


def ecrire(noeuds, ind=0):
    out = []
    pad = '  ' * ind
    for nd in noeuds:
        if nd[0] == 'decl':
            out.append(pad + nd[1] + ';')
        else:
            _, tete, enfants = nd
            if enfants and all(e[0] == 'decl' for e in enfants):
                out.append(pad + tete + ' { ' + ' '.join(e[1] + ';' for e in enfants) + ' }')
            else:
                out.append(pad + tete + ' {')
                out.extend(ecrire(enfants, ind + 1))
                out.append(pad + '}')
    return out


# ——— sélecteurs ———
def separer(sel):
    """Découpe une liste de sélecteurs aux virgules de premier niveau."""
    parts, prof, cur, i = [], 0, '', 0
    while i < len(sel):
        c = sel[i]
        if c == '\\':
            cur += sel[i:i + 2]
            i += 2
            continue
        if c in '([':
            prof += 1
        elif c in ')]':
            prof -= 1
        if c == ',' and prof == 0:
            parts.append(cur.strip())
            cur = ''
        else:
            cur += c
        i += 1
    if cur.strip():
        parts.append(cur.strip())
    return parts


def classes(sel):
    """Les noms de classe d'un sélecteur, déséchappés."""
    noms = []
    i = 0
    while i < len(sel):
        if sel[i] == '\\':
            i += 2
            continue
        if sel[i] == '.' and (i + 1 < len(sel)) and (sel[i + 1] == '\\' or sel[i + 1] == '-' or sel[i + 1] == '_' or sel[i + 1].isalpha()):
            j = i + 1
            nom = ''
            while j < len(sel):
                c = sel[j]
                if c == '\\':
                    suite = sel[j + 1:j + 7]
                    m = re.match(r'[0-9a-fA-F]{1,6} ?', suite)
                    if m and re.match(r'[0-9a-fA-F]', suite[0]):
                        hexa = m.group(0).strip()
                        nom += chr(int(hexa, 16))
                        j += 1 + len(m.group(0))
                    else:
                        nom += sel[j + 1]
                        j += 2
                    continue
                if re.match(r'[A-Za-z0-9_-]', c) or ord(c) > 127:
                    nom += c
                    j += 1
                    continue
                break
            noms.append(nom)
            i = j
            continue
        i += 1
    return noms


def jetons_des_sources():
    vus = set()
    for racine in SOURCES:
        for f in list(racine.rglob('*.tsx')) + list(racine.rglob('*.ts')):
            t = f.read_text(encoding='utf-8')
            for m in re.finditer(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'|`([^`]*)`', t):
                contenu = m.group(1) or m.group(2) or m.group(3) or ''
                for tok in contenu.split():
                    vus.add(tok)
            # Un gabarit imbriqué (`…${a ? `…` : '…'}…`) décale la lecture ci-dessus, qui saute alors les classes des
            # lignes suivantes (sm:grid-cols-5 de efferd/pages/Etape.tsx, 13/12/2026) : on relit aussi le fichier
            # entier, commentaires ôtés, mot à mot. Un mot qui n'est pas une classe de la référence ne garde rien.
            sans = re.sub(r'/\*.*?\*/', ' ', t, flags=re.S)
            sans = re.sub(r'(?m)^\s*//.*$', ' ', sans)
            for tok in re.split(r'[\s"\'`{}()<>,;]+', sans):
                if tok:
                    vus.add(tok)
    return vus


def garder(noeuds, utilises, prefixe):
    """Garde les règles dont une classe (hors contexte) est utilisée ; préfixe leurs sélecteurs."""
    gardes = []
    for nd in noeuds:
        if nd[0] == 'decl':
            continue
        genre, tete, enfants = nd
        if genre == 'at':
            if tete.startswith('@keyframes') or tete.startswith('@font-face'):
                continue
            sous = garder(enfants, utilises, prefixe)
            if sous:
                gardes.append(('at', tete, sous))
            continue
        sels = [s for s in separer(tete) if any(c in utilises for c in classes(s) if c not in CONTEXTE)]
        if not sels:
            continue
        sels = [prefixe + ' ' + s if not s.startswith(':root') else s for s in sels]
        gardes.append(('regle', ', '.join(sels), enfants))
    return gardes


def portee_base(sel):
    """Le préflight et la base de shadcn, limités aux pages refaites (racine .efd)."""
    s = sel.strip()
    if s in ('html', ':host', 'body', ':root', 'html, :host'):
        return ['#omega .efd']
    if s.startswith('*'):
        reste = s[1:]
        return [f'#omega .efd{reste}', f'#omega .efd *{reste}']
    if s.startswith('::'):
        return [f'#omega .efd {s}', f'#omega .efd{s}']
    return [f'#omega .efd {s}']


STYLE_AUTRE = re.compile(r'\.style-(?!nova\b)[a-z]+')


def base(noeuds, utilises):
    """Le calque base de la référence mêle le préflight et les composants des neuf styles de shadcn (.style-nova
    .cn-card, .style-vega .cn-card…). On garde le préflight (limité aux pages refaites), les règles du style nova
    dont une classe est utilisée (#omega …) et les règles à classe de la base (.cn-font-heading) utilisées."""
    out = []
    for nd in noeuds:
        if nd[0] == 'decl':
            continue
        genre, tete, enfants = nd
        if genre == 'at':
            if tete.startswith('@keyframes') or tete.startswith('@font-face'):
                continue
            sous = base(enfants, utilises)
            if sous:
                out.append(('at', tete, sous))
            continue
        sels = []
        for s in separer(tete):
            if STYLE_AUTRE.search(s):
                continue
            propres = [c for c in classes(s) if c not in CONTEXTE]
            if propres or '.style-nova' in s:
                if any(c in utilises for c in propres):
                    # .style-nova est sur <html id="omega"> (sur <body> dans la référence) : même élément, pas un enfant
                    sels.append(('#omega' if s.startswith('.style-nova') else '#omega ') + s)
            else:
                sels.extend(portee_base(s))
        if sels:
            out.append(('regle', ', '.join(dict.fromkeys(sels)), enfants))
    return out


def portee_proprietes(noeuds):
    """Les valeurs de départ des variables --tw-* (calque properties, pour les navigateurs sans @property) : dans les
    pages refaites seulement, pour ne pas écraser celles de l'ancien Tailwind de l'app."""
    out = []
    for nd in noeuds:
        if nd[0] == 'regle':
            sels = []
            for s in separer(nd[1]):
                sels.extend(portee_base(s))
            out.append(('regle', ', '.join(dict.fromkeys(sels)), nd[2]))
        elif nd[0] == 'at':
            out.append(('at', nd[1], portee_proprietes(nd[2])))
    return out


def principal():
    arbre = lire(REF.read_text(encoding='utf-8'))
    calques = {}
    hors = []
    for nd in arbre:
        if nd[0] == 'at' and nd[1].startswith('@layer'):
            calques.setdefault(nd[1].split()[1], []).extend(nd[2])
        else:
            hors.append(nd)
    utilises = jetons_des_sources()

    def tous(noeuds, cible):
        for nd in noeuds:
            if nd[0] == 'at':
                if nd[1].startswith('@keyframes') or nd[1].startswith('@property'):
                    cible.append(nd)
                else:
                    tous(nd[2], cible)

    annexes = []
    tous(arbre, annexes)
    # les annexes globales (@property, @keyframes) : une fois chacune
    vus, annexes_uniques = set(), []
    for a in annexes:
        if a[1] not in vus:
            vus.add(a[1])
            annexes_uniques.append(a)

    # le thème Tailwind de la référence (--color-*, --text-*, --radius-*…) : l'ancienne feuille de l'app (styles/base.css,
    # un autre Tailwind) a les mêmes noms avec d'autres valeurs ; posé sur la racine des pages refaites, il ne touche
    # pas aux pages anciennes (les variables passent aux enfants).
    def portee_theme(noeuds):
        out = []
        for nd in noeuds:
            if nd[0] == 'regle':
                out.append(('regle', '#omega .efd', nd[2]))
            elif nd[0] == 'at':
                out.append(('at', nd[1], portee_theme(nd[2])))
        return out

    theme = portee_theme(calques.get('theme', []))

    proprietes = portee_proprietes(calques.get('properties', []))
    composants = garder(calques.get('components', []), utilises, '#omega')
    utilitaires = garder(calques.get('utilities', []), utilises, '#omega#omega')
    hors_calque = garder(hors, utilises, '#omega#omega')
    preflight = base(calques.get('base', []), utilises)

    lignes = [
        '/* GÉNÉRÉ par outils/efferd-tw/generer.py — ne pas modifier à la main.',
        '   Les règles de la feuille d’efferd.com (dashboard-12) pour les classes des pages refaites',
        '   (src/v2/efferd/**), sans calque et rehaussées par #omega (voir le script). */',
        '',
        '/* les jetons de la page de référence */',
        JETONS.read_text(encoding='utf-8').split('*/', 1)[1].strip(),
        '',
        '/* le thème Tailwind de la référence */',
    ]
    lignes += ecrire(theme)
    lignes += ['', '/* les variables des utilitaires (calque properties) */']
    lignes += ecrire(proprietes)
    lignes += ['', '/* préflight (pages refaites seulement) et composants du style nova (calque base de la référence) */']
    # la base de shadcn peint le fond de <body> (ici #omega .efd) : la racine d'une page refaite reste transparente sur
    # le fond de la coquille (le même --background), comme le contenu de la référence sur son SidebarInset
    # et, comme <body> dans la référence, la taille de texte par défaut du navigateur (medium), que l'ancienne coquille
    # ramenait à 14 px. Écrite AVANT les composants (13/12/2026) : elle bat la règle de <body> par sa spécificité
    # (#omega .efd.efd contre #omega .efd), et les composants nova écrits après elle (#omega.style-nova .cn-…, même
    # spécificité) gardent leur fond sur les éléments portés hors de la page qui ont aussi la classe efd (le contenu
    # d'un menu, d'une fenêtre) ; écrite après, elle les rendait transparents.
    lignes += ['#omega .efd.efd { background-color: transparent; font-size: medium; }']
    lignes += ecrire(preflight)
    lignes += ecrire(composants)
    lignes += ['', '/* utilitaires */']
    lignes += ecrire(utilitaires)
    lignes += ecrire(hors_calque)
    lignes += ['', '/* @property et @keyframes */']
    lignes += ecrire(annexes_uniques)
    texte = '\n'.join(lignes) + '\n'
    # la référence pose ses polices sur <html> : next/font y définit --font-geist-sans ('Geist', 'Geist Fallback') et
    # --font-geist-mono, et le style en ligne de la balise pose --font-sans: 'Geist','Geist Fallback' et --font-heading:
    # var(--font-sans). Ici, les mêmes valeurs, écrites en clair : Geist est la police que l'app embarque déjà
    # (src/v2/habillage.css, polices/Geist-Variable.woff2) ; Geist Mono n'y est pas, d'où le repli de --ef-mono.
    SANS = 'Geist, "Geist Fallback"'
    for avant, apres in (('--font-sans: var(--font-sans);', f'--font-sans: {SANS};'),
                         ('--font-sans: var(--font-geist-sans);', f'--font-sans: {SANS};'),
                         ('--font-mono: var(--font-mono);', '--font-mono: var(--ef-mono);'),
                         ('--font-mono: var(--font-geist-mono);', '--font-mono: var(--ef-mono);'),
                         ('--font-heading: var(--font-heading);', '--font-heading: var(--font-sans);'),
                         ('--font-heading: var(--font-outfit);', '--font-heading: var(--font-sans);')):
        texte = texte.replace(avant, apres)
    # le repli métrique de Geist, tel que next/font l'écrit dans la feuille de la référence
    texte += ('\n/* le repli métrique de Geist, recopié de la feuille de la référence */\n'
              '@font-face { font-family: "Geist Fallback"; src: local("Arial"); ascent-override: 95.94%; '
              'descent-override: 28.16%; line-gap-override: 0%; size-adjust: 104.76%; }\n')
    # 13/12/2026 : dans une page qui défile (colonne .efd en overflow-y-auto), les cartes gardent leur hauteur. Sans cela,
    # une carte à overflow caché rétrécit pour tenir dans la fenêtre (« Actions à faire » et « Vos clients » écrasées en bas
    # de la Vue d'ensemble, vu par Teo dans l'app Mac). Écrit ici : les autres feuilles sont tenues hors des cadres .efd.
    texte += ('\n/* les cartes d\'une page qui défile gardent leur hauteur (13/12/2026) */\n'
              '#omega#omega .efd.flex-col.overflow-y-auto > * { flex-shrink: 0; }\n')
    SORTIE.write_text(texte, encoding='utf-8')

    # contrôle : classes écrites dans les sources mais absentes de la feuille de référence
    connues = set()

    def collecter(noeuds):
        for nd in noeuds:
            if nd[0] == 'regle':
                for s in separer(nd[1]):
                    connues.update(classes(s))
            elif nd[0] == 'at':
                collecter(nd[2])

    collecter(arbre)
    suspects = sorted(t for t in utilises if re.fullmatch(r'[a-z!@\[][A-Za-z0-9:_/\-\[\]().%!&>*=#,\'"@]*', t) and ('-' in t or ':' in t) and t not in connues and not t.startswith(('ef-', 'efd', 'eq-', 'v2-', 'lin-', 'dal-', '--', 'aria-', 'data-', 'http')))
    print(f'{SORTIE.relative_to(APP)} : {SORTIE.stat().st_size // 1024} Ko, {len(preflight)} règles de base, {len(utilitaires) + len(hors_calque)} utilitaires')
    if suspects:
        print('classes absentes de la feuille de référence :', ' '.join(suspects[:80]), file=sys.stderr)


if __name__ == '__main__':
    principal()
