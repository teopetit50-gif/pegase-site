# Styles calculés : app contre référence (fiche)

Référence : https://omegaai.fr/, fenêtre 1226 × 794.359375. App : écran `#/clients/<id>`, fenêtre 1226 × 794.
Police Google Sans chargée : référence oui, app oui.
Toutes les propriétés du style calculé sont lues (près de 400 par élément, variables CSS exclues). « Survol » regroupe le curseur et la transition, ajoutés par l'app pour les états au survol.

| Élément | Propriétés lues | Écarts de style | Survol | Boîte référence (x, y, l, h) | Boîte app | Verdict |
|---|---|---|---|---|---|---|
| fenêtre .sb-app | 456 | 10 | 0 | 0, 0, 1226, 794.36 | 0, 0, 1226, 794 | **écart** |
| coin des feux .sb-topbar | 456 | 0 | 0 | 0, 0, 216, 44 | 0, 0, 216, 44 | identique |
| .sb-window-controls | 456 | 0 | 0 | 0, 13.5, 215, 16 | 0, 13.5, 215, 16 | identique |
| feux .sb-traffic | 456 | 0 | 0 | 14, 15.5, 52, 12 | 14, 15.5, 52, 12 | identique |
| feu 1 | 456 | 0 | 0 | 14, 15.5, 12, 12 | 14, 15.5, 12, 12 | identique |
| feu 2 | 456 | 0 | 0 | 34, 15.5, 12, 12 | 34, 15.5, 12, 12 | identique |
| feu 3 | 456 | 0 | 0 | 54, 15.5, 12, 12 | 54, 15.5, 12, 12 | identique |
| bascule .sb-topbar-toggle | 456 | 0 | 6 | 137, 13.5, 16, 16 | 137, 13.5, 16, 16 | identique |
| flèches .sb-history | 456 | 0 | 0 | 167, 14, 36, 15 | 167, 14, 36, 15 | identique |
| flèche gauche | 456 | 0 | 6 | 167, 14, 15, 15 | 167, 14, 15, 15 | identique |
| flèche droite (inactive) | 456 | 0 | 6 | 188, 14, 15, 15 | 188, 14, 15, 15 | identique |
| barre latérale .sb-sidebar | 456 | 0 | 0 | 0, 44, 216, 750.36 | 0, 44, 216, 750 | identique |
| espace .sb-workspace | 456 | 0 | 6 | 10, 56, 195, 36 | 10, 56, 195, 36 | identique |
| carré .sb-workspace-mark | 456 | 0 | 1 | 16, 60, 22, 22 | 16, 60, 22, 22 | identique |
| nom de l’espace | 456 | 0 | 1 | 46, 61.25, 131, 19.5 | 46, 61.25, 131, 19.5 | identique |
| chevrons de l’espace | 456 | 0 | 1 | 185, 64, 14, 14 | 185, 64, 14, 14 | identique |
| recherche .sb-search | 456 | 0 | 6 | 10, 94, 195, 33 | 10, 94, 195, 33 | identique |
| loupe | 456 | 0 | 1 | 19, 103.5, 14, 14 | 19, 103.5, 14, 14 | identique |
| mot « Rechercher » | 456 | 0 | 1 | 40, 101.5, 120.72, 18 | 40, 101.5, 120.72, 18 | identique |
| touche ⌘K | 456 | 0 | 1 | 167.72, 101, 28.28, 19 | 167.72, 101, 28.28, 19 | identique |
| liste .sb-nav | 456 | 0 | 0 | 10, 137, 195, 94.25 | 10, 137, 195, 30.75 | style identique, boîte différente |
| ligne active | 456 | 0 | 6 | 10, 269, 195, 30.75 | 10, 205.5, 195, 30.75 | style identique, boîte différente |
| ligne active, icône | 456 | 0 | 1 | 18, 276.38, 16, 16 | 18, 212.88, 16, 16 | style identique, boîte différente |
| ligne active, texte | 456 | 0 | 1 | 43, 275, 131.8, 18.75 | 43, 211.5, 125.19, 18.75 | style identique, boîte différente |
| ligne au repos | 456 | 0 | 6 | 10, 137, 195, 30.75 | 10, 137, 195, 30.75 | identique |
| ligne au repos, icône | 456 | 0 | 1 | 18, 144.38, 16, 16 | 18, 144.38, 16, 16 | identique |
| ligne au repos, texte | 456 | 0 | 1 | 43, 143, 154, 18.75 | 43, 143, 154, 18.75 | identique |
| compteur de la ligne active | 456 | 0 | 1 | 183.8, 276.13, 13.2, 16.5 | 177.19, 212.63, 19.81, 16.5 | style identique, boîte différente |
| intertitre .sb-nav-label | 456 | 0 | 0 | 18, 247.25, 179, 15.75 | 18, 183.75, 179, 15.75 | style identique, boîte différente |
| pied .sb-sidebar-foot | 456 | 0 | 0 | 10, 686.86, 195, 95.5 | 10, 725.25, 195, 56.75 | style identique, boîte différente |
| utilisateur .sb-user | 456 | 0 | 6 | 10, 737.61, 195, 44.75 | 10, 737.25, 195, 44.75 | identique |
| avatar de l’utilisateur | 456 | 0 | 1 | 16, 750.48, 26, 26 | 16, 750.13, 26, 26 | identique |
| bloc nom + rôle | 456 | 0 | 1 | 50, 746.61, 68.8, 33.75 | 50, 746.25, 68.8, 33.75 | identique |
| nom de l’utilisateur | 456 | 0 | 1 | 50, 746.61, 68.8, 18 | 50, 746.25, 68.8, 18 | identique |
| rôle de l’utilisateur | 456 | 0 | 1 | 50, 764.61, 68.8, 15.75 | 50, 764.25, 68.8, 15.75 | identique |
| zone principale .sb-app-main | 456 | 2 | 0 | 216, 0, 1010, 794.36 | 216, 0, 1010, 794 | **écart** |
| .sb-record | 456 | 2 | 0 | 216, 0, 1010, 794.36 | 216, 0, 1010, 794 | **écart** |
| barre du haut .sb-record-header | 456 | 1 | 0 | 216, 0, 1010, 44 | 216, 0, 1010, 44 | **écart** |
| fil d’Ariane .sb-breadcrumb | 456 | 0 | 0 | 232, 12.5, 218.67, 18 | 232, 12.5, 107.27, 18 | style identique, boîte différente |
| fil : maillon | 456 | 0 | 6 | 232, 12.5, 36.59, 18 | 232, 12.5, 36.95, 18 | identique |
| fil : séparateur | 456 | 0 | 0 | 274.59, 15.5, 12, 12 | 274.95, 15.5, 12, 12 | identique |
| fil : page courante | 456 | 0 | 0 | 353.55, 12.5, 97.13, 18 | 292.95, 12.5, 46.31, 18 | style identique, boîte différente |
| outils .platform-payroll-tools | 456 | 0 | 0 | 797.75, 7, 416.25, 29 | 890.75, 7, 323.25, 29 | style identique, boîte différente |
| bouton Partager | 456 | 0 | 6 | 890.75, 10, 68.64, 23 | 890.75, 10, 68.64, 23 | identique |
| bouton Partager, icône | 456 | 0 | 1 | 890.75, 13, 17, 17 | 890.75, 13, 17, 17 | identique |
| filet .platform-tool-divider | 456 | 0 | 0 | 973.39, 12.5, 1, 18 | 973.39, 12.5, 1, 18 | identique |
| bouton Discussion | 456 | 0 | 6 | 988.39, 9.5, 18, 24 | 988.39, 9.5, 18, 24 | identique |
| bouton Discussion, icône | 456 | 0 | 1 | 988.39, 12.5, 18, 18 | 988.39, 12.5, 18, 18 | identique |
| bouton Aide | 456 | 0 | 6 | 1016.39, 9.5, 18, 24 | 1016.39, 9.5, 18, 24 | identique |
| bouton Plus d’options | 456 | 0 | 6 | 1044.39, 9.5, 18, 24 | 1044.39, 9.5, 18, 24 | identique |
| bouton Plus d’options, icône | 456 | 0 | 1 | 1044.39, 12.5, 18, 18 | 1044.39, 12.5, 18, 18 | identique |
| bouton Demander à l’IA | 456 | 0 | 7 | 1091.39, 7, 122.61, 29 | 1091.39, 7, 122.61, 29 | identique |
| bouton Demander à l’IA, icône | 456 | 0 | 1 | 1099.39, 13, 17, 17 | 1099.39, 13, 17, 17 | identique |
| barre d’identité .sb-record-bar | 456 | 1 | 0 | 216, 44, 1010, 66.75 | 216, 44, 1010, 66.75 | **écart** |
| .sb-record-identity | 456 | 1 | 0 | 232, 44, 280.17, 65.75 | 232, 44, 732.22, 65.75 | **écart** |
| avatar de la fiche | 456 | 0 | 0 | 232, 58.88, 36, 36 | 232, 58.88, 36, 36 | identique |
| .sb-record-name | 456 | 0 | 0 | 278, 56, 234.17, 22.5 | 278, 56, 263.8, 22.5 | style identique, boîte différente |
| nom de la fiche | 456 | 5 | 0 | 278, 56, 117.88, 22.5 | 278, 56, 56.23, 22.5 | **écart** |
| puce de statut | 456 | 17 | 0 | 403.88, 59.25, 46.39, 16 | 342.23, 59.25, 79.72, 16 | **écart** |
| puce de statut, point | 456 | 17 | 0 | 408.88, 65.25, 4, 4 | 347.23, 65.25, 4, 4 | **écart** |
| ligne sous le nom | 456 | 5 | 0 | 278, 80.5, 234.17, 17.25 | 278, 80.5, 263.8, 17.25 | **écart** |
| onglets .sb-record-tabs | 456 | 1 | 0 | 820.5, 44, 387.5, 65.75 | 988.22, 44, 219.78, 65.75 | **écart** |
| onglet actif | 456 | 0 | 7 | 820.5, 44, 88.5, 65.75 | 988.22, 44, 88.5, 65.75 | style identique, boîte différente |
| onglet au repos | 456 | 0 | 6 | 927, 44, 29.28, 65.75 | 1094.72, 44, 24.48, 65.75 | style identique, boîte différente |
| corps .sb-record-body | 456 | 11 | 0 | 216, 110.75, 1010, 683.61 | 216, 110.75, 1010, 683.25 | **écart** |
| colonne .sb-record-main | 456 | 0 | 0 | 216, 110.75, 673.33, 683.61 | 216, 110.75, 673.33, 683.25 | identique |
| bloc .sb-block | 456 | 0 | 0 | 232, 267.34, 641.33, 83 | 232, 126.75, 641.33, 92.5 | style identique, boîte différente |
| titre de bloc h3 | 456 | 6 | 0 | 232, 267.34, 641.33, 16.5 | 232, 131.5, 36.7, 16.5 | **écart** |
| cartes .sb-upcoming | 456 | 0 | 0 | 232, 291.84, 641.33, 58.5 | 232, 160.75, 641.33, 58.5 | style identique, boîte différente |
| carte « à venir » | 456 | 0 | 3 | 232, 291.84, 316.66, 58.5 | 232, 160.75, 316.66, 58.5 | style identique, boîte différente |
| tuile .sb-icon-tile | 456 | 0 | 1 | 243, 306.09, 30, 30 | 243, 175, 30, 30 | style identique, boîte différente |
| carte : titre | 456 | 7 | 1 | 283, 303.84, 56.73, 15 | 283, 171.75, 159.28, 18 | **écart** |
| carte : détail | 456 | 0 | 1 | 283, 322.84, 118.41, 16.5 | 283, 191.75, 159.28, 16.5 | style identique, boîte différente |
| carte : échéance .sb-when | 456 | 0 | 1 | 462.95, 310.59, 74.7, 21 | 452.28, 179.5, 49.38, 21 | style identique, boîte différente |
| grille .sb-cards | 456 | 1 | 0 | 232, 366.34, 641.33, 204.63 | 232, 235.25, 641.33, 196.5 | **écart** |
| carte .sb-card | 456 | 0 | 0 | 232, 366.34, 316.66, 204.63 | 232, 235.25, 316.66, 196.5 | style identique, boîte différente |
| carte : titre h3 | 456 | 0 | 0 | 245, 379.34, 290.66, 16.5 | 245, 248.25, 290.66, 24 | style identique, boîte différente |
| carte : icône du titre | 456 | 0 | 0 | 245, 380.09, 15, 15 | 245, 252.75, 15, 15 | style identique, boîte différente |
| liste .sb-terms | 456 | 1 | 0 | 245, 462.59, 290.66, 90 | 245, 280.25, 290.66, 138.5 | **écart** |
| ligne de .sb-terms | 456 | 0 | 0 | 245, 462.59, 290.66, 17.25 | 245, 280.25, 290.66, 17.25 | style identique, boîte différente |
| terme dt | 456 | 1 | 0 | 245, 462.59, 32.03, 17.25 | 245, 280.25, 42.25, 17.25 | **écart** |
| valeur dd | 456 | 4 | 0 | 471.19, 462.59, 64.47, 17.25 | 456.48, 280.25, 79.17, 17.25 | **écart** |
| colonne .sb-record-side | 456 | 0 | 0 | 889.33, 110.75, 336.66, 683.61 | 889.33, 110.75, 336.66, 683.25 | identique |
| tête d’activité | 456 | 0 | 0 | 889.33, 444.86, 320.66, 16.5 | 889.33, 126.75, 320.66, 26 | style identique, boîte différente |
| titre « Activité » | 456 | 0 | 0 | 889.33, 444.86, 61.7, 16.5 | 889.33, 131.5, 61.7, 16.5 | style identique, boîte différente |
| titre « Activité », icône | 456 | 0 | 0 | 889.33, 445.61, 15, 15 | 889.33, 132.25, 15, 15 | style identique, boîte différente |
| historique .sb-timeline | 456 | 6 | 0 | 889.33, 467.36, 320.66, 311 | 889.33, 158.75, 320.66, 51.84 | **écart** |
| entrée d’historique | 456 | 1 | 1 | 889.33, 467.36, 320.66, 51.84 | 889.33, 158.75, 320.66, 51.84 | **écart** |
| pastille .sb-timeline-dot | 456 | 0 | 1 | 889.33, 476.36, 25, 25 | 889.33, 167.75, 25, 25 | style identique, boîte différente |
| entrée : texte | 456 | 2 | 1 | 924.33, 476.36, 214.36, 16.09 | 924.33, 167.75, 285.66, 16.09 | **écart** |
| entrée : gras | 456 | 2 | 1 | 924.33, 477.36, 60.89, 14 | 924.33, 168.75, 221.44, 14 | **écart** |
| entrée : date | 456 | 0 | 1 | 924.33, 494.45, 214.36, 15.75 | 924.33, 185.84, 285.66, 15.75 | style identique, boîte différente |

