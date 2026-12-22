# Vidéos de lancement d'Omega : le brief commun

> **22/12 au soir : les films 2 et 4 finis sont refusés par Teo pour leurs finitions.** Une partie de la faute vient de ce brief, qui demandait des cartes denses, une caméra jamais immobile et des fenêtres entières. C'est corrigé ci-dessous. **Commencer par le haut de `FINITIONS.md`** : huit règles, et six images fixes validées par Teo avant d'animer quoi que ce soit. En cas de contradiction, c'est lui qui a raison.

Des vidéos de présentation, une par session. Chacune part d'une **référence de style** et raconte **notre** histoire. Lire ce brief en entier, puis son script dans `scripts/`.

## Ce que Teo a demandé, dans ses mots

> « J'adore la DA, je veux exactement la même. » · « J'aime pas [que] tu utilises la DA de Omega, les couleurs. Tu dois utiliser leurs couleurs, leur DA. »
> « Tu ne dois pas copier les vidéos. Il faut que tu voies exactement comment ils font : leur niveau de détail, qu'est-ce qu'ils montrent, les finitions, les composants, pour que tu fasses dans le même style, avec le même niveau de finition. »
> « Tu dois reprendre leurs idées. S'il y a des trucs qui sont bien faits, tu peux les reprendre. »
> Sur la vidéo actuelle de la page d'accueil : « Le texte, je trouve un petit peu bien, mais le design, ça fait beaucoup trop Claude Code. »
> « Un produit exceptionnel, un ERX, un truc qui va décharger toutes les équipes, qui va permettre de centraliser tout au même endroit. De vraies vidéos de présentation, comme les startups. »

En clair : **leur style, leurs idées de mise en scène et leur niveau de finition ; notre histoire, nos scènes, notre contenu.**

## Ce qui fait « Claude Code », et ce qu'ils font à la place

Regarder `public/accueil/omega-video-16x9-son.mp4` (la vidéo actuelle) à côté de la référence avant d'écrire un plan. À chaque plan, se demander dans quelle colonne il tombe.

| Vidéo actuelle, à ne pas refaire | Les références |
|---|---|
| Fond crème uni sur trente plans, ou noir avec un ruban bleu décoratif | Une **lumière** : un ciel, une colline, un dégradé doux, très flous et calmes, dans les mêmes teintes que l'objet. Jamais de paysage étiré ou strié |
| Toujours la même page : titre centré en haut, bloc arrondi dessous. Une suite de diapositives | Le cadrage change avec l'objet : la phrase seule, l'objet seul, le détail en grand. La phrase, elle, garde sa place |
| Mot-clé en dégradé rouge et orange dans chaque titre, bordures en dégradé, carte « Résumé de l'IA » en dégradé avec étincelle | Texte noir ou blanc, **une** couleur d'accent, rare. L'accent est porté par un objet : pilule, icône, trait, curseur |
| Cartes vides : une icône, une ligne, une étiquette verte « Fait » ; ou l'inverse, nos films refusés : dix cartes pleines d'un coup | **Un vrai morceau, en grand** : la ligne du relevé, le total du devis, la signature. Cinq lignes au plus, lisibles d'un regard |
| L'interface entière, petite, illisible | Le détail seul, 1,8 fois plus grand ; le reste de l'écran n'existe pas |
| Caméra fixe, chaque élément apparaît en fondu à sa place | **Un seul objet** se transforme d'un bout à l'autre. Un geste, puis 0,6 s de calme au moins ; seul le fond dérive encore |
| Tout à la même taille | Contrastes forts : un nombre qui remplit l'écran, puis une phrase petite au milieu du vide |
| Sous-titres en boîte grise qui répètent le titre | Aucun doublon : la phrase à l'écran est la seule voix |
| Ornements abstraits : rubans, orbites de logos, halos, coches vertes | Des objets concrets, avec une matière, une ombre, une lumière |
| Vingt idées en quatre-vingt-dix secondes | Une idée, tenue trente à quarante secondes |

