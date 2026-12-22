# Film 2, « Un seul stock », calqué sur Holo

Vidéo suivie : Holo (`https://www.motionstash.io/v2/films/holo.mp4`), 44,6 s, 1280 × 720 à 30 i/s, validée par Teo le 22/12/2026. Capacité montrée : **un seul stock, le même partout**.
Code : `kit/src/videos/Cadres2.tsx` (une image posée par plan), `kit/src/kit/Plis.tsx` (la lumière), `kit/src/kit/Stock.tsx` (les écrans), `decor/traits.js`, `decor/contours.py` et `decor/volumes.py` (le symbole et les tuiles en volume).

## Ce qui fait Holo, relevé au pixel

- **Une rampe de couleurs, une seule** : blanc, #c8d8fd, #749af6 (bleu), #ba6ed0 (violet), #f65783 (rose), #ff863c (orangé). Elle remplit les lettres géantes, la pastille, la boule, le tour des écrans, les colonnes. Tout le reste est blanc et noir.
- **Des plis verticaux** de 163 px (245 sur 1920) : la lumière est vue à travers un verre cannelé. Un pli ne grossit pas l'image, il la décale vers le haut ou vers le bas, un pli sur deux, de 40 px à ses bords (60 sur 1920).
- **Un liseré bleu** autour de chaque forme remplie, qui se dissout par endroits.
- **Une lettre ronde** à « a » d'un seul étage, moyenne, serrée. Ici : Outfit (licence OFL), 500 à 600, interlettrage -0,035.
- **Du blanc nu** entre deux plans pleins : un mot, un nom, une adresse.
- Titres mesurés dans Holo : 102 à 150 px sur 1920. Les nôtres : 84 px, sur retour de Teo. Les deux mots géants, la saisie en gros plan et le nombre sont des images, pas des titres.

## Plan par plan

| Holo | À l'écran chez eux | Chez nous |
|---|---|---|
| 0,55 s | « You » géant, rempli de lumière | « Vous » |
| 1,05 s | « You built » sur l'éclat plissé | « Vous vendez. » |
| 1,95 s | « something » dans une pastille plissée | « Vous achetez. » |
| 3,4 s | « A business », téléphone et tuiles d'applications | « Votre stock bouge. », la fiche sur un téléphone, six tuiles de gestion, le symbole en volume |
| 5,9 s | « Worth knowing about », photos et étiquettes grises | « Chaque outil a son chiffre. », huit outils, des chiffres différents |
| 7,6 s | « Now » géant | « Un seul » |
| 9,4 s | la boule et les villes | la boule et les endroits qui lisent le stock : dépôt nord 8, dépôt sud 4 |
| 11,2 s | leur nom | Omega |
| 12,6 s | « domain » tapé en très gros | « encre no… » |
| 14,4 s | la mascotte et le champ | le symbole d'Omega en volume, l'article trouvé |
| 16,0 s | liste de quatre mots, l'annonce à droite | Ventes : le devis D-0314 voit les 12 |
| 19,0 s | la même liste, cinq courriels | Stock : les cinq mouvements |
| 22,8 s | « Autopilot » et l'interrupteur, mur d'images | « Votre stock est à jour », mur d'affiches de mouvements |
| 24,3 s | « All Day », l'écran sur un bureau | « Le jour », l'écran devant la vallée |
| 25,3 s | « All Night » | « La nuit », la même vallée |
| 26,9 s | la liste qui défile à droite | sept mouvements, une ligne active |
| 29,5 s | la mosaïque de photos | les huit outils du plan 5, tous à 12, autour de la fiche |
| 30,9 s | « Generating » et une vignette | « Omega tient le compte » et la vignette 12 |
| 33,4 s | de grandes images flottent | la fiche, la commande, le devis |
| 36,6 s | le téléphone sur un plan de travail | le téléphone devant la vallée |
| 38,9 s | « Chief Marketing Officer » et deux mascottes | « Un seul stock, le même partout. », le symbole et une tuile |
| 40,5 s | le nombre géant devant l'escalier de lumière | « En stock » puis 212 : 12 en rayon, 200 reçus |
| 42,5 s | leur adresse | omegaai.fr |

## Données

Publiées dans `components/gestion/visuels.tsx` : article CE-N01, 12 en stock (8 au dépôt nord, 4 au dépôt sud), seuil 40, les cinq mouvements (24, 6, 66, 36, 12), BC-0119 et ses 200 unités, D-0314 et ses quatre lignes, BL-0871. Les chiffres différents du plan 5 sont d'anciens états de ce même stock : chaque outil est resté à une date.
Calculé : 212 = 12 + 200, une fois la commande reçue. Les sept colonnes du plan 40,5 s sont la montée du compteur pendant la réception, pas un historique.
