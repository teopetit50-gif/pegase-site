# L'atelier des écrans de la page Formation (dans l'app)

Six maquettes de la page **Formation** de l'app Omega, dessinées le
22/12/2026 à la demande de Teo, pour illustrer `/formation`. **Cette page
n'existe pas encore dans l'app** : ces images montrent ce qu'on veut
construire. Avant d'en mettre une en ligne, vérifier que l'app sait le faire,
ou que Yacer s'y engage.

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
fin. Les six écrans suivent cet ordre.

Deux règles à tenir :

- **Rien n'est imité.** `formation.css` charge la feuille du site
  (`components/accueil-sx/sx.css`), et `construire.py` lit les icônes dans ses
  composants. Une pièce qui existe sur l'accueil se reprend de là.
- **Une ou deux pièces par écran, jamais plus.** Le menu perd les sociétés et
  la barre du haut ne garde que « Demander à l'IA ».

| image (`public/formation/ecrans/`) | ce qu'elle montre | place prévue sur `/formation` |
|---|---|---|
| `catalogue.webp` | six cours en vignettes, triés par poste | sous le film |
| `cours.webp` | « Rapprocher la banque » : quatre leçons et un exercice | 02, « Chaque geste a sa vidéo » |
| `lecon.webp` | la vidéo en grand, les leçons à côté | 02, à la place de l'extrait provisoire |
| `exercice.webp` | deux clients, le même montant : quelle facture ? | section nouvelle |
| `attestation.webp` | le document de fin de cours | section nouvelle |
| `equipe.webp` | où en est chaque personne | 03, le suivi |

Chaque image fait 2560 × 1600. **Aucune n'est encore posée sur la page.**

Trois points à tenir avant de les publier :

- **« Attestation de suivi », jamais « certification » ni « diplôme »** : ces
  mots sont encadrés en France, et rien n'est déposé.
- **Le nombre de leçons est une proposition.** Les sept scripts écrits
  (`docs/formation/SCRIPTS-ERX-COMPTABLE.md`) ne sont pas encore découpés en
  leçons, et « Lire ses chiffres » n'a pas de script.
- **Le suivi par personne, les exercices et l'attestation** restent à
  construire dans l'app : à voir avec Yacer.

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

- `plans.html` : le contenu des six plans. `<ecran>` reçoit la fenêtre et le
  menu ; `{{shield-check-bold 16}}` pose une icône du site, `{{etoile}}` et
  `{{coche}}` ses deux marques, `{{curseur}}` son curseur « Vous ».
- `formation.css` : le cadre de la photo, et les rares pièces que l'accueil n'a
  pas (vignettes des cours, lecteur, question, attestation).
- `construire.py` : assemble `ecrans.html` (fabriqué, non versionné).
- `rendre.mjs` : s'arrête en erreur si un texte déborde ou se coupe.
- `ruban.webp` : une photo du ruban de couleur de l'accueil (`RubanFibre`, qui
  est un shader et ne s'anime pas ici).
- `icones-en-plus.html` : trois icônes Solar que le site n'a pas encore.
