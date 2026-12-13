# Relevé de la référence : efferd.com/view/dashboard-12

- **Date** : 12/12/2026 (heure de Guadeloupe).
- **Comment** : la page ouverte dans un Chrome piloté (CDP, sans session, aucune connexion demandée), à 390, 768, 1024, 1440 et 1700 px, en sombre et en clair (`prefers-color-scheme` émulé). Toutes les valeurs ci-dessous sont lues au `getComputedStyle`, jamais estimées. Les captures sont dans `reference/` à côté de ce fichier.
- **Ce que la référence est** : un tableau de bord Next.js fait avec shadcn/ui v4, style « nova » (`style-nova base-color-neutral`, classes `cn-*` et `data-slot`), Tailwind v4, police Geist, composants Radix, icônes Lucide (trait 2 px, 16 px dans les menus).
- **Les routes** : `#/overview`, `#/contacts`, `#/deals`, `#/calendar`, `#/analytics`, `#/workflows`, `#/settings`, `#/billing`, `#/changelog`, `#/changelog/deal-pipelines`, `#/changelog/contact-sync`, `#/help`, `#/documentation`. Vérifié : toutes affichent la même page « Dashboard » (même titre, même texte, 1 310 signes, dans les deux thèmes). Il n'y a donc qu'une page à relever, plus ses états (menus, palette, infobulle, barre repliée, survols, focus) et ses paliers.
- **Le thème** : la page suit le réglage du système (`next-themes` en « system ») et pose `dark` ou `light` sur `<html>`. La référence n'a pas de bouton de bascule visible : l'app garde le sien (menu du compte, Apparence), sombre par défaut.

---

## 1. Jetons de couleur