## Règle n° 1 : LEUR direction artistique, pas celle d'Omega

Couleurs, polices, fonds, ambiances, ombres, rythme : tout vient de la référence. D'Omega, il ne reste que **le nom, le symbole et le contenu**. Aucune couleur, police ou dégradé du site omegaai.fr. En cas de doute, ouvrir l'image de la référence et mesurer.

| Charte (`kit/src/kit/theme.ts`) | Référence | Titres | Fond | Rouge du logo | Accent |
|---|---|---|---|---|---|
| `ref1` | touches en relief, papier blanc cassé | Inter Display 600 | `#f9f9f6` | `#ff2700` | cramoisi `#d5132a` |
| `ref2` | ciel bleu canard, papier | Geist 600 | `#f4f2ef`, ciel `#5c8da6` → `#83a6b3` | `#ff2700` | corail `#ee3d33` |
| `ref3` | collines tramées | Inter Display 600, nombre géant en sérif italique condensée | `#f7f7f9`, ciel `#667c9a` → `#869ab2` | `#ec1100` | `#dc1230`, étiquettes `#ec1846` |
| `ref4` | mer au couchant | Geist 600 | blanc pur, ciel `#747468` → `#a58a73` | `#ff2700` | orange `#f0702c` |
| `ref5` | papier rosé, laque rouge sombre | Inter Display 600, quelques mots en pixels | `#f6f4f2`, noir `#080709` | `#ec1000` | `#d0002c` |

Dans les cartes : Fira Sans, chiffres en Fira Mono. Ces relevés sont un point de départ : l'image de la référence a toujours raison.

### Deuxième équipe : vidéos 6 à 10

> **Le 22/12, Teo a tranché : seule la référence de la vidéo 6, Dayflow, lui plaît.** Les autres sont, dans ses mots, « trop IA », « mal faites ». Les vidéos 7 à 10 sont arrêtées ; leurs scripts attendent de nouvelles références, montrées à Teo avant tout lancement.
>
> Ce qui sépare Dayflow des autres, à l'image : une vraie scène éclairée, pas un fond noir avec une lueur ; une matière lumineuse, pas des formes plates ; de la profondeur ; très peu de texte.

Teo : « lance une autre panel de sous-sessions qui vont s'inspirer de ça. » Ces cinq vidéos prennent leur direction artistique à **leur propre référence**, décrite dans `recherche/selection.md` et choisie parmi 181 vidéos ; pas à playbook-gtm, pas à Omega. Tout le reste de ce brief s'applique : niveau, transitions, finitions, texte, données publiées, méthode, dépôt.

- **Lire son script d'abord** (`scripts/6` à `10`) : là où il diffère de `selection.md`, c'est lui qui compte. La 9 change de référence, la 10 change d'histoire.
- Ajouter sa charte à `CHARTES` dans `theme.ts`, et ses polices libres dans `kit/public/polices/`.
- `Cartes.tsx` est dessiné en clair. Sur fond noir, garder ses proportions et ses règles, pas ses couleurs : panneau à peine plus clair que le fond, filet de 1 à 1,5 px, reflet d'un pixel en haut, texte blanc et gris, une seule couleur vive.
- Pas plus de trois éclairs par seconde, même si la référence en a.

## Règle n° 2 : leur niveau, notre vidéo

**Étudier** la référence comme un artisan : ce qu'elle montre à chaque plan, combien de détails dans une carte, comment un mot arrive, combien de temps il reste, comment on passe au plan suivant, quelles ombres, quels rayons, quels flous. Reprendre leurs bonnes idées et leurs composants.

**Ne pas la refaire** : pas la même suite de plans, pas les mêmes scènes, pas leurs images reconstruites, pas leurs phrases traduites. Quelqu'un qui connaît leur vidéo doit dire « c'est le même studio », pas « c'est la même vidéo ».

