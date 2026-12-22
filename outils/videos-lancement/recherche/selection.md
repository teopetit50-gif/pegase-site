# Cinq nouvelles vidéos : les références retenues

> **Avis de Teo, 22/12/2026 : seule la vidéo 6 (Dayflow) est validée.** Il rejette les références 7, 8, 9 et 10 : « trop IA », « mal fait », « jeux vidéo ». Ne rien produire dans leur style. Il a donné ensuite **deux exemples parfaits**, Evey et acme : ils sont dans [`gout-de-teo.md`](gout-de-teo.md), avec leurs transitions lues image par image, la règle qui en sort et cinq films de la même famille à valider. Les sections 7 à 10 ci-dessous restent pour leurs mesures de mouvement, pas pour leur style.

Deuxième version du 22/12/2026. Choisies parmi les 181 vidéos du [`catalogue.md`](catalogue.md). Ce fichier se suffit : il donne pour chaque référence l'adresse, la commande, la charte mesurée, les gestes, **les transitions image par image**, le rythme et une histoire neuve. Le `../BRIEF.md` reste la règle commune.

| N° | Référence | Style en trois mots | Notre histoire | Note |
|---|---|---|---|---|
| 6 | [Dayflow](https://x.com/jerryliu/status/2073116662602342734) | pastel, feuilles, profondeur | **La clôture** : le mois se ferme jour après jour | 9,5 |
| 7 | [Treg](https://x.com/treg_ai/status/2128097126182010957) | nuit, points, jaune-vert | **Demandez.** : une question, le bon dossier | 9,5 |
| 8 | [Cloudflare](https://x.com/tjcages/status/1976657115633868884) | orange, tracé, trame | **Le plan s'agrandit** : l'activité monte, le système suit | 9 |
| 9 | [Tesseract](https://x.com/trymirage/status/2102429594804429138) | vieil écran, phosphore, photo | **Il attend** : l'ancien logiciel et son curseur | 9 |
| 10 | [qasim.motion](https://www.instagram.com/reel/DhFiJwqNVvX/) et son modèle, [john.schnei](https://www.instagram.com/reel/DfaTo2rAh1I/) | aurore, rouge puis turquoise, métamorphose | **L'alerte** : elle devient le travail fait | 9,5 |

**Ce qui change depuis la première version.** La 10 était Cardinal (papier découpé). Teo a signalé le compte Instagram `qasim.motion` : son film pour Perplexity prend la place. Les numéros 6 à 9 et leurs histoires ne bougent pas ; chacune gagne son relevé de transitions.

**À savoir sur la 10.** Le film de `qasim.motion` est une reprise presque plan pour plan de celui de `john.schnei`, qu'il cite dans sa légende. L'original est mieux fini (vrai 1920×1080, titres, anneau d'icônes, logo). **Travailler sur l'original, et prendre à `qasim.motion` son flou de mouvement.** Raison de plus pour ne reprendre ni les textes, ni les plans tels quels : deux films se ressemblent déjà.

**Comment les mesures ont été prises.** Couleurs : images extraites de la vidéo, converties en bt709 (sauf Treg, livrée en pleine échelle bt601), puis couleurs dominantes ; à cinq unités près. Rayons et tailles : en pixels, sur des extraits à l'échelle 1920×1080. Ombres : estimées à l'œil. Polices : les équivalents libres ont été affichés à côté de l'original ; les noms d'origine ne sont pas connus. Ruptures : changements brusques d'une image à l'autre, coupes et transitions très rapides confondues. **Tempo : calculé sur le signal, non écouté** ; deux valeurs quand le calcul hésite. La lecture en continu n'a pas été regardée. **Transitions** : lues image par image sur les numéros d'images de la source ; les courbes sont déduites de l'écart entre images successives.

## Préparer le travail

Toutes ces commandes ont fonctionné le 22/12/2026. Fichiers en 1920×1080, sauf la reprise de `qasim.motion` (1916×1080).

```bash
pip install -q --break-system-packages yt-dlp
R=~/ref; mkdir -p "$R"          # toujours hors dépôt
F='bv*[height<=1080]+ba/b[height<=1080]/bv*+ba/b'
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref6.mp4" https://x.com/jerryliu/status/2073116662602342734
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref7.mp4" https://x.com/treg_ai/status/2128097126182010957
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref8.mp4" https://x.com/tjcages/status/1976657115633868884
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref9.mp4" https://x.com/trymirage/status/2102429594804429138
yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -o "$R/ref10.mp4" https://www.instagram.com/reel/DfaTo2rAh1I/     # l'original
yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -o "$R/ref10-qasim.mp4" https://www.instagram.com/reel/DhFiJwqNVvX/   # la reprise
# Instagram limite les accès sans compte : si « rate-limit » s'affiche, attendre quelques minutes, ne pas insister

# planches horodatées (2 images par seconde), pour N = 6 à 10
N=6; ffmpeg -v error -y -i "$R/ref$N.mp4" -vf "fps=2,scale=480:-2,drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x6:padding=4" "$R/planche-$N-%02d.jpg"
# une transition image par image, numérotée (ici les images 453 à 470)
A=453; B=470; ffmpeg -v error -y -i "$R/ref$N.mp4" -vf "select='between(n,$A,$B)',scale=480:-2,drawtext=text='%{n}':start_number=$A:x=6:y=6:fontsize=18:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=6x3:padding=3" -fps_mode vfr -frames:v 1 "$R/transition-$N-$A.jpg"
```

Polices libres (à placer en `.woff2` dans `kit/public/polices/`, à déclarer dans `theme.ts`) :

```bash
npm i --no-save geist @fontsource/figtree @fontsource/instrument-serif @fontsource/instrument-sans @fontsource/schibsted-grotesk @fontsource/courier-prime @fontsource/baskervville @fontsource-variable/archivo
```

Chartes à ajouter à `CHARTES` (mêmes champs que les cinq premières ; une charte ne suffit pas, lire aussi la section de la vidéo) :

```ts
ref6:  { titre: "'Figtree', sans-serif",           accent: "#fc6428", papier: "#f6f4f2", haut: "#f8f8f8", bord: "#eceef4", tuile: "#fc6428", badge: "#5c78e0", clic: "#5c78e0" },
ref7:  { titre: "'Geist Pixel', monospace",        accent: "#dcfc34", papier: "#0b0b0b", haut: "#1f1f1f", bord: "#090909", tuile: "#dcfc34", badge: "#dcfc34", clic: "#dcfc34" },
ref8:  { titre: "'Schibsted Grotesk', sans-serif", accent: "#ff4801", papier: "#fef9f4", haut: "#fffefa", bord: "#fcf6f0", tuile: "#ff4801", badge: "#0c94fc", clic: "#ff4801" },
ref9:  { titre: "'Courier Prime', monospace",      accent: "#cbede1", papier: "#041c04", haut: "#0e130f", bord: "#050605", tuile: "#cbede1", badge: "#3098b4", clic: "#ffffff" },
ref10: { titre: "'Baskervville', serif",           accent: "#0cb3b0", papier: "#050505", haut: "#052323", bord: "#050505", tuile: "#ffffff", badge: "#c95c0a", clic: "#0cb3b0" },
```

Rappels du brief qui valent pour les cinq : 60 images par seconde, aucune marque ni logo tiers à l'écran, aucune personne, aucun fichier de la référence repris, chiffres de la démonstration publiée uniquement.

## Les transitions : ce que les cinq ont en commun

Relevé sur une quarantaine de passages. C'est là que se joue l'écart avec nos vidéos.

1. **La coupe se cache dans la vitesse.** Le plan qui sort accélère, la coupe tombe sur son image la plus rapide, le plan qui entre arrive déjà en mouvement et ralentit. Jamais une coupe entre deux plans immobiles.
2. **Un élément survit toujours.** Le mot, le curseur, la carte ou le fond passe d'un plan à l'autre au même endroit de l'écran. L'œil suit l'objet, il ne voit pas la coupe.
3. **Sortie plus courte que l'entrée.** Sortie en 4 à 10 images, entrée en 12 à 20, avec 2 à 6 images de recouvrement. Le nouveau commence avant que l'ancien ait fini.
4. **Le contenu arrive pendant que la boîte grandit encore**, jamais après.
5. **Le flou suit la vitesse** : nul à l'arrêt, fort sur 2 à 4 images au plus rapide. Un flou posé sur un objet lent fait amateur.
6. **La couleur change avec le sens**, sur le fond, en 8 à 10 images.

| Durée relevée (30 i/s) | Dans notre rendu (60 i/s) | En temps |
|---|---|---|
| 3 images | 6 | 0,10 s |
| 6 images | 12 | 0,20 s |
| 10 images | 20 | 0,33 s |
| 16 images | 32 | 0,53 s |
| 24 images | 48 | 0,80 s |

Départs de courbe pour Remotion, à ajuster à l'œil : sortie accélérée `Easing.bezier(0.7, 0, 0.84, 0)` ; entrée ralentie `Easing.bezier(0.16, 1, 0.3, 1)` ; déplacement complet `Easing.bezier(0.65, 0, 0.35, 1)`. Flou de mouvement : `@remotion/motion-blur` sur les seules images rapides, ou un flou directionnel réglé sur la vitesse.

Dans les tableaux de transitions, « im. » veut dire image de la source, à sa cadence d'origine.

## Les cartes : le même niveau partout

Chaque vidéo a une rubrique « Finition des cartes », mesurée à 1920×1080 : cadre, ombres, taille des chiffres, ce qui remplit le bas. Le niveau visé, les pièces du kit et le contrôle final sont dans `outils/videos-lancement/FINITIONS.md` (branche `claude/elegant-goodall-b8go28`). **Quand la référence fait moins bien que ces règles, ce sont les règles qui gagnent** : c'est le cas des textes de la 6, des chiffres de la 8 et des mentions de la 9.

---

## Vidéo 6 · La clôture

**Référence de style** : Dayflow, par Jerry Liu, 42 s, 1920×1080, 30 i/s. **Durée visée** : 36 à 40 s. **Fichier** : `omega-6-la-cloture-v1.mp4`

### Charte

| Élément | Relevé |
|---|---|
| Papier | `#f6f4f2` à `#f8f8f8`, teinté sur les bords : rosé `#f9f0ec` d'un côté, bleuté `#ebeefa` de l'autre |
| Ciels de fond | très flous : bleu `#cbd7e7`, `#d3e0eb` ; crème `#f8f4ef` ; rosé `#f4ece6`, `#e8dede` |
| Matière des feuilles | un même dégradé de quatre taches floues : orange brûlé `#ee794e`, saumon `#f6a78b`, rose `#f8cccd`, bleu ciel `#aec5de` |
| Lignes d'agenda | fonds pastel lilas, bleu, saumon, lavande, menthe ; filet gauche plein de 10 px, violet, bleu, orange, indigo ou turquoise |
| Bleu du bloc | `#5c78e0` vers `#789ee6`, un seul moment |
| Final | orange `#fc6428`, `#fc853f`, `#fab373` sur fond pâle, puis blanc |
| Texte | anthracite, `#1c1a1b` au plus sombre |
| Rayons | presque nuls sur les lignes (2 à 4 px) ; pilules rondes pour les réglages (40 px de haut) |
| Ombres | courtes et froides : 4 à 6 px plus bas, 10 px de flou, gris violacé vers 25 % |
| Polices | titres et texte : **Figtree** 600 et 500 ; le seul mot sérif (« Aujourd'hui ») : **Instrument Serif**. Titres petits : 45 px environ |

### Finition des cartes

- **Relevé** : feuille d'agenda de 920 × 870 px environ, posée sans cadre de verre, avec un filet rosé de 3 px (`#e8d0ca`). Ombre à peine visible autour de la feuille ; sous chaque ligne, une ombre courte de 6 px qui la décolle. **Aucun grand chiffre**, et des textes trop petits (18 à 20 px). Le bas s'arrête sur la dernière ligne, avec 78 px de vide dessous.
- **Chez nous** : reprendre le filet teinté et l'ombre courte par ligne, pas la taille des textes : 26 px au moins. Donner le grand chiffre qui manque, `54 210,36 €` à 70 px de haut ou plus, et fermer la feuille par un pied : « 9 lignes sur 12 rapprochées » avec sa jauge à douze crans.

### Gestes signature

1. **Le texte encadre l'objet** (13 s, 17 s, 21 s) : « Votre journée » à gauche, l'objet au centre, la suite à droite. Le mot suivant s'éclaire quand l'objet a fini de se transformer.
2. **La compression** (5 à 11 s) : de vraies fenêtres empilées en profondeur s'écrasent en bandes de 100 px, leur contenu devient flou, un titre propre apparaît dessus.
3. **Le classeur** (15 à 19 s) : un panneau se relève vers nous comme un écran, d'autres dépassent derrière lui.
4. **Les feuilles deviennent des marches** (20 à 23 s) : elles se couchent en perspective et mènent à une porte de ciel. Même matière du début à la fin.
5. **Le bloc qui se tranche** (28 à 31 s) : un volume bleu flou, sommets marqués de points blancs, se sépare en couches fines à liseré clair.

### Transitions, image par image

Source à 29,97 i/s.

| Passage | Durée | Ce qui sort | Ce qui entre | Recouvrement | Courbe et flou |
|---|---|---|---|---|---|
| De l'écran à la pièce, im. 80 à 87 | 8 im. | l'image plein écran, qui rapetisse | la pièce autour de l'ordinateur | total : c'est un seul recul | accélère jusqu'à l'arrêt net ; flou radial croissant, maximal im. 86, nul im. 87 |
| De la pièce à l'écran, im. 130 à 141 | 12 im. | la pièce, poussée lente sur 8 im. | le blanc d'une fenêtre, en 3 im. | aucun | très forte accélération, flou de zoom sur 138 à 140, puis blanc |
| Respiration, im. 141 à 161 | 20 im. | rien | blanc cassé presque vide | sans objet | un silence avant la pile : à garder |
| L'éventail, im. 162 à 177 | 15 im., puis 1 s de dérive | la pile fermée | une dizaine de feuilles en profondeur ; légende à partir de l'im. 169 | 8 im. | part vite, ralentit longuement ; aucun flou |
| Le repli, im. 212 à 221 | 10 im. | l'éventail | la pile serrée, prête à s'écraser | total | départ lent, fin rapide |
| Du jour à la semaine, im. 453 à 469 | 16 im. | les deux textes s'effacent en 7 im. | un panneau pastel entre par le bas à l'im. 456, couché, et se relève face à nous ; deux autres se glissent dessous aux im. 465 et 466 | 3 im. | ralentie sur la fin ; aucun flou, le relief suffit |
| Fermeture du classeur, im. 562 à 577 | 11 im., puis 5 | le couvercle se rabat | la tranche des feuilles, qui s'écartent aussitôt | 5 im. avec le texte | accélère jusqu'au claquement ; le texte ne s'efface qu'après |

**Pour nous** : le relèvement des feuilles (453 à 469) devient l'arrivée de chaque semaine ; le claquement du classeur devient la clôture du mois.

### Rythme

Trois ruptures seulement, à 2,5 s, 2,9 s et 4,7 s (sortie du ciel dans un ordinateur posé sur un bureau). Ensuite **37 secondes sans une coupe** : tout est transformation. Environ une idée toutes les cinq secondes. Tempo calculé : 123 ou 92.

### Histoire

La fin du mois est un mur parce que tout s'y accumule. Ici, chaque jour laisse une feuille fine et déjà rangée ; le dernier jour, il ne reste presque rien à faire. **L'image forte** : trente et une feuilles translucides, une par jour, dont l'épaisseur devient un seul solde.

| Moment | Texte | À l'écran |
|---|---|---|
| L'accroche | La fin du mois commence le premier. | un calendrier de bureau photographié, lumière du matin ; la caméra entre dans la case du 1 |
| Les pièces | Une facture. Un virement. Un bon de livraison. | trois vraies pièces denses, empilées en profondeur, défilent |
| Le jour | Votre journée … devient une page. | les pièces se compriment en lignes pastel datées, filet de couleur par nature ; journal comptable lisible |
| Le mois | Votre mois … devient un solde. | la page se couche, les autres jours arrivent dessous ; la pile se resserre ; `54 210,36 €` en banque |
| La preuve | Neuf lignes sur douze sont déjà rapprochées. | on tranche le bloc : douze couches, neuf se rangent, trois restent écartées |
| Le contrôle | Les trois autres vous attendent. | macro sur une des trois : la ligne de banque, la facture proposée, « Valider » |
| La fin | Le mois est prêt. Vous aussi. | les feuilles deviennent des marches, la caméra monte ; Omega · Les agents font le travail. Vous gardez la main. · Réserver un appel · omegaai.fr |

**Faisable avec** : CSS 3D ou three.js, dégradés flous générés, une photo libre pour le calendrier. **À éviter** : l'homme volant du début, la porte de ciel telle quelle, un écran entièrement pâle plus de deux secondes. **Ne double pas** : la 2 suit un devis, la 3 pèse du papier ; ici on suit le temps.

---

## Vidéo 7 · Demandez.

**Référence de style** : Treg, 57 s, 1920×1080, 30 i/s. **Durée visée** : 36 à 40 s. **Fichier** : `omega-7-demandez-v1.mp4`

### Charte

| Élément | Relevé |
|---|---|
| Fond | noir `#0b0b0b` ; plan de nuit `#1f1f1f`, îlots `#2b2b2b`, voies plus claires `#383738` |
| Accent unique | jaune-vert `#dcfc34`, plein sur les pilules (texte noir), en filet ailleurs ; version sourde `#7a8a31` pour les barres passées |
| Cartes | fond `#141014` à `#181818`, filet 1,5 px `#2e2e2e` au repos, jaune-vert quand elles sont trouvées |
| Texte | blanc ; secondaire `#a7a7a7` ; étiquettes en capitales espacées, 13 px, grises ou jaune-vert |
| Rayons | fiche centrale 24 px ; filtre 22 px pour 88 px de haut ; ligne de liste 14 px ; pilule dans la phrase 8 px pour 38 px de haut ; vignette 14 px |
| Ombres | noires, larges, très douces ; halo jaune-vert autour des points retenus |
| Polices | phrases et nombres : **Geist Pixel** Square ; textes : **Figtree** 500 et 600 ; étiquettes et numéros : **Geist Mono** (déjà dans le kit) |

### Finition des cartes

- **Relevé** : filet gris de 2 px (`#39383a`) sur fond presque identique, coins de 20 px environ, **aucune ombre dans le tableau** : la profondeur vient du seul écart de gris. Chiffre pixelisé de 89 à 96 px de haut, seul grand élément de sa carte, avec son unité en dessous. Le bas est toujours tenu : mois sous les barres à 30 px du bord, dernière ligne à 38 px ; à droite de chaque donnée, sa source et une coche.
- **Chez nous** : c'est la référence la plus proche du niveau visé. Garder un seul grand chiffre par carte (`38` articles, `54 210,36 €`), une ligne en jaune-vert parmi des grises, et la source de chaque donnée du bon `BL-0871` : banque, stock, messages. Aucune carte ne finit sur du vide.

### Gestes signature

1. **Le rideau de lumière** (1 à 4 s) : une bande verticale balaie le globe ; les points qu'elle touche s'allument et gardent leur couleur.
2. **La phrase à pilules** : gris pour les mots fixes, pilules sombres pour les mots choisis. Elle passe au jaune-vert à la validation, puis **rétrécit et se range en haut à gauche** : elle reste le titre de tout ce qui suit.
3. **Les cartes en arc** (8 à 13 s) : posées sur l'horizon comme sur une roue, la centrale plus grande et cerclée.
4. **Le compteur qui baisse** (16 à 23 s) : 523, 167, 92 ; chaque case cochée éteint des points sur le plan et réduit la liste au même instant.
5. **La fiche au centre, ses dix liens** (26 à 30 s) : un trait part vers chaque carte, qui se remplit puis se coche ; jauge « 10 / 10 » sous la photo.
6. **La fiche à onglets** (33 à 45 s) : même en-tête fixe, contenu dense différent par onglet : anneau, barres, réseau, texte.

### Transitions, image par image

Source à 30 i/s.

| Passage | Durée | Ce qui sort | Ce qui entre | Recouvrement | Courbe et flou |
|---|---|---|---|---|---|
| La question se range, im. 193 à 208 | 15 im. | la question quitte le centre, réduite d'environ un tiers | le globe grossit et descend ; une première carte im. 208 | 3 im. | ralentie ; aucun flou |
| Les cartes s'ouvrent, im. 208 à 217 | 9 im. | rien | trois, cinq, puis sept cartes, du centre vers les bords | continu | ralentie ; les cartes du bord restent sombres |
| Changer de question, im. 331 à 349 | 18 im. | premier mot, puis second, 2 im. plus tard ; l'arc de cartes tourne | les nouveaux mots montent par le bas ; les cartes sont remplacées pendant le flou | total | flou fort sur 339 à 345 seulement, net à 349 |
| De la ligne à la fiche, im. 699 à 726 | 27 im. | la liste s'éteint en 6 im. | la ligne cliquée se détache, sa photo se déplie en hauteur, le texte suit ; elle va au centre pendant que le plan zoome | 6 im. | départ vif, très long ralenti |
| La ligne s'ouvre dans le tableau, im. 950 à 962 | 12 im. | les lignes suivantes sont poussées vers le bas | la fiche à onglets, déjà remplie | total | ralentie ; la page ne défile qu'ensuite, sur 15 im. |
| Le retour en arrière, im. 1302 à 1346 | 44 im. | les quatre onglets, parcourus à rebours | le tableau du départ | continu | lente, rapide au milieu, lente |
| La fin, im. 1397 à 1417 | 20 im. | le tableau s'éteint en 6 im. | un point blanc im. 1401, carré arrondi, qui remplit l'écran | 2 à 4 im. | accélère sans cesse : quelques pixels, puis tout l'écran ; aucun flou |

**Pour nous** : la ligne qui se déplie en fiche est la transition du dossier `BL-0871`. Le retour en arrière sert de rappel avant la phrase de fin.

### Rythme

Trois ruptures seulement (0,4 s, 1,7 s, 47,1 s) : une plongée continue du globe jusqu'à la ligne d'un tableau. La fin claque : carré blanc, tout devient clair. Tempo calculé : 124 ou 93.

### Histoire

Dans une entreprise, la réponse existe toujours. Elle est dans un dossier, un tableau, une tête. Ici on la demande, et on voit le système la trouver. **L'image forte** : la carte de nuit n'est pas une ville, c'est **le plan des deux dépôts** ; les allées sont des rues, les 38 articles sont des lumières.

| Moment | Texte | À l'écran |
|---|---|---|
| L'accroche | La réponse est quelque part. | plan de nuit vu de haut, dizaines de points éteints ; un rideau de lumière passe |
| La question | Où en est la commande de [Lemaire SAS] ? | la phrase se tape, la pilule s'allume, la phrase se range en haut |
| La recherche | (aucun titre) | compteur `38` articles, `2` dépôts, `1` bon ; à chaque pas des lumières s'éteignent et la liste se resserre |
| Le dossier | Le dossier s'ouvre tout seul. | bon `BL-0871` au centre ; client, articles, dépôt, facture, paiement, messages se relient et se remplissent |
| La relance | Combien avons-nous [en banque] ? | la pilule tourne ; la fiche devient `54 210,36 €` ; puis [en ventes ce mois-ci] ? `128 400 €` |
| Le sens | Vos équipes ne cherchent plus. Elles répondent. | macro : la réponse au client est rédigée, le curseur valide |
| La fin | Demandez. | bascule en blanc ; Omega · Les agents font le travail. Vous gardez la main. · Réserver un appel · omegaai.fr |

**Faisable avec** : SVG ou canvas pour le plan (dessiné par nous, donc sans fond de carte tiers), photos libres d'objets de dépôt pour les vignettes. **À éviter** : le globe, les logos de sources, les étoiles d'avis. **Ne double pas** : la 4 relie des signaux qui arrivent seuls ; ici c'est vous qui demandez.

---

## Vidéo 8 · Le plan s'agrandit

**Référence de style** : nouvelle identité de Cloudflare, publiée par ty (@tjcages), 55 s, 1920×1080, 30 i/s. **Durée visée** : 36 à 40 s. **Fichier** : `omega-8-le-plan-s-agrandit-v1.mp4`

### Charte

| Élément | Relevé |
|---|---|
| Orange | `#ff4801` plein ; tramé, il s'étale de `#f94f14` à `#fb7635` |
| Halo | jaune pâle `#fce094` à `#fcdc95`, en dôme depuis le bas, bords fondus dans la trame |
| Papier | crème `#fef9f4`, blanc `#fffefa` hors cadre ; points de grille beige à peine visibles |
| Texte | brun très sombre `#500c00` sur crème ; crème sur orange |
| Traits | bleu `#0c94fc`, magenta et orange selon la famille ; remplissages à 8 % : `#ddedf4`, `#fce4f0`, `#def7d1` |
| Boîtes | carré à filet net, angles droits ; **poignées** blanches aux quatre coins, rayon 6 à 8 px ; second carré intérieur en pointillés, rayon 14 px |
| Liaisons | courbes en pointillés longs, dégradé d'une couleur à l'autre |
| Ombres | aucune. Le relief vient du trait |
| Polices | titres : **Schibsted Grotesk** 600, interlettrage −0,035 em ; étiquettes : **Geist Mono** 400 (déjà dans le kit) |

### Finition des cartes

- **Relevé** : **le cadre est la finition** : filet beige de 3 px, angles droits, poignées carrées de 20 px aux coins et au milieu des côtés, aucune ombre. Chiffres petits, 23 px de haut, en chasse fixe dans une phrase. Le bas de la courbe touche le bord du cadre ; le panneau de texte, lui, laisse 120 px vides, et une ligne pointillée traverse toute la carte pour tenir l'espace.
- **Chez nous** : garder poignées et filet, qui remplacent l'ombre. Grossir le chiffre : `128 400 €` à 70 px de haut, posé sur le repère pointillé de la courbe. Dans les boîtes, de vraies vues denses, avec un pied (total ou dernière ligne coupée par le cadre), jamais les cadres vides en pointillés de la source.

### Gestes signature

1. **Le tracé de construction** (0 à 3 s) : axes en pointillés, cercles, rectangle ; la forme se dessine puis se remplit.
2. **Le soleil tramé** (3 à 9 s) : le halo monte dans un quadrillage de petits caractères qui scintillent. Il revient à la fin.
3. **Le bouton qui avale l'écran** (9,6 à 11 s) : il grossit, ses bords deviennent des carrés, et le blanc de la pilule est déjà le papier du plan suivant.
4. **Du détail au plan entier** (13 à 19 s) : macro sur une seule boîte, puis recul jusqu'au schéma complet, encadré comme une pièce sélectionnée.
5. **La courbe qui part** (34 à 37 s) : pics rouges irréguliers, puis un point, et tout ce qui suit est plat et calme.
6. **Avant contre après** (38 à 42 s) : deux panneaux, l'orange pousse le crème hors du cadre.

### Transitions, image par image

Source à 30 i/s.

| Passage | Durée | Ce qui sort | Ce qui entre | Recouvrement | Courbe et flou |
|---|---|---|---|---|---|
| Le bouton grossit, im. 285 à 330 | 3 im., puis 42 | le fond orange, repoussé | le bouton grandit de 60 % d'un coup, puis avance lentement ; ses bords puis les lettres des extrémités se changent en carrés à partir de l'im. 303 | total | saut, puis dérive : la tension vient de la lenteur |
| Le bouton devient papier, im. 330 à 351 | 21 im. | deux lettres géantes, nettes puis floues, qui s'écartent | le schéma suivant, flou puis net, déjà en place au centre | 15 im. | coupe im. 333, puis mise au point qui passe d'un plan à l'autre |
| D'une boîte à l'autre, im. 419 à 459 | 40 im. | la boîte précédente sort à gauche | la suivante se dessine en entrant : cadre, icônes, nom, liaison | permanent | la caméra ne s'arrête jamais : elle file vers la boîte suivante, puis ralentit dessus |
| Du texte à l'image, im. 766 à 769 | 3 im. | le texte, coupé net | l'image en une soixantaine de gros carrés, puis fins, puis nette | aucun | résolution en 3 paliers, très rapide |
| Plus près, im. 815 à 816 | 1 im. | le globe entier | le même, plus de deux fois plus grand, titre déjà en place | aucun | coupe franche sur le même axe |
| L'orange pousse le crème, im. 1193 à 1197 | 4 im. | le panneau crème | le panneau orange | total | plus de la moitié du trajet dès la première image, puis ralenti |
| Retour au soleil, im. 1253 à 1258 | 5 im. | le panneau, qui grandit et se floute | gros carrés orange, puis le titre | 1 im. | léger flou sur 3 im., coupe im. 1256, résolution en 3 im. |

**Pour nous** : la mise au point qui glisse (330 à 351) relie « Entre chaque boîte, quelqu'un recopie » à la suite. La résolution en gros carrés ouvre chaque vue du logiciel.

### Rythme

Neuf ruptures en 55 s, groupées aux changements de fond (9,6 ; 11,1 ; 25,6 ; 27,2 ; 28,7 ; 31,1 ; 32 ; 39,8 ; 41,9). L'orange n'occupe que trois moments : début, milieu, fin. Tempo calculé incertain : 150 ou 75.

### Histoire

Quand une entreprise grandit, la paperasse grandit avec elle. On dessine son plan, on relie ses pièces, puis on l'agrandit : le trait suit. **L'image forte** : une main invisible trace le plan de l'entreprise à l'encre orange, et ajouter un dépôt ne demande qu'un carré de plus.

| Moment | Texte | À l'écran |
|---|---|---|
| L'accroche | Voici votre entreprise. | axes, tracé, six boîtes : ventes, achats, stock, banque, comptabilité, documents |
| Le vrai plan | Entre chaque boîte, quelqu'un recopie. | macro : une même ligne de facture fait l'aller-retour en pointillés, trois fois, curseur à la main |
| Le geste | [Relier] | le bouton grossit et avale l'écran en carrés |
| Relié | Une saisie. Tout le plan la reçoit. | les pointillés deviennent pleins ; la ligne part une fois et s'inscrit dans chaque boîte, où l'on voit une vraie vue du logiciel |
| La montée | Puis l'activité monte. | courbe à pics ; les commandes affluent ; `128 400 €` de ventes du mois |
| La tenue | Le travail en plus ne va pas à vos équipes. | la courbe continue, le plan reste calme |
| L'ajout | Vous ouvrez un deuxième dépôt. | un carré de plus : ses liaisons se tracent seules ; `2` dépôts, `38` articles répartis |
| La fin | Grandissez. Le système suit. | le soleil tramé se lève derrière le plan ; Omega · Les agents font le travail. Vous gardez la main. · Réserver un appel · omegaai.fr |

**Faisable avec** : SVG animé et un canvas pour la trame ; aucune 3D. C'est la plus sûre des cinq à produire. **À éviter** : le nuage, le globe, « seize pour cent », et rester sur crème : alterner. Garder les vues du logiciel denses, sinon les boîtes vides retombent dans la colonne « Claude Code ». **Ne double pas** : la 2 suit un devis sur un paysage ; ici le sujet est la croissance.

---

## Vidéo 9 · Il attend

**Référence de style** : Tesseract, par Mirage, 32 s, 1920×1080, 24 i/s. **Durée visée** : 32 à 36 s. **Fichier** : `omega-9-il-attend-v1.mp4`

### Charte

| Élément | Relevé |
|---|---|
| La pièce | nuit : ombres `#070505` à `#2c2627`, bois et lampe `#7f6652` à `#d7ae82`, fenêtre bleu nuit `#052d78` |
| L'appareil | plastique beige dans l'ombre `#604c44`, éclairé `#9c7f65` |
| Phosphore | écran `#021b02` à `#081d0a` ; texte `#cbede1` à `#d6e6dc`, halo vert serré (10 px) puis large (40 px) |
| Console | noir `#050505`, sol quadrillé bleu-gris `#617c89`, filets turquoise `#18b4b4` environ, cadre 2 px, rayon 10 px |
| Papier froissé | `#cfc6b4` à `#ded5c2`, encre `#362d21`, vert d'impression `#156645` ; plis et griffures visibles |
| Écran final | dégradé horizontal : turquoise `#3098b4`, rose poudré `#ceb0a1`, ocre `#ba865b`, vert ; lignes de balayage par-dessus |
| Polices | écran : **Courier Prime** 700 ; mots d'affiche : **Archivo** 900, largeur normale ; interface : **Geist** (déjà dans le kit) |

### Finition des cartes

- **Relevé** : fiches noires dessinées comme des affiches techniques : double filet bleu nuit, repères aux coins, titre épais sur 80 à 90 % de la largeur, un dessin vivant au centre. **Le bas est tenu par trois filets**, une petite flèche et une mention minuscule. Le panneau central a un filet turquoise de 2 px (`#85d3ca`). Pas d'ombre : la profondeur vient de huit bords décalés derrière la carte. Aucun grand chiffre.
- **Chez nous** : reprendre la structure titre, dessin, filets, mention, mais avec des mentions lisibles à 20 px au moins. Un chiffre par fiche, aussi large que le titre : `12` factures, `6` relances, `3` réponses, `8` messages ; en pied, ce qui attend votre accord. Le bon `BL-0871` garde ses vraies lignes dans toutes les matières.

### Gestes signature

1. **L'entrée dans l'écran** (0 à 7 s) : une seule poussée, de la pièce entière jusqu'au phosphore. La courbure du verre et le bord beige sortent du cadre sans coupe.
2. **Le curseur est le personnage** : carré clignotant, puis flèche en gros pixels ; il clique sur le cube, et le film démarre.
3. **Une forme, huit matières au moins** (11 à 13 s, puis 20 à 27 s) : même silhouette, même course, en caractères verts, fil de fer, encre, rayures, facettes, papier.
4. **Les panneaux en suspension** (13 à 20 s) : fiches à titre énorme autour d'un champ de saisie, reliées par des fils, au-dessus d'un sol quadrillé.
5. **Le retour** (24 à 28 s) : on ressort de l'écran, la pièce est la même, l'image dedans ne l'est plus.

### Transitions, image par image

Source à 24 i/s.

| Passage | Durée | Ce qui sort | Ce qui entre | Recouvrement | Courbe et flou |
|---|---|---|---|---|---|
| Entrée dans l'écran, 0 à 7 s | 170 im. environ | la pièce sort du cadre par les bords | l'écran seul | total | une poussée continue, qui ralentit à l'arrivée |
| Le clic, im. 218 à 219 | 1 im. | le dessin au phosphore | la console pleine de texte | aucun | coupe franche, justifiée par le clic |
| Plongée dans le texte, im. 262 à 278 | 16 im. | la console, étirée en rayons | un point de lumière im. 271, qui remplit l'écran im. 278 | 7 im. | accélère ; flou radial de plus en plus long |
| Changement de matière, im. 507 à 524 | 2 à 4 im. par matière | la matière précédente | la même silhouette, au même endroit, dans la suite de sa course | aucun | coupes franches ; parfois une image intermédiaire presque effacée |
| Du panneau au plein cadre, im. 486 à 496 | 10 im. | le sol quadrillé, le cadre du panneau | son contenu | total | rapide, puis ralentie ; aucun flou |
| Le retour, im. 614 à 643 | plus de 30 im. | l'écran, qui s'éloigne | la pièce | total | recul lent et constant, pendant que l'image change toutes les 2 à 6 im. |

**Pour nous** : le bon `BL-0871` garde exactement sa place pendant qu'il change de matière, sinon l'effet tombe. **Ne pas reprendre l'éclair des im. 278 à 282**, qui alterne blanc, noir et blanc : pas plus de trois éclairs par seconde, pour les personnes sensibles.

### Rythme

Très contrasté : **neuf secondes sans coupe**, puis une rafale de 9 à 14 s, un palier calme jusqu'à 19,5 s, une seconde rafale de 21 à 27 s (jusqu'à cinq images par seconde), puis cinq secondes immobiles. Quarante-six ruptures au total. Tempo calculé : 120, net.

### Histoire

Un logiciel de gestion passe sa vie à attendre qu'on tape. Le curseur clignote. Un soir, il se met à avancer seul. **L'image forte** : le curseur, unique objet du film, de la première à la dernière image.

| Moment | Texte | À l'écran |
|---|---|---|
| L'accroche | (aucun texte) | bureau vide le soir, vieil ordinateur allumé, un curseur clignote |
| L'attente | Un logiciel de gestion attend. | on s'approche ; écran vert : `CLIENT :` `ARTICLE :` `QUANTITÉ :`, champs vides |
| Le poids | Il attend que vous tapiez. | le curseur clignote quatre fois, sans rien d'autre ; silence |
| La bascule | Et s'il commençait sans vous ? | le curseur bouge seul, remplit la fiche ; la phrase se tape avec lui |
| Le travail | Lire. Rapprocher. Relancer. Ranger. | **le même bon `BL-0871`** change de matière à chaque temps : phosphore, listing perforé, tampon à l'encre, trame, fil de fer, carte dense d'aujourd'hui |
| L'atelier | (aucun titre) | panneaux en suspension : factures, relances, réponses, messages ; ils se remplissent autour du curseur |
| Le retour | Désormais, il ne vous attend que pour valider. | on ressort : même bureau, l'aube à la fenêtre, écran en couleurs : `29` à valider |
| La fin | Omega. | le curseur clignote une fois et devient le symbole ; Les agents font le travail. Vous gardez la main. · Réserver un appel · omegaai.fr |

**Faisable avec** : Blender et des modèles **Poly Haven en CC0, vérifiés** : `classic_laptop` (portable beige des années 90, écran noir), `television_02` (tube cathodique), `metal_office_desk`, `desk_lamp_arm_01`, `steel_frame_shelves_01`. L'écran est une texture rendue par Remotion ; les matières sont des filtres sur une même image. Retirer les marques visibles sur les modèles. **À éviter** : le cheval, le cube, la nostalgie de jeu vidéo ; un rendu 3D qui sent le jouet se remplace par une photo libre. C'est la plus risquée à produire et la plus mémorable. **Ne double pas** : la 1 traverse une nuit dans un paysage ; ici tout tient dans un écran et un curseur.

---

## Vidéo 10 · L'alerte

**Référence de style** : film pour Perplexity, par `john.schnei`, 31 s, 1920×1080, 25 i/s, repris par `qasim.motion`, 31 s, 1916×1080, 30 i/s. **Durée visée** : 32 à 36 s. **Fichier** : `omega-10-l-alerte-v1.mp4`

### Charte

| Élément | Relevé |
|---|---|
| Fond, acte 1 | noir `#050505`, rouges `#2d0505` à `#730f05`, orange `#c95c0a` en haut à droite |
| Fond, acte 2 | noir `#050505`, vert nuit `#052323`, turquoise `#0cb3b0` en haut à droite ; la même forme, seule la teinte change |
| Forme du fond | de grandes ombres noires très floues qui dérivent devant une lumière, comme derrière un verre cannelé ; plus de la moitié de l'image reste noire |
| Papier | `#faf8f6`, pour la saisie en macro et la livraison |
| Cartes | blanches ; en erreur `#f8dfe0` à `#ffe1e1` avec filet rouge ; de verre sombre pour les messages reçus |
| Texte vivant | noir, dont les derniers mots sont turquoise, jusqu'à `#0fd7cd` sur le curseur ; il noircit en vieillissant |
| Rayons (à 1080p) | champ de saisie 44 px ; carte d'erreur 68 px ; carte en gros plan 82 px ; pastille de statut entièrement ronde. Un filet clair translucide de 5 à 8 px entoure les cartes posées sur l'aurore |
| Ombres | aucune sur le noir ; sur le papier, une ombre claire et large, décalée en bas à droite |
| Lueur | titre blanc entouré d'un halo court d'une dizaine de pixels |
| Polices | titres de l'acte 1 : **Baskervville** ; dans l'original, une sérif de la même famille, un peu plus grasse. Interface et champs : **Inter**. Bulles et saisie en macro : **Geist**, plus large. Code : **Geist Mono**. Les trois sont déjà dans le kit |

### Finition des cartes

- **Relevé** : la fenêtre de code est posée sur **un cadre en dégradé turquoise de 90 px**, bien plus large que nos 17 px de verre. Une seule ombre sur le papier, large et claire, décalée en bas à droite : cinq pour cent de gris au plus sombre, fondue sur 120 à 130 px, rien à gauche. Chiffre `1,284` de 65 px de haut, graisse normale, entre un petit libellé et une phrase grise. Bas tenus : semaines sous la courbe à 58 px du bord, sources numérotées sous un filet à 53 px.
- **Chez nous** : garder le cadre en dégradé pour la lettre de relance et l'ombre décalée pour la livraison, en y ajoutant l'ombre de contact du kit. Chiffre `54 210,36 €` à 70 px ou plus, centimes et unité en retrait. Trois documents, trois pieds différents : les semaines sous la courbe de banque, un filet et les pièces citées sous la lettre, un total sous les factures.

### Gestes signature

1. **Le fond raconte.** Rouge tant que rien n'est fait, turquoise dès que le travail commence. Un seul changement dans le film.
2. **Un seul objet, du début à la fin** : carte, champ, disque, fenêtre, pastille, point, carte. Il ne disparaît jamais.
3. **La saisie en macro** (7 à 9 s) : lettres de 200 px environ, bord gauche fondu, le curseur mène la caméra.
4. **La liste qui se construit** (9 à 12 s) : chaque étape arrive dans le noir, la caméra glisse vers le bas avec elle.
5. **Le point qui tombe sur la courbe** (20 à 22 s) : l'icône devient disque, suit un arc et s'accroche à la ligne qui se trace.
6. **La livraison** (23 à 25 s) : une petite fiche centrale se coche, trois vrais documents surgissent derrière elle et tournent autour.

### Transitions, image par image

Original de `john.schnei`, à 25 i/s.

| Passage | Durée | Ce qui sort | Ce qui entre | Recouvrement | Courbe et flou |
|---|---|---|---|---|---|
| Du mot géant à la phrase, im. 14 à 24 | 10 im. | le mot file à gauche, de plus en plus vite | la phrase entière, bien plus petite, au centre, sur un rouge plus clair | aucun | coupe im. 20 à 21, au plus rapide. `qasim.motion` ajoute 2 à 3 im. de flou horizontal avant la coupe |
| Du dialogue à l'erreur, im. 66 à 76 | 10 im. | trois bulles qui montent lentement | la carte, déjà grande ; un mot par image environ ; la pastille remonte le bord droit en 3 im. | aucun | coupe im. 69 à 70 ; la carte continue la montée |
| **Du rouge au turquoise**, im. 86 à 95 | 9 im. | la pastille se referme en point, la carte se floute, pâlit, monte | le turquoise gagne par la droite ; les lettres suivantes montent du bas, une par image environ | 2 im. | fondu de teinte sur 8 im. ; lettres floues puis nettes en 8 im. |
| Du mot au champ, im. 109 à 119 | 10 im. | les deux mots s'écartent, effacés du centre vers les bords | un rectangle turquoise naît dans l'intervalle et s'élargit ; il blanchit quand son texte arrive | 3 im. | départ lent, puis vif ; bords latéraux flous les 2 premières im. |
| Entrée en macro, im. 171 à 172 | 1 im. | le champ, presque immobile ; `qasim.motion` le fait filer à gauche, flou sur 3 im. | la même phrase, au même mot, beaucoup plus grande, sur papier | aucun | coupe franche, cachée par la frappe qui ne s'arrête pas |
| Sortie de macro, im. 226 à 232 | 4 im., puis 3 | la phrase pâlit pendant qu'elle s'écrit encore | le noir ; les nouveaux mots apparaissent de droite à gauche | aucun | coupe im. 229 à 230 sur une image presque vide |
| Du disque à la fenêtre, im. 338 à 355 | 17 im. | l'icône s'efface ; le trait oblique se redresse et traverse l'écran | le disque s'élargit en pastille, puis en fenêtre ; son contenu s'écrit dès l'im. 353 | 6 im. | accélère, sans rebond ; un second panneau turquoise se décolle derrière |
| Le fichier emporté, im. 413 à 418 | 5 im. | le code pâlit, sauf le mot saisi | la carte de saisie ; le curseur tient toujours l'objet | total sur le curseur | coupe im. 417 à 418 ; le curseur saute d'un quart de largeur vers la gauche et rapetisse. **À améliorer chez nous : le garder au même endroit** |
| De la carte à la courbe, im. 486 à 518 | 12 im., puis 20 | la carte devient transparente | l'icône du fichier reste, blanchit, s'arrondit, tombe en arc ; la courbe se trace, le compteur monte | total | fondu régulier ; chute accélérée, léger flou |
| Du point à la fiche, im. 552 à 574 | 22 im. | la courbe tombe hors du cadre, sans le point | le fond blanchit en 10 im. ; le point noir grisonne, gonfle et devient la fiche | total | accélérée à la sortie, ralentie à l'arrivée |
| Les trois documents, im. 591 à 599 | 8 im. | rien | un document toutes les 2 im., d'abord aplat turquoise, puis son contenu balayé | permanent | très vive, longue dérive ensuite |
| Le rangement, im. 631 à 640 | 9 im. | les documents repassent en aplat et rentrent derrière la fiche, qui se réduit à son titre | le curseur | 2 im. | accélérée |
| Du papier à la nuit, im. 672 à 687 | 15 im. | le bouton pâlit en 3 im. | un trou flou s'ouvre au centre et ramène l'aurore, avec deux anneaux d'icônes de vitesses différentes | 2 im. | vive, puis ralentie ; bord très flou |
| La fin, im. 734 à 754 | 10 im., puis 10 | l'anneau sort par les bords, la phrase s'efface de gauche à droite | le symbole, ses traits de construction, le nom de gauche à droite | aucun | accélérée, puis ralentie |

**Les deux à réussir absolument** : du rouge au turquoise, et du point à la fiche. Elles portent le sens.

### Rythme

Une idée toutes les 1,5 à 2 s, et **aucun plan vraiment immobile** : le fond dérive même quand l'objet se pose. Trois respirations seulement : le titre d'ouverture, la phrase tapée, la fin. Six coupes franches relevées, toutes cachées dans un mouvement ou une frappe.

**Son, calculé sur le signal et non écouté.** Les deux films portent la même bande-son, à quelques centièmes de seconde près.

- **Tempo probable : 120 battements par minute**, soit 30 images à 60 i/s ; le calcul hésite, à confirmer à l'oreille.
- **Le niveau raconte aussi** : bas pendant les 8 premières secondes (vers −20 dB), il monte de 10 dB à 9 s, quand on quitte la saisie et que le travail commence. Il retombe sur le logo.
- **La frappe s'entend lettre par lettre** : une attaque toutes les 3 images de 5,9 à 6,8 s, puis toutes les 2 images.
- **Chaque coupe a son attaque**, à 2 images près. Les attaques sont si serrées (six par seconde) que cette coïncidence prouve peu, mais la règle est bonne à prendre.

Pour nous : musique ténue tant que l'alerte est rouge, entrée franche sur le turquoise, un bruit discret par lettre tapée, un souffle court avant chaque coupe. Sons libres de droits uniquement.

### Histoire

Un logiciel sait prévenir : retard, écart, rupture. Puis il laisse le travail à quelqu'un. Ici l'alerte ne s'affiche pas, elle **se transforme** : la carte rouge devient l'enquête, puis la lettre, puis la réponse prête à valider. **L'image forte** : la même carte, rouge au début, blanche et signée à la fin.

| Moment | Texte | À l'écran |
|---|---|---|
| L'accroche | Votre logiciel vous prévient. | aurore rouge ; les mots en grand, puis la phrase entière |
| Le problème | Facture en retard. Écart de banque. Stock bas. | trois cartes de verre arrivent ; la première grossit : « Facture échue », pastille « En retard » |
| Le creux | Et après ? | la carte reste là, seule ; personne ne répond ; le fond s'assombrit |
| La bascule | Omega s'en charge. | le rouge vire au turquoise ; les mots s'écartent, la carte renaît blanche entre eux |
| Le travail | (aucun titre) | étapes qui s'écrivent : Retrouver la facture. Vérifier la banque. Relire les échanges. Rédiger la relance. |
| La lettre | « Bonjour, sauf erreur de notre part… » | saisie en macro sur papier, le curseur mène la caméra |
| Le reste | Et les autres suivent. | le point tombe sur la courbe de banque ; `54 210,36 €` ; il devient la fiche « Prêt à valider » : `6` relances, `12` factures, `3` réponses, avec trois vrais documents derrière |
| La main | Vous relisez. Vous validez. | le curseur clique ; la fiche se réduit à une coche discrète |
| La fin | L'alerte est devenue un travail fait. | la nuit turquoise revient ; Omega · Les agents font le travail. Vous gardez la main. · Réserver un appel · omegaai.fr |

**Faisable avec** : un fond en canvas ou en nuanceur (trois ou quatre taches floues animées par un bruit lent, vues au travers de fines bandes), le reste en CSS et SVG. `qasim.motion` affirme, à propos d'un autre film du même style, qu'une IA l'a entièrement réalisé ; nous ne l'avons pas vérifié, mais rien ici ne dépasse nos outils. **À éviter** : les textes et l'ordre exact de la source, l'anneau d'icônes tel quel, les noms de modèles, un fond trop clair, les coches vertes. **Ne double pas** : la 4 rassemble des signaux dispersés ; ici on suit une seule alerte jusqu'au bout. La 7 part d'une question que vous posez ; ici personne ne demande rien.

---

## En réserve

- **Première remplaçante : `john.schnei`, marque de café**, <https://www.instagram.com/reel/Dg9-v7UA5yC/>, 47 s, 1920×1080. Blanc pur et photos de produits, sur un tout autre registre. Idée : suivre un article du catalogue, de la photo à la vente.
- **Son film pour Linear**, <https://www.instagram.com/reel/DgNlicJgISM/>, 27 s, 1920×1080 : à regarder pour les transitions sombres de la 7.
- **Cardinal**, retirée de la sélection : <https://contra.com/p/sccglZNe-cardinal-ai-launch-video-motion-graphics>, fichier direct `https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/bttcxythronz5kzsxhxs.mp4`. Son histoire reste disponible : **Vingt-neuf pense-bêtes**, collés partout, qui se rangent par couleur en `3` réponses, `6` relances, `12` factures et `8` messages, puis partent un par un. Charte : rouge `#ff5221`, jaune `#fee91f`, bleu `#8cd6e1`, sérif fine Newsreader, encre noire.

---

## Ordre de production conseillé

1. **La 10** d'abord : c'est le style que Teo a montré du doigt, et tout se dessine en code. Elle fixe la qualité des transitions pour les autres.
2. **La 7 et la 8** : sources de haut niveau, risque faible.
3. **La 6** : la matière des feuilles demande des essais.
4. **La 9** en dernier, avec du temps pour la 3D : la pièce doit tenir le plein écran.
