# L'atelier des écrans de /erx

Les onze images de `/erx` (`public/erx/ecrans/*.webp`), celle du héros de
`/garder-ou-remplacer` et les trois vues du logiciel de `/offres`
(`public/produit/*.webp`) sont des écrans peints en HTML sur des **données
d'exemple**, puis photographiés. Aucune société, aucun client ni aucune
personne réelle n'y figure : « Maison Laurent SAS » et ses clients
(« Comptoir du Midi », « Garage du Lac »…) sont inventés.

**Ils reprennent le logiciel tel qu'il est aujourd'hui** (refaits le
12/12/2026) : celui de la vidéo de démonstration de l'accueil
(`public/accueil/omega-video-16x9-hd.mp4`, de 0:27 à 0:34). Fenêtre à trois
pastilles, barre latérale « Omega » et ses rubriques (Pilotage IA,
Commercial, Achats et stock, Finance, RH, Outils), police Google Sans,
états en texte simple, logo d'Omega en noir, carte « Résumé de
l'IA » en dégradé violet, rouge et orange. Les noms de la vidéo ne sont pas
repris : seules la forme et la charte le sont.

Chaque écran de `/erx` prend la place d'une image de `/secteurs/groupes`, au
**même rapport largeur/hauteur** (la page a le même dessin, bloc pour bloc) :

