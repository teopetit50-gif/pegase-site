# Quinze films de plus, une seule chose à lire par écran

22/12/2026. Suite de `EXEMPLES.md`, même format. Filtre : une seule carte tient l'image, trois lignes au plus, une seule couleur, un seul geste. Quand un plan dépasse ces limites, c'est écrit à côté.

**Comment lire les mesures**

- **Secondes** : celles de l'image exacte, contrôlées.
- **Largeur et hauteur** : en % de l'image, relevées avec une règle posée dessus, à 1 % près.
- **Texte** : taille de police ramenée à une image de 1080 de haut, déduite de la hauteur des capitales, à 5 % près.
- **im.** : images à 30 par seconde, mesurées par l'écart entre images voisines.

Rien de ces films n'entre dans le dépôt ni dans nos vidéos. On copie la place, la taille, la durée et le geste ; les mots, les données et les couleurs sont les nôtres.

## Ce que ces quinze films ont en commun

| | Mesure |
|---|---|
| Carte ou champ seul à l'écran | le plus souvent 45 à 75 % de la largeur ; 31 à 37 % quand elle est haute |
| Bouton, étiquette ou compteur seul à l'écran | 17 à 40 % de la largeur |
| Mot ou chiffre qui porte le plan | 120 à 220 px |
| Phrase au-dessus d'une carte | 55 à 117 px |
| Texte principal d'une carte | 38 à 55 px |
| Texte secondaire d'une carte | 25 à 31 px ; en dessous, il ne se lit plus |
| Changement d'un mot, d'un bouton, d'un prix | 7 à 14 im. |
| Arrivée d'une carte | 8 à 25 im. |
| Lignes qui s'allument l'une après l'autre | une toutes les 0,3 s |

## Ce qu'il y a à prendre

