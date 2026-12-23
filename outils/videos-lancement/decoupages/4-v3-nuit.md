# Film 4, direction 3 : « Il comprend votre entreprise », d'après une vidéo suivie plan par plan

Un seul fil, de la première à la dernière image : un devis demande 24 cartouches, il en reste 12 en stock, 200 arrivent
jeudi. Le devis est la seule pièce nette du plan 1 ; la réponse tient en trois mots au plan 25.

Le film : composition `Film4` (`kit/src/videos/Film4.tsx`, plans dans `kit/src/videos/film-4/`), 1 440 images en base 30,
soit 48,0 s. La lumière, le verre, la boule et la main sont dans `kit/src/kit/Nuit.tsx`. Toutes les coupes sont en tête de
`film-4/monde.tsx` (`D`). Film rendu : `livraisons/omega-4-il-comprend-votre-entreprise-v3.mp4`.
Planche tirée de ce fichier : `livraisons/cadres-4.jpg`.

La vidéo suivie (Evey) dure 48,3 s et reste hors du dépôt. Elle donne la place, la lumière, l'ordre des plans et les
gestes. Ce qui se lit dans les cartes suit `REGLES.md`, § 1.

**Une seule teinte, le bleu nuit et ses clairs** (`REGLES.md`, § 2). Les couleurs de la vidéo suivie restent dans le code :
`npx remotion still src/index.ts Film4 sortie.jpg --frame=80 --props='{"palette":"evey"}'`. Le réglage est en tête de
`Nuit.tsx` : `teint` ramène une couleur au bleu à clarté égale, `choix` donne les deux valeurs quand cela ne suffit pas.

| Plan | Pris à | À l'écran | Bleu vif | Dessin de la carte |
|---|---|---|---|---|
| 1 | 1,3 s | « Vos outils ne se parlent pas. », six pièces, cinq floues | le tour du devis | la vidéo suivie |
| 2 | 2,8 s | « Omega les relie. » | le dernier mot | |
| 3 | 3,8 s | « Voici Omega. » et la boule | la boule | |
| 4 | 4,8 s | « Il comprend votre entreprise. » | la boule | |
| 5 | 6,8 s | retiré, pour laisser durer les plans 3 et 4 | | |
| 6 | 8,4 s | « Vos règles », trois lignes | « Achat de plus de 500 € » | 21st.dev 23792 |
| 7 | 10,8 s | « Ce qu'il lit » : une ligne prise, deux lisibles, les autres s'effacent | « Vos commandes » | 21st.dev 38984 |
| 8 | 11,3 s | « Déposez vos fichiers. » dans sa zone en tirets | le fichier | 21st.dev 47199 |
| 9 | 12,8 s | Bouton « Relier mes données » | le bouton | |
| 10 | 15,0 s | « Il relie ce qui va ensemble. », trois pièces entières | le stock | 21st.dev 1600 |
| 11 | 16,6 s | Planning pâle, « Il sait qui est là jeudi. » | la case de Julie M. | la vidéo suivie |
| 12 | 19,0 s | La commande BC-0119 qu'il lit : tout est en barres grises, sauf « 200 cartouches, jeudi » | le surlignage, en clair | 21st.dev 12023 et 27942 |
| 13 | 22,0 s ; taille du texte et champ de Lovable, 14,0 s et 20,3 s | Une question, une réponse, ce qu'il en fait | la dernière réplique | 21st.dev 43111 |
| 14 | 24,8 s | « Puis vous voyez tout. » | | |
| 15 | 26,6 s ; ligne qui sort, comme dans `Presentation` | Tableau gris, seul le devis D-0314 est en blanc ; il passe au bleu et sort | la ligne | 21st.dev 25157 |
| 16 | 28,3 s | 1 384,32 €, quatre étapes, une seule nommée : « Stock » | le trait de « Stock » | 21st.dev 7714, étapes de 641 |
| 17 | 29,8 s ; deux lignes pâles, une nette : Lovable, 38,1 s | « 200 arrivent jeudi. » | « jeudi. », en clair | 21st.dev 19160 |
| 18 | 31,4 s | La main sur « Relire » | le bouton | la carte du plan 16 |
| 19 | 32,5 s | « Relisez avant l'envoi. », un bouton | « Valider » | 21st.dev 34745 |
| 20 | 34,6 s ; bulle sur une barre : Lovable, 35,6 s | 12 en stock contre 24 demandées | la barre du stock | 21st.dev 47763 |
| 21 | 37,0 s | « Donnez une consigne. », un champ, un bouton | « Enregistrer » | 21st.dev 34745 |
| 22 | 38,3 s | « La règle est enregistrée. », fils de 2 px, la lumière file dans un ou deux à la fois | | |
| 23 | 39,8 s | La pastille se referme en sceau coché | le sceau | |
| 24 | 41,8 s ; la question seule : Attio, 2,3 s | « Puis-je livrer Bertin & Cie ? » | la boule | |
| 25 | 43,6 s | « Oui, dès jeudi. », trois pièces allumées avec leur chiffre | la boule | |
| 26 | 45,6 s | « Il comprend votre entreprise. », la boule d'Omega, lisse, tient la place du « o », à la taille de la lettre | la boule | |
| 27 | 47,0 s | Signature Omega, « Réserver un appel », omegaai.fr | la boule et le bouton | |

