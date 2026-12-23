# L'atelier des écrans de la page Formation (dans l'app)

Dix maquettes de la page **Formation** de l'app Omega, dessinées le
22/12/2026 à la demande de Teo, pour illustrer `/formation`. **Cette page
n'existe pas encore dans l'app** : ces images montrent ce qu'on veut
construire. **En ligne depuis le 23/12/2026** (« Mets-les en ligne », Teo), dans
la section 05 de `/formation`, marquée « Bientôt » : quand la page existera dans
l'ERX, retirer cette mention (`components/formation/bientot.ts`).

**Troisième dessin.** Teo a refusé les deux premiers (« j'aime pas le design »,
puis « c'est pas le même design que omega »). Sa demande : « le même design que
le dashboard présent sur la page d'accueil », mais « très épuré, simple et
propre ». La référence est donc la fenêtre de la section « Réglé sur votre
façon de travailler » (`components/accueil-sx/gen/SxFiche.tsx`).

**Quatrième contenu, même dessin.** Teo a ensuite refusé ce que les écrans
racontaient (une liste de gestes à cocher) : « regarde ailleurs comment les
formations marchent et sont montrées ». Relevé le 22/12/2026 chez
[Clay](https://university.clay.com/), [Webflow](https://university.webflow.com/courses),
[HubSpot](https://academy.hubspot.com/courses),
[Trailhead](https://trailhead.salesforce.com/),
[LinkedIn Learning](https://www.linkedin.com/learning/quickbooks-online-essential-training-22304028/bank-reconciliations)
et [Pennylane](https://academy.pennylane.com/). Le déroulé se ressemble d'un
site à l'autre : un catalogue de cours en vignettes, la page du cours, la leçon
en grand avec la liste des leçons à côté, des questions, puis un document de
fin. (Contenu remplacé au septième passage.)

**Cinquième passage : l'échelle et la finition.** Teo : « c trop zoommé, c mal
fini ». La fenêtre faisait 1060 px de large et l'image la grossissait ; le plan
fait maintenant 1440 × 900, et la fenêtre garde la taille qu'elle a sur
l'accueil. Les vignettes dessinées à la main sont remplacées par de **vraies
captures** des panneaux de l'accueil (`vues.mjs`).

**Sixième passage : des visages.** Teo a voulu une petite vidéo de la personne
qui explique, dans un carré posé **sur** l'écran, puis « plusieurs visages, un
par photo ». Après tri, il en reste
trois, une par image : `visite` (demarrer), `lecon-facture` et `lecon-banque`. Toutes les autres images montrent la
fonctionnalité seule, sans personne : c'est la règle de Teo. Le visage se place
par `{{facecam <nom>}}`, ou par `data-visage` dans une leçon. Les photos sont libres de droits (Pexels, voir
`visages/CREDITS.txt`) ; Teo a écarté les visages fabriqués par une IA.
Il a ensuite demandé des gens « plus pro, genre dans un bureau » : veste ou
chemise, bureau derrière, regard vers la caméra. Une
personne d'une banque d'images ne se présente jamais comme quelqu'un de
l'équipe : ni nom, ni poste, ni « nos formateurs ».

**Septième passage : plus de questionnaire, et la vidéo d'abord.** Teo : « les
questionnaires, pas besoin » et « la manière de présenter la formation est mal
faite, trouve des exemples sur internet ». L'exercice est supprimé partout,
**ne pas le remettre**. La présentation est refaite d'après des pages
photographiées le 22/12/2026 :

- [Framer Academy](https://www.framer.com/academy/lessons) : la personne en
  grand sur chaque vignette ; dans une [leçon](https://www.framer.com/academy/lessons/framer-interface),
  la vidéo prend toute la largeur, le titre et deux lignes dessous, la suite à
  côté. Repris pour `catalogue` et `lecon*`.
- [Linear Learn](https://linear.app/learn/daily-workflows) : une grande vidéo,
  les commandes posées dessus.
- [Clay University](https://university.clay.com/courses) : une couverture en
  couleur par cours, avec un très grand titre ; et, dans la
  [leçon](https://university.clay.com/lessons/ai-knowledge-hub), l'écran avec la
  personne en petit dans le coin. Repris pour `cours` et la vidéo.
- [Webflow University](https://university.webflow.com/videos) et
  [HubSpot Academy](https://academy.hubspot.com/) : des visages sur les
  vignettes.

Les trois personnes sont donc aussi en grand sur `catalogue`
(`visages/*-large.jpg`, les mêmes photos). La couleur des couvertures et du
fond des vidéos est celle du ruban de l'accueil.

**Huitième passage : l'attestation et l'équipe.** Teo : « la certification, elle
est mal faite, pas assez professionnelle », « votre équipe, pas assez propre,
pas assez de détails ». L'attestation est un vrai document A4 : cadre double,
numéro, contenu du cours, signature, cachet, et des traits fins comme sur un
billet (`anneau()` dans `construire.py`). Elle s'ouvre dans un lecteur, avec ses
détails et le cours suivant à côté. La page équipe reprend les pièces du tableau
de bord (cases, « Résumé de l'IA », états) et ses chiffres se recoupent : 8
cours terminés = 8 attestations, 14 vidéos = la somme des jours = la somme des
personnes. Si l'on en change un, changer les autres. La personne à la barbe
grise est retirée ; son cours montre l'écran seul.

**Neuvième passage : au bleu, et en ligne.** Teo a retiré l'orange du site le
22/12 au soir, et les étiquettes de couleur pour les états. Le ruban
(`ruban.webp`) et les panneaux (`vues/`) sont donc repris de l'accueil passé au
bleu, les barres, le cachet et les légendes suivent la même rampe, et un état
s'écrit en texte simple. `visite` devient une leçon comme les autres : le
tableau de bord, et la personne qui le présente.

Une leçon s'écrit avec la balise `<lecon …>` de `plans.html` : le cours, la vue
filmée, le visage s'il y en a un, le curseur, la liste des vidéos (celle d'après
s'affiche en « À suivre »), le sous-titre.

Trois règles à tenir :

- **Rien n'est imité.** `formation.css` charge la feuille du site
  (`components/accueil-sx/sx.css`), `construire.py` lit les icônes dans ses
  composants, et `vues.mjs` photographie ses panneaux. Une pièce qui existe sur
  l'accueil se reprend de là.
- **L'échelle de l'accueil, pas plus gros.** Texte courant en 13 px dans un
  plan de 1440.
- **Peu de pièces, mais finies.** Une page composée jusqu'en bas vaut mieux
  qu'une grosse carte seule au milieu du vide.

| image (`public/formation/ecrans/`) | ce qu'elle montre | où, dans la section 05 de `/formation` |
|---|---|---|
| `catalogue.webp` | une vidéo pour commencer, puis trois cours | en grand, « Toutes vos vidéos » |
| `cours.webp` | « Envoyer les relances » : les cinq vidéos, ce qu'on sait à la fin | en grand, « Un cours par tâche » |
| `equipe.webp` | où en est chaque personne, et le résumé de l'IA | en grand, « Où en est votre équipe » |
| `attestation.webp` | le document de fin de cours, dans son lecteur | en grand, « Une attestation de suivi » |
| `visite.webp`, `lecon-facture.webp`, `lecon-banque.webp` | une vidéo, avec la personne qui explique | trois des six leçons |
| `lecon.webp`, `lecon-tresorerie.webp`, `lecon-client.webp` | une vidéo, l'écran seul | les trois autres leçons |

La page apporte son fond et arrondit les coins : `rendre.mjs` n'écrit que la
fenêtre d'Omega (2372 × 1440) ou, pour une leçon, que sa vidéo (1888 × 1042),
sans les boutons du lecteur, qui ne répondraient pas. `ENTIER=1` écrit le plan
complet. Les écrans sont en français : la section n'est pas dans `/en/formation`.

Trois points à tenir avant de les publier :

- **« Attestation de suivi », jamais « certification » ni « diplôme »** : ces
  mots sont encadrés en France, et rien n'est déposé.
- **Le nombre de vidéos est une proposition.** Les sept scripts écrits
  (`docs/formation/SCRIPTS-ERX-COMPTABLE.md`) ne sont pas encore découpés en
  vidéos. « Suivre la trésorerie » et « Répondre à un client » n'ont pas de
  script ; « Préparer la TVA », qui en a un, n'est pas montré faute de capture.
- **Le suivi par personne et l'attestation** restent à
  construire dans l'app : à voir avec Yacer.

**Dixième passage (23/12)** : les dix images reprennent le ruban violet, rouge et
orange du site d'aujourd'hui (`ruban.webp`, `vues/` et les couleurs de
`formation.css` refaits). Rien d'autre n'a bougé.

**Onzième passage (23/12)** : la tuile vernie à icône (noire dans `visite`,
bleue dans `lecon-tresorerie`) est retirée. Teo : « arrête de mettre ce
truc-là, j'aime pas le design ». `vues.mjs` l'enlève avant chaque photo.

Tout est inventé : la société, ses clients, ses fournisseurs. Les personnes
sont celles du tableau de bord de l'accueil : Alice Morel apprend, Paul Girard
suit l'équipe. Aucune durée de vidéo n'est affichée, tant qu'aucune n'est
tournée.

## Refaire une image

```bash
node outils/ecrans-formation/rendre.mjs
```

```bash
GARDER=1 node outils/ecrans-formation/rendre.mjs lecon
```

- `plans.html` : le contenu des plans. `<ecran>` reçoit la fenêtre et le
  menu ; `{{shield-check-bold 16}}` pose une icône du site, `{{etoile}}` et
  `{{coche}}` ses deux marques, `{{curseur-seul}}` son
  curseur.
- `formation.css` : le cadre de la photo, et les rares pièces que l'accueil n'a
  pas (couvertures, lecteur vidéo, attestation).
- `construire.py` : assemble `ecrans.html` (fabriqué, non versionné).
- `signature.woff2` : la police de la signature, Mrs Saint Delafield (licence
  libre OFL, paquet `@fontsource/mrs-saint-delafield`).
- `vues.mjs` : refait les captures de `vues/` depuis le site lancé en local.
- `rendre.mjs` : s'arrête en erreur si un texte déborde ou se coupe.
- `ruban.webp` : une photo du ruban de couleur de l'accueil (`RubanFibre`, qui
  est un shader et ne s'anime pas ici).
- `icones-en-plus.html` : des icônes Solar que le site n'a pas encore.
