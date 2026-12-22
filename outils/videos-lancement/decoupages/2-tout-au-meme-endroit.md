# Film 2 · Tout au même endroit

Vingt-sept images fixes, code dans `kit/src/videos/Cadres2.tsx`, pièces dans `kit/src/kit/Ensemble.tsx` et `kit/src/kit/Plis.tsx`, planche dans `livraisons/cadres-2.jpg`. Ce découpage remplace « Un seul stock », abandonné le 22/12.

**L'histoire.** Vous vendez, vous achetez, tout est dispersé. Omega arrive. On suit un devis accepté, D-0312 de Lemaire SAS : la livraison, le stock, la facture et l'écriture suivent. Les pièces éparses du début tiennent à la fin dans une seule carte.

**Une seule chose à lire** (Teo, 22/12 au soir : « il y a trop d'infos dessus »). Une carte par image, trois lignes au plus, une seule en noir, pas de menu, un bouton noir au plus. Le tableau de bord et les fenêtres de la version précédente sont retirés. Le numéro est celui du composant 21st.dev repris.

**La couleur** (Teo, le 22/12 : « trop de couleurs, il faut plus de sobriété »). Un noir, deux gris, un seul bleu (#3672e2, celui du film de présentation). De Holo restent l'ordre, le rythme, la lumière plissée et les compositions.

| Plan | Modèle | À l'écran | Composant |
|---|---|---|---|
| 1 | holo 0,55 | « Vous » géant, rempli de lumière | |
| 2 | holo 1,05 | « Vous vendez. » sur l'éclat plissé | |
| 3 | holo 1,95 | « Vous achetez. » dans la pastille | |
| 4 | holo 3,4 | « Votre entreprise avance. », le téléphone, un nombre et six barres | 30660 |
| 5 | lovable 7,25 | « Tout est dispersé. », quatre pièces nettes, quatre floues | 28522 |
| 6 | holo 7,6 | « Un seul » géant | |
| 7 | holo 9,4 | la boule et huit services autour | |
| 8 | holo 11,2 | Omega | |
| 9 | holo 12,6 | la recherche « Lemaire » en très gros plan | |
| 10 | holo 14,4 | le symbole en volume, « Devis D-0312, accepté » | |
| 11 | holo 16,0 | Ventes, la carte « Devis accepté » | 7759 |
| 12 | northline 5,4 | le bouton « Transformer le devis » et trois choix | 28522 |
| 13 | notion 12,4 | deux cartes : le devis à gauche, une ligne vide à droite | 53499, aperçu seulement |
| 14 | notion 14,6 | la carte de droite passe devant, la facture vient de s'y écrire, en bleu | 53499, aperçu seulement |
| 15 | holo 19,0 | Comptabilité, trois comptes, un en bleu | 53499, aperçu seulement |
| 16 | northline 8,2 | le devis et la facture, reliés ; la lumière court sur le fil | 49292 |
| 17 | holo 22,8 | « Tout est à jour », le mur d'affiches, sans texte | |
| 18 | holo 24,3 | « Le jour » devant la vallée | |
| 19 | holo 25,3 | « La nuit » | |
| 20 | holo 26,9 | la liste qui défile, « La facture est prête. » | |
| 21 | lovable 9,3 | une seule carte : le devis et ses trois étapes | 8597 |
| 22 | holo 30,9 | « Omega relie tout » | |
| 23 | holo 33,4 | « 14 factures à encaisser », au milieu des affiches | |
| 24 | holo 36,6 | le téléphone dans la lumière plissée, « Facture prête » | |
| 25 | holo 38,9 | « Tout au même endroit. » | |
| 26 | holo 40,5 | « En banque », 54 210,36 €, devant l'escalier de lumière | |
| 27 | holo 42,5 | omegaai.fr | |

La vallée ne sert qu'aux plans 18 et 19, le jour et la nuit. Les relances ont disparu du film.

**Les données** viennent de `components/gestion/visuels.tsx`. L'escalier du plan 26 est un décor, pas un graphique. Le site ne dit pas que la livraison BL-0871 vient du devis D-0312 : même client, lien déduit.

**Écrit pour le film, à confirmer :** le menu « Transformer le devis » et ses trois choix, les boutons « Voir le devis », « Envoyer la facture » et « Envoyer ».

## Les passages

Rien n'est encore animé. Les instants de la colonne « modèle » sont relevés sur la vidéo, image par image à 30 i/s, autour de chaque changement de plan : départ, coupe, posé. Règle de `recherche/transitions.md` : tout l'écran accélère, la coupe tombe au plus vite, l'arrivée freine trois fois plus longtemps. Aucune image posée de la planche ne change.

**Ce que Holo fait, et qu'on garde.** Il coupe peu : une forme du plan devient le plan suivant (l'éclat devient la pastille, la boule sort d'une lettre, le mur rentre dans l'écran, le point devient la carte). Quand il coupe, la première image d'après est presque vide. Les mots s'écrivent lettre à lettre, en couleur puis en noir. L'image reste nette, sauf quand le mur recule (23,63 à 23,77) et sur les affiches du premier plan (31,77) ; c'est vu à l'œil, pas mesuré.

| Passage | Chez nous | Modèle : départ, coupe, posé | Ce qui devient quoi |
|---|---|---|---|
| 1 → 2 | 0,8 s | holo 0,53 · 0,77 · 1,23 | « Vous » s'efface par la gauche ; l'éclat s'ouvre de gauche à droite, la phrase s'y écrit |
| 2 → 3 | 1,6 s | holo 1,47 · sans coupe · 2,1 | l'éclat s'aplatit et devient la pastille ; un mot remplace l'autre à mi-chemin |
| 3 → 4 | 2,6 s | holo 2,33 · sans coupe · 3,33 | la pastille se tasse en un point qui éclate en grains ; les grains se resserrent et dessinent le téléphone, la lumière descend du haut |
| 4 → 5 | 4,9 s | holo 4,50 · 4,90 · 5,37 | la phrase tombe, le téléphone s'enfonce, le blanc gagne ; les pièces jaillissent du centre, bleues, puis prennent leur contenu |
| 5 → 6 | 7,2 s | holo 6,77 · 7,17 · 7,63 | les pièces sont aspirées vers le centre ; une image presque blanche ; « Un seul » entre par la gauche |
| 6 → 7 | 8,4 s | holo 7,97 · sans coupe · 8,60 | les lettres s'effacent par le haut et leur lumière se rassemble en boule. Chez Holo la boule est le « o » du mot ; nous n'avons pas de « o », c'est la lumière qui fait le lien |
| 7 → 8 | 10,4 s | holo 10,20 · 10,43 · 10,90 | la caméra plonge dans la boule ; coupe ; le nom arrive trop grand et recule |
| 8 → 9 | 12,2 s | holo 12,23, coupe sèche | le champ est déjà là, vide ; « Lemaire » se tape |
| 9 → 10 | 13,0 s | holo 12,97 · 13,00 · 13,5 | coupe au dernier caractère ; la caméra est loin, le symbole monte derrière le champ et tourne |
| 10 → 11 | 15,3 s | holo 15,07 · 15,30 · 15,77 | le symbole file en haut à droite, le champ tombe à gauche ; page blanche ; la liste arrive ligne à ligne, la carte monte du bas |
| 11 → 12 | 16,8 s | bond 6,76 · sans coupe · 7,75 | la carte du devis se tasse sur une seule ligne et devient le bouton ; les trois choix en sortent, l'un après l'autre |
| 12 → 13 | 18,3 s | bond 6,76, à l'envers | « Facture » est cliquée, les deux autres lignes rentrent dedans ; la ligne file à droite et ouvre la carte « Factures », celle du devis arrive par la gauche |
| 13 → 14 | 19,3 s | notion 12,4 à 14,6, sans coupe | la caméra glisse à droite, le devis passe derrière et devient flou ; la ligne vide s'écrit, puis passe au bleu |
| 14 → 15 | 20,8 s | commas 11,30 à 12,20 pour la montée du bleu | plongée dans la ligne bleue jusqu'à remplir l'écran ; on en ressort dans la ligne bleue des comptes |
| 15 → 16 | 22,2 s | holo 16,60 · sans coupe · 17,20 | la carte file vers le haut, le devis et la facture montent du bas ; le fil se tire, la lumière y court |
| 16 → 17 | 23,7 s | holo 21,27 · sans coupe · 22,80 | la carte « Facture » se referme et devient l'interrupteur, gris ; il s'allume ; la phrase et le mur d'affiches jaillissent de lui, bleus puis nets |
| 17 → 18 | 25,2 s | holo 23,53 · sans coupe · 24,13 | la caméra recule : tout le mur n'était que l'écran posé dans la vallée |
| 18 → 19 | 26,2 s | holo 24,5 · sans coupe · 25,4 | la lumière baisse pendant une seconde ; « Le jour » tombe, « La nuit » prend sa place |
| 19 → 20 | 27,7 s | holo 25,77 · 26,20 · 26,63 | la fenêtre se referme autour du mot jusqu'à n'être qu'une pastille ; la liste arrive par le côté, déjà en route |
| 20 → 21 | 30,0 s | holo 28,20 · 28,37 · 28,73 | le point bleu gonfle et devient la lumière derrière la carte ; les trois étapes se cochent |
| 21 → 22 | 32,2 s | holo 30,47 · 30,70 · 30,93 | la carte recule ; coupe ; la phrase arrive un peu trop grande |
| 22 → 23 | 33,3 s | holo 31,53 · 31,77 · 32,23 | la phrase s'efface lettre à lettre, il ne reste que la tuile ; coupe sur la même forme en grand ; la caméra recule et découvre les autres |
| 23 → 24 | 35,8 s | holo 35,23, coupe sèche, posé 35,70 | le téléphone est penché, il se redresse |
| 24 → 25 | 38,2 s | holo 37,70, coupe sèche sur du blanc | les mots s'écrivent un par un, bleus puis noirs |
| 25 → 26 | 40,1 s | holo 39,53 · 39,70 · 40,53 | les mots se serrent vers le centre ; coupe ; le solde s'écrit et finit de monter, les colonnes poussent |
| 26 → 27 | 41,8 s | holo 40,83 · 41,33 · 41,70 | tout tombe hors de l'écran ; l'adresse s'écrit |

Durée prévue : 44 s (Holo fait 44,6 s). Pièces de `Mouvement.tsx` : `Entree`, `Plongee`, `File`, `Remplit`, `monte`. À écrire : l'éclat qui s'aplatit (2 → 3), les grains (3 → 4), la lumière qui devient boule (6 → 7), la carte qui se tasse (11 → 12).

**Avant tout rendu complet :** douze images autour de chaque coupe, le modèle et nous.