## Passages dans le film

Images en base 30, numérotées à partir de 0. Partout : le plan sortant accélère pendant 9 à 11 images, la coupe tombe au
plus vite, le suivant arrive lancé dans le même sens et freine. L'onde, elle, ne s'arrête jamais : elle change d'angle et de
hauteur pendant le passage. Elle ne saute qu'à deux coupes, vers le blanc (102) et vers la nuit (226).

| De → à | Image | Ce qui se passe | Écart avec la vidéo suivie |
|---|---|---|---|
| 1 → 2 | 52 | La caméra pousse dans la phrase ; « Omega » arrive petit et grandit, puis recul sur « relie. » | le mot est là dès la coupe, sans image noire |
| 2 → 3 | 102 | La phrase recule, l'onde monte ; la boule et « Voici » arrivent trop grands | |
| 3 → 4 | 160, sans coupe | « Voici Omega. » s'efface de droite à gauche, la boule glisse au centre et grossit | |
| 4 → 6 | 226 | La phrase penche et file à gauche ; la carte entre par la droite, tournée | plan 5 retiré : le geste de 5 → 6 sert ici |
| 6 → 7 | 282 | La carte monte ; la liste monte du bas, en grand | |
| 7 → 8 | 342 | La main sort à droite, la liste file à gauche ; la main rentre à gauche avec le fichier | toute la liste part, pas la main seule |
| 8 → 9 | 388 | Recul ; le bouton de verre arrive trop grand | |
| 9 → 10 | 428 | Tout file à gauche ; les pièces arrivent une toutes les 3 images | |
| 10 → 11 | 488 | Recul ; le planning arrive trop près | |
| 11 → 12 | 534 | Le planning file à gauche ; la commande entre par la droite | |
| 12 → 13 | 604, sans coupe | Un seul coup de caméra vers la conversation | |
| 13 → 14 | 694 | La conversation file à gauche ; l'onde seule, « Puis » est déjà là | |
| 14 → 15 | 742 | Recul ; le tableau arrive trop grand, gris, la ligne du devis en blanc | la carte n'arrive pas vide |
| 15 → 16 | 806 | Recul ; la carte du devis arrive trop grande, le montant finit de monter | la carte n'arrive pas vide |
| 16 → 17 | 850, sans coupe | La caméra descend à droite | |
| 17 → 18 | 918, sans coupe | Elle remonte jusqu'à « Relire », la main y arrive en même temps | |
| 18 → 19 | 942, sans coupe | La fenêtre naît du bouton, la carte passe au flou | |
| 19 → 20 | 996, sans coupe | La fenêtre sort par le haut, la caméra descend sur les barres | |
| 20 → 21 | 1056, sans coupe | La fenêtre naît de la barre ; la main s'écarte et revient cliquer | |
| 21 → 22 | 1132 | Recul ; la pastille arrive trop grande, les fils s'étendent en 9 images | fils de 2 px, sans halo |
| 22 → 23 | 1170, sans coupe | Les fils rentrent, la pastille se referme en sceau, la coche se trace | pas de coupe : la pastille devient le sceau |
| 23 → 24 | 1202 | Recul ; la question arrive trop grande | |
| 24 → 25 | 1258, sans coupe | La réponse remplace la question mot sur mot, les trois pièces s'allument une à une | |
| 25 → 26 | 1322 | La caméra pousse dans la réponse ; la promesse arrive petite et grandit | la phrase est là dès la coupe |
| 26 → 27 | 1374, sans coupe | La boule se détache, le « o » est dessous et la phrase tombe entière ; la boule monte, grandit et reçoit le symbole | pas de coupe : la fin naît de la phrase |

Tout est posé à l'image 1 392 ; logo et adresse restent immobiles jusqu'à 1 439.

## Son

`outils/son-film-4.json` : musique originale, 123,75 temps par minute, pour que les trois impacts tombent sur un temps ou un
demi-temps : « Voici Omega. » (102), « Oui, dès jeudi. » (1258), la signature (1374). Un clic par clic de la main, un pour
le bouton d'envoi de la conversation. Ramené à −14 LUFS après `son.py`, par un simple changement de volume.