**Bilan : 70 éléments au style identique, 22 avec écart, 0 absents.**

## Détail des écarts

### fenêtre .sb-app
- border-bottom-left-radius : `10px` → `0px`
- border-bottom-right-radius : `10px` → `0px`
- border-end-end-radius : `10px` → `0px`
- border-end-start-radius : `10px` → `0px`
- border-start-end-radius : `10px` → `0px`
- border-start-start-radius : `10px` → `0px`
- border-top-left-radius : `10px` → `0px`
- border-top-right-radius : `10px` → `0px`
- box-shadow : `rgba(32, 35, 34, 0.05) 0px 0px 0px 1px, rgba(32, 35, 34, 0.06) 0px 1px 3px 0px` → `none`
- grid-template-rows : `44px 750.359px` → `44px 750px`

### liste .sb-nav
- aucun écart de style ; seule la boîte diffère (contenu différent).

### ligne active
- aucun écart de style ; seule la boîte diffère (contenu différent).

### ligne active, icône
- aucun écart de style ; seule la boîte diffère (contenu différent).

### ligne active, texte
- aucun écart de style ; seule la boîte diffère (contenu différent).

### compteur de la ligne active
- aucun écart de style ; seule la boîte diffère (contenu différent).

### intertitre .sb-nav-label
- aucun écart de style ; seule la boîte diffère (contenu différent).

