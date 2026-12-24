# Les règles des films Omega · version 3, du 23/12/2026 au soir

**C'est le seul fichier de règles.** Il remplace les versions 1 et 2 et tout ce qui est dans `archives/`. Nouveau dans la version 3 : le § 0. Le dessin (police, tailles, fenêtres, blanc) reste celui de `kit/src/videos/travail/` ; **son rythme, non** : il est trop arrêté.

**Il ne bouge plus pendant la fabrication.** Une remarque de Teo se corrige partout dans le film concerné, et part à la session qui coordonne ; elle entrera dans la version suivante, pour tous les films en même temps.

## 0. Le dynamisme : la priorité

Teo, le 23/12, après avoir regardé les films des sessions : « ça manque cruellement de dynamisme. Je t'avais donné un site avec des exemples de vidéos : l'idée du dynamisme, tu dois la reprendre pour toutes les sous-sessions. » Le site est playbook-gtm.com. Ses quatre films et les nôtres, mesurés pareil (`outils/rythme.py`) :

| | Les 4 films du site | Nos films 1, 3, 4, 5, 6, 7, 10 | À tenir |
|---|---|---|---|
| temps où quelque chose bouge | 100 % | 47 à 66 % | 75 % au moins |
| arrêt complet le plus long | 0 s | 1,4 à 2,7 s | **0,8 s au plus** |
| grands mouvements toutes les 10 s | 3,6 à 4,8 | 1,1 à 3,3 | 3,3 au moins |
| part du cadre occupée | leurs fenêtres : 60 à 65 % de la largeur | 14 à 67 % | **28 à 48 %** (voir « Pas trop près ») |
| page vide, en tout | 0 à 0,2 s | 0,3 à 6,6 s | 0,6 s au plus |
| durée | 34 à 42 s | 45 à 52 s | 32 à 45 s |

### Pas trop près

Teo, le 23/12 au soir, après avoir vu les films dynamiques : « top j'aime bien sauf que tout est un peu trop "zoomé", genre les dashboards, les composants, etc. Dézoome tout ça. » Puis, sur le film 9 : « même la 9, tout ça c'est top mais trop zoomé. » **Seule la taille change : l'histoire, les textes, le rythme, les transitions et le son restent.** Mesuré : nos écrans faisaient 75 à 89 % de la largeur et touchaient un bord une image sur deux ; sur playbook-gtm.com, une fenêtre fait 60 à 65 %, une carte 40 à 50 %.

- **Une fenêtre entière : 65 % de la largeur au plus, 65 % de la hauteur au plus.** Deux objets côte à côte : 70 % à eux deux, étiquettes comprises.
- **Une carte seule : 40 à 50 %.** Un bouton, un mot, un chiffre en gros plan : 45 % au plus.
- **Rien ne touche ni ne dépasse le bord de l'image**, à part la flèche et un objet qui entre ou qui sort. 10 % de blanc au moins à gauche et à droite, 7 % en haut et en bas.
- **Un gros plan se fait dans la carte** : elle garde ses bords ronds et sa taille, son contenu grossit d'une fois et demie au plus.
- **La phrase et l'objet forment un seul bloc centré** : 28 à 32 px pour la phrase (en 1280), le même écart avec l'objet dans tout le film.

**Tailles validées par Teo le 23/12**, sur un avant / après des films 3 et 4 à ×0,78 : « cette taille est bonne ». Ne plus y toucher.

Le plus simple : la scène entière dans un groupe à `scale(0.78)`, centré, sur fond blanc, puis reprendre un par un les objets qui étaient coupés par le bord, sinon la coupure se voit au milieu du blanc. Le réglage exact dépend du film ; `rythme.py` dit où c'est encore trop près. Piège trouvé par le film 7 : quand la flèche entre depuis l'extérieur, le groupe réduit change de taille et tous les textes tressautent d'une fraction de point (`repos.py` le voit). Remède : un fond blanc de taille fixe, plus grand que tout, en premier dans le groupe.

