# Dashboard de la page d'accueil omegaai.fr : fiche de design

> **Pour le dev.** Ce document décrit au pixel la fenêtre d'application (le « dashboard ») affichée sur la page d'accueil de https://omegaai.fr. Il a été relevé le 26/11/2026 **sur le site en ligne** à 1440 px de large, avec les styles calculés par le navigateur. Il ne s'appuie pas sur une estimation à l'œil.
>
> - Les parties 1 à 9 sont la spécification rédigée.
> - L'annexe A contient **tout le CSS exact** qui s'applique à ce bloc, l'annexe B **le balisage HTML exact** et l'annexe C le code du bandeau animé (WebGL).
> - Les captures de référence sont dans `captures/` et les fichiers à reprendre tels quels dans `assets/`.
>
> En cas de doute entre ce texte et les annexes, **les annexes font foi** : elles viennent directement du navigateur.

![Le dashboard à 1440 px](captures/fenetre-1440.png)

| Fichier | Contenu |
|---|---|
| `captures/fenetre-1440.png` | la fenêtre seule, écran de bureau 1440 px, rétina ×2 |
| `captures/scene-1440.png` | la fenêtre dans son décor (fond, filets de repère) |
| `captures/fenetre-1024.png` | la même à 1024 px (tablette paysage) |
| `captures/fenetre-390.png` | la même à 390 px (téléphone) |
| `assets/avatar-ab.svg`, `avatar-am.svg`, `avatar-ar.svg` | les avatars à initiales |
| `assets/RubanFibre.tsx` | le composant React + shader WebGL du bandeau « Résumé de l'IA » |

---

## 1. Ce que montre l'écran

Une fenêtre d'application de bureau façon macOS. Elle montre la **fiche d'un client** (« Anne-Marie Roux ») dans l'ERP Omega, avec :

- une **barre latérale** : la société, la recherche, la navigation, les sociétés du groupe et l'utilisateur ;
- une **barre du haut** : le fil d'Ariane, les collaborateurs, les actions et le bouton « Demander à l'IA » ;
- un **en-tête de fiche** : l'avatar, le nom, le statut, la ligne d'identité et les onglets ;
- un **corps en deux colonnes** :
  - à gauche : le bandeau « Résumé de l'IA », les échéances « À venir », les cartes « Devis » et « Indicateurs », le graphique « Facturé / Encaissé » ;
  - à droite : le graphique « Dépenses du projet » et la frise « Activité ».

Toutes les données sont fictives et écrites en dur. L'écran est une **illustration non interactive**, sauf le graphique des dépenses (colonnes cliquables) et la frise d'activité, qui défile.

Origine : ce bloc est un décalque 1:1 du gabarit « Synnax AI-native software landing » publié sur 21st.dev (`synnax-ai-native-software-landing-template-v1.21st.app`, section « self-building »), avec le contenu d'Omega.

---

## 2. Fondations

### 2.1 Police

- **Google Sans** en police variable (graisses de 400 à 700), sous licence SIL OFL et disponible sur Google Fonts. Next.js : `import { Google_Sans } from "next/font/google"` ; ailleurs : `<link href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400..700&display=swap">`.
- Pile : `font-family: "Google Sans", Arial, sans-serif;`
- Les graphiques utilisent la même police à travers la variable `--font-charts-rounded: var(--font-google-sans), Arial, sans-serif`.
- Graisses réellement utilisées : **400** (texte courant), **500** (valeurs), **550** (libellés forts, onglet actif, titres de bloc), **600** (noms, titres, montants) et **700** (lettre du logo « L »). La graisse 550 n'existe qu'en police variable : ne pas l'arrondir à 500 ou 600.
- Chiffres : `font-variant-numeric: tabular-nums` sur les valeurs des listes de termes (`.sb-terms dd`) et sur les totaux.
- Taille de base de la fenêtre : **12 px**. Tout le reste est en px absolus, listés plus bas.

### 2.2 Couleurs

| Rôle | Valeur |
|---|---|
| Encre principale (titres, valeurs) | `#171717` |
| Texte de base de la fenêtre | `#202020` |
| Texte secondaire fort | `#525252` |
| Texte atténué | `#737373` |
| Texte très atténué, icônes inactives | `#a3a3a3` |
| Chevrons du fil d'Ariane | `#c4c4c4` |
| Flèche « suivant » désactivée, barres de vignette | `#d4d4d4` |
| Filet intérieur de la fenêtre (`--illustration-line`) | `#e5e5e5` |
| Filets de la page et repères de la scène (`--platform-line`) | `#dcdcda` |
| Fond de la page | `#f5f5f2` |
| Fond de la scène autour de la fenêtre | `#edeee8` avec une trame de points `#c5c9bd66` de 0,6 px tous les 12 px |
| Fond de la fenêtre, des cartes et des onglets | `#ffffff` |
| Fond de la barre latérale, de la barre de titre, de la vignette document et du bloc indicateurs | `#fafafa` |
| Puce « Dans 13 jours », ligne active du menu | `#f5f5f5` |
| Vert « statut OK » | texte `#16a34a` sur fond `rgba(22,163,74,.10)` |
| Orange « avertissement » | texte `#f06a00` sur fond `rgba(240,106,0,.10)` |
| Pastille rouge (compteur « 3 ») | `#f4001d` |
| Points des sociétés | `#16a34a`, `#2d00f7`, `#f06a00` |
| Feux de fenêtre macOS | `#ff5f57`, `#febc2e`, `#28c840`, avec un liseré intérieur de 0,5 px `rgba(0,0,0,.18)` |

**Le dégradé de marque**, utilisé pour le logo « L », le texte « Demander à Omega », le liseré du bouton « Demander à l'IA » et le bandeau IA :

```
#2D00F7 → #F4001D → #F21A00 → #DD3700 → #F06A00 → #F28900
```

- Logo « L » : `linear-gradient(135deg, #2d00f7, #f4001d 55%, #f28900)`
- Texte « Demander à Omega » : `linear-gradient(90deg, #2d00f7, #f4001d 60%, #f06a00)`, appliqué au texte avec `background-clip: text`
- Liseré du bouton « Demander à l'IA » : `linear-gradient(110deg, #2d00f7, #f4001d, #f21a00, #dd3700, #f06a00, #f28900)`, sur 1 px, posé par masque
- Bandeau IA : `linear-gradient(90deg, #2d00f7, #f4001d 26%, #f21a00 44%, #dd3700 62%, #f06a00 81%, #f28900)`, plus le shader WebGL (§ 6.1)

**Jetons des graphiques**, posés sur `[data-charts]` :

| Jeton | Valeur |
|---|---|
| `--surface-white` | `#fff` |
| `--surface-muted` | `#262626` (pastille de l'axe active) |
| `--surface-disable` | `#f7f7f7` |
| `--surface-subdued` | `#d1d1d1` |
| `--fg-loud` | `#171717` |
| `--fg-soft` | `#a3a3a3` |
| `--fg-white` | `#fff` |
| `--border-soft` | `#ebebeb` |
| `--icon-soft` | `#a3a3a3` |
| Violet | `--primary-purple-300` `#c172ff`, `--primary-purple-500` `#a22dff` |
| Bleu | `--primary-blue-300` `#5aa8f9`, `--primary-blue-500` `#097df6` |
| Orange | `--primary-orange-100` `#fdd4b8`, `--primary-orange-300` `#fca165`, `--primary-orange-500` `#fa7319`, `--primary-orange-700` `#b25212` |
| Vert | `--primary-green-100` `#b6e5c8`, `--primary-green-300` `#60c687`, `--primary-green-500` `#12aa4c` |

### 2.3 Rayons

| Élément | Rayon |
|---|---|
| Cadre de verre | 15 px |
| Fenêtre | 10 px |
| Cartes de graphique | 11 px |
| Cartes « À venir », « Devis » et « Indicateurs » | 8 px |
| Tuile d'icône | 7 px |
| Recherche | 7 px |
| Lignes du menu, bouton IA, vignette document, bloc indicateurs | 6 px |
| Logo « L » | 6 px |
| Puces de statut | 5 px |
| Touche ⌘K | 4 px |
| Fonds de texte du bandeau IA | 4 px |
| Avatars, compteurs, points de frise | 999 px (cercle) |

### 2.4 Ombres

- **Verre** (le `::before` du cadre) : `inset 0 1px rgba(255,255,255,.9), 0 0 0 1px rgba(32,35,34,.06), 0 18px 44px -18px rgba(32,35,34,.22)`, avec `backdrop-filter: blur(14px) saturate(1.4)`.
- **Fenêtre posée dans le verre** : `0 0 0 1px rgba(32,35,34,.05), 0 1px 3px rgba(32,35,34,.06)`.
- **Ligne active du menu** : `0 0 0 1px #e9e9e9, 0 1px 2px rgba(0,0,0,.05)`.
- **Tuiles d'icône noires** (À venir, Dépenses) : fond `#292929` avec un reflet en haut, `linear-gradient(#fff3 4.1%, #fff0 43.9%)`, un filet haut `#ffffff26` et l'ombre `inset 0 1px 1px #ffffff4d, 0 40px 16px #0b0b0b03, 0 23px 14px #0808080d, 0 10px 10px #05050517, 0 3px 6px #0000001a`.

### 2.5 Icônes

Le jeu d'icônes est **Solar** (480 Design, libre), disponible via Iconify sous le préfixe `solar:`. Tailles : 16 px dans le menu, 14 px pour la recherche et le sélecteur de société, 15 px pour les flèches d'historique.

| Emplacement | Icône |
|---|---|
| Bascule de panneau | `solar:panel-right-outline` |
| Précédent / suivant | `solar:alt-arrow-left-outline` / `alt-arrow-right-outline` |
| Sélecteur de société | `solar:sort-vertical-bold` |
| Recherche | `solar:magnifier-outline` |
| Accueil | `solar:home-smile-bold` |
| À valider | `solar:inbox-line-bold` |
| Ventes | `solar:users-group-rounded-bold` |
| Achats | `solar:wallet-money-bold` |
| Stock | `solar:calendar-date-bold` |
| Banque | `solar:shield-check-bold` |
| Comptabilité | `solar:chart-2-bold` |
| Documents | `solar:document-text-bold` |
| Réglages | `solar:settings-minimalistic-bold` |
| Fil d'Ariane (séparateur) | `solar:alt-arrow-right-outline` |
| Partager | `solar:square-share-line-outline` |
| Discussion | `solar:dialog-2-outline` |
| Aide | `solar:question-circle-outline` |
| À facturer, Dépenses du projet | `solar:wallet-money-outline` |
| Fin de projet | `solar:calendar-mark-outline` |
| Devis | `solar:document-text-outline` |
| Indicateurs | `solar:target-outline` |
| Activité | `solar:history-outline` |
| Frise d'activité (dans l'ordre) | `file-check-outline`, `passport-outline`, `users-group-rounded-outline`, `transfer-horizontal-outline`, `clipboard-check-outline`, `bill-list-outline`, `calendar-mark-outline` |

Trois icônes sont dessinées à la main ; leur SVG exact figure dans l'annexe B :

- **l'étincelle à quatre branches** de « Demander à Omega » et « Résumé de l'IA » : `<path d="M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"/>` dans un viewBox de 20 × 20, remplie avec `currentColor` ;
- **la bulle + étincelle** du bouton « Demander à l'IA » (17 px, trait de 1,5) ;
- **les trois points verticaux** « Plus d'options » (18 px, trait de 1,5).

---

## 3. La scène autour de la fenêtre

La fenêtre ne flotte pas sur un fond uni. Elle est posée sur une scène (`.sb-stage`) :

- `padding: 30px 30px 56px` ;
- **quatre filets de repère** `#dcdcda` de 1 px qui dépassent :
  - deux horizontaux, sur toute la largeur, à 30 px du haut et à 56 px du bas ;
  - deux verticaux, sur toute la hauteur, à 30 px de chaque bord ;
  - ils forment un cadre de type « plan d'architecte » autour de la fenêtre (voir `captures/scene-1440.png`) ;
- la section elle-même est bordée haut et bas par `1px solid #dcdcda`.

Les marges latérales de la page sont de 72 px au-delà de 1280 px, 52 px sur tablette et 32 px sur téléphone, avec une largeur maximale de 1920 px.

---

## 4. Le cadre de verre et la fenêtre

```
.sb-glass   (cadre de verre)  1236 × 804 px à 1440 px de large
 └─ .sb-app (la fenêtre)      1226 × 794 px
```

**Le cadre de verre** (`.platform-glass`) :

- `padding: 5px` et `border-radius: 15px` ;
- un `::before` en position absolue, avec :
  - le fond `linear-gradient(160deg, rgba(255,255,255,.62), rgba(255,255,255,.22) 55%, rgba(255,255,255,.4))` ;
  - la bordure `1px solid rgba(255,255,255,.85)` ;
  - le flou `backdrop-filter: blur(14px) saturate(1.4)` ;
  - l'ombre du § 2.4.

**La fenêtre** (`.sb-app`) :

- fond `#fff`, `border-radius: 10px`, `overflow: hidden`, texte `#202020` à 12 px ;
- une **grille** :

```css
display: grid;
grid-template-columns: clamp(184px, 18%, 216px) minmax(0, 1fr);
grid-template-rows: 44px 1fr;
```

| Zone | Position | Contenu |
|---|---|---|
| `.sb-topbar` | ligne 1, colonne 1 | les feux de la fenêtre, au-dessus de la barre latérale |
| `.sb-sidebar` | ligne 2, colonne 1 | la barre latérale (216 × 750 px) |
| `.sb-app-main` | lignes 1-2, colonne 2 | toute la partie droite |

---

## 5. Les zones, une par une (valeurs à 1440 px)

### 5.1 Coin des feux (`.sb-topbar`, en haut à gauche)

- Hauteur 44 px, fond `#fafafa`, filet droit et filet bas `1px #e5e5e5`.
- `.sb-window-controls` : `padding: 0 12px 0 14px`, `gap: 14px`.
- **Feux** : trois ronds de 12 px, espacés de 8 px (couleurs au § 2.2).
- La **bascule de panneau** (16 px, `#8a8a8a`) est poussée à droite (`margin-left: auto`). Les **flèches** suivent (15 px, `gap: 6px`) : la flèche « précédent » en `#525252`, la flèche « suivant » désactivée en `#d4d4d4`.

### 5.2 Barre latérale (`.sb-sidebar`)

- Fond `#fafafa`, filet droit `1px #e5e5e5`, `padding: 12px 10px`, colonne flexible, `gap: 2px`, texte `#525252`.

**Société** (`.sb-workspace`) :

- `padding: 4px 6px 10px`, `gap: 8px` ;
- un carré de 22 px avec `border-radius: 6px` et le dégradé de marque à 135°, portant un « L » blanc de 11 px en graisse 700 ;
- le nom « Holding Laurent » en 13 px, graisse 600, interlettrage −0,01em, `#171717` ;
- l'icône de tri (14 px, `#a3a3a3`) à droite.

**Recherche** (`.sb-search`) :

- fond `#fff`, bordure `1px #e5e5e5`, `border-radius: 7px`, `padding: 6px 8px`, `margin-bottom: 8px` ;
- le texte « Rechercher » en 12 px `#a3a3a3` ;
- la touche « ⌘K » : 10 px `#737373`, fond `#fafafa`, bordure `1px #e5e5e5`, `border-radius: 4px`, `padding: 1px 5px`.

**Menu** (`.sb-nav li`) :

- `padding: 6px 8px`, `gap: 9px`, `border-radius: 6px`, 12,5 px ;
- icône 16 px `#171717`, `gap: 1px` entre les lignes ;
- le **compteur** (`em`) : 11 px `#a3a3a3`, chiffres tabulaires ;
- la **pastille** « 3 » : fond `#f4001d`, texte blanc 10 px en graisse 600, `min-width: 18px`, `padding: 1px 5px`, rayon 999 px ;
- la **ligne active** « Ventes » : fond `#fff`, texte `#171717` en graisse 550, ombre du § 2.4 ;
- la ligne **« Demander à Omega »** : étincelle 16 px en `#f4001d`, texte en dégradé de marque en graisse 550.