### pied .sb-sidebar-foot
- aucun écart de style ; seule la boîte diffère (contenu différent).

### zone principale .sb-app-main
- min-block-size : `auto` → `0px`
- min-height : `auto` → `0px`

### .sb-record
- min-block-size : `auto` → `0px`
- min-height : `auto` → `0px`

### barre du haut .sb-record-header
- flex-shrink : `1` → `0`

### fil d’Ariane .sb-breadcrumb
- aucun écart de style ; seule la boîte diffère (contenu différent).

### fil : page courante
- aucun écart de style ; seule la boîte diffère (contenu différent).

### outils .platform-payroll-tools
- aucun écart de style ; seule la boîte diffère (contenu différent).

### barre d’identité .sb-record-bar
- flex-shrink : `1` → `0`

### .sb-record-identity
- flex-grow : `0` → `1`

### .sb-record-name
- aucun écart de style ; seule la boîte diffère (contenu différent).

### nom de la fiche
- overflow-block : `visible` → `hidden`
- overflow-inline : `visible` → `hidden`
- overflow-x : `visible` → `hidden`
- overflow-y : `visible` → `hidden`
- text-overflow : `clip` → `ellipsis`

### puce de statut
- background-color : `rgba(22, 163, 74, 0.1)` → `rgba(240, 106, 0, 0.1)`
- border-block-end-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-block-start-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-bottom-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-inline-end-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-inline-start-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-left-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-right-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-top-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- caret-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- column-rule-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- outline-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- text-decoration-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- text-emphasis-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- -webkit-text-fill-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- -webkit-text-stroke-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`

### puce de statut, point
- background-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-block-end-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-block-start-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-bottom-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-inline-end-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-inline-start-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-left-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-right-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- border-top-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- caret-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- column-rule-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- outline-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- text-decoration-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- text-emphasis-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- -webkit-text-fill-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`
- -webkit-text-stroke-color : `rgb(22, 163, 74)` → `rgb(240, 106, 0)`