Autres remèdes trouvés par les films, chacun vérifié sur le sien seulement :
- **Film 4** : `zoom: 0.78` à la place de `scale(0.78)`, posé sur un coin en pixels entiers (`left: 140, top: 80`). Écart 0, et les phrases ne deviennent plus floues quand la flèche entre.
- **Films 1 et 2** : une rotation minuscule dans la même transformation que l'échelle (`scale(0.78) rotate(0.02deg)`), jamais dans deux groupes l'un dans l'autre.
- **Film 8** : `overflow: visible` sur les enfants du groupe, sinon `Plan` tranche les ombres, les ondes et les objets qui entrent au milieu du blanc. Et `--concurrency=1` par morceau, plusieurs morceaux de front, quand une image réduite tremble encore dans le rendu final.

**Notre défaut : une phrase seule sur du blanc, un arrêt, une page vide, un objet seul, un arrêt.** Chez eux, la phrase et l'objet sont là ensemble, et l'objet travaille pendant qu'on lit. Sept règles :

1. **La phrase en haut, l'objet dessous, en même temps.** Phrase à 28–32 px (en 1280), à 15–20 % du haut ; l'objet dessous, entier, avec du blanc tout autour (voir « Pas trop près »). Une phrase seule au centre : deux ou trois par film, jamais deux de suite, une seconde et demie chacune.
2. **L'objet travaille tant qu'il est à l'écran.** Toutes les demi-secondes, une chose utile : un chiffre défile jusqu'à sa valeur, une ligne se coche, une courbe se trace, un texte se tape, le curseur va cliquer, une étiquette sort à droite et dit ce qu'il faut voir. Une seule zone à la fois.
3. **Un objet devient le suivant.** La page ne se vide jamais entre deux plans : ce qui est à l'écran se transforme. Les sept passages relevés sur le site :
   - la carte se vide, rétrécit et devient **le mot** de la phrase suivante ;
   - la carte **garde sa place et change de contenu** : ses lignes glissent, sa hauteur s'ajuste ;
   - le rond, l'étiquette ou le bouton **s'ouvre en fenêtre** ;
   - on **plonge** sur l'endroit cliqué (deux images d'élan ; la carte garde sa taille et ses bords ronds, c'est son contenu qui grossit, d'une fois et demie au plus), puis on **ressort** sur le résultat ;
   - des morceaux **sortent de la fenêtre** et s'alignent à côté d'elle ;
   - deux petites étiquettes **grandissent** et deviennent les cartes du plan suivant ;
   - la fenêtre **se replie dans le nom**, et des fils partent du nom vers tout ce qu'elle contenait.
4. **La phrase change pendant que l'objet reste**, ou l'objet change pendant que la phrase reste. Les deux ensemble : seulement aux deux ou trois grands passages.
5. **Un guide relie les plans** : le curseur, ou le petit carré orange qui passe de ligne en ligne. Il arrive dans le plan suivant avant tout le reste.
6. **Les échelles alternent** : fenêtre entière, gros plan dans la carte, petite étiquette. Jamais trois plans de suite à la même taille.
7. **Pas de dérive.** Les films du site bougent à 100 % parce que toute leur image glisse doucement ; Teo n'en veut pas chez nous (§ 2). La fenêtre et la phrase se posent et tiennent ; c'est **ce qu'il y a dedans** qui ne s'arrête pas.

Un silence voulu (« il attend ») reste possible : un par film, deux secondes au plus, avec une seule petite chose qui bouge.