| Nom | À quelle seconde | Ce qu'on copie |
|---|---|---|
| `mercury` (37 s, sombre) | 14,6 à 18,1 | **une cellule avant son tableau.** Une ligne de 69 px, seule au centre, de 27 à 78 % de la largeur ; son libellé change trois fois, le reste est vide. À 17,7 la caméra recule : c'était une cellule, elle reste blanche, les autres lignes sont grises |
| | 20,9 à 22,3 | **le solde qui tombe juste.** Carte de 7 à 93 %, coupée par le bas de l'image. L'écart roule chiffre par chiffre, de gauche à droite, de 10 437,57 à 0,00 en 1,4 s ; l'étiquette « rapproché » (17,5 %) naît à côté à 21,5. Le tableau, dessous, reste flou |
| | 24,1 à 26,9 | **la question et sa réponse.** Un carré de 6 % reçoit le clic et devient une carte de 36,5 % en 25 im.. La question se tape au milieu, monte en haut à droite, et les lignes de la réponse arrivent une par une. L'écran d'avant reste flou derrière. Texte de réponse à 23 px : trop petit pour nous, garder trois lignes à 40 px |
| | 28,5 à 31,5 | **la fin en une phrase.** Deux mots fixes au centre, le dernier change cinq fois, toutes les 0,4 à 0,75 s ; puis le logo |
| `perplexity` (94 s, crème) | 3,0 à 3,5 | une bascule à deux choix, seule : 75 % de large, texte de 80 px ; le fond blanc glisse d'un choix à l'autre en 10 im. |
| | 4,2 à 5,0 | la bascule sort par le haut, le champ vide monte du bas (25 im.) et se pose à 68 % de large |
| | 39,5 à 41,4 | la réponse : une phrase de 57 px, puis la pièce dessous (36,5 % de large, une icône et un nom de fichier), puis la phrase suivante. Aucun cadre autour de l'ensemble |
| | 61,0 à 63,2 | un tableau d'abord fait de traits gris ; huit lignes se remplissent dans le désordre, puis les documents tombent dessus à 63,3. N'en garder que trois |
| | 69,0 à 70,6 | **le plus proche de notre règle.** Une phrase grise de 55 px, une carte de 65 % sur 16 % de haut, texte de 38 px. La carte apparaît en 10 im., la main clique, le bouton passe du gris au vert avec un nouveau mot en 12 im. Rien d'autre ne bouge |
| | 73,4 | une notification seule : 46,5 % de large, 30 % de haut, un titre en couleur, une phrase noire, l'heure en gris |
| `canva` (35 s) | 6,6 à 9,0 | **une liste qui se met à jour.** Carte de 56,5 %, titre de 117 px au-dessus. Toutes les barres sont grises, une seule ligne est en couleur, posée sur une bande claire de 53 % ; elle monte du rang 7 au rang 2, un rang toutes les 0,45 s, et pousse les autres vers le bas. Sept lignes : n'en garder que quatre |
| | 12,0 à 14,5 | le champ (77 %, filet en dégradé) sous une question de 80 px ; à 13,5 tout monte un peu et les résultats arrivent dessous, l'un après l'autre, d'abord en aplats de couleur, puis remplis (27 im.) |
| `figma` (19 s, clair) | 5,2 à 6,2 | la roue se referme en boule et la boule s'étire en pastille (32 im.) |
| | 6,0 à 7,8 | **un mot qui roule.** La pastille respire : 75 % de large au premier mot, 54,5 % au deuxième, 63 % au troisième. Mot de 122 px, net et noir dedans ; les autres défilent dehors, gris, flous et penchés comme sur un tambour. Un mot toutes les 0,7 s, roulement de 14 im. |
| | 11,5 | la barre d'outils en perspective sort par la droite ; une seule touche est bleue |
| `monid` (46 s, en partie filmé) | 22,0 à 22,9 | carte de prix seule : 47 % de large, 61 % de haut, montant de 218 px, nom de 50 px. Fondu depuis le plan d'avant en 19 im. |
| | 23,8 à 24,8 | la carte ne bouge pas, tout change dedans : l'ancien montant roule vers le nouveau en 10 im. et prend la couleur ; le bouton arrive à 24,6. **Ne pas copier la croix rouge de 23,2** (geste refusé par Teo) |
| | 28,5 à 29,3 | un compteur de 39,5 % de large, texte de 120 px, monte jusqu'à 4 000 en 0,8 s pendant que la caméra recule. Le mur d'icônes derrière est trop chargé pour nous |
| `zerodrift` (92 s, prune) | 29,8 | un mot de titre, puis une carte de 71 % sur 29 % de haut : un nom, deux lignes de message |
| | 77,3 à 77,6 | **la phrase est un volet.** Phrase de 214 px sur fond uni ; le fond entier file à gauche avec elle et découvre la carte déjà en place, en 8 im. Aucun flou, coupe franche |
| | 80,1 à 80,6 | la carte garde sa place et sa largeur (64,5 %), son contenu défile dedans vers la gauche en 14 im. et le nouveau s'y installe |
| | 80,9 à 82,1 | **plusieurs métiers dans le même écran.** Titre de 95 px, cinq services dessous (29 px), un interrupteur chacun ; ils passent au vert du haut vers le bas, un toutes les 0,3 s. Rien d'autre ne bouge. En garder trois, à 40 px |
| | 86,2 à 91,2 | **la fin.** Le symbole se dessine trait par trait, le nom s'ouvre à côté, tout monte et rétrécit ; à 88,5 « Réservez une démonstration » s'écrit en très grand au centre, à 90,8 l'adresse arrive dessous en tout petit |
| `elevenrt` (71 s, noir et blanc) | 20,0 à 26,0 | **question et réponse sans carte.** Deux phrases sur une lumière qui bouge. La phrase d'avant monte à 30 % de haut et passe en gris ; celle en cours est à 46 %, blanche, 46 px, mot à mot, le dernier mot encore gris |
| | 62,4 à 64,1 | deux mots au centre, immobiles ; de chaque côté une colonne de durées défile et descend. À 63,9 les deux mots se referment l'un sur l'autre et deviennent le logo |
| | 64,4 à 67,7 | **la fin.** Le logo s'écrit, le mot à côté change une fois, l'adresse se tape toute seule en bas, puis trois secondes sans rien |
| `stripe` (28 s, carré, vert sombre) | 7,0 | carte de 58,5 %, un titre de 46 px, trois lignes de 25 px, un bouton |
| | 19,4 à 22,3 | **la validation.** Carte blanche de 44,5 %, une question, deux boutons. Au clic elle s'assombrit en 12 im. sans bouger ; un badge de 16,5 % se pose au centre, son anneau se ferme en 1,3 s, puis la coche |
| | 24,5 | la même carte devient le reçu : trois lignes, rien d'autre |
| `resend` (16 s, carré, noir) | 4,0 à 5,9 | **une ligne parmi les autres.** Une ligne seule, coupée par le bord gauche, puis la caméra recule et elle se range au milieu des autres, qui restent sombres. La phrase arrive dessous mot à mot, une lueur de couleur la parcourt une fois |
| | 7,1 | un bouton seul : 32,5 % de large, texte de 72 px |
| | 11,6 à 12,9 | **un chiffre.** Coupe franche sur un pourcentage de 162 px, seul net ; il recule, et la carte autour de lui devient lisible. La phrase s'écrit dessous mot à mot |
| `drive` (13 s, carré, gris clair) | 2,1 à 3,6 | **le menu en très grand.** La pastille de couleur sort du bord gauche jusqu'à 70 % et ne bouge pas ; ce sont les trois entrées qui montent derrière elle, un cran en 11 im. toutes les 0,5 s, en glissant très lentement entre deux |
| | 10,3 à 11,5 | un bouton de 31 %, penché, seul ; au clic il devient la zone de dépôt (51 %) en 10 im. ; son filet passe en tirets quand les fichiers approchent |
| `bond` (11,6 s, carré, gris bleuté) | 4,3 à 5,8 | champ de 72 %, une ligne ; il s'allonge avec la frappe et la caméra suit la fin du texte |
| | 5,9 à 6,5 | **la question reste, la réponse tombe dessous.** La question se pose en haut (34 px, les mots importants en gras) ; la carte de réponse (46,5 %) arrive pleine de bleu clair, la lumière redescend et découvre le contenu. 25 im. en tout |
| | 6,7 à 8,0 | **une carte qui en devient trois.** La question passe au bleu et change de mots ; la carte se tasse sur une seule ligne (46,5 % de large, 15 % de haut), puis une ligne sort au-dessus et une autre en dessous. Celle du milieu reçoit un filet de couleur qui en fait le tour |
| `vector` (17 s, carré) | 6,4 à 8,5 | carte de 54,5 %, puis 49 %, dans un filet bleu ; un trait bleu la parcourt de haut en bas, la caméra descend avec lui ; une petite barre bleue naît dessous et s'ouvre en étiquette, mot à mot |
| | 9,6 à 10,6 | la carte se penche et se sépare en couches ; à gauche cinq étiquettes de 33 px, une seule en couleur |
| | 14,8 à 15,9 | **la fin.** Un mot de 216 px, 41 % de large, avec sa lueur ; une ligne grise ; l'adresse dans une pastille. Le logo ne vient qu'après |
| `eleven` (11 s, carré, clair) | 3,2 à 3,7 | quatre étiquettes de 22 à 25 % se posent l'une après l'autre, texte de 39 px |
| | 3,9 à 4,8 | **le réglage choisi.** Une étiquette avance, les trois autres deviennent floues ; elle se referme en capsule sombre et se rouvre avec la valeur choisie, en couleur |
| | 6,9 | carte de couleur de 52,5 %, texte de 50 px qui passe au blanc mot à mot, au rythme de la voix |
| `airbnb` (8 s) | 1,8 à 2,5 | **la fiche naît de son étiquette.** L'étiquette passe au noir, la carte (31,5 %) en sort en 9 im., vide ; ses lignes se remplissent de haut en bas en 0,45 s. Le décor derrière devient flou |
| | 5,1 à 5,3 | le bouton se vide et revient avec un autre mot, en 7 im. |
| | 5,7 à 6,0 | la carte blanchit, se replie en 10 im. et rentre dans le point d'où elle venait |
| `elevenms` (8 s, blanc) | 3,1 à 5,3 | un seul bouton de 34 % sur blanc ; les fichiers arrivent par le bas ; au dépôt le bouton passe en couleur, se tasse et devient la tuile du logo, en 29 im. |
| | 6,1 à 7,0 | recul : quatre autres pièces viennent se poser autour de la première, chacune avec son titre |

