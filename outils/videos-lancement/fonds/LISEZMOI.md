# Les fonds des dix films

## Les fonds animés, dans `animes/` (le 24/12/2026)

Version claire, titres noirs dans les dix films. Elle garde les formes et les mouvements du tableau, avec beaucoup plus de blanc : `BL` dans `fonds.py`, `epure()` dans `paysages.py`. La version aux couleurs fortes est au commit précédent.

| Film | Fond | Ce qu'il raconte |
|---|---|---|
| 1 | dégradé « Waves », bleu ardoise la nuit, bleu ciel le matin | l'heure affichée : le soir, la nuit, le matin |
| 2 | prairie et ciel de la vidéo d'accueil | on part de la prairie, on monte, on revient au même endroit |
| 3 | rubans « Mint Chrome Ribbons » | argent, puis un bleu par personne, le plus vif quand l'équipe est prête |
| 4 | ciel du soir et collines de la vidéo Formation | août en fleurs, novembre vide, puis les fleurs reviennent |
| 5 | ciel, prairie et butte au fauteuil de la vidéo d'accueil | une journée, du matin au soir |
| 6 | nappes « Volcanic Shore » et « Northern Sea » | gris du côté de la fausse facture, bleu du côté de la vraie |
| 7 | ciel de la vidéo d'accueil | chaque jour qui passe, on monte ; avec Omega on reste à lundi |
| 8 | collines et ciel violet de la vidéo Formation | la caméra recule quand l'entreprise grandit |
| 9 | nappes « Kelp Forest Layers » | le niveau monte quand Omega travaille, s'arrête quand il attend |
| 10 | bandes « Northern Sea », grises, puis bleu clair | la lumière se ferme à chaque essai, s'ouvre quand elle entre |

1. `nu.mjs` rend le film sur transparent, par morceaux de 210 images (`inputProps {nu: true}`, lu par `Decor.tsx`).
2. `fonds.py` (dégradés) et `paysages.py` (paysages) : `FONDS[film](t)` donne le fond à l'instant t, en images à 30 par seconde.
3. `essai.py`, `bande.py`, `contraste.py` : planches et lisibilité, sans rien rendre en entier.
4. `couleurs.py` met le premier plan dans la famille de couleur du film (`FAM`, `FILM`). `comp.py` pose le premier plan sur le fond, `flux.sh` les enchaîne, `colle.py` met les morceaux bout à bout, `ctl-comp.py` contrôle.

**En hauteur, pour Instagram** : `VERT=1` devant n'importe quel outil donne la version 1080 × 1920 (mêmes recettes, mêmes instants ; les paysages remplissent l'écran sans être agrandis). `film-v.sh <film> <Composition> <images>` rend et assemble ; `vplanche.py` montre le film sur son vrai fond ; `brouillon-v.sh` puis `ctl-v.py` comparent le rendu final à un petit rendu fait à part (morceau manquant, à-coup du fond).

`recoit.sh <film> <branche>` récupère et assemble le code d'un film ; `tout-v.sh <film> <Composition> <images>` enchaîne rendu, montage, contrôle et bruitages, un film à la fois. Sur le film fini : `isole.py` cherche une image seule de son espèce, `tremble.py` un texte posé qui saute d'une fraction de pixel, `lagv.py` le calage des bruitages. `outils/vertical/retouches/` : ce qui a été corrigé au dernier moment dans le code d'un film.

Les dégradés sont recalculés par ce code d'après les recettes de 21st.dev ; aucun fichier de 21st.dev n'est ici. Les décors de la vidéo d'accueil (`monde/`) ne sont pas dans ce dépôt public. Les chemins sont ceux du dossier de travail : à adapter.

## Les fonds fixes (première version, remplacée)

| Film | Fond | D'où il vient |
|---|---|---|
| 1 | `1-soir` | ciel du soir des vidéos de la Formation |
| 2 | `2-prairie` | prairie de la vidéo d'accueil |
| 3 | `3-collines-soir` | paysage des vidéos de la Formation |
| 4 | `4-nuages` | nuages de la vidéo d'accueil |
| 5 | `5-butte` | table et chaise de la vidéo d'accueil |
| 6 | `6-herbe` | herbe de la vidéo d'accueil |
| 7 | `7-vallee` | vallée du kit (titres noirs) |
| 8 | `8-collines-jour` | collines du kit |
| 9 | `9-soir-doux` | ciel du soir, flouté |
| 10 | `10-prairie-floue` | prairie de la vidéo d'accueil, floutée |

`nettoie.py`, `nettoie2.py` : retirent le texte de la vidéo d'accueil. `lisse.py` : ciels sans blocs. `blanc.py` : titres en blanc dans le code de chaque film (à lancer sur une copie des dix branches). `rend.mjs`, `monte-video.py` : rendu et compression. `trous-fonds.py` : tout ce qui était dessiné dans le film sur fond blanc l'est encore dans le nouveau, image par image. Les chemins sont ceux du dossier de travail de la session qui a fait les films : à adapter.

Un texte animé par `transform: scale()` peut sauter de 2 à 3 pixels sur l'image où l'échelle retombe exactement à 1 (Chrome change d'espacement). `tremble.py` le voit. Remède : finir à `0.9999`, comme dans `retouches/film-9.patch`.

Dans `ctl-v.py`, « manque » compte aussi une étiquette de la même couleur que son fond : regarder l'image avant de conclure. Si l'étiquette se confond avec le fond, c'est elle qu'il faut éclaircir.

En hauteur, le paysage se prend de loin (retour de Teo, 25/12 : « un peu trop zoomé », les champs) : échelle 0,78 pour la prairie, 0,66 à 0,72 pour les collines fleuries, 1 pour le ciel du soir. L'écran ne doit jamais être rempli d'herbe ou d'un seul nuage. `recadre.sh <film>…` remonte un film sur un fond modifié sans refaire le premier plan.
