# Film 3 · « Votre équipe est prête. » · le texte et le découpage du film

**Remplacé le 23/12 au soir par la version dynamique : `3-dynamique.md`.** Gardé pour mémoire.

23/12/2026. Texte relu et retouché par la session qui coordonne, puis monté : 51,7 s. Code : `kit/src/videos/prete/`, composition `Prete`. Son : `outils/son-prete.json`. Arrêts contrôlés : `outils/repos-prete.json`. Remplace l'histoire de `3.md` (version 2, finie, gardée pour mémoire).

## La phrase que le spectateur répétera

**« Chez Omega, rien ne part tant que votre équipe n'est pas prête. »**

## Trois ouvertures

1. **« Votre nouveau logiciel est installé. / Rémi n'ose pas cliquer. »** Gardée.
2. « Vendredi, tout le monde suit la formation. / Lundi, tout le monde a oublié. »
3. « Derrière ce bouton, il y a 214 clients. / Rémi n'ose pas cliquer. »

Pourquoi la première : une personne, un moment, un seul objet à l'image, le bouton. La peur est exacte (« et si ça part ? ») et Omega y répond par un fait, pas par une promesse. Surtout, elle appelle sa fin : à la dernière minute, Rémi clique.
La deuxième fait sourire, mais elle accuse l'équipe, et la réponse « des vidéos » n'étonne personne. La troisième a le nombre exact (214 clients, publié sur `/formation`), mais c'est celui d'une entreprise d'exemple : le spectateur se dit que ce n'est pas lui.

## Le film

Un seul objet revient trois fois, au même endroit et à la même taille : **un bouton**. Gris la première fois, puis celui d'Omega, « Valider la réponse ». Rémi n'ose pas. Rémi clique, rien ne part. Rémi clique, ça part.

| # | De | À | La phrase | Ce qu'on voit |
|---|---|---|---|---|
| 1 | 0,0 | 2,1 | Votre nouveau logiciel est installé. | La phrase seule. |
| 2 | 2,1 | 6,3 | Rémi n'ose pas cliquer. | La phrase, puis un bouton gris, sans rien autour : ce n'est pas encore le logiciel d'Omega. La flèche arrive, s'arrête juste avant, repart. Une seule hésitation. |
| 3 | 6,3 | 8,3 | « Et si ça part chez le client ? » | La phrase seule, entre guillemets. |
| 4 | 8,3 | 10,3 | Chez Omega, on commence par Rémi. | La phrase seule. L'orange apparaît ici pour la première fois, sur « Omega ». |
| 5 | 10,3 | 15,5 | Il reçoit les vidéos de son métier. | Cinq étiquettes ; une seule se remplit : Commercial. Une seule carte vidéo, « Répondre à un mail préparé », qui se lance. |
| 6 | 15,5 | 20,3 | Il s'entraîne sur vos vrais dossiers. | La fenêtre « Demande client » de l'accueil, entière, avec la réponse rédigée. Puis son bouton reste seul, au cadrage du plan 2. |
| 7 | 20,3 | 23,3 | Il clique. | Le vrai bouton, même place, même taille. La flèche va jusqu'au bout : « Réponse validée ». La musique s'arrête sur le clic. |
| 8 | 23,3 | 27,5 | Rien ne part. | Dans le silence, quatre secondes. La phrase seule, puis la mention du site à côté du bouton : « Envois fermés : rien ne part. » |
| 9 | 27,5 | 30,2 | Il a le droit de se tromper. | La phrase seule, puis une demi-seconde de page blanche. |
| 10 | 30,7 | 32,3 | Rémi est prêt. | La phrase seule. |
| 11 | 32,3 | 36,1 | Nous ouvrons les envois. | Le réglage « Envois », de « Fermés » à « Ouverts ». |
| 12 | 36,1 | 39,1 | Rémi clique. | Le bouton, troisième fois, même cadrage, sans hésiter : « Réponse envoyée ». |
| 13 | 39,1 | 41,1 | Cette fois, la réponse part. | La phrase seule. |
| 14 | 41,1 | 45,5 | Un logiciel s'installe. Une équipe se prépare. | Les deux phrases, puis les cinq étiquettes, remplies d'un même mouvement. |
| 15 | 45,5 | 48,7 | On ouvre quand votre équipe est prête. | À côté du logo Omega. |
| 16 | 48,7 | 51,7 | Réservez votre appel offert sur omegaai.fr. | La même fin que les autres films. |

L'ouverture et la chute, lues à la suite : « Votre nouveau logiciel est installé. Rémi n'ose pas cliquer. » / « Rémi clique. Cette fois, la réponse part. Un logiciel s'installe. Une équipe se prépare. »

## D'où vient chaque fait

| Ce que dit le film | Où c'est écrit |
|---|---|
| Chacun reçoit les vidéos de son métier | `/formation` : « Celles de son rôle, et rien d'autre. » |
| Rémi, commercial ; le titre de la vidéo | `/formation` : Rémi Lambert, Commercial ; vidéos du commercial |
| Il s'entraîne sur vos vrais dossiers | `/formation` : « Votre équipe s'entraîne, sans risque. Sur vos vrais dossiers » |
| Il clique, rien ne part | `/formation` : « Envois fermés : rien ne part. » ; `docs/formation/SCRIPTS.md`, le mode essai |
| Nous ouvrons les envois | `/formation`, étape 5 : « Quand votre équipe est prête. » |
| La fenêtre « Demande client » | page d'accueil, photographiée par `outils/ecrans.cjs` (`essai`) ; la signature « Rémi Lambert » et la mention « Envois fermés » y sont posées d'après `/formation` |

## La mise en scène

Étudiée sur `classe` et `explique` (`recherche/exemples-blancs.md`), refaite sans en reprendre un fichier : page blanche ; une phrase tapée au centre, seule ; puis un objet, seul, au même endroit. Jamais les deux ensemble, sauf le titre sous la carte vidéo. Rien ne bouge une fois posé.

## Laissé de côté

- **Le nouvel arrivant qui se forme seul** : vrai et publié, mais c'est une deuxième idée. Il prendrait la place de la chute.
- **La visio par rôle** : possible entre 9 et 10, « Ce qui bloque, nous le revoyons avec lui. », deux secondes et demie.
- La page « Formation » du logiciel, en préparation. La vidéo sur les relances. Toute durée de vidéo.

## À trancher par Teo

**Aucune vidéo de formation n'est tournée**, d'après `docs/formation/SCRIPTS.md` (« 98 scripts écrits, 0 tournées », 12/12) et `components/formation/textes.ts` (21/12). Le film dit « Il reçoit les vidéos de son métier », comme le site. À ne diffuser qu'une fois les premières vidéos prêtes.
