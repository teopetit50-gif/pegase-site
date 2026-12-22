# Vidéos de lancement d'Omega : le brief commun

Cinq vidéos de présentation, une par session. Chacune calque **une** vidéo de référence, plan par plan. Lire ce brief en entier, puis son script dans `scripts/`.

## Ce que Teo a demandé, dans ses mots

> « J'adore la DA, je veux exactement la même. » · « J'aime pas [que] tu utilises la DA de Omega, les couleurs. Tu dois utiliser leurs couleurs, leur DA, etc. » · « Je veux exactement dans le même style. » · « Il ne faut pas que tu sois en mode : Omega, relance de facture. Non. Un produit exceptionnel, un ERX, un truc qui va décharger toutes les équipes, qui va permettre de centraliser tout au même endroit. De vraies vidéos de présentation, comme les startups. »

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

## Règle n° 2 : la même vidéo, pas une vidéo inspirée

Mêmes plans, même ordre, mêmes durées, mêmes transitions, mêmes cadrages. Le script donne, plan par plan, l'instant de la référence et ce qui le remplace. Le skill `motion-design-omega` (plugin) donne la méthode ; le charger s'il est disponible. Là où il parle de la charte d'Omega ou des modules FILED/CASHD, c'est ce brief qui l'emporte.

Ce que l'on reconnaît dans les cinq références, et qui doit se voir :

- les mots montent **lettre par lettre** de sous la ligne de base, flous puis nets, en vague ; ou se tapent avec un bloc curseur, en couleur, puis se posent ;
- **un seul objet** traverse les plans en changeant de forme : nombre → pilule → carte → pilule → logo ; presque jamais de coupe sèche ;
- des pilules blanches ou de verre **dans** les phrases, avec une icône ; un reflet passe dessus ;
- la caméra n'est **jamais immobile** : poussée lente, puis zoom macro sur le clic, puis recul ; flou sur les gestes rapides ;
- paysage net ou tramé, puis très flou derrière des cartes blanches à liseré épais translucide ; bulle d'explication à droite, avec un point rouge ;
- compteurs à rouleaux avec flou vertical ; curseur avec ondes de clic ; révélation du paysage par une tache aux bords flous.

## Règle n° 3 : le texte

- Vouvoiement, français, phrases complètes avec leur point. Court : un titre se lit en une seconde et demie.
- Vendre l'idée (une entreprise qui tourne, des équipes déchargées, tout au même endroit), pas une fonction. Aucun superlatif, aucune promesse chiffrée.
- « système », « logiciel » ou « ERX » ; jamais « moteur ». Ne pas nommer FILED, CASHD, REPUT, OFFLOAD.
- Aucune marque tierce : ni logiciel concurrent, ni banque, ni messagerie, ni modèle ou fournisseur d'IA. Icônes `lucide-react` à la place des logos.
- Les chiffres sont ceux de la démonstration publiée sur omegaai.fr et déjà posés dans les scripts. Ne pas en inventer d'autres, ni de client, ni de résultat.
- Les scripts sont relus : une formulation peut s'améliorer, l'idée du plan ne change pas.

## Règle n° 4 : ce qui ne se reprend jamais

Aucun fichier de la référence dans la vidéo ni dans le dépôt : ni image, ni logo, ni son, ni extrait. Aucune personne réelle, aucun personnage, aucune image de film. Leurs photos deviennent des images 3D originales (`decor/`). Leur musique devient une musique originale (`outils/son.py`), calée sur le même tempo et les mêmes accents.

## Le dossier