**Intertitres** « Gestion » et « Sociétés » (`.sb-nav-label`) : 10,5 px, graisse 550, `#a3a3a3`, interlettrage +0,02em, `margin: 14px 8px 4px`.

**Points des sociétés** : 8 × 8 px avec `border-radius: 3px` (des carrés arrondis, pas des ronds), `margin: 0 4px`.

**Pied** (`.sb-sidebar-foot`) : collé en bas (`margin-top: auto`), contient « Réglages » puis le bloc utilisateur :

- filet haut `1px #e5e5e5`, `padding: 8px 6px 2px` ;
- avatar de 26 px ;
- le nom « Alice Morel » en 12 px, graisse 550, `#171717` ;
- le rôle « Administration » en 10,5 px `#a3a3a3`.

### 5.3 Barre du haut (`.sb-record-header`)

- Hauteur **44 px**, `padding: 0 12px 0 16px`, `gap: 16px`, sans retour à la ligne, filet bas `1px #e5e5e5`.
- **Fil d'Ariane** : 12 px, `gap: 6px`, séparateurs 14 px `#c4c4c4`. Le dernier élément, « Anne-Marie Roux », est en `#171717` et graisse 550. Les précédents sont en `#737373`.
- **Outils**, poussés à droite : `gap: 10px`, 12 px, `#737373`.
  - **Pile d'avatars** : quatre ronds de 24 px avec une bordure blanche de 2 px, superposés de −5 px. Chaque avatar a une bordure de couleur : bleu `#3b82f6`, vert `#16a34a`, rouge `#ef4444` en **pointillés**, et le compteur « +1 » cerclé de `#d4d4d4` (texte 9 px, fond `#f1f1f1`).
  - « Partager » : icône puis texte.
  - Un séparateur de 1 × 18 px `#e5e5e5` avec `margin: 0 4px`.
  - Les boutons Discussion, Aide et Plus d'options.
  - Un second séparateur.
  - **« Demander à l'IA »** : `padding: 6px 8px`, `border-radius: 6px`, texte `#404040`, icône de 17 px. Son liseré est un `::before` avec `padding: 1px`, le dégradé de marque à 110° et le masque `content-box exclude`, ce qui donne un **contour en dégradé** sans fond.

### 5.4 En-tête de fiche (`.sb-record-bar`)

- Rangée flexible, `justify-content: space-between`, `padding: 0 18px 0 16px`, filet bas `1px #e5e5e5`.
- **Identité** : `padding: 12px 0`, `gap: 10px`.
  - Avatar de **36 px** avec un double anneau `0 0 0 2px #fff, 0 0 0 3px #e5e5e5`. Son image est un SVG d'initiales « AR » sur fond `#4a6078` (fourni dans `assets/`).
  - Le nom « Anne-Marie Roux » en **15 px**, graisse 600, interlettrage −0,02em.
  - La puce « À jour » à 8 px du nom : 10 px, vert `#16a34a` sur `rgba(22,163,74,.1)`, `padding: 2px 5px`, rayon 5 px, avec un point de 4 px en `currentColor` à 5 px du texte.
  - La ligne d'identité « Roux Conseil · Bordeaux · Maison Laurent SAS » en 11,5 px, à 2 px sous le nom.
- **Onglets** (`.sb-record-tabs`), à droite :
  - `gap: 18px`, 12 px, `#737373` ;
  - chaque onglet occupe toute la hauteur de la barre et centre son texte verticalement ;
  - l'**onglet actif** « Vue d'ensemble » est en `#171717` et graisse 550, souligné d'un trait de **2 px** `#171717` (rayon 2 px) posé à `bottom: -1px`, qui recouvre le filet de la barre.

### 5.5 Corps (`.sb-record-body`)

```css
display: grid;
grid-template-columns: minmax(0, 2fr) minmax(240px, 1fr);
```

| Colonne | Classe | Réglages | Taille à 1440 px |
|---|---|---|---|
| Gauche | `.sb-record-main` | `padding: 16px`, colonne flexible, `gap: 16px` | 673 px |
| Droite | `.sb-record-side` | `padding: 16px 16px 16px 0`, `gap: 16px` | 337 px |

**Titres de bloc** (`.sb-record h3`) : 11 px, graisse 550, `#737373`, interlettrage +0,01em, icône 14 px `#a3a3a3` à 6 px, `margin-bottom: 8px`.

#### a) Bandeau « Résumé de l'IA » (641 × 125 px)

Le bandeau superpose trois couches :

1. **Le fond coloré** : un `::before` qui porte le dégradé de marque à 90° (§ 2.2), une fine hachure à 23° (`repeating-linear-gradient(23deg, rgba(255,255,255,.07) 0, transparent .8px, rgba(38,14,44,.063) 1.4px, rgba(255,255,255,.07) 2.1px)`) et un liseré intérieur `inset 0 0 0 1px rgba(32,16,29,.05)`.
2. **Le ruban de fibres animé** : un canvas WebGL (`<RubanFibre variante="droit" />`, annexe C) posé en `absolute inset:0`. C'est lui qui fait les filaments diagonaux qui ondulent lentement.
3. **Un masque** sur les deux premières couches, `mask-image: linear-gradient(transparent, rgba(0,0,0,.7))`. La couleur naît donc du blanc en haut et se renforce vers le bas. C'est ce fondu qui donne l'aspect « aurore ».

Par-dessus, le **contenu**, avec `margin: 0` et `padding: 17px` :

- **l'étiquette** « Résumé de l'IA » : fond `rgba(32,16,29,.77)` (un aubergine presque noir), texte blanc en **14 px** et graisse 550, étincelle de 20 px, `padding: 6px 9px`, `border-radius: 4px`, largeur ajustée au contenu ;
- **le paragraphe** : le même fond sombre, texte blanc en 12 px avec un interligne de 1,65, `padding: 6px 9px`, rayon 4 px, à 4 px sous l'étiquette.

L'effet obtenu ressemble à deux étiquettes sombres collées sur une bande de couleur.

#### b) « À venir »

- Une grille de **2 colonnes**, `gap: 8px`.
- Chaque carte : bordure `1px #e5e5e5`, rayon 8 px, `padding: 10px`, `gap: 10px`.
- **Tuile d'icône** : 30 × 30 px, rayon 7 px, en style « noir brillant » (§ 2.4), icône blanche.
- Le titre « À facturer » en 12 px, graisse 550. La ligne de détail en 11 px `#737373`, coupée par des points de suspension.
- La puce **« Dans 13 jours »**, poussée à droite : 10 px, graisse 500, `#525252` sur `#f5f5f5`, `padding: 3px 7px`, rayon 5 px.

#### c) Cartes « Devis » et « Indicateurs de novembre »

- Une grille de 2 colonnes, `gap: 8px`. Chaque carte : bordure `1px #e5e5e5`, rayon 8 px, `padding: 12px`.

**Devis** :

- un **document** sur fond `#fafafa` (rayon 6 px, `padding: 8px`, `gap: 10px`) qui contient :
  - une **vignette de page** de 26 × 32 px : fond blanc, bordure `1px #e5e5e5`, rayon 3 px, ombre `0 1px 2px rgba(0,0,0,.05)`. Elle porte quatre traits de 1,5 px `#d4d4d4`, le 2ᵉ à 70 % de large, le 4ᵉ **orange `#f06a00`** à 50 % ;
  - le nom « Devis signé.pdf » en 12 px et graisse 550, avec la mention « Signé le 28 oct. · 6 pages » en 10,5 px `#737373` ;
- puis une **liste de termes** (`dl`) : 11,5 px, `gap: 7px`, libellés `#737373` à gauche, valeurs `#171717` en graisse 500 et chiffres tabulaires à droite.

**Indicateurs** :

- la même liste, sur un fond `#fafafa` (rayon 6 px, `padding: 8px`) ;
- chaque valeur est une **barre de progression** de 56 × 4 px (fond `#ebebeb`, remplissage `#262626`, rayon 99 px) suivie du ratio « 9/12 », aligné à droite sur 34 px de large ;
- en pied, un filet **en pointillés** `1px dashed #e5e5e5` (`margin-top` et `padding-top` de 10 px), puis « Mois en cours » avec la puce verte « Dans les temps » à gauche et « 76 % » à droite en **18 px**, graisse 600, interlettrage −0,02em.

#### d) Carte « Facturé à ce jour / Encaissé à ce jour » (641 × 184 px)

C'est un composant de graphique **rendu à `zoom: .72`**. Toutes les valeurs ci-dessous sont les valeurs **avant** ce zoom : il faut les multiplier par 0,72 pour obtenir le rendu à l'écran.

- Carte : bordure `1px #e5e5e5`, rayon 11 px, `padding: 18px`, `gap: 18px`, fond blanc.
- **Deux chiffres côte à côte** : le libellé en 16 px, graisse 500, `#a3a3a3`, puis le montant en **32 px**, graisse 600, `#171717`, interligne 1, avec `gap: 10px` entre les deux. À droite, le bouton **« Voir la facture »** : pilule blanche, ombre `0 1px 2px rgb(40 40 40/.08), 0 0 0 1px #ececec`, texte en 16 px et graisse 500, sans icône (son SVG est masqué).
- Un **filet** de 1 px `#ebebeb`.
- **La jauge « par poste »** : 99 bâtonnets verticaux, chacun fait de deux rectangles :
  - un rectangle coloré de 5 × 74 px, rayon 2,5 px ;
  - un reflet blanc de 3 × 72 px à `fill-opacity: .19`, posé à l'intérieur ;
  - le **pas** entre deux bâtonnets est de **8,663 px** ;
  - le **premier bâtonnet de chaque poste** est un repère plus haut (126 px) qui monte jusqu'à l'étiquette du poste.

| Poste | Part | Bâtonnets | Couleurs, dans l'ordre |
|---|---|---|---|
| Prestation | 75 % | 74 | 33 en `#c172ff`, puis 41 en `#a22dff` |
| Fournitures | 10 % | 11 | 7 en `#5aa8f9`, puis 4 en `#097df6` |
| Déplacements | 9 % | 8 | 5 en `#fdd4b8`, 1 en `#fca165`, 2 en `#fa7319` |
| Options | 6 % | 6 | 4 en `#b6e5c8`, 1 en `#60c687`, 1 en `#12aa4c` |

- Les **étiquettes de poste** sont en position absolue, en haut de chaque poste : le nom en 12 px, graisse 500, `#a3a3a3`, tronqué par des points de suspension (« Déplac… », « Opti… »), puis la part en 14 px, graisse 500, `#171717`.

#### e) Carte « Dépenses du projet » (colonne de droite, 321 × 302 px)

Même composant de graphique, lui aussi en **`zoom: .72`**. Les valeurs ci-dessous sont celles avant zoom.

**En-tête** :

- une tuile d'icône de 44 px (rayon 13,2 px) en style noir brillant (§ 2.4) ;
- le titre « Dépenses du projet » en **20 px**, graisse 600 ;
- le sous-titre « 7 048,50 € depuis le devis · 28 oct. » en 16 px, graisse 500, `#a3a3a3` ;
- à droite, un bouton rond « … » de 36 px (pilule blanche cerclée `#ececec`).

**Valeur mise en avant** : le libellé « Prestation » en 16 px `#a3a3a3`, puis « 2 578,08 € · 37 % » en **32 px**, graisse 600.

**Colonnes 3D** (`spend-column-chart`) :

- 6 colonnes en **prisme isométrique** (face gauche, face droite et dessus en losange), réparties en flex avec `gap: 8px` dans une zone de 208,9 px de haut. Chaque colonne est un SVG de viewBox `0 0 48 188.921` étiré en hauteur (`preserveAspectRatio="none"`). Les tracés exacts sont dans l'annexe B, encadré B.2.
- **La colonne active** (Prestation) est orange :
  - les faces suivent `linear-gradient(--primary-orange-100 → --primary-orange-300)` (`#fdd4b8` → `#fca165`) ;
  - le dessus est en `#fdd4b8` ;
  - les arêtes sont tracées en blanc.
- **Les autres colonnes** sont grises :
  - les faces suivent `#f7f7f7` → `#d1d1d1` ;
  - le dessus est en `#d1d1d1` ;
  - l'ensemble est à **opacité 0,32**.
- Les **hauteurs** sont proportionnelles aux montants : 2 578 €, 65 €, 394 €, 450 €, 2 225 € et 1 336 €.
- La **valeur** est écrite au-dessus de chaque colonne : en 16 px, graisse 600 et orange `#fa7319` pour la colonne active ; en 16 px, graisse 500 et `#a3a3a3` pour les autres.
- Un **voile blanc** recouvre le bas des colonnes (`linear-gradient(transparent → #fff à 83,58 %)`, posé à `top: 151px`, sur 58 px de haut) pour les faire disparaître vers l'axe.
- **Axe** : 6 libellés (14 px, `#a3a3a3`). Sous la colonne active se place une **pastille** `#262626` (rayon 8 px) avec le libellé en blanc, graisse 600.
- **La largeur d'une colonne** est calculée en JavaScript : 75 % de sa case, entre 2 et 48 px, soit `0.75 × (largeur − 8 × 5) / 6`. Elle est recalculée à chaque redimensionnement.
- Sur l'accueil, **aucun clic ne change la colonne active** : c'est toujours Prestation.

#### f) « Activité » (frise)

- Une liste verticale de **311 px de haut au maximum**, qui **défile** (`overflow-y: auto`) avec la barre de défilement masquée et `overscroll-behavior: contain`. La 7ᵉ entrée est coupée par le bas, ce qui est voulu.
- Chaque entrée : `padding: 9px 0`, `gap: 10px`.
- **Point** : rond de 25 px, fond blanc, bordure `1px #e5e5e5`, icône `#525252`.
- **Trait vertical** : 1 px `#e5e5e5` qui relie les points (`left: 12px`, de `top: 33px` à `bottom: -9px`). Il n'apparaît pas sous la dernière entrée.
- **Texte** : 11,5 px, interligne 1,4, `#525252`. Le début de phrase en gras (« **Devis signé** ») est en `#171717` et graisse 550. La source et la date (« Signature électronique · 28 oct. ») sont en 10,5 px `#a3a3a3`, à 2 px sous le texte.

---

## 6. Ce qui bouge

1. **Le ruban de fibres** du bandeau IA (`RubanFibre`, variante « droit ») : un shader WebGL qui fait ondoyer les fibres en continu.
   - Palette : `#2D00F7, #F4001D, #F21A00, #DD3700, #F06A00, #F28900`.
   - 30 images par seconde au maximum.
   - L'animation s'arrête quand le bandeau sort de l'écran ou que l'onglet est caché.
   - Si l'utilisateur a activé `prefers-reduced-motion`, une seule image fixe est dessinée.
   - Le code complet est dans l'annexe C.
2. **L'entrée du graphique des dépenses**, jouée une seule fois quand un quart du graphique devient visible :

   | Élément | Animation | Départ | Durée | Courbe |
   |---|---|---|---|---|
   | Tuile d'icône | de `scale(.6)` et opacité 0 à l'état normal | 0 ms | 700 ms | outBack 1,8 |
   | Libellé et montant mis en avant | montent de 6 px, un élément toutes les 80 ms | 100 ms | 600 ms | — |
   | Montant mis en avant | compte de 0 à sa valeur | 150 ms | 1 400 ms | outExpo |
   | Colonnes | poussent depuis 0 avec leur valeur au-dessus, qui compte en même temps, une colonne toutes les 70 ms | 250 ms | 1 100 ms | outExpo |
   | Libellés de l'axe | montent de 4 px, un libellé toutes les 50 ms | 350 ms | 600 ms | — |
   | Pastille noire | de `scale(.7)` à l'état normal | après la colonne active | 500 ms | outBack 1,7 |

