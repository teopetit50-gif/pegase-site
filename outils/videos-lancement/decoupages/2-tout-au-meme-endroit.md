# Film 2 · Tout au même endroit

Le film : `kit/src/videos/Film2.tsx`. Ses vingt-sept images posées : `kit/src/videos/Cadres2.tsx`, pièces dans `kit/src/kit/Ensemble.tsx` et `kit/src/kit/Plis.tsx`, planche dans `livraisons/cadres-2.jpg`. Ce découpage remplace « Un seul stock », abandonné le 22/12.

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
| 7 | holo 9,4 | la boule et huit services autour, pastilles blanches, floues derrière | |
| 8 | holo 11,2 | Omega | |
| 9 | holo 12,6 | la recherche « Lemaire » en très gros plan | |
| 10 | holo 14,4 | le symbole en volume, « Devis D-0312, accepté » | |
| 11 | holo 16,0 | Ventes, la carte « Devis accepté » | 7759 |
| 12 | northline 5,4 | le bouton « Transformer le devis » et trois choix | 28522 |
| 13 | notion 12,4 | deux cartes : le devis à gauche, une ligne vide à droite | 53499, aperçu seulement |
| 14 | notion 14,6 | la carte de droite passe devant, la facture vient de s'y écrire, en bleu | 53499, aperçu seulement |
| 15 | holo 19,0 | Comptabilité, trois comptes, un en bleu | 53499, aperçu seulement |
| 16 | northline 8,2 | le devis et la facture, reliés ; la lumière court sur le fil | 49292 |
| 17 | holo 22,8 | « Tout est à jour », sept grandes affiches coupées par le bord, sans texte | |
| 18 | holo 24,3 | « Le jour » devant la vallée | |
| 19 | holo 25,3 | « La nuit » | |
| 20 | holo 26,9 | la liste qui défile, « La facture est prête. » | |
| 21 | lovable 9,3 | une seule carte : le devis et ses trois étapes | 8597 |
| 22 | holo 30,9 | « Omega relie tout » | |
| 23 | holo 33,4 | « 14 factures à encaisser », au milieu des affiches | |
| 24 | holo 36,6 | le téléphone dans la lumière plissée, « Facture prête » | |
| 25 | holo 38,9 | « Tout au même endroit. » | |
| 26 | holo 40,5 | « En banque », 54 210,36 €, devant l'escalier de lumière | |
| 27 | holo 42,5 | le logo, omegaai.fr | |

La vallée ne sert qu'aux plans 18 et 19, le jour et la nuit. Les relances ont disparu du film.

**Les données** viennent de `components/gestion/visuels.tsx`. L'escalier du plan 26 est un décor, pas un graphique. Le site ne dit pas que la livraison BL-0871 vient du devis D-0312 : même client, lien déduit.

**Écrit pour le film, à confirmer :** le menu « Transformer le devis » et ses trois choix, les boutons « Voir le devis », « Envoyer la facture » et « Envoyer ».

## Les passages

Le film est dans `kit/src/videos/Film2.tsx`, ses gestes dans `kit/src/kit/Gestes2.tsx`. 44 s, 1 320 images en base 30. Les instants du modèle sont relevés image par image à 30 i/s : départ, coupe, posé.

**Ce que Holo fait, et qu'on garde.** Il coupe peu : une forme du plan devient le plan suivant. Les mots s'écrivent lettre à lettre, en couleur puis en noir. L'image reste nette, sauf quand le mur recule.

**Ce qu'on fait autrement.** Quand Holo grossit avant une coupe puis recule après, nous gardons le même sens des deux côtés (REGLES.md, § 4, point 1) : 7 → 8, 8 → 9, 23 → 24, 24 → 25. Là où il coupe sec, une forme passe d'un plan à l'autre : 21 → 22, 22 → 23, 24 → 25.

