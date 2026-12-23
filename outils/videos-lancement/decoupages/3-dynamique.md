# Film 3 · « Votre équipe est prête. » · version 2, selon le § 0 des règles

23/12/2026 au soir. Remplace le montage de `3-equipe-prete.md` (51,7 s, phrases seules, 47 % de mouvement). Même idée, même histoire. Durée du brouillon : 42,5 s.

**Le principe.** Une seule carte, large de 900, tient sa place presque tout le film et change de contenu : l'installation, le vieux logiciel, puis les vraies fenêtres de l'accueil. À droite, dès le premier clic, une simple étiquette de texte, « Envois fermés », retient ce que l'équipe valide : ni interrupteur, ni écran d'Omega inventé. Trois petites cartes s'empilent dessous. Quand l'étiquette passe à « Envois ouverts », elles partent.

La page « Formation » et les vidéos ne se montrent pas : aucune vidéo n'est tournée. La phrase « Il reçoit les vidéos de son métier » est retirée.

| # | De | À | La phrase, en haut | L'objet, dessous, en même temps | Ce qui travaille | Comment il devient le suivant |
|---|---|---|---|---|---|---|
| 1 | 0,0 | 2,6 | Votre nouveau logiciel est installé. | Une fenêtre d'installation grise, sans marque | la barre se remplit, le pourcentage défile, trois lignes se cochent | la carte garde sa place, ses lignes glissent, un message s'y ouvre |
| 2 | 2,6 | 6,1 | Rémi n'ose pas cliquer. | Le vieux logiciel, gris : une réponse à Anne-Marie Roux et son bouton « Envoyer la réponse » | la réponse se tape ; la flèche monte vers le bouton, s'arrête avant, repart | la carte se vide, rétrécit et devient le champ où Rémi écrit |
| 3 | 6,1 | 8,1 | (aucune) la question est dans le champ : « Et si ça part chez le client ? » | Le champ, avec les initiales de Rémi | la question se tape | le champ se referme en rond, le rond prend le signe d'Omega |
| 4 | 8,1 | 10,7 | Chez Omega, on commence par Rémi. | Le rond s'ouvre et devient la fenêtre « Demande client » | la fenêtre s'ouvre, l'étiquette « Rémi Lambert, commercial » sort à droite | la fenêtre reste |
| 5 | 10,7 | 13,3 | Il s'entraîne sur vos vrais dossiers. | La même fenêtre, entière | le créneau se pose dans l'agenda, la réponse s'écrit ligne à ligne | on plonge sur le bouton |
| 6 | 13,3 | 14,8 | Il clique. | Très gros plan : « Valider la réponse » | la flèche arrive, clic, « Réponse validée » | on ressort : la fenêtre se range à gauche |
| 7 | 14,8 | 18,3 | Rien ne part. (le silence du film, de 16,4 à 18,3) | À droite de la fenêtre, l'étiquette « Envois fermés » | la réponse sort du bouton en petite carte et s'arrête sous l'étiquette ; son rond d'attente tourne | la fenêtre reste |
| 8 | 18,3 | 22,5 | Il se trompe ? / Il recommence. | La même fenêtre, puis la réponse de près | clic sur « Proposer d'autres dates », le créneau passe de lundi à jeudi, la date s'efface et se réécrit, deuxième clic | la carte garde sa place et change de contenu |
| 9 | 22,5 | 25,7 | Alice s'entraîne aussi. | La facture Papeteries Dumas, entière puis de près | clic, trois étapes se cochent l'une après l'autre ; une deuxième petite carte s'empile | même passage |
| 10 | 25,7 | 28,8 | Paul aussi. | Les paiements à venir du groupe, de près puis en entier | clic, trois lignes passent à « Prête à payer » ; la troisième petite carte s'empile | les trois petites cartes grandissent et prennent toute la largeur |
| 11 | 28,8 | 30,9 | Ils sont prêts. | Trois cartes : Rémi, Alice, Paul, avec leur métier ; l'étiquette dessous | trois coches, l'une après l'autre | on plonge sur l'étiquette |
| 12 | 30,9 | 32,5 | Nous ouvrons les envois. | L'étiquette, en grand | clic, le mot « fermés » roule et devient « ouverts » | on ressort sur les trois lignes retenues |
| 13 | 32,5 | 34,3 | Cette fois, ça part. | Les trois lignes, l'étiquette dessous | une flèche s'allume sur chaque ligne, elles sortent à droite l'une après l'autre | l'étiquette devient la réponse de la cliente |
| 14 | 34,3 | 36,2 | (aucune) la réponse est dans le champ : « Parfait, à jeudi. Merci, Rémi. » | Le même champ qu'au début, avec les initiales d'Anne-Marie Roux | la réponse se tape | le champ se referme en rond, le rond prend le signe d'Omega |
| 15 | 36,2 | 39,3 | On ouvre quand votre équipe est prête. | Le logo Omega | le nom s'écrit, la phrase arrive | la phrase devient l'appel |
| 16 | 39,3 | 42,5 | Réservez votre appel offert sur omegaai.fr. | La fin commune | la flèche vient cliquer sur « appel offert » |  |

L'ouverture et la chute : « Rémi n'ose pas cliquer. Et si ça part chez le client ? » / « Nous ouvrons les envois. Cette fois, ça part. »

## Les faits, tous publiés sur `/formation`

- « s'entraîne sur vos vrais dossiers », « tant que les envois sont fermés, rien ne part chez vos clients » ; « Nous ouvrons les envois. Quand votre équipe est prête. »
- Rémi Lambert, commercial ; Alice Morel, comptable ; Paul Girard, dirigeant.
- Un commercial répond à un mail préparé ; une comptable valide une facture fournisseur ; un dirigeant valide un paiement.

## Les fenêtres (`outils/ecrans.cjs equipe`)

Photographiées dans la page d'accueil, chaque état à part : la demande de Rémi sans texte (`eq-0`), avec lundi (`eq-a`), avec jeudi (`eq-b`) ; les paiements de Paul, de zéro à trois validés (`eq-g0` à `eq-g3`). La facture d'Alice est celle du kit (`facture-*`).

La réponse « Parfait, à jeudi. Merci, Rémi. » est celle d'un personnage de démonstration, pas un avis de client.

## Les mesures du brouillon

`rythme.py`, silence déclaré de 16,4 à 18,3 s : bouge 86 %, arrêt le plus long 0,7 s, 3,5 grands mouvements toutes les 10 s, cadre occupé 62 %, page vide 0,2 s, durée 42,5 s. `repos.py outils/repos-prete.json` : tout est immobile. `sauts.py` : aucune image isolée ; un seul saut, voulu, quand « Valider » devient « Validée » au clic.
