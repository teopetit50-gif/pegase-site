# Film 4, direction 3 : « Il comprend votre entreprise », d'après une vidéo suivie plan par plan

Un seul fil, de la première à la dernière image : un devis demande 24 cartouches, il en reste 12 en stock, 200 arrivent
jeudi, deux personnes sont là pour les recevoir. Quatre pièces séparées au plan 1, une seule réponse au plan 25.

Une image fixe par plan, dans `kit/src/videos/Omega4Cadres.tsx` (composition `Omega4Cadres`) ; la lumière, le verre, la
boule et la main sont dans `kit/src/kit/Nuit.tsx`. Planche : `livraisons/cadres-4.jpg`, à lire de gauche à droite.

La vidéo suivie (Evey) dure 48,4 s et reste hors du dépôt. Les instants sont les siens (`INSTANTS4`), sauf mention.

| Plan | Pris à | À l'écran | Lumière |
|---|---|---|---|
| 1 | 1,3 s | « Vos outils ne se parlent pas. » entouré du devis, de la commande, de la facture, du stock, du relevé et du planning | noir |
| 2 | 2,8 s | « Omega les relie. », dernier mot en relief lumineux | magenta et cyan, du bas |
| 3 | 3,8 s | « Voici Omega. » et la boule | blanc, cyan en haut |
| 4 | 4,8 s | « Il comprend votre entreprise. » devant la boule | blanc |
| 5 | 6,8 s | « Voyez comment il travaille. » | nuit bleue et ambre |
| 6 | 8,4 s | « Vos règles » : qui valide, à partir de quel montant, ce qui ne part jamais seul, ce qu'il fait seul | bleu et ambre, en biais |
| 7 | 10,8 s | « Ce qu'il lit » : commandes, devis, factures, stock, plannings | bleu et ambre |
| 8 | 11,3 s | « Déposez vos fichiers. », la main pose le fichier | bleu et ambre |
| 9 | 12,8 s | Bouton « Relier mes données » | magenta et cyan |
| 10 | 15,0 s | « Il relie ce qui va ensemble. » et six pièces, chacune avec son chiffre | ambre |
| 11 | 16,6 s | Planning en biais, « Il sait qui est là jeudi. » | bleu et ambre |
| 12 | 19,0 s | La fiche de l'article qu'il lit, ses questions à droite | bleu et ambre |
| 13 | 22,0 s ; taille du texte et champ de Lovable, 14,0 s | La conversation en grand, trois répliques | bleu et ambre |
| 14 | 24,8 s | « Puis vous voyez tout. » | bleu et ambre |
| 15 | 26,6 s | Tableau « Dernières pièces », quatre lignes | bleu et ambre |
| 16 | 28,3 s | Le devis D-0314 suivi en quatre étapes : devis, stock, facture, paiement | ambre |
| 17 | 29,8 s | Zoom sur « Ce que l'agent a compris » | ambre |
| 18 | 31,4 s | Zoom sur les boutons, la main sur « Corriger » | ambre |
| 19 | 32,5 s | Fenêtre « Votre relecture » | ambre |
| 20 | 34,6 s | Zoom sur les lignes, la main montre « 12 en stock » | bleu et ambre |
| 21 | 37,0 s | Fenêtre « Donner une consigne » | violet |
| 22 | 38,3 s | « La règle est enregistrée. », câbles de lumière | violet |
| 23 | 39,8 s | Médaillon coché | violet |
| 24 | 41,8 s ; la question seule, en grand : Attio, 2,3 s | « Puis-je livrer Bertin & Cie ? », les pièces éteintes | violet |
| 25 | 43,6 s | « Oui, dès jeudi. », quatre pièces allumées avec ce qu'on y lit | violet |
| 26 | 45,6 s | « Il comprend votre entreprise. », les pièces tiennent la place du « o » | violet |
| 27 | 47,0 s | Signature Omega, « Réserver un appel », omegaai.fr | noir |

## Réglages

- Titres : 76 à 84 px sur 1920 (89 à 126 px dans la vidéo suivie). La phrase en biais du plan 11 est à 63 px avant la
  perspective, pour rester à la taille de la sienne.
- Conversation du plan 13 : 68 px, la taille de Lovable.
- Tableau du plan 15 : 34 à 37 px, quatre colonnes au lieu de dix. Grand écran du plan 16 : 31 à 32 px pour le texte
  courant, puis agrandi 1,3 à 1,56 fois aux plans 17 à 21.
- Aucun visage : une pastille de couleur à la place de chaque portrait, une fiche d'article à la place de l'entretien
  filmé. Chaque pièce garde sa couleur du plan 25 au plan 26.
- La boule porte le symbole Omega au plan 12 et sur la signature.

## D'où viennent les données

- `components/gestion/visuels.tsx` (page Gestion) : devis D-0314 et ses quatre lignes, commande BC-0119, factures F-2053
  et F-2048, livraison BL-0871, article CE-N01 (12 en stock, 8 au nord, 4 au sud, seuil 40, 200 commandées), relevé de
  banque, planning de la semaine du 23 novembre 2026, conversation, 3 devis à envoyer, 14 factures en cours,
  1 860 références.
- Accord au-delà de 500 € : `components/accueil-v3/vignettes.tsx`.
- Un paiement reçu affecté seul, un envoi et un paiement qui attendent un clic : `components/il-analyse/textes.ts`.
- La comptabilité toujours validée par une personne : `components/gestion/textes.ts`.
- Déduit de ces données, et non écrit tel quel sur le site : « Oui, dès jeudi. », les trois phrases de « Ce que l'agent a
  compris » et la consigne du plan 21.
