# Les transitions, mesurées image par image

22/12/2026. Teo a refusé notre premier étalon : « toujours un gros problème dans les transitions, c'est mal fait, regarde comment ils font ». Ce fichier dit comment ils font. Les passages prêts à l'emploi sont dans `kit/src/kit/Elan.tsx`.

## La règle, la même dans tous les films qu'il aime

1. **Tout l'écran accélère**, pas un seul objet : le fond, la phrase et la fenêtre ensemble. De 0,2 à 0,7 s, presque rien au début, très vite à la fin.
2. **La coupe tombe au pic de vitesse.** Elle est franche : aucun fondu. Le flou n'est pas obligatoire, voir plus bas.
3. **Le plan suivant arrive déjà lancé**, dans le même sens et à la même vitesse : grossi, incliné ou décalé. Il freine longtemps, trois fois plus que le départ.
4. **Son contenu n'est pas encore là.** La phrase arrive mot à mot et les cartes naissent pleines de lumière pendant que la caméra freine.

Exemple chiffré, Commas à 6,37 s. Grossissement d'une image à la suivante (30 i/s) :
`0,996 0,995 0,994 0,992 0,990 0,987 0,982 0,974 0,959 0,930` **coupe** `0,905 0,975 0,987 0,993 0,995`.
La vitesse double sur les trois dernières images, et elle est la même des deux côtés de la coupe : c'est ce qui rend la coupe invisible.

**Flou ou net à la coupe : ça dépend du film suivi.** Corrigé le 22/12 au soir, sur une remarque de la session qui coordonne. Largeur moyenne des contours, en pixels sur une image de 960 (net : 1 à 2) :

| Film | Avant la coupe | Après la coupe |
|---|---|---|
| Commas, 14 coupes sur 15 | 1,2 à 2,1 | 1,2 à 2,2 : **net des deux côtés**, à l'image près (à 4,37 s l'image est trop pâle pour être mesurée) |
| Bienvenue, 3,41 s | 7,4 | 7,8 à 8,4 : flou des deux côtés |
| Bienvenue, 5,33 s | 3,2 | 3,1 : flou léger |

Un film qui suit Commas coupe donc net, et n'a pas besoin de `FlouCamera` : l'élan et la vitesse égale des deux côtés suffisent. **Son autre secret : la première image après la coupe est presque vide.** À 6,37 s il n'y a que l'anneau, à 8,47 et à 9,60 s que la marée bleue ; le texte n'arrive qu'à l'image suivante. L'œil n'a rien à comparer, il ne voit pas la coupe. Quelques éléments y sont flous exprès (le logo à 4,37 s, le badge à 36,03 s), pas la caméra. Le flou de caméra est la signature de Bienvenue.

**Ce qui manquait à notre premier étalon :** la caméra bougeait à peine, aucun vrai flou de mouvement, aucune bascule en volume, un seul geste répété (le rectangle orange qui grandit), un changement toutes les 2,2 s au lieu de 1 à 1,5 s.

## Bienvenue, notre film de la page Formation (`public/formation/bienvenue.mp4`)

| Départ | Coupe | Posé | Ce qui se passe |
|---|---|---|---|
| 2,73 | 3,41 | 3,90 | plongée dans la bande en dégradé de l'écran : 1,10 par image au plus vite, le flou monte jusqu'à tout effacer ; coupe sur le même dégradé en plein écran, les mots montent flous |
| 5,07 | 5,33 | 5,90 | la phrase est aspirée vers le haut, flou vertical ; coupe en blanc ; la carte monte du bas, inclinée, et se remplit ligne à ligne |
| 11,40 | sans coupe | 12,40 | un disque noir s'ouvre derrière la carte, qui reste en place ; la caméra recule et bascule : la carte n'était qu'une case d'un mur ; le mur s'assombrit au centre, la phrase s'y pose |
| 14,73 | 15,03 | 15,60 | la caméra repart vers le mur, coupe en blanc, la carte suivante arrive de la droite, inclinée |

## Evey et Spark

