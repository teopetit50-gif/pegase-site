# Film 2, « Gardez votre logiciel. » : le texte

Écrit le 23/12/2026 avec `IDEES.md`. L'ancien sujet (« Tout au même endroit ») est dans `2-tout-au-meme-endroit.md`.

## La phrase que le spectateur répétera

« On garde notre logiciel, et Omega fait le travail à côté. »

## Trois ouvertures

**A. Le logiciel qui a un âge (gardée)**
Ce logiciel a quatorze ans. / Alice le connaît par cœur. / Gardez-le.

**B. La réunion**
Lundi, on change de logiciel. / Plus personne ne parle. / Et si on le gardait ?

**C. Les touches**
F4, Entrée, F9. / Alice saisit une facture sans regarder. / N'y touchez pas.

Pourquoi A : on s'attend à « il est temps d'en changer », et on entend le contraire en deux mots, à 5 secondes. Le détail exact est petit (quatorze ans), et il donne la chute : « Il en aura quinze. » B demande de montrer une salle et des gens. C est plus fine, mais elle vante la saisie, que le film enlève ensuite.

## Le film, phrase par phrase (tel qu'il est rendu)

| N° | À | Durée | La phrase | Ce qu'on voit |
|---|---|---|---|---|
| 1 | 0,0 s | 2,6 s | Ce logiciel a quatorze ans. | Le logiciel d'Alice, dessiné : gris, dense, aligné, sans marque. Il est à gauche et n'en bougera plus. La phrase occupe la place libre, à droite. |
| 2 | 2,6 s | 2,8 s | Alice le connaît par cœur. | Le curseur va droit au menu « Achats », puis à « Saisir une facture ». Une ligne vide s'ouvre en haut du journal. |
| 3 | 5,4 s | 2,4 s | Gardez-le. | Rien ne bouge. Seule la phrase change. |
| 4 | 7,8 s | 3,2 s | Omega s'installe à côté. | Un petit onglet se pose sur le bord droit du logiciel. La fenêtre d'Omega en sort comme un tiroir, entière, et se pose à la place de la phrase. |
| 5 | 11,0 s | 2,4 s | Une facture arrive. | Le courriel de Papeteries Dumas se pose sur la fenêtre d'Omega, avec sa facture jointe. |
| 6 | 13,4 s | 2,8 s | D'habitude, Alice la recopie. | La vue s'approche de la ligne vide. Le trait clignote dans la première case. |
| 7 | 16,2 s | 2,8 s | Omega la lit. | La vue passe sur Omega. Le courriel se resserre en « Extrait de la facture », les cinq valeurs arrivent, « Lire la facture reçue » se coche. |
| 8 | 19,0 s | 3,0 s | Il la compare à la commande. | La commande sort du logiciel d'Alice et se pose à côté de l'extrait. Deux bandes relient BC-0418 et 1 284,00 €. « Rapprocher la commande » se coche. |
| 9 | 22,0 s | 2,5 s | Puis il attend Alice. | Le bandeau s'ouvre : « Confirmer le contrôle ». Plus rien ne bouge. |
| 10 | 24,5 s | 2,5 s | Alice confirme. | Un clic. Les étapes qui restent se cochent. |
| 11 | 27,0 s | 3,2 s | La facture est dans son logiciel. | Même vue qu'à la phrase 6. La ligne vide se remplit de gauche à droite, et rien d'autre ne bouge. |
| 12 | 30,2 s | 2,7 s | Personne ne l'a recopiée. | La vue large : le logiciel et Omega, côte à côte. |
| 13 | 32,9 s | 3,2 s | Demain, Alice ouvrira le même. | Omega rentre dans son onglet, qui reste. Le logiciel est seul, comme à la première image, avec une ligne de plus. |
| 14 | 36,1 s | 2,2 s | Il a quatorze ans. | La même image. |
| 15 | 38,3 s | 2,8 s | Il en aura quinze. | La phrase d'avant passe au gris. La musique est coupée : près de deux secondes de silence. |
| 16 | 41,1 s | 3,1 s | Omega. Gardez votre logiciel. | Le signe, puis la phrase. |
| 17 | 44,2 s | 2,4 s | Réservez votre appel offert sur omegaai.fr. | L'adresse. |

46,6 secondes. Le texte a été relu et validé par la session qui coordonne ; ses retouches sont faites (la fenêtre d'Omega arrive entière et se pose avant tout gros plan, la ligne se remplit seule, Omega se range dans un onglet au lieu de disparaître).

L'ouverture et la chute, lues l'une après l'autre : « Ce logiciel a quatorze ans. Gardez-le. Il en aura quinze. »

## La mise en scène

- Un seul décor. Trois vues : large, la ligne du logiciel, la fenêtre d'Omega. Entre deux trajets, la caméra ne bouge pas.
- Dans toutes les vues larges, du début à la fin, le logiciel est exactement à la même place : c'est ce que l'exemple `acote` apprend.
- La fenêtre d'Omega est celle de la page d'accueil, photographiée dans huit états (`outils/ecrans.cjs`, fonction `saisie`). Trois textes y sont posés pour l'histoire : le titre d'attente « En attente d'une facture », la phrase « Lu dans la pièce jointe du courriel de Papeteries Dumas. », et la ligne « Montant TTC » à la place de « Confiance ».
- Dessinés : le logiciel d'Alice, la commande, le courriel, l'onglet.
- « Quatorze ans » se vérifie à l'image : en bas à droite du logiciel, « Version 4.2 - 2012 ».
- Compression : une seule passe depuis les images, au réglage de `REGLES.md`, plus une image clé forcée au début de chaque mouvement (`-force_key_frames`, `scenecut=0`, `keyint=900`). Sans elles, une image clé tombe au milieu d'un plan posé et l'écran bat : le pire écart de `battement.py` passe de 49 à 19, la médiane de 10 à 4.
- Le code : `kit/src/videos/garder/`. Les plans posés : `outils/repos-garder.json`. Le son : `outils/son-garder.json`.

## D'où vient chaque fait

- « Omega s'installe à côté de votre logiciel de gestion » : `/garder-ou-remplacer`.
- « Même un logiciel ancien se raccorde, par ses exports. » : `/garder-ou-remplacer`. C'est ce qui permet les quatorze ans.
- « Omega commence en lecture seule. L'écriture ne s'ouvre que là où vous l'autorisez, outil par outil. » : `/integrations`. La phrase 11 montre donc un logiciel où l'écriture a été ouverte. Le film ne dit nulle part que c'est le cas dès le premier jour.
- « Rien n'est écrit ni envoyé avant votre vérification. » : `/integrations`. C'est l'ordre des phrases 9, 10 et 11.
- « Sans ressaisie » : fiche d'un logiciel de comptabilité, `/integrations`. C'est la phrase 12.
- Papeteries Dumas, BC-0418, « Confirmer le contrôle » : la fenêtre de l'accueil.

## Ce que j'ai laissé de côté

- « Et si un jour vous voulez le remplacer, vos données suivent. » C'est vrai, mais c'est une deuxième idée, et elle casse la chute : on vient de dire « gardez-le ». Si on y tient, trois mots suffisent après la 15 : « Si vous voulez. »
- « 96 outils branchés » : un grand nombre, moins parlant qu'un seul vieux logiciel.
- « Changer de logiciel, personne n'en a envie. » : une généralité. Alice et ses quatorze ans disent la même chose avec quelqu'un.
