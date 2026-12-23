# Les règles des films Omega · version 2, figée le 23/12/2026

**C'est le seul fichier de règles.** Il remplace la version 1 et tout ce qui est dans `archives/`. Il est réglé sur le film que Teo a gardé comme modèle : `kit/src/videos/travail/` (« Le logiciel qui fait le travail »). En cas de doute, ouvrir ce film et faire pareil.

**Il ne bouge plus pendant la fabrication.** Une remarque de Teo se corrige partout dans le film concerné, et part à la session qui coordonne ; elle entrera dans une version 3, pour tous les films en même temps.

## 1. Un seul tableau de bord : celui de la page d'accueil

Teo, le 23/12 : « tu ne dois plus jamais utiliser le dashboard Espace 2 ou tout autre dashboard différent de notre dashboard, donc celui qui est sur Omega accueil ».

1. **Un écran d'Omega est une fenêtre de la page d'accueil, photographiée. Rien d'autre.** Jamais Espace 2, jamais Espace 3, jamais un écran dessiné de mémoire, jamais un écran repris d'une vidéo ou de 21st.dev.
2. Les fenêtres sont prêtes dans `kit/public/ecrans/`, à 3 points par pixel. On les pose avec `kit/src/kit/omega.tsx` :

| Fenêtre | Ce qu'on y voit | Morceaux qui s'animent |
|---|---|---|
| `fiche` | la fiche d'un client, sans son activité | `fiche-devis`, `fiche-a1` à `fiche-a6` |
| `fiche-site` | la même, telle qu'elle est sur l'accueil | |
| `facture-0` à `facture-4` | la facture d'un fournisseur, de 2 à 6 étapes faites | `facture-bouton`, `facture-case`, places `facture-c3` à `c6` |
| `groupe-laurent`, `groupe-alpes`, `groupe-tous` | les paiements à venir d'une société, d'une autre, de toutes | places `groupe-n-alpes`, `groupe-n-sci`, `groupe-n-holding` |
| `demande` | la demande d'un client, réponse et agenda | |
| `paiements` | les paiements à venir, comme sur l'accueil | |
| `tresorerie` | la trésorerie du mois | |

3. **Un autre texte dans une fenêtre ?** Il se pose dans la vraie page, avant la photo : une fonction de plus dans `outils/ecrans.cjs`. Jamais un rectangle blanc et un texte collés par-dessus l'image.
4. La fenêtre « Relances de novembre » de l'accueil ne se montre pas : on ne parle ni de relance, ni d'impayé, ni de recouvrement.
5. « Jura Services » est remplacé par « SCI des Quais » : on ne nomme pas la région.
6. Une fenêtre se voit **entière**, ou en **gros plan franc** sur une seule colonne. Jamais coupée au bord par accident, jamais penchée, jamais assombrie.
7. Les outils des autres (tableur, vieux logiciel, téléphone), dans la partie « problème », se dessinent : ils ne sont pas Omega, et ils n'en ont pas l'air.

## 2. Posé veut dire immobile

Teo, le 23/12 : « les trucs bougent, le dashboard flotte et se déplace un petit peu dans les airs au lieu d'être fixe ».