| Film | Départ | Coupe | Posé | Ce qui se passe |
|---|---|---|---|---|
| Evey | 1,20 | 1,60 | 2,40 | la phrase et les cartes foncent vers la caméra ; noir ; les mots suivants arrivent un par un |
| Evey | 2,85 | 3,14 | 3,40 | une vague de lumière monte et change le fond du noir au blanc |
| Evey | 6,90 | 7,10 | 7,50 | la phrase file à gauche ; le panneau arrive de la droite, incliné, vide ; ses champs se posent un par un |
| Evey | 8,75 | 9,05 | 9,60 | le panneau bascule et file vers le haut ; le suivant monte du bas et se redresse |
| Evey | 12,20 | 12,30 | 12,95 | le panneau recule ; coupe sur un bouton grossi 2,2 fois, qui recule |
| Spark | 1,85 | sans coupe | 2,40 | la pastille de la phrase gonfle jusqu'à devenir la scène ; les mots sont poussés dehors |
| Spark | 46,20 | 46,50 | 46,90 | léger recul ; coupe sur le logo très grossi, entouré d'anneaux qui tournent |

## Commas, passage par passage, pour les quinze plans de `Presentation.tsx`

Les instants sont ceux de la vidéo. « Avant » et « après » : grossissement total de part et d'autre de la coupe.

| Entre nos plans | Départ | Coupe | Posé | Ce qui se transforme en quoi | Avant, après |
|---|---|---|---|---|---|
| 1 et 2 | 2,00 | 2,50 | 3,27 | la phrase grossit doucement puis vite, la suivante la remplace à la même taille ; ses lettres tombent en désordre, d'en haut et d'en bas, et se rangent | caméra 1,4 au total |
| 2 et 3 | 3,53 | 4,37 | 5,70 | le paysage se change en points bleus ; le contour blanc du logo se referme sur lui ; coupe sur le logo flou, qui s'ouvre en anneau de lumière ; le panneau naît plein de bleu, le blanc le gagne de gauche à droite | |
| 3 et 4 | 6,00 | 6,37 | 6,75 | tout recule, l'écran pâlit ; coupe sur l'icône très grossie, la marée bleue est déjà montée | 0,81 puis 0,84 |
| 4 et 5, premier | 8,20 | 8,47 | 8,95 | tout recule ; coupe sur un mot géant, la marée monte d'un cran | 0,88 puis 0,59 |
| 4 et 5, second | 9,37 | 9,60 | 10,60 | la marée tombe ; le mot suivant entre par la gauche, très grossi, et recule ; le jeton est au bout de la phrase | 0,88 puis 0,52 |
| 5 et 6 | 11,30 | sans coupe | 12,20 | les jetons jaillissent des deux premiers, vus de profil, et se retournent ; le bleu monte derrière ; la phrase blanche arrive avant que la noire soit partie | |
| 6 et 7 | 12,93 | 13,03 | 13,50 | coupe sèche sur le paysage ; la carte de verre s'ouvre du centre vers les bords, le montant défile | |
| dans 7 | 13,87 | sans coupe | 14,75 | un panneau blanc pousse le paysage vers la droite ; la carte se réduit et se ramifie | |
| 7 et 8 | 16,90 | 17,17 | 17,50 | le paysage file à droite ; coupe sur la fenêtre de très près, vide, qui se remplit en 0,3 s ; à 17,80 la caméra recule et le tableau naît plein de bleu | |
| 8 et 9 | 24,20 | 24,58 | 25,20 | tout recule ; coupe sur la carte seule devant le paysage, un peu trop grande ; les petites cartes naissent bleues autour | 0,88 puis 0,78 |
| dans 9 | 26,10 | 26,57 | 27,00 | tout monte, de plus en plus vite ; le paysage disparaît d'un coup ; la même carte arrive d'en bas : l'œil la suit et ne voit pas la coupe | |
| 9 et 10 | 28,40 | 28,60 | 28,90 | tout monte ; coupe sur le paysage et un mot blanc ; à 28,95 les lettres géantes du mot suivant se referment et découpent le paysage | |
| 10 et 11 | 29,97 | 30,20 | 30,50 | le mot monte et pâlit ; la carte arrive d'en bas, le curseur est déjà en route | |
| 11 et 12 | 31,70 | sans coupe | 32,80 | la fenêtre naît derrière la carte ; la carte s'incline, rétrécit et devient une ligne ; la caméra avance pendant que la ligne passe au bleu | avance 1,3 |
| 12 et 13 | 33,20 | sans coupe | 34,10 | la caméra file à droite le long de la ligne bleue, jusqu'au badge | |
| badge | 34,90 | 35,12 | 35,70 | tout recule ; coupe sur le badge très grossi | 0,87 puis 0,79 |
| vers 13 | 35,93 | 36,03 | 36,30 | le badge monte ; coupe sur le tableau, le badge flou au-dessus ; à 37,13 la caméra avance et la ligne passe au vert, de gauche à droite | |
| 13 et 14 | 38,70 | 39,05 | 39,50 | tout recule ; coupe sur le bouton très grossi, sans texte ; le mot s'écrit pendant que les ondes s'ouvrent | 0,87 puis 0,67 |
| 14 et 15 | 39,93 | 40,10 | 41,40 | le bouton monte ; coupe sur le logo, le mot arrive à côté ; à 41,10 le logo glisse à gauche et le nom prend la place | |