Leurs gestes, à maîtriser :

- les mots montent **lettre par lettre** de sous la ligne de base, flous puis nets, en vague ; ou se tapent, les derniers caractères en couleur, puis se posent ;
- **un seul objet** traverse les plans en changeant de forme : nombre → pilule → carte → pilule → logo ; presque jamais de coupe sèche ;
- des pilules blanches ou de verre **dans** les phrases, avec une icône ; un reflet passe dessus ;
- la caméra fait **un geste, puis se pose** : trois grands mouvements par dix secondes au plus ; le fond, lui, dérive très lentement ; flou sur les gestes rapides ;
- paysage net ou tramé, puis très flou derrière des cartes blanches à liseré épais translucide ; bulle d'explication à côté, avec un point de couleur ;
- compteurs à rouleaux avec flou vertical ; curseur qui agit vraiment, avec ondes de clic ; un paysage révélé par une tache aux bords flous.

**Une image qui ne fait pas professionnelle se jette.** Un décor 3D qui a l'air d'un jouet, un objet naïf, une métaphore au premier degré (deux panneaux routiers « garder » ou « remplacer », par exemple) : on trouve autre chose. Pour les décors, au choix : une photo libre de droits (Poly Haven CC0, licences Unsplash ou Pexels ; ni personne ni marque ; source notée dans `sources.md`), souvent plus crédible, ou une 3D Blender si elle tient vraiment le plein écran.

## Ce que Teo aime : clair, fini, posé

> « C'est pas que la couleur, c'est aussi le niveau de finition. Mais oui, le clair est mieux, ça c'est sûr et certain. Les autres sont trop un petit peu jeux vidéo. Elle fait plus pro, posé. » (22/12, à propos de Dayflow)

Le détail, chiffré, et le tri en huit questions sont dans `recherche/gout-de-teo.md`. Pour **toutes** les vidéos :

- **Clair.** Fond clair, ou scène dans une belle lumière. Pas de noir avec une lueur, pas de néon. Une scène de soir ou de nuit reste lumineuse, courte, et mène vers le jour.
- **Fini.** Des objets qui ont une épaisseur et une ombre douce ; de vraies lignes de travail, lisibles en entier. Pas de contours, de pointillés, de grilles, de globes, d'icônes en orbite.
- **Posé.** Un seul geste à la fois, long, qui ralentit avant de se poser. Du vide autour de l'objet. Une seule teinte franche, pour le bouton ou le chiffre.
- **La question qui tranche** : une banque ou un cabinet sérieux signerait-il cette image arrêtée ?

Vidéos 1 à 5 : la direction artistique de playbook-gtm.com ne change pas, Teo l'adore. Mais on n'en garde que le côté clair et soigné : les mots en pixels et la trame restent un détail, jamais la matière d'un plan ; pas de tableau de bord noir.

## Règle n° 2 bis : les transitions, à la milliseconde

> « Les transitions, la manière de faire n'était pas bonne du tout. Il faut découper milliseconde par milliseconde. En général tu te trompes, ou alors les trucs n'apparaissent pas de la même manière que dans les vidéos qu'eux font. »

**Lire `FINITIONS.md` avant de dessiner la moindre carte** (cartes, chiffres, tableaux de bord, 21st.dev) : c'est le retour de Teo du 22/12, « pas assez bien fini ».

**Lire `TRANSITIONS.md` en entier avant d'en coder une.** Les gestes y sont mesurés image par image sur les références ; `kit/src/kit/Transitions.tsx` les fournit, `kit/src/videos/DemoTransitions.tsx` les montre. Trois lois :

1. **Ce qui entre commence avant que ce qui sort ait fini** (100 à 200 ms de recouvrement). Jamais d'écran vide entre deux idées.
2. **Un objet fait le pont** : le nombre devient pilule, l'icône devient panneau, le mot s'ouvre en carte.
3. **Une coupe tombe au pic de vitesse**, et le plan suivant arrive avec le même élan.