- `kit/` : projet Remotion. `src/kit/` : `theme` (chartes, `useF`, `Plan`), `Mots`, `Objets` (Tuile, Ecrin, Badge, Pilule, Morph, Bulle, Curseur, Rouleau), `Scene` (Camera, Poussee, Paysage, Papier, Touches, Tache, Grain), `Logiciel` (Fenetre, ListeAgents, Reseau, TableauDeBord). `src/videos/Demo.tsx` montre chaque pièce en situation. Le kit est une base : le corriger et l'étendre dès que la référence montre mieux.
- `kit/public/decor/` : décors 3D prêts : `calme`, `nuages`, `collines`, `mer` (ciel et sol séparés, versions tramées pour `nuages` et `collines`) et `panneaux.webp`. Recettes dans `decor/decor.py`, à recadrer au besoin. **Ils arrivent un par un** sur la branche `claude/elegant-goodall-b8go28` : s'il en manque un, `git fetch origin claude/elegant-goodall-b8go28 && git checkout FETCH_HEAD -- outils/videos-lancement/kit/public/decor`.
- `outils/` : `references.sh` (télécharge et découpe les références), `images.sh` (images isolées), `comparer.py` (planches référence/rendu), `rendre.sh` (rendu complet + son), `son.py` et `son-exemple.json`.

**60 images par seconde**, comme les références. Dans le code tout se règle en base 30 : `useF()` à la place de `useCurrentFrame()`, `<Plan de duree>` à la place de `<Sequence>`. La composition se déclare avec `fps={60}` et le double d'images.

## Marche à suivre

1. `cd kit && npm ci` (1 min). En parallèle : `bash outils/references.sh ~/ref N` (30 s). Pour modeler un décor : `cd decor && bash installer.sh`, puis `python3 polyhaven.py ciel kloofendal_48d_partly_cloudy_puresky objets 4k`, puis `venv/bin/python decor.py <scene> rendus --essai` (10 s) avant le plein format (2 à 5 min, en arrière-plan).
2. **Disséquer** : regarder toute la vidéo en planches, puis chaque transition à 10 images par seconde. Écrire le découpage (image de début et de fin de chaque mouvement, tailles, graisses, positions en fraction d'écran, flous, fonds) dans `decoupages/N.md`. Rien ne se code avant.
3. **Construire** un fichier par plan dans `kit/src/videos/omega-N/`, la vidéo dans `kit/src/videos/OmegaN.tsx`, sa composition dans `Root.tsx`. Poser `<AvecCharte charte="refN">` une fois autour de tout.
4. **Comparer** : `images.sh` sur l'image posée de chaque plan et le milieu de chaque transition, puis `comparer.py`, et regarder les planches **en grand**. Lister les écarts (place, taille, graisse, couleur, ombre, fond, instant), corriger, recommencer. Trois tours au moins. Vérifier aussi : aucun texte coupé, aucun chevauchement, aucune ligne qui déborde, accents et apostrophes corrects.
5. **Son** : relever le tempo et les accents de la référence, écrire `son/N.json`, produire le `.wav`. −14 LUFS, crête sous −1 dB. Pas de voix.
6. **Rendre** avec `rendre.sh` en arrière-plan. Extraire ensuite des images du fichier final, une par demi-seconde, et les regarder toutes. Corriger, ne refaire que les tronçons touchés.
7. **Livrer** dans `livraisons/` : `omega-N-<sujet>-v1.mp4` (1920×1080, 60 i/s, 25 Mo au plus), `omega-N-<sujet>-comparaison-v1.jpg` (une dizaine d'instants, référence en haut), `omega-N-<sujet>-affiche.webp`. Les envoyer aussi avec `SendUserFile`.

## Dépôt

- Travailler sur sa propre branche (celle que la session indique). **Aucun push sur `main`, aucune PR, aucun déploiement, aucune modification du site** : la règle « mise en ligne automatique » du `CLAUDE.md` vise le site, pas ces vidéos.
- Jamais `git add -A` ni `git commit -a` : ajouter chemin par chemin ses propres fichiers, dans `outils/videos-lancement/`. Pousser souvent : la machine est effacée à la fin.
- La planche de comparaison contient des images de la référence : l'envoyer avec `SendUserFile`, **ne pas la commiter**.
- Aucun nom de modèle d'IA dans les fichiers ni les commits.

## Le message de fin

Court, en tutoyant Teo : ce que montre la vidéo, ce qui diffère encore de la référence plan par plan, ce qui n'a pas été vérifié (le son n'a pas été écouté, la lecture en continu n'a pas été regardée). Ne jamais présenter comme finie une vidéo dont une planche montre encore un écart visible.