**Ce que la relecture de cinq brouillons a trouvé dans chacun** (tout était au vert dans `rythme.py`, qui ne voit pas ces défauts). À vérifier sur des images en grand, au milieu de chaque passage, avant de montrer :
- **Rien ne passe sur un texte, même en mouvement** : ni le rond d'Omega, ni un cadre qui cherche, ni une carte en vol. Le rond longe le bord gauche ou la marge. Un cadre ou une bande passe derrière les lettres, ou s'éteint ici et s'allume là.
- **Un panneau s'ouvre vide de texte, 2 ou 3 images**, puis son texte arrive à sa place. Sinon on lit des bouts de phrase coupés. De même, une carte qui voyage ne garde que son nom ; ses chiffres s'affichent à l'arrivée.
- **Ce qui va être recouvert s'efface avant.** Et si plusieurs cartes rétrécissent ensemble, elles s'effacent sur place, sauf celle qui devient la suite.
- **La phrase suivante monte dès que l'objet commence à changer**, pas une fois qu'il a fini : jamais d'objet vide sous une page sans phrase.
- **Omega est au moins aussi grand que ce qu'il y a à côté**, ses bords sont fermés, son contenu est là tout de suite.
- **Les étiquettes s'alignent** : même hauteur, même largeur, même écart. Le mouvement ne vient pas du désordre.
- **L'orange montre une seule chose.** Pas quatre « Ouvert » orange autour du seul mot qui compte, pas quarante coches orange : des petits points suffisent.
- **Un bouton, un mot ou un chiffre en gros plan s'arrête à 45 % de la largeur.**

