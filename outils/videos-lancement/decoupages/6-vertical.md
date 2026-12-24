# Film 6 en hauteur, format Instagram (1080 × 1920)

Composition `FauxRib3V`, dossier `kit/src/videos/fauxrib3-v/`. Mêmes phrases, même histoire, mêmes instants que la version large (`6.md`). Planche : `6-vertical-planche.jpg`.

**La vraie est toujours en haut, la fausse toujours en bas.** On compare de haut en bas, du début à la fin.

## Où sont la vraie et la fausse (instants en base 30, hauteurs en unités de scène 720 × 1280)

| De – à | En haut | En bas | Milieu de l'écart |
|---|---|---|---|
| 0 – 168 | la vraie, 286 à 629 (elles montent de 0 à 30, plus petites jusqu'à 55) | la fausse, 693 à 1036 | 661 |
| 168 – 183 | les deux RIB grossissent | | 661 → 594 |
| 183 – 252 | RIB 4471, 286 à 538 | RIB 9026, 650 à 902 | 594 |
| 252 – 330 | le mail du fraudeur, 286 à 1010 : la fausse, seule | | aucun |
| 330 – 525 | la pile, puis les cinq RIB, 286 à 1011 : la fausse est la troisième, 580 à 717 | | aucun |
| 525 – 552 | la fiche sort par le haut | la fausse s'ouvre et descend | |
| 552 – 608 | la fiche, RIB 4471, 286 à 629 | la fausse, 693 à 1036 | 661 |
| 608 – 1005 | relevé, fenêtre, alerte, fiche et téléphone : pas de fausse facture | | aucun |
| 1005 – 1022 | la fiche redevient la vraie | le téléphone redevient la fausse | |
| 1022 – 1039 | la vraie, 286 à 629 | la fausse, 693 à 1036 | 661 |
| 1039 – 1053 | la vraie descend au centre (milieu à 580) | la fausse sort par la droite | |
| 1053 – 1077 | la vraie, seule, milieu à 580 | | aucun |

## Ce qui est enlevé ou simplifié

- Facture : couchée, 624 × 343. Restent le nom, la date, le montant, le RIB. Partis : les lignes de détail et « Pour Maison Laurent SAS ».
- Plan 3 : les quatre derniers chiffres du RIB font presque cinq fois la taille de « FR76 ». C'est la seule chose à lire.
- Pièce jointe : la facture pliée, son en-tête seul. Les deux factures du dessus de la pile arrivent par la gauche.
- Plans 6 et 7 : chaque RIB s'ouvre dans sa facture, au lieu de sortir à côté.
- Fiche : Valideur, Téléphone, RIB, « Compte connu ». Debout, à côté du téléphone, elle garde aussi la société.
- Fenêtre « Paiements à venir » : la vraie, prise en 400 de large, trois factures et leur statut. Partis : les filtres, les catégories, les prénoms.
- Le titre de l'alerte se surligne comme les phrases, au lieu d'un cadre blanc.
- Invitation sur deux lignes.

## Mesures

`repos.py` avec `outils/repos-fauxrib3-v.json` : tout ce qui est posé est immobile. `sauts.py` : aucun saut, aucune image isolée. Rythme : bouge 88 %, arrêt le plus long 0,5 s, 4,5 grands mouvements toutes les 10 s, page vide 0,1 s.
`rythme.py` coupe les images en 16 × 9 : pour ce format, il a été passé sur une copie réglée en 180 × 320. Ses deux mesures de place (« cadre occupé » 52 %, « trop près » 45 %) ne valent pas ici : une carte en hauteur fait 87 % de la largeur, c'est la marge du § 10.
Aucun instant de bruitage ne change (`outils/son-fauxrib3.json`).
