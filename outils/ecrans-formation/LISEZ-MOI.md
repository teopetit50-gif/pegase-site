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

Deux règles à tenir :

- **Rien n'est imité.** `formation.css` charge la feuille du site
  (`components/accueil-sx/sx.css`), et `construire.py` lit les icônes dans ses
  composants. Une pièce qui existe sur l'accueil se reprend de là.
- **Une ou deux pièces par écran, jamais plus.** Le menu perd les sociétés et
  la barre du haut ne garde que « Demander à l'IA ».

| image (`public/formation/ecrans/`) | ce qu'elle montre | place prévue sur `/formation` |
|---|---|---|
| `parcours.webp` | le prochain geste, 3 sur 7, envois fermés | sous le film |
| `gestes.webp` | les sept gestes, chacun avec sa vidéo | 02, « Chaque geste a sa vidéo » |
| `video-et-ecran.webp` | la banque, et la vidéo à côté | 02, à la place de l'extrait provisoire |
| `permis.webp` | une facture à juger, 5 erreurs trouvées sur 6 | section nouvelle |
| `equipe.webp` | qui a fini, et à qui ouvrir les envois | 03, « Nous ouvrons les envois » |
| `nouveautes.webp` | ce qui a changé, avec sa vidéo | 03, « Chaque nouveauté arrive avec sa vidéo » |

Chaque image fait 2560 × 1600. **Aucune n'est encore posée sur la page.** Seul
`permis.webp` parle du permis : les cinq autres peuvent partir sans lui.

Tout est inventé : la société, ses clients, ses fournisseurs. Les personnes
sont celles du tableau de bord de l'accueil : Alice Morel apprend, Paul Girard
suit l'équipe. Aucune durée de vidéo n'est affichée, tant qu'aucune n'est
tournée.

## Refaire une image

```bash
node outils/ecrans-formation/rendre.mjs
```

```bash
GARDER=1 node outils/ecrans-formation/rendre.mjs permis
```

- `plans.html` : le contenu des six plans. `<ecran>` reçoit la fenêtre et le
  menu ; `{{shield-check-bold 16}}` pose une icône du site, `{{etoile}}` et
  `{{coche}}` ses deux marques.
- `formation.css` : le cadre de la photo, et les rares pièces que l'accueil n'a
  pas (liste des gestes, carte de la vidéo).
- `construire.py` : assemble `ecrans.html` (fabriqué, non versionné).
- `rendre.mjs` : s'arrête en erreur si un texte déborde ou se coupe.
- `ruban.webp` : une photo du ruban de couleur de l'accueil (`RubanFibre`, qui
  est un shader et ne s'anime pas ici).
- `icones-en-plus.html` : trois icônes Solar que le site n'a pas encore.