**L'exemple à ouvrir**, pour ses passages, pas pour ses tailles (il date d'avant « Pas trop près ») : `kit/src/videos/suite/Suite.tsx`, composition `Suite`, 16 secondes, les sept passages à la suite avec les vraies fenêtres : bouge 88 % du temps, arrêt le plus long 0,3 s, 5 grands mouvements toutes les 10 s, aucune page vide, et rien qui flotte. Ses pièces sont dans `kit/src/kit/Suite.tsx` : `Carte` et `trajet` (l'objet qui change de forme), `Etat` (ce qu'il contient, de tel à tel instant), `Ecran` et `Rangs` (une fenêtre, d'un coup ou rang par rang), `Titres` (la phrase qui roule mot par mot), `plonge`, `Etiquette`, `Guide`, `Defile`, `Fil`. Gros plan net du bouton : `facture-pres-0` et `-1`, fonction `pres` de `outils/ecrans.cjs`.

**Contrôle** : `python3 -I outils/rythme.py <brouillon>`, qui donne aussi l'instant de chaque arrêt à remplir. À passer avant toute relecture. Un film avec une ligne « FAUX » ne s'envoie pas, sauf raison écrite dans le message.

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

1. **Une fois arrivé, un élément ne bouge plus d'un pixel** jusqu'à son départ : ni zoom lent, ni dérive, ni flottement, ni respiration. Seul le fond bouge, tout derrière (§ 4.2). `tient(cles, a, b)` de `kit/src/videos/film/suit.ts` fige un trajet entre deux images.
2. **Ça se mesure** : `outils/repos.py`. Écart 0 pendant chaque repos, hors de ce qui travaille vraiment (une lettre tapée, une ligne qui s'ajoute, un curseur).
3. Une barre de saisie ne se voit que pendant la frappe. Un curseur entre, clique, ressort ; il n'attend pas sur l'écran.
4. **Immobile ne veut pas dire à l'arrêt** : la fenêtre tient, son contenu travaille (§ 0.2).

## 3. L'histoire

0. **Une idée d'Omega par film.** La liste, les faits exacts et la façon d'écrire sont dans `IDEES.md`. Le texte se fait et se relit avant toute image.
1. **Une scène d'abord.** Le spectateur doit se dire « c'est moi » avant six secondes. Une peur, une habitude, une question : ce qui sert l'idée du film.
2. **Un seul fil** : une chose arrive (un devis signé, une facture reçue, une demande), et on la suit jusqu'au bout. Pas de liste de fonctions.
3. **Des phrases qu'une personne dirait**, avec un sujet et un verbe : « Un client signe son devis. », « Vous n'avez rien tapé. ». Pas de phrase à trous, pas de slogan plat (« Tout votre groupe, réuni »).
4. **À qui** : dirigeants et groupes de plusieurs sociétés.
5. **Le héros est le produit.** Omega est un ERX : il fait le travail, décharge les équipes, réunit tout.
6. Les données d'un plan à l'autre se suivent : même client, même montant, même nombre d'articles (Anne-Marie Roux, Roux Conseil, 18 articles, 5 450 € HT ; Papeteries Dumas ; Maison Laurent, Alpes Distribution, SCI des Quais). Rien d'inventé qui ressemble à un résultat ou à un client.
7. Vouvoiement. « logiciel », « système » ou « ERX », jamais « moteur ». Aucun superlatif, aucune promesse chiffrée, aucune marque tierce, ni FILED, CASHD, REPUT, OFFLOAD.
8. 32 à 45 secondes. Une phrase qui répète ce que l'image montre s'enlève.

## 4. L'image

1. **Une seule chose à lire par écran** : la phrase. Le reste se regarde : la fenêtre, où une seule zone travaille à la fois.
2. **Le fond bouge et change avec l'histoire, et chaque film a le sien** (Teo, le 24/12 : « les images de fond ne changent pas », « faut pas que tous les films soient comme ça »). Trois familles, mélangées sur les dix films : les dégradés flous de 21st.dev qu'il a choisis (films 1, 3, 6, 9, 10), le paysage de la vidéo d'accueil (2, 5, 7), le ciel et les collines fleuries de la vidéo Formation (4, 8). **Clair et épuré, style Apple** (Teo, le 24/12 : « un petit peu trop coloré… plus épurées, plus blanches ») : du blanc, puis pour les dégradés **des bleus sobres et du gris argent, rien d'autre** (« plus sobre, plus pro, comme Apple, bleu »). Les paysages (accueil et Formation) gardent leurs couleurs sous un voile blanc, **sans aucun flou** : on voit l'herbe, les fleurs, le fauteuil.
   - **Le design prend la couleur du fond de son film** (« les couleurs des designs doivent être adaptées à la couleur du fond ») : mots clés, étiquettes, surlignages, dégradés, boutons et logo. Ardoise (1), vert (2), bleu (3, 6, 10), rose (4), ciel (5), bleu canard (7), mauve (8), azur (9). Plus d'orange par défaut. `couleurs.py` le fait à l'assemblage, sans refaire un écran ; les blancs, gris, verts, bleus et les trois ronds de fenêtre ne bougent pas. Tout est calculé dans `fonds/animes/` et posé **derrière** le film déjà rendu sur transparent : changer un fond ne touche ni un écran, ni un texte, ni une transition.
   - Le fond change **sur le même trajet que l'écran** (`G(t, de)`), puis dérive très lentement entre deux idées. Il raconte la même chose que le film : l'heure, les mois, le niveau, le vrai et le faux.
   - **Refusés** : bleus et violets saturés (« c'est de la merde »), pastels de toutes les couleurs, paysage d'accueil trop flou, couleurs fortes ou sombres, scène de nuit en photo, blanc uni sans rien, fond immobile, vraie photo de paysage (« j'aime pas du tout »), fond noir, **pavé sombre** ou carte noire. `<Clair.Provider value={true}>` reste : les cartes sont claires.
   - **Texte posé hors d'une carte : noir**, mot clé dans la couleur du film. Les titres blancs ne servaient qu'aux fonds foncés.
   - **Rien de blanc ou de pêche à moitié transparent directement sur le fond** : ça vire au gris. Lueurs et ondes en orange (`rgba(247,130,76,…)`) ; une plaque qui pâlit garde une plaque blanche dessous.
   - **La phrase de fin au-dessus de l'horizon**, jamais sur les fleurs.
3. **Une seule couleur d'habillage par film**, et des gris. Les vraies fenêtres gardent les leurs. Pas de pastilles d'icônes de couleur dessinées en plus.
4. Phrase au-dessus d'un écran : 34 à 42 px en 1280 (§ 0.1). Phrase seule au centre : 57 à 66 px. Un cran plus petit que l'envie : Teo trouve vite un texte « un tout petit peu trop gros ».
5. **Le niveau de détail est celui de la vidéo suivie** : police, graisse, interlettrage, filets, ombres, rayons, icônes. On compare les deux images en grand, côte à côte.
6. Pas de flèche ni de trait qui traverse une phrase. À la place : un bloc de couleur derrière le mot.
7. Pas d'objet 3D naïf, pas de personne, pas de visage, pas de néon.

## 5. Les transitions

Teo : « les transitions, c'est bien » pour le film modèle. Garder leur façon de partir et de freiner ; et chercher d'abord un passage du § 0.3, où un objet devient le suivant. Une coupe franche entre deux pages : trois ou quatre par film, pas vingt.

1. **Aucun flou de mouvement**, aucun flou à l'arrivée ou au départ.
2. On n'anime que `transform`, `opacity` et `clip-path`. Jamais `top`, `left`, `width`, `font-size` : ça saute d'un pixel à l'autre.
3. Les trajets sont ceux mesurés sur l'exemple, dans `travail/base.tsx` : `entre`, `monte`, `vient`, `fuit`, `glisse`. Pas de courbe inventée.
4. **On part vite, on finit doucement, on s'arrête net.** Aucun rebond. L'écran suivant arrive dans le sens où le précédent est parti.
5. Un écran qui change d'état (un clic, une autre société) change **d'un coup**, en une ou deux images, comme un vrai logiciel : un fondu long montre deux textes l'un sur l'autre.
6. Rien d'un écran voisin ne dépasse à l'arrêt.
7. Une phrase reste lisible au moins une seconde et demie, **pendant que le reste travaille**. Une fenêtre entière, au moins une seconde avant qu'on s'en approche.

## 6. Le son

Musique originale (`outils/son.py`, modèle `outils/son-travail.json`), jamais celle de la vidéo suivie. Un clic par clic, une coche par ligne qui s'ajoute, un impact pour les deux ou trois vrais temps forts. −14 LUFS, crête sous −1 dB. **Pas de voix** : essayée sur les films 2 et 6 le 24/12/2026, refusée par Teo. Il veut les films « avec juste les bruitages » : `son.py` sort aussi les effets seuls (troisième argument), montés à −19 LUFS, crête sous −2 dB.

## 7. La fabrication

0. **Le texte seul**, écrit avec `IDEES.md`, relu par la session qui coordonne.
1. **L'histoire en dix lignes** (une par plan : la phrase, l'écran, ce qui se passe), relue avec le § 3.
2. **Une image par plan**, regardée en grand, à côté de la vidéo suivie.
3. **Brouillon en demi-taille**, puis quatre contrôles : `outils/rythme.py` (dynamique), `outils/repos.py` (immobile), `outils/sauts.py` (image isolée, saut hors d'une coupe voulue), et chaque passage à l'œil, une image sur deux.
4. Recommencer jusqu'à ne plus rien trouver.
5. **Rendu final à `--scale=2`, réduit ensuite en 1920 × 1080**, 60 images par seconde : c'est ce qui rend les textes et les mouvements lisses. Le découper en trois morceaux lancés ensemble.
6. **Avant le montage, `outils/trous.py`** : rendu final contre brouillon. Le rendu en grand perd parfois des morceaux d'image sans prévenir (vu : deux images blanches au milieu d'un plan). Refaire seulement les images signalées.
7. **Ombre d'une grande fenêtre** : en grand, le navigateur coupe net une ombre CSS très floue. `Fenetre` est corrigée (23/12). Pour toute autre grande carte, poser `Ombre` (`kit/src/kit/ombre.tsx`) à la place du `boxShadow` flou ; `outils/ombres.py` fait la même chose en image.
8. **Un `Morceau` posé sur une fenêtre à une échelle non entière tremble d'un demi-pixel à l'arrêt** (vu dans les films 7 et 10, `repos.py` le signale). Photographier plutôt la fenêtre entière dans chaque état.
9. **Compression** : partir des images du rendu et ne comprimer qu'une fois ; deux passages font battre les textes immobiles. Réglage le plus calme mesuré, déjà dans `outils/monter.py` : `-qp 12 -x264-params keyint=9999:scenecut=0:bframes=0:ipratio=1.0:deblock=-1,-1:no-fast-pskip=1:no-dct-decimate=1` (`-qp` à la place de `-crf`, trouvé par le film 10 : 8 points clignotaient encore sur « appel offert », plus aucun ; fichier presque deux fois plus lourd ; `bframes=0`, trouvé par le film 8 : sur l'exemple, 12 points sautaient dans un plan posé, plus aucun sans images B, pour le même poids), avec `-force_key_frames` au **départ de chaque phrase**, jamais au milieu d'une phrase posée, même si un objet bouge dessous à ce moment-là (film 2 : placée là, une image clé la fait battre, écart 61) ; sinon une image clé tombe au milieu d'une phrase posée et ses lettres battent. `outils/monter.py` (film 3) fige en plus chaque arrêt sur une seule image. Contrôle : `outils/battement.py`. **Le blanc doit rester blanc** : réduire avec `scale=1920:1080:flags=area+accurate_rnd+full_chroma_int:in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv`. Sans ces options, le fond sort à 251 au lieu de 255, un gris qui se voit sur une page blanche.
10. **Film sur un fond détaillé** : `fonds/rend.mjs` rend en 3840 × 2160 et réduit à la volée, sans perte et sans remplir le disque ; `fonds/lisse.py` enlève les blocs de compression des ciels et double le fond pixel pour pixel ; `fonds/monte-video.py` comprime une seule fois.
11. Envoi à Teo depuis la session du film, avec ce qui n'a pas été vérifié (son non écouté, lecture continue non regardée).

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
| les dix films sur le même fond blanc | « pourquoi les designs sont tous les mêmes, regarde le fond de la vidéo d'accueil » | § 4.2 |
| un fond immobile, le même du début à la fin | « les images de fond ne changent pas, compare avec la vidéo de la page d'accueil » | § 4.2 |
| des fonds bleus et violets saturés | « j'aime pas du tout les couleurs, va sur 21st.dev » | § 4.2 |
| des fonds aux couleurs fortes, avec des titres blancs | « un petit peu trop coloré, plus épuré, plus Apple, plus blanc » | § 4.2 |
| des dégradés pastel pêche, menthe et rose ; le décor de l'accueil noyé dans le flou | « j'aurais aimé plus sobre, plus pro, comme Apple, bleu » ; « un peu trop de flou » | § 4.2 |
| un fond bleu et un design resté orange ; des champs flous, même un peu | « on a gardé la même couleur du design alors que les fonds ont changé » ; « je ne veux pas de flou » | § 4.2 |
| des panoramas tirés de vraies photos | « c'est de la vraie photo, donc j'aime pas du tout » | § 4.2 |
| des phrases posées une à une sur du blanc, avec un arrêt après chacune | « ça manque cruellement de dynamisme » | § 0 |
| des textes plats, la même histoire dans tous les films | « leurs textes sont un peu trop nuls, ça ne montre pas l'idée d'Omega » | `IDEES.md` |

## 10. Le format Instagram (Reel, 1080 × 1920)

Teo, le 24/12 : « il faut que toutes ces vidéos soient au format Instagram », « qualité irréprochable ». Chaque film a donc une deuxième version, **vraiment refaite en hauteur**. Refusé d'avance : le film large posé au milieu avec des bandes, ou recadré sur son centre.

**Le modèle, à ouvrir d'abord** : `kit/src/videos/silence-v/` (film 4). À comparer avec sa version large : `git diff --no-index` contre `kit/src/videos/silence/` de la branche `claude/omega-video-4-comprend`.

**Ce qui ne change pas** : l'histoire, les phrases mot pour mot, l'ordre des plans, **l'instant de chaque mouvement** (les bruitages sont déjà calés), les trajets, les composants, les couleurs, la durée. **Ce qui change** : la place et la taille de chaque chose, et le nombre d'objets quand il n'y a plus la place.

### Comment faire
0. **Le film sur transparent, d'abord** : `git apply outils/videos-lancement/outils/vertical/transparent/film-<n>.patch` (dix à vingt lignes : le fond blanc devient `Decor`). Sans ce correctif, le fond ne peut pas être posé derrière.
1. **Une copie** : `cp -r src/videos/<film> src/videos/<film>-v`, composition `<Film>V` en 1080 × 1920 dans `Root.tsx`, même durée. La version large ne bouge pas d'un point.
2. **La scène fait 720 × 1280, agrandie 1,5 fois.** Plus de recul (`RECUL = 1`, coin à 0, 0), `BAS = 1280`, `MX = 360` pour tout ce qui était centré sur 640. Remplacer toutes les largeurs 1280 et hauteurs 720 des calques et des `clip-path`.
3. **La grille** : marges de 48 (contenu de 624 de large) ; phrase à y = 224 sur une ligne, 174 et 231 sur deux ; l'objet commence à y = 286 et finit avant 1036.
4. **Ce qu'Instagram recouvre** : rien d'important au-dessus de 147, au-dessous de 1013, ni à droite de 640 entre 640 et 1013 (en unités de la scène). `Z=1 planche.py` teinte ces zones.
5. **Les phrases** : corps 44 (66 px à l'écran). Plus large que 624 ? Deux lignes, coupées entre deux groupes de mots, jamais un mot seul en bas, jamais une phrase rétrécie. Phrase seule au centre : 58 à 96. `outils/vertical/large.mjs` mesure une phrase.
6. **Tout texte utile fait au moins 16 dans la scène** (24 px à l'écran) ; les petites mentions d'une fenêtre, 13. Ce qui serait plus petit s'enlève ou se simplifie.
7. **Un objet large se recompose** : quatre colonnes en deux, un tableau de sept colonnes avec des mois courts, deux cartes côte à côte l'une sous l'autre (la seconde arrive par le bas). Moins d'objets, plus grands : le film 4 passe de douze clients à huit. Pas d'écran réduit pour rentrer dans la largeur.
8. **Le tableau de bord est la version téléphone de la page d'accueil** : la même page, ouverte dans une fenêtre de 550 de large, donne une vraie fenêtre de 416 de large, sans barre de côté. `outils/vertical/ecrans-telephone.cjs`, fonction `silenceV`, `ouvre(nav, 5, 550)` ; sortie dans un nouveau dossier `kit/public/ecrans/<film>-v/`. Toujours les vrais composants, jamais un écran dessiné à la main.
9. **Un petit objet seul** : la phrase et lui forment un bloc, centré entre 300 et 860. Pas de carte perdue en haut d'une page vide.
10. **Les sorties** : ce qui partait sur le côté part toujours sur le côté, mais plus loin que 720 ; ce qui partait vers le bas ne traverse aucun autre objet.
11. **Le curseur** entre par le bas à droite et ne cache jamais le mot qu'on lit.
12. **La fin** : symbole et nom vers y = 480, phrase à 604, bouton à 712, adresse à 800.

### Contrôler
- `npx tsc --noEmit`, puis `outils/vertical/vues.mjs` et `planche.py` : une image par plan (largeur 480, cinq colonnes), puis une image toutes les six à huit **dans chaque passage** (neuf colonnes).
- À chercher : un texte coupé ou recouvert, une carte qui passe sur une phrase, une phrase qui arrive sur un objet encore en mouvement, une chose trop près d'un bord, un trou, une ligne de texte trop petite, une trace d'un surlignage ou d'une onde qui dépasse.
- `outils/repos.py` et `outils/rythme.py` sur un brouillon : mêmes seuils que la version large.
- **Le rendu final, les fonds, les couleurs du film et les bruitages se font dans la session qui coordonne** (`fonds/animes/`, `VERT=1`). Le film doit donc rester lisible sans fond : rien de blanc à moitié transparent posé directement sur la page.
- Si un son ne tombe plus juste parce qu'il y a moins d'objets (huit cartes au lieu de douze), écrire dans le message la liste des nouveaux instants, en images à 30 par seconde.

## 9. Ce qui ne se fait jamais

- Aucun fichier de la vidéo suivie, de 21st.dev ou d'un tiers dans nos films ou dans le dépôt. **Le dépôt est public** : pas de `.mp4`, pas de planche qui montre l'image d'un tiers.
- 21st.dev : une requête à la fois ; arrêt dès que la réponse contient « challenge » ; rien de payant.
- Travailler sur sa branche, ajouter ses fichiers chemin par chemin (`git add -A` est interdit). Rien sur `main`, pas de PR, pas de déploiement. Aucun nom de modèle d'IA dans les fichiers.
- Ne jamais dire « fini » d'un film dont un passage n'a pas été regardé, ni « le son est bon » sans dire qu'il n'a pas été écouté.