| Passage | Image | Modèle | Coupe | Ce qui devient quoi |
|---|---|---|---|---|
| 1 → 2 | 22 | holo 0,53 · 0,77 · 1,23 | oui | « Vous » s'efface par la gauche, l'éclat s'ouvre dans le même sens |
| 2 → 3 | 55 | holo 1,47 · 2,1 | non | l'éclat s'aplatit en pastille sans changer de plis ; « achetez » remplace « vendez » |
| 3 → 4 | 94 | holo 2,33 · 3,33 | non | la pastille se tasse en un point, qui éclate en grains ; les grains dessinent le téléphone et les tuiles |
| 4 → 5 | 153 | holo 4,50 · 4,90 · 5,37 | non | tout tombe ; les pièces jaillissent du centre, bleues, puis prennent leur contenu |
| 5 → 6 | 218 | holo 6,77 · 7,17 · 7,63 | oui | les pièces sont aspirées vers un point, « Un seul » entre par la gauche |
| 6 → 7 | 248 | holo 7,97 · 8,60 | non | les lettres s'effacent par le haut, la boule naît dans leur lumière |
| 7 → 8 | 312 | holo 10,20 · 10,43 · 10,90 | oui | on plonge dans la boule, le nom arrive dans le même élan |
| 8 → 9 | 354 | holo 12,23 | oui | on fonce dans le nom ; le champ est là, vide ; « Lemaire » se tape |
| 9 → 10 | 384 | holo 12,97 · 13,00 · 13,5 | oui | la caméra recule, le même mot est dans le champ, la réponse prend sa place, le symbole monte derrière |
| 10 → 11 | 452 | holo 15,07 · 15,30 · 15,77 | non | le symbole file en haut à droite avec la lumière, la réponse tombe à gauche ; la carte monte avant qu'ils soient sortis |
| 11 → 12 | 496 | bond 6,76 · 7,75 | non | la carte se ferme sur son bouton, qui devient celui du menu ; la plaque de lumière devient tout l'écran ; les choix se déroulent dessous |
| 12 → 13 | 540 | bond 6,76, à l'envers | non | le menu devient la carte « Factures », celle du devis sort de derrière le bouton |
| 13 → 14 | 572 | notion 12,4 à 14,6 | non | la caméra glisse à droite ; la ligne vide s'écrit, puis passe au bleu |
| 14 → 15 | 622 | commas 11,30 à 12,20 | invisible | on plonge dans la ligne bleue, on ressort de la ligne bleue des comptes |
| 15 → 16 | 656 | holo 16,60 · 17,20 | non | la page monte, le devis et la facture sont dessous ; le fil se tire, la lumière y court |
| 16 → 17 | 704 | holo 21,27 · 22,80 | non | la carte « Facture » devient l'interrupteur ; il s'allume, la phrase et les affiches jaillissent |
| 17 → 18 | 757 | holo 23,53 · 24,13 | non | la caméra recule : le mur n'était que l'écran posé dans la vallée |
| 18 → 19 | 788 | holo 24,5 · 25,4 | non | la lumière baisse, « La nuit » remplace « Le jour » |
| 19 → 20 | 832 | holo 25,77 · 26,20 · 26,63 | non | la fenêtre se referme en pastille, la pastille devient le point de la liste |
| 20 → 21 | 896 | holo 28,20 · 28,37 · 28,73 | non | le point gonfle et devient la lumière derrière la carte ; les étapes se cochent |
| 21 → 22 | 956 | holo 30,47 · 30,70 · 30,93 | non | la carte rentre dans la tuile Omega, la phrase s'écrit devant |
| 22 → 23 | 1000 | holo 31,53 · 31,77 · 32,23 | non | la phrase s'efface, la tuile grandit et s'ouvre sur un seul nombre |
| 23 → 24 | 1070 | holo 35,23 · 35,70 | oui | on fonce vers la carte, le téléphone arrive dans le même élan et se redresse |
| 24 → 25 | 1131 | holo 37,70 | invisible | on plonge dans le blanc de l'écran, qui devient la page |
| 25 → 26 | 1201 | holo 39,53 · 39,70 · 40,53 | oui | les mots se serrent, le solde arrive dans le même sens, les colonnes poussent |
| 26 → 27 | 1252 | holo 40,83 · 41,33 · 41,70 | non | tout tombe, le logo descend, l'adresse s'écrit |

## Le son

Bande originale, réglée dans `outils/son-film-2.json` et fabriquée par `outils/son.py`, puis baissée de 1,9 dB : −14 LUFS, crête −3,1 dB. 115,2 temps par minute, pour que les trois impacts tombent à moins de trois images d'un temps : Omega (312), les affiches (716), le solde (1201). Un clic par clic à l'écran : 534, 700, 949, 1109.
