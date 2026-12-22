# Film 4, direction 3 : les clients inactifs, d'après une vidéo suivie plan par plan

Sujet : les clients inactifs, publié sur `/offres/nouvelles-affaires`. Une image fixe par plan, dans
`kit/src/videos/Omega4Cadres.tsx` (composition `Omega4Cadres`) ; la lumière, le verre, la boule et la main sont
dans `kit/src/kit/Nuit.tsx`. Planche : `livraisons/cadres-4.jpg`, à lire de gauche à droite.

La vidéo suivie dure 48,4 s et reste hors du dépôt. Les instants ci-dessous sont les siens (`INSTANTS4`).

| Plan | Instant | À l'écran | Lumière |
|---|---|---|---|
| 1 | 1,3 s | « Des clients s'éloignent. » entouré de fiches, d'agendas et de messages vocaux | noir |
| 2 | 2,8 s | « Omega les recontacte. », dernier mot en relief lumineux | magenta et cyan, du bas |
| 3 | 3,8 s | « Voici Omega. » et la boule | blanc, cyan en haut |
| 4 | 4,8 s | « L'agent relit votre base clients. » devant la boule | blanc |
| 5 | 6,8 s | « Voyez comment il travaille. » | nuit bleue et ambre |
| 6 | 8,4 s | Formulaire « Règles de vos relances » | bleu et ambre, en biais |
| 7 | 10,8 s | Liste « Motifs de relance », la main choisit | bleu et ambre |
| 8 | 11,3 s | « Déposez votre base clients. », la main pose le fichier | bleu et ambre |
| 9 | 12,8 s | Bouton « Préparer les relances » | magenta et cyan |
| 10 | 15,0 s | « Chaque client reçoit son propre message. » et six clients | ambre |
| 11 | 16,6 s | Agenda en biais, « La vague part mardi à 9 h. » | bleu et ambre |
| 12 | 19,0 s | Le message au Garage Martin s'écrit, à côté de « Vos consignes » | bleu et ambre |
| 13 | 22,0 s | Zoom sur les consignes | bleu et ambre |
| 14 | 24,8 s | « Votre liste est prête à 7 h 30. » | bleu et ambre |
| 15 | 26,6 s | Tableau « Clients à relancer » | bleu et ambre |
| 16 | 28,3 s | Fiche du Garage Martin | ambre |
| 17 | 29,8 s | Zoom sur « Pourquoi le relancer » | ambre |
| 18 | 31,4 s | Zoom sur les boutons, la main sur « Relire le message » | ambre |
| 19 | 32,5 s | Fenêtre « Votre relecture » | ambre |
| 20 | 34,6 s | Zoom sur le message préparé | bleu et ambre |
| 21 | 37,0 s | Fenêtre « Donner une consigne » | violet |
| 22 | 38,3 s | « La règle est enregistrée. », câbles de lumière | violet |
| 23 | 39,8 s | Médaillon coché | violet |
| 24 | 41,8 s | « 8 clients se taisent. », silhouettes grises | violet |
| 25 | 43,6 s | « 8 relances sont prêtes. », pastilles de métier | violet |
| 26 | 45,6 s | « Retrouvez vos clients. », les pastilles tiennent la place du « o » | violet |
| 27 | 47,0 s | Signature Omega, « Réserver un appel », omegaai.fr | noir |

## Réglages

- Titres : 76 à 84 px sur 1920 (89 à 126 px dans la vidéo suivie). La phrase en biais du plan 11 est à 63 px avant la
  perspective, pour rester à la taille de la sienne.
- Aucun visage : une pastille à icône de métier à la place de chaque portrait, un message qui s'écrit à la place
  de l'entretien filmé.
- La boule porte le symbole Omega dans la fiche « Agent Omega » et sur la signature.

## D'où viennent les données

- Règles de relance, 7 h 30 et mardi 9 h : `lib/produits/reprise.ts`.
- Déclencheur « en retard sur son rythme » : `components/espace/offload/etats.ts`. La règle « douze mois sans
  commande » du site appartient à un autre exemple ; elle contredirait le Garage Martin, relancé après 64 jours.
- « 8 », Menuiserie Roux, Plomberie Garnier, Garage Lemaire : `components/accueil-v3/vignettes.tsx`.
- Garage Martin, Froid Services Ouest, Transports Rival, Menuiserie Dubreuil :
  `components/espace/offload/exemples.ts` et `etats.ts`.
- 7 632 €, 6 605 € et 7 908 € par an sont calculés : panier × 365 ÷ rythme.
- Tout est daté du mardi 22 décembre 2026.