## Passages de la vidéo suivie, mesurés

À 30 images par seconde, numérotées à partir de 0. « Élan » : images où le plan part avant la coupe ; « Arrivée » : images où
le suivant freine. Là où l'image est trop sombre (3 → 4, 14 → 15, 15 → 16, 22 → 23, 24 → 25, 25 → 26), bornes lues à l'œil, à
une ou deux images près. 18 coupes nettes, 8 passages d'un seul mouvement de caméra.

| De → à | Images | Élan | Arrivée | Passage |
|---|---|---|---|---|
| 1 → 2 | coupe 49 (1,63 s) | 11 | 2 images noires, mot à 51 | La caméra pousse dans « Vos outils ne se parlent pas. » jusqu'à ce que la phrase déborde ; les pièces sortent par les bords. Noir, puis les mots un par un, en grand, un toutes les 5 images. |
| 2 → 3 | coupe 94 (3,13 s) | 6 | 9, dont 70 % en 4 | La phrase recule, l'onde monte et le noir s'éclaircit. Coupe : la boule et « Voici » arrivent trop grands et reculent. |
| 3 → 4 | sans coupe, 122 à 134 | 5 | 8 | « Voici Omega. » s'efface de droite à gauche en 5 images ; la boule glisse au centre et grossit. Premier mot à 130, un toutes les 5 images. |
| 4 → 5 | coupe 166 (5,53 s) | 5 | 4 | La phrase recule, l'onde du haut descend. Coupe sur la nuit : l'onde arrive haute et redescend. Premier mot à 168, un toutes les 3 images. |
| 5 → 6 | coupe 214 (7,13 s) | 6 | 6, dont 76 % en 4 | Toute l'image penche et file à gauche. Coupe : la carte entre par la droite, tournée, et se redresse. Les règles s'écrivent dès 218. |
| 6 → 7 | coupe 270 (9,00 s) | 7 | 7, dont 71 % en 4 | La carte monte vers la gauche. Coupe : la liste vide monte du bas, en grand, puis recule pendant qu'elle se remplit. |
| 7 → 8 | coupe 327 (10,90 s) | 2, la main seule | 6, dont 84 % en 4 | La main quitte la ligne et sort par la droite. Coupe : elle rentre par la gauche avec le fichier, la carte vient à sa rencontre par la droite. |
| 8 → 9 | coupe 369 (12,30 s) | 5 | 8, dont 76 % en 4 | La carte recule. Coupe : la boule et le bouton de verre arrivent trop grands et reculent ; les deux contours se posent autour. La main entre à 370. |
| 9 → 10 | coupe 406 (13,53 s) | 3 | 26, sans freiner net | Un reflet traverse le bouton, la forme glisse à gauche. Coupe : une première pièce, puis une toutes les 3 images ; la colonne monte. « Stock » s'allume quand elle s'arrête. |
| 10 → 11 | coupe 466 (15,53 s) | 6 | 5, dont 86 % en 4 | La colonne remonte et recule. Coupe : le planning arrive trop près et recule. Le tour de la case s'allume de 468 à 474. |
| 11 → 12 | coupe 511 (17,03 s) | 7 | 13, dont 49 % en 4 | Le planning file à gauche. Coupe : le cadre de verre entre par la droite et freine longuement. Le surlignage se pose ensuite. |
| 12 → 13 | sans coupe, 602 à 621 | 9 | 10, dont 63 % en 4 | Un seul coup de caméra vers la droite, le plus vite à 611. La conversation est déjà posée à côté du cadre ; elle défile vers le haut. |
| 13 → 14 | coupe 709 (23,63 s) | 7 | 2 | La conversation file à gauche. Coupe sur l'onde seule, qui se creuse. Premier mot à 711, un toutes les 5 images. |
| 14 → 15 | coupe 752 (25,07 s) | 4 | 9 | La phrase recule. Coupe : le tableau vide arrive trop grand et recule. Les lignes entrent une par une, puis tout passe au flou sauf la ligne du devis. |
| 15 → 16 | coupe 829 (27,63 s) | 4 | 5 | La main appuie, le tableau recule. Coupe : la carte vide, plus grande que l'image, recule à sa taille. Le contenu arrive à 832 et le montant monte. |
| 16 → 17 | sans coupe, 855 à 870 | 10 | 5, dont 86 % en 4 | La caméra pousse vers le bas à droite, le plus vite à 865. |
| 17 → 18 | sans coupe, 913 à 940 | 17 | 10, dont 58 % en 4 | La caméra remonte jusqu'au bouton, le plus vite à 930. La main apparaît à 925 et touche le bouton à 933. |
| 18 → 19 | sans coupe, 946 à 957 | 4 | 7, dont 76 % en 4 | La main appuie, la caméra descend un peu. La fenêtre naît du bouton à 950 et grandit ; la carte passe au flou. |
| 19 → 20 | sans coupe, 986 à 1000 | 4 | 10, dont 51 % en 4 | La fenêtre rétrécit et sort par le haut pendant que la caméra descend. Les barres poussent à l'arrivée. |
| 20 → 21 | sans coupe, 1050 à 1065 | 10 | 5, dont 88 % en 4 | La caméra pousse vers la main. La fenêtre de la consigne naît sous elle à 1056. |
| 21 → 22 | coupe 1131 (37,70 s) | 7 | 6, dont 74 % en 4 | La fenêtre recule. Coupe : la pastille noire, cernée de lumière. Les câbles partent d'elle vers les bords de 1132 à 1138. |
| 22 → 23 | coupe 1159 (38,63 s) | 5 | 7 | La pastille recule, les câbles sont au plus clair. Coupe : le médaillon part petit et grandit. La coche se trace de 1162 à 1166. |
| 23 → 24 | coupe 1216 (40,53 s) | 4 | 9, dont 72 % en 4 | Le médaillon recule. Coupe : la boule et la question arrivent trop grandes, les lettres décalées, et reculent en s'alignant. |
| 24 → 25 | sans coupe, 1271 à 1285 | — | 15 | Les lettres roulent de la question à la réponse. Les pièces s'allument une par une, toutes les 2 images, à partir de 1272. |
| 25 → 26 | coupe 1329 (44,30 s) | 5 | 1 image vide, pastille à 1330 | La caméra pousse dans la boule. Coupe sur l'onde vide : la pastille se pose, la phrase s'écrit autour dès 1331 ; les trois pièces passent à la place du « o ». |
| 26 → 27 | coupe 1378 (45,93 s) | 4 | 4 | La phrase recule. Coupe : la boule et la lentille descendent du haut, le bouton monte du bas. Le nom s'écrit lettre par lettre dès 1379, toutes les 2 à 3 images. Tout s'éteint de 1427 à 1445. |

