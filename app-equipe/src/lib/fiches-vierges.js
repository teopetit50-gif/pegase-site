// Les fiches de rendez-vous vierges (07/12/2026). Teo : « même si on n'en a pas encore fait avec eux, il faut que tu
// crées déjà la page, et ensuite on remplira. »
//
// Une étape qui n'a pas encore sa fiche (R1, R2, visio de lancement, restitution) ouvre la page de la fiche, vierge,
// prête à remplir : la trame universelle de la skill /fiche-audit (references/trame-r1.md, trame-r2.md), sans rien de
// propre au client, et les trames déjà rangées dans l'app pour le lancement et la restitution.
// Rien ne s'écrit en base tant que personne n'y note rien : ouvrir la page ne crée rien et ne fait pas avancer le
// parcours. La première note crée la fiche (src/ecrans/Audit.jsx), avec ce qui vient d'être noté.
// Tant qu'une fiche n'a aucune note, Claude peut encore remplacer son texte par une fiche préparée pour ce client
// (ranger_fiche_audit avec son audit_id) : la page vierge ne l'en empêche pas.
import { TRAME_LANCEMENT, titreLancement } from './lancement.js';
import { RESTITUTION, LANCEMENT } from './audit.js';
import { TRAME_RESTITUTION, titreRestitution } from './restitution.js';