Aucun fondu enchaîné simple, aucune apparition « opacité + 20 px vers le haut » identique partout. Entre deux gestes, l'image se pose. Chaque transition se vérifie avec `outils/cote-a-cote.py` contre une transition de même nature de la référence, une image toutes les 17 ou 33 ms : au même instant, même part du chemin faite, même flou.

## Règle n° 3 : le texte

- Vouvoiement, français, phrases complètes avec leur point. Court : un titre se lit en une seconde et demie.
- Vendre l'idée (une entreprise qui tourne, des équipes déchargées, tout au même endroit), pas une fonction. Aucun superlatif, aucune promesse chiffrée.
- « système », « logiciel » ou « ERX » ; jamais « moteur ». Ne pas nommer FILED, CASHD, REPUT, OFFLOAD.
- Aucune marque tierce : ni logiciel concurrent, ni banque, ni messagerie, ni modèle ou fournisseur d'IA. Pas de logo, et pas de carré de couleur avec un pictogramme pour le remplacer : un seul par film au plus.
- Les chiffres sont ceux de la démonstration publiée sur omegaai.fr et déjà posés dans les scripts. Ne pas en inventer d'autres, ni de client, ni de résultat.
- Le script donne l'histoire, l'image forte et les phrases. Le découpage est à toi : ajoute, retire, déplace des plans si la vidéo y gagne. Le texte de la vidéo actuelle de la page d'accueil plaît à Teo : s'en servir comme base de ton.

## Règle n° 4 : ce qui ne se reprend jamais

Aucun fichier de la référence dans la vidéo ni dans le dépôt : ni image, ni logo, ni son, ni extrait. Aucune personne réelle, aucun personnage, aucune image de film. Leurs photos sont remplacées par nos propres décors. Leur musique devient une musique originale (`outils/son.py`).

## Le dossier

- `kit/` : projet Remotion. `src/kit/` : `theme` (chartes, `useF`, `Plan`), `Mots`, `Objets` (Tuile, Ecrin, Badge, Pilule, Morph, Bulle, Curseur, Rouleau), `Scene` (Camera, Poussee, Paysage, Papier, Touches, Tache, Grain), `Logiciel` (Fenetre, ListeAgents, Reseau, TableauDeBord), `Pose` (Lumiere, Phrase, tempsDeLecture : le fond calme, la phrase à sa place, le temps de lire), `Transitions` (CoupeEnVitesse, MotQuiSOuvre, Naissance, Iris, Chute, RelaisFlou, MiseAuPoint, AutourDe, ClicQuiOuvre, FlouMouvement, Derive). `src/videos/Demo.tsx` et `DemoTransitions.tsx` montrent chaque pièce en situation. Le kit est une base : le corriger et l'étendre dès que la référence montre mieux.
- `kit/public/decor/` : paysages vides, prêts à recevoir nos scènes : `calme` (une butte, grand ciel), `nuages` (deux versants, gros nuages), `collines` (à employer tramé ou flou : en net, les fleurs font image de synthèse), `mer` (couchant). Ciel et sol séparés. Recettes dans `decor/decor.py`, à recadrer, à éclairer autrement, à meubler. S'il en manque un : `git fetch origin claude/elegant-goodall-b8go28 && git checkout FETCH_HEAD -- outils/videos-lancement/kit/public/decor`.
- `outils/` : `references.sh` (télécharge et découpe les références), `images.sh` (images isolées), `comparer.py` (planches référence/rendu), `transition.sh` (déplie une transition image par image), `cote-a-cote.py` (leur transition au-dessus de la nôtre, même horloge), `rendre.sh` (rendu complet + son), `son.py` et `son-exemple.json`.

**60 images par seconde**, comme les références. Dans le code tout se règle en base 30 : `useF()` à la place de `useCurrentFrame()`, `<Plan de duree>` à la place de `<Sequence>`. La composition se déclare avec `fps={60}` et le double d'images.