### ligne sous le nom
- overflow-block : `visible` → `hidden`
- overflow-inline : `visible` → `hidden`
- overflow-x : `visible` → `hidden`
- overflow-y : `visible` → `hidden`
- text-overflow : `clip` → `ellipsis`

### onglets .sb-record-tabs
- flex-shrink : `1` → `0`

### onglet actif
- aucun écart de style ; seule la boîte diffère (contenu différent).

### onglet au repos
- aucun écart de style ; seule la boîte diffère (contenu différent).

### corps .sb-record-body
- grid-template-rows : `683.609px` → `683.25px`
- min-block-size : `auto` → `0px`
- min-height : `auto` → `0px`
- overflow-block : `visible` → `auto`
- overflow-inline : `visible` → `auto`
- overflow-x : `visible` → `auto`
- overflow-y : `visible` → `auto`
- overscroll-behavior-block : `auto` → `contain`
- overscroll-behavior-inline : `auto` → `contain`
- overscroll-behavior-x : `auto` → `contain`
- overscroll-behavior-y : `auto` → `contain`

### bloc .sb-block
- aucun écart de style ; seule la boîte diffère (contenu différent).

### titre de bloc h3
- margin-block-end : `8px` → `0px`
- margin-bottom : `8px` → `0px`
- min-block-size : `0px` → `auto`
- min-height : `0px` → `auto`
- min-inline-size : `0px` → `auto`
- min-width : `0px` → `auto`