/** Le premier rendez-vous, sans rien savoir du client : les questions universelles de la trame R1, mot pour mot. */
export const TRAME_R1 = `## Ce qui commande tout
- **Le but** : faire sortir tous ses problèmes, un par un. Le compte rendu les numérotera (P1, P2…), l'équipe choisira une réponse pour chacun, et la R2 lui montrera le produit qui y répond.
- **Ce qu'on veut avoir en sortant** : sa phrase, un chiffre, une date. Toujours en plus : le budget et trois noms, qui signe, qui porte le projet, qui peut le freiner. Ce qui reste vide se remplit à l'appel court, dans la semaine.
- **La règle** : ce rendez-vous sert à comprendre, pas à vendre. Aucune solution pendant le rendez-vous, pas de chiffrage à chaud, pas de délai promis. Lui 80 % de la parole, nous 20 %.
- **Qui on voit, comment le rendez-vous est arrivé, ce qu'il a dit lui-même, ce qu'on ne sait pas** : à noter avant de partir, dans la carte « Ce qu'on sait de lui », juste dessous.
- **Cette fiche est vierge** : tant que rien n'y est noté, Claude peut la compléter avec ce qu'on sait déjà de lui (« prépare la fiche d'audit de … »).

## Ce qu'on sait de lui
- Qui on voit (prénom, nom, fonction), et qui d'autre sera là :
- L'entreprise (activité, commune, effectif, établissements) :
- Comment le rendez-vous est arrivé (qui nous a mis en relation, ce qu'il a dit) :
- Ce qu'il a dit lui-même, avec ses mots :
- Ce qu'on ne sait pas, et que le rendez-vous doit apprendre :

## La trame du rendez-vous
Sur place, 45 minutes à 1 heure, ou en visio, 30 minutes. Carnet ouvert, pas de démonstration.

### Phase 1 — l'ouverture (2-3 min)
- **Pourquoi ce rendez-vous** : « Avant de vous dire quoi que ce soit, j'ai besoin de voir comment ça se passe vraiment chez vous. »
- **Annoncer le jeu** : « Je vais vous poser beaucoup de questions, parfois très simples. Certaines choses se confient à un logiciel, d'autres surtout pas, et je ne peux pas le savoir de l'extérieur. Les chiffres que vous préférez garder, vous les gardez. »
- **Le pacte d'honnêteté** : « Si à la fin je pense que ça ne vaut pas le coup chez vous, je vous le dis. »
- **« Ça vous dérange si j'enregistre ? »** C'est pour ne pas écrire pendant qu'on parle. S'il refuse, on note à la main, sans insister.

### Phase 2 — vérifier la douleur, trouver l'objectif (7-10 min)
1. Dans la salle, point « Ses trois priorités » : « Avant d'entrer dans le détail : quelles sont vos trois priorités pour l'année qui vient ? » Le problème à régler est l'une d'elles, dite par lui.
2. **« Qu'est-ce qui, aujourd'hui, vous prend le plus de temps ou d'énergie, et que vous aimeriez ne plus avoir à faire ? »** « Gagner du temps » ne suffit pas : du temps où, sur quoi ?
3. **« Vous avez déjà essayé de régler ça ? Comment ? »** Un recrutement, un fichier Excel, un logiciel jamais déployé : la moitié de la proposition est là.
4. **« Pourquoi ne pas avoir mis quelqu'un de plus dessus ? »** Elle révèle l'équation réelle : le budget, pas assez de travail pour un poste, personne de confiance.
5. **« Si demain ce problème disparaît, vous faites quoi du temps ? Et pour l'entreprise, ça change quoi ? »** Ne pas s'arrêter à la première réponse. Noter sa phrase exacte : elle ira telle quelle dans la proposition.
6. **Le check de sincérité (pour soi)** : des chiffres précis, de l'agacement en racontant, il appelle quelqu'un pour vérifier = intérêt réel. Des réponses vagues et polies = politesse : réduire l'ambition à un petit premier pas.

### Phase 3 — ses flux, clic par clic (8-10 min)
- Prendre les flux qu'il vient de nommer, pas ceux qu'on avait en tête. Les questions sont dans les cartes « Flux ».
- **Noter les prénoms de ceux qui font le travail** : ce sont les entretiens d'après, et les personnes qu'on ne donne jamais l'impression de remplacer.
- **Où vit l'information** : un logiciel, des fichiers, des boîtes mail, du papier, la tête de quelqu'un. Un travail qui ne vit que dans une mémoire est une trouvaille.

### Phase 4 — la pêche (3-5 min)
- Trois ou quatre questions de la carte « La pêche », selon ce qu'il a lâché. Puis « Quoi d'autre ? », trois fois, et se taire.

### Phase 5 — projection, résumé, sortie (4-5 min)
1. **« Imaginez que tout ça soit préparé pour vous, et que votre équipe n'ait plus qu'à vérifier et valider : ça vous conviendrait ? »** Noter l'objection mot pour mot. Rien ne part sans qu'une personne de chez lui valide : le dire.
2. **« Si je résume : d'abord …, ensuite …, et ce que vous voulez, c'est … C'est bien ça ? »** Avec ses mots et ses chiffres. S'il corrige, tant mieux : noter la correction.
3. **Lui donner un non facile** : « La prochaine fois, je ne viens pas avec un catalogue : je vous montre le logiciel sur vos problèmes à vous, ceux que vous venez de me donner. Si en le voyant vous me dites "laissez tomber", c'est très bien aussi. » La proposition écrite vient après ce deuxième rendez-vous, pas avant.
4. **Ce qu'on emporte** : des pièces réelles (trois exemples du flux), la date du prochain rendez-vous et qui doit y être.
5. **« À part vous, qui a ce problème autour de vous ? »** Nos clients arrivent par recommandation : demander la mise en relation, pas seulement le nom.

## Flux n°1 — celui qu'il nomme en phase 2
1. **« La dernière fois que c'est arrivé, vous pouvez me montrer ? »** Voir l'écran, le fichier, le papier. Pas un résumé.
2. **« Qui s'en occupe, concrètement ? »** Le prénom et le poste.
3. **« Ça a pris combien de temps, cette fois-là ? Et ça revient combien de fois par mois ? »** Temps × fréquence = le chiffre de la proposition.
4. **« Là-dedans, qu'est-ce qui est le plus pénible ? »** Décomposer en étapes.
5. **« Si c'est en retard ou faux, il se passe quoi ? »**
6. **« Les documents de ce travail, ils existent où ? »** C'est ce qu'on pourra lire pour préparer à sa place.
7. **« À côté du logiciel, il y a un fichier Excel ouvert pour ce travail ? Je peux le voir ? »** Ce que ce fichier tient, c'est ce que le logiciel ne fait pas.

## Flux n°2 — le deuxième qu'il nomme
1. **« La dernière fois que c'est arrivé, vous pouvez me montrer ? »**
2. **« Qui s'en occupe, concrètement ? »**
3. **« Ça a pris combien de temps, cette fois-là ? Et ça revient combien de fois par mois ? »**
4. **« Là-dedans, qu'est-ce qui est le plus pénible ? »**
5. **« Si c'est en retard ou faux, il se passe quoi ? »**
6. **« Les documents de ce travail, ils existent où ? »**
7. **« À côté du logiciel, il y a un fichier Excel ouvert pour ce travail ? Je peux le voir ? »**

## La pêche aux autres gisements
Des questions ouvertes. On ne propose rien : on écoute où ça coince.
1. Dans la salle, point « Où il gagne et perd de l'argent » : « Où est-ce que l'entreprise gagne vraiment de l'argent, et où est-ce qu'elle en perd ? » Sa réponse dit où chercher le problème du patron.
2. **« D'une demande client jusqu'à l'argent encaissé, racontez-moi le chemin : où est-ce que ça ralentit ? »**
3. **« Quelle équipe est la plus débordée ? Pourquoi ? »**
4. **« Qu'est-ce qui est saisi deux fois, d'un outil à l'autre ? »**
5. **« Comment vous savez, aujourd'hui, si le mois se passe bien ? Il faut combien de temps pour avoir un chiffre fiable ? »**
6. **« Qu'est-ce que vous faites encore à la main et qui vous paraît absurde ? »**
7. **« Quoi d'autre ? »** Trois fois. Puis le silence : c'est souvent la quatrième réponse qui compte.

### Mémo — où ça mène chez nous (à ne pas dire)
- Devis sans réponse, factures payées en retard : les relances préparées.
- Clients qui ne commandent plus : les clients inactifs.
- Demandes qui attendent une réponse : les demandes clients.
- Factures fournisseurs saisies à la main, comparées au bon de commande : les factures fournisseurs.
- Saisies en double, chiffres longs à sortir : les six modules sur les mêmes données (ventes, achats, stock, banque, comptabilité, documents).
- Tout ce qu'il demande en plus : du sur-mesure, sur devis.

## Pour écrire la proposition
Ce qu'il faut savoir en sortant pour construire sa démo avant la R2 et, après la R2, écrire la proposition. À glisser dans la conversation, pas en interrogatoire.
1. **« Combien de personnes s'en serviraient ? Qui doit voir quoi ? »** Le nombre d'utilisateurs entre dans le calcul du prix : on le note, on ne dit aucun montant.
2. **« Par mois, à peu près : combien de devis, de factures clients, de factures fournisseurs ? »**
3. **« Dans six mois, qu'est-ce qui vous ferait dire que ça valait le coup ? »** Sa réponse devient l'objectif écrit de la proposition.
4. Dans la salle, points « Qui signe », « Qui porte le projet », « Qui peut freiner » : « Qui signera ? Qui portera le projet chez vous au quotidien ? Et qui pourrait le freiner ? » Trois noms. Le budget aussi se note dans la salle.
5. Dans la salle, point « Pour quand » : « Avez-vous une date en tête pour changer de logiciel, ou une échéance ? » La fin d'un contrat logiciel, le début d'année, un recrutement, une obligation.
6. **« Pour chaque envoi (relance, devis, paiement), qui devrait valider avant que ça parte ? »**

### Ses outils aujourd'hui
- Devis et facturation :
- Comptabilité, et le logiciel de l'expert-comptable :
- Stock et achats :
- Suivi des clients :
- Banques, et nombre de comptes :
- Messagerie (Gmail, Outlook) :
- Fin des contrats logiciels en cours, et préavis :

## Vigilances
- Pas de jargon : on parle heures et euros. On dit « un logiciel qui fait le travail à votre place ».
- Ne citer aucun client par son nom.
- Aucun prix en rendez-vous, pas même le prix par utilisateur : depuis le 07/12/2026, aucun prix d'Omega n'est public (méthode, point 27). S'il le demande : « Le prix dépend de ce qu'on met en place chez vous. Il est écrit en entier, avec son calcul, dans la proposition. »

## Après le rendez-vous
- Dans l'heure : relire les notes, compléter sa phrase exacte, les prénoms, les chiffres.
- Dans l'heure aussi : trancher la grille du dirigeant en haut de la fiche client (il décide, problème reconnu, veut changer).
- Le jour même : le compte rendu rattaché à la fiche du client dans l'app, la prochaine action datée.
- Dans la semaine : l'appel court, dix minutes, si le budget, l'un des trois noms ou les volumes manquent. Les réponses se notent dans cette même fiche.
- La mise en relation demandée pour les deux noms qu'il a donnés.

## Notes du rendez-vous
- Sa phrase exacte :
- Les prénoms de ceux qui font le travail :
- Les chiffres (la dernière fois, temps × fréquence) :
- Les pièces promises, et pour quand :
- Ce qui reste vide pour l'appel court (budget, noms, volumes) :
- Le prochain rendez-vous :
- Les deux noms qu'il a donnés :
- Verdict à chaud (intérêt réel ou politesse) :
`;