3. **La jauge « Facturé / Encaissé »** :
   - à l'entrée, les montants comptent et les bâtonnets poussent de gauche à droite ; chaque repère rebondit légèrement et fait apparaître son étiquette ;
   - au survol, les bâtonnets du poste visé se soulèvent (transition `transform 300ms cubic-bezier(.5,1,.89,1)`, avec l'origine en bas), les autres postes pâlissent et une info-bulle donne le poste, son montant et sa part ;
   - le nombre de bâtonnets dépend de la largeur réelle : un bâtonnet tous les 937/108 ≈ 8,68 px, répartis au prorata des montants. Une étiquette disparaît quand il lui reste moins de 28 px.
4. Aucune autre animation. La fenêtre elle-même est statique.

---

## 7. Comportement selon la largeur

| Largeur | Ce qui change |
|---|---|
| > 1100 px | Disposition décrite ci-dessus. La barre latérale vaut `clamp(184px, 18%, 216px)`. |
| ≤ 1100 px | La barre latérale est fixée à 184 px. |
| ≤ 1000 px | Le corps passe sur **une colonne** : « Dépenses » et « Activité » descendent sous la colonne principale, et la colonne de droite prend `padding: 0 16px 16px`. Les marges de la scène passent à `30px 18px`. |
| ≤ 900 px | L'en-tête de fiche passe à la ligne : les onglets prennent une rangée entière de 38 px de haut. La pile d'avatars, « Partager » et le premier séparateur sont masqués. |
| ≤ 767 px | Les cartes « Devis » et « Indicateurs », ainsi que toute la colonne de droite, sont masquées. |
| ≤ 760 px | La fenêtre passe sur **une colonne** et la barre latérale disparaît. Les feux restent en haut, sans fond gris ; la bascule et les flèches sont masquées. |
| ≤ 600 px | « À venir » passe sur une colonne. Les onglets se resserrent (`gap: 14px`) et l'en-tête de fiche prend `padding: 0 14px`. Le fil d'Ariane ne garde que « Clients › … ». Des outils, seul « Demander à l'IA » reste. |

Voir `captures/fenetre-1024.png` et `captures/fenetre-390.png`.

---

## 8. Contenu exact (textes)

- **Barre latérale** : « Holding Laurent » · « Rechercher » · « ⌘K » · Accueil · À valider (3) · Demander à Omega · *Gestion* · Ventes (42) · Achats · Stock · Banque · Comptabilité · Documents · *Sociétés* · Maison Laurent SAS · Alpes Distribution · Jura Services · Réglages · Alice Morel / Administration.
- **Barre du haut** : Ventes › Clients › Anne-Marie Roux · « +1 » · Partager · « Demander à l'IA ».
- **Fiche** : Anne-Marie Roux · « À jour » · « Roux Conseil · Bordeaux · Maison Laurent SAS » · onglets Vue d'ensemble, Devis, Factures, Documents, Stock, Activité.
- **Résumé de l'IA** : « Anne-Marie Roux a signé son devis le 28 oct. L'acompte est encaissé, le matériel commandé et la livraison planifiée. La facture part le 27 nov. et le point de fin de projet suit le 3 fév. »
- **À venir** : À facturer, « Ven. 27 nov. · 5 450 € HT », Dans 13 jours · Fin de projet, « Mer. 3 fév. · avec Rémi Lambert », Dans 81 jours.
- **Devis** : Devis signé.pdf, « Signé le 28 oct. · 6 pages » · Début 3 nov. 2026 · Durée 3 mois · Acompte 30 % · Paiement À 30 jours.
- **Indicateurs de novembre** : Étapes faites 9/12 · Factures émises 4/5 · Livraisons faites 3/4 · Paiements reçus 11/15 · Mois en cours, « Dans les temps », 76 %.
- **Facturé / Encaissé** : 3 019,50 € · 2 066,95 € · Voir la facture · Prestation 75 %, Fournitures 10 %, Déplacements 9 %, Options 6 %.
- **Dépenses du projet** : « 7 048,50 € depuis le devis · 28 oct. » · Prestation 2 578,08 € · 37 % · colonnes Prestation 2,6 k€, Envoi 65 €, Matériel 394 €, Licences 450 €, Intérim 2,2 k€, Location 1,2 k€.
- **Activité** :
  1. Devis signé par Anne-Marie Roux et Rémi (Signature électronique · 28 oct.)
  2. Acompte rapproché avec le devis (Banque · 30 oct.)
  3. Projet ouvert, suivi par Rémi Lambert (Ventes · 31 oct.)
  4. Commande de matériel passée chez Papeteries Dumas (Achats · 2 nov.)
  5. Stock réservé pour 18 articles, selon le devis (Stock · 3 nov.)
  6. Facture de location de 1 240 € validée et saisie (Comptabilité · 5 nov.)
  7. Fin de projet prévue le 3 fév. (Agenda · 6 nov.)

Les montants utilisent l'espace insécable française (`&nbsp;`) avant « € » et « % ».

---

## 9. Pièges à éviter

1. **Ne pas remplacer Google Sans** par Inter ou par la police système : les chasses et la hauteur des titres changent, et l'écran ne ressemble plus.
2. **Garder la graisse 550** : elle sert pour l'onglet actif, les titres de bloc et les noms. 500 paraît trop maigre et 600 trop gras.
3. **Le zoom de 0,72 des deux graphiques** : si on le retire, il faut diviser toutes leurs tailles par 0,72 à la main. Sans cela, les graphiques paraissent 40 % trop gros.
4. **Le bandeau IA n'est pas une image.** Un simple dégradé CSS rend 80 % de l'effet. Pour le 1:1, il faut le shader de l'annexe C, sous le masque `transparent → 70 %`.
5. **Le liseré en dégradé** du bouton « Demander à l'IA » se fait par masque (`mask-composite: exclude`), pas avec `border-image`, qui ne prend pas en compte les coins arrondis.
6. Les ombres du verre et de la fenêtre sont des **filets à 5-6 % d'opacité**, pas des ombres portées grises : rester léger.
7. Les **points des sociétés sont des carrés arrondis** (rayon 3 px), pas des ronds.

---

## Annexe A : CSS exact

### A.1 Règles propres au bloc (`sb-*`, verre, fenêtre)

Le préfixe `:where(.sx)` du site a été retiré. Chez nous, ces règles sont toutes portées par une racine `.sx`.

```css
.platform-illustration{border-top:1px solid var(--platform-line);background:#edeee8 radial-gradient(#c5c9bd66 .6px,#0000 .6px) 0 0/12px 12px;justify-content:center;align-items:center;min-height:430px;padding:44px clamp(18px,4vw,64px) 50px;display:flex}
.platform-app{background:#fff;border:1px solid #d9ddd3;border-radius:10px;width:100%;max-width:650px;font-size:12px;overflow:hidden;box-shadow:0 3px 5px #2c342006,0 20px 44px -26px #28362040}
.platform-app-mark{color:#3e503f;font-size:22px}
@media (max-width:1000px){
  .platform-illustration{min-height:400px;padding:30px 18px}
}
@media (max-width:760px){
  .platform-illustration{min-height:360px;padding:24px 12px 32px}
}
.platform-app.platform-payroll{border:0;max-width:840px;box-shadow:0 12px 40px -12px #2023221f}
.platform-payroll .platform-panel-header p,.platform-payroll .platform-app-mark{color:#737373}
.platform-illustration{--illustration-line:#e5e5e5;--illustration-muted:#737373}
.platform-illustration .platform-app,.platform-onboarding,.platform-insights{max-width:840px}
.platform-illustration .platform-app{color:#202020;border:0;box-shadow:0 12px 40px -12px #2023221f}
.platform-illustration .platform-panel-header{border-color:var(--illustration-line);flex-wrap:wrap;gap:12px;padding:12px 20px 12px 14px}
.platform-illustration .platform-panel-header p{color:var(--illustration-muted)}
.platform-illustration .platform-status{color:#16a34a;background:#16a34a1a;border-radius:5px;padding:4px 6px;font-size:10px}
.platform-illustration .platform-status.is-warning{color:#f06a00;background:#f06a001a}
.platform-illustration .platform-status i{background:currentColor}
.platform-illustration .platform-shared-review{width:auto;box-shadow:none;margin:16px;padding:17px}
.platform-onboarding>.platform-app{-webkit-mask-image:linear-gradient(90deg,#000 0% 48%,#000000e0 60%,#00000059 77%,#0000 96%);mask-image:linear-gradient(90deg,#000 0% 48%,#000000e0 60%,#00000059 77%,#0000 96%)}
@media (max-width:600px){
  .platform-onboarding>.platform-app{-webkit-mask-image:none;mask-image:none}
}
.platform-illustration .platform-leave-summary .platform-status{color:#fff;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);background:#20101dc4;border:1px solid #ffffff2e;border-radius:999px;gap:6px;padding:5px 10px 5px 8px;font-size:11px;font-weight:500;line-height:1.2}
.platform-illustration .platform-leave-summary .platform-status i{background:#4ade80;width:6px;height:6px;box-shadow:0 0 0 2px #4ade8040}
.platform-illustration .platform-leave-summary .platform-leave-note .platform-status{color:#262626;-webkit-backdrop-filter:none;backdrop-filter:none;background:#fff;border:0}
.platform-illustration .platform-leave-summary .platform-leave-note .platform-status i{background:#16a34a;box-shadow:0 0 0 2px #16a34a2e}
.platform-illustration .platform-leave-summary .platform-leave-note .platform-status{gap:4px;padding:3px 7px 3px 6px;font-size:10px}
.platform-illustration .platform-leave-summary .platform-leave-note .platform-status i{width:5px;height:5px;box-shadow:0 0 0 1.5px #16a34a2e}
.platform-illustration .platform-status.is-muted{color:#737373;background:#f5f5f5}
.platform-illustration .platform-agent-note .platform-status{color:#262626;background:#fff;border-radius:999px;gap:4px;padding:3px 7px 3px 6px;font-size:10px;font-weight:500;line-height:1.2}
.platform-illustration .platform-agent-note .platform-status i{background:#16a34a;width:5px;height:5px;box-shadow:0 0 0 1.5px #16a34a2e}
.platform-illustration .platform-allocation-chart{--font-charts-rounded:var(--font-google-sans), Arial, sans-serif;border-radius:10px;width:100%;max-width:840px;box-shadow:0 12px 40px -12px #2023221f}
.platform-illustration .platform-allocation-chart{background:#fff;gap:0;padding:0}
.platform-illustration .platform-question{width:fit-content;max-width:min(560px,100%);box-shadow:none;background:0 0;border:0;border-radius:0;align-items:flex-end;gap:10px;margin:0 0 16px auto;padding:0;display:flex}
.platform-illustration .platform-question .platform-requester-avatar[data-slot=avatar]{width:28px;height:28px;box-shadow:0 0 0 2px #fff,0 2px 6px -1px #0000002e}
.platform-glass{isolation:isolate;border-radius:15px;width:100%;max-width:850px;padding:5px;position:relative}
.platform-glass:before{content:"";z-index:-1;pointer-events:none;border-radius:inherit;-webkit-backdrop-filter:blur(14px)saturate(1.4);backdrop-filter:blur(14px)saturate(1.4);background:linear-gradient(160deg,#ffffff9e,#ffffff38 55%,#fff6);border:1px solid #ffffffd9;position:absolute;inset:0;box-shadow:inset 0 1px #ffffffe6,0 0 0 1px #2023220f,0 18px 44px -18px #20232238}
.platform-glass:has(>.platform-onboarding):before{-webkit-mask-image:linear-gradient(90deg,#000 0% 48%,#000000e0 60%,#00000059 77%,#0000 96%);mask-image:linear-gradient(90deg,#000 0% 48%,#000000e0 60%,#00000059 77%,#0000 96%)}
@media (max-width:600px){
  .platform-glass:has(>.platform-onboarding):before{-webkit-mask-image:none;mask-image:none}
}
.platform-glass>.platform-app,.platform-glass>.platform-onboarding>.platform-app{border-radius:10px;max-width:none;box-shadow:0 0 0 1px #2023220d,0 1px 3px #2023220f}
.platform-glass>.platform-onboarding{max-width:none}
.sb-section{border-top:1px solid var(--platform-line);border-bottom:1px solid var(--platform-line)}
.sb-intro{padding-top:72px}
.sb-intro h2{max-width:900px}
.sb-ctas{flex-wrap:wrap;gap:12px;margin-top:24px;display:flex}
.sb-stage{border-top:0;min-height:0;padding:30px 30px 56px;position:relative}
.sb-stage:before,.sb-stage:after{content:"";pointer-events:none;position:absolute}
.sb-stage:before{background:linear-gradient(#dcdcda,#dcdcda) top/100% 1px no-repeat,linear-gradient(#dcdcda,#dcdcda) bottom/100% 1px no-repeat;inset:30px 0 56px}
.sb-stage:after{background:linear-gradient(#dcdcda,#dcdcda) 0/1px 100% no-repeat,linear-gradient(#dcdcda,#dcdcda) 100%/1px 100% no-repeat;inset:0 30px}
.sb-visual{flex-direction:column;gap:14px;width:100%;min-width:0;display:flex}
.sb-stage .sb-glass{width:100%;min-width:0;max-width:none}
.platform-illustration .sb-record{max-width:none;font-size:12px}
.platform-illustration .sb-record-header{flex-wrap:nowrap;gap:16px;height:44px;padding:0 12px 0 16px}
.sb-record-header .sb-breadcrumb{flex:0 auto}
.sb-record-header .platform-payroll-tools{flex:none}
.sb-record-bar{border-bottom:1px solid var(--illustration-line);justify-content:space-between;align-items:stretch;gap:12px 24px;padding:0 18px 0 16px;display:flex}
.sb-record-bar .sb-record-identity{padding:12px 0}
.sb-record-bar .sb-record-tabs{border-bottom:0;min-width:0;margin-left:auto;padding:0}
.sb-record-bar .sb-record-tabs span{align-items:center;padding:0;display:flex}
.sb-record-bar .sb-record-identity>div{white-space:nowrap}
@media (max-width:900px){
  .sb-record-bar{flex-wrap:wrap}
  .sb-record-bar .sb-record-identity{padding-bottom:0}
  .sb-record-bar .sb-record-tabs{flex:1 0 100%;height:38px;margin-left:0}
  .sb-record-header .platform-header-avatars,.sb-record-header .platform-payroll-tools>button[aria-label=Share],.sb-record-header .platform-payroll-tools>.platform-tool-divider:first-of-type{display:none}
}
.sb-record-identity{align-items:center;gap:10px;min-width:0;display:flex}
.sb-record-identity strong{letter-spacing:-.02em;font-size:15px;font-weight:600;display:block}
.sb-record-name{align-items:center;gap:8px;display:flex}
.sb-record-name .platform-status{padding:2px 5px;line-height:1.2}
.sb-record-identity p{font-size:11.5px;margin-top:2px!important}
.sb-record-avatar{flex:none;overflow:hidden;box-shadow:0 0 0 2px #fff,0 0 0 3px #e5e5e5;border-radius:999px!important;width:36px!important;height:36px!important}
.sb-record-tabs{border-bottom:1px solid var(--illustration-line);color:#737373;scrollbar-width:none;gap:18px;padding:0 18px;font-size:12px;display:flex;overflow-x:auto}
.sb-record-tabs span{white-space:nowrap;padding:10px 0;position:relative}
.sb-record-tabs .is-active{color:#171717;font-weight:550}
.sb-record-tabs .is-active:after{content:"";background:#171717;border-radius:2px;height:2px;position:absolute;inset:auto 0 -1px}
.sb-record-body{grid-template-columns:minmax(0,2fr) minmax(240px,1fr);display:grid}
.sb-record-main{flex-direction:column;gap:16px;min-width:0;padding:16px;display:flex}
.platform-illustration .sb-record-summary{margin:0}
.sb-record h3{color:#737373;letter-spacing:.01em;align-items:center;gap:6px;margin-bottom:8px;font-size:11px;font-weight:550;display:flex}
.sb-record h3 svg{color:#a3a3a3}
.sb-upcoming{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}
.sb-upcoming li{border:1px solid var(--illustration-line);border-radius:8px;align-items:center;gap:10px;min-width:0;padding:10px;display:flex}
.sb-upcoming li>div{min-width:0}
.sb-upcoming strong{font-size:12px;font-weight:550}
.sb-upcoming p{color:#737373;white-space:nowrap;text-overflow:ellipsis;margin-top:2px;font-size:11px;overflow:hidden}
.sb-icon-tile{color:#f06a00;background:#fff4eb;border-radius:7px;flex:none;place-items:center;width:30px;height:30px;display:grid}
.sb-when{color:#525252;background:#f5f5f5;border-radius:5px;flex:none;margin-left:auto;padding:3px 7px;font-size:10px;font-weight:500}
.sb-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}
.sb-card{border:1px solid var(--illustration-line);border-radius:8px;min-width:0;padding:12px}
.sb-doc{background:#fafafa;border-radius:6px;align-items:center;gap:10px;margin-bottom:8px;padding:8px;display:flex}
.sb-doc strong{font-size:12px;font-weight:550}
.sb-doc p{color:#737373;margin-top:1px;font-size:10.5px}
.sb-doc-thumb{background:#fff;border:1px solid #e5e5e5;border-radius:3px;flex-direction:column;flex:none;gap:2.5px;width:26px;height:32px;padding:6px 5px;display:flex;box-shadow:0 1px 2px #0000000d}
.sb-doc-thumb i{background:#d4d4d4;border-radius:1px;height:1.5px;display:block}
.sb-doc-thumb i:nth-child(2){width:70%}
.sb-doc-thumb i:nth-child(4){background:#f06a00;width:50%}
.sb-terms{gap:7px;font-size:11.5px;display:grid}
.sb-terms>div{justify-content:space-between;gap:12px;display:flex}
.sb-terms dt{color:#737373}
.sb-terms dd{color:#171717;font-variant-numeric:tabular-nums;font-weight:500}
.sb-total{color:#737373;border-top:1px dashed #e5e5e5;justify-content:space-between;align-items:baseline;margin-top:10px;padding-top:10px;font-size:11.5px;display:flex}
.sb-total strong{color:#171717;letter-spacing:-.02em;font-variant-numeric:tabular-nums;font-size:18px;font-weight:600}
.sb-record-side{flex-direction:column;gap:16px;min-width:0;padding:16px 16px 16px 0;display:flex}
.sb-activity-head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;display:flex}
.sb-activity-head h3{margin:0}
.sb-timeline{overscroll-behavior:contain;scrollbar-width:none;max-height:311px;position:relative;overflow-y:auto}
.sb-timeline::-webkit-scrollbar{display:none}
.sb-timeline li{gap:10px;padding:9px 0;display:flex;position:relative}
.sb-timeline li:not(:last-child):before{content:"";background:#e5e5e5;width:1px;position:absolute;top:33px;bottom:-9px;left:12px}
.sb-timeline-dot{color:#525252;background:#fff;border:1px solid #e5e5e5;border-radius:999px;flex:none;place-items:center;width:25px;height:25px;display:grid;position:relative}
.sb-timeline p{color:#525252;font-size:11.5px;line-height:1.4}
.sb-timeline p strong{color:#171717;font-weight:550}
.sb-timeline small{color:#a3a3a3;margin-top:2px;font-size:10.5px;display:block}
.sb-benefits{border-top:1px solid var(--platform-line);grid-template-columns:repeat(4,minmax(0,1fr));display:grid}
.sb-benefits li{flex-direction:column;gap:14px;padding:32px clamp(20px,2.4vw,36px) 40px;display:flex}
.sb-benefits li+li{border-left:1px solid var(--platform-line)}
.sb-benefits p{color:#84877f;letter-spacing:-.01em;max-width:280px;font-size:15px;line-height:1.45}
.sb-benefits strong{color:#202322;font-weight:500}
.sb-benefit-icon{border-radius:8px;place-items:center;width:36px;height:36px;display:grid}
.sb-spend [data-slot=chart-icon-tile]>span[aria-hidden]{display:none}
.sb-benefit-icon,.sb-upcoming .sb-icon-tile,.sb-spend [data-slot=chart-icon-tile]{color:#fff;background-color:#292929;background-image:linear-gradient(#fff3 4.0988%,#fff0 43.902%),linear-gradient(90deg,#292929 0% 100%);border:1px solid #0000;border-top-color:#ffffff26;box-shadow:inset 0 1px 1px #ffffff4d,0 63px 18px #10101000,0 40px 16px #0b0b0b03,0 23px 14px #0808080d,0 10px 10px #05050517,0 3px 6px #0000001a}
@media (min-width:1280px){
  .sb-benefits li:first-child{padding-left:max(20px, var(--platform-content-inset))}
}
@media (max-width:1000px){
  .sb-record-body{grid-template-columns:1fr}
  .sb-record-side{padding:0 16px 16px}
  .sb-benefits{grid-template-columns:repeat(2,minmax(0,1fr))}
  .sb-benefits li:nth-child(3){border-left:0}
  .sb-benefits li:nth-child(n+3){border-top:1px solid var(--platform-line)}
}
@media (max-width:600px){
  .sb-intro{padding-top:48px}
  .sb-upcoming,.sb-cards{grid-template-columns:1fr}
  .sb-record-tabs{gap:14px}
  .sb-record-bar{padding:0 14px}
  .sb-benefits{grid-template-columns:1fr}
  .sb-benefits li+li{border-left:0;border-top:1px solid var(--platform-line)}
  .sb-benefits li{padding:24px 20px}
}
.sb-record-avatar img{object-fit:cover;object-position:top;border-radius:inherit;width:100%;height:100%}
.platform-illustration .sb-app{grid-template-columns:clamp(184px,18%,216px) minmax(0,1fr);max-width:none;font-size:12px;display:grid}
.sb-app-main{flex-direction:column;min-width:0;display:flex}
.sb-sidebar{border-right:1px solid var(--illustration-line);color:#525252;background:#fafafa;flex-direction:column;gap:2px;min-width:0;padding:12px 10px;display:flex}
.sb-workspace{color:#171717;align-items:center;gap:8px;padding:4px 6px 10px;display:flex}
.sb-workspace strong{letter-spacing:-.01em;flex:1;font-size:13px;font-weight:600}
.sb-workspace svg{color:#a3a3a3}
.sb-workspace-mark{color:#fff;background:linear-gradient(135deg,#2d00f7,#f4001d 55%,#f28900);border-radius:6px;flex:none;place-items:center;width:22px;height:22px;font-size:11px;font-weight:700;display:grid}
.sb-search{border:1px solid var(--illustration-line);color:#a3a3a3;background:#fff;border-radius:7px;align-items:center;gap:7px;margin-bottom:8px;padding:6px 8px;font-size:12px;display:flex}
.sb-search span{flex:1}
.sb-search kbd{color:#737373;font:inherit;background:#fafafa;border:1px solid #e5e5e5;border-radius:4px;padding:1px 5px;font-size:10px}
.sb-nav{flex-direction:column;gap:1px;display:flex}
.sb-nav li{white-space:nowrap;border-radius:6px;align-items:center;gap:9px;padding:6px 8px;font-size:12.5px;display:flex}
.sb-nav li>svg{color:#171717;flex:none}
.sb-nav li span{text-overflow:ellipsis;flex:1;min-width:0;overflow:hidden}
.sb-nav li em{color:#a3a3a3;font-variant-numeric:tabular-nums;font-size:11px;font-style:normal}
.sb-nav li em.is-badge{color:#fff;text-align:center;background:#f4001d;border-radius:999px;min-width:18px;padding:1px 5px;font-size:10px;font-weight:600}
.sb-nav li.is-active{color:#171717;background:#fff;font-weight:550;box-shadow:0 0 0 1px #e9e9e9,0 1px 2px #0000000d}
.sb-nav-ai svg{color:#f4001d;flex:none;width:16px;height:16px}
.sb-nav-ai span{color:#0000;background:linear-gradient(90deg,#2d00f7,#f4001d 60%,#f06a00);-webkit-background-clip:text;background-clip:text;font-weight:550}
.sb-nav-label{color:#a3a3a3;letter-spacing:.02em;margin:14px 8px 4px;font-size:10.5px;font-weight:550}
.sb-entity-dot{border-radius:3px;flex:none;width:8px;height:8px;margin:0 4px}
.sb-sidebar-foot{flex-direction:column;gap:8px;margin-top:auto;padding-top:12px;display:flex}
.sb-user{border-top:1px solid var(--illustration-line);align-items:center;gap:8px;padding:8px 6px 2px;display:flex}
.sb-user strong{color:#171717;font-size:12px;font-weight:550;display:block}
.sb-user small{color:#a3a3a3;font-size:10.5px;display:block}
.sb-user-avatar{flex:none;overflow:hidden;border-radius:999px!important;width:26px!important;height:26px!important}
.sb-user-avatar img{object-fit:cover;object-position:top;width:100%;height:100%}
.sb-topbar{border-bottom:1px solid var(--illustration-line);color:#737373;align-items:center;gap:10px;height:44px;padding:0 16px;display:flex}
.sb-topbar-toggle{color:#a3a3a3;flex:none}
.sb-topbar-divider{background:#e5e5e5;width:1px;height:14px}
.sb-breadcrumb{white-space:nowrap;align-items:center;gap:6px;min-width:0;font-size:12px;display:flex}
.sb-breadcrumb svg{color:#c4c4c4;flex:none}
.sb-breadcrumb [aria-current]{color:#171717;text-overflow:ellipsis;font-weight:550;overflow:hidden}
.sb-topbar-tools{align-items:center;gap:12px;margin-left:auto;display:flex}
.sb-topbar-meta{color:#a3a3a3;white-space:nowrap;font-size:11px}
@media (max-width:1100px){
  .platform-illustration .sb-app{grid-template-columns:184px minmax(0,1fr)}
}
@media (max-width:760px){
  .platform-illustration .sb-app{grid-template-columns:1fr}
  .sb-sidebar,.sb-topbar-meta{display:none}
}
.sb-app-main>.sb-record{flex-direction:column;flex:1;display:flex}
.sb-app-main .sb-record-body{flex:1}
.platform-illustration .sb-app>.sb-topbar{border-right:1px solid var(--illustration-line);background:#fafafa;grid-area:1/1;gap:0;padding:0}
.sb-window-controls{flex:1}
.platform-illustration .sb-app>.sb-sidebar{border-top:0;grid-area:2/1}
.platform-illustration .sb-app>.sb-app-main{grid-area:1/2/3}
.platform-illustration .sb-app{grid-template-rows:44px 1fr}
.sb-window-controls{align-items:center;gap:14px;min-width:0;padding:0 12px 0 14px;display:flex}
.sb-traffic{flex:none;gap:8px;display:flex}
.sb-traffic i{background:#ff5f57;border-radius:999px;width:12px;height:12px;box-shadow:inset 0 0 0 .5px #0000002e}
.sb-traffic i:nth-child(2){background:#febc2e}
.sb-traffic i:nth-child(3){background:#28c840}
.sb-window-controls .sb-topbar-toggle{color:#8a8a8a;margin-left:auto}
.sb-history{color:#525252;gap:6px;display:flex}
.sb-history .is-disabled{color:#d4d4d4}
@media (max-width:760px){
  .platform-illustration .sb-app>.sb-topbar{background:0 0;border-right:0}
  .platform-illustration .sb-app>.sb-app-main{grid-area:2/1}
  .sb-window-controls .sb-topbar-toggle,.sb-history{display:none}
}
.sb-section{position:relative}
.sb-guide-end{pointer-events:none;height:1px;position:absolute;inset:auto 0 -1px}
.sb-stage-guide{pointer-events:none;height:1px;position:absolute;left:0;right:0}
.sb-stage-guide.is-top{top:30px}
.sb-stage-guide.is-bottom{bottom:56px}
.sb-earnings[data-charts]{--font-charts-rounded:var(--font-google-sans), Arial, sans-serif;zoom:.72;border:1px solid var(--illustration-line);border-radius:11px;gap:18px;padding:18px}
.sb-earnings [data-slot=pay-breakdown-chart-figure]{gap:8px;min-width:0}
.sb-earnings [data-slot=pay-breakdown-chart-manage] svg{display:none}
.sb-spend[data-charts]{--font-charts-rounded:var(--font-google-sans), Arial, sans-serif;zoom:.72;border:1px solid var(--illustration-line);border-radius:11px;gap:18px;padding:18px}
.sb-spend [data-slot=spend-column-chart-axis-label]{padding-inline:0}
.sb-kpis dd{align-items:center;gap:8px;display:flex}
.sb-kpi-bar{background:#efefef;border-radius:99px;width:56px;height:4px;display:block;overflow:hidden}
.sb-kpi-bar i{border-radius:inherit;background:#262626;height:100%;display:block}
.sb-total>span{align-items:center;gap:6px;display:inline-flex}
.sb-kpi-count{text-align:right;min-width:34px}
.sb-kpis{background:#fafafa;border-radius:6px;padding:8px}
.sb-kpis .sb-kpi-bar{background:#ebebeb}
@media (max-width:900px){
  .sx .sb-record-header .platform-payroll-tools>button[aria-label=Partager]{display:none}
}
@media (max-width:600px){
  .sx .sb-earnings [data-slot=pay-breakdown-chart-figure]{min-width:auto;flex:1 1 auto}
  .sx .sb-earnings [data-slot=pay-breakdown-chart-manage]{display:none}
  .sx .sb-record-header .platform-payroll-tools>:not(:last-child){display:none}
  .sx .sb-record-header .sb-breadcrumb{flex:1 1 auto;min-width:0;overflow:hidden}
  .sx .sb-record-header .sb-breadcrumb>:is(:nth-child(-n+2),:nth-child(n+4)){display:none}
}
@media (max-width:767px){
  .sx .platform-app:not(.sb-app) :is(.platform-payroll-tools,.platform-payroll-filters){display:none}
  .sx .platform-app:not(.sb-app) .platform-panel-header :is(.platform-ask-ai,.platform-header-pill,.platform-tool-divider,.solar-info-circle-outline){display:none}
  .sx .platform-app:not(.sb-app) table{table-layout:auto !important;width:100% !important;min-width:0 !important}
  .sx .platform-app:not(.sb-app) table col{width:auto !important}
  .sx .platform-app:not(.sb-app) table :is(th,td){padding-left:8px !important;padding-right:8px !important}
  .sx .platform-app:not(.platform-payroll):not(.sb-app) table :is(col,th,td):is(:nth-child(2),:nth-child(3),:nth-child(5)){display:none}
  .sx .platform-app:not(.platform-payroll):not(.sb-app) table td:nth-child(1){max-width:160px}
  .sx .sb-record-main > .sb-cards,.sx .sb-record-side{display:none}
}

```

### A.2 Règles partagées

Cet encadré regroupe la barre du haut, les puces de statut, le bandeau IA, les avatars, les jetons et les typographies des graphiques. Les valeurs ont été calculées par le navigateur. Les lignes `@layer …` et `@media …` indiquent le contexte de la règle.

```css
@layer utilities → .bg-linear-to-b\/srgb { --tw-gradient-position: to bottom; }
@layer utilities @supports (background-image:linear-gradient(in lab, red, red)) → .bg-linear-to-b\/srgb { --tw-gradient-position: to bottom in srgb; }
@layer utilities → .bg-linear-to-b\/srgb { background-image: linear-gradient(var(--tw-gradient-stops)); }
@layer utilities → .from-white\/60 { --tw-gradient-from: #fff9; }
@layer utilities @supports (color:color-mix(in lab, red, red)) → .from-white\/60 { --tw-gradient-from: color-mix(in oklab, var(--color-white) 60%, transparent); }
@layer utilities → .from-white\/60 { --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position)); }
@layer utilities → .to-white\/0 { --tw-gradient-to: #0000; }
@layer utilities @supports (color:color-mix(in lab, red, red)) → .to-white\/0 { --tw-gradient-to: color-mix(in oklab, var(--color-white) 0%, transparent); }
@layer utilities → .to-white\/0 { --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position)); }
@layer utilities → .to-\[83\.58\%\] { --tw-gradient-to-position: 83.58%; }
@layer utilities → .bg-origin-border { background-origin: border-box; }
@layer utilities → .\[transform-box\:fill-box\] { transform-box: fill-box; }
@layer sx-ui-sdk → [data-slot="avatar"] { width: calc(var(--ui-spacing) * 8); height: calc(var(--ui-spacing) * 8); border-radius: var(--ui-radius); background: var(--ui-muted); color: var(--ui-muted-foreground); font-size: calc(var(--ui-font-size) - .125rem); user-select: none; flex-shrink: 0; justify-content: center; align-items: center; font-weight: 500; display: inline-flex; position: relative; overflow: hidden; }
@layer sx-ui-sdk → [data-slot="avatar-image"] { object-fit: cover; width: 100%; height: 100%; }
.platform-illustration { border-top: 1px solid var(--platform-line); background: radial-gradient(rgba(197, 201, 189, 0.4) 0.6px, rgba(0, 0, 0, 0) 0.6px) 0px 0px / 12px 12px rgb(237, 238, 232); justify-content: center; align-items: center; min-height: 430px; padding: 44px clamp(18px, 4vw, 64px) 50px; display: flex; }
.platform-app { background: rgb(255, 255, 255); border: 1px solid rgb(217, 221, 211); border-radius: 10px; width: 100%; max-width: 650px; font-size: 12px; overflow: hidden; box-shadow: rgba(44, 52, 32, 0.024) 0px 3px 5px, rgba(40, 54, 32, 0.25) 0px 20px 44px -26px; }
.platform-panel-header { border-bottom: 1px solid rgb(234, 237, 230); justify-content: space-between; align-items: center; padding: 22px 24px; display: flex; }
.platform-status { color: rgb(87, 115, 75); white-space: nowrap; background: rgb(240, 245, 235); border-radius: 4px; align-items: center; gap: 5px; padding: 3px 6px; font-size: 9px; font-weight: 500; display: inline-flex; }
.platform-status i { background: rgb(135, 163, 119); border-radius: 50%; width: 4px; height: 4px; }
.platform-agent { background: rgb(247, 249, 243); border: 1px solid rgb(225, 230, 217); border-radius: 7px; margin: 16px; padding: 17px; }
.platform-agent-label { color: rgb(102, 118, 89); align-items: center; gap: 6px; font-size: 10px; font-weight: 550; display: flex; }
.platform-agent-label svg { flex: 0 0 auto; width: 16px; height: 16px; }
.platform-agent p { color: rgb(121, 130, 113); margin-top: 9px; font-size: 11px; line-height: 1.65; }
@media (max-width: 1000px) → .platform-illustration { min-height: 400px; padding: 30px 18px; }
@media (max-width: 760px) → .platform-illustration { min-height: 360px; padding: 24px 12px 32px; }
@media (max-width: 760px) → .platform-panel-header { padding: 18px 16px; }
@media (max-width: 760px) → .platform-agent { margin: 10px; padding: 13px; }
@media (max-width: 760px) → .platform-status { font-size: 8px; }
@media (prefers-reduced-motion: reduce) → .platform-section * { scroll-behavior: auto; transition: none !important; }
.platform-agent.platform-payroll-review { position: relative; overflow: hidden; }
.platform-agent.platform-payroll-review, .sx-onboarding-checklist .onboarding-verification-panel { isolation: isolate; background: 0px 0px; border-color: rgba(0, 0, 0, 0); }
.platform-agent.platform-payroll-review::before, .sx-onboarding-checklist .onboarding-verification-panel::before { content: ""; z-index: -1; border-radius: inherit; pointer-events: none; position: absolute; inset: 0px; box-shadow: rgba(32, 16, 29, 0.05) 0px 0px 0px 1px inset; }
.platform-agent.platform-payroll-review::before, .platform-agent.platform-payroll-review > [aria-hidden="true"]:first-child, .sx-onboarding-checklist .onboarding-verification-panel::before, .sx-onboarding-checklist .onboarding-verification-panel > [aria-hidden="true"]:first-child { mask-image: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.7)); }
.platform-agent.platform-payroll-review::before { background-color: rgb(244, 0, 29); background-image: repeating-linear-gradient(23deg, rgba(255, 255, 255, 0.07) 0px, rgba(0, 0, 0, 0) 0.8px, rgba(38, 14, 44, 0.063) 1.4px, rgba(255, 255, 255, 0.07) 2.1px), linear-gradient(90deg, rgb(45, 0, 247), rgb(244, 0, 29) 26%, rgb(242, 26, 0) 44%, rgb(221, 55, 0) 62%, rgb(240, 106, 0) 81%, rgb(242, 137, 0)); }
.platform-payroll-review .platform-agent-label { font-size: 14px; }
.platform-payroll-review .platform-agent-label svg { width: 20px; height: 20px; }
.platform-payroll-tools { color: rgb(115, 115, 115); align-items: center; gap: 10px; margin-left: auto; display: flex; }
.platform-payroll-tools button { white-space: nowrap; background: 0px 0px; border: 0px; justify-content: center; align-items: center; gap: 5px; padding: 3px 0px; font-size: 12px; line-height: 1.2; display: inline-flex; }
.platform-tool-divider { background: rgb(229, 229, 229); width: 1px; height: 18px; }
.platform-header-avatars { align-items: center; padding-right: 2px; display: flex; }
.platform-header-avatars > [data-slot="avatar"], .platform-header-avatars > [data-slot="avatar-group-count"] { background: rgb(241, 241, 241); border: 2px solid rgb(255, 255, 255); border-radius: 50%; flex: 0 0 auto; justify-content: center; align-items: center; width: 24px; height: 24px; font-size: 9px; display: inline-flex; position: relative; overflow: hidden; }
.platform-header-avatars > :not(:first-child) { margin-left: -5px; }
.platform-header-avatars > [data-slot="avatar"] { background: rgb(255, 255, 255); padding: 1px; }
.platform-header-avatars > [data-slot="avatar"]:first-child { border-color: rgb(59, 130, 246); }
.platform-header-avatars > [data-slot="avatar"]:nth-child(2) { border-color: rgb(22, 163, 74); }
.platform-header-avatars > [data-slot="avatar"]:nth-child(3) { border-style: dashed; border-color: rgb(239, 68, 68); }
.platform-header-avatars > [data-slot="avatar-group-count"] { border-color: rgb(212, 212, 212); }
.platform-header-avatars [data-slot="avatar-image"] { object-fit: cover; object-position: center top; border-radius: 50%; width: 100%; height: 100%; }
.platform-payroll-tools .platform-ask-ai { isolation: isolate; color: rgb(64, 64, 64); border-radius: 6px; padding: 6px 8px; position: relative; }
.platform-ask-ai::before { content: ""; border-radius: inherit; pointer-events: none; background: linear-gradient(110deg, rgb(45, 0, 247), rgb(244, 0, 29), rgb(242, 26, 0), rgb(221, 55, 0), rgb(240, 106, 0), rgb(242, 137, 0)); padding: 1px; position: absolute; inset: 0px; mask: linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px content-box exclude, linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px; }
.platform-illustration { --illustration-line: #e5e5e5; --illustration-muted: #737373; }
.platform-illustration .platform-app, .platform-onboarding, .platform-insights { max-width: 840px; }
.platform-illustration .platform-app { color: rgb(32, 32, 32); border: 0px; box-shadow: rgba(32, 35, 34, 0.12) 0px 12px 40px -12px; }
.platform-illustration .platform-panel-header { border-color: var(--illustration-line); flex-wrap: wrap; gap: 12px; padding: 12px 20px 12px 14px; }
.platform-illustration .platform-status { color: rgb(22, 163, 74); background: rgba(22, 163, 74, 0.1); border-radius: 5px; padding: 4px 6px; font-size: 10px; }
.platform-illustration .platform-status i { background: currentcolor; }
.platform-illustration .platform-shared-review { width: auto; box-shadow: none; margin: 16px; padding: 17px; }
.platform-shared-review-content { position: relative; }
.platform-shared-review-content > .platform-agent-label, .platform-shared-review-content > p { color: rgb(255, 255, 255); background: rgba(32, 16, 29, 0.77); border-radius: 4px; width: fit-content; padding: 6px 9px; }
.platform-shared-review-content > p { margin-top: 4px; font-size: 12px; }
.platform-panel-header .platform-tool-divider { margin: 0px 4px; }
.platform-glass { isolation: isolate; border-radius: 15px; width: 100%; max-width: 850px; padding: 5px; position: relative; }
.platform-glass::before { content: ""; z-index: -1; pointer-events: none; border-radius: inherit; backdrop-filter: blur(14px) saturate(1.4); background: linear-gradient(160deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0.22) 55%, rgba(255, 255, 255, 0.4)); border: 1px solid rgba(255, 255, 255, 0.85); position: absolute; inset: 0px; box-shadow: rgba(255, 255, 255, 0.9) 0px 1px inset, rgba(32, 35, 34, 0.06) 0px 0px 0px 1px, rgba(32, 35, 34, 0.22) 0px 18px 44px -18px; }
.platform-glass > .platform-app, .platform-glass > .platform-onboarding > .platform-app { border-radius: 10px; max-width: none; box-shadow: rgba(32, 35, 34, 0.05) 0px 0px 0px 1px, rgba(32, 35, 34, 0.06) 0px 1px 3px; }
:where(:root), [data-charts] { --font-charts-rounded: "SF Pro Rounded", ui-rounded, system-ui, sans-serif; --surface-white: #fff; --surface-base: #f0f0f0; --surface-disable: #f7f7f7; --surface-soft: #ebebeb; --surface-subdued: #d1d1d1; --surface-loud: #171717; --surface-muted: #262626; --surface-popup: #1c1c1c; --fg-loud: #171717; --fg-normal: #5c5c5c; --fg-soft: #a3a3a3; --fg-disable: #d1d1d1; --fg-white: #fff; --border-soft: #ebebeb; --border-sub: #d1d1d1; --border-white: #fff; --border-loud: #171717; --border-normal: #2f2d2d; --icon-loud: #171717; --icon-normal: #5c5c5c; --icon-soft: #a3a3a3; --icon-disable: #d1d1d1; --primary-blue-50: #e6f2fe; --primary-blue-100: #b3d7fc; --primary-blue-200: #8ec3fb; --primary-blue-300: #5aa8f9; --primary-blue-400: #3a97f8; --primary-blue-500: #097df6; --primary-blue-600: #0872e0; --primary-blue-700: #0659af; --primary-blue-800: #054587; --primary-green-50: #e7f7ed; --primary-green-100: #b6e5c8; --primary-green-200: #92d8ad; --primary-green-300: #60c687; --primary-green-400: #41bb70; --primary-green-500: #12aa4c; --primary-green-600: #109b45; --primary-green-700: #0d7936; --primary-green-800: #0a5e2a; --primary-green-900: #084720; --primary-orange-50: #fff1e8; --primary-orange-100: #fdd4b8; --primary-orange-200: #fdbf95; --primary-orange-300: #fca165; --primary-orange-400: #fb8f47; --primary-orange-500: #fa7319; --primary-orange-600: #e46917; --primary-orange-700: #b25212; --primary-purple-50: #f6eaff; --primary-purple-100: #e2beff; --primary-purple-200: #d49eff; --primary-purple-300: #c172ff; --primary-purple-400: #b557ff; --primary-purple-500: #a22dff; --primary-purple-600: #9329e8; --primary-purple-700: #7320b5; --primary-yellow-50: #fff9ec; --primary-yellow-100: #fdebc3; --primary-yellow-300: #fcd37e; --primary-yellow-400: #fbcb65; --primary-yellow-500: #fabe3e; --error-50: #feebea; --error-100: #fdc2bd; --error-200: #fca59d; --error-500: #f93b29; --error-600: #e33625; --accent-light-blue-500: #54d2f9; --accent-light-blue-700: #3c95b1; }
:where([data-slot="avatar"]) { color: rgb(69, 86, 60); vertical-align: middle; background: rgb(235, 238, 228); border-radius: 999px; flex: 0 0 auto; justify-content: center; align-items: center; width: 32px; height: 32px; font-size: 12px; font-weight: 600; line-height: 1; display: inline-flex; position: relative; overflow: hidden; }
:where([data-slot="avatar-fallback"]) { justify-content: center; align-items: center; display: flex; position: absolute; inset: 0px; }
:where([data-slot="avatar-image"]) { z-index: 1; width: 100%; height: 100%; display: block; position: relative; }
[data-slot="avatar-image"] { object-fit: cover; object-position: center top; }
:where([data-slot="avatar-group"]) { align-items: center; display: flex; }
:where([data-slot="avatar-group-count"]) { justify-content: center; align-items: center; display: inline-flex; }
@layer utilities → .hug-w { width: calc-size(fit-content, round(up, size, 1px)); }
@layer utilities → .bg-border-soft { background-color: var(--border-soft); }
@layer utilities → .bg-primary-orange-500 { background-color: var(--primary-orange-500); }
@layer utilities → .bg-surface-muted { background-color: var(--surface-muted); }
@layer utilities → .bg-surface-white { background-color: var(--surface-white); }
@layer utilities → .from-primary-orange-500 { --tw-gradient-from: var(--primary-orange-500); --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position)); }
@layer utilities → .from-surface-white\/0 { --tw-gradient-from: var(--surface-white); }
@layer utilities @supports (color:color-mix(in lab, red, red)) → .from-surface-white\/0 { --tw-gradient-from: color-mix(in oklab, var(--surface-white) 0%, transparent); }
@layer utilities → .from-surface-white\/0 { --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position)); }
@layer utilities → .to-primary-orange-700 { --tw-gradient-to: var(--primary-orange-700); --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position)); }
@layer utilities → .to-surface-white { --tw-gradient-to: var(--surface-white); --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position)); }
@layer utilities → .fill-primary-blue-300 { fill: var(--primary-blue-300); }
@layer utilities → .fill-primary-blue-500 { fill: var(--primary-blue-500); }
@layer utilities → .fill-primary-green-100 { fill: var(--primary-green-100); }
@layer utilities → .fill-primary-green-300 { fill: var(--primary-green-300); }
@layer utilities → .fill-primary-green-500 { fill: var(--primary-green-500); }
@layer utilities → .fill-primary-orange-100 { fill: var(--primary-orange-100); }
@layer utilities → .fill-primary-orange-300 { fill: var(--primary-orange-300); }
@layer utilities → .fill-primary-orange-500 { fill: var(--primary-orange-500); }
@layer utilities → .fill-primary-purple-300 { fill: var(--primary-purple-300); }
@layer utilities → .fill-primary-purple-500 { fill: var(--primary-purple-500); }
@layer utilities → .fill-surface-subdued { fill: var(--surface-subdued); }
@layer utilities → .fill-surface-white { fill: var(--surface-white); }
@layer utilities → .typo-heading-01-semibold { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 20px; font-weight: 600; line-height: 1; }
@layer utilities → .typo-heading-04-semibold { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 32px; font-weight: 600; line-height: 1; }
@layer utilities → .typo-label-01-medium { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 12px; font-weight: 500; line-height: 1; }
@layer utilities → .typo-label-02-medium { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 14px; font-weight: 500; line-height: 1; }
@layer utilities → .typo-label-02-regular { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 14px; font-weight: 400; line-height: 1; }
@layer utilities → .typo-label-02-semibold { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 14px; font-weight: 600; line-height: 1; }
@layer utilities → .typo-label-03-medium { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 16px; font-weight: 500; line-height: 1; }
@layer utilities → .typo-label-03-semibold { font-family: var(--font-charts-rounded); letter-spacing: 0px; font-size: 16px; font-weight: 600; line-height: 1; }
@layer utilities → .font-rounded { font-family: var(--font-charts-rounded); }
@layer utilities → .text-fg-loud { color: var(--fg-loud); }
@layer utilities → .text-fg-normal { color: var(--fg-normal); }
@layer utilities → .text-fg-soft { color: var(--fg-soft); }
@layer utilities → .text-fg-white { color: var(--fg-white); }
@layer utilities → .ring-primary-orange-500\/40 { --tw-ring-color: var(--primary-orange-500); }
@layer utilities @supports (color:color-mix(in lab, red, red)) → .ring-primary-orange-500\/40 { --tw-ring-color: color-mix(in oklab, var(--primary-orange-500) 40%, transparent); }
@layer utilities → .\[\&_svg\]\:text-icon-soft svg { color: var(--icon-soft); }
@media (max-width: 767px) → .sx .platform-payroll table :is(col, th, td):is(:first-child, :nth-child(3), :nth-child(4), :nth-child(5), :nth-child(7)) { display: none; }
```

## Annexe B : balisage HTML exact

### B.1 Balisage de la fenêtre

Le balisage est relevé sur la page en ligne. Les icônes Solar y sont notées `<i-solar name="…"/>` (Iconify : `solar:<name>`). Les grands SVG de graphique sont abrégés en `…` : leur structure figure dans les encadrés B.2 et B.3.

```html
<div class="platform-illustration sb-stage">
<span class="sb-stage-guide is-top" data-gutter-guide="top" aria-hidden="true">
</span>
<span class="sb-stage-guide is-bottom" data-gutter-guide="top" aria-hidden="true">
</span>
<div class="sb-visual">
<div class="platform-glass sb-glass">
<div class="platform-app sb-app">
<div class="sb-topbar">
<div class="sb-window-controls">
<span class="sb-traffic" aria-hidden="true">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<i-solar name="panel-right-outline"/>
<span class="sb-history" aria-hidden="true">
<i-solar name="alt-arrow-left-outline"/>
<i-solar name="alt-arrow-right-outline"/>
</span>
</div>
</div>
<aside class="sb-sidebar" aria-label="Navigation du logiciel">
<div class="sb-workspace">
<span class="sb-workspace-mark">L</span>
<strong>Holding Laurent</strong>
<i-solar name="sort-vertical-bold"/>
</div>
<div class="sb-search">
<i-solar name="magnifier-outline"/>
<span>Rechercher</span>
<kbd>⌘K</kbd>
</div>
<ul class="sb-nav">
<li>
<i-solar name="home-smile-bold"/>
<span>Accueil</span>
</li>
<li>
<i-solar name="inbox-line-bold"/>
<span>À valider</span>
<em class="is-badge">3</em>
</li>
<li class="sb-nav-ai">
<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
<path d="M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z" fill="currentColor">
</path>
</svg>
<span>Demander à Omega</span>
</li>
</ul>
<p class="sb-nav-label">Gestion</p>
<ul class="sb-nav">
<li class="is-active">
<i-solar name="users-group-rounded-bold"/>
<span>Ventes</span>
<em>42</em>
</li>
<li>
<i-solar name="wallet-money-bold"/>
<span>Achats</span>
</li>
<li>
<i-solar name="calendar-date-bold"/>
<span>Stock</span>
</li>
<li>
<i-solar name="shield-check-bold"/>
<span>Banque</span>
</li>
<li>
<i-solar name="chart-2-bold"/>
<span>Comptabilité</span>
</li>
<li>
<i-solar name="document-text-bold"/>
<span>Documents</span>
</li>
</ul>
<p class="sb-nav-label">Sociétés</p>
<ul class="sb-nav">
<li>
<i class="sb-entity-dot" style="background:#16a34a">
</i>
<span>Maison Laurent SAS</span>
</li>
<li>
<i class="sb-entity-dot" style="background:#2d00f7">
</i>
<span>Alpes Distribution</span>
</li>
<li>
<i class="sb-entity-dot" style="background:#f06a00">
</i>
<span>Jura Services</span>
</li>
</ul>
<div class="sb-sidebar-foot">
<ul class="sb-nav">
<li>
<i-solar name="settings-minimalistic-bold"/>
<span>Réglages</span>
</li>
</ul>
<div class="sb-user">
<span data-slot="avatar" class="sb-user-avatar">
<img data-slot="avatar-image" src="/accueil-sx/avatar-am.svg" alt="">
<span data-slot="avatar-fallback" aria-hidden="true">A</span>
</span>
<div>
<strong>Alice Morel</strong>
<small>Administration</small>
</div>
</div>
</div>
</aside>
<div class="sb-app-main">
<div class="sb-record">
<div class="platform-panel-header sb-record-header">
<ol class="sb-breadcrumb" aria-label="Fil d'Ariane">
<li>Ventes</li>
<i-solar name="alt-arrow-right-outline"/>
<li>Clients</li>
<i-solar name="alt-arrow-right-outline"/>
<li aria-current="page">Anne-Marie Roux</li>
</ol>
<div class="platform-payroll-tools">
<div role="group" data-slot="avatar-group" data-size="xs" class="platform-header-avatars" aria-label="4 collaborateurs">
<span data-slot="avatar">
<img data-slot="avatar-image" src="/accueil-sx/avatar-ab.svg" alt="Adam Benali">
<span data-slot="avatar-fallback" aria-hidden="true">A</span>
</span>
<span data-slot="avatar">
<img data-slot="avatar-image" src="/accueil-sx/avatar-am.svg" alt="Alice Morel">
<span data-slot="avatar-fallback" aria-hidden="true">A</span>
</span>
<span data-slot="avatar">
<img data-slot="avatar-image" src="/accueil-sx/avatar-ar.svg" alt="Anne-Marie Roux">
<span data-slot="avatar-fallback" aria-hidden="true">A</span>
</span>
<span data-slot="avatar-group-count">+1<span class="sr-only"> collaborateur de plus</span>
</span>
</div>
<button type="button" aria-label="Partager">
<i-solar name="square-share-line-outline"/>Partager</button>
<span class="platform-tool-divider" aria-hidden="true">
</span>
<button type="button" aria-label="Discussion">
<i-solar name="dialog-2-outline"/>
</button>
<button type="button" aria-label="Aide">
<i-solar name="question-circle-outline"/>
</button>
<button type="button" aria-label="Plus d'options">
<svg class="">…</svg>
</button>
<span class="platform-tool-divider" aria-hidden="true">
</span>
<button type="button" class="platform-ask-ai">
<svg class="">…</svg>Demander à l'IA</button>
</div>
</div>
<div class="sb-record-bar">
<div class="sb-record-identity">
<span data-slot="avatar" class="sb-record-avatar">
<img data-slot="avatar-image" src="/accueil-sx/avatar-ar.svg" alt="">
<span data-slot="avatar-fallback" aria-hidden="true">A</span>
</span>
<div>
<div class="sb-record-name">
<strong>Anne-Marie Roux</strong>
<span class="platform-status  ">
<i>
</i>À jour</span>
</div>
<p>Roux Conseil · Bordeaux · Maison Laurent SAS</p>
</div>
</div>
<nav class="sb-record-tabs" aria-label="Sections de la fiche">
<span class="is-active">Vue d'ensemble</span>
<span>Devis</span>
<span>Factures</span>
<span>Documents</span>
<span>Stock</span>
<span>Activité</span>
</nav>
</div>
<div class="sb-record-body">
<div class="sb-record-main">
<div class="platform-agent platform-payroll-review platform-shared-review sb-record-summary">
<div class="pointer-events-none absolute inset-0" aria-hidden="true">
<div style="position:relative;overflow:hidden;background:transparent;width:100%;height:100%">
<canvas aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;display:block" width="959" height="185">
</canvas>
</div>
</div>
<div class="platform-shared-review-content">
<div class="platform-agent-label">
<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
<path d="M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z" fill="currentColor">
</path>
</svg> Résumé de l'IA</div>
<p>Anne-Marie Roux a signé son devis le 28 oct. L'acompte est encaissé, le matériel commandé et la livraison planifiée. La facture part le 27 nov. et le point de fin de projet suit le 3 fév.</p>
</div>
</div>
<section class="sb-block" aria-label="À venir">
<h3>À venir</h3>
<ul class="sb-upcoming">
<li>
<span class="sb-icon-tile">
<i-solar name="wallet-money-outline"/>
</span>
<div>
<strong>À facturer</strong>
<p>Ven. 27 nov. · 5 450&nbsp;€ HT</p>
</div>
<span class="sb-when">Dans 13 jours</span>
</li>
<li>
<span class="sb-icon-tile">
<i-solar name="calendar-mark-outline"/>
</span>
<div>
<strong>Fin de projet</strong>
<p>Mer. 3 fév. · avec Rémi Lambert</p>
</div>
<span class="sb-when">Dans 81 jours</span>
</li>
</ul>
</section>
<div class="sb-cards">
<section class="sb-card" aria-label="Devis">
<h3>
<i-solar name="document-text-outline"/>Devis</h3>
<div class="sb-doc">
<span class="sb-doc-thumb" aria-hidden="true">
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<div>
<strong>Devis signé.pdf</strong>
<p>Signé le 28 oct. · 6 pages</p>
</div>
</div>
<dl class="sb-terms">
<div>
<dt>Début</dt>
<dd>3 nov. 2026</dd>
</div>
<div>
<dt>Durée</dt>
<dd>3 mois</dd>
</div>
<div>
<dt>Acompte</dt>
<dd>30&nbsp;%</dd>
</div>
<div>
<dt>Paiement</dt>
<dd>À 30 jours</dd>
</div>
</dl>
</section>
<section class="sb-card" aria-label="Indicateurs de novembre">
<h3>
<i-solar name="target-outline"/>Indicateurs de novembre</h3>
<dl class="sb-terms sb-kpis">
<div>
<dt>Étapes faites</dt>
<dd>
<span class="sb-kpi-bar">
<i style="width:75%">
</i>
</span>
<span class="sb-kpi-count">9/12</span>
</dd>
</div>
<div>
<dt>Factures émises</dt>
<dd>
<span class="sb-kpi-bar">
<i style="width:80%">
</i>
</span>
<span class="sb-kpi-count">4/5</span>
</dd>
</div>
<div>
<dt>Livraisons faites</dt>
<dd>
<span class="sb-kpi-bar">
<i style="width:75%">
</i>
</span>
<span class="sb-kpi-count">3/4</span>
</dd>
</div>
<div>
<dt>Paiements reçus</dt>
<dd>
<span class="sb-kpi-bar">
<i style="width:73.33333333333333%">
</i>
</span>
<span class="sb-kpi-count">11/15</span>
</dd>
</div>
</dl>
<div class="sb-total">
<span>Mois en cours <span class="platform-status  ">
<i>
</i>Dans les temps</span>
</span>
<strong>76&nbsp;%</strong>
</div>
</section>
</div>
<div data-slot="chart-card" data-charts="" class="relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-surface-white p-5 font-rounded text-fg-loud antialiased w-full sb-earnings" role="group" aria-label="Facturé à ce jour">
<div class="flex flex-wrap items-center gap-x-6 gap-y-4">
<div data-slot="pay-breakdown-chart-figure" class="flex min-w-[200px] flex-1 flex-col gap-2.5">
<p class="typo-label-03-medium -my-0.5 truncate py-0.5 text-fg-soft">Facturé à ce jour</p>
<p data-slot="pay-breakdown-chart-revenue" class="typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud">3 019,50&nbsp;€</p>
</div>
<div data-slot="pay-breakdown-chart-figure" class="flex min-w-[200px] flex-1 flex-col gap-2.5">
<p class="typo-label-03-medium -my-0.5 truncate py-0.5 text-fg-soft">Encaissé à ce jour</p>
<p data-slot="pay-breakdown-chart-expenses" class="typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud">2 066,95&nbsp;€</p>
</div>
<span data-slot="pay-breakdown-chart-manage" class="flex shrink-0">
<button type="button" data-slot="chart-button" data-variant="secondary" class="relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 typo-label-03-medium whitespace-nowrap outline-none select-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-surface-white p-2.5 [&amp;_svg]:text-icon-soft shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_#ececec] hover:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] data-[state=open]:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] rounded-full text-fg-normal">
<svg class="">…</svg>
<span data-slot="chart-button-label" class="hug-w px-0.5">Voir la facture</span>
</button>
</span>
</div>
<div aria-hidden="true" data-slot="pay-breakdown-chart-divider" class="h-px origin-left bg-border-soft">
</div>
<div role="slider" tabindex="0" aria-label="Encaissé à ce jour, par poste" aria-orientation="horizontal" aria-valuemin="1" aria-valuemax="10" aria-valuenow="1" aria-valuetext="Prestation, 3–6 nov. · 32&nbsp;h&nbsp;: 1 006,08&nbsp;€" data-slot="pay-breakdown-chart-meter" class="relative shrink-0 cursor-pointer touch-pan-y rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary-blue-500/40" style="height:124px">
<svg class="pointer-events-none absolute inset-0 size-full overflow-visible">…</svg>
<span aria-hidden="true" data-slot="pay-breakdown-chart-label" class="pointer-events-none absolute top-2 flex flex-col items-start gap-1 transition-opacity duration-300 motion-reduce:transition-none" style="left: 11px; max-width: 622px;">
<span class="typo-label-01-medium -my-0.5 max-w-full truncate py-0.5 text-fg-soft">Prestation</span>
<span data-slot="pay-breakdown-chart-share" class="typo-label-02-medium hug-w whitespace-nowrap text-fg-loud">75&nbsp;%</span>
</span>
<span aria-hidden="true" data-slot="pay-breakdown-chart-label" class="pointer-events-none absolute top-2 flex flex-col items-start gap-1 transition-opacity duration-300 motion-reduce:transition-none" style="left: 652px; max-width: 76px;">
<span class="typo-label-01-medium -my-0.5 max-w-full truncate py-0.5 text-fg-soft">Fournitures</span>
<span data-slot="pay-breakdown-chart-share" class="typo-label-02-medium hug-w whitespace-nowrap text-fg-loud">10&nbsp;%</span>
</span>
<span aria-hidden="true" data-slot="pay-breakdown-chart-label" class="pointer-events-none absolute top-2 flex flex-col items-start gap-1 transition-opacity duration-300 motion-reduce:transition-none" style="left: 747px; max-width: 50px;">
<span class="typo-label-01-medium -my-0.5 max-w-full truncate py-0.5 text-fg-soft">Déplacements</span>
<span data-slot="pay-breakdown-chart-share" class="typo-label-02-medium hug-w whitespace-nowrap text-fg-loud">9&nbsp;%</span>
</span>
<span aria-hidden="true" data-slot="pay-breakdown-chart-label" class="pointer-events-none absolute top-2 flex flex-col items-start gap-1 transition-opacity duration-300 motion-reduce:transition-none" style="left: 817px; max-width: 34px;">
<span class="typo-label-01-medium -my-0.5 max-w-full truncate py-0.5 text-fg-soft">Options</span>
<span data-slot="pay-breakdown-chart-share" class="typo-label-02-medium hug-w whitespace-nowrap text-fg-loud">6&nbsp;%</span>
</span>
</div>
</div>
</div>
<div class="sb-record-side">
<div data-slot="chart-card" data-charts="" class="relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-surface-white p-5 font-rounded text-fg-loud antialiased w-full sb-spend" role="group" aria-label="Dépenses du projet">
<div class="flex items-center justify-between gap-4">
<div class="flex min-w-0 items-center gap-3">
<span data-slot="chart-icon-tile" class="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[13.2px] bg-primary-orange-500 text-fg-white [&amp;_svg]:size-6 shadow-[0_8.8px_7.92px_-6.6px_rgb(0_0_0/0.16),0_4.4px_7.92px_rgb(1_1_1/0.08)]">
<span aria-hidden="true" class="absolute inset-x-0 -top-[19.8px] h-[37.4px] bg-linear-to-b/srgb from-white/60 to-white/0">
</span>
<span class="relative flex">
<i-solar name="wallet-money-outline"/>
</span>
<span aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_-4.4px_5.94px_rgb(0_0_0/0.08)]">
</span>
<span aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent bg-linear-to-b/srgb from-primary-orange-500 to-primary-orange-700 bg-origin-border [mask:linear-gradient(#000_0_0)_padding-box_exclude,linear-gradient(#000_0_0)]">
</span>
</span>
<div class="flex min-w-0 flex-col gap-1.5">
<p class="typo-heading-01-semibold -my-0.5 truncate py-0.5 text-fg-loud">Dépenses du projet</p>
<p class="typo-label-03-medium -my-0.5 truncate py-0.5 text-fg-soft">7 048,50&nbsp;€ depuis le devis · 28 oct.</p>
</div>
</div>
<button type="button" data-slot="chart-button" data-variant="secondary" class="relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 typo-label-03-medium whitespace-nowrap outline-none select-none transition-colors duration-200 focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-surface-white text-fg-loud [&amp;_svg]:text-icon-soft shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_#ececec] hover:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] data-[state=open]:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] rounded-full size-9 p-0 focus-visible:ring-primary-orange-500/40" aria-label="Plus d'options">
<svg class="">…</svg>
</button>
</div>
<div data-slot="spend-column-chart-born" class="flex flex-col items-start gap-2.5">
<p class="typo-label-03-medium hug-w whitespace-nowrap text-fg-soft">Prestation</p>
<p class="typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud">2 578,08&nbsp;€ · 37&nbsp;%</p>
</div>
<div class="flex flex-col gap-2">
<div role="group" aria-label="Dépenses du projet, par poste" data-slot="spend-column-chart-plot" class="relative isolate flex gap-2" style="height:208.921px">
<svg class="pointer-events-none absolute size-0 overflow-hidden">…</svg>
<button type="button" data-slot="spend-column-chart-column" aria-label="Prestation&nbsp;: 2,6&nbsp;k€" aria-pressed="true" tabindex="0" class="group/column relative min-w-0 flex-1 cursor-pointer outline-none">
<svg class="pointer-events-none absolute bottom-0">…</svg>
<span aria-hidden="true" data-slot="spend-column-chart-value" class="pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2" style="bottom: 192.921px;">
<span data-slot="spend-column-chart-value-text" data-value="2578.08" class="hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-semibold text-primary-orange-500">2,6&nbsp;k€</span>
</span>
<span aria-hidden="true" class="pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100">
</span>
</button>
<button type="button" data-slot="spend-column-chart-column" aria-label="Envoi&nbsp;: 65&nbsp;€" aria-pressed="false" tabindex="-1" class="group/column relative min-w-0 flex-1 cursor-pointer outline-none">
<svg class="pointer-events-none absolute bottom-0">…</svg>
<span aria-hidden="true" data-slot="spend-column-chart-value" class="pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2" style="bottom: 8.773px;">
<span data-slot="spend-column-chart-value-text" data-value="65.14" class="hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft">65&nbsp;€</span>
</span>
<span aria-hidden="true" class="pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100">
</span>
</button>
<button type="button" data-slot="spend-column-chart-column" aria-label="Matériel&nbsp;: 394&nbsp;€" aria-pressed="false" tabindex="-1" class="group/column relative min-w-0 flex-1 cursor-pointer outline-none">
<svg class="pointer-events-none absolute bottom-0">…</svg>
<span aria-hidden="true" data-slot="spend-column-chart-value" class="pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2" style="bottom: 32.893px;">
<span data-slot="spend-column-chart-value-text" data-value="394.28" class="hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft">394&nbsp;€</span>
</span>
<span aria-hidden="true" class="pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100">
</span>
</button>
<button type="button" data-slot="spend-column-chart-column" aria-label="Licences&nbsp;: 450&nbsp;€" aria-pressed="false" tabindex="-1" class="group/column relative min-w-0 flex-1 cursor-pointer outline-none">
<svg class="pointer-events-none absolute bottom-0">…</svg>
<span aria-hidden="true" data-slot="spend-column-chart-value" class="pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2" style="bottom: 36.976px;">
<span data-slot="spend-column-chart-value-text" data-value="450" class="hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft">450&nbsp;€</span>
</span>
<span aria-hidden="true" class="pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100">
</span>
</button>
<button type="button" data-slot="spend-column-chart-column" aria-label="Intérim&nbsp;: 2,2&nbsp;k€" aria-pressed="false" tabindex="-1" class="group/column relative min-w-0 flex-1 cursor-pointer outline-none">
<svg class="pointer-events-none absolute bottom-0">…</svg>
<span aria-hidden="true" data-slot="spend-column-chart-value" class="pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2" style="bottom: 167.047px;">
<span data-slot="spend-column-chart-value-text" data-value="2225" class="hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft">2,2&nbsp;k€</span>
</span>
<span aria-hidden="true" class="pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100">
</span>
</button>
<button type="button" data-slot="spend-column-chart-column" aria-label="Location&nbsp;: 1,2&nbsp;k€" aria-pressed="false" tabindex="-1" class="group/column relative min-w-0 flex-1 cursor-pointer outline-none">
<svg class="pointer-events-none absolute bottom-0">…</svg>
<span aria-hidden="true" data-slot="spend-column-chart-value" class="pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2" style="bottom: 101.902px;">
<span data-slot="spend-column-chart-value-text" data-value="1336" class="hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft">1,2&nbsp;k€</span>
</span>
<span aria-hidden="true" class="pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100">
</span>
</button>
<span aria-hidden="true" class="pointer-events-none absolute inset-x-0 bg-linear-to-b/srgb from-surface-white/0 to-surface-white to-[83.58%]" style="top:151px;height:58px">
</span>
</div>
<div aria-hidden="true" class="relative flex gap-2">
<span data-slot="spend-column-chart-pill" class="absolute inset-y-0 rounded-lg bg-surface-muted" style="left:calc(0 * ((100% - 40px) / 6 + 8px));width:calc((100% - 40px) / 6)">
</span>
<span data-slot="spend-column-chart-axis-label" class="relative flex min-w-0 flex-1 justify-center p-1.5">
<span class="-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-semibold text-fg-white">Prestation</span>
</span>
<span data-slot="spend-column-chart-axis-label" class="relative flex min-w-0 flex-1 justify-center p-1.5">
<span class="-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft">Envoi</span>
</span>
<span data-slot="spend-column-chart-axis-label" class="relative flex min-w-0 flex-1 justify-center p-1.5">
<span class="-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft">Matériel</span>
</span>
<span data-slot="spend-column-chart-axis-label" class="relative flex min-w-0 flex-1 justify-center p-1.5">
<span class="-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft">Licences</span>
</span>
<span data-slot="spend-column-chart-axis-label" class="relative flex min-w-0 flex-1 justify-center p-1.5">
<span class="-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft">Intérim</span>
</span>
<span data-slot="spend-column-chart-axis-label" class="relative flex min-w-0 flex-1 justify-center p-1.5">
<span class="-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft">Location</span>
</span>
</div>
</div>
</div>
<section class="sb-block" aria-label="Activité">
<div class="sb-activity-head">
<h3>
<i-solar name="history-outline"/>Activité</h3>
</div>
<ol class="sb-timeline">
<li>
<span class="sb-timeline-dot">
<i-solar name="file-check-outline"/>
</span>
<div>
<p>
<strong>Devis signé</strong> par Anne-Marie Roux et Rémi</p>
<small>Signature électronique · 28 oct.</small>
</div>
</li>
<li>
<span class="sb-timeline-dot">
<i-solar name="passport-outline"/>
</span>
<div>
<p>
<strong>Acompte rapproché</strong> avec le devis</p>
<small>Banque · 30 oct.</small>
</div>
</li>
<li>
<span class="sb-timeline-dot">
<i-solar name="users-group-rounded-outline"/>
</span>
<div>
<p>
<strong>Projet ouvert</strong>, suivi par Rémi Lambert</p>
<small>Ventes · 31 oct.</small>
</div>
</li>
<li>
<span class="sb-timeline-dot">
<i-solar name="transfer-horizontal-outline"/>
</span>
<div>
<p>
<strong>Commande de matériel</strong> passée chez Papeteries Dumas</p>
<small>Achats · 2 nov.</small>
</div>
</li>
<li>
<span class="sb-timeline-dot">
<i-solar name="clipboard-check-outline"/>
</span>
<div>
<p>
<strong>Stock réservé</strong> pour 18 articles, selon le devis</p>
<small>Stock · 3 nov.</small>
</div>
</li>
<li>
<span class="sb-timeline-dot">
<i-solar name="bill-list-outline"/>
</span>
<div>
<p>
<strong>Facture de location</strong> de 1 240&nbsp;€ validée et saisie</p>
<small>Comptabilité · 5 nov.</small>
</div>
</li>
<li>
<span class="sb-timeline-dot">
<i-solar name="calendar-mark-outline"/>
</span>
<div>
<p>
<strong>Fin de projet</strong> prévue le 3 fév.</p>
<small>Agenda · 6 nov.</small>
</div>
</li>
</ol>
</section>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
```

### B.2 Une colonne 3D du graphique des dépenses

Les deux SVG ci-dessous sont, dans l'ordre :

1. les dégradés partagés par toutes les colonnes ;
2. la colonne active, orange.

Une colonne grise a les mêmes tracés, avec le groupe `-grey` à opacité 0,32 et le groupe `-lit` à 0.

```html
<svg aria-hidden="true" class="pointer-events-none absolute size-0 overflow-hidden"><defs><linearGradient id="_R_ruhtavb_-grey-right" gradientUnits="userSpaceOnUse" x1="35.8613" y1="8.0502" x2="35.8613" y2="188.448"><stop style="stop-color:var(--surface-disable)"></stop><stop offset="1" style="stop-color:var(--surface-subdued)"></stop></linearGradient><linearGradient id="_R_ruhtavb_-grey-left" gradientUnits="userSpaceOnUse" x1="23.9673" y1="0" x2="0.181152" y2="0"><stop style="stop-color:var(--surface-disable)"></stop><stop offset="1" style="stop-color:var(--surface-subdued)"></stop></linearGradient><linearGradient id="_R_ruhtavb_-lit-right" gradientUnits="userSpaceOnUse" x1="23.9683" y1="0" x2="47.7538" y2="0"><stop style="stop-color:var(--primary-orange-100)"></stop><stop offset="1" style="stop-color:var(--primary-orange-300)"></stop></linearGradient><linearGradient id="_R_ruhtavb_-lit-left" gradientUnits="userSpaceOnUse" x1="23.9672" y1="0" x2="0.181641" y2="0"><stop style="stop-color:var(--primary-orange-100)"></stop><stop offset="1" style="stop-color:var(--primary-orange-300)"></stop></linearGradient></defs></svg>

<svg aria-hidden="true" data-slot="spend-column-chart-bar" viewBox="0 0 48 188.921" preserveAspectRatio="none" class="pointer-events-none absolute bottom-0" style="left: calc(50% - 22.912px); width: 45.824px; height: 188.921px;"><g data-slot="spend-column-chart-bar-grey" class="transition-opacity duration-300 motion-reduce:transition-none opacity-0"><path d="M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z" fill="url(#_R_ruhtavb_-grey-right)"></path><path d="M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z" class="fill-surface-subdued"></path><path d="M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z" fill="url(#_R_ruhtavb_-grey-left)"></path><path d="M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z" class="fill-surface-white"></path></g><g data-slot="spend-column-chart-bar-lit" class="transition-opacity duration-300 motion-reduce:transition-none opacity-100"><path d="M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z" fill="url(#_R_ruhtavb_-lit-right)"></path><path d="M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z" class="fill-primary-orange-100"></path><path d="M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z" fill="url(#_R_ruhtavb_-lit-left)"></path><path d="M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z" class="fill-surface-white"></path></g></svg>
```

### B.3 Un bâtonnet de la jauge « par poste »

```html
<g data-slot="pay-breakdown-chart-tick" class="origin-bottom [transform-box:fill-box]">
  <g data-slot="pay-breakdown-chart-lift" style="transition:transform 300ms cubic-bezier(.5,1,.89,1)">
    <rect x="7.663" y="51" width="5" height="74" rx="2.5" class="fill-primary-purple-300"/>   <!-- couleur du poste -->
    <rect x="8.663" y="52" width="3" height="72" rx="1.5" fill="#fff" fill-opacity="0.19"/>  <!-- reflet -->
  </g>
</g>
<!-- le 1er bâtonnet de chaque poste est un repère : y="-1", height="126" -->
```

## Annexe C : le bandeau « Résumé de l'IA » (WebGL)

Ce composant React est utilisé avec `<RubanFibre variante="droit" />` dans un `div` en `position:absolute; inset:0; pointer-events:none`, placé comme premier enfant du bandeau. Il ne dépend d'aucune bibliothèque. Une copie se trouve dans `assets/RubanFibre.tsx`.

```tsx
"use client";

/* ══════════════════════════════════════════════════════════════════════
   LE RUBAN DE FIBRES — décalque du « Fibre Arc » de la référence
   (un gabarit de page « logiciel IA » publié sur 21st.dev), 25/11/2026.

   Un seul shader, deux usages :
     · variante « arc »   — l'anneau vu en perspective du héros, qui suit
                            le pointeur ;
     · variante « droit » — la coupe droite du même ruban, posée en fond
                            des bandeaux « résumé de l'agent ».

   Le dessin (ellipse inclinée, torsion, quarante brins, zone vitreuse du
   bas) est repris tel quel : c'est lui qui fait la ressemblance, et le
   déplacer d'un degré se voit. SEUL ÉCART VOULU PAR TEO : la palette du
   héros, bleue (BLEU ci-dessous) au lieu de l'orangé de la référence
   (ORIGINE). Les bandeaux droits gardent la palette d'origine.

   Cadence : 30 images/s au plus, à l'arrêt hors écran, onglet caché ou
   « mouvement réduit » (une image fixe est alors dessinée).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, type CSSProperties } from "react";

const PAS_MS = 1000 / 30;

/** La palette de la référence — bleu-violet, puis rouges et orangés. */
export const ORIGINE = ["#2D00F7", "#F4001D", "#F21A00", "#DD3700", "#F06A00", "#F28900"];
/** La palette du héros d'Omega : même rampe, toute en bleus. */
export const BLEU = ["#1D0FBF", "#0B36F0", "#0A55FF", "#0A78FF", "#229FFA", "#67CAF2"];

const VERTEX = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2  uRes;
uniform float uBottomExtension;
uniform float uStraight;
uniform float uPixelRatio;
uniform float uTime;
uniform vec2  uMouse;
uniform float uHover;

uniform vec3  uBg, uHigh, uInk;
uniform vec3  uPal[6];
uniform vec2  uCenter, uRadii;
uniform float uTilt;
uniform float uStrands, uWidth, uTwist, uThin, uComb, uReach, uDir, uGlow;

const float TAU = 6.28318531;

float sat(float x){ return clamp(x, 0.0, 1.0); }
float pw(float x, float e){ return pow(max(x, 1e-5), e); }
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 34.56); return fract(p.x * p.y); }

// Palette : six arrêts (prop 'couleurs'), fondus de 0 à 1.
vec3 spectrum(float h){
  h = clamp(h, 0.0, 1.0);
  // Give blue a slightly wider band before transitioning into the warm stops.
  h = h < 0.26 ? h / 0.26 : 1.0 + (h - 0.26) * (4.0 / 0.74);
  float f = fract(h); f = f * f * (3.0 - 2.0 * f);
  if (h < 1.0) return mix(uPal[0], uPal[1], f);
  if (h < 2.0) return mix(uPal[1], uPal[2], f);
  if (h < 3.0) return mix(uPal[2], uPal[3], f);
  if (h < 4.0) return mix(uPal[3], uPal[4], f);
  return mix(uPal[4], uPal[5], h >= 5.0 ? 1.0 : f);
}
// Palette runs across the ribbon, with a slow shimmer travelling along it.
float hue(float a01, float th, float t){ return 0.06 + 0.88 * a01 + 0.04 * sin(th * 3.0 - t * 0.4); }

// Shared lighting for the curved ribbon and its straight cross-section.
vec3 ribbonBody(float colorPosition, float across, float rim) {
  vec3 body = mix(spectrum(colorPosition), uHigh, 0.12);
  body = mix(body, body * 0.45, rim * 0.55);
  return mix(body, uHigh, 0.35 * pw(1.0 - abs(across - 0.25), 6.0));
}

float fibreProfile(float width, float distance) {
  return pw(width / (width + distance), 3.2);
}

vec3 straightFibres(vec2 uv) {
  vec2 normal = vec2(0.39, -0.9208);
  vec2 pixel = uv * uRes / uPixelRatio;
  float span = dot(uRes / uPixelRatio, abs(normal));
  float transverse = dot(pixel, normal) + uRes.y / uPixelRatio * abs(normal.y);
  float colorPosition = sat(transverse / span);
  float across = colorPosition * 2.0 - 1.0;
  float rim = smoothstep(0.72, 1.0, abs(across));
  vec3 body = ribbonBody(colorPosition, across, rim);

  // Offset neighbouring strands and overlap their soft profiles to avoid a regular hatch.
  const float pitch = 2.1;
  float index = floor(transverse / pitch);
  float core = 0.0;
  vec3 fibreColor = vec3(0.0);
  for (int i = -1; i <= 1; i++) {
    float strand = index + float(i);
    float variation = hash21(vec2(strand, 1.7));
    float center = (strand + 0.5 + (variation - 0.5) * 0.58) * pitch;
    float width = mix(0.55, 1.15, variation);
    float profile = fibreProfile(width, abs(transverse - center));
    core += profile;
    fibreColor += profile * spectrum(sat(center / span));
  }
  fibreColor /= max(core, 1e-4);
  return mix(body, fibreColor * 0.7, sat(core * 0.16 / (1.0 + core * 0.06)));
}

void main(){
  if (uStraight > 0.5) {
    gl_FragColor = vec4(straightFibres(gl_FragCoord.xy / uRes), 1.0);
    return;
  }
  float ar = uRes.x / max(uRes.y, 1.0);
  vec2 uv = (gl_FragCoord.xy - vec2(0.0, uBottomExtension)) / uRes;
  vec2 p = (uv - 0.5) * vec2(ar, 1.0);
  float t = uTime;
  float px = 1.0 / uRes.y;

  float cs = cos(uDir), sn = sin(uDir);
  mat2 rot = mat2(cs, sn, -sn, cs);
  vec2 q  = rot * p;
  vec2 pm = q - rot * ((uMouse - 0.5) * vec2(ar, 1.0));
  vec2 ps = q - normalize(pm + vec2(1e-5)) * uComb * 0.10 * sat(uHover)
            * exp(-dot(pm, pm) / max(uReach * uReach, 1e-4));

  // Centreline: a tilted ellipse (a ring seen in perspective).
  float ct = cos(uTilt), st = sin(uTilt);
  vec2 e = ps - uCenter;
  e = vec2(ct * e.x + st * e.y, -st * e.x + ct * e.y);
  float k0 = length(e / uRadii), k1 = length(e / (uRadii * uRadii));
  float d0 = k0 * (k0 - 1.0) / max(k1, 1e-4);     // signed distance to centreline
  float th = atan(e.y / uRadii.y, e.x / uRadii.x); // position along the ring

  // Ribbon half-width, with a waist where the ribbon twists.
  float node = 1.0 + 0.03 * sin(t * 0.3);
  float u_ = th - node;
  float side = smoothstep(-0.5, 0.5, u_);        // same slope both sides: no kink at the twist
  float tw = sin(clamp(mix(0.75, 1.5, side) * uTwist * u_, -1.5708, 1.5708));   // gentler slope: a longer, smoother twist
  float waist = sqrt(tw * tw + 0.3);   // keeps ~55% width at the twist
  float turn = tw / waist;               // smooth -1..1: colours swap sides through the twist
  float half_ = 0.5 * uWidth * mix(1.0, 1.25, side) * (1.0 + 0.6 * sat(uCenter.y + 0.5 - ps.y)) * waist / 1.14;   // normalise so full width stays the same away from the twist
  float across = clamp(d0 / half_, -1.0, 1.0);

  // Glassy toward the bottom of the ring.
  float vis = mix(0.10, 1.0, smoothstep(uCenter.y + 0.15 * uRadii.y, uCenter.y + 0.73 * uRadii.y, ps.y));

  // Band body
  float inside = 1.0 - smoothstep(half_ - 1.5 * px, half_ + 1.5 * px, abs(d0));
  float a01 = 0.5 + 0.5 * across * turn;
  float rim = smoothstep(0.72, 1.0, abs(across));
  vec3 body = ribbonBody(hue(a01, th, t), across, rim);

  vec3 col = vec3(0.0);
  col = mix(col, uInk, inside * (1.0 - vis) * 0.35);    // clear-glass tint where faded
  col = mix(col, body, inside * 0.9 * vis);
  col = mix(col, uInk, inside * rim * (1.0 - vis) * 0.5);   // glass edges

  // Fibres
  float core = 0.0, lines = 0.0;
  vec3 fcol = vec3(0.0), lcol = vec3(0.0);
  for(int i = 0; i < 40; i++){
    float fi = float(i);
    float on = sat(uStrands - fi);
    float f = fi / max(uStrands - 1.0, 1.0);
    float jit = hash21(vec2(fi, 1.7));
    float o = (f - 0.5) * 2.0 * half_ * (0.94 + 0.06 * jit) + 0.003 * sin(t * 0.5 + fi + th * 2.0);
    float dd = abs(d0 - o);
    float w = uThin * (0.0007 + 0.0016 * jit);
    float c = on * fibreProfile(w, dd);
    core += c;
    vec3 sc = spectrum(hue(0.5 + (f - 0.5) * turn, th, t));
    fcol += c * sc;
    // Sharp filament for the glow mode; every other strand is brighter for variety.
    float wl = 0.0009 * uThin;
    float l = on * pw(wl / (wl + dd), 2.6) * (0.35 + 0.65 * step(0.45, jit));
    lines += l;
    lcol += l * sc;
  }
  fcol /= max(core, 1e-4);
  float fa = sat(core * 0.16 / (1.0 + core * 0.06)) * mix(0.35, 1.0, vis);
  col = mix(col, mix(fcol * 0.7, uHigh, 0.35 * sat(core * 0.15 - 0.3)), fa);

  // Glow for dark backgrounds: a soft halo around the ribbon plus hot fibre cores,
  // added on top like the original Fibre Arc. Off when uGlow is 0.
  float outside = max(abs(d0) - half_, 0.0);
  float gw = 0.05 * (0.6 + 0.4 * uGlow);
  float halo = pw(gw / (gw + outside), 1.6) * (1.0 - 0.75 * inside);
  float bloom = pw(0.16 / (0.16 + outside), 2.0);   // wide, faint outer bloom
  vec3 hcol = spectrum(hue(0.5 + 0.5 * sign(d0) * turn, th, t));
  float gv = mix(0.25, 1.0, vis);
  lcol /= max(lines, 1e-4);
  col += uGlow * gv * (hcol * halo * 0.85
                     + hcol * bloom * 0.18
                     + body * inside * 0.35                       // body lit from within
                     + fcol * sat(core * 0.05) * 0.35
                     + mix(lcol, uHigh, 0.45 * sat(lines - 0.6)) * sat(lines * 0.9) * 0.35);

  // Composite only the ribbon, fibres and glow over the existing canvas.
  float coverage = 1.0 - (1.0 - inside * (1.0 - vis) * 0.35)
    * (1.0 - inside * 0.9 * vis)
    * (1.0 - inside * rim * (1.0 - vis) * 0.5) * (1.0 - fa);
  float opacity = clamp(max(coverage, max(col.r, max(col.g, col.b))), 0.0, 1.0);
  gl_FragColor = vec4(clamp(col, 0.0, opacity), opacity);
}
`;

type Faisceau = { width?: number; twist?: number; thickness?: number; comb?: number };

type Props = {
  variante?: "arc" | "droit";
  couleurs?: string[];
  fond?: string;
  encre?: string;
  reflet?: string;
  lueur?: number;
  densite?: number;
  vitesse?: number;
  direction?: number;
  survol?: number;
  portee?: number;
  centreX?: number;
  centreY?: number;
  rayonX?: number;
  rayonY?: number;
  inclinaison?: number;
  faisceau?: Faisceau;
  style?: CSSProperties;
};

const borne = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const nombre = (v: unknown, d: number) => (typeof v === "number" && isFinite(v) ? v : d);

function rvb(c: string | undefined, defaut: [number, number, number]): [number, number, number] {
  if (!c) return defaut;
  const s = String(c).trim();
  if (s.charAt(0) === "#") {
    let h = s.slice(1);
    if (h.length === 3 || h.length === 4) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (h.length >= 6) {
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      if (!isNaN(r) && !isNaN(g) && !isNaN(b)) return [r / 255, g / 255, b / 255];
    }
    return defaut;
  }
  const n = s.match(/[\d.]+/g);
  return n && n.length >= 3
    ? [Math.min(255, parseFloat(n[0])) / 255, Math.min(255, parseFloat(n[1])) / 255, Math.min(255, parseFloat(n[2])) / 255]
    : defaut;
}

function compiler(gl: WebGLRenderingContext, type: number, source: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
  console.error("RubanFibre, shader :", gl.getShaderInfoLog(sh));
  gl.deleteShader(sh);
  return null;
}

export default function RubanFibre({
  variante = "arc",
  couleurs,
  fond = "#EEEEEE",
  encre = "#000000",
  reflet = "#FFFFFF",
  lueur = 0,
  densite = 40,
  vitesse = 100,
  direction = 0,
  survol = 120,
  portee = 23,
  centreX = 46.1,
  centreY = 99.7,
  rayonX = 98.1,
  rayonY = 67.9,
  inclinaison = 37.9,
  faisceau,
  style,
}: Props) {
  const toile = useRef<HTMLCanvasElement | null>(null);
  const f = { width: 26, twist: 100, thickness: 100, comb: 170, ...(faisceau || {}) };
  const palette = couleurs ?? (variante === "arc" ? BLEU : ORIGINE);

  /* Les réglages vivent dans une ref : la boucle de rendu les relit à chaque
     image, sans relancer le contexte WebGL quand une prop change. */
  const valeurs = {
    fond, encre, reflet, couleurs: palette.join("|"),
    lueur: borne(nombre(lueur, 0), 0, 150) / 100,
    densite: borne(nombre(densite, 40), 4, 40),
    vitesse: borne(nombre(vitesse, 50), 0, 100) / 50,
    direction: (borne(nombre(direction, 0), 0, 360) * Math.PI) / 180,
    survol: borne(nombre(survol, 100), 0, 200) / 100,
    portee: borne(nombre(portee, 30), 5, 100) / 100,
    centreX: nombre(centreX, 46.1) / 100,
    centreY: nombre(centreY, 99.7) / 100,
    rayonX: borne(nombre(rayonX, 98.1), 5, 400) / 100,
    rayonY: borne(nombre(rayonY, 67.9), 5, 400) / 100,
    inclinaison: (nombre(inclinaison, 37.9) * Math.PI) / 180,
    largeur: borne(nombre(f.width, 26), 2, 80) / 100,
    torsion: borne(nombre(f.twist, 100), 0, 300) / 100,
    epaisseur: borne(nombre(f.thickness, 100), 20, 400) / 100,
    peigne: borne(nombre(f.comb, 170), 0, 400) / 100,
  };
  const reglages = useRef(valeurs);
  useEffect(() => {
    reglages.current = valeurs;
  });
  const souris = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, on: 0, cible: 0 });

  useEffect(() => {
    const c = toile.current;
    if (!c) return;
    const gl = c.getContext("webgl", {
      antialias: false, alpha: true, premultipliedAlpha: true, depth: false, preserveDrawingBuffer: false,
    });
    if (!gl) return;
    const vs = compiler(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compiler(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("RubanFibre, liaison :", gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);
    const tampon = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const cache: Record<string, WebGLUniformLocation | null> = {};
    const u = (nom: string) => (nom in cache ? cache[nom] : (cache[nom] = gl.getUniformLocation(prog, nom)));

    const droit = variante === "droit";
    let image = 0;
    let avant = performance.now();
    let temps = 0;
    let visible = false;
    let detruit = false;
    let dernier = -Infinity;
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)");
    const actif = () => !detruit && visible && !document.hidden && !gl.isContextLost();
    const planifier = () => {
      if (!image && actif()) image = requestAnimationFrame(rendre);
    };
    const rendre = (t: number) => {
      image = 0;
      if (!actif()) return;
      if (!droit && t - dernier < PAS_MS) return void planifier();
      dernier = t;
      const dt = Math.min(0.05, (t - avant) / 1000);
      avant = t;
      const s = reglages.current;
      temps = (temps + dt * s.vitesse) % 3600;
      const m = souris.current;
      const k = 1 - Math.exp(-6 * dt);
      m.on += (m.cible - m.on) * k;
      m.x += ((m.cible > 0 ? m.tx : 0.5) - m.x) * k;
      m.y += ((m.cible > 0 ? m.ty : 0.5) - m.y) * k;

      const l = c.clientWidth || 1200;
      const h = c.clientHeight || 800;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1.5e6 / Math.max(1, l * h)));
      const L = Math.max(1, Math.round(l * ratio));
      const H = Math.max(1, Math.round(h * ratio));
      if (c.width !== L || c.height !== H) {
        c.width = L;
        c.height = H;
      }
      gl.viewport(0, 0, L, H);
      /* --fibre-extension : la hauteur (en px CSS) dont la toile déborde sous
         le cadre du héros ; l'anneau se compose sur la hauteur restante. */
      const rallonge = Math.max(0, parseFloat(getComputedStyle(c).getPropertyValue("--fibre-extension")) || 0) * ratio;
      const Hu = Math.max(1, H - rallonge);
      const aspect = L / Hu;
      gl.uniform2f(u("uRes"), L, Hu);
      gl.uniform1f(u("uStraight"), droit ? 1 : 0);
      gl.uniform1f(u("uPixelRatio"), ratio);
      gl.uniform1f(u("uBottomExtension"), rallonge);
      gl.uniform1f(u("uTime"), temps);
      gl.uniform2f(u("uMouse"), m.x, 1 - m.y);
      gl.uniform1f(u("uHover"), Math.min(1, m.on) * s.survol);
      const cf = rvb(s.fond, [0.933, 0.933, 0.933]);
      gl.uniform3f(u("uBg"), cf[0], cf[1], cf[2]);
      const cr = rvb(s.reflet, [1, 1, 1]);
      gl.uniform3f(u("uHigh"), cr[0], cr[1], cr[2]);
      const ce = rvb(s.encre, [0, 0, 0]);
      gl.uniform3f(u("uInk"), ce[0], ce[1], ce[2]);
      const liste = s.couleurs.split("|");
      const pal = new Float32Array(18);
      for (let i = 0; i < 6; i++) pal.set(rvb(liste[Math.min(i, liste.length - 1)], [1, 1, 1]), 3 * i);
      gl.uniform3fv(u("uPal"), pal);
      gl.uniform1f(u("uGlow"), s.lueur);
      gl.uniform2f(u("uCenter"), (s.centreX - 0.5) * aspect, 0.5 - s.centreY);
      const echelle = aspect >= 1 ? 1 : Math.min(1, (0.47 * aspect) / (s.rayonX + s.largeur / 2));
      gl.uniform2f(u("uRadii"), s.rayonX * echelle, s.rayonY * echelle);
      gl.uniform1f(u("uStrands"), s.densite);
      gl.uniform1f(u("uReach"), s.portee);
      gl.uniform1f(u("uDir"), s.direction);
      gl.uniform1f(u("uWidth"), s.largeur * echelle);
      gl.uniform1f(u("uTilt"), s.inclinaison);
      gl.uniform1f(u("uTwist"), s.torsion);
      gl.uniform1f(u("uThin"), s.epaisseur);
      gl.uniform1f(u("uComb"), s.peigne);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!droit && !calme.matches) planifier();
    };

    const bouge = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const dedans = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      souris.current.tx = borne(x, 0, 1);
      souris.current.ty = borne(y, 0, 1);
      souris.current.cible = dedans ? 1 : 0;
    };
    const quitte = () => {
      souris.current.cible = 0;
    };
    const relancer = () => {
      cancelAnimationFrame(image);
      image = 0;
      avant = performance.now();
      dernier = -Infinity;
      planifier();
    };
    const vue = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      relancer();
    });
    vue.observe(c);
    const taille = new ResizeObserver(relancer);
    taille.observe(c);
    document.addEventListener("visibilitychange", relancer);
    calme.addEventListener("change", relancer);
    if (!droit) {
      window.addEventListener("pointermove", bouge, { passive: true });
      document.addEventListener("pointerleave", quitte);
    }
    return () => {
      detruit = true;
      cancelAnimationFrame(image);
      vue.disconnect();
      taille.disconnect();
      document.removeEventListener("visibilitychange", relancer);
      calme.removeEventListener("change", relancer);
      window.removeEventListener("pointermove", bouge);
      document.removeEventListener("pointerleave", quitte);
      gl.deleteBuffer(tampon);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variante]);

  return (
    <div style={{ position: "relative", overflow: "hidden", background: "transparent", width: "100%", height: "100%", ...style }}>
      <canvas
        ref={toile}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}

```
