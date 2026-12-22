# Le sujet, c'est le produit, et chaque plan part d'une de ses vidéos (22/12, soir)

Deux retours de Teo le même soir :
1. devant l'histoire de Claire : « ok mais j'aime pas le sujet ». **Le héros est le produit**, pas la semaine d'une employée. Les sept histoires écrites plus bas sont suspendues ; leurs règles d'écriture restent utiles ;
2. devant les planches des films 3 (panneaux violets, bureau orange) et 10 (store) : « ça ressemble en rien à toutes les vidéos d'inspiration que je t'ai montrées ».

**Règle : on choisit UNE de ses vidéos par film, on la découpe, et chaque plan du nôtre part d'un plan précis de la sienne** (l'instant est écrit dans le code). On garde sa composition, sa densité, sa lumière, sa taille de texte. On change les mots, les données, le paysage et les objets : tout est à nous. On compare côte à côte avant de montrer.

## Le film de présentation, d'après Commas

Images : `livraisons/presentation.jpg`. Code : `kit/src/videos/Presentation.tsx`, pièces : `kit/src/kit/Lumiere.tsx`, décor et objet 3D : `decor/vallee.py`. Images validées par Teo le 22/12 (« magnifique »), textes réduits ensuite (« un tout petit peu trop gros »). Film animé et sonorisé : 1 266 images à 30 i/s, 42,2 s, son `outils/son-presentation.json` ; avis de Teo attendu sur le mouvement.

| Commas | Phrase | À l'écran |
|---|---|---|
| 1,8 s | Votre logiciel enregistre le travail. | la vallée |
| 2,6 s | Omega le fait. | la vallée, en grand |
| 5,9 s | Voici Omega. | l'activité, dans la lumière bleue |
| 8,4 s | Vos ventes, reliées à votre stock. | deux gélules et les deux anneaux du symbole, en verre |
| 9,9 s | Un agent lit… | un jeton |
| 12,6 s | Ensemble, toute une équipe. | des essaims de jetons |
| 15,2 s | Une commande. Quatre tâches faites. | verre dépoli sur le paysage |
| 18,6 s | Toutes vos ventes. | le logiciel entier dans sa fenêtre de verre |
| 25,8 s | Le paiement retrouve sa facture. | relevé, libellé, facture reliés au paiement |
| 29,6 s | Un seul endroit. | les mots découpés dans le paysage |
| 31,2 s | Devis accepté | la notification |
| 33,3 s | Chaque pièce à sa place. | la ligne bleue sort du tableau |
| 38,2 s | Chaque paiement contrôlé. | la ligne verte ; le RIB modifié est suspendu |
| 39,4 s | Vous validez. | le gros bouton bleu |
| 42,8 s | Omega. Le logiciel qui fait le travail. | la signature |

Toutes les données sont déjà publiées sur le site. Si Teo accepte, chaque autre film prend une autre de ses vidéos et une seule capacité du produit.

---

# Les histoires et les textes

22/12/2026, après le retour de Teo : le visuel lui va, « les textes et l'histoire sont pas bonnes, il faut faire un vrai travail là-dessus ». **Ce fichier remplace les textes de `scripts/`.** La DA est celle de l'étalon (`FINITIONS.md`, en tête) : une interface de logiciel, jamais un objet réel.

## Ce qui n'allait pas

1. **Personne dans l'histoire.** « Le stock est réservé. La livraison part. La facture est prête. » : on suit un document, pas quelqu'un. Rien à perdre, rien à gagner, donc aucune raison de regarder la phrase suivante.
2. **Le texte répétait l'image.** Écrire « La facture est prête » à côté d'une facture ne dit rien de plus que la facture.
3. **Des formules.** « La fin du mois commence le premier », « Vous dirigez. Omega veille » : on les relit pour les comprendre, puis on les oublie.
4. **Tout, dans chaque film.** Factures, banque, stock, réponses : sept films, un seul propos.