## Les quatre manques, et le plan à suivre

| Ce qu'on cherchait | D'abord | Ensuite |
|---|---|---|
| Une question posée au logiciel, et la réponse avec ses pièces | `mercury` 24,1 à 26,9 : la question se tape, monte, et les lignes de la réponse arrivent dessous | `bond` 4,3 à 6,5 pour la réponse qui se découvre dans la lumière ; `perplexity` 39,5 pour la pièce posée sous la phrase ; `elevenrt` 20,0 sans aucune carte |
| Un stock ou un planning qui se met à jour | `canva` 6,6 à 9,0 : une seule ligne en couleur se déplace | `mercury` 20,9 pour un nombre qui roule ; `perplexity` 61,0 pour les traits gris qui deviennent du texte |
| Deux métiers dans le même écran | `zerodrift` 80,9 : des services s'allument sur la même carte | `zerodrift` 80,1 : la carte reste, on passe d'un métier à l'autre dedans |
| Une fin qui ne soit pas juste un logo | `zerodrift` 86,2 : le logo se range, l'invitation prend la place | `vector` 14,8 : un mot, une ligne, l'adresse ; `mercury` 28,5 : la même phrase, un mot change ; `elevenrt` 64,4 : l'adresse se tape seule |

**Pas trouvé :** un vrai planning ou un vrai stock tenu par une seule carte. `canva` et `mercury` en donnent le geste, pas le sujet.

