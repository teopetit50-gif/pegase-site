# Film 4, direction 3 : « Il comprend votre entreprise », d'après une vidéo suivie plan par plan

Un seul fil, de la première à la dernière image : un devis demande 24 cartouches, il en reste 12 en stock, 200 arrivent
jeudi. Le devis est la seule pièce nette du plan 1 ; la réponse tient en trois mots au plan 25.

Une image fixe par plan, dans `kit/src/videos/Omega4Cadres.tsx` (composition `Omega4Cadres`) ; la lumière, le verre, la
boule et la main sont dans `kit/src/kit/Nuit.tsx`. Planche : `livraisons/cadres-4.jpg`, à lire de gauche à droite.

La vidéo suivie (Evey) dure 48,4 s et reste hors du dépôt. Elle donne la place, la lumière et l'ordre des plans ; les
instants sont les siens (`INSTANTS4`), sauf mention. Ce qui se lit dans les cartes suit « Une seule chose à lire »
(`FINITIONS.md`).

| Plan | Pris à | À l'écran | Seule couleur | Dessin de la carte |
|---|---|---|---|---|
| 1 | 1,3 s | « Vos outils ne se parlent pas. », six pièces, cinq floues | le devis, cerné d'ambre | la vidéo suivie |
| 2 | 2,8 s | « Omega les relie. » | le dernier mot | |
| 3 | 3,8 s | « Voici Omega. » et la boule | la boule | |
| 4 | 4,8 s | « Il comprend votre entreprise. » | la boule | |
| 5 | 6,8 s | « Voyez comment il travaille. » | | |
| 6 | 8,4 s | « Vos règles », trois lignes | « Achat de plus de 500 € », violet | 21st.dev 23792 |
| 7 | 10,8 s | « Ce qu'il lit » : une ligne prise, deux lisibles, les autres s'effacent | « Vos commandes », violet | 21st.dev 38984 |
| 8 | 11,3 s | « Déposez vos fichiers. » dans sa zone en tirets | le fichier, vert | 21st.dev 47199 |
| 9 | 12,8 s | Bouton « Relier mes données » | le bouton | |
| 10 | 15,0 s | « Il relie ce qui va ensemble. », trois pièces entières | le stock, ambre | 21st.dev 1600 |
| 11 | 16,6 s | Planning pâle, « Il sait qui est là jeudi. » | la case de Julie M., bleue | la vidéo suivie |
| 12 | 19,0 s | La commande BC-0119 qu'il lit : tout est en barres grises, sauf « 200 cartouches, jeudi » | le surlignage, violet | 21st.dev 12023 et 27942 |
| 13 | 22,0 s ; taille du texte et champ de Lovable, 14,0 s et 20,3 s | Une question, une réponse, ce qu'il en fait | la dernière réplique | 21st.dev 43111 |
| 14 | 24,8 s | « Puis vous voyez tout. » | | |
| 15 | 26,6 s ; ligne qui sort, comme dans `Presentation` | Le devis D-0314 sort d'un tableau gris et flou | la ligne, violette | 21st.dev 25157 |
| 16 | 28,3 s | 1 384,32 €, quatre étapes | « Stock », ambre | 21st.dev 7714, étapes de 641 |
| 17 | 29,8 s ; deux lignes pâles, une nette : Lovable, 38,1 s | « 200 arrivent jeudi. » | « jeudi. », vert | 21st.dev 19160 |
| 18 | 31,4 s | La main sur « Relire » | le bouton, ambre | la carte du plan 16 |
| 19 | 32,5 s | « Relisez avant l'envoi. », un bouton | « Valider », ambre | 21st.dev 34745 |
| 20 | 34,6 s ; bulle sur une barre : Lovable, 35,6 s | 12 en stock contre 24 demandées | la barre du stock, ambre | 21st.dev 47763 |
| 21 | 37,0 s | « Donnez une consigne. », un champ, un bouton | « Enregistrer », violet | 21st.dev 34745 |
| 22 | 38,3 s | « La règle est enregistrée. », câbles de lumière | | |
| 23 | 39,8 s | Médaillon coché | | |
| 24 | 41,8 s ; la question seule : Attio, 2,3 s | « Puis-je livrer Bertin & Cie ? » | la boule | |
| 25 | 43,6 s | « Oui, dès jeudi. », trois pièces allumées avec leur chiffre | la boule | |
| 26 | 45,6 s | « Il comprend votre entreprise. », les trois pièces à la place du « o » | | |
| 27 | 47,0 s | Signature Omega, « Réserver un appel », omegaai.fr | la boule | |

## Réglages

- Titres : 76 à 84 px sur 1920 (89 à 126 px dans la vidéo suivie). La phrase en biais du plan 11 est à 63 px avant la
  perspective.
- Texte des cartes : 44 à 104 px, au-dessus de celles du film 3 (36 à 72 px). Conversation du plan 13 : 68 px, la taille
  de Lovable. Sous 44 px, il ne reste que les pièces du plan 1, le fond du planning, le sous-titre du plan 8 (40 px) et
  l'adresse du site (34 px).
- Agrandissement des composants 21st.dev, mesuré sur leur code : 23792 × 3,7 ; 38984 × 4, texte × 5,8 ; 47199 × 4,3 ;
  1600 × 5,8 ; 7714, chiffre × 5 ; 641, l'ordre des étapes ; 19160, texte × 5,1 à 7,4 ; 34745 × 2,6 ; 47763 × 4,3. Du
  43111 viennent le verre et le filet, du 25157 les colonnes, des 12023 et 27942 le dessin, pas les tailles.
- Les plans 8, 10, 15 et 20 ont d'abord été dessinés d'après la vidéo, puis accordés à leur composant. Le plan 11 n'en a
  pas : le planning n'y est qu'un fond.
- Aucune carte du film 3 n'est reprise : ni chiffre avec sa barre, ni liste cochée, ni roue, ni anneau, ni pile.
- Aucun visage. La boule porte le symbole Omega au plan 12 et sur la signature.

## D'où viennent les données

- `components/gestion/visuels.tsx` (page Gestion) : devis D-0314 et ses 24 cartouches, commande BC-0119 (200 cartouches,
  jeudi 26 novembre), factures F-2044, F-2048, F-2049 et F-2053, livraison BL-0871, article CE-N01 (12 en stock),
  planning de la semaine du 23 novembre 2026, conversation.
- Accord du responsable, au-delà de 500 € : `components/accueil-v3/vignettes.tsx`.
- Un envoi attend un clic : `components/il-analyse/textes.ts`. La comptabilité est toujours validée :
  `components/gestion/textes.ts`.
- Déduit de ces données, et non écrit tel quel sur le site : « Oui, dès jeudi. », les trois phrases de « Ce que l'agent a
  compris », la consigne du plan 21, et l'étape « Stock » du plan 16 remplie à moitié (12 sur 24).
