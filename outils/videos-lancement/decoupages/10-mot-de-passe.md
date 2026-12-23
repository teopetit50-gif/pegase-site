# Film 10, « Il a votre mot de passe. »

Version 3 : texte validé, film réalisé. Composition `Passe` (`kit/src/videos/passe/`), 45,1 s, 1920 × 1080, 60 images par seconde.
Son : `outils/son-10-passe.json`. Repos vérifiés : `outils/repos-10-passe.json`. Fenêtre : `fiche-maya`.

**La phrase que le spectateur répète à son associé :** « Chez Omega, un mot de passe volé ne suffit pas pour entrer. »
La phrase est celle du site ; seul « Chez Omega » est ajouté.

## Trois ouvertures

| | Le texte | Verdict |
|---|---|---|
| **A** | Votre comptable se connecte. / Il est 3 h du matin. / Elle dort. | **gardée** |
| B | Quelqu'un tape votre mot de passe. / Ce n'est pas vous. | bonne surprise, mais on ne voit ni qui, ni quand, ni ce qu'on risque |
| C | Un mot de passe, ça se vole. / Le vôtre aussi. | une généralité, et une menace |

**Pourquoi A.** Une personne, une heure, un geste. La première phrase est banale, la troisième la retourne, avant six secondes. Le dirigeant pense tout de suite à la banque et aux comptes, sans qu'on le dise. Et la fin peut rejouer la même phrase : c'est elle qui ferme le film.

## Le film

Un seul objet, au centre, du début à la fin : la carte de connexion. C'est son contenu qui change.

| # | De | La phrase | Ce qu'on voit |
|---|---|---|---|
| 1 | 0,1 s | Votre comptable se connecte. | La phrase se tape en grand, lettre à lettre. Puis chaque lettre devient un point : la phrase était dans le champ « Mot de passe ». La vue recule, la carte se forme autour. |
| 2 | 3,2 s | Il est 3 h du matin. | La carte entière : « Maya, comptable », 3 h 12, bouton gris. |
| 3 | 5,1 s | Elle dort. | Plus rien. Puis trois touches se tapent toutes seules, et le bouton s'allume. |
| 4 | 7,6 s | Quelqu'un a son mot de passe. | Un curseur entre. |
| 5 | 10,0 s | C'est le bon. | Il clique. La carte se vide : « Votre code », six cases. Le bouton redevient gris. |
| 6 | 11,7 s | À chaque connexion, Omega demande un code. | Le curseur va sur la première case. |
| 7 | 15,0 s | Ce code, c'est elle qui l'a. | La carte s'approche. Six cases vides, bouton gris, plus aucun son pendant 3,7 s. |
| 8 | 18,7 s | Il n'entre pas. | Le son revient d'un coup. Le curseur s'en va. La carte reste seule. |
| 9 | 21,4 s | Et si on vole le téléphone de Hugo ? | La même carte grandit : cinq noms, tous « Ouvert ». |
| 10 | 24,5 s | Vous nous prévenez. | Rien ne bouge. |
| 11 | 26,3 s | Nous fermons son accès. | La ligne de Hugo passe à « Coupé », en une image. |
| 12 | 28,5 s | Les autres restent ouverts. | Les autres lignes n'ont pas bougé. |
| 13 | 30,6 s | 8 h 30. Votre comptable se connecte. | Les mêmes gestes qu'au début, puis les six chiffres. Au sixième, le bouton s'allume enfin. Aucun curseur : le curseur, c'était l'autre. |
| 14 | 36,1 s | C'est bien elle. | La fenêtre de l'accueil, entière, ouverte au nom de Maya, comptable. |
| 15 | 39,6 s | Un mot de passe volé ne suffit pas pour entrer. | Le logo, la phrase à côté. |
| 16 | 42,7 s | Réservez votre appel offert sur omegaai.fr. | L'adresse. |

## Deux phrases gardées pour un autre film

Elles sont justes et sourcées, mais elles ouvraient un second sujet.

| La phrase | L'image prévue |
|---|---|
| Vos données sont chiffrées : illisibles sans la clé. | Trois lignes, Clients, Factures, Banque : leurs lettres deviennent des signes. |
| Elles sont à Paris, dans un espace à vous seul. | Les trois lignes se rangent dans une seule boîte, « Paris, France ». |

**L'ouverture et la chute, lues à la suite :** « Votre comptable se connecte. Il est 3 h du matin. Elle dort. » puis « 8 h 30. Votre comptable se connecte. C'est bien elle. »

## Chaque fait et sa source

| Ce que dit le film | Ce que le site écrit | Page |
|---|---|---|
| À chaque connexion, un code | « Voici ce qui se passe à chaque connexion, pour chaque personne de votre équipe. » « La double authentification est obligatoire pour tous. » | `/cybersecurite` |
| Un mot de passe volé ne suffit pas | « Un mot de passe volé ne suffit pas pour entrer. » | `/cybersecurite` |
| Vous nous prévenez, nous fermons son accès | « Un téléphone volé, un mot de passe partagé ? Prévenez-nous, nous fermons l'accès. » | `/cybersecurite` |
| Les autres restent ouverts | « Accès de Hugo coupé. Les autres comptes restent ouverts. » | `/cybersecurite` |
| Illisibles sans la clé | « Pendant les échanges comme dans la base. Sans la clé, elles sont illisibles. » | `/cybersecurite` |
| À Paris, un espace à vous seul | « Vos données sont stockées à Paris, en France. » « Votre espace est à vous seul. » | `/vos-donnees`, `/cybersecurite` |

## Trois choses volontairement absentes

- **« Le code est sur son téléphone. »** Le site n'écrit pas comment le code arrive. Le film dit seulement que l'intrus ne l'a pas.
- **« L'accès se coupe seul. »** Le site dit l'inverse : on prévient, et l'équipe le ferme.
- **« La tentative est notée au journal. »** Le site parle des actions et des décisions, pas des connexions refusées.

Rien ne dit qu'une attaque est impossible. Le faux RIB n'est pas cité : il appartient au film 6.

## La mise en scène

**Vidéo suivie : `passeport`, de 1,2 à 12,6 s** (`recherche/exemples-blancs.md`, branche `claude/omega-recherche-reels`). Une seule carte blanche, au centre, du début à la fin : c'est elle qui change de contenu.
**Le fil, c'est le bouton.** Il s'allume au mot de passe. Il reste gris au code. Il s'allume le matin, quand c'est elle. On comprend le film sans lire.
Pour les points : `coffre`, 3,0 à 3,8 s (des points noirs, rien d'autre). De l'exemple 3, on garde seulement la phrase qui se tape.
Fond blanc partout, une seule couleur, l'orange, aucun flou de mouvement. On reprend l'idée, aucun fichier.
Ce qui le distingue du film modèle : pas de liste de tâches, pas de devis, un seul objet vu deux fois, la nuit puis le matin.

**La fenêtre finale** est la vraie fiche de l'accueil. Le compte affiché en bas à gauche y est « Maya, Comptable » : c'est écrit dans la page avant la photo (`outils/ecrans.cjs`, fonction `maya`).

## Ce qui diffère de l'exemple

- L'exemple tape une question puis l'envoie. Ici la phrase tapée devient elle-même le mot de passe.
- Dans l'exemple, le curseur est celui de l'utilisateur. Ici, c'est l'intrus, et il repart.
- La carte est blanche en entier : ni en-tête de couleur, ni photo, ni emblème.