1. **Une fois arrivé, un élément ne bouge plus d'un pixel** jusqu'à son départ : ni zoom lent, ni dérive, ni flottement, ni respiration, ni lumière qui tourne derrière. `tient(cles, a, b)` de `kit/src/videos/film/suit.ts` fige un trajet entre deux images.
2. **Ça se mesure** : `outils/repos.py`. Écart 0 pendant chaque repos, hors de ce qui travaille vraiment (une lettre tapée, une ligne qui s'ajoute, un curseur).
3. Une barre de saisie ne se voit que pendant la frappe. Un curseur entre, clique, ressort ; il n'attend pas sur l'écran.

## 3. L'histoire

0. **Une idée d'Omega par film.** La liste, les faits exacts et la façon d'écrire sont dans `IDEES.md`. Le texte se fait et se relit avant toute image.
1. **Une scène d'abord.** Le spectateur doit se dire « c'est moi » avant six secondes. Une peur, une habitude, une question : ce qui sert l'idée du film.
2. **Un seul fil** : une chose arrive (un devis signé, une facture reçue, une demande), et on la suit jusqu'au bout. Pas de liste de fonctions.
3. **Des phrases qu'une personne dirait**, avec un sujet et un verbe : « Un client signe son devis. », « Vous n'avez rien tapé. ». Pas de phrase à trous, pas de slogan plat (« Tout votre groupe, réuni »).
4. **À qui** : dirigeants et groupes de plusieurs sociétés.
5. **Le héros est le produit.** Omega est un ERX : il fait le travail, décharge les équipes, réunit tout.
6. Les données d'un plan à l'autre se suivent : même client, même montant, même nombre d'articles (Anne-Marie Roux, Roux Conseil, 18 articles, 5 450 € HT ; Papeteries Dumas ; Maison Laurent, Alpes Distribution, SCI des Quais). Rien d'inventé qui ressemble à un résultat ou à un client.
7. Vouvoiement. « logiciel », « système » ou « ERX », jamais « moteur ». Aucun superlatif, aucune promesse chiffrée, aucune marque tierce, ni FILED, CASHD, REPUT, OFFLOAD.
8. Une minute au plus.

## 4. L'image

1. **Une seule chose à lire par écran.** Le reste ne se lit pas ou n'est pas là.
2. **Fond blanc, du premier au dernier plan.** Teo, le 23/12 : « j'aime pas les fonds noirs, garde blanc ». Le problème, le logo et l'adresse aussi. Une lumière pêche très claire est permise derrière un titre. Si la vidéo suivie est sombre, on garde sa mise en page et son rythme, et on la passe en clair : `<Clair.Provider value={true}>` (`extrait/base.tsx`) le fait pour les pièces communes. **Aucun pavé sombre** non plus, ni carte noire.
3. **Une seule couleur d'habillage par film**, et des gris. Les vraies fenêtres gardent les leurs. Pas de pastilles d'icônes de couleur dessinées en plus.
4. Phrase posée : 57 à 66 px en 1280 à côté d'un écran, 46 px au-dessus. Un cran plus petit que l'envie : Teo trouve vite un texte « un tout petit peu trop gros ».
5. **Le niveau de détail est celui de la vidéo suivie** : police, graisse, interlettrage, filets, ombres, rayons, icônes. On compare les deux images en grand, côte à côte.
6. Pas de flèche ni de trait qui traverse une phrase. À la place : un bloc de couleur derrière le mot.
7. Pas d'objet 3D naïf, pas de personne, pas de visage, pas de néon.

## 5. Les transitions

Teo : « les transitions, c'est bien » pour le film modèle. Les garder comme elles y sont.

1. **Aucun flou de mouvement**, aucun flou à l'arrivée ou au départ.
2. On n'anime que `transform`, `opacity` et `clip-path`. Jamais `top`, `left`, `width`, `font-size` : ça saute d'un pixel à l'autre.
3. Les trajets sont ceux mesurés sur l'exemple, dans `travail/base.tsx` : `entre`, `monte`, `vient`, `fuit`, `glisse`. Pas de courbe inventée.
4. **On part vite, on finit doucement, on s'arrête net.** Aucun rebond. L'écran suivant arrive dans le sens où le précédent est parti.
5. Un écran qui change d'état (un clic, une autre société) change **d'un coup**, en une ou deux images, comme un vrai logiciel : un fondu long montre deux textes l'un sur l'autre.
6. Rien d'un écran voisin ne dépasse à l'arrêt.
7. Une phrase reste au moins une seconde et demie. Une fenêtre entière, au moins une seconde avant qu'on s'en approche.

## 6. Le son

Musique originale (`outils/son.py`, modèle `outils/son-travail.json`), jamais celle de la vidéo suivie. Un clic par clic, une coche par ligne qui s'ajoute, un impact pour les deux ou trois vrais temps forts. −14 LUFS, crête sous −1 dB. Pas de voix.

## 7. La fabrication

0. **Le texte seul**, écrit avec `IDEES.md`, relu par la session qui coordonne.
1. **L'histoire en dix lignes** (une par plan : la phrase, l'écran, ce qui se passe), relue avec le § 3.
2. **Une image par plan**, regardée en grand, à côté de la vidéo suivie.
3. **Brouillon en demi-taille**, puis trois contrôles : `outils/repos.py` (immobile), `outils/sauts.py` (image isolée, saut hors d'une coupe voulue), et chaque passage à l'œil, une image sur deux.
4. Recommencer jusqu'à ne plus rien trouver.
5. **Rendu final à `--scale=2`, réduit ensuite en 1920 × 1080**, 60 images par seconde : c'est ce qui rend les textes et les mouvements lisses. Le découper en trois morceaux lancés ensemble.
6. **Avant le montage, `outils/trous.py`** : rendu final contre brouillon. Le rendu en grand perd parfois des morceaux d'image sans prévenir (vu : deux images blanches au milieu d'un plan). Refaire seulement les images signalées.
7. **Ombre d'une grande fenêtre** : en grand, le navigateur coupe net une ombre CSS très floue. `Fenetre` est corrigée (23/12). Pour toute autre grande carte, poser `Ombre` (`kit/src/kit/ombre.tsx`) à la place du `boxShadow` flou ; `outils/ombres.py` fait la même chose en image.
8. **Un `Morceau` posé sur une fenêtre à une échelle non entière tremble d'un demi-pixel à l'arrêt** (vu dans les films 7 et 10, `repos.py` le signale). Photographier plutôt la fenêtre entière dans chaque état.
9. **Compression** : partir des images du rendu et ne comprimer qu'une fois ; deux passages font battre les textes immobiles. Réglage le plus calme mesuré : `-crf 13 -x264-params pbratio=1.0:ipratio=1.0:deblock=-1,-1`. Contrôle : `outils/battement.py`.
10. Envoi à Teo depuis la session du film, avec ce qui n'a pas été vérifié (son non écouté, lecture continue non regardée).

