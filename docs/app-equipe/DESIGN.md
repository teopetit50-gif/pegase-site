# App équipe Omega : relevé de design

- **Date du relevé** : 02/12/2026 (heure de Guadeloupe).
- **Mission** : voir `README.md` dans ce dossier (la demande d'origine de Teo y est recopiée).
- **Statut** : relevé fait à l'étape 0 ; mis à jour le 02/12/2026 après la construction de l'étape 1 (§ 5.1 corrigé, § 8 à § 10 et § 12 mis à jour, § 13 ajouté : les écarts mesurés) ; mis à jour le 02/12/2026 après l'étape 2 (§ 14 ajouté : la fenêtre du Mac et ce que le lien avec Claude ajoute à l'écran).

La règle n° 1 de la mission : le design est une **copie 1:1** de l'image de l'app affichée sur la page d'accueil d'omegaai.fr. Barre latérale et barre du haut doivent être identiques. Seul le contenu change.

---

## 0. D'où viennent les valeurs

| Source | Rôle |
|---|---|
| `reference/fenetre-1440.png` | l'image de référence : la fenêtre de l'app à 1440 px, rétina ×2 (2472 × 1610 px pour 1236 × 805 px affichés) |
| `reference/DESIGN-DASHBOARD-ACCUEIL.md` | la fiche de design du 26/11/2026, relevée sur le site en ligne avec les styles calculés par le navigateur. Annexe A : tout le CSS exact. Annexe B : le balisage exact. Annexe C : le bandeau WebGL. **En cas de doute, les annexes font foi.** |
| `components/accueil-sx/gen/SxFiche.tsx` et `components/accueil-sx/sx.css` | la reproduction déjà en ligne dans ce dépôt : c'est le code qui dessine l'image sur l'accueil. Les icônes y sont en SVG, tracé par tracé. |
| `components/accueil-sx/gen/SxPlateforme.tsx` | les autres écrans d'app de la même page d'accueil (tableaux, filtres, boutons). Même famille graphique. Sert pour ce que l'image ne montre pas (§ 9). |

**Vérification du 02/12/2026.** La fiche du 26/11 a été comparée au site servi aujourd'hui par omegaai.fr :

- les 203 règles CSS de l'annexe A.1 se retrouvent à l'identique dans les feuilles servies (203 sur 203), et dans `sx.css` d'`origin/main` (203 sur 203) ;
- les textes de la barre latérale, de la barre du haut et de la fiche sont présents dans la page servie ;
- les deux fichiers de la reproduction n'ont pas bougé depuis le 26/11 (dernier commit : `77c45155`).

La fiche du 26/11 est donc toujours exacte. Ce document en reprend les valeurs utiles à l'app équipe et ajoute ce qui manquait : les tailles d'icônes des outils, l'absence d'états de survol, et la liste de ce que l'image ne montre pas.

**Une erreur relevée dans la fiche du 26/11** : son tableau des couleurs donne `#f5f5f5` pour la « ligne active du menu ». Le CSS dit autre chose : la ligne active est sur fond `#fff` avec un filet d'ombre (§ 4.4). Le CSS fait foi.

---

## 1. Fondations

### 1.1 Police