## Marche à suivre

1. `cd kit && npm ci` (1 min). En parallèle : `bash outils/references.sh ~/ref N` (30 s). Pour modeler un décor : `cd decor && bash installer.sh`, puis `python3 polyhaven.py ciel kloofendal_48d_partly_cloudy_puresky objets 4k`, puis `venv/bin/python decor.py <scene> rendus --essai` (10 s) avant le plein format (2 à 5 min, en arrière-plan).
2. **Étudier** : toute la vidéo en planches, puis les meilleurs moments à 10 images par seconde. Écrire dans `etudes/N.md` ce qu'on en retient : gestes, composants (contenu, tailles, rayons, ombres), rythme, transitions, et les idées qu'on reprend.
3. **Écrire notre découpage** dans `decoupages/N.md` : l'histoire du script, plan par plan, avec pour chaque plan le cadrage, ce qui bouge, l'objet qui passe au plan suivant. Le relire contre le tableau « Claude Code » : tout plan « titre en haut, bloc au milieu » se réinvente.
   **Puis s'arrêter** : écrire la chaîne de transformations en six étapes, rendre une image fixe par étape (`livraisons/cadres-N.jpg`), passer `outils/densite.py`, et attendre l'accord de Teo. Rien ne s'anime avant.
4. **Construire** un fichier par plan dans `kit/src/videos/omega-N/`, la vidéo dans `kit/src/videos/OmegaN.tsx`, sa composition dans `Root.tsx`. Poser `<AvecCharte charte="refN">` une fois autour de tout. Puis **confronter le niveau** : `images.sh` sur chaque plan et le milieu de chaque transition, planche à côté d'images de la référence du même genre (une carte contre une carte, une phrase contre une phrase), **en grand**. Question : si les deux images étaient dans la même vidéo, laquelle semblerait moins finie ? Corriger, recommencer, trois tours au moins. **Chaque transition** passe en plus au `cote-a-cote.py`. Vérifier aussi : aucun texte coupé, aucun chevauchement, accents et apostrophes corrects.
5. **Son** : relever le tempo de la référence, composer le nôtre, écrire `son/N.json`, produire le `.wav`. −14 LUFS, crête sous −1 dB. Pas de voix.
6. **Rendre** avec `rendre.sh` en arrière-plan. Extraire ensuite des images du fichier final, une par demi-seconde, et les regarder toutes. Corriger, ne refaire que les tronçons touchés.
7. **Livrer** dans `livraisons/` : `omega-N-<sujet>-v1.mp4` (1920×1080, 60 i/s, 25 Mo au plus), `omega-N-<sujet>-comparaison-v1.jpg` (une dizaine de nos plans, à côté d'un plan de même nature de la référence), `omega-N-<sujet>-affiche.webp`. Les envoyer aussi avec `SendUserFile`.

## Dépôt

- Travailler sur sa propre branche (celle que la session indique). **Aucun push sur `main`, aucune PR, aucun déploiement, aucune modification du site** : la règle « mise en ligne automatique » du `CLAUDE.md` vise le site, pas ces vidéos.
- Jamais `git add -A` ni `git commit -a` : ajouter chemin par chemin ses propres fichiers, dans `outils/videos-lancement/`. Pousser souvent : la machine est effacée à la fin.
- La planche de comparaison contient des images de la référence : l'envoyer avec `SendUserFile`, **ne pas la commiter**.
- Aucun nom de modèle d'IA dans les fichiers ni les commits.

## Le message de fin

Court, en tutoyant Teo : ce que raconte la vidéo, les plans qui n'atteignent pas encore leur niveau, ce qui n'a pas été vérifié (le son n'a pas été écouté, la lecture en continu n'a pas été regardée). Ne jamais présenter comme finie une vidéo dont un plan tombe encore dans la colonne de gauche.