/** Le deuxième rendez-vous, sans rien d'écrit d'avance : la trame R2, ses questions et une scène vierge par problème. */
export const TRAME_R2 = `## Ce qui commande tout
- **Le but** : lui montrer la démo sur ses problèmes du R1 (trois scènes au plus, du plus coûteux au moins coûteux), combler ce qui manque, et repartir avec une décision datée.
- **Ce qu'on veut avoir en sortant** : son accord sur le périmètre et une date de démarrage, ou les deux informations qui manquent et la date de sa décision. Si le budget ou le nom de celui qui signe manque encore, c'est la première chose à obtenir.
- **La règle** : on montre sur ses cas, pas un catalogue. Aucun prix ne se dit en rendez-vous, pas même le prix par utilisateur (méthode, point 27) : tout le chiffrage est dans la proposition écrite, qui part quand Teo le décide.
- **Où on en est, ce qu'il a dit, ce qu'on avait promis, ce qu'on ne sait toujours pas** : à noter avant le rendez-vous, dans la carte « Où on en est », juste dessous, d'après le compte rendu du R1.
- **Cette fiche est vierge** : tant que rien n'y est noté, Claude peut l'écrire d'après le compte rendu du R1 et les réponses retenues (« prépare la fiche R2 de … »).

## Où on en est
- Le premier rendez-vous (date, avec qui), et ce qui s'est passé depuis :
- Sa phrase exacte, et ses chiffres (temps × fréquence, montants) :
- Ses chiffres sur un an, calculés d'avance (heures ou euros) :
- Ce qu'on avait promis, tenu ou non :
- Ses données : l'export réel de son logiciel, reçu ou attendu (Pièces › À recevoir) :
- Qui sera là (s'il manque celui qui décide, le faire venir au suivant) :
- Ce qu'on ne sait toujours pas :

## La trame du rendez-vous
En visio ou sur place, 30 à 45 minutes. Yacer partage l'écran de la démo.

### Phase 1 — ses chiffres, puis ses mots (5 min)
1. **« La dernière fois, vous nous avez dit ce que ça vous coûte. Sur une année, voilà ce que ça fait. Qu'en pensez-vous ? »** Ses chiffres sur un an, calculés d'avance (carte « Où on en est »). Se taire et le laisser corriger le chiffre : c'est le sien, il devient la base de la proposition.
2. **« Ce qui vous pèse le plus, c'est toujours ça ? »** S'il corrige, tout le reste se règle sur la correction.
3. **« Il s'est passé quoi depuis, là-dessus ? »**

### Phase 2 — ce qui manque (5-8 min)
- Les questions de la carte « Ce qui manque pour écrire la proposition ». Les poser avant la démonstration : après, il ne répond plus, il regarde.

### Phase 3 — la démonstration sur ses cas (10-15 min)
- Une scène par problème construit, dans l'ordre des numéros : « Vous nous avez dit … Voici. » Après chaque scène, la question, puis se taire.

### Phase 4 — ce que vous recevez (5 min)
- Dire ce qu'il reçoit, quand, et qui valide chez lui ce qui part. Une seule liste, sans distinguer ce qui existe de ce qui se construit.
- Aucun prix ne se dit, pas même le prix par utilisateur et par mois. S'il le demande : « Tout est écrit, avec le calcul, dans la proposition que vous recevrez. »

### Phase 5 — la décision (5 min)
1. **« Qu'est-ce qui vous empêcherait de démarrer ? »** Noter mot pour mot. Ne pas répondre tout de suite : « Et à part ça ? »
2. **« Qui d'autre doit dire oui ? Quand est-ce qu'on peut le voir ? »**
3. **« On se donne quelle date pour votre réponse ? »** Une date, pas « on se rappelle ».
4. **« À part vous, qui a ce problème autour de vous ? »** Demander la mise en relation.

## Ce qui manque pour écrire la proposition
1. **« Combien de personnes s'en serviraient, et qui doit voir quoi ? »** À poser seulement si le R1 ne l'a pas donné.
2. **« Dans six mois, qu'est-ce qui vous ferait dire que ça valait le coup ? »** À poser seulement si le R1 ne l'a pas donné.
3. **« Quel budget vous donnez-vous pour ça ? »** À poser seulement si le R1 ne l'a pas donné.

## La démonstration
### Scène 1 — le premier problème construit (5 min)
- Le problème, avec ses mots :
- La réponse retenue :
- Ce qu'on montre :
- **« C'est comme ça que ça se passe chez vous ? Qu'est-ce qui manque ? »**

### Scène 2 — le deuxième problème construit (5 min)
- Le problème, avec ses mots :
- La réponse retenue :
- Ce qu'on montre :
- **« Qui, chez vous, validerait ça avant que ça parte ? »**

### Scène 3 — ce qu'il a demandé en plus (3 min)
- Ce qu'il a demandé :
- Ce qu'on montre, ou ce qu'on décrit :
- **« C'est bien ça que vous aviez en tête ? »**

### Ce qu'on a noté pour la suite (1 min)
- Les problèmes du R1 qui ne sont pas construits pour ce rendez-vous :

## Vigilances et objections probables
- Ne pas refaire l'audit : il a déjà répondu. Reprendre, compléter, montrer.
- Ne citer aucun client par son nom. Pas de jargon : heures et euros.
- **« On a déjà notre logiciel »** : « Vous le gardez, et nous travaillons avec lui. Nous commençons par ce qui vous coûte le plus : relancer vos clients, sortir vos chiffres, traiter vos factures fournisseurs. Et si un jour vous changez de logiciel, tout est déjà en place. »
- **« Mes équipes ne vont pas suivre »** : « Pour vos équipes, presque rien ne change : elles valident d'un clic ce qui est préparé. Pour vous, tout le monde travaille sur les mêmes chiffres, et ce que vous avez décidé s'applique sur le terrain. »
- **« Et si ça ne marche pas chez nous ? »** : « Nous restons avec vous jusqu'à ce que tout fonctionne chez vous : une personne est sur place au démarrage, et nous faisons les réglages sur vos propres cas. »

## Après le rendez-vous
- Dans l'heure : relire les notes, compléter les réponses.
- Le jour même : le compte rendu rattaché à la fiche du client dans l'app, la prochaine action datée.
- La proposition écrite, relue avant l'envoi, quand Teo la lance.
- La date de sa réponse dans l'agenda, avec la relance prête.

## Notes du rendez-vous
- Ce qu'il a corrigé de sa phrase :
- Ce qui a fait réagir pendant la démonstration :
- Ce qu'il demande en plus :
- Le frein, mot pour mot :
- Qui décide, et quand :
- La date de sa réponse :
- Les noms qu'il a donnés :
- Verdict à chaud :
`;

const VIERGES = {
  r1: { version: 'R1', titre: (c) => `Audit ${c.nom} (R1)`, trame: TRAME_R1 },
  r2: { version: 'R2', titre: (c) => `Audit ${c.nom} (R2)`, trame: TRAME_R2 },
  lancement: { version: LANCEMENT, titre: titreLancement, trame: TRAME_LANCEMENT },
  restitution: { version: RESTITUTION, titre: titreRestitution, trame: TRAME_RESTITUTION },
};

/** La fiche vierge d'une étape (r1, r2, lancement, restitution) : la page à remplir, pas encore en base (id null). */
export function ficheVierge(client, etape) {
  const v = VIERGES[etape] || VIERGES.r1;
  return { id: null, vierge: true, client_id: client.id, version: v.version, titre: v.titre(client), contenu: v.trame, reponses: {}, quand: null };
}