Les jetons appliqués sont ceux du jeu neutre de shadcn (posés en ligne sur la page, ils l'emportent sur le thème du site efferd).

| Jeton | Clair | Sombre |
|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--card` / `--popover` | `oklch(1 0 0)` | `oklch(0.205 0 0)` |
| `--card-foreground` / `--popover-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--primary` | `oklch(0.205 0 0)` | `oklch(0.922 0 0)` |
| `--primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` |
| `--secondary` / `--muted` / `--accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--secondary-foreground` / `--accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| `--input` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` |
| `--ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |
| `--chart-1` à `--chart-5` | `oklch(0.87 / 0.556 / 0.439 / 0.371 / 0.269 0 0)` | identiques |
| `--sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` |
| `--sidebar-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-primary` | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` |
| `--sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--sidebar-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| `--sidebar-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |

**Surcharges posées sur l'enveloppe de la barre latérale** (elles font la vraie couleur des surfaces) :

| Jeton | Clair | Sombre |
|---|---|---|
| `--surface` (le panneau principal) | `var(--background)`, blanc | `color-mix(in oklab, var(--sidebar) 60%, transparent)` sur le fond, soit `oklch(0.205 0 0)` à 60 % |
| `--sidebar` (le fond de la colonne) | `oklch(0.985 0 0)` | `var(--background)`, `oklch(0.145 0 0)` |
| `--sidebar-accent` (ligne active et survol) | `color-mix(in oklab, var(--sidebar-accent) 100%, var(--sidebar-accent-foreground) 4%)`, mesuré `oklab(0.9406 0 0)` | `oklch(0.205 0 0)` |

**Couleurs d'état** (palette Tailwind, seulement pour dire un état) : hausse en `emerald` (texte 400 en sombre, 600 en clair ; rond d'icône `emerald-500`), baisse en `rose` / `red` (texte 400 / 600 ; rond `red-500`), badges `bg-<couleur>-500/10 text-<couleur>-500` : rouge « Stalled », ambre « Open », émeraude « In Progress ». Aucun bleu ailleurs : l'action principale est neutre (presque blanche en sombre, presque noire en clair).

## 2. Typographie

- **Police** : Geist (`--font-sans: 'Geist'`), titres compris (`--font-heading` = la même). Chiffres en `tabular-nums` dans les tableaux.
- **Échelle** (Tailwind) : `text-xs` 12 px / 16 ; `text-sm` 14 px / 20 ; `text-base` 16 px / 24 ; `text-lg` 18 px / 28 ; `text-2xl` 24 px / 32.
- **Graisses** : 300 (étiquette de groupe de la barre, titre « What's new? »), 400 (texte, menus), 500 (titres, boutons, noms, en-têtes de carte), 600 (chiffres clés, valeurs), 700 (pilules de l'entonnoir).
- **Corps** : Geist 16 px / 24 sur `--background`.
- **Titre de page** (`h1` « Dashboard ») : 18 px, 500, interligne 28, interlettre −0,45 px (`tracking-tight`).
- **Étiquette de groupe** (« Platform ») : 12 px, 300, interlettre 0,6 px, couleur `sidebar-foreground` à 70 %.
- **Titre de carte** : 12 px, 500, `muted-foreground`, interligne 16,5, avec une icône d'info de 12 px.
- **Chiffre clé** : 24 px, 600, interlettre −0,6 px ; sous-texte 12 px `muted-foreground` ; variation 12 px en couleur d'état.
- **Étiquettes de graphique** : 12 px, `foreground`.

## 3. Espacements, rayons, ombres

- **Pas** : `--spacing` 0,25rem (4 px). Grilles en `gap-4` (16 px).
- **Rayons** : `--radius` 0,625rem (10 px) ; `md` 8 px (lignes de menu, boutons xs, bouton de recherche, infobulle) ; `lg` 10 px (boutons, menus, champs, onglets) ; `xl` 14 px (cartes, panneau principal, palette, fenêtres) ; pilules en `rounded-full` / 4xl (badges) ; `kbd` 5 px ; pastille de légende 2 px.
- **Ombres** : `shadow-xs` = `0 1px 2px 0 rgb(0 0 0 / 0.05)` (panneau principal, bouton de recherche, carte « What's new? », évènements de l'agenda) ; menus = anneau `0 0 0 1px` `foreground` à 10 % + `0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1)` ; cartes du tableau de bord sans ombre ni anneau (`shadow-none ring-0`).
- **Focus clavier** : anneau 3 px `ring` à 50 % + bordure `ring`. Boutons : `active:translate-y-px`.

## 4. La coquille

- **Barre latérale** : 256 px (16rem), padding 8 ; repliée en icônes : 64 px (`data-collapsible="icon"`).
  - En-tête : logo (bouton fantôme 32 × 32, rayon 10) à gauche, bouton de repli (fantôme 32 × 32) à droite.
  - Recherche : bouton 224 × 32, padding 8 2 8 8, gap 8, rayon 8, fond `card` (blanc en clair, 0,205 en sombre), texte 14 px / 400 `muted-foreground`, loupe 16 px ; en clair, anneau `border` à 30 % + `shadow-xs`. Touches `⌘` `K` : 20 × 20, padding 0 4, rayon 5, fond `muted`, 12 px / 500 `muted-foreground`.
  - Groupes : étiquette h32, padding 0 8 ; lignes 224 × 32, padding 8, gap 8, rayon 8, 14 px / 400, icône 16 px ; ligne inactive en `muted-foreground` ; ligne active sur fond `sidebar-accent`, texte `foreground` ; survol = fond de la ligne active.
  - Carte « What's new? » : 224 × 136, padding 12 12 4, gap 8, fond `card`, rayon 10, `shadow-xs` (+ anneau en clair) ; titre 12 px / 300 avec icône « sparkles » ; lignes fantômes h32 rayon 10, 14 px `muted-foreground`, puce `size-1` ronde `bg-muted-foreground ring-4 ring-card`, trait vertical pointillé (`border-l border-dashed`) à 14,5 px ; croix de fermeture cachée (fantôme 24 px rond) en haut à droite.
  - Pied : liens « sm » h28, 12 px `muted-foreground`, icône 16 ; bouton du compte h32, avatar 16 px (repli `muted`, 12 px), nom 12 px / 500 tronqué, icône `chevrons-up-down`.
- **Panneau principal** (`inset`) : marge 8 8 8 0, rayon 14, fond `--surface`, `shadow-xs` ; intérieur padding 16, gap 16.
- **En-tête du panneau** : `h1` à gauche ; à droite un groupe de boutons « Ask AI » : bouton `secondary` h32, padding 0 10 0 8, gap 6, rayon 10 à gauche, fond `secondary` (0,269 / 0,97), 14 px / 500, icône « sparkles » 16 px ; séparateur 1 px ; bouton chevron 32 × 32, rayon 10 à droite. Survol `secondary` : 0,3048 en sombre, 0,92875 en clair.
- **Sous 768 px** : plus de barre latérale ; en-tête collant h56, `border-b`, fond `background` à 80 % + flou, padding 0 16 (logo à gauche, titre 14 px / 500 au centre, bouton de menu à droite) ; panneau sans rayon, padding 16 ; la barre s'ouvre en feuille depuis la gauche, 288 px, fond `card`, `shadow-lg`.
- **Paliers** : 768 (barre + panneau), 1024 (grille en trois colonnes), 640 (chiffres clés en trois colonnes), 1700 (même mise en page, plus large).

## 5. Les composants (mesurés sur la page)

| Composant | Mesures |
|---|---|
| Carte | rayon 14, padding 16 0, gap 16, fond `secondary` en clair (0,97), `secondary` à 50 % en sombre, sans ombre ; en-tête padding 0 16, gap 4 ; contenu padding 0 16 |
| Chiffre clé | voir § 2 ; rond d'icône 12 px, flèche blanche `size-2` trait 3 |
| Graphique en aire | dégradé gris, lignes de grille pointillées, étiquettes 12 px |
| Barres | légende : pastille 8 × 8 rayon 2, 12 px, gap 6 ; couleurs `chart-*` |
| Infobulle de graphique | rayon 14, bordure `border`, fond `background`, `shadow-lg` à 5 % ; en-tête `border-b` padding 10 14, 14 px / 500 ; lignes 14 px, libellé `muted-foreground`, valeur alignée à droite en `tabular-nums` |
| Calendrier (onglets « line ») | liste h56, padding 3, gap 4 ; onglet 44 × 48, padding 2 6, rayon 8, jour 12 px / 500, date 14 px / 600, inactif `muted-foreground`, actif `foreground` souligné |
| Grille horaire | colonnes `2rem 1fr`, gap 12 ; heures 12 px `muted-foreground` ; lignes `border-b` |
| Évènement | rayon 8, bordure `border`, fond `card`, padding 10, `shadow-xs` ; titre 12 px / 500 ; heure 12 px `muted-foreground` |
| Groupe d'avatars | 20 px, anneau 2 `background`, chevauchement −8 ; bulle « +7 » fond `muted` 12 px |
| Bouton `outline` xs | h24, padding 0 6 0 8, rayon 8, 12 px / 500 ; sombre : fond `input` à 30 %, bordure `input`, survol `input` à 50 % ; clair : fond `background`, bordure `border`, survol `muted` |
| Bouton `ghost` xs (« View Calendar ») | `muted-foreground` ; survol `muted` à 50 % (sombre) / `muted` (clair) |
| Entonnoir | cadre `bg-card` rayon 10, colonnes séparées de 2 px ; pilules rondes `bg-foreground text-background` 12 px / 700 `shadow-sm` ; valeurs 14 px / 600 ; libellés 12 px / 500 `muted-foreground` |
| Tableau (« At-risk deals ») | cadre `bg-card` rayon 10 (transparent dès `lg`) ; ligne d'en-tête `bg-card` rayon 8, padding 8 12, 12 px `muted-foreground`, h32 ; lignes `border-b` (pas la dernière), min-h 56, padding 16 12 ; nom 14 px / 500, sous-texte 12 px `muted-foreground` ; pas de survol de ligne. En mobile, chaque ligne devient une carte empilée (padding 16, gap 16) |
| Badge | h20, padding 2 8, rayon pilule, 12 px / 500, couleurs du § 1 |
| Barre de progression | h4, piste `muted` ronde, remplissage rouge / ambre 500 |
| Bouton `secondary` xs (« Follow up ») | h24, fond `secondary`, 12 px / 500 |
| Menu déroulant (compte, « Ask AI ») | fond `popover`, rayon 10, padding 4, largeur min 128 (compte : 256) ; ombre des menus (§ 3) ; lignes h28, padding 4 6, gap 6, rayon 8, 14 px / 400, survol `accent` ; étiquette 12 px / 500 `muted-foreground` padding 4 6 ; séparateur 1 px `border` ; ligne destructive en rouge |
| Palette (⌘K) | voile noir à 10 % + flou 4 px ; boîte 384 px de large, rayon 14, fond `popover`, anneau `foreground` à 10 %, au tiers de la hauteur ; champ dans un cadre arrondi h36 ; groupes padding 4, titre 12 px / 500 `muted-foreground` padding 6 8 ; lignes h32, padding 6 8, gap 8, rayon 10, 14 px, ligne choisie sur `muted` |
| Infobulle | fond `foreground`, texte `background`, rayon 8, padding 6 12, 12 px, largeur max 320 |

## 6. Composants shadcn nova présents dans la feuille mais absents de la page

Relevés dans la feuille compilée de la référence (règles `.style-nova .cn-*`) : ce sont les seuls dessins autorisés pour ce que la page ne montre pas.

| Composant | Règle |
|---|---|
| Champ (`input`) | h32, rayon 10, bordure `input`, padding 0 10, 14 px ; sombre : fond `input` à 30 % ; focus : anneau 3 px `ring` à 50 % |
| Zone de texte | même dessin, padding 8 10, hauteur min 64 |
| Liste déroulante (`select`) | déclencheur comme le champ, chevron 16 px `muted-foreground` ; contenu comme le menu |
| Case à cocher | 16 px, rayon 4, bordure `input` ; cochée : fond `primary`, coche `primary-foreground` |
| Interrupteur | piste 32 × 18,4 ronde ; actif `primary`, inactif `input` |
| Fenêtre (`dialog`) | rayon 14, fond `popover`, padding 16, gap 16, anneau `foreground` à 10 %, largeur max 384 ; voile noir à 10 % + flou |
| Popover | rayon 10, padding 10, anneau + `shadow-md` |
| Feuille (`sheet`) | fond `popover` / `card`, `shadow-lg` |
| Onglets | liste rayon 10, padding 3, fond `muted` ; onglet rayon 8, padding 2 6, 14 px / 500 ; actif fond `background` (sombre : `input` à 30 %) ; variante « line » sans fond, actif souligné |
| Tableau | en-tête h40, padding 0 8, 500 `foreground` ; cellule padding 8 ; ligne `border-b`, survol `muted` à 50 % |
| Séparateur | 1 px `border` |
| Squelette | rayon 8, fond `muted` |
| Vide (`empty`) | bordure pointillée, rayon 14, padding 24 |
| Alerte | rayon 10, bordure, padding 8 10 |
| Sous-menu de la barre | marge 0 14, `border-l` `sidebar-border`, padding 2 10 ; lignes h28, padding 0 8, rayon 8 |
| Compteur de la barre | h20, largeur min 20, rayon 8, 12 px / 500 |
| Avatar | 32 px rond ; repli fond `muted`, texte `muted-foreground` (`userAvatarFallback` : 0,269 / 0,708 en sombre, 0,97 / 0,556 en clair) |
| Touche (`kbd`) | h20, largeur min 20, fond `muted`, 12 px / 500 |

## 7. États relevés

Survol d'une ligne de la barre, survol du bouton de repli, infobulle, focus clavier, menu du compte (et survol d'une de ses lignes), menu « Ask AI », menu « ⋮ » d'une carte, palette ⌘K, barre repliée, survol de l'entonnoir et du graphique : captures `reference/etat-*-dark.png` et `-light.png`.

## 8. Captures gardées dans `reference/`

`calendar-dark-1440.png`, `calendar-light-1440.png` (la page entière), les états du § 7, et les paliers `palier-390-dark-*.png` (mobile, feuille ouverte comprise), `palier-768-dark-0.png`, `palier-1024-dark-0.png`, `palier-1700-dark-0.png`. Elles sont réduites de moitié (rétina ×2 → ×1) pour peser moins lourd ; les valeurs se lisent dans ce document, pas dans les images.
