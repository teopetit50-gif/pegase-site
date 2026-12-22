# Film 6 · La comptabilité qui se tient à jour : découpage

**Vidéo suivie** : T0, par Mark Vassilevskiy, <https://x.com/MarkKnd/status/2095477905845547492>, 22,8 s, 1920 × 1080, 30 i/s. Même ordre, mêmes fonds, mêmes cadrages ; les mots, les chiffres, le logo et le logiciel sont à nous. Aucune image de la référence n'est dans le dépôt.

**Ce que dit le film** : vous grandissez, mais vos comptes sont tenus par vous, chaque ligne, à la main. Voici Omega. Tenez votre entreprise, pas vos comptes.

**État** : images fixes (`livraisons/cadres-6.jpg`, vingt instants, de gauche à droite). Code : `kit/src/videos/Compta6.tsx`, craie et tirets : `kit/src/kit/Craie.tsx`. Rien n'est animé.

| Instant | Fond | La référence montre | Nous montrons | On lit | Vers le plan suivant |
|---|---|---|---|---|---|
| 0,0 à 1,6 s | blanc cassé | deux mots, une flèche au feutre passe devant et derrière les lettres | pareil | Vous grandissez | on plonge dans la flèche |
| 1,7 à 2,0 s | noir | un mot géant dans une grille bombée, la flèche continue | pareil | Grandir | la grille se redresse, le mot recule |
| 2,0 à 2,9 s | noir | le mot répété cinq fois, tranché par la grille, petites légendes autour | pareil ; les légendes sont nos chiffres publiés | Grandir ; 412 clients, 42 factures, 128 400 €, 86 fournisseurs, 14 870,40 € à payer | coupe franche |
| 3,0 à 4,3 s | blanc cassé | un bouton très grossi, barré d'une croix de craie | pareil | Saisir une écriture | coupe franche |
| 4,3 à 5,3 s | noir | trois mots sur deux cercles en tirets | pareil | mais vos comptes ; saisie, tableurs | les mots partent un à un |
| 5,3 à 7,8 s | noir | un mot par cercle, le trait blanc se trace, une flèche de craie mène au suivant | pareil | sont, tenus, par | la flèche |
| 7,8 à 8,4 s | noir | le dernier cercle, une croix rose | pareil | vous | le trait du cercle devient la feuille de calcul |
| 8,4 à 10,0 s | noir | une feuille de calcul, une case verte remplie à la main | pareil | chaque ligne ; 1 032,48 € | la case est saisie |
| 10,0 à 11,3 s | noir | la case est traînée, de travers, les filets défilent | pareil | à la main | la case est lâchée |
| 11,3 à 12,9 s | noir | l'erreur se répand en rose, deux points d'exclamation | pareil | ### | tout s'efface sauf une case |
| 13,0 à 13,9 s | noir | une seule case, verte, entre quatre tirets | pareil | | la case grandit et remplit l'écran |
| 14,0 à 14,7 s | vert | le logo, « Introducing » en petit | notre logo | Voici Omega | le vert se retire |
| 14,7 à 15,6 s | blanc | le logo, des griffonnages autour | pareil | Omega | les traits s'effacent |
| 15,7 à 17,8 s | blanc | le logiciel entier, puis on s'approche du menu ; la main va au champ | la comptabilité reliée : cinq factures, deux comptes, un relevé, un loyer sans pièce ; la main va aux lignes à valider | La comptabilité, reliée ; 2 lignes à valider | coupe franche |
| 17,9 à 18,1 s | blanc | un mot seul | pareil | Tenez | le mot part |
| 18,1 à 19,1 s | blanc | deux mots, le premier souligné à la craie | pareil | votre entreprise, | les mots partent |
| 19,1 à 20,2 s | blanc | trois mots | pareil | pas vos comptes | |
| 20,3 à 21,2 s | blanc | le logo se remonte, une boucle de craie l'entoure | pareil | Omega | le logo devient l'adresse |
| 21,3 à 22,8 s | blanc | l'adresse, « try it » en petit | notre adresse | rendez-vous sur omegaai.fr | |

## La taille des mots

Mesurée sur la référence, en 1920 : environ 180 à 250 px pour les mots, 36 à 40 px pour les légendes. Les nôtres sont à 92 % de cette taille ou en dessous (constante `K`), pour suivre le retour de Teo sur le film de présentation. `livraisons/cadres-6-textes-84.jpg` montre quatre plans avec les mots à environ 84 px : la composition se vide. À trancher.

## D'où viennent les chiffres

Tous sont déjà publiés sur le site (`components/gestion/visuels.tsx`) ou dans le film de présentation : F-2048 (Bertin & Cie, 1 240,00 €), F-2049 (Roux Conseil, 3 860,40 €), F-2053 (Roux Conseil, 1 920,00 €), F-2044 (Lemaire SAS, 684,00 €), facture 8841 (1 032,48 €), loyer du dépôt (2 300,00 €, aucune pièce), relevé de novembre (54 210,36 €, 9 lignes sur 12), comptes 401000 et 411000, 412 clients, 86 fournisseurs. « 2 lignes à valider » : les deux propositions du relevé publié ; la troisième ligne est à justifier.

À valider, parce que dessiné pour la vidéo : l'écran « La comptabilité, reliée » lui-même (le site ne montre pas cette vue), les libellés « Écriture passée » et « Rapprochement » sur les liens, le menu, la mention « REGLEMENT ATTENDU » et le libellé « PRLV FOURNISSEUR » de la facture 8841.