## Réglages

- Titres : 76 à 84 px sur 1920 (89 à 126 px dans la vidéo suivie). La phrase en biais du plan 11 est à 63 px avant la
  perspective.
- Texte des cartes : 44 à 104 px, au-dessus de celles du film 3 (36 à 72 px). Conversation du plan 13 : 68 px, la taille
  de Lovable. Sous 44 px, il ne reste que les pièces du plan 1, le fond du planning et le sous-titre du plan 8 (40 px).
  Adresse du site : 46 px.
- Agrandissement des composants 21st.dev, mesuré sur leur code : 23792 × 3,7 ; 38984 × 4, texte × 5,8 ; 47199 × 4,3 ;
  1600 × 5,8 ; 7714, chiffre × 5 ; 641, l'ordre des étapes ; 19160, texte × 5,1 à 7,4 ; 34745 × 2,6 ; 47763 × 4,3. Du
  43111 viennent le verre et le filet, du 25157 les colonnes, des 12023 et 27942 le dessin, pas les tailles.
- Les plans 8, 10, 15 et 20 ont d'abord été dessinés d'après la vidéo, puis accordés à leur composant. Le plan 11 n'en a
  pas : le planning n'y est qu'un fond.
- Aucune carte du film 3 n'est reprise : ni chiffre avec sa barre, ni liste cochée, ni roue, ni anneau, ni pile.
- Aucun visage. La boule porte le symbole Omega au plan 12 et sur la signature.

## D'où viennent les données

- `components/gestion/visuels.tsx` (page Gestion) : devis D-0314 et ses 24 cartouches, commande BC-0119 (200 cartouches,
  jeudi 26 novembre), factures F-2044, F-2048, F-2049 et F-2053, livraison BL-0871, article CE-N01 (12 en stock),
  planning de la semaine du 23 novembre 2026, conversation.
- Accord du responsable, au-delà de 500 € : `components/accueil-v3/vignettes.tsx`.
- Un envoi attend un clic : `components/il-analyse/textes.ts`. La comptabilité est toujours validée :
  `components/gestion/textes.ts`.
- Déduit de ces données, et non écrit tel quel sur le site : « Oui, dès jeudi. », les trois phrases de « Ce que l'agent a
  compris », la consigne du plan 21, et l'étape « Stock » du plan 16 remplie à moitié (12 sur 24).