| écran (ici)             | bloc de la page                    | taille      |
|-------------------------|------------------------------------|-------------|
| hero-tableau-de-bord    | héros, première vue (« Aujourd'hui ») | 2160 × 1262 |
| hero-boite              | héros, seconde vue (« Boîte mail »)   | 2160 × 1262 |
| enonce-logiciel         | énoncé « Le logiciel d'abord… »    | 2880 × 1800 |
| survol-relance          | survol, « La relance préparée »    | 1800 × 1440 |
| survol-piece            | survol, « Votre pièce est arrivée »| 1800 × 1586 |
| survol-question         | survol, « La question aux chiffres »| 1800 × 1500 |
| survol-documents        | survol, « Les documents se rangent »| 1800 × 1440 |
| garantie-validation     | accordéon, « Rien ne part sans vous » | 2292 × 1442 |
| garantie-pourquoi       | accordéon, « L'agent dit pourquoi » | 2400 × 1274 |
| garantie-automatisation | accordéon, « L'automatisation vient ensuite » | 3200 × 1644 |
| garantie-donnees        | accordéon, « Vos données à Paris » | 2400 × 1600 |

`enonce-logiciel` sert aussi au héros de `/garder-ou-remplacer`. Les plans
`produit-*` sortent dans `public/produit/` pour `/offres` :

| écran (ici)        | image                          | taille      |
|--------------------|--------------------------------|-------------|
| produit-tableau-de-bord | `public/produit/tableau-de-bord.webp` | 2880 × 1800 |
| produit-ventes     | `public/produit/ventes.webp`     | 2880 × 1800 |
| produit-banque     | `public/produit/banque.webp`     | 2880 × 1800 |

La page « Logiciel » (`/offres`, refaite le 24/12/2026) montre un écran par
module, en plus de `produit-tableau-de-bord` et d'`enonce-logiciel` dans son
héros. Les plans `logiciel-*` sortent dans `public/offres/ecrans/` ; sauf la
boîte mail, la page n'en montre que le haut (la fenêtre dépasse par le bas) :

| écran (ici)          | image                                | taille      |
|----------------------|--------------------------------------|-------------|
| logiciel-boite-mail  | `public/offres/ecrans/boite-mail.webp` (héros) | 2880 × 1800 |
| logiciel-ventes, -achats, -stock, -banque, -comptabilite, -documents, -agents | `public/offres/ecrans/<module>.webp` | 2880 × 1872 |

Les pages métier montrent le même logiciel, avec le menu du métier (`data-menu`
dans `ecrans.html`, règles dans `secteurs.css`). Ces huit écrans remplacent
depuis le 22/12/2026 des captures de `/espace2`, qui n'est pas le dessin du
logiciel vendu :

| écran (ici)                  | image (2880 px de large)                           |
|------------------------------|----------------------------------------------------|
| secteur-dentaire-matin, -creneaux, -fauteuils, -plans | `public/secteurs-dentaire/ecrans/omega-*.webp` |
| secteur-avocats-echeances    | `public/secteurs-avocats/ecrans/omega-echeances.webp` |
| secteur-architectes-controle | `public/secteurs-architectes/ecrans/omega-controle.webp` |
| secteur-groupes-matin, -plan | `public/secteurs-groupes/ecrans/omega-*.webp`      |

## Les versions téléphone (23/12/2026)

Dix-huit plans `<nom>-telephone` : les écrans ci-dessus, rangés pour 344 px de
large et photographiés à la densité 3 (1 032 px). Le script de `ecrans.html`
**recopie le contenu du grand écran** (`data-copie`) et `telephone.css` le
range : une donnée se corrige une seule fois, dans le grand. Après une
correction, refaire les deux images. Aucun texte sous 12 px.

Sur le site, `components/ui/EcranLogiciel.tsx` donne la version téléphone sous
768 px et la grande au-dessus. Il connaît la **hauteur** de chaque image : si
elle change au rendu, la reporter dans ce fichier.

Les sept plans `logiciel-<module>-telephone` sont montrés coupés par le bas
sur `/offres`. L'endroit de la coupe (`--coupe`, entre deux lignes du tableau)
est dans `app/telephone.css` : à revoir si une ligne change de place. La boîte
mail et le tableau de bord du haut de page reprennent `hero-boite-telephone`
et `hero-tableau-de-bord-telephone`.

**Aucune étiquette colorée** : un état (« Payée », « À valider », « En
retard ») s'écrit en texte, noir ou gris, sans fond, sans point ni couleur.

Les données se répondent d'un écran à l'autre : la facture FAC-0412 de
« Comptoir du Midi » (1 840,00 €, échue le 2 décembre, dix jours de retard)
est la même dans l'énoncé, le survol et l'accordéon ; les sept factures
impayées de la question (14 630,00 €, dont trois en retard pour 6 580,00 €)
sont celles du tableau de l'énoncé.

## Refaire un écran

```bash
node outils/ecrans-erx/rendre.mjs
```

```bash
node outils/ecrans-erx/rendre.mjs survol-relance garantie-donnees
```

- `ecrans.html` : un plan de travail `[data-ecran]` par image, à sa taille
  CSS (la moitié de l'image) ; `data-transparent` pour un fond transparent
  (les quatre écrans du survol). `--z` agrandit le contenu du plan : les
  images sont montrées à 600 ou 700 px de large sur la page. Ouvrir le
  fichier dans un navigateur montre tous les plans à la suite. Un bloc
  `.omega-app` reçoit, par le script en bas de page, la fenêtre et la barre
  latérale du logiciel ; `data-actif` allume la rubrique ouverte.
- `atelier.css` : le système d'interface de départ, copie de celui de
  `outils/ecrans-varelo/`.
- `ecrans.css` : les règles propres à chaque écran.
- `actuel.css` : chargé en dernier, il pose la charte du logiciel actuel
  par-dessus les deux autres (police, pastilles, cartes, dégradés) et
  dessine la fenêtre, la barre latérale et les vues pleines (Aujourd'hui,
  Boîte mail, Ventes, Banque et trésorerie).
- `telephone.css` : les plans `-telephone`, et eux seuls (classe `.tel`).
- `rendre.mjs` : isole chaque plan (`?seul=nom`), le photographie à la
  densité 2 dans Chrome, écrit le WebP (qualité 86, Pillow) et signale un
  contenu coupé par le bas de la fenêtre.

**Après avoir refait une image**, reporter ses dimensions dans
`components/erx/textes.ts` si elles changent. En local, `next dev` garde les
anciennes variantes en cache : `rm -rf .next/dev/cache/images`, puis relancer
le serveur. En ligne, un nouveau déploiement suffit
quand l'image est nouvelle.

**Si on revient à une image déjà servie, changer son nom.** Vercel redonne
alors son ancienne date à la version redimensionnée et répond « 304, pas
changé » aux navigateurs passés entre-temps : ils gardent l'image
intermédiaire. Vu le 23/12/2026 sur `/erx` et `/offres`, restés bleus chez
ceux qui les avaient ouverts la veille (d'où `hero-tableau-de-bord` et
`produit-tableau-de-bord`, autrefois `…-aujourdhui`).

## Règles

- Données d'exemple seulement : aucun nom de client, de prospect ou de
  logiciel du marché, aucun chiffre tiré d'un vrai dossier.
- Le signe d'Omega (barre latérale, cartes des agents, lignes « Fait cette
  nuit ») est le vrai logo d'Omega, en noir, sans fond ni carré, posé par
  `actuel.css` (Teo, 21/12/2026 : ni carré rouge, ni dégradé, ni « Ω »).
- Playwright n'est pas dans les dépendances du site : le 21/12, le rendu est
  passé par `NODE_PATH=~/.npm-global/lib/node_modules/@playwright/cli/node_modules`
  et le Chromium déjà téléchargé (`~/Library/Caches/ms-playwright/chromium-1223`),
  donné à `chromium.launch({ executablePath })`.
- Police : Google Sans, celle du logiciel, copiée ici depuis
  `public/polices/google-sans/` pour que la fabrique tienne seule. General
  Sans et Geist Mono restent déclarées par `atelier.css`, sans plus servir.