## Ce que dit la recherche

| Source | Ce qu'on en garde |
|---|---|
| Dayflow, le film que Teo aime (texte relevé à l'image) | dit ce que c'est dès la première seconde ; répète une seule transformation, de plus en plus grande (« Your day… Into a timeline. Your week… Into a story ») ; finit sur une conviction (« Your work shouldn't be invisible. ») |
| La vidéo de notre page d'accueil, dont Teo trouve le texte « un petit peu bien » | elle parle à quelqu'un (« Et au milieu, il y a vous. »), pose une question simple, puis répond |
| Matthew Dicks, conteur ([entretien](https://www.artofmanliness.com/articles/how-to-tell-better-stories/), [épisode](https://www.lennysnewsletter.com/p/how-to-tell-better-stories-matthew)) | une histoire tient dans un seul instant où quelque chose change ; on écrit la fin d'abord, et **le début est son contraire** ; à chaque ligne, le spectateur doit se demander quelque chose |
| Harry Dry, rédacteur ([résumé de sa méthode](https://www.demandcurve.com/newsletters/growth-newsletter-202)) | trois questions par ligne : peut-on la voir ? peut-on la vérifier ? sommes-nous seuls à pouvoir la dire ? |
| Andy Raskin, récit de vente ([lecture de sa méthode](https://storydoc.com/blog/zuora-best-sales-deck-ever), [autre lecture](https://highalpha.com/the-second-greatest-sales-deck-and-pitch-ive-ever-seen/)) | on commence par ce qui change, pas par le produit ; le but n'est pas d'avoir le produit, c'est ce qu'il rend possible |
| « Parisian Love », Google, 2010 ([description](https://www.computerworld.com/article/1429491/google-goes-deep-for-the-super-bowl.html)) | une histoire d'amour, de la rencontre aux nuits du premier enfant, racontée par des recherches tapées une à une : pas de visage, pas d'explication, le spectateur relie les points |
| Cours de rédaction publicitaire ([CUNY](https://pressbooks.cuny.edu/copywriting/?p=785), lu en extrait) | une publicité où les mots décrivent l'image ennuie ; il faut que les deux ensemble disent une troisième chose |
| Relevé sur 124 publicités de logiciels ([Advids](https://advids.co/blog/silent-autoplay-text-on-screen-formula)) | 40 mots à l'écran en général ; l'étude décrit, elle ne mesure pas ce qui marche |

**Les mots des dirigeants**, étude [Bpifrance Le Lab du 30 juin 2026](https://presse.bpifrance.fr/bpifrance-le-lab-devoile-les-nouveaux-visages-de-la-solitude-des-dirigeants-de-pme-eti-entre-incertitudes-et-quete-de-sens/?lang=fra) (917 réponses, 24 dirigeants interrogés). À garder en tête en écrivant, jamais à citer dans un film :

- « On passe plus de temps à gérer des problèmes administratifs qu'à faire notre vrai métier. »
- « Mon souci en tant que chef d'entreprise, c'est de produire, de vendre et de satisfaire mes clients et pas passer ma vie à remplir des documents… »
- « On nous propose des outils qui permettent d'aller plus vite, mais du coup, on nous demande aussi plus de choses derrière. Donc finalement ça ne simplifie pas les choses. »

## L'idée commune

**Aujourd'hui, c'est vous qui travaillez pour votre logiciel. Omega travaille pour vous.** Chaque film montre ce renversement chez quelqu'un de différent. Tous finissent par la même phrase.

## Neuf règles d'écriture

1. **Quelqu'un, un moment.** On sait qui, et quand, dès la première phrase.
2. **Quelque chose à perdre.** Un client, une soirée, un métier.
3. **La fin est le contraire du début**, si possible avec les mêmes mots.
4. **La phrase ne décrit jamais l'image.** Si on la comprend en regardant, on l'enlève.
5. **Un seul propos par film.** Le reste ira dans un autre.
6. **On doit pouvoir la dire à voix haute**, à quelqu'un, en face, sans sourire de gêne.
7. **Voir, vérifier, être seul à le dire.** Deux « non » sur trois : la ligne sort.
8. **Du silence.** Au moins un passage de trois secondes sans texte, là où l'interface travaille seule.
9. **Rien que le logiciel ne fasse.** Chaque promesse renvoie à une page du site. Les personnes et les situations sont inventées, jamais un résultat.

## Contrôle à froid, 22/12/2026

Deux lecteurs simulés (une dirigeante de PME de négoce, un directeur de création) ont lu douze textes sans savoir lesquels étaient les anciens. Ils ont choisi le nouveau texte pour les films 2, 3, 4, 5 et 6, avec une avance nette, et se sont partagés sur le film 1. Le film 10 ne leur a pas été montré. Leurs critiques ont servi à réécrire tous les textes ci-dessous ; **ces versions finales n'ont pas été relues par eux.** Corrigé grâce à eux :

- la morale avant la signature a sauté : la chute suffit ;
- le film 2 ne raconte plus un appel manqué, c'était déjà le film 3 ;
- « Un ERP range. Un ERX exécute. » n'était pas compris : le mot n'apparaît plus que dans le film 1, avec son explication ;
- le nom Lemaire est aussi celui d'une maison de mode : remplacé dans les phrases.

## Les sept textes

Une ligne = une phrase à l'écran. « // » = trois secondes sans texte, l'interface seule travaille. Colonne de droite : la seule carte de logiciel qu'on voit.
Tous finissent par : **Omega. Le logiciel qui travaille pour vous.** Réserver un appel, offert. omegaai.fr

### 1. Le logiciel qui attend · univers `calme` puis touches

| Phrase | À l'écran |
|---|---|
| Vous avez pris un logiciel pour gagner du temps. | paysage net, « logiciel » en pastille |
| Depuis, c'est vous qui le remplissez. | un formulaire vide, le curseur dans le premier champ |
| Il est 19 h. Il vous réclame encore une facture. | le même formulaire, un champ obligatoire en rouge |
| // | le formulaire se remplit seul, champ après champ |
| Omega l'a déjà lue. Enregistrée. Rapprochée de la banque. | trois lignes qui se cochent |
| Il n'attend que votre accord. | une seule question, deux boutons, le curseur sur « Oui » |
| Un ERP enregistre ce que vous saisissez. Omega est un ERX : il exécute. | la phrase seule |
| Il est 19 h. Il travaille. Vous, non. | paysage net, la même heure |

### 2. Il nous en reste combien ? · univers touches serrées (`ref5`)

| Phrase | À l'écran |
|---|---|
| « Il nous en reste combien ? » | la question dans une bulle de discussion |
| « Douze », dit le dépôt. | carte Stock du dépôt : 12 |
| « Quinze », dit le bureau. | carte Stock du bureau : 15, à côté de la première |
| Et vous venez d'en promettre quatorze à un client. | un devis signé : 14 |
| Personne ne ment. Personne ne regarde au même endroit. | les deux cartes, le curseur va de l'une à l'autre |
| // | les deux cartes glissent l'une sur l'autre et n'en font plus qu'une |
| Avec Omega, le dépôt et le bureau voient la même chose. | une seule carte, deux pastilles « Dépôt » et « Bureau » |
| « Il nous en reste combien ? » | la même bulle qu'au début |
| « Douze », disent les deux. | deux réponses, le même chiffre |
| Vous en promettez douze. | le devis : 12, disponible |

### 3. Claire · univers `nuages` et blanc · **c'est l'étalon, déjà en images**

| Phrase | À l'écran |
|---|---|
| Vous avez embauché Claire pour parler à vos clients. | paysage net, « Claire » en pastille |
| Lundi, elle a ressaisi des factures. | le formulaire de saisie, 4 sur 12 |
| Mardi, elle a cherché un bon de livraison. | la recherche : trois numéros proches, jamais le bon |
| Mercredi, un client a appelé. Claire n'a pas décroché. | un appel manqué |
| // | la liste de Claire apparaît |
| Omega s'occupe du reste. | la liste se coche ligne après ligne |
| // | la roue tourne d'une tâche à l'autre et finit sur le client |
| Jeudi, un client a appelé. Claire a décroché. | le même client, en ligne |
| Vous l'aviez embauchée pour ça. | paysage net |

### 4. Le client qui ne dit rien · univers `collines`

| Phrase | À l'écran |
|---|---|
| Un client qui part ne prévient pas. | paysage net |
| L'Atelier Bertin commandait tous les mois. | sa fiche : une barre par mois, régulières |
| Depuis deux mois, rien. | les deux dernières places restent vides |
| Personne ne l'a vu. Il ne s'est rien passé. | la liste des alertes du jour : vide |
| // | le curseur ne bouge plus, les places vides s'allument |
| Omega remarque ce qui manque. | la fiche remonte en tête de liste |
| « L'Atelier Bertin n'a rien commandé depuis deux mois. Je vous ai préparé un message. » | la bulle d'Omega, le message prêt |
| Vous relisez. Vous envoyez. | le bouton « Envoyer », le clic |
| Il n'était pas encore parti. | paysage net, une réponse en pastille : « Atelier Bertin a répondu » |

### 5. Que faites-vous ? · univers `calme` flou

| Phrase | À l'écran |
|---|---|
| Vous avez mis des années à trouver votre façon de travailler. | paysage net |
| Un logiciel voudrait que vous en changiez en une semaine. | une page de réglages interminable |
| // | la page se replie en un seul champ |
| Omega commence par une question. « Que faites-vous ? » | un champ de saisie, le trait clignote |
| « Nous vendons du matériel électrique, depuis deux dépôts. » | la réponse se tape |
| « Deux dépôts. Donc deux stocks. » | le menu du logiciel se construit : Stock, Dépôt nord, Dépôt sud |
| Ailleurs, le même jour. « Nous sommes un cabinet d'architectes. » | le même champ, une autre réponse |
| « Des phases, des honoraires. Pas de stock. » | un autre menu : Projets, Phases, Honoraires |
| Votre façon de travailler n'a pas bougé. Votre logiciel, si. | les deux logiciels côte à côte |

### 6. Le 31 au soir · univers clair et pastel de Dayflow

| Phrase | À l'écran |
|---|---|
| Le 31 au soir, chez vous, quelqu'un reste tard. | l'agenda du mois, le 31 entouré, 20 h 40 |
| Il cherche une facture. | une recherche qui ne donne rien |
| Elle est arrivée le 4, par mail. Personne ne l'a vue. | la boîte de réception : une pièce jointe non lue parmi d'autres |
| // | les jours défilent à l'envers, du 31 au 4 |
| Omega l'a lue le 4. Et rangée le 4. | la pièce sort du mail et devient une ligne du 4 |
| Le 31, il reste trois lignes à valider. | neuf lignes cochées, trois qui attendent |
| Le 31 au soir, chez vous, il n'y a plus personne. | l'agenda du début, 18 h 05, tout est coché |

### 10. Dimanche, 21 h · univers `mer` puis clair

| Phrase | À l'écran |
|---|---|
| Dimanche, 21 h. Vous pensez déjà à lundi. | la mer le soir |
| // | une liste se tape : Saisir les factures. Pointer la banque. Préparer la commande. Passer voir Roux Conseil. |
| Lundi, 8 h. Quelqu'un est passé avant vous. | la même liste, fond clair, trois lignes cochées |
| Il n'en reste qu'une. | « Passer voir Roux Conseil » seule |
| Celle-là, personne ne la fera à votre place. | la ligne s'ouvre : un rendez-vous dans l'agenda |
| Dimanche, 21 h. Vous pensez à autre chose. | la mer le soir, la liste est vide |

