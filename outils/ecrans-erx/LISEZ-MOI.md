# L'atelier des écrans de /erx

Neuf des onze images de `/erx` (`public/erx/ecrans/*.webp`) sont des écrans
peints en HTML sur des **données d'exemple**, puis photographiés. Aucune
société, aucun client ni aucune personne réelle n'y figure : les noms
(« Comptoir du Midi », « Garage du Lac »…) sont inventés.

Les deux autres images, celles du héros, sont des captures du produit déjà
publiées sur l'accueil (`public/accueil/agents-clair.webp` et
`gestion-clair.webp`).

Chaque écran prend la place d'une image de `/secteurs/groupes`, au **même
rapport largeur/hauteur** (la page a le même dessin, bloc pour bloc) :

| écran (ici)             | bloc de la page                    | taille      |
|-------------------------|------------------------------------|-------------|
| enonce-logiciel         | énoncé « Le logiciel d'abord… »    | 2880 × 1800 |
| survol-relance          | survol, « La relance préparée »    | 1800 × 1440 |
| survol-piece            | survol, « Votre pièce est arrivée »| 1800 × 1586 |
| survol-question         | survol, « La question aux chiffres »| 1800 × 1500 |
| survol-documents        | survol, « Les documents se rangent »| 1800 × 1440 |
| garantie-validation     | accordéon, « Rien ne part sans vous » | 2292 × 1442 |
| garantie-pourquoi       | accordéon, « L'agent dit pourquoi » | 2400 × 1274 |
| garantie-automatisation | accordéon, « L'automatisation vient ensuite » | 3200 × 1644 |
| garantie-donnees        | accordéon, « Vos données à Paris » | 2400 × 1600 |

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
  fichier dans un navigateur montre tous les plans à la suite.
- `atelier.css` : le système d'interface commun, copie de celui de
  `outils/ecrans-varelo/` (charte de l'espace client : clair, filets fins,
  arrondis 6/5 px, la couleur ne porte que le sens).
- `ecrans.css` : les règles propres à chaque écran.
- `rendre.mjs` : isole chaque plan (`?seul=nom`), le photographie à la
  densité 2 avec Playwright, écrit le WebP (qualité 86, Pillow).

**Après avoir refait une image**, reporter ses dimensions dans
`components/erx/textes.ts` si elles changent. En local, `next dev` garde les
anciennes variantes en cache : `rm -rf .next/dev/cache/images`, puis relancer
le serveur. En ligne, un nouveau déploiement suffit.

## Règles

- Données d'exemple seulement : aucun nom de client, de prospect ou de
  logiciel du marché, aucun chiffre tiré d'un vrai dossier.
- Le signe posé sur les cartes des agents est celui d'Omega
  (`public/icones/omega-onglet.png`).
- Polices : General Sans et Geist Mono, celles du site, copiées ici pour que
  la fabrique tienne seule.