## Les composants

| Dans `Elan.tsx` | À quoi il sert |
|---|---|
| `fonce`, `lance` | avant la coupe : grossissement ou décalage de plus en plus rapide |
| `recule`, `freine` | après la coupe : le plan arrive grossi ou décalé et freine |
| `FlouCamera` | le vrai flou de mouvement, pour un zoom comme pour une bascule ; aucun instant ne traverse une coupe. Coûteux : 1 à 6 s par image, à ouvrir seulement autour des coupes et à rendre par tronçons de 20 images |
| `Cam` | la caméra d'un plan : grossissement, décalage, trois bascules, flou |
| `Eclat` | la carte naît pleine de lumière, qui la traverse et découvre son contenu |
| `Mots` | les mots un par un, d'en dessous, du gris à leur couleur |
| `disque` | le disque qui s'ouvre derrière un objet resté en place |
| `Halo` | les anneaux de lumière qui tournent |

### `Elan.tsx` ou `Mouvement.tsx` ?

Les deux kits se recouvrent. À garder :

| Besoin | Prendre | Pourquoi |
|---|---|---|
| plongée, file, arrivée d'un plan | `Plongee`, `File`, `Entree` de `Mouvement.tsx` | déjà réglés sur le film que Teo aime, et rapides à calculer |
| mots un par un, panneau plein de lumière, anneau | `Dit`, `Remplit`, `Anneau` de `Mouvement.tsx` | `Mots`, `Eclat` et `Halo` font double emploi |
| bascule en volume, mur de cartes | `Cam` de `Elan.tsx` | trois bascules autour d'un point fixe |
| ouverture en disque derrière un objet | `disque` de `Elan.tsx` | n'existe pas en face |
| vrai flou de mouvement | `FlouCamera` de `Elan.tsx` | seulement pour un film qui suit Bienvenue, et seulement autour des coupes |

**Réglages qui tiennent :** départ de 10 à 15 images, grossissement final de 1,5 à 1,75 ou de 0,66 ; arrivée à 1,2 à 1,5 pour une phrase, 2,7 à 3 pour un bouton ou un logo ; freinage `tau` de 5 à 7 images. Un panneau arrive incliné de 44 à 48 degrés s'il monte, de 34 degrés s'il vient du côté.

## Assembler les tronçons sans abîmer le film

Deux défauts rencontrés sur l'étalon, invisibles dans les images fixes :

- **Coupes décalées de 2 à 5 images.** Des tronçons de même longueur mais de bases de temps différentes (1/15360 et 1/90000) se décalent à l'assemblage. Tous les ramener à la même : `-video_track_timescale 90000`. Contrôle : mesurer l'écart entre images voisines, chaque pic doit tomber sur l'image de coupe.
- **Blanc teinté (251, 253, 250).** Le rendu sort en pleine échelle, la vidéo finale en échelle réduite : la conversion par défaut arrondit mal. Passer par `zscale=rangein=full:range=limited:matrixin=470bg:matrix=709:primariesin=709:primaries=709:transferin=709:transfer=709`. Contrôle : un point du fond doit valoir (255, 255, 255).
