# Qui copie quelle vidéo (23/12)

> **Mise à jour du 23/12 au soir.** Teo veut tout sur fond blanc et les écrans d'Omega viennent de `kit/public/ecrans` (`REGLES.md` version 2). Ce qui parle ici de fond noir ou d'anciens écrans ne vaut plus. Les dix films ont aussi changé de sujet (`../IDEES.md`) : le tableau ci-dessous garde les anciens numéros. L'exemple de chaque nouvelle idée : `exemples-blancs.md`.

Teo, le 23/12, devant les quinze films de `exemples-2.md` : « ok jaime les 15 si ya des sous session […] ou ils cree encore leurs propre video donne leurs des videros a copier ». Et sa règle, le même jour : la vidéo d'exemple se copie **1:1, plan par plan** ; seule une scène qui ne montre pas ce que nous avons à montrer se redessine, avec un vrai écran d'Omega.

Une vidéo par film, prise **en longs morceaux continus**, pas un geste ici et un geste là.

| Film | Vidéo à copier | Pourquoi |
|---|---|---|
| 1 | Spark, inchangé | refait par la session qui coordonne |
| 2 | Holo, inchangé | la planche la suit déjà plan par plan |
| 3 | playbook, exemple 2, inchangé | fini |
| 4 | Evey, inchangé | la planche la suit déjà plan par plan |
| **5** | **acme**, et **`zerodrift` 67,0 à 83,2** pour tout le milieu | dix plans sur dix-sept ne viennent pas d'acme |
| 6 | T0, inchangé | fini |
| **7** | **`perplexity`**, 0 à 32,3 puis 76,5 à 93,0 | n'avait plus de vidéo : Teo a refusé la sienne |
| **8** | **`mercury`**, en entier | n'avait plus de vidéo : Teo a refusé la sienne |
| **9** | **`stripe`**, en entier | n'avait plus de vidéo : éliminée au tri |
| **10** | playbook, exemple 3, **sans rien y insérer** | neuf plans venus d'ailleurs coupent son rythme |

`bash outils/exemples.sh <dossier hors dépôt> perplexity mercury stripe zerodrift` les télécharge ; `mercury:14.6-19` montre un passage de près.

**Lire les tableaux.** Les secondes sont celles de la vidéo d'exemple, relevées sur des planches d'une image toutes les 0,1 à 0,5 s : à l'image près pour les coupes, à 0,3 s près pour le reste. À remesurer avant de coder. « Chez nous » est une proposition de contenu ; ce qui ne change pas, c'est la colonne « Chez elle ». Les mots définitifs suivent `REGLES.md`, les chiffres sont ceux déjà publiés sur le site.

## Film 7 · Demandez. → `perplexity` (48,8 s sur 94, 16:9, fond crème)

Fond crème uni du début à la fin, presque rien à l'écran, beaucoup de vide. Le plus clair et le plus posé des quinze. On saute 32,3 à 76,5 : deux autres démonstrations qui redisent la première, dont une avec une personne filmée.