- **Google Sans**, police variable, graisses 400 à 700 (licence SIL OFL, Google Fonts).
- Pile : `"Google Sans", Arial, sans-serif`.
- Graisses utilisées : **400** texte courant, **500** valeurs, **550** libellés forts (ligne active, onglet actif, titres de bloc, nom d'utilisateur), **600** noms et titres, **700** lettre du logo.
- La graisse 550 n'existe qu'en police variable. Ne pas l'arrondir à 500 ni à 600.
- Taille de base de la fenêtre : **12 px**. Toutes les tailles sont en px absolus.
- Chiffres tabulaires (`font-variant-numeric: tabular-nums`) sur les compteurs du menu et les valeurs des listes.

### 1.2 Couleurs

| Rôle | Valeur |
|---|---|
| Encre principale (titres, valeurs, icônes du menu) | `#171717` |
| Texte de base de la fenêtre | `#202020` |
| Texte du menu, flèche « précédent » | `#525252` |
| Texte du bouton « Demander à l'IA » | `#404040` |
| Texte atténué (fil d'Ariane, outils, onglets) | `#737373` |
| Bascule de panneau | `#8a8a8a` |
| Texte très atténué (intertitres, compteurs, recherche, rôle) | `#a3a3a3` |
| Séparateurs du fil d'Ariane | `#c4c4c4` |
| Flèche « suivant » désactivée, cercle du « +1 » | `#d4d4d4` |
| Filet intérieur (`--illustration-line`) | `#e5e5e5` |
| Filet de l'ombre de la ligne active | `#e9e9e9` |
| Fond de la fenêtre, des cartes, de la recherche, de la ligne active | `#ffffff` |
| Fond de la barre latérale, du coin des feux, de la touche ⌘K | `#fafafa` |
| Puce de délai (« Dans 13 jours ») | texte `#525252` sur `#f5f5f5` |
| Fond du compteur « +1 » | `#f1f1f1` |
| Vert « statut OK » | texte `#16a34a` sur `rgba(22,163,74,.10)` |
| Orange « avertissement » | texte `#f06a00` sur `rgba(240,106,0,.10)` |
| Pastille rouge du menu | `#f4001d`, texte blanc |
| Points de couleur (carrés arrondis) | `#16a34a`, `#2d00f7`, `#f06a00` |
| Bordures des avatars de la barre du haut | `#3b82f6`, `#16a34a`, `#ef4444` (pointillés) |
| Feux macOS | `#ff5f57`, `#febc2e`, `#28c840`, liseré intérieur 0,5 px `rgba(0,0,0,.18)` |

**Dégradé de marque** : `#2D00F7 → #F4001D → #F21A00 → #DD3700 → #F06A00 → #F28900`.

- Logo carré : `linear-gradient(135deg, #2d00f7, #f4001d 55%, #f28900)`.
- Texte de la ligne IA du menu : `linear-gradient(90deg, #2d00f7, #f4001d 60%, #f06a00)` avec `background-clip: text`.
- Liseré du bouton « Demander à l'IA » : `linear-gradient(110deg, #2d00f7, #f4001d, #f21a00, #dd3700, #f06a00, #f28900)` sur 1 px, posé par masque.

### 1.3 Rayons

| Élément | Rayon |
|---|---|
| Fenêtre | 10 px |
| Cartes | 8 px |
| Tuile d'icône, recherche | 7 px |
| Lignes du menu, logo carré, bouton « Demander à l'IA » | 6 px |
| Puces de statut et de délai | 5 px |
| Touche ⌘K | 4 px |
| Points de couleur | 3 px (des carrés arrondis, pas des ronds) |
| Soulignement de l'onglet actif | 2 px |
| Avatars, pastille, points de frise | 999 px |

### 1.4 Ombres

- **Ligne active du menu** : `0 0 0 1px #e9e9e9, 0 1px 2px rgba(0,0,0,.05)`.
- **Avatar de fiche** : double anneau `0 0 0 2px #fff, 0 0 0 3px #e5e5e5`.
- **Tuile d'icône noire** : fond `#292929`, reflet `linear-gradient(#fff3 4.1%, #fff0 43.9%)`, filet haut `#ffffff26`, ombre `inset 0 1px 1px #ffffff4d, 0 40px 16px #0b0b0b03, 0 23px 14px #0808080d, 0 10px 10px #05050517, 0 3px 6px #0000001a`.
- Aucune ombre portée grise ailleurs. Les séparations sont des filets de 1 px.

### 1.5 Icônes

Jeu **Solar** (480 Design, libre), trait de 1,5 pour les versions « outline ». Les tracés exacts sont dans `SxFiche.tsx` : on les reprend tels quels, sans passer par une bibliothèque.

| Emplacement | Icône | Taille |
|---|---|---|
| Bascule de panneau | `solar:panel-right-outline` | 16 px |
| Précédent, suivant | `solar:alt-arrow-left-outline`, `alt-arrow-right-outline` | 15 px |
| Sélecteur à droite du nom | `solar:sort-vertical-bold` | 14 px |
| Recherche | `solar:magnifier-outline` | 14 px |
| Lignes du menu | versions « bold » (voir § 4.4) | 16 px |
| Étincelle de la ligne IA | tracé maison, viewBox 20 × 20 | 16 px |
| Séparateur du fil d'Ariane | `solar:alt-arrow-right-outline` | 14 px |
| Partager | `solar:square-share-line-outline` | 17 px |
| Discussion | `solar:dialog-2-outline` | 18 px |
| Aide | `solar:question-circle-outline` | 18 px |
| Plus d'options (trois points verticaux) | tracé maison, trait 1,5 | 18 px |
| Bouton « Demander à l'IA » (bulle + étincelle) | tracé maison, trait 1,5 | 17 px |
| Titres de bloc | versions « outline » | 14 px |
| Frise d'activité | versions « outline », dans un rond de 25 px | 14 px |

---

## 2. La fenêtre

```css
.sb-app {
  display: grid;
  grid-template-columns: clamp(184px, 18%, 216px) minmax(0, 1fr);
  grid-template-rows: 44px 1fr;
  background: #fff; color: #202020; font-size: 12px;
  border-radius: 10px; overflow: hidden;
}
```

| Zone | Place dans la grille | Taille à 1440 px |
|---|---|---|
| Coin des feux (`.sb-topbar`) | ligne 1, colonne 1 | 216 × 44 px |
| Barre latérale (`.sb-sidebar`) | ligne 2, colonne 1 | 216 × 750 px |
| Partie droite (`.sb-app-main`) | lignes 1 et 2, colonne 2 | 1010 px de large |

La fenêtre de l'image mesure 1226 × 794 px. Sous 1100 px de large, la barre latérale est fixée à 184 px.

**Écart assumé, à valider.** Sur l'accueil, la fenêtre est posée dans un cadre de verre, sur une scène tramée avec des filets de repère. Ce décor appartient à la page d'accueil, pas à l'app. Dans l'app équipe, la fenêtre de l'image **est** la fenêtre de l'app Mac : pas de cadre de verre, pas de scène.

---

## 3. Coin des feux (en haut à gauche)

- Hauteur 44 px, fond `#fafafa`, filet droit et filet bas `1px #e5e5e5`.
- Contenu : `padding: 0 12px 0 14px`, `gap: 14px`.
- **Feux** : trois ronds de 12 px espacés de 8 px, `#ff5f57`, `#febc2e`, `#28c840`, liseré intérieur `inset 0 0 0 .5px rgba(0,0,0,.18)`.
- **Bascule de panneau** : 16 px, `#8a8a8a`, poussée à droite (`margin-left: auto`).
- **Flèches d'historique** : 15 px, `gap: 6px`. « Précédent » en `#525252`, « suivant » désactivée en `#d4d4d4`.

**Dans l'app Mac** : les vrais boutons de fenêtre de macOS prennent exactement la place des feux dessinés (14 px du bord gauche, centrés dans les 44 px). La page ne dessine pas de faux feux par-dessus. Les flèches deviennent de vraies flèches « page précédente, page suivante », la bascule replie vraiment la barre latérale.

---

## 4. Barre latérale

Conteneur : fond `#fafafa`, filet droit `1px #e5e5e5`, `padding: 12px 10px`, colonne flexible, `gap: 2px`, texte `#525252`.

### 4.1 Nom de l'espace (`.sb-workspace`)

- `padding: 4px 6px 10px`, `gap: 8px`.
- Carré de 22 px, rayon 6 px, dégradé de marque à 135°, une lettre blanche de 11 px en graisse 700.
- Nom en 13 px, graisse 600, interlettrage −0,01em, `#171717`, qui prend toute la largeur restante.
- Icône de tri 14 px `#a3a3a3` à droite.

### 4.2 Recherche (`.sb-search`)

- Fond `#fff`, bordure `1px #e5e5e5`, rayon 7 px, `padding: 6px 8px`, `gap: 7px`, `margin-bottom: 8px`.
- Loupe 14 px, texte « Rechercher » en 12 px `#a3a3a3`.
- Touche « ⌘K » : 10 px `#737373`, fond `#fafafa`, bordure `1px #e5e5e5`, rayon 4 px, `padding: 1px 5px`.

### 4.3 Intertitres (`.sb-nav-label`)

10,5 px, graisse 550, `#a3a3a3`, interlettrage +0,02em, `margin: 14px 8px 4px`.

### 4.4 Lignes du menu (`.sb-nav li`)

- Liste en colonne, `gap: 1px`.
- Ligne : `padding: 6px 8px`, `gap: 9px`, rayon 6 px, 12,5 px, sur une seule ligne, le libellé coupé par « … » s'il déborde.
- Icône 16 px en `#171717`.
- **Compteur** : 11 px `#a3a3a3`, chiffres tabulaires, à droite.
- **Pastille** : fond `#f4001d`, texte blanc 10 px en graisse 600, `min-width: 18px`, `padding: 1px 5px`, rayon 999 px, centrée.
- **Ligne active** : fond `#fff`, texte `#171717` en graisse 550, ombre `0 0 0 1px #e9e9e9, 0 1px 2px rgba(0,0,0,.05)`.
- **Ligne IA** : étincelle 16 px en `#f4001d`, texte en dégradé de marque à 90°, graisse 550.
- **Point de couleur** (lignes « Sociétés ») : carré de 8 × 8 px, rayon 3 px, `margin: 0 4px`.

Contenu de l'image, dans l'ordre : Accueil · À valider (pastille 3) · Demander à Omega · *Gestion* · Ventes (42, ligne active) · Achats · Stock · Banque · Comptabilité · Documents · *Sociétés* · Maison Laurent SAS · Alpes Distribution · Jura Services.

Icônes de l'image : Accueil `home-smile-bold`, À valider `inbox-line-bold`, Ventes `users-group-rounded-bold`, Achats `wallet-money-bold`, Stock `calendar-date-bold`, Banque `shield-check-bold`, Comptabilité `chart-2-bold`, Documents `document-text-bold`, Réglages `settings-minimalistic-bold`.

### 4.5 Pied (`.sb-sidebar-foot`)

- Collé en bas : `margin-top: auto`, `padding-top: 12px`, colonne, `gap: 8px`.
- Ligne « Réglages » (une ligne de menu ordinaire).
- **Bloc utilisateur** : filet haut `1px #e5e5e5`, `padding: 8px 6px 2px`, `gap: 8px` ; avatar rond de 26 px ; nom en 12 px, graisse 550, `#171717` ; rôle en 10,5 px `#a3a3a3`.

---

## 5. Barre du haut (`.sb-record-header`)

- Hauteur **44 px**, `padding: 0 12px 0 16px`, `gap: 16px`, sans retour à la ligne, filet bas `1px #e5e5e5`.

### 5.1 Fil d'Ariane (`.sb-breadcrumb`)

- 12 px, `gap: 6px`, sur une ligne.
- Éléments en `#737373`. Séparateurs de 12 px en `#c4c4c4` (corrigé le 02/12 : le premier relevé disait 14 px, la mesure sur le site donne 12).
- Dernier élément (`aria-current`) : `#171717`, graisse 550, coupé par « … » s'il déborde.

### 5.2 Outils (`.platform-payroll-tools`)

Poussés à droite (`margin-left: auto`), `gap: 10px`, `#737373`. Chaque bouton : sans fond ni bordure, `gap: 5px`, `padding: 3px 0`, 12 px, interligne 1,2.

Dans l'ordre :

1. **Pile d'avatars** : ronds de 24 px, bordure de 2 px, superposés de −5 px, `padding-right: 2px`. Bordures : bleu `#3b82f6`, vert `#16a34a`, rouge `#ef4444` en pointillés. Compteur « +1 » : texte 9 px sur `#f1f1f1`, cerclé de `#d4d4d4`.
2. **Partager** : icône 17 px puis le mot.
3. Séparateur de 1 × 18 px `#e5e5e5`, `margin: 0 4px`.
4. **Discussion** (18 px), **Aide** (18 px), **Plus d'options** (18 px).
5. Second séparateur.
6. **« Demander à l'IA »** : `padding: 6px 8px`, rayon 6 px, texte `#404040`, icône 17 px. Le contour en dégradé est un `::before` de `padding: 1px`, dégradé à 110°, avec le masque `content-box exclude`. Pas de fond.

---

## 6. En-tête de fiche et onglets (`.sb-record-bar`)

- Rangée flexible, `justify-content: space-between`, `padding: 0 18px 0 16px`, filet bas `1px #e5e5e5`.
- **Identité** : `padding: 12px 0`, `gap: 10px`.
  - Avatar de 36 px, double anneau (§ 1.4), initiales sur fond `#4a6078`.
  - Nom en 15 px, graisse 600, interlettrage −0,02em.
  - Puce de statut à 8 px du nom : 10 px, `padding: 2px 5px`, rayon 5 px, point de 4 px à 5 px du texte. Vert `#16a34a` sur `rgba(22,163,74,.1)` ; variante orange `#f06a00` sur `rgba(240,106,0,.1)` ; variante grise `#737373` sur `#f5f5f5`.
  - Ligne d'identité en 11,5 px, à 2 px sous le nom, éléments séparés par « · ».
- **Onglets** : à droite, `gap: 18px`, 12 px, `#737373`, chaque onglet sur toute la hauteur de la barre.
  - Onglet actif : `#171717`, graisse 550, trait de 2 px `#171717` (rayon 2 px) à `bottom: -1px`, posé sur le filet de la barre.

---

## 7. Corps de la fiche (`.sb-record-body`)

```css
display: grid;
grid-template-columns: minmax(0, 2fr) minmax(240px, 1fr);
```

- Colonne gauche : `padding: 16px`, colonne flexible, `gap: 16px` (673 px à 1440 px).
- Colonne droite : `padding: 16px 16px 16px 0`, `gap: 16px` (337 px à 1440 px).
- **Titre de bloc** (`h3`) : 11 px, graisse 550, `#737373`, interlettrage +0,01em, icône 14 px `#a3a3a3` à 6 px, `margin-bottom: 8px`.

Blocs de l'image, et ce que l'app équipe en fait :

| Bloc de l'image | Valeurs clés | Dans l'app équipe |
|---|---|---|
| **À venir** : deux cartes | grille 2 colonnes, `gap: 8px` ; carte : bordure `1px #e5e5e5`, rayon 8 px, `padding: 10px`, `gap: 10px` ; tuile noire 30 px rayon 7 px ; titre 12 px graisse 550 ; ligne 11 px `#737373` ; puce de délai 10 px graisse 500, `padding: 3px 7px` | **repris** : prochaine action, prochain rendez-vous |
| **Carte à liste de termes** (« Devis ») | carte : bordure `1px #e5e5e5`, rayon 8 px, `padding: 12px` ; liste 11,5 px, `gap: 7px`, libellé `#737373`, valeur `#171717` graisse 500 | **repris** pour les coordonnées de la fiche |
| **Frise « Activité »** | ligne : `gap: 10px`, `padding: 9px 0` ; rond de 25 px, bordure `1px #e5e5e5`, icône `#525252` ; trait vertical `1px #e5e5e5` ; texte 11,5 px `#525252`, interligne 1,4, partie forte `#171717` graisse 550 ; date 10,5 px `#a3a3a3` | **repris** pour l'historique de suivi (notes, appels, rendez-vous, changements de statut) |
| **Bandeau « Résumé de l'IA »** | dégradé + shader WebGL | **non repris pour l'instant** : il faudrait un vrai résumé, et la mission interdit les fausses données |
| **Indicateurs**, **Facturé / Encaissé**, **Dépenses du projet** | graphiques | **non repris** : ce sont des écrans d'une entreprise cliente |

---

## 8. États au survol et au clavier

**Constat : l'image de référence n'a aucun état de survol.** C'est une illustration fixe. Dans tout le CSS servi, aucune règle `:hover` ne touche la barre latérale, la barre du haut, les onglets ou les cartes. Le seul état interactif présent est le contour clavier des boutons d'outils : `outline: 2px solid #737373; outline-offset: 3px` (`:focus-visible`).

Il n'y a donc rien à recopier. Une app qu'on utilise en a pourtant besoin. **Proposition, appliquée à l'étape 1 (`app-equipe/styles/app.css`, partie 2) et toujours à valider à l'écran par Teo**, faite uniquement avec les couleurs déjà présentes dans l'image :

| Élément | Au survol |
|---|---|
| Ligne du menu (non active) | fond `#f5f5f5`, texte `#171717` |
| Ligne active | inchangée |
| Onglet inactif | texte `#171717` |
| Élément du fil d'Ariane | texte `#171717` |
| Bouton d'outil | couleur `#171717` |
| Ligne d'une liste (clients, rendez-vous) | fond `#fafafa` |
| Carte cliquable | bordure `#d4d4d4` |
| Champ « Rechercher », champs de saisie, filtres | bordure `#d4d4d4` |
| Flèches d'historique et icône de la barre latérale (coin des feux) | couleur `#171717` |
| Focus clavier, partout | `outline: 2px solid #737373; outline-offset: 3px` (repris de l'image) |

Transition : `120ms ease` sur la couleur, le fond et la bordure. Aucun mouvement. Coupée si le Mac demande de réduire les animations.

Dans le tableau de mesure, ces ajouts apparaissent dans la colonne « Survol » (curseur et transition) : ils sont comptés à part des écarts de style.

---

## 9. Ce que l'image ne montre pas

L'image montre une fiche client. L'app équipe a besoin de choses qui n'y figurent pas. Elles sont composées avec les seules valeurs des § 1 à 7 (couleurs, tailles de texte, filets, rayons, graisses). **Ce sont des propositions : à valider à l'écran par Teo.** Toutes sont dans `app-equipe/styles/app.css`, parties 3 et 4, au préfixe `eq-`.

| Besoin | Ce qui a été fait à l'étape 1 |
|---|---|
| **Liste de clients** | tableau à colonnes fixes, lignes de 36 px, texte 12 px, en-têtes 11,5 px en `#737373` qui restent en haut au défilement, filets `#e5e5e5`, nom en graisse 550, date en retard en orange `#f06a00`. Colonnes triables au clic. |
| **Onglets par statut** | les onglets de l'image (`.sb-record-tabs`), avec le nombre de fiches |
| **Boutons** | hauteur 26 px, 12 px. Le bouton principal reprend le noir `#292929` de l'image ; le bouton de suppression est rouge `#f4001d`. |
| **Filtres** | pastilles de 30 px, bordure `1px #e5e5e5`, rayon 6 px |
| **Champs de saisie** (note, date, heure, statut) | calqués sur le champ « Rechercher » de l'image : fond `#fff`, bordure `1px #e5e5e5`, rayon 7 px, `padding: 6px 8px`, 12 px |
| **Agenda jour et semaine** | grille horaire de 48 px par heure, filets `#e5e5e5`, rendez-vous en cartes blanches à liseré (noir : rendez-vous, bleu : appel, orange : à recontacter), trait de l'heure courante, panneau du jour à droite |
| **Fenêtres** (rendez-vous, client, confirmation) | carte de l'image (rayon 8 px, bordure `1px #e5e5e5`) sur un voile ; la confirmation de suppression dit ce qui sera supprimé |
| **Menus** (Aide, Plus d'options, espace) | petite carte de l'image, lignes de menu avec icône au trait |
| **Recherche ⌘K** | fenêtre centrée, champ puis résultats groupés (clients, rendez-vous) |
| **Écran de connexion** | carte centrée, carré « O », deux champs, bouton principal |

---

## 10. De l'image à l'app équipe : ce qui change

La forme ne change pas. Le contenu, si.

### Barre latérale

| Dans l'image | Dans l'app équipe |
|---|---|
| Carré « L », « Holding Laurent », icône de tri | Carré « O », « Omega », icône de tri gardée |
| Recherche ⌘K | identique ; cherche un client ou un rendez-vous |
| Accueil | **Aujourd'hui** (même icône) |
| À valider + pastille rouge | retiré (accord de Teo du 02/12 sur trois sections) |
| Demander à Omega (ligne en dégradé) | retiré (même accord) |
| Intertitre « Gestion » | intertitre « Suivi » |
| Ventes (42), ligne active | **Clients**, avec le nombre de fiches (même icône) |
| Achats, Banque, Comptabilité, Documents | retirés : sections d'une entreprise cliente |
| Stock | **Agenda** (l'icône de « Stock » dans l'image est déjà un calendrier : `calendar-date-bold`) |
| Intertitre « Sociétés » et ses trois lignes | retiré (même accord) |
| Réglages | retiré (même accord) |
| Alice Morel, Administration | le nom et le rôle du compte connecté, avatar à initiales ; un clic ouvre le menu de l'espace (actualiser, se déconnecter) |

### Barre du haut

| Dans l'image | Dans l'app équipe |
|---|---|
| Ventes › Clients › Anne-Marie Roux | Clients › nom du client ; Agenda › Semaine du … ; Aujourd'hui |
| Pile d'avatars « +1 » | retirée tant que Teo est seul ; elle revient avec l'équipe |
| Partager | gardé : copie l'essentiel de l'écran en texte (proposition) |
| Discussion | gardé : ouvre le suivi du client affiché, sinon la recherche (proposition) |
| Aide | gardé : petit menu d'aide et de raccourcis (proposition) |
| Plus d'options | gardé : nouveau client, nouveau rendez-vous, masquer la barre latérale, actualiser, se déconnecter |
| Demander à l'IA | gardé, même dessin ; depuis l'étape 2, il ouvre un petit menu qui explique le lien avec Claude et ouvre Claude (§ 14) |
| Icône de la barre latérale et flèches d'historique (coin des feux) | actives : masquer ou afficher la barre latérale, écran précédent et suivant |

### Fiche client

| Dans l'image | Dans l'app équipe |
|---|---|
| Avatar « AR », nom, puce « À jour », ligne d'identité | initiales, nom du client, puce de statut, « secteur · territoire · suivi par » |
| Onglets Vue d'ensemble, Devis, Factures, Documents, Stock, Activité | Vue d'ensemble, Suivi, Rendez-vous |
| À venir | prochaine action, prochains rendez-vous |
| Carte « Devis » | cartes « Coordonnées » et « Suivi commercial », puis le problème relevé, les pages rattachées et les notes quand ils existent |
| Activité | historique de suivi daté |

Un champ sans donnée reste vide. Aucun client, aucun chiffre, aucun texte inventé.

---

## 11. Pièges

1. Ne pas remplacer Google Sans : les chasses changent et l'écran ne ressemble plus.
2. Garder la graisse 550.
3. Le contour en dégradé du bouton « Demander à l'IA » se fait par masque (`mask-composite: exclude`), pas par `border-image`, qui ignore les coins arrondis.
4. Les points de couleur sont des carrés arrondis (rayon 3 px).
5. La ligne active du menu est blanche avec un filet d'ombre, pas grise.
6. Les icônes du menu sont les versions pleines (« bold ») ; celles de la barre du haut et des titres de bloc sont les versions au trait (« outline », 1,5).
7. Dans l'app Mac, ne pas dessiner de faux feux sous les vrais boutons de fenêtre.

---

## 12. Recette : la comparaison côte à côte

Avant de montrer un écran à Teo, lancer `app-equipe/outils/comparer.mjs` (mode d'emploi dans `app-equipe/LISEZMOI.md`). L'outil :

1. ouvre omegaai.fr et l'app à la taille de l'image (fenêtre de 1226 × 794 px, barre latérale de 216 px), en rétina ×2 ;
2. lit, pour chaque élément commun, **toutes** les propriétés du style calculé (456 par élément) et sa boîte (position et taille), sur la référence en ligne et sur l'app ;
3. écrit le tableau, une ligne par élément : identique, ou écart ;
4. fabrique les planches côte à côte : la coquille seule (barre du haut et barre latérale) et l'écran entier.

La mesure se fait contre le site en ligne, et non contre les valeurs recopiées dans ce document : si l'image change sur l'accueil, la comparaison le voit.

Le tableau et la planche de la coquille sont gardés dans `docs/app-equipe/comparaisons/`. Les planches d'écran entier portent de vraies fiches : elles se montrent à Teo dans la conversation et ne vont pas dans le dépôt.

Tant que la barre latérale ou la barre du haut diffère, l'écran n'est pas rendu.

---

## 13. Écarts mesurés le 02/12/2026

Résultat de la comparaison sur la fiche client : 92 éléments, 70 identiques, 22 avec un écart, aucun absent. **Barre latérale et barre du haut : aucun écart de style.** Leurs éléments ne changent de position que là où le contenu change (lignes du menu retirées, noms de longueur différente) : le tableau le note « style identique, boîte différente ». Les 22 écarts sont tous ci-dessous, avec leur raison. Aucun ne change une couleur, une taille de texte, une graisse, un espacement ou un rayon de l'image.

| Élément | Écart | Raison |
|---|---|---|
| Fenêtre (`.sb-app`) | coins de 10 px → 0, ombre → aucune, hauteur 794,36 → 794 | dans l'image, la fenêtre est dessinée dans une page ; dans l'app, c'est la vraie fenêtre du Mac qui porte les coins et l'ombre |
| Zone principale, fiche, barre du haut | `min-height: 0` et `flex-shrink: 0` | pour que le contenu défile à l'intérieur de la fenêtre ; sans effet visible |
| En-tête de fiche (`.sb-record-bar`) | ne se réduit pas ; nom et ligne d'identité coupés par « … » ; onglets non compressés | un vrai nom de client peut être long, celui de l'image tient toujours |
| Puce de statut | la couleur suit le statut | l'image n'a que « À jour » ; les autres couleurs viennent des variantes de la même puce |
| Corps de la fiche (`.sb-record-body`) | devient la zone qui défile | une vraie fiche dépasse la hauteur de la fenêtre |
| Titres de bloc | marge remise à zéro, bouton d'action à droite | l'app ajoute des boutons (« Rendez-vous », « Ajouter ») que l'image n'a pas : proposition |
| Cartes « À venir » | texte sur une ligne, coupé par « … » | même raison que l'en-tête |
| Listes de coordonnées | intitulé non compressé, valeur alignée à droite et qui peut passer à la ligne | adresses et courriels réels, plus longs que ceux de l'image |
| Activité | pas de hauteur maximale dans l'onglet Suivi ; les retours à la ligne d'une note sont gardés | l'historique entier doit se lire |
| Tous les éléments cliquables | curseur et transition de 120 ms | les états de survol du § 8 (proposition) |
| Avatars | l'état « sans photo » de l'image (initiales `#45563c` sur `#ebeee4`) | pas de photo inventée |
| Barre de défilement | couleur non comparée | elle est réglée au niveau de la page d'accueil, hors de l'image |

**Largeur de la fenêtre.** Les règles de l'image s'adaptent à la largeur de l'écran, et l'app les garde : sous 1100 px la barre latérale passe à 184 px, sous 1000 px le corps passe sur une colonne, sous 760 px la barre latérale disparaît. La fenêtre du Mac (étape 2) aura donc une largeur minimale de 1101 px pour rester identique à l'image.

---

## 14. La fenêtre du Mac et le lien avec Claude (étape 2, 02/12/2026)

Rien de ce paragraphe ne change la barre latérale ni la barre du haut : la comparaison du § 12, relancée après l'étape 2 sur Aujourd'hui et sur l'Agenda, rend les mêmes résultats qu'à l'étape 1.

### 14.1 La fenêtre

| Élément | Valeur | D'où elle vient |
|---|---|---|
| Taille à la première ouverture | 1226 × 794 | la taille de l'image |
| Taille minimale | 1101 × 620 | sous 1100 px, les règles de l'image rétrécissent la barre latérale |
| Barre de titre | transparente, sans titre, le contenu monte jusqu'en haut | l'image n'a pas de barre de titre : le coin des feux en tient lieu |
| Coins et ombre | ceux de macOS | § 13, ligne « Fenêtre » |

### 14.2 Les trois feux

Ce sont les vrais boutons de macOS, déplacés là où l'image dessine les siens. Mesuré dans la fenêtre ouverte :

| | Image (dessin) | App Mac (bouton réel) |
|---|---|---|
| Centre du premier feu | 20 px du bord gauche (retrait de 14 px + rayon de 6 px) | 20 px (bouton de 14 px posé à 13 px) |
| Pas entre deux feux | 20 px (12 px + 8 px d'écart) | 20 px |
| Centre vertical | 22 px (milieu des 44 px) | 21,5 px (bouton de 16 px de haut, posé dans une bande de 43 px) |
| Diamètre visible | 12 px | 12 px, dessiné par macOS |

Les feux dessinés par l'image restent dans la page pour garder l'espacement, mais sont rendus invisibles dans la fenêtre du Mac : `.eq-natif .sb-traffic { visibility: hidden }`. Dans un navigateur, ils restent visibles.

Les couleurs des vrais boutons sont celles de macOS. Elles suivent le système : grises quand la fenêtre n'est pas au premier plan, avec les symboles au survol. L'image, elle, est figée.

### 14.3 Déplacer la fenêtre

La fenêtre se déplace en tirant une zone vide du coin des feux ou de la barre du haut, et s'agrandit par un double-clic au même endroit. Les boutons, le fil d'Ariane et les outils gardent leur clic. Le texte de ces deux barres ne se sélectionne pas.

### 14.4 Ce que le lien avec Claude ajoute à l'écran

Aucun élément nouveau : tout réemploie des éléments déjà relevés.

| Ajout | Élément réemployé |
|---|---|
| Message « Claude : rendez-vous ajouté… » après une action de Claude | le message bref de l'app (« Enregistré », « Copié ») |
| Mention « · via Claude » à côté d'une entrée de suivi | la ligne de méta de l'activité (`.sb-timeline small`), même couleur, même taille |
| Fenêtre « Claude demande une suppression » | la fenêtre de confirmation de l'app, bouton rouge « Supprimer », bouton « Annuler » |
| Menu du bouton « Demander à l'IA » | le petit menu des outils de la barre du haut : deux courts paragraphes et la ligne « Ouvrir Claude » |

### 14.5 L'écran de connexion

La carte de l'étape 1 (§ 9) gagne un bouton secondaire sous « Se connecter » : « Pas de mot de passe ? Recevoir un lien par e-mail ». Il mène à une seconde vue de la même carte : un texte d'explication, un champ « Lien ou code reçu », le bouton principal « Valider » et le bouton secondaire « Retour ». Depuis le 03/12/2026, dans la fenêtre du Mac, le texte dit de cliquer sur le bouton de l'e-mail et d'accepter « Ouvrir Omega Équipe » ; un second paragraphe garde le collage en secours, et le champ s'appelle « Ou le lien copié, ou le code reçu ». Un lien refusé s'affiche en rouge sous les champs, comme une erreur de mot de passe. Carte de 340 px, coins de 10 px, texte de 12 px : les valeurs de l'étape 1. Les champs et les boutons sont ceux des fenêtres de saisie.

### 14.6 L'icône de l'app et le logo (décision de Teo, 03/12/2026)

Jusqu'au 03/12/2026, l'icône et la barre latérale reprenaient le carré « O » en dégradé de l'image. Teo a demandé le vrai logo : « le logo Omega soit le vrai logo et que la couleur de l'icône de l'app soit blanc avec le logo Omega noir ». C'est un écart voulu avec l'image, limité à cet élément.

- **Source** : `mac/logo-omega.png`, copie du logo du site (`public/logo-pegase.png`) : 512 px, marque unie `#0f1013` sur fond transparent.
- **Icône** (`mac/icone.png`, fabriquée par `outils/icone.py`) : plaque blanche à la grille des icônes macOS (824 px dans 1024, coins de 185 px, ombre de 26 % descendue de 14 px), logo noir au centre dans un carré de 584 px.
- **Dans l'app** : `public/logo-omega.png` (96 px), affiché par `LogoOmega` dans la boîte de l'ancien carré, 22 px sur 22, dans la barre latérale et sur la carte de connexion. Le mot « Omega » à côté ne change pas.
- **Contrôle** : la comparaison à l'image note désormais le carré `.sb-workspace-mark` comme absent de l'app : c'est cet écart, et lui seul.

---

## 15. Google Agenda et la page Mail (étape 3, 03/12/2026)

L'image de référence ne montre ni agenda Google ni page Mail. Tout est composé avec ses pièces et ses seules valeurs (gris `#171717` à `#fafafa`, filets `#e5e5e5`, bleu `#2d00f7`, rouge `#f4001d`, vert `#16a34a`, toutes présentes dans `styles/omega.css`), dans `styles/app.css`, au préfixe `eq-`. La barre latérale et la barre du haut ne changent pas, à une ligne près : l'entrée « Mail ».

### 15.1 L'entrée « Mail » de la barre latérale

Une ligne de menu comme les autres (`.sb-nav li`, § 4.4), sous « Agenda ». Icône : `inbox-line-bold`, l'une des icônes de l'accueil, ajoutée à la liste de `outils/generer-icones.py`. Le fil d'Ariane dit « Mail », puis « Conversation » quand une conversation est ouverte.

### 15.2 Les événements Google dans l'Agenda

| Élément | Valeur | Pourquoi |
|---|---|---|
| Événement Google (`.eq-evenement.is-google`) | fond `#fafafa`, bord en pointillé `#d4d4d4`, sans ombre, barre de gauche `#a3a3a3` | se distinguer d'un rendez-vous de l'app, qui est plein et porte la couleur de son type, sans ajouter de couleur |
| Journée entière (`.eq-agenda-entiere em`) | étiquette de 10,5 px, graisse 500, bord en pointillé `#d4d4d4`, coins de 5 px, sur une rangée sous l'en-tête du jour | un événement sans heure n'a pas de place dans la grille des heures |
| État du lien (`.eq-google-etat`) | point de 6 px (vert `#16a34a`, rouge `#f4001d` en cas d'échec) et texte de 11,5 px `#737373`, dans la barre d'outils | dire d'où viennent les événements et quand ils ont été lus ; un clic relit |
| Bouton « Relier Google Agenda » | le bouton secondaire de l'app | n'apparaît que si l'app connaît l'application Google et n'est pas reliée |

La fenêtre d'un événement Google est la fenêtre de rendez-vous de l'app, sans champ de saisie : titre, heures, lieu, invités, notes, et le lien « Ouvrir dans Google Agenda ». Dans la fenêtre d'un rendez-vous de l'app, une ligne dit « Aussi dans Google Agenda » ou propose « Ajouter à Google Agenda ».

### 15.3 La page Mail

En-tête de page de l'app (icône, titre « Mail », ligne du compte et des non lus, onglets Boîte de réception, Non lus, Envoyés), puis deux colonnes.

| Élément | Valeur | D'où elle vient |
|---|---|---|
| Colonne de la liste (`.eq-mail-liste`) | largeur entre 280 et 400 px (36 % de la page), filet droit `#e5e5e5` | le filet des panneaux de l'image |
| Ligne d'une conversation (`.eq-mail-fil`) | retrait de 10 px en haut, 14 px sur les côtés ; expéditeur 12 px / 500 `#404040` ; objet 12 px `#525252` ; extrait 11,5 px `#a3a3a3` ; heure 10,5 px `#a3a3a3` | les tailles de la liste des clients |
| Conversation non lue | expéditeur 650 `#171717`, objet 550 `#171717`, point de 6 px `#2d00f7` | le bleu de l'image, seul accent de couleur |
| Conversation ouverte | fond `#f5f5f5`, trait intérieur de 2 px `#292929` à gauche | l'état actif des lignes de l'image |
| Titre de la conversation | 15 px / 600, puis « n messages » en 11,5 px `#737373` | le titre des fenêtres de l'app |
| Carte d'un message (`.eq-mail-message`) | bord `#e5e5e5`, coins de 8 px, en-tête cliquable : pastille de 26 px, nom 12 px / 550, destinataires 11 px `#737373`, heure 10,5 px | les cartes de la fiche client |
| Corps en texte (`.eq-mail-texte`) | 13 px, interligne 1,55, `#202020` | le texte courant de l'image |
| Corps en HTML (`.eq-mail-cadre`) | cadre sans bord, à la hauteur du contenu | le message garde sa propre mise en page, isolée de l'app |
| Pièce jointe (`.eq-mail-pieces li`) | étiquette de 26 px de haut, bord `#e5e5e5`, coins de 6 px, nom 11,5 px, taille 10,5 px `#a3a3a3` | les étiquettes de l'image |
| Notes de bas de message | 11 px `#a3a3a3` | « n images distantes non chargées », « Lecture seule… » |

Les états vides réemploient l'état vide de l'app, avec un bouton quand un geste est attendu : « Relier Google », « Relier de nouveau ». Dans un navigateur, sans fenêtre Mac, la page dit que Google se relie depuis l'app installée.

### 15.4 Pas comparé à l'image

La comparaison du § 12 ne porte que sur la barre latérale, la barre du haut et la fiche client : la page Mail et les événements Google n'ont pas d'équivalent dans l'image. Ils ont été regardés à l'écran, sur la copie d'essai, à côté de l'image, pour les tailles, les gris et les filets.

### 15.5 Répondre et écrire (étape 6, 03/12/2026)

Demande de Teo : « Oui, envoyer et répondre ». Trois ajouts dans la page Mail, sans élément nouveau dans la barre latérale ni dans la barre du haut.

| Élément | Valeur | D'où elle vient |
|---|---|---|
| « Nouveau message », à droite de la recherche | le bouton sombre de l'app (`eq-bouton` plein, icône crayon) | le bouton plein de l'image |
| « Répondre », sous le dernier message (`.eq-mail-actions`) | bouton à bord, icône crayon, puis la note en 11 px `#a3a3a3` | les boutons à bord de l'image (« Voir la facture ») |
| Carte d'écriture (`.eq-mail-ecrire`) | bord `#e5e5e5`, coins de 8 px, retrait de 12 px, 10 px entre les champs | la carte d'un message |
| Zone de texte | 13 px, interligne 1,55 ; 132 px de haut pour une réponse, 220 px pour un nouveau message | le corps d'un message |
| Ligne « À … » d'une réponse (`.eq-mail-pour`) | 11,5 px `#737373`, les adresses en `#404040` / 550 | la ligne des destinataires d'un message |
| « Répondre à tous » (`.eq-mail-tous`) | case à cocher, 12 px `#525252` ; seulement s'il y a d'autres destinataires | les libellés de formulaire de l'app |
| Pied de la carte (`.eq-mail-pied`) | « Annuler » puis « Envoyer », à droite, 8 px entre eux | les fenêtres de l'app |
| « Autoriser l'envoi » (`.eq-mail-accord`) | à la place de « Répondre » tant que Google n'a pas accordé l'envoi, avec sa phrase en `#737373` | les états vides à bouton de la page |

Comparée à l'image le 03/12/2026 (`outils/comparer.mjs`, sur une fausse boîte) : page Mail, 48 éléments identiques, 9 avec un écart ; conversation ouverte, 50 identiques, 9 avec un écart. Les neuf écarts sont les mêmes sur les deux écrans et tiennent tous au contenu (l'en-tête de page dit « Mail » là où l'image montre une fiche) : **barre latérale et barre du haut, aucun écart de style**. Les éléments « absents » sont ceux de la fiche client de l'image, que cette page n'a pas. Les planches côte à côte sont restées hors du dépôt.

## 16. La page WhatsApp (étape 4, 03/12/2026)

L'image de référence ne montre pas de messagerie. La page n'ajoute presque rien à dessiner : son contenu est WhatsApp Web, le client officiel, que la fenêtre du Mac pose dans la zone principale. Ce que l'app dessine elle-même reprend des pièces de l'image.

| Élément | Valeur | D'où elle vient |
|---|---|---|
| Entrée « WhatsApp » de la barre latérale | une ligne de menu comme les autres (`.sb-nav li`, § 4.4), sous « Mail » ; icône `chat-round-line-bold` | l'image emploie `chat-round-line-outline` dans son activité ; la barre latérale n'a que des icônes pleines, d'où la version pleine du même dessin, prise dans le même jeu (Solar) |
| Nombre de non-lus | la pastille rouge de l'image (`em.is-badge` : fond `#f4001d`, texte blanc 10 px / 600) | la ligne « À valider 3 » de l'image |
| En-tête | la barre d'identité de l'app (`.sb-record-bar`) : tuile de 36 px, titre « WhatsApp », pastille, ligne de détail | l'en-tête de la fiche de l'image |
| Pastille d'état | `.platform-status` : « Relié » (vert de l'image), « À relier » (`is-warning`, orange `#f06a00`), « Ouverture » (`is-muted`, gris) | les trois tons de la pastille de l'image |
| Cadre réservé (`.eq-wa-cadre`) | toute la zone sous l'en-tête, fond `#fafafa`, un texte d'attente centré en 12 px `#a3a3a3` | le fond de la barre latérale ; on ne le voit que le temps que WhatsApp s'affiche, ou quand une fenêtre de l'app est ouverte par-dessus |
| Messages brefs | sur cette page, ils montent dans l'en-tête (`top: 60px`) | en bas de la fenêtre, la vue WhatsApp les couvrirait |

La vue WhatsApp occupe exactement le cadre réservé : mesurée à 216, 110, 1010 × 684 dans la fenêtre de 1226 × 794. Elle est forcée en apparence claire, comme l'app.

Comparé à l'image (`outils/comparer.mjs --ecran '#/whatsapp'`, 03/12/2026) : 45 éléments de la coquille au style identique, 4 où seule la boîte diffère, 4 absents déjà connus (§ 14.6 pour le logo ; le compteur de la ligne active ; le fil d'Ariane à un seul niveau).

Pas comparé à l'image : l'intérieur de WhatsApp Web, qui n'est pas dessiné par l'app et ne doit pas l'être.