## 8. Ce qui a déjà été refusé, pour ne pas le refaire

| Ce qui a été fait | Ce que Teo a dit | Ce qu'on fait |
|---|---|---|
| des captures d'Espace 2 | « arrête, c'est le dashboard de la page d'accueil » | § 1 |
| des écrans dessinés à la main | « utilise les vrais dashboards d'Omega » | § 1 |
| un zoom lent sur l'écran posé | « il flotte, au lieu d'être fixe » | § 2 |
| cinq fonctions en une minute | « le contenu qu'on vend, c'est pas ouf » | § 3 |
| des fonds noirs, au début et pour le logo | « j'aime pas les fonds noirs, garde blanc » | § 4.2 |
| une grande barre noire avec une phrase | « ça fait un pavé, c'est moche » | § 4.2 |
| du flou aux passages | « pas encore assez smooth » | § 5 |
| police, tailles et graphiques approchés | « la vidéo n'est pas 1:1 dans le sens du détail » | § 4.5 |
| des textes énormes | « un tout petit peu trop gros » | § 4.4 |
| une flèche au feutre sur la phrase | « ça ne fait pas très pro » | § 4.6 |
| une vidéo qui ne suit aucun exemple | « ça ne ressemble en rien aux vidéos que je t'ai montrées » | § 4.5 |
| une histoire de relance de facture | « c'est de la merde » | § 1.4 |
| des textes plats, la même histoire dans tous les films | « leurs textes sont un peu trop nuls, ça ne montre pas l'idée d'Omega » | `IDEES.md` |

## 9. Ce qui ne se fait jamais

- Aucun fichier de la vidéo suivie, de 21st.dev ou d'un tiers dans nos films ou dans le dépôt. **Le dépôt est public** : pas de `.mp4`, pas de planche qui montre l'image d'un tiers.
- 21st.dev : une requête à la fois ; arrêt dès que la réponse contient « challenge » ; rien de payant.
- Travailler sur sa branche, ajouter ses fichiers chemin par chemin (`git add -A` est interdit). Rien sur `main`, pas de PR, pas de déploiement. Aucun nom de modèle d'IA dans les fichiers.
- Ne jamais dire « fini » d'un film dont un passage n'a pas été regardé, ni « le son est bon » sans dire qu'il n'a pas été écouté.