### cartes .sb-upcoming
- aucun écart de style ; seule la boîte diffère (contenu différent).

### carte « à venir »
- aucun écart de style ; seule la boîte diffère (contenu différent).

### tuile .sb-icon-tile
- aucun écart de style ; seule la boîte diffère (contenu différent).

### carte : titre
- display : `inline` → `block`
- overflow-block : `visible` → `hidden`
- overflow-inline : `visible` → `hidden`
- overflow-x : `visible` → `hidden`
- overflow-y : `visible` → `hidden`
- text-overflow : `clip` → `ellipsis`
- text-wrap-mode : `wrap` → `nowrap`

### carte : détail
- aucun écart de style ; seule la boîte diffère (contenu différent).

### carte : échéance .sb-when
- aucun écart de style ; seule la boîte diffère (contenu différent).

### grille .sb-cards
- grid-template-rows : `204.625px` → `196.5px`

### carte .sb-card
- aucun écart de style ; seule la boîte diffère (contenu différent).

### carte : titre h3
- aucun écart de style ; seule la boîte diffère (contenu différent).

### carte : icône du titre
- aucun écart de style ; seule la boîte diffère (contenu différent).

### liste .sb-terms
- grid-template-rows : `17.25px 17.25px 17.25px 17.25px` → `17.25px 17.25px 17.25px 17.25px 17.25px 17.25px`

### ligne de .sb-terms
- aucun écart de style ; seule la boîte diffère (contenu différent).

### terme dt
- flex-shrink : `1` → `0`

### valeur dd
- min-inline-size : `auto` → `0px`
- min-width : `auto` → `0px`
- overflow-wrap : `normal` → `anywhere`
- text-align : `start` → `right`

### tête d’activité
- aucun écart de style ; seule la boîte diffère (contenu différent).

### titre « Activité »
- aucun écart de style ; seule la boîte diffère (contenu différent).

### titre « Activité », icône
- aucun écart de style ; seule la boîte diffère (contenu différent).

### historique .sb-timeline
- max-block-size : `311px` → `none`
- max-height : `311px` → `none`
- overflow-block : `auto` → `visible`
- overflow-inline : `auto` → `visible`
- overflow-x : `auto` → `visible`
- overflow-y : `auto` → `visible`

### entrée d’historique
- ::before : présent seulement sur la référence

### pastille .sb-timeline-dot
- aucun écart de style ; seule la boîte diffère (contenu différent).

### entrée : texte
- overflow-wrap : `normal` → `anywhere`
- white-space-collapse : `collapse` → `preserve`

### entrée : gras
- overflow-wrap : `normal` → `anywhere`
- white-space-collapse : `collapse` → `preserve`

### entrée : date
- aucun écart de style ; seule la boîte diffère (contenu différent).