| De · à | Chez elle | Chez nous |
|---|---|---|
| 0 · 1,9 | un petit mot, le nom dessous, découvert de gauche à droite | « Voici » / « Omega » |
| 1,9 · 4,4 | une bascule à deux choix, 75 % de large ; le curseur clique vers 3,2, le fond blanc glisse ; elle recule et monte | « Chercher » → « Demander » |
| 4,4 · 12,3 | le champ arrive dessous, la question se tape, une pièce s'y joint à 6,5, la carte rapetisse à mesure que le texte s'allonge ; le curseur va au bouton rond | « Où en est la commande de Lemaire SAS ? », la pièce : BL-0871. **La nôtre est plus courte : raccourcir la frappe, pas la ralentir** |
| 12,3 · 13,8 | deux mots seuls, du gris au noir ; ils rapetissent et montent | « Omega cherche » |
| 13,8 · 17,9 | les étapes arrivent une à une, le premier mot en couleur, une petite étiquette au bout ; puis tout défile de plus en plus vite, flou | le bon, le stock des deux dépôts, la facture, le paiement |
| 17,9 · 24,5 | le calme : la réponse s'écrit mot à mot, puis un tableau court, puis ça défile | la réponse en une phrase, trois lignes de tableau |
| 24,5 · 27,0 | une phrase, une seule pièce dessous, le curseur clique | « Voici son dossier. » et la pièce |
| 27,0 · 32,3 | la phrase se floute, le document s'ouvre devant ; la caméra entre dedans, glisse à droite, descend ; il se referme | **scène à redessiner : le vrai dossier client d'Omega**, même caméra, une ligne surlignée |
| 76,5 · 85,2 | à droite deux mots : le premier reste, cinq seconds mots se succèdent ; à gauche une colonne d'écrans avance d'un cran à chaque mot | « Omega lit », « répond », « prépare », « range », « prévient » ; **cinq vrais écrans d'Omega** |
| 85,3 · 88,0 | le premier mot seul, puis le second se pose | « Omega travaille. » |
| 88,0 · 93,0 | un petit signe, il se replie (89,6) et devient le symbole ; le nom sort du flou de gauche à droite | le symbole, « Omega », puis « Demandez. » et omegaai.fr |

**Le raccord 32,3 → 76,5 n'existe pas dans l'exemple** : il est à fabriquer. Le plus proche de lui : le document se referme, un instant de crème vide, la colonne arrive.

## Film 8 · Le plan s'agrandit → `mercury` (36,9 s, 16:9, bleu nuit)