## Les adresses, à coller dans `exemples.sh`

`figma` et `mercury` y sont déjà.

```bash
 [perplexity]=$C/media-stream/perplexity-x-2026-02-25/stream-720.mp4 [canva]=$C/media-stream/canva-x-2026-10-22/stream-720.mp4 [monid]=$C/media-stream/monid-x-2026-12-14/stream-720.mp4
 [zerodrift]=$C/media-stream/zerodrift-linkedin-2026-12-01/stream-720.mp4 [elevenrt]=$C/media-stream/elevenlabs-linkedin-2026-10-20/stream-720.mp4 [stripe]=$C/media-stream/stripe-x-2026-04-29/stream-720.mp4
 [resend]=https://project.olafmotion.com/assets/video/resend.mp4 [drive]=https://project.olafmotion.com/assets/video/google-drive.mp4 [bond]=https://project.olafmotion.com/assets/video/bond.mp4
 [vector]=https://project.olafmotion.com/assets/video/screen-to-vector.mp4 [eleven]=https://project.olafmotion.com/assets/video/elevenlabs.mp4
 [airbnb]=https://www.motionstash.io/v2/films/hero/airbnb.mp4 [elevenms]=https://www.motionstash.io/v2/films/hero/elevenlabs.mp4
```

**À corriger dans `exemples.sh` : l'heure écrite sur les planches est en avance sur l'image.** Le filtre `fps` prend l'image du milieu de chaque intervalle et l'étiquette en donne le début. L'écart vaut la durée divisée par 40 : 0,3 s sur un film de 12 s, 2,4 s sur `calendly`. Vérifié sur `perplexity` : l'étiquette dit 14,1 s, l'image est à 16,43 s. Ajouter `:round=up` au filtre `fps=20/($e-$s)` donne l'image exacte. Les secondes déjà relevées sur des planches de film entier sont à décaler d'autant.

## Regardés et écartés

| Film | Pourquoi |
|---|---|
| Les films de `wispr` et de `moda` | surtout filmés avec des personnes. Une exception : la fin de `wispr`, de 105,6 à 109 s, une phrase, trois petits logos, puis l'adresse dans une pastille que la main vient cliquer |
| `ideogram` | des affiches, pas un logiciel. À garder en tête : quatre coins qui se referment sur un mot, au début |
| `pulse` (motionstash, 6 s) | un logiciel entier, menu compris ; seul le titre écrit mot à mot au-dessus du tableau est bon |
| Les autres films de motionstash et d'olafmotion | logiciel entier, sombre, ou hors sujet (jeu vidéo) |
| Le reste de cutsheet | filmé, ou personne à l'écran la moitié du temps |

whatships.com demande de ne pas servir à télécharger des vidéos : rien n'y a été pris.
