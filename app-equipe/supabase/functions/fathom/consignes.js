// Construit par construire.mjs depuis la skill compte-rendu (~/.claude/skills/compte-rendu) : ne pas modifier à la main.
export const ECRIRE = `### 3. Écrire

Partir du squelette de \`references/format.md\` et lire ses consignes, carte par carte. Ce qui fait un bon compte rendu :

- **« L'essentiel » se lit en trente secondes** : qui était là, le verdict et sa raison, sa douleur principale, la décision prise, la prochaine étape et sa date.
- **Ses mots, pas les nôtres.** « Je découvre mes impayés quand le banquier m'appelle » vaut mieux que « problématique de recouvrement ».
- **Tous ses problèmes y sont, un par ligne, numérotés** (P1, P2…) et classés par ce qu'ils coûtent, avec le chiffre cité et d'où il vient. Depuis le 06/12/2026 (charte terrain), chaque ligne dit aussi si c'est un problème du patron ou un problème facile, et ce que son chiffre donne sur un an (en euros seulement s'il a donné un montant). C'est sur cette liste que l'équipe choisira les réponses à construire : un problème oublié ou fondu dans un autre n'aura pas de réponse à la R2. Sans chiffre : « non chiffré », et la question va dans « Ce qu'on ne sait toujours pas ».
- **Les trois noms et le budget** : « Qui décide » dit qui signe, qui porte le projet, qui peut freiner, et le budget. Un « non abordé » sur l'un d'eux met l'appel court en première ligne de « La suite ». Après une R2, la carte « Le test de l'envie » reprend les signes cochés dans la salle pendant la démo.
- **Chaque demande entendue est notée** (« est-ce que ça fait… ? »), avec ce qu'on a répondu. C'est la matière de la proposition et du sur-mesure.
- **Chaque phrase est prouvée.** Une citation ou un chiffre repris de la transcription porte son heure entre crochets : « … » [12:34], ou « **Factures** : 3 000 par an [13:05] ». L'app vérifie qu'on retrouve la phrase (ou le chiffre) à 90 secondes près : un repère introuvable ou décalé s'affiche en rouge ou en orange, et un clic ouvre la transcription à cette réplique. Ce qui vient des notes de la salle n'a pas de repère.
- **La suite est datée et nommée** : qui, quoi, pour quand, une ligne par action (« - **Teo** : préparer les réponses, avant jeudi 10 décembre » ; « - **Lui** : envoyer trois bons scannés, pour le 8/12 »). L'app en tire le plan d'action ; on peut aussi le donner à \`ranger_compte_rendu\` (\`plan\`). Après une R1, la suite est le choix des réponses, puis la R2 où on lui montre le produit. Après une R2, c'est le plan jusqu'à la signature, en cinq à huit lignes des deux côtés (\`references/format-r2.md\`) : la proposition y figure sans délai imposé, car Teo décide quand elle part.
- **Le verdict se justifie par ce qu'il a fait, pas par l'ambiance** : *chaud* quand celui qui décide a demandé la suite et qu'une date est posée ; *tiède* quand l'intérêt est là mais qu'un préalable manque (une démonstration, un associé, un budget, un concurrent à départager) ; *froid* quand aucune douleur n'a été exprimée ou qu'aucune suite n'est convenue. Sans élément pour trancher, le laisser vide et le dire. Quand le verdict est froid ou qu'une affaire se perd, le débrief dit ce qui s'est joué au début : la mauvaise personne, le mauvais problème, un message qui ne disait rien de différent (méthode, point 111).
- **Les faits d'abord** (parcours v2, 10/12/2026, méthode terrain, point 120) : le compte rendu sépare ce que le client a fait (ce qu'il a déjà essayé, payé, envoyé, la personne qu'il a fait venir) de ce qu'il dit qu'il ferait. « C'est génial » ne compte pas, et un prospect qui pose des questions dures achète plus souvent qu'un prospect aimable. Le verdict ne se donne qu'après avoir relu les notes.
- **Ce qu'il a déjà essayé** (point 119) : la réponse à « Qu'avez-vous déjà essayé pour régler ça ? Combien ça a coûté ? Pourquoi ça n'a pas tenu ? » s'écrit sous le problème concerné ; c'est souvent le meilleur indice du budget.
- **« Ce n'est pas le moment »** (point 118) : si le rendez-vous a montré que rien n'est réel, le compte rendu le dit franchement, verdict froid, avec la date convenue pour en reparler ; cette date devient la prochaine action de la fiche.
- **Après une R2** (point 123) : la carte de la suite reprend le débrief du soir même avec celui qui porte le projet (qui a décroché, qui peut bloquer, qui revoir avant la proposition) ; s'il n'a pas eu lieu, l'appeler est la première ligne de « La suite ».
- **On coupe.** Le compte rendu tient sur un écran et demi. La transcription n'y est jamais collée.

Le mail de suivi suit les règles de \`references/format.md\` : il ouvre sur la prochaine étape et sa date, reprend deux ou trois points avec ses mots, demande ce qu'il doit faire de son côté (chaque ligne « Lui » du plan), confirme ou corrige chaque promesse, et l'invite à corriger ce qu'on aurait mal compris. Depuis le 07/12/2026 (méthode, point 100), il lui fait aussi confirmer les deux ou trois chiffres qui porteront le calcul du gain : le calcul s'écrit avec lui dès la R1, pas après coup. Il est écrit pour être transféré tel quel à celui qui décide. Il ne promet rien qui n'a pas été dit pendant le rendez-vous et ne donne aucun prix qui n'y a pas été donné.`;
export const FORMAT_R1 = `# Le texte du compte rendu : squelette, consignes, affichage

## Comment l'app l'affiche

L'app Omega Équipe découpe le texte avec les mêmes règles que la fiche d'audit (\`src/lib/audit.js\`), mais tout s'y lit : il n'y a ni case ni champ.

| Ce qu'on écrit | Ce que l'app affiche |
|---|---|
| \`## Titre\` | Une carte, et une ligne dans le sommaire. |
| \`- un point\` | Un point. \`**Gras** : suite\` met le libellé en gras. |
| \`> une phrase\` | L'encadré de ce qu'il a dit mot pour mot. Une phrase par encadré. |
| \`| a | b |\` | Un tableau. La première ligne fait les titres de colonnes. |
| \`### Sous-titre\` | Un sous-titre dans la carte. |
| \`## Mail de suivi\` | Le brouillon du mail, affiché tel qu'on l'a écrit (retours à la ligne gardés), avec un bouton « Copier le mail ». |
| Du texte avant le premier \`##\` | Refusé par \`verifier.py\` et par \`ranger_compte_rendu\`. |

Le verdict, la date et les sources ne s'écrivent pas seulement dans le texte : ils se donnent aussi à \`ranger_compte_rendu\` (\`verdict\`, \`quand\`, \`sources\`), qui les affiche en tête et en pied de page.

## Le squelette

Recopier, puis remplacer chaque crochet par un fait. Une carte marquée « si matière » se supprime quand on n'a rien à y mettre ; les autres restent, quitte à écrire « non abordé ».

\`\`\`markdown
## L'essentiel

- **Qui** : [Prénom Nom (fonction)], [autres personnes côté client]. Côté Omega : [qui était là].
- **Verdict** : [chaud | tiède | froid]. [La raison en une phrase : ce qu'il a fait ou demandé.]
- **Sa douleur n°1** : [avec ses mots ; entre guillemets seulement si c'est mot pour mot]
- **Décision prise** : [ce qui a été décidé pendant le rendez-vous, ou « aucune »]
- **Prochaine étape** : [quoi, quel jour, quelle heure, qui]

## Ce qu'il a dit

> [« Une phrase mot pour mot. »] [mm:ss]

- [Ce qu'il a expliqué, au plus près de ses mots]
- [Son outil actuel, ce qu'il en pense]

## Tous ses problèmes, du plus coûteux au moins coûteux

| N° | Problème | Patron ou facile | Ce que ça lui coûte | Par an | Qui le subit | D'où vient le chiffre |
|---|---|---|---|---|---|---|
| P1 | [avec ses mots] | [patron, facile ou à vérifier] | [temps × fréquence, ou euros, ou « non chiffré »] | [son chiffre sur un an : heures, ou euros s'il a donné un montant ; sinon « à chiffrer »] | [un prénom ou un poste] | [fiche d'audit 3.2, récapitulatif Fathom, Teo] |
| P2 | [un seul problème par ligne] | [patron, facile ou à vérifier] | [« non chiffré »] | [« à chiffrer »] | [un prénom ou un poste] | [la source] |

## Les chiffres cités

- [Le chiffre et ce qu'il mesure] ([qui l'a dit, source]) [mm:ss]

## Qui décide

- **Qui signe** : [nom, ou « non abordé »]
- **Qui porte le projet** : [nom, ou « non abordé »]
- **Qui peut freiner** : [informatique, intégrateur, associé, siège, expert-comptable, ou « non abordé »]
- **Budget** : [ce qui a été dit, et le coût de ses logiciels actuels, ou « non abordé »]
- **Calendrier** : [son échéance, et la date prévue pour changer de logiciel, avec ses mots]
- **En face** : [un concurrent consulté, un logiciel en place, ou « non abordé »]
- **Ce qu'il lui faut voir pour se décider** : [ce qu'il a répondu : parler à un client, le logiciel sur ses données, un test ; ou « non abordé »]

## Objections et réserves

- [Ce qu'il a objecté.] Ce qu'on a répondu : [la réponse donnée, ou « rien, à préparer »]

## Ce qu'on a présenté

- [Ce qu'on a montré ou annoncé : les écrans, les deux ou trois engagements pris, le modèle de prix tel qu'il a été dit]

## Ce qu'il a demandé

- [« Est-ce que ça peut… ? »] Réponse donnée : [oui | à voir | non abordé]. [Ce que ça demande de notre côté, si on le sait]

## Hors périmètre, pour plus tard

- [Ce qu'il a évoqué qu'on ne vise pas d'abord, avec le temps perdu par mois s'il l'a dit]

## Ce qu'on ne sait toujours pas

- [Ce qu'il faut apprendre avant la proposition]
- [Un écart entre deux sources, à lever avec Teo]

## La suite

- **[Celui qui a mené]** : appel court pour [ce qui manque : le budget, qui signe, qui porte], avant le [date de la R1 + 7 jours]. [Seulement si « Qui décide » porte un « non abordé » ; sinon supprimer la ligne.]
- **[Réponses | Proposition]** : [après une R1 : deux ou trois réponses possibles par problème, que l'équipe choisit avant tel jour | après une R2 : voir references/format-r2.md, la proposition sans délai imposé]. [Qui]
- **[Teo | Timothée | Yacer]** : [quoi, pour quand]
- **Lui** : [ce qu'il doit nous envoyer ou faire, pour quand]
- **Prochain rendez-vous** : [après une R1 : la R2, où on lui montre le produit problème par problème ; date et heure, ou « à caler »]

## Débrief pour l'équipe

- [Cinq lignes au plus, pour Timothée et Yacer qui n'y étaient pas : l'ambiance, la vraie douleur, l'allié, ce qu'il ne faut pas dire, le prochain point]

## Mail de suivi

Objet : [court, sans majuscules inutiles]

Bonjour [Monsieur | Madame] [Nom],

[Merci pour ce rendez-vous précis, et la prochaine étape avec sa date, dès la deuxième phrase.]

[Ce que nous avons retenu : deux ou trois points, avec ses mots, dont les chiffres qui porteront le calcul du gain.]

[Ce que nous faisons d'ici là, et chaque promesse faite pendant le rendez-vous, confirmée ou corrigée.]

[Ce dont nous avons besoin de sa part (chaque ligne « Lui » de La suite), et la demande de confirmer ou de corriger ces chiffres.]

Bien à vous,

[Prénom Nom de celui qui a mené]
Omega
\`\`\`

## Consignes carte par carte

**L'essentiel.** Cinq points, pas un de plus. C'est ce qu'on relit avant de rappeler le client dans trois semaines.

**Ce qu'il a dit.** Deux à quatre citations au plus, les plus parlantes. Entre guillemets uniquement ce qui a été noté mot pour mot (réponses de la fiche d'audit, transcription). Une citation de la transcription est suivie de son heure, « … » [12:34] : l'app la retrouve et l'ouvre au clic. Une citation des notes de la salle n'en a pas. Un récapitulatif Fathom ne cite personne : ce qui en vient s'écrit en point, sans guillemets.

**Tous ses problèmes.** C'est la carte dont tout le reste dépend. Chaque problème y reçoit un numéro (P1, P2…), et c'est par ce numéro que la suite le reprend : les réponses possibles, la démo construite pour lui, la fiche de la R2, la proposition.

- Tous les problèmes entendus y sont, pas seulement les gros. Relire chaque source jusqu'au bout avant de fermer la liste.
- Un seul problème par ligne. « Commandes de stock mal paramétrées » et « préparation en entrepôt de mémoire » font deux lignes, même s'il les a dits dans la même phrase : chacun aura sa réponse.
- Du plus coûteux au moins coûteux : P1 est celui qui lui coûte le plus. Sans chiffre, garder l'ordre où il les a donnés et le dire en une phrase au-dessus du tableau.
- Le coût est celui qu'il a donné ; on ne multiplie pas à sa place un temps par un salaire. La dernière colonne dit d'où vient le chiffre, pour que la proposition puisse le reprendre sans risque.
- Le compte rendu d'une R2 reprend les numéros du compte rendu de la R1 et ajoute les nouveaux problèmes à la suite. Un numéro ne change jamais de problème.
- Aucune solution dans cette carte : on liste, on ne répond pas.
- **Patron ou facile** (charte terrain du 06/12/2026, règle 1) : « patron » quand le dirigeant l'a cité lui-même parmi ses priorités, ou comme ce qui lui coûte le plus ; « facile » quand il vient de quelqu'un placé plus bas, ou qu'il se règle vite mais compte peu pour le dirigeant ; « à vérifier » quand on ne sait pas, et la question va dans « Ce qu'on ne sait toujours pas ». Un problème facile se note, mais on n'en fait jamais la cible à lui seul.
- **Par an** : son propre chiffre ramené à l'année, rien de plus (10 h par mois donnent 120 h par an ; 300 € par mois, 3 600 € par an). En euros seulement s'il a donné un montant ou un prix (le prix d'un nettoyage, le coût d'un logiciel) : jamais un salaire supposé. Sans chiffre, « à chiffrer », et la question part à l'appel court. Ce chiffre est la base du calcul de la proposition. Quand il l'a confirmé par écrit, en réponse au mail de suivi, la dernière colonne le dit (« confirmé par mail le 9/12 ») : un chiffre confirmé par lui ne se rediscute pas au moment du prix (méthode, point 100). Le gain qu'Omega peut apporter (trois à dix fois mieux, ou moins) ne s'écrit pas ici : c'est déjà une réponse, il se juge dans /reponses.

**Les chiffres cités.** Tout chiffre entendu, même s'il ne sert pas encore : effectif, nombre de sites, volumes, montants, coût de ses logiciels. Chaque chiffre noté dans la salle y est repris ; un chiffre de la transcription porte son heure [12:34]. Écrire le chiffre en chiffres (« 3 000 », pas « trois mille ») : l'app le compare à la transcription et à la salle. Carte « si matière ».

**Qui décide.** Ce qui manque ici est ce qui fait échouer une proposition. « Non abordé » est une réponse honnête, et la question passe dans la carte suivante. Les trois noms (qui signe, qui porte le projet, qui peut freiner) et le budget viennent de la charte terrain (règle 4) : tant qu'on ignore qui décide et avec quel budget, on n'a pas trouvé son marché. Un « non abordé » sur l'un d'eux met l'appel court en première ligne de « La suite ». La ligne « Ce qu'il lui faut voir pour se décider » (méthode, point 103) reprend sa réponse à la question 7 de « Pour écrire la proposition » ; « non abordé » ne déclenche pas l'appel court à lui seul, la question s'y ajoute s'il a lieu.

**Objections et réserves.** Les siennes, telles qu'il les a dites. Carte « si matière ».

**Ce qu'on a présenté.** Carte « si matière », surtout après un deuxième rendez-vous où l'on a montré le logiciel. Elle garde ce qu'on a dit de notre côté (ce qu'on a montré, ce qu'on a promis, le prix ou le modèle de prix annoncé), pour que la proposition ne dise pas autre chose. Rien de plus que ce qui a été dit.

**Ce qu'il a demandé.** Une ligne par demande. Un besoin qu'il a exprimé sans le formuler en question s'écrit « Besoin exprimé : … ». Ne pas écrire si la chose existe déjà chez nous ou reste à construire : ce compte rendu nourrit la proposition, où tout s'écrit comme « ce que vous recevez ». Noter seulement ce qu'on a répondu et, si on le sait, ce que ça demande.

**Hors périmètre, pour plus tard.** Carte « si matière ». Ce qu'il a évoqué et qu'on ne vise pas dans le premier périmètre, ou qui ne relève pas d'Omega, avec le temps perdu par mois s'il l'a donné. On ne le perd pas : c'est la matière du module suivant (règle 12) et de la liste « hors périmètre » du suivi mensuel. Un problème du tableau n'y est pas recopié.

**Ce qu'on ne sait toujours pas.** La liste de ce que le prochain échange doit apprendre. Les écarts entre sources vont ici, avec les deux versions.

**La suite.** Chaque ligne commence par un nom en gras. La première ligne dépend du rendez-vous :

- Quand « Qui décide » porte un « non abordé » sur qui signe, qui porte ou le budget, la première ligne est l'appel court, mené par celui qui a mené la R1, dans les sept jours (skill /fiche-audit, « appel »).
- Après une R1, la suite n'est pas la proposition. C'est le choix des réponses (deux ou trois par problème ; l'équipe en retient une et coche les problèmes qu'on construit pour la R2), la construction dans la démo de ce client, puis la R2 où on la lui montre. Écrire pour quand les réponses doivent être choisies, et la date de la R2 si elle est posée.
- Après une R2, le compte rendu suit \`references/format-r2.md\` : la suite est le plan jusqu'à la signature, et la proposition y figure sans délai imposé (Teo décide quand elle part, décision du 05/12/2026). Si le client a posé une échéance à lui (« après le 11 janvier »), l'écrire.
- L'app tire de ces lignes le plan d'action (qui, quoi, pour quand, chez nous ou chez lui). Une ligne par action ; le nom en gras dit qui (« **Teo** », « **Lui** » ou le nom du contact pour ce qu'il doit faire) ; la date s'écrit en clair (« jeudi 10 décembre », « le 8/12 ») ; « à caler » laisse la date vide. Chaque promesse notée dans la salle y figure.

**Débrief pour l'équipe.** Carte « si matière » : inutile si toute l'équipe était au rendez-vous. Quand le verdict est froid, ou quand une affaire se perd, elle n'est plus facultative : elle dit ce qui s'est joué au début (la mauvaise personne, le mauvais problème, un message qui ne disait rien de différent), pas ce qui a manqué à la fin (méthode, point 111).

## Le mail de suivi

- Il part le jour même, de la boîte de celui qui a mené le rendez-vous. La skill ne l'envoie pas.
- Vouvoiement. « Monsieur » ou « Madame » et le nom, sauf si le prénom s'est imposé pendant le rendez-vous.
- 150 mots au plus, sans liste à puces, sans gras, sans pièce jointe annoncée qu'on n'a pas.
- Il reprend deux choses qu'il a dites, avec ses mots : c'est la preuve qu'on a écouté.
- **Il lui fait confirmer ses chiffres** (07/12/2026, méthode, point 100). Les deux ou trois chiffres qui porteront le calcul du gain (temps × fréquence, volumes, montants) y sont écrits tels qu'il les a donnés, suivis d'une question simple : « Ces chiffres sont-ils justes ? » Sa réponse, datée, devient la source que la proposition cite. Les chiffres prennent la place d'un des points retenus : le mail reste sous 150 mots. Sans chiffre donné au rendez-vous, le mail demande celui qui manque.
- Il donne la prochaine étape et sa date dès le début. Ce qu'il doit faire de son côté y est demandé (une ligne « Lui » de « La suite » qui n'est pas dans le mail est signalée par l'app). Il l'invite à corriger ce que nous aurions mal compris, et il est écrit pour être transféré tel quel à celui qui décide. Après une R1, la prochaine étape est le deuxième rendez-vous, où on lui montre le logiciel sur ses propres problèmes : le mail n'annonce pas de proposition avant ce rendez-vous.
- Aucun prix qui n'a pas été donné pendant le rendez-vous. Aucune fonction qui n'y a pas été évoquée.
- Jamais le mot « ERX » : on dit « un logiciel qui fait le travail à votre place ». Jamais les noms d'avant novembre 2026 (REPUT, CASHD, FILED, OFFLOAD).
- Pas de formule creuse (« n'hésitez pas à revenir vers nous », « suite à notre échange », « je me permets de »).
- La première ligne de la carte est « Objet : … ». Tout le reste part tel quel : jamais de repère [mm:ss] dans le mail.
- Il ne part pas d'un outil : Teo l'ouvre dans la page Mail de l'app et clique sur Envoyer. Le compte rendu garde ensuite le texte parti, figé.
`;
export const FORMAT_R2 = `# Le compte rendu d'une R2 : squelette et consignes

La R2 est le deuxième rendez-vous : on lui montre sa démo, sur ses cas, trois scènes au plus, puis on parle de la suite. Son compte rendu ne refait pas celui de la R1. Il dit ce qu'il a pensé de chaque scène, ce qu'il veut vraiment, ce qui décide, et le plan jusqu'à la signature. La proposition s'écrit à partir de lui.

Ses sources, dans cet ordre :
1. \`lire_r2\` : la salle de la R2, avec sa situation confirmée ou corrigée, son avis sur chaque scène et ce qu'il en a dit, le prix, la décision (ce qui l'empêcherait de démarrer, qui d'autre dit oui, la date de sa réponse, le démarrage voulu), les chiffres et les promesses.
2. La transcription de la R2 : elle donne ses mots, avec leur heure [mm:ss].
3. Le compte rendu de la R1 : les numéros de problèmes (P1, P2…) sont repris tels quels.

On range le compte rendu avec \`ranger_compte_rendu\`, relié au rendez-vous de la R2 (\`rdv_id\`) et à sa fiche d'audit R2 (\`audit_id\`). L'app le distingue ainsi de celui de la R1. Son contrôle vérifie que chaque avis noté dans la salle et la date de sa réponse s'y retrouvent.

## Le squelette

\`\`\`markdown
## L'essentiel

- **Qui** : [Prénom Nom (fonction)], [autres personnes côté client]. Côté Omega : [qui était là]. [Le décideur était là, ou non.]
- **Verdict** : [chaud | tiède | froid]. [La raison en une phrase : ce qu'il a dit ou fait pendant la démo.]
- **Sa douleur n°1** : [celle de la scène 1, avec ses mots]
- **Décision prise** : [ce qui a été décidé, ou « aucune »]
- **Prochaine étape** : [la date de sa réponse, ou le prochain rendez-vous avec le décideur]

## Sa situation : confirmée ou corrigée

- [« C'est toujours ça », ou ce qu'il a corrigé, avec ses mots] [mm:ss]
- [Ce qui s'est passé chez lui depuis la R1]

## Ce qu'il a pensé de chaque scène

- **P1 · [son problème]** : c'est ça. « [ce qu'il en a dit] » [mm:ss]
- **P2 · [son problème]** : à ajuster. « [sa remarque] » [mm:ss] Ce qu'on ajuste : [la réponse, avec ses mots à lui]
- **P4 · [son problème]** : pas prioritaire. [Pourquoi, s'il l'a dit]

## Le test de l'envie

- **Cases cochées** : [n] sur 6 : [lesquelles]
- **Ce que ça dit** : [au moins une : l'envie est là, avec le signe le plus fort | aucune : revoir le problème du patron avant d'écrire la proposition]

## Ce qu'il veut vraiment

- [Le périmètre qu'il a validé, en deux ou trois lignes : les scènes « c'est ça », puis les « à ajuster » avec l'ajustement]
- [Ce qu'il a demandé en plus pendant la démo (sur mesure)]
- **Hors périmètre** : [les « pas prioritaire », et ce qu'il a évoqué qu'on ne vise pas d'abord]

## La décision

- **Ce qui l'empêcherait de démarrer** : [mot pour mot, avec ses « et à part ça »]
- **Qui d'autre doit dire oui** : [nom, rôle, et quand on peut le voir]
- **La date de sa réponse** : [le jour qu'il a donné, ou « pas donnée »]
- **Démarrage voulu** : [ce qu'il a dit]
- **Le prix** : [dit en rendez-vous ou non, et sa réaction, avec ses mots]
- **La preuve qu'il demande avant de signer** : [rien de plus | parler à un client | un test, avec ses mots]
- **Indifférent ou indécis** (méthode, point 114) : [indifférent : il ne voit pas l'intérêt | indécis : il le voit mais a peur de se tromper, et l'inquiétude qu'on devine, avec ses mots]
- **Le débrief du soir** (point 123) : [fait le (date) avec (qui) : qui a décroché, qui peut bloquer, qui revoir | à faire : première ligne de la suite]
- **Encore inconnu depuis la R1** : [qui signe, qui porte, qui peut freiner, le budget : ce qui manque encore, ou « rien »]

## Ses objections et ses questions

- [Ce qu'il a objecté ou demandé.] Ce qu'on a répondu : [la réponse, ou « à préparer »]

## Ce qu'on ne sait toujours pas

- [Ce qu'il faut savoir avant d'écrire la proposition]

## La suite, jusqu'à la signature

- **Teo** : la proposition. [Une date seulement si Teo l'a donnée.]
- **Lui** : relire la proposition avec [qui d'autre dit oui], pour le [date].
- **[Timothée | Teo]** : [un appel pour ses questions, le [date]]
- **Lui** : sa réponse, le [date qu'il a donnée].
- **Ensemble** : la signature, puis le lancement dans les cinq jours ouvrés, [la date de démarrage voulue]. Le jour de la signature : l'export réel, les accès, le mail de mandat et le nom du référent.

## Mail de suivi

Objet : [court]

Bonjour [Monsieur | Madame] [Nom],

[Merci, et la prochaine étape avec sa date dès la deuxième phrase.]

[Ce qu'il a validé, avec ses mots ; ce qu'on ajuste après ses remarques.]

[Le plan jusqu'à la signature, en quatre ou cinq lignes : ce que nous faisons, ce que lui fait, et quand.]

[Chaque promesse faite pendant la R2, confirmée ou corrigée, et une invitation à corriger ce que nous aurions mal compris.]

Bien à vous,

[Prénom Nom de celui qui a mené]
\`\`\`

## Consignes

- **Le test de l'envie** (charte terrain du 06/12/2026) : recopier ce que la salle de la R2 a noté, ligne « Le test de l'envie : n sur 6 » de \`lire_fiche_audit\`, avec la minute de chaque signe. Une salle d'avant le 06/12 n'a pas cette ligne : écrire « grille non remplie » et en tirer l'avis de la transcription, sans cocher à la place de l'équipe. Aucune case cochée : la première ligne de « La suite » est de revoir le problème du patron avant la proposition.
- **La preuve qu'il demande** (07/12/2026, méthode, points 103 et 104) : noter ce qu'il a demandé, pas ce qu'on aimerait lui offrir. La proposition retient la preuve la plus légère qui lui suffit ; un test y est toujours payé, borné, et présenté comme le moment où l'on chiffre le gain avec ses équipes. S'il n'a rien demandé, écrire « rien de plus » : on ne propose pas de test de nous-mêmes.
- **Ce qui reste inconnu** sur qui signe, qui porte, qui peut freiner et le budget passe en tête de « La suite » : c'est ce que la proposition doit obtenir avant tout.
- **Une ligne par scène montrée**, avec son numéro (P1, P2…) et son avis tel que la salle l'a noté : « c'est ça », « à ajuster » ou « pas prioritaire ». Si la salle n'a rien noté, l'avis vient de la transcription, avec son heure. Une scène sans avis clair s'écrit « pas d'avis net », et la question va dans « Ce qu'on ne sait toujours pas ».
- **« Ce qu'il veut vraiment » est la base de la proposition.** Elle ne reprend que ce qui est « c'est ça » et « à ajuster ». Un « pas prioritaire » n'y entre pas, sauf si Teo le demande.
- **La date de sa réponse est écrite telle qu'il l'a donnée** (« le 15 décembre », « le 15/12 ») : le contrôle de l'app la cherche.
- **La suite tient en cinq à huit lignes**, des deux côtés (« Teo », « Lui », « Ensemble »), chacune datée sauf la proposition. Un plan court se tient ; au-delà de dix lignes, plus personne ne le suit.
- **Pas de délai imposé à la proposition.** Teo décide quand elle part. N'écrire une date que s'il l'a donnée.
- **Le mail ne donne aucun prix qui n'a pas été dit en R2**, et n'annonce pas de date d'envoi de la proposition que Teo n'a pas fixée. Comme après une R1, il part de la page Mail de l'app, au clic de Teo.
`;