Un logiciel de gestion présenté par lui-même : le plus proche de nous. À prendre en entier, sans rien sauter. Ce qui le tient : **chaque écran sort du précédent** (le bouton devient l'onglet, la ligne devient le tableau, le petit bouton devient la fenêtre). Trois coupes seulement : 2,93, 8,67 et 28,20.

| De · à | Chez elle | Chez nous |
|---|---|---|
| 0 · 2,9 | deux lignes de texte, la seconde monte du flou 0,6 s après ; une matière en points monte du bas et du haut | « Votre entreprise grandit. / Votre système doit suivre. » |
| 2,9 · 4,9 | très près d'une carte penchée : un grand nombre, une courbe qui se trace ; la matière redescend, la caméra recule | les ventes du mois, 128 400 € |
| 5,0 · 8,7 | phrase à gauche ; à droite une file de cartes se tasse en une ; des lames s'allument depuis son centre (6,5 à 7,2) ; la main arrive et clique à 8,4 | « Un seul logiciel. / Il grandit avec vous. » ; cinq écrans d'Omega qui n'en font plus qu'un |
| 8,7 · 10,0 | deux mots, le second est un bouton, la main est dessus | « Voici » [Omega] |
| 10,0 · 12,0 | le premier mot s'efface, **le bouton devient l'onglet du logiciel** ; la caméra recule, l'écran se construit autour ; les nombres roulent | **scène à redessiner : le vrai tableau de bord d'Omega**, construit dans le même ordre |
| 12,0 · 14,5 | l'écran entier, posé ; la main descend la liste de gauche et choisit | la main descend notre liste et choisit « Stock » |
| 14,6 · 17,5 | **une seule ligne au milieu du vide** ; son libellé change trois fois (16,1, 16,7, 17,3) | « Omega range », puis Ventes, Achats, Stock |
| 17,6 · 19,0 | la caméra recule : c'était une case d'un tableau, elle reste blanche, le reste est gris | la même ligne, dans notre tableau |
| 19,1 · 20,7 | les cases du haut se cochent une à une, de gauche à droite | Ventes, Achats, Stock, Banque, Comptabilité se cochent |
| 20,9 · 22,3 | un nombre roule jusqu'à 0,00, une étiquette naît à côté | l'écart entre les deux dépôts roule jusqu'à 0 ; « À jour » |
| 22,3 · 24,2 | la caméra file vers un petit bouton en bas à droite ; clic à 23,9 | idem |
| 24,3 · 28,2 | **le bouton devient une fenêtre** ; la question se tape, monte, les lignes de la réponse tombent dessous | « Montrez-moi le stock des deux dépôts. » et trois lignes |
| 28,2 · 31,6 | la même phrase, six derniers mots se succèdent, un toutes les 0,5 s | « Un seul système pour vos ventes », achats, stocks, comptes… |
| 31,7 · 36,9 | le nom et le bouton, puis le symbole et le nom | « Omega », omegaai.fr. Deux temps, comme elle |

**Le tableau de bord de 10,0 à 14,5 garde sa liste à gauche**, comme l'exemple : ici, l'exemple passe avant `REGLES.md` (2.7), décision de la session qui coordonne. C'est la fenêtre décrite dans « Le vrai écran d'Omega », plus bas. L'écart qui roule (20,9) est aussi le geste donné au film 6 ; il est ici sur un stock, pas sur un compte.

## Film 9 · Il attend → `stripe` (28,0 s, **carré**, vert très sombre)

Quelqu'un demande, le système prépare, **puis il attend l'accord**. C'est le titre, pris à l'endroit : ce n'est plus le logiciel qui attend qu'on tape, c'est le travail fini qui attend votre oui. À prendre en entier. Cinq coupes : 5,67, 8,57, 17,73, 23,20 et 25,87. L'histoire tient avec des données publiées : la commande BC-0119 à Papeteries Dumas, 200 cartouches, 2 496,00 €.

| De · à | Chez elle | Chez nous |
|---|---|---|
| 0 · 2,2 | fond presque noir, trame de points ; une ligne se tape, la seconde sort du flou | « ❯ Préparez la commande / des cartouches. » |
| 2,3 · 5,6 | les étapes arrivent une à une, en gris, un mot en couleur chacune ; la dernière attend, ses points clignotent | stock lu, devis lu, fournisseur choisi, « En attente de votre accord… » |
| 5,7 · 8,5 | plein blanc : un objet, un titre, trois lignes qui arrivent l'une après l'autre, un seul bouton ; clic à 8,2, tout recule | « Omega prépare. Vous validez. », trois lignes, « Continuer ». **L'objet en relief : notre symbole** |
| 8,6 · 14,8 | la demande à droite, la réponse à gauche, un récapitulatif dont les lignes arrivent une à une ; **un trait de lumière en fait le tour** (11,2 à 11,8) ; la question ; « oui » à droite | « Il manque des cartouches. », « La commande est prête. », Quantité 200, Livraison jeudi, **Total 2 496,00 €**, « Je l'envoie ? », « Oui » |
| 14,8 · 17,7 | la conversation se floute et recule, un téléphone est à sa place ; l'avis monte à 15,5 et on attend deux secondes | « Commande à valider · Papeteries Dumas » |
| 17,7 · 20,2 | l'écran du téléphone devient une feuille blanche, au même endroit ; titre, lignes, deux boutons ; clic | **scène à redessiner : notre vraie fiche de validation**, « Refuser » et « Valider » |
| 20,2 · 23,2 | la feuille s'assombrit, un carré se pose au milieu, l'anneau tourne et devient une coche (22,2) | idem |
| 23,2 · 25,8 | l'ancienne feuille part vers le bas, floue ; le reçu est là, ses lignes arrivent une à une | « Papeteries Dumas », Commande BC-0119, État : envoyée, Validée par vous |
| 25,9 · 28,0 | un disque, il s'ouvre en pilule et découvre le nom | le symbole, « Omega », puis omegaai.fr |

**Du carré au 16:9** : garder les hauteurs (la feuille fait 79 % de la hauteur de l'image) et laisser le fond de points occuper les côtés. Ne rien élargir, ne rien ajouter sur les côtés.

## Film 5 · Réglé sur vous → acme, et `zerodrift` au milieu (environ 31 s)

acme n'a que du texte : à l'endroit où il faut montrer le logiciel, le film a inventé. `zerodrift` raconte exactement ce sujet, règles du métier puis règles de l'entreprise puis un interrupteur, **seize secondes d'affilée**.

| De · à | Chez elle | Chez nous |
|---|---|---|
| acme 0 · 10,8 | tout le début, jusqu'aux carrés qui mangent l'écran | les plans 3 à 7 de la planche, qui le suivent déjà. **Retirer les plans 1 et 2**, qui passaient devant |
| `zerodrift` 67,0 · 69,9 | deux lignes, la seconde en couleur ; un pan de couleur arrive de la droite et pousse l'ancien plan | « Les règles de votre métier. / Et les vôtres. » |
| 69,9 · 72,3 | une carte, 64,5 % de large, des étiquettes de métiers ; cinq se cochent une à une, en noir | nos métiers publiés |
| 72,3 · 74,5 | **la carte garde sa largeur, son contenu glisse, sa hauteur suit** (45 puis 64 %) : quatre documents, chacun passe à « appliqué » | Tarifs par client, Arrivages, Comptoir, Devis aux artisans |
| 74,5 · 77,4 | deux lignes, même place, même arrivée | « Un réglage. / Toute l'entreprise. » |
| 77,4 · 80,1 | la même carte : un interrupteur, puis un choix ; le curseur fait les deux clics (78,0 et 79,6) | « Omega pour le commerce de gros » |
| 80,1 · 83,2 | **même glissement dans la carte** ; cinq services s'allument un à un | Ventes, Achats, Stock, Banque, Comptabilité |
| acme 14,0 · 18,4 | une phrase courte sur la grille, l'aplat orange, le symbole géant | les plans 16 et 17 |

Les plans 8 à 15 de la planche laissent la place. Lettres et couleurs : celles d'acme partout, pour que le film reste un seul film. De `zerodrift` on prend les cadrages, l'ordre, les durées et les gestes.

## Film 10 · Du travail en moins → playbook, exemple 3, et rien d'autre (36,6 s)

La vidéo ne change pas, elle est bonne et la planche la suit bien. Mais neuf plans pris à `tables`, `ramp` et `northline` y sont insérés (3, 4, 5, 7, 8, 9, 10, 23 et 24). **Les retirer et reprendre ses durées exactes.** Un seul se garde, déplacé : la facture au total surligné (plan 8) va à la place de sa carte du monde, 22,0 à 24,0 s, où une ligne se surligne aussi et où une étiquette se pose à droite. Elle remplit le trou laissé par le plan 19.

## Le vrai écran d'Omega

Partout où un tableau dit « scène à redessiner » : partir de la fenêtre de l'extrait, `kit/src/videos/extrait/logiciel.tsx`, branche de la session qui coordonne, commit `61d487af`. Teo l'a vue le 23/12 : « Ok, c'est bien, mais les transitions sont pas encore aussi smooth. Et ce design-là, j'aime pas du tout. […] juste ça, pas le dashboard, hein, mais ce gros truc-là, ça fait un pavé, c'est moche. » Le tableau de bord reste ; le gros bandeau noir des chiffres est devenu cinq cases claires. Donc, dans tous les films : **pas de pavé sombre posé dans un écran clair**, et des passages aussi fluides que l'exemple.

## Ce qui ne change pas

- `REGLES.md` et l'ordre de fabrication : planche, brouillon, contrôle, relecture par la session qui coordonne. **Le rendu complet attend son feu vert.**
- Première étape pour chacun : une planche, l'image de l'exemple à gauche et la nôtre à droite, plan par plan. La planche avec les images de l'exemple reste hors du dépôt.
- Rien d'eux dans nos films : ni logo, ni nom, ni texte, ni son, ni fichier.
