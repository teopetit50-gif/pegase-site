# Film 10, « Il a votre mot de passe. » · le texte seul

Version 1, à relire. Aucune image n'est faite.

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

| # | La phrase | Ce qu'on voit | Durée |
|---|---|---|---|
| 1 | Votre comptable se connecte. | Le champ « Mot de passe » en très gros plan, il sort du cadre des deux côtés. Les points se tapent un à un. | 3,0 s |
| 2 | Il est 3 h du matin. | La caméra recule : la carte de connexion entière, « Maya, comptable », et l'heure, 3 h 12. | 2,0 s |
| 3 | Elle dort. | Plus rien ne se tape. La carte seule, immobile. | 1,6 s |
| 4 | Quelqu'un a son mot de passe. | Un curseur entre et va jusqu'à « Continuer ». | 2,4 s |
| 5 | C'est le bon. | Il clique. La coche du mot de passe se pose. | 1,8 s |
| 6 | À chaque connexion, Omega demande un code. | La carte s'ouvre d'un cran : six cases vides, « Votre code ». | 3,2 s |
| 7 | Ce code, c'est elle qui l'a. | Gros plan sur les six cases. La première attend. Rien ne vient. | 2,6 s |
| 8 | Il n'entre pas. | Le curseur s'en va. Les cases restent vides. | 2,0 s |
| 9 | Et si on vole le téléphone de Hugo ? | La liste des accès : Maya, Hugo, Adam. Tous « Ouvert ». | 2,8 s |
| 10 | Vous nous prévenez. Nous fermons son accès. | La ligne de Hugo passe à « Coupé », en une image. | 3,2 s |
| 11 | Les autres restent ouverts. | Les deux autres lignes n'ont pas bougé. | 2,2 s |
| 12 | Vos données sont chiffrées : illisibles sans la clé. | Trois lignes, Clients, Factures, Banque : leurs lettres deviennent des signes. | 3,4 s |
| 13 | Elles sont à Paris, dans un espace à vous seul. | Les trois lignes se rangent dans une seule boîte, « Paris, France ». Autour, du vide. | 3,2 s |
| 14 | 8 h 30. Votre comptable se connecte. | Le même gros plan qu'au début. Les points, puis les six chiffres. | 3,6 s |
| 15 | C'est bien elle. | La fenêtre de l'accueil s'ouvre, entière : `fiche`. | 3,4 s |
| 16 | Un mot de passe volé ne suffit pas pour entrer. | Le logo, la phrase à côté. | 3,4 s |
| 17 | Réservez votre appel offert sur omegaai.fr. | L'adresse. | 2,8 s |

Total : 46,6 s.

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

- **« Le code est sur son téléphone. »** Le site n'écrit pas comment le code arrive. Le film dit seulement que c'est elle qui l'a.
- **« L'accès se coupe seul. »** Le site dit l'inverse : on prévient, et l'équipe le ferme.
- **« La tentative est notée au journal. »** Le site parle des actions et des décisions, pas des connexions refusées.

Rien ne dit qu'une attaque est impossible. Le faux RIB n'est pas cité : il appartient au film 6.

## La mise en scène, prise sur la vidéo exemple 3

Ce qu'on en garde : la phrase qui se tape, son dernier mot en couleur puis noir ; le champ géant qui sort du cadre (5 à 6,5 s) ; le recul jusqu'au bouton et le clic (7 à 7,5 s) ; tout qui se range autour d'un seul objet (30 à 31 s).
Ce qu'on change : fond blanc partout, une seule couleur, l'orange, aucun flou.
Ce qui le distingue du film modèle : pas de liste de tâches, pas de devis. Un seul objet, une carte de connexion, vu deux fois : la nuit, puis le matin.

**À prévoir :** dans la fenêtre `fiche`, le compte affiché en bas à gauche est « Alice Morel ». Il faut y écrire « Maya, comptable » dans la vraie page avant la photo (`outils/ecrans.cjs`), sinon la chute est fausse.
