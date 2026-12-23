# Vidéos de lancement : le catalogue des trouvailles

> **Les notes sur 10 ci-dessous sont mal calées sur le goût de Teo** : elles récompensent l'effet isolé, il cherche l'enchaînement et la finition. Avant de piocher ici, passer chaque film au tri de [`gout-de-teo.md`](gout-de-teo.md), qui présente aussi les films trouvés depuis.

Recherche du 22/12/2026. **181 vidéos téléchargées et regardées en planches d'au moins 24 images** (175 films distincts), les finalistes en 40 images horodatées puis en plein format. **68 fiches complètes**, 60 vidéos en appui, 52 écartées. Les cinq retenues sont détaillées dans [`selection.md`](selection.md).

**Ce qui n'a pas été fait.** Les vidéos ont été vues en images fixes, pas en lecture continue, et aucun son n'a été écouté. Les gestes décrits se déduisent des images successives. Les notes sur 10 jugent la finition à l'image ; sur la même échelle, les cinq références de Teo se placent autour de 9.

**Tout télécharger.** Hors dépôt, jamais dans `outils/` :

```bash
pip install -q --break-system-packages yt-dlp
yt-dlp -f "bv*[height<=1080]+ba/b[height<=1080]/bv*+ba/b" --merge-output-format mp4 -o "<dossier hors dépôt>/<nom>.mp4" "<adresse>"
```

La même commande marche pour X, TikTok, Vimeo (lecteur) et les fichiers `.mp4` directs.

## État des accès

| Plateforme | Résultat |
|---|---|
| **Instagram** | **Ouvert en partie, sans compte.** La page `https://www.instagram.com/<compte>/embed/` donne les six dernières publications d'un compte public ; `yt-dlp` télécharge ensuite le reel par son adresse, jusqu'en 1920×1080. Après deux ou trois vidéos, Instagram impose une pause : nous l'avons respectée. Les publications plus anciennes et les épinglées restent invisibles : il faut leur lien. |
| X | Ouvert. Source principale, souvent en 1080p, parfois 60 i/s. Beaucoup de créateurs y publient les mêmes films que sur Instagram. |
| Sites de studios | Ouverts : Airform, Vizionary (français), Flowjam, Relate, Intently, Motion, Really Good Videos. Fichiers directs. |
| TikTok | Ouvert, mais 576 px de large et souvent des écrans filmés. |
| Contra | Fichiers directs, jusqu'à 2 000 px. |
| YouTube | Fermé depuis cette machine (erreur 403 ou demande de connexion). |
| Vimeo | Lecteur ouvert pour certaines vidéos, pages publiques fermées. |
| Dribbble, Behance, LinkedIn | Dribbble : recherche vide. Behance et LinkedIn : aucune vidéo exploitée. |

**Comptes Instagram regardés le 22/12/2026** (vignettes des dernières publications, et vidéos pour les deux premiers) :

- **À suivre** : `john.schnei`, `qasim.motion`. À regarder ensuite : `studiohuncho`, `ping.motiondesign`, `lyov.aleksanyan`, `the.branx`.
- **Hors sujet d'après leurs vignettes** : `ag_motiondesigns` (tutoriels de logos), `motionxpart` (montage de podcasts), `saasflash` et `motion_so` (actualités, personnes), `motionbyakash`, `saasdesigners`, `ma.motion`, `maverick.frame` (rien d'exploitable dans les dernières publications).
- **Page fermée** : `flashmotion.agency`, `joemotion.studio`.

Pour relire un compte :

```bash
curl -sL "https://www.instagram.com/<compte>/embed/" | grep -oE 'shortcode[^A-Za-z0-9_-]+[A-Za-z0-9_-]{11}' | sort -u
yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -o "<dossier hors dépôt>/<nom>.mp4" "https://www.instagram.com/reel/<code>/"
```

## Ce que ces films ont en commun

- **Un monde par film.** Laque noire, ciel peint, table de travail, carte de nuit, orange tramé : une matière, choisie une fois, tenue jusqu'au bout.
- **Le texte n'est plus centré.** Les meilleurs le posent de part et d'autre de l'objet (Dayflow), à gauche d'une fenêtre inclinée (One), ou éparpillent les mots parmi les objets (Reception).
- **On part d'une macro, on recule une fois.** Pixels d'un écran, onglet, bouton : la fenêtre entière n'arrive qu'à la fin (Linear, Rex, Airform).
- **Peu de coupes, ou beaucoup d'un coup.** Dayflow n'a que trois ruptures franches en 42 s ; Tesseract en concentre une quarantaine dans deux passages de quelques secondes.
- **La coupe se cache dans la vitesse.** Le mouvement s'accélère, la coupe tombe au plus rapide, le même objet continue dans le plan suivant. Relevé image par image dans `selection.md`.
- **30 à 60 s.** Au-delà de 80 s, même les bons films se répètent.

## Fiches

Pour chaque fiche : adresse, nom de travail, durée, format, définition obtenue, date de publication quand elle est connue.


### Les cinq retenues (détail dans `selection.md`)

**Dayflow, journal de travail automatique** · Jerry Liu · **9,5/10**  
<https://x.com/jerryliu/status/2073116662602342734>  
`jerryliu-2734` · 42 s · 16:9 · 1920×1080, 30 i/s · 03/07/2026  
Remarquable : Fenêtres en pile qui se compriment en lignes d'agenda, puis classeur de panneaux pastel, puis escalier vers une porte de ciel. Texte de part et d'autre de l'objet. Trois coupes franches en 42 s, toutes avant 5 s.  
Pour Omega : Un mois d'écritures qui se range en feuilles fines, puis en un seul solde.

**Recherche d'entreprises locales** · Treg · **9,5/10**  
<https://x.com/treg_ai/status/2128097126182010957>  
`treg_ai-0957` · 57 s · 16:9 · 1920×1080, 30 i/s · 02/12/2026  
Remarquable : Globe à points balayé par un rideau de lumière, pilules dans la question, cartes photo en arc sur l'horizon, plongée dans une carte de nuit, filtres cochés qui font baisser un compteur, fiche reliée à dix cartes qui se remplissent.  
Pour Omega : Une question, et la réponse trouvée parmi articles, dépôts, bons et clients.

**Plateforme de développement, nouvelle identité** · ty (Cloudflare) · **9/10**  
<https://x.com/tjcages/status/1976657115633868884>  
`tjcages-8884` · 55 s · 16:9 · 1920×1080, 30 i/s · 10/10/2025  
Remarquable : Orange tramé d'un quadrillage de caractères, halo jaune qui se lève comme un soleil, boîtes à poignées d'édition, schémas reliés en pointillés, bouton qui se pixelise et remplit l'écran.  
Pour Omega : Le plan de l'entreprise tracé en direct, qui s'agrandit quand l'activité grandit.

**Tesseract, montage vidéo** · Mirage · **9/10**  
<https://x.com/trymirage/status/2102429594804429138>  
`trymirage-9138` · 32 s · 16:9 · 1920×1080, 24 i/s · 22/09/2026  
Remarquable : Bureau de nuit et vieil ordinateur, entrée dans l'écran, texte au phosphore qui se tape, même silhouette déclinée en au moins huit matières en rafale, retour au poste transformé.  
Pour Omega : L'ancien logiciel qui attend une saisie, puis le curseur qui travaille seul.

**Exercice pour Perplexity, l'original** · john.schnei (Instagram) · **9,5/10**  
<https://www.instagram.com/reel/DfaTo2rAh1I/>  
`ig-schnei-DfaTo2rAh1I` · 31 s · 16:9 · 1920×1080, 25 i/s · 06/11/2026  
Remarquable : Fond d'aurore rouge qui vire au turquoise au moment où le propos change ; un seul objet se transforme sans arrêt : carte, champ, disque, courbe, point, carte ; coupes cachées dans la vitesse ; saisie en macro.  
Pour Omega : L'alerte rouge qui devient le travail fait. Repris presque plan pour plan par `qasim.motion`, que Teo a signalé.


### Instagram : `qasim.motion` et `john.schnei`

**Exercice pour Linear** · john.schnei · **9,5/10**  
<https://www.instagram.com/reel/DgNlicJgISM/>  
`ig-schnei-DgNlicJgISM` · 27 s · 16:9 · 1920×1080, 30 i/s · 26/11/2026  
Remarquable : Noir et bleu violet, icônes en orbite autour des mots, tickets qui tombent en paquet et se rangent dans une fenêtre, bouton rond en macro, « Approve » qui passe au vert, nombre vert avec son double flou derrière, puis barres.  
Pour Omega : La pile de demandes qui se range, le bouton de validation en gros plan. Trop proche de Treg pour être une sixième référence.

**Marque de café, exercice pour OpenAI** · john.schnei · **9,5/10**  
<https://www.instagram.com/reel/Dg9-v7UA5yC/>  
`ig-schnei-Dg9-v7UA5yC` · 47 s · 16:9 · 1920×1080, 30 i/s · 15/12/2026  
Remarquable : Blanc pur et belles photos de produits : lettres d'un mot sur des photos en escalier, carrousel autour d'un mot, photo révélée par des pastilles, fiche produit, paiement, courbe de la semaine. 47 s.  
Pour Omega : Le meilleur modèle pour du blanc : ce sont les photos d'objets qui portent la couleur. **Première remplaçante.**

**Perplexity, sa version** · qasim.motion · **9/10**  
<https://www.instagram.com/reel/DhFiJwqNVvX/>  
`ig-qasim-DhFiJwqNVvX` · 31 s · 16:9 · 1916×1080, 30 i/s · 18/12/2026  
Remarquable : Reprise assumée du film de `john.schnei` (il le cite dans sa légende), avec des chaises à la place du café. Ajoute un flou de mouvement de 2 à 4 images avant chaque coupe. Fond un peu plus tramé, fin plus simple.  
Pour Omega : Même histoire que l'original ; à regarder pour le flou de mouvement.

**Grammarly** · qasim.motion · **9/10**  
<https://www.instagram.com/reel/Dg-kqchtb3-/>  
`ig-qasim-Dg-kqchtb3-` · 14 s · 16:9 · 1916×1080, 30 i/s · 15/12/2026  
Remarquable : Forme du logo cernée de lumière verte sur noir, texte bombé dans une loupe, nuée de pastilles qui se range en fenêtre, saisie en macro avec le mot fautif en rouge, bouton qui devient pastille de chargement puis logo. 13,6 s.  
Pour Omega : La nuée de points qui devient une fenêtre ; le bouton qui reste seul quand tout s'éteint.


### Papier, collage, objets photographiés

**Annonce produit** · Moonshot AI · **9/10**  
<https://x.com/Kimi_Moonshot/status/2077821890207547467>  
`kimi_moonshot-7467` · 57 s · 16:9 · 1920×1080, 30 i/s · 16/07/2026  
Remarquable : Table lumineuse vue de dessus, papiers kraft et bleu pétrole, ciseaux, étiquettes ivoire façon étiqueteuse, macro sur le bouton d'envoi, mot sérif dont le chiffre est un morceau de papier, pile de feuilles tamponnées en plusieurs langues. Une main dessine au début ; une trentaine de secondes de jeux et d'objets 3D au milieu.  
Pour Omega : L'étiquette ivoire posée sur un écran ; la table de travail comme décor de départ. **Deuxième remplaçante.**

**Accueil téléphonique** · ElevenLabs · **9/10**  
<https://x.com/ElevenLabs/status/2100262886916358361>  
`elevenlabs-8361` · 33 s · 16:9 · 1920×1080, 30 i/s · 16/09/2026  
Remarquable : Mots éparpillés parmi des objets détourés dans des carrés gris (casque, clavier, tasse, cône), carrés qui dévorent l'écran, téléphones sur fond bleu tramé, disque lumineux, dégradés verts derrière des bulles de verre.  
Pour Omega : La phrase dont chaque mot est posé à côté de l'objet qu'il nomme. **Troisième remplaçante**, trame trop proche de la référence 3.

**Annonce produit** · Anthropic · **9/10**  
<https://x.com/claudeai/status/2064394146916229443>  
`claudeai-9443` · 20 s · 1:1 · 1080×1080, 24 i/s · 09/06/2026  
Remarquable : Planches anciennes (papillons, cartes, oiseaux, poteries), puis un même chiffre composé tour à tour de feuillages, de racines, d'une radiographie, d'une boîte de culture. Format carré.  
Pour Omega : Un même signe composé de matières du métier : cartons, pièces, dossiers, étiquettes.

**Annonce produit** · Anthropic · **9/10**  
<https://x.com/claudeai/status/2094848572143407483>  
`claudeai-7483` · 27 s · 1:1 · 1080×1080, 24 i/s · 01/09/2026  
Remarquable : Un oiseau sur une branche, puis des vues rondes à la loupe et au microscope, la lune, le ciel, et le même oiseau. Raccords de forme sur forme.  
Pour Omega : La loupe ronde qui passe d'un tampon à une pièce, puis à un cadran.

**Cardinal, outil commercial** · Andrey Ramirez · **8,5/10**  
<https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/bttcxythronz5kzsxhxs.mp4>  
`contra-cardinal` · 31 s · 16:9 · 2000×1124, 30 i/s  
Remarquable : Aplats rouge, jaune, bleu ; lettres découpées, autocollants, pilules reliées par des flèches dessinées à la main, recul sur une grille de quinze carrés. Deux plans d'archives avec personnes et des titres centrés sur beige : à ne pas reprendre.  
Pour Omega : Les pense-bêtes de l'entreprise, triés puis faits un par un. Retirée des cinq le 22/12/2026 au profit d'Instagram ; idée gardée dans `selection.md`.

**Applications hébergées** · @bot · **8/10**  
<https://x.com/bot/status/2132582066567123369>  
`bot-3369` · 23 s · 16:9 · 1920×1080, 30 i/s · 14/12/2026  
Remarquable : Vignettes disposées en marches autour d'une barre de saisie, en 23 s.  
Pour Omega : Six écrans d'un coup, en escalier, autour d'une seule phrase.

**Publicités** · Fastlane · **8/10**  
<https://x.com/usefastlane/status/2134846520671531341>  
`usefastlane-1341` · 87 s · 16:9 · 1920×1080, 30 i/s · 21/12/2026  
Remarquable : Crème, sérif, affiches en carrousel, dessins au trait, produit photographié sur aplats bleu et vert. 87 s.  
Pour Omega : Le carrousel et l'objet sur aplat ; pas le fond crème.

**Assistant personnel** · n8n · **7,5/10**  
<https://x.com/n8n_io/status/2120431328458076315>  
`n8n_io-6315` · 86 s · 16:9 · 1920×1080, 30 i/s · 11/11/2026  
Remarquable : Interface posée dans un cadre de papier déchiré gris et lilas, accents roses. Le cadre ne bouge pas pendant 86 s.  
Pour Omega : Le bord déchiré comme matière, pas la mise en page fixe.

**Mémoire partagée** · Notion · **7,5/10**  
<https://x.com/NotionHQ/status/2118059335930744999>  
`notionhq-4999` · 37 s · 16:9 · 1920×1080, 24 i/s · 04/11/2026  
Remarquable : Fenêtres et téléphone reliés par des flèches tracées à la main, sur blanc.  
Pour Omega : La flèche au feutre entre deux écrans.


### Cartes, 3D douce, paysages

**Resub, paiements récurrents** · Onmoon (Sabeesh) · **8,5/10**  
<https://x.com/OnmoonAgency/status/2135120136038474158>  
`x-onmoon` · 75 s · 16:9 · 1920×1080, 60 i/s · 21/12/2026  
Remarquable : Mer de nuages roses, moteurs de fusée avec cartes de verre accrochées, carte bancaire rose, globe, ville au-dessus des nuages, retour au même ciel. Un peu trop d'idées. Le message de l'auteur laisse entendre une réalisation par IA et code : c'est donc faisable.  
Pour Omega : Cartes de verre accrochées à un objet réel ; boucle ciel de départ, ciel d'arrivée.

**Concent, film de marque** · Relate · **8,5/10**  
<https://pub-4850f00d2db54b57aacdbffc25357405.r2.dev/concent_ai.mp4>  
`rel-concent` · 32 s · 16:9 · 1920×1080, 60 i/s · 18/11/2025  
Remarquable : Dunes roses, eau, gouttes de verre qui voyagent et transforment le désert en prairie. Aucun texte avant le logo.  
Pour Omega : Un paysage qui change parce qu'un objet le traverse.

**Outil de design** · Replit · **8,5/10**  
<https://x.com/Replit/status/2082496843368255985>  
`replit-5985` · 71 s · 16:9 · 1280×720, 24 i/s · 29/07/2026  
Remarquable : Jardins classiques, statues, chevalet, cartes à halo violet, trame de carrés comme transition. Silhouette à la fin. 720p.  
Pour Omega : Un lieu unique où chaque tableau est un écran.

**Voyages d'affaires** · Navan · **8,5/10**  
<https://x.com/Navan/status/2028502791237284067>  
`navan-4067` · 80 s · 4:5 · 720×900, 25 i/s · 02/03/2026  
Remarquable : Photos de cinéma dans des cadres arrondis, cartes de verre dépoli posées dessus, tons brun et rosé. Sous-titres en boîte grise à ne pas reprendre. Format 4:5.  
Pour Omega : Le cadre arrondi qui s'ouvre jusqu'au plein écran.

**Paper, composants** · Stephen Haney · **8,5/10**  
<https://x.com/stephenhaney/status/2132886764851462572>  
`stephenhaney-2572` · 39 s · 16:9 · 1920×1080, 30 i/s · 15/12/2026  
Remarquable : Cartes de semis et de légumes, vert tendre et crème, schémas en filigrane.  
Pour Omega : Un seul univers d'objets, simple et vrai, pour montrer un logiciel.

**Paper, accès à distance** · Stephen Haney · **8,5/10**  
<https://x.com/stephenhaney/status/2122407657344762214>  
`stephenhaney-2214` · 55 s · 16:9 · 1920×1080, 24 i/s · 16/11/2026  
Remarquable : Grille de points bleus qui portent les icônes et les lettres, boutique d'ustensiles, curseurs nommés, bulles de messagerie.  
Pour Omega : Le point qui grossit jusqu'à devenir une icône.

**One, boîte de réception** · kyzo · **8,5/10**  
<https://x.com/ky__zo/status/2107549434280284460>  
`ky__zo-4460` · 32 s · 16:9 · 1920×1080, 60 i/s · 06/10/2026  
Remarquable : Trois photos macro en deux secondes, puis gris clair, fenêtres noires inclinées, touches de clavier en relief, texte à gauche et objet à droite, champ de fleurs final.  
Pour Omega : Texte à gauche, fenêtre inclinée à droite, touche qui s'enfonce : une vraie alternative au titre centré.

**Executor, galerie d'applications** · Rhys Sullivan · **8/10**  
<https://x.com/RhysSullivan/status/2131168050133213470>  
`rhyssullivan-3470` · 34 s · 16:9 · 1920×1080, 30 i/s · 10/12/2026  
Remarquable : Lac de montagne derrière des fenêtres.  
Pour Omega : Trop proche de la référence 2, à garder comme appui.

**Sheet, outil de dessin** · Deepanshu Mishra · **8/10**  
<https://x.com/dipxsyy/status/2135035062349660358>  
`dipxsyy-0358` · 40 s · 16:9 · 1920×1080, 60 i/s · 21/12/2026  
Remarquable : Dolomites, cartes en éventail, bleu.  
Pour Omega : L'éventail de cartes.

**Charms, jetons sociaux** · Flowjam · **8/10**  
<https://www.flowjam.com/media/film/v-1194688001.mp4>  
`fj-1194688001` · 52 s · 16:9 · 1920×1080, 24 i/s  
Remarquable : Ciel bleu saturé, lettres blanches derrière et devant le téléphone, rayon de lumière.  
Pour Omega : Le mot géant pris entre deux plans de profondeur.

**MagicPath, design** · Pietro Schirano · **8/10**  
<https://x.com/skirano/status/2128907172826288167>  
`skirano-8167` · 39 s · 16:9 · 1920×1080, 30 i/s · 04/12/2026  
Remarquable : Sphère orange, agrumes illustrés, champ de saisie sur dégradé orange, mascotte, autocollants. Trop de titres centrés sur crème.  
Pour Omega : Un fruit, une matière, une couleur : l'objet qui porte l'accent.

**Bloom, identité de marque** · Ray · **8/10**  
<https://x.com/rincidium/status/1995946528343818656>  
`rincidium-8656` · 59 s · 16:9 · 1920×1080, 25 i/s · 02/12/2025  
Remarquable : Violet, fleurs, pièces roses en 3D, paysages derrière les fenêtres.  
Pour Omega : Des pièces en relief pour les états d'un document.

**Images** · Krea · **8/10**  
<https://x.com/krea_ai/status/2054207481421975829>  
`krea_ai-5829` · 67 s · 16:9 · 1920×1080, 30 i/s · 12/05/2026  
Remarquable : Phrases courtes sur blanc, images en orbite, puis nuage de centaines d'images traversé par la caméra.  
Pour Omega : La traversée d'un nuage de documents.


### Interfaces en macro, écrans noirs

**Relecture de code** · Linear · **9/10**  
<https://x.com/linear/status/2060048202796040655>  
`linear-0655` · 52 s · 16:9 · 1920×1080, 60 i/s · 28/05/2026  
Remarquable : Caméra rasante sur une interface sombre, macro sur les onglets et le bouton, lignes vertes et rouges, 60 i/s.  
Pour Omega : Notre journal comptable filmé de très près, ligne à ligne.

**Usine logicielle** · Factory · **9/10**  
<https://x.com/FactoryAI/status/2066588050617249904>  
`factoryai-9904` · 30 s · 16:9 · 1280×720, 30 i/s · 15/06/2026  
Remarquable : Mots plein cadre, caractères brouillés, demi-teintes orange qui grossissent, tableaux de bord noirs très denses. 720p.  
Pour Omega : Un verbe par temps fort, à la taille de l'écran.

**RoutingCat, tests de conversion** · emile · **8,5/10**  
<https://x.com/c_emile_c/status/2117720852821385417>  
`c_emile_c-5417` · 69 s · 16:9 · 1920×1080, 60 i/s · 03/11/2026  
Remarquable : Une seule couleur (rose-rouge) sur noir chaud, tout en pixels : courbes en cloche, escaliers, nombres géants qui se décomposent, arbre de variantes.  
Pour Omega : Un graphique qui devient un nombre géant. **Troisième remplaçante.**

**Masquage de données** · Really Good Videos (Raindrop) · **8,5/10**  
<https://x.com/benhylak/status/1945896604613091793>  
`benhylak-1793` · 27 s · 16:9 · 1280×720, 24 i/s · 17/07/2025  
Remarquable : Bleu d'eau et pétrole, trame de points, texte tapé en macro, noms et numéros dissous en particules. 720p.  
Pour Omega : Montrer la confidentialité sans cadenas : le nom se dissout.

**Tri des incidents** · Raindrop · **8,5/10**  
<https://x.com/benhylak/status/2051727888639250450>  
`benhylak-0450` · 46 s · 16:9 · 1920×1080, 24 i/s · 05/05/2026  
Remarquable : Bleu pâle à caractères animés, bascule en bleu nuit, fil de discussion reconstruit avec graphique.  
Pour Omega : Le passage clair vers sombre quand on entre dans le détail.

**Parcours d'agents** · Raindrop · **8,5/10**  
<https://x.com/benhylak/status/2024546696211083653>  
`benhylak-3653` · 32 s · 16:9 · 1920×1080, 24 i/s · 19/02/2026  
Remarquable : Formes géométriques colorées qui sont les données, blanc cassé, chasse fixe.  
Pour Omega : Une forme par type de pièce : facture, bon, relevé.

**Director, tâches web** · Paul Klein IV · **8,5/10**  
<https://x.com/pk_iv/status/1980653648310071663>  
`pk_iv-1663` · 77 s · 16:9 · 1920×1080, 24 i/s · 21/10/2025  
Remarquable : Tableur filmé de très près comme une photo d'écran, puis cubes isométriques jaune, rouge, bleu, puis le même tableur corrigé.  
Pour Omega : Commencer sur le vrai tableur du client, finir sur le même, rempli.

**Basedash, analyste de données** · Really Good Videos · **8,5/10**  
<https://player.vimeo.com/video/1130148417>  
`rgv-basedash` · 66 s · 16:9 · 1920×1080, 30 i/s  
Remarquable : Messagerie blanche en macro, bascule en noir avec cylindres et formes en caractères, retour à la messagerie avec la réponse.  
Pour Omega : Question posée en blanc, travail en noir, réponse en blanc.

**Basedash, rapports** · Really Good Videos · **8,5/10**  
<https://player.vimeo.com/video/1211515151>  
`rgv-basedash-reports` · 52 s · 16:9 · 1920×1080, 30 i/s  
Remarquable : Noir et blanc, formes 3D en caractères, lueur, mot final interchangeable dans la phrase.  
Pour Omega : Le dernier mot de la phrase qui défile.

**Glaze, applications** · Raycast · **8,5/10**  
<https://x.com/raycast/status/2029180822838759703>  
`raycast-9703` · 56 s · 16:9 · 1920×1080, 30 i/s · 04/03/2026  
Remarquable : Vagues de laque noire en fond, macro sur une fenêtre, puis une série d'applications colorées. Un homme dans une vignette.  
Pour Omega : Un fond noir qui a une matière, au lieu d'un noir vide.

**Création de sites** · Framer · **8,5/10**  
<https://x.com/framer/status/2066939366568804508>  
`framer-4508` · 75 s · 16:9 · 1280×720, 30 i/s · 16/06/2026  
Remarquable : Un trait de lumière bleue dessine le bord des fenêtres, réglages en macro. 720p.  
Pour Omega : Le trait de lumière qui trace une fenêtre avant qu'elle s'allume.

**Suivi de production** · Interfere · **8,5/10**  
<https://x.com/interfere_/status/2072003433926676508>  
`interfere_-6508` · 38 s · 16:9 · 1920×1080, 25 i/s · 30/06/2026  
Remarquable : Écrans courbes filmés en macro, une panne après l'autre, puis panneaux blancs dressés dans un dégradé très pâle.  
Pour Omega : Le désordre en macro, puis le calme : bon début pour « la journée d'avant ».

**Basedash, rapports (autre montage de `rgv-basedash-reports`)** · Max Musing · **8,5/10**  
<https://x.com/MaxMusing/status/1998771687710666801>  
`maxmusing-6801` · 53 s · 16:9 · 1920×1080, 30 i/s · 10/12/2025  
Remarquable : Le même film, monté un peu autrement et publié par le client.  
Pour Omega : Voir plus haut.

**Well, trésorerie** · Airform · **8/10**  
<https://airform.design/videos/well-launch-film.mp4>  
`airform-well` · 22 s · 16:9 · 1920×1080, 30 i/s  
Remarquable : Sol d'icônes à perte de vue, puis graphique de trésorerie en euros qui se redresse et rejoint son tableau de bord. Sans son.  
Pour Omega : Le graphique de banque qui se relève et trouve sa place.

**Revly, revenus** · Airform · **8/10**  
<https://airform.design/videos/film-revly.mp4>  
`airform-revly` · 18 s · 16:9 · 1920×1080, 30 i/s  
Remarquable : Plans rasants de 3 s sur un tableau de bord noir, barres vertes et rouges lumineuses, recul final.  
Pour Omega : Quatre macros, un recul : une structure de 17 s prête à l'emploi.

**Fincast, prévisions** · Airform · **8/10**  
<https://airform.design/videos/film-fincast.mp4>  
`airform-fincast` · 18 s · 16:9 · 1920×1080, 30 i/s  
Remarquable : Trois scénarios en pointillés qui divergent d'un même point lumineux.  
Pour Omega : La prévision de trésorerie en trois traits.

**Taskline, tâches** · Airform · **8/10**  
<https://airform.design/videos/film-taskline.mp4>  
`airform-taskline` · 16 s · 16:9 · 1920×1080, 30 i/s  
Remarquable : Colonne « en cours » bleue vue de biais, champ de lignes sombre.  
Pour Omega : La liste à valider vue de biais.

**Rex, terminal distant** · Mitchell Hashimoto · **8/10**  
<https://x.com/mitchellh/status/2128542537535365125>  
`mitchellh-5125` · 32 s · 16:9 · 1920×1080, 24 i/s · 03/12/2026  
Remarquable : Pixels d'écran en macro, curseur rouge, recul en biais jusqu'à la fenêtre. Très peu de texte.  
Pour Omega : Partir du pixel, reculer jusqu'à la phrase.

**Placements** · Whop · **8/10**  
<https://x.com/whop/status/2132498355225833574>  
`whop-3574` · 37 s · 16:9 · 1920×1080, 25 i/s · 14/12/2026  
Remarquable : Noir, un seul mot rouge orangé par phrase, notifications et cours en macro, bascule finale en blanc. Deux courts plans d'archives.  
Pour Omega : Un seul mot de couleur par phrase.


### Clair, typographie, logiciel reconstruit

**Gojiberry, prospection (équipe française)** · Pierre-Eliott Lallemant · **8,5/10**  
<https://x.com/pierreeliottlal/status/2048553222697349575>  
`pierreeliottlal-9575` · 64 s · 16:9 · 1920×1080, 60 i/s · 27/04/2026  
Remarquable : Nuit bleu-noir avec cartes floues, bascule en dégradé pêche et corail, plans inclinés en 3D, cases cochées. Texte centré trop souvent. Selon l'auteur, sa publicité la plus rentable.  
Pour Omega : L'interpellation directe (« Il faut qu'on parle »), à notre ton.

**Galerie de pages** · Anthropic · **8,5/10**  
<https://x.com/claudeai/status/2130738235211129256>  
`claudeai-9256` · 57 s · 16:9 · 1920×1080, 24 i/s · 09/12/2026  
Remarquable : Curseurs nommés, vignettes en orbite, plan de bureaux en 3D filaire qui devient carte de chaleur.  
Pour Omega : Le dépôt en coupe 3D, coloré par le niveau de stock : très bonne piste.

**Tableaux et données** · Anthropic · **8,5/10**  
<https://x.com/claudeai/status/2120206365759094857>  
`claudeai-4857` · 58 s · 16:9 · 1920×1080, 24 i/s · 10/11/2026  
Remarquable : Tableau blanc à notes orange, tableur coloré, page de ventes avec graphiques, curseurs nommés.  
Pour Omega : Le niveau de densité à viser dans nos tableaux.

**Wonder, outil de dessin** · Aibek Yegemberdin · **8,5/10**  
<https://x.com/aibek_design/status/1957856991608512898>  
`aibek_design-2898` · 43 s · 16:9 · 1920×1080, 30 i/s · 19/08/2025  
Remarquable : Violet, tracé vectoriel, poignées d'édition, macro sur un panneau de réglages, fonds rose pâle.  
Pour Omega : Le réglage montré à la main.

**Icônes vectorielles** · QuiverAI · **8,5/10**  
<https://x.com/QuiverAI/status/2132904801696391255>  
`quiverai-1255` · 45 s · 16:9 · 1280×720, 30 i/s · 15/12/2026  
Remarquable : Engrenage et disquette photographiés qui deviennent icônes, entre traits de construction bleus. 720p.  
Pour Omega : L'objet réel qui devient icône d'un module.

**Nouveautés d'été** · Airbnb · **8,5/10**  
<https://x.com/bchesky/status/2057178134542512476>  
`bchesky-2476` · 69 s · 1:1 · 960×960, 30 i/s · 20/05/2026  
Remarquable : Petits objets 3D très soignés (sac de courses, voiture, cabane) qui portent chaque service, téléphone, cartes. Format carré.  
Pour Omega : Un objet par service, au même éclairage.

**Identité d'Instagram** · Andreas Storm · **8,5/10**  
<https://x.com/avstorm/status/2087945405212282980>  
`avstorm-2980` · 62 s · 16:9 · 1280×720, 30 i/s · 13/08/2026  
Remarquable : Noir, mots soulignés ou barrés à la main, lettre redessinée au vecteur, affiches qui défilent. Photos de personnes. 720p.  
Pour Omega : Le mot barré et réécrit.

**Travail d'équipe** · Town · **8,5/10**  
<https://x.com/TownAI/status/2112947634365415839>  
`townai-5839` · 30 s · 16:9 · 1920×1080, 24 i/s · 21/10/2026  
Remarquable : Dessin animé en aplats.  
Pour Omega : Hors charte pour nous : personnages.

**Mémoire d'entreprise** · Sentra · **8,5/10**  
<https://x.com/ashwingop/status/2042286523438284987>  
`ashwingop-4987` · 83 s · 16:9 · 1920×1080, 30 i/s · 09/04/2026  
Remarquable : Dessin animé façon années trente.  
Pour Omega : Hors charte : personnages. Sujet voisin du nôtre.

**myKSuite, messagerie (Infomaniak, en français)** · Vizionary · **8/10**  
<https://vizionary-videos.b-cdn.net/Myksuite%20V3.5.mp4>  
`viz-myksuite` · 39 s · 16:9 · 1920×1080, 60 i/s · 11/12/2026  
Remarquable : Pilules dans les phrases, dégradé bleu et rose, montagne de nuit, tableurs en éventail. Texte français bien posé.  
Pour Omega : La preuve que ces gestes tiennent en français.

**Travail de bureau** · Anthropic · **8/10**  
<https://x.com/claudeai/status/2010805682434666759>  
`claudeai-6759` · 69 s · 16:9 · 1920×1080, 24 i/s · 12/01/2026  
Remarquable : Terracotta et crème, sérif, macro sur le bouton et sur la liste d'étapes qui tournent puis se terminent.  
Pour Omega : La liste d'étapes en macro.

**Applications installables** · Anthropic · **8/10**  
<https://x.com/ClaudeDevs/status/2125315491522650299>  
`claudedevs-0299` · 28 s · 16:9 · 1920×1080, 30 i/s · 24/11/2026  
Remarquable : Fond terracotta, fenêtre qui se détache du navigateur, puis série d'applications très denses (carte marine, matrices, chimie).  
Pour Omega : La fenêtre qui sort de son cadre.

**Warp, paie et RH** · Ayush S · **8/10**  
<https://x.com/ayushswrites/status/2074911381141209259>  
`ayushswrites-9259` · 134 s · 16:9 · 1920×1080, 30 i/s · 08/07/2026  
Remarquable : Fiches de paie et dossiers très denses, blanc. 134 s, trop long.  
Pour Omega : Le vocabulaire visuel le plus proche d'un ERP : à étudier pour nos écrans.

**Hébergement de code** · Cursor · **8/10**  
<https://x.com/cursor_ai/status/2089399057659596847>  
`cursor_ai-6847` · 31 s · 16:9 · 1920×1080, 30 i/s · 17/08/2026  
Remarquable : Blanc, gris, lilas, noir, pilules dans les phrases, bouton en macro, 31 s.  
Pour Omega : Un changement de fond par idée.

**Coéquipiers sur ordinateur** · Perplexity · **8/10**  
<https://x.com/perplexity_ai/status/2121294533879267683>  
`x-perplexity` · 37 s · 16:9 · 1920×1080, 60 i/s · 13/11/2026  
Remarquable : Formes en pâte brillante sur noir, sérif condensée, puis interface sobre.  
Pour Omega : Une forme colorée par équipe.

**Assistant** · Genie · **8/10**  
<https://x.com/geniegetsme/status/2005641579449770217>  
`geniegetsme-0217` · 60 s · 16:9 · 1920×1080, 60 i/s · 29/12/2025  
Remarquable : Téléphone en forte perspective.  
Pour Omega : La perspective, pas le téléphone.

**Bibliothèque de lieux** · Linear Magazine · **8/10**  
<https://x.com/linear_magazine/status/2097689732826214434>  
`linear_magazine-4434` · 30 s · 16:9 · 1920×1080, 30 i/s · 09/09/2026  
Remarquable : Messagerie, mur de photos d'architecture derrière des mots géants, lettres reliées par un trait.  
Pour Omega : Le trait qui relie les lettres d'un mot.

**Attio, relation client** · Nicolas Sharp · **7,5/10**  
<https://x.com/nicolasosharp/status/2019084435035967516>  
`nicolasosharp-7516` · 47 s · 5:4 · 1350×1080, 30 i/s · 04/02/2026  
Remarquable : Phrases seules sur blanc ou noir quadrillé, un mot remplacé à chaque temps (« chaque appel », « chaque note »). Format 5:4.  
Pour Omega : La même phrase dont un seul mot change.

**Fiches d'entreprise** · OpenAI · **7,5/10**  
<https://x.com/OpenAI/status/2120216592395174382>  
`openai-4382` · 49 s · 16:9 · 1920×1080, 30 i/s · 10/11/2026  
Remarquable : Objets 3D de commerce (sac, panier, étiquette, pinceau) autour du titre, puis fiche d'entreprise et statistiques. Titres centrés sur blanc.  
Pour Omega : Des objets de commerce crédibles : panier, étiquette, outil.


## Vues, gardées en appui

Moins fortes, trop courtes, trop petites ou trop proches de ce que nous avons déjà. Utiles pour un geste précis.

| Vidéo | Note | Durée, format | Ce qu'on y voit |
|---|---|---|---|
| [Joe Devoy · Tempo, croissance](https://x.com/JosephDevoy/status/2056810614505259226) | 8,5 | 133 s, 16:9, 1920×1080 | rouge et orange, très rythmé ; fondateur à la fin ; 133 s |
| [Ideogram · retouche d'image](https://x.com/ideogram_ai/status/2105327223431737780) | 8,5 | 47 s, 16:9, 1920×1080 | très soigné ; portrait photographique au centre |
| [n8n · création d'automatisations](https://x.com/n8n_io/status/1977772692490105113) | 8 | 68 s, 16:9, 1280×720 | violet profond, objets 3D, schéma qui se construit ; 720p |
| [xAI · agents vocaux](https://x.com/xai/status/2072342803787702422) | 8 | 46 s, 16:9, 1920×1080 | blanc et orange, numéro tapé en macro sur orange flou, courts passages noirs |
| [Lovable · création d'applications](https://x.com/Lovable/status/1915481869585703191) | 8 | 80 s, 16:9, 1280×720 | dégradés roses et orange ; 720p |
| [dudu · Shotbase, captures](https://x.com/dudufolio/status/2092337179607572694) | 8 | 58 s, 16:9, 1920×1080 | bleu, ligne de montage en macro |
| [Flighty · suivi de vols](https://x.com/Flighty/status/1820852507465191738) | 8 | 46 s, 16:9, 1920×1080 | noir, notification qui s'ouvre |
| [Fabrizio Rinaldi · Moonstone, messagerie](https://x.com/linuz90/status/2131038681184280668) | 8 | 79 s, 4:3, 1440×1080 | téléphone dans des intérieurs flous |
| [Poke · assistant par messages](https://x.com/interaction/status/2062575428213285352) | 8 | 43 s, 4:3, 1440×1080 | bulles et cartes de messagerie très fidèles, format 4:3 |
| [Bump · carte entre amis](https://x.com/bumpbyamo/status/1993727348882235577) | 8 | 51 s, 4:5, 720×900 | couleurs vives, format 4:5 |
| [Giga · fiabilité des réponses](https://x.com/GigaAI/status/2052389780865102247) | 8 | 89 s, 16:9, 1920×1080 | marbre rosé, puis bleu-noir technique avec histogrammes |
| [OpenAI · navigateur](https://x.com/OpenAI/status/1980685602384441368) | 8 | 98 s, 16:9, 1920×1080 | fenêtres sur dégradé bleu et lilas, 98 s |
| [OpenAI · travail par agents](https://x.com/OpenAI/status/2075274271845404744) | 8 | 100 s, 16:9, 1920×1080 | fenêtres sur ciel étoilé, présentation et tableau construits en direct |
| [OpenAI · historique d'ordinateur](https://x.com/AriX/status/2087996577227124775) | 8 | 28 s, 16:9, 1920×1080 | ciel étoilé qui accélère, macro sur le champ de saisie |
| [Vizionary · Kyoso, création publicitaire](https://vizionary-videos.b-cdn.net/kyoso.mp4) | 8 | 53 s, 16:9, 1920×1080 | noir et jaune, affiches ; portraits de synthèse ou de stock |
| [Intently · EthenaPay](https://framerusercontent.com/assets/elc31RATqodkO4dXmrcOpJVqTTY.mp4) | 8 | 16 s, 16:9, 1920×1080 | œil en macro puis pièces de monnaie ; extrait de 15 s |
| [Intently · Fomo](https://framerusercontent.com/assets/6ieICZ4Gw2QJrq3PuoUFMcdQ6fg.mp4) | 8 | 8 s, 16:9, 1920×1080 | carte bleue en macro ; extrait de 8 s |
| [Yunis · Corti](https://media.contra.com/video/upload/fl_progressive/w_400/qxjaxdhkuebzoznvvjwz.mp4) | 8 | 20 s, 16:9, 400×224 | isométrie filaire noire et verte ; aperçu en 400 px seulement |
| [qasim.motion · agents vocaux, filmé sur écran](https://www.instagram.com/reel/DhNumY-gF6M/) | 8 | 17 s, 9:16, 720×1280 | même film que le suivant ; carré en dégradé entouré d'étiquettes, vert d'eau. L'auteur affirme qu'une IA l'a entièrement réalisé ; non vérifié |
| [qasim.motion · agents vocaux, coulisses](https://www.instagram.com/reel/DhM7MFvNt9E/) | 8 | 17 s, 9:16, 720×1280 | le même film dans le logiciel de montage, filmé au téléphone |
| [Giga · ligne de commande](https://x.com/GigaAI/status/2077032048037106015) | 7,5 | 69 s, 16:9, 1920×1080 | terminal noir, texte tapé |
| [Vizionary · Clickway, développement (en français)](https://vizionary-videos.b-cdn.net/gb%20clickway.mp4) | 7,5 | 38 s, 16:9, 1920×1080 | noir, violet, jaune, pilules empilées |
| [Vizionary · DeepIP, brevets](https://vizionary-videos.b-cdn.net/deepip.mp4) | 7,5 | 71 s, 16:9, 1280×720 | indigo d'une seule teinte ; 720p |
| [Intently · Megapot](https://framerusercontent.com/assets/6hKL1cKxlo6klBsqrx8f4KZTiI.mp4) | 7,5 | 5 s, 16:9, 1920×1080 | sachet qui éclate, vert acide ; extrait de 5 s |
| [Airform · suivi sportif](https://airform.design/videos/film-recovery-app.mp4) | 7,5 | 36 s, 16:9, 1920×1080 | noir, vert, tracé de pouls |
| [Airform · application de création](https://airform.design/videos/film-ai-creation-app.mp4) | 7,5 | 35 s, 16:9, 1920×1080 | noir, un mot par temps |
| [Motion · Memoir, contenus](https://assets.frameapp.ai/motion-lander/studio--memoir-ec2ee7c9cea2.mp4) | 7,5 | 50 s, 16:9, 3840×2160 | crème, carré noir et orange ; tombe dans le fond crème à éviter |
| [Motion · Mosaic](https://assets.frameapp.ai/motion-lander/studio--mosaic-launch-b2b0df275913.mp4) | 7,5 | 33 s, 16:9, 1280×720 | 720p, 33 s |
| [Motion · Perch, pilotage financier](https://assets.frameapp.ai/motion-lander/studio--perch-by-candlefish-1080p-b4cfb0c1f9d9.mp4) | 7,5 | 58 s, 16:9, 1920×1080 | noir, graphiques de biais, sous-titres |
| [Tamagui · composants](https://x.com/tamagui_js/status/1879928237851377732) | 7,5 | 39 s, 16:9, 1280×720 | bords lumineux orange et violet ; 720p |
| [Figma · spécifications sur mobile](https://x.com/figma/status/2121287512434016415) | 7,5 | 30 s, 16:9, 1920×1080 | simple, curseur nommé, vert pâle |
| [Mobbin · bibliothèque d'écrans](https://x.com/mobbin/status/2066821687459668421) | 7,5 | 33 s, 1:1, 1080×1080 | blanc, format carré |
| [ElevenLabs · transcription](https://x.com/ElevenLabs/status/1894821477230485570) | 7,5 | 58 s, 16:9, 1920×1080 | typographie et onde sonore |
| [ElevenLabs · connexion d'outils](https://x.com/ElevenLabs/status/2089353435397116280) | 7,5 | 46 s, 16:9, 1920×1080 | gris foncé, 60 i/s |
| [Prime Intellect · tâches longues](https://x.com/PrimeIntellect/status/2085086999267144083) | 7,5 | 45 s, 4:3, 1440×1080 | terminal, format 4:3 |
| [You.com · routage](https://x.com/youdotcom/status/2113330643472121873) | 7,5 | 26 s, 16:9, 1920×1080 | noir et lilas, 26 s |
| [Meng To · composants 3D](https://x.com/MengTo/status/2090817187900780961) | 7,5 | 50 s, 4:3, 1440×1080 | défilé de scènes 3D |
| [VSN Studio · Howseen](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_1300/lzlygdafjjvwal8y1qmo.mp4) | 7,5 | 77 s, 16:9, 1300×730 | bleu et blanc, photos bleutées avec personnes |
| [Axel Oliva · Safebook, comptabilité](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/yflehmoflutz3mzdwbin.mp4) | 7,5 | 60 s, 16:9, 2000×1124 | bureau et ordinateur en 3D bleue ; sujet proche du nôtre |
| [vu sur Contra · Central, accueil](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/bdlouqt7noiwetocdxhc.mp4) | 7,5 | 60 s, 16:9, 2000×1124 | blanc et bleu |
| [vu sur Contra · Central, assistant](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/dxcvwaqodjeyntj9od2f.mp4) | 7,5 | 46 s, 16:9, 2000×1124 | bleu nuit puis blanc, tâches triées ; visages en vignette |
| [Yunis · Vibecoder](https://media.contra.com/video/upload/fl_progressive/w_400/yawkpxjcubufrkgnxyce.mp4) | 7,5 | 9 s, 16:9, 400×224 | bleu ; aperçu en 400 px seulement |
| [olafmotion (TikTok) · exercice d'interface](https://www.tiktok.com/@olafmotion/video/7680213766071504161) | 7,5 | 15 s, 16:9, 1024×576 | noir, champ de saisie flottant, grilles de prix |
| [olafmotion (TikTok) · exercice boursier](https://www.tiktok.com/@olafmotion/video/7680214584585686304) | 7,5 | 12 s, 1:1, 576×576 | graphique en macro |
| [Converge · plateforme commerciale](https://x.com/ConvergeAI_X/status/2128127044416344112) | 7 | 128 s, 16:9, 1920×1080 | trop d'idées et de styles en 128 s ; plusieurs personnes |
| [Relate · Exeos](https://pub-4850f00d2db54b57aacdbffc25357405.r2.dev/exeos.mp4) | 7 | 6 s, 16:9, 1920×1080 | gerbe de lumière, logo ; 6 s |
| [Airform · assistant](https://airform.design/videos/film-ai-assistant.mp4) | 7 | 22 s, 16:9, 1920×1080 | blanc et lilas, très flou |
| [Rishi · référence de jeux](https://x.com/0xRishi/status/2135016470954271008) | 7 | 49 s, 16:9, 1920×1080 | grille d'écrans |
| [vu sur Contra · Motion](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/bpy8fyhhixxpe1tarnkg.mp4) | 7 | 15 s, 4:3, 2000×1500 | extrait de 15 s |
| [vu sur Contra · Motion](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/hzyqood0sj1tsl3pmdd3.mp4) | 7 | 24 s, 16:9, 2000×1124 | 24 s |
| [Erik Goncalves Fernandes · Nimbus](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/viqkzm3k6vpi0wuiqa8y.mp4) | 7 | 28 s, 16:9, 2000×1124 | violet, attendu |
| [maxmill_ae (TikTok) · Zami, un ERP d'industrie](https://www.tiktok.com/@maxmill_ae/video/7680510376819100949) | 7 | 26 s, 9:16, 576×1024 | le seul film d'ERP trouvé en format court ; écran filmé, 576 px |
| [maxmill_ae (TikTok) · exercice publicitaire](https://www.tiktok.com/@maxmill_ae/video/7615578334851796245) | 7 | 14 s, 9:16, 576×1024 | écran filmé |
| [maxmill_ae (TikTok) · exercice logiciel](https://www.tiktok.com/@maxmill_ae/video/7647861221794041109) | 7 | 23 s, 9:16, 576×1024 | écran filmé |
| [Anthropic · outils pour juristes](https://x.com/claudeai/status/2115467192276025500) | 7 | 73 s, 16:9, 1920×1080 | interface entière en plan large, donc illisible ; listes de titres qui défilent |
| [Relate · Klink](https://pub-4850f00d2db54b57aacdbffc25357405.r2.dev/klink.mp4) | 6,5 | 8 s, 4:5, 1080×1350 | défilement d'un écran de téléphone ; 7 s |
| [vu sur Contra · Fud](https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/dlmi3khw43deq87fejau.mp4) | 6 | 19 s, 16:9, 2000×1124 | capture d'un écran de montage |
| [kodafmotion (TikTok) · Invoicely, factures](https://www.tiktok.com/@kodafmotion/video/7691768237209750804) | 6 | 30 s, 16:9, 1024×576 | sujet proche, finition moyenne |
| [saasmotion (TikTok) · démonstration](https://www.tiktok.com/@saasmotion/video/7645298347846143264) | 5,5 | 47 s, 16:9, 1024×576 | modèle tout fait |
| [hera_video (TikTok) · démonstration](https://www.tiktok.com/@hera_video/video/7631321159941868813) | 5 | 12 s, 9:16, 576×1024 | généré d'une phrase, cela se voit |

## Vues, écartées : des personnes filmées portent le film

Nos vidéos n'ont personne à l'image. Quelques-unes ont pourtant de beaux plans d'interface, signalés entre parenthèses.

- Kernel (crème, vert acide, écrans empilés en isométrie : les plans sans fondatrice sont excellents) : <https://x.com/juecd__/status/2127753492940853547>
- Aqqrue, comptabilité (cartes vert pâle ; sujet proche du nôtre) : <https://www.flowjam.com/media/film/v-1200165038.mp4>
- Silmaril, sécurité (schémas rouges et bleus) : <https://www.flowjam.com/media/film/v-1198882599.mp4>
- Reactorfield : <https://www.flowjam.com/media/film/v-1213661246.mp4>
- Soar : <https://www.flowjam.com/media/film-soar-x-flowjam-8e42b34a.mp4>
- Assora, prix de vente : <https://vizionary-videos.b-cdn.net/Assora%20final.mp4>
- Mixmax (doublon ci-dessous) : <https://player.vimeo.com/video/1211489643>
- Mixmax, relances commerciales : <https://x.com/olofster/status/1990436766331871471>
- Rollups (doublon ci-dessous) : <https://player.vimeo.com/video/1130153095>
- Rollups (gravures blanches sur vert sapin, à voir) : <https://x.com/sumukhsridhara/status/1950594266528612417>
- Dimension (doublon ci-dessous) : <https://player.vimeo.com/video/1211488114>
- Dimension : <https://x.com/suptejas/status/1991161542029500788>
- Basedash (même film que `rgv-basedash`, publié par Y Combinator ; écarté comme doublon, sans personne) : <https://x.com/ycombinator/status/1970573884442460196>
- Lindy : <https://x.com/Altimor/status/2086861887611019623>
- Lovable, bilan : <https://x.com/antonosika/status/1948017850809270314>
- Lovable, levée de fonds : <https://x.com/Lovable/status/2087479640952836349>
- Mave : <https://x.com/dhawaljain_/status/2034276417530151200>
- Helena : <https://x.com/SeijinJung/status/2038617288367354018>
- Merge : <https://x.com/shensi/status/2059273388871516650>
- Pine : <https://x.com/StanleyWei4748/status/2108588887790784897>
- Monaco : <https://x.com/samdblond/status/2092279738396201023>
- SubQ : <https://x.com/i/status/2051663268704636937>
- saisie vocale (Aarush Yadav) : <https://x.com/i/status/2116198463847408066>
- Fish Audio : <https://x.com/i/status/2110038429199450126>
- Fin.com : <https://x.com/i/status/2099860604810916135>
- Axiom : <https://x.com/i/status/2118028834515874112>
- Blue, téléphone : <https://x.com/i/status/2120579219868835915>
- Wispr Flow : <https://x.com/tankots/status/2085033208882831615>
- Ideogram, second film : <https://x.com/ideogram_ai/status/2130708995627507861>
- Raindrop, recherche : <https://x.com/benhylak/status/1935794106493722702>
- Raindrop, expériences : <https://x.com/benhylak/status/1976392820614439315>
- Raindrop, bilan : <https://x.com/benhylak/status/1995524486532313271>
- Raindrop, simulations : <https://x.com/benhylak/status/2100630323382088033>
- Raindrop 2.0 (cartons de cinéma muet réussis) : <https://x.com/benhylak/status/2062605176784187457>
- Giga, Scout : <https://x.com/GigaAI/status/2071596833240166620>
- Sphinx : <https://x.com/KodialamRo/status/2019427043427918008>
- film vu sur Contra (Yunis) : <https://media.contra.com/video/upload/fl_progressive/w_400/kdwvhwifyl8pfjy82tyu.mp4>
- GodHands : <https://x.com/SaiVamshi1818/status/2110729695902003295>
- Amie : <https://x.com/dennismuellr/status/1909641514533446109>
- @bot, coéquipiers : <https://x.com/bot/status/2087224798078517251>
- Amy, investisseurs : <https://x.com/joeprkns/status/1929904771193778537>
- Matic, robot : <https://x.com/maticrobots/status/2087962897267990915>
- Concourse, finance d'entreprise : <https://x.com/matt_haf/status/2016173252981272894>
- Crosby : <https://x.com/ryanjdaniels/status/2038996670453571641>
- Lassie : <https://x.com/steijnpelle/status/2062184922090246332>
- Monologue (archives avec personnalités) : <https://x.com/usemonologue/status/2046624117278085461>
- Variant (fiction) : <https://x.com/bnj/status/2016595100714095039>
- Town, fondateurs : <https://x.com/jgreze/status/2062178651450548549>
- GitHits : <https://assets.frameapp.ai/motion-lander/studio--githits-0c7bcf34a9fd.mp4>
- Kelai (archives boursières) : <https://assets.frameapp.ai/motion-lander/studio--kelai-813e479f39de.mp4>
- Klaimee : <https://assets.frameapp.ai/motion%20landing/Klaimee-1080p.mp4>
- Voquill : <https://assets.frameapp.ai/motion-lander/studio--voquill-6a17b0fad081.mp4>

## Non vérifiées

Repérées mais **jamais vues** : rien n'est affirmé sur leur contenu.

| Adresse | Pourquoi |
|---|---|
| <https://www.instagram.com/reel/DhQEMIxAuvH/>, <https://www.instagram.com/reel/DhLS_x2tVw0/> | `qasim.motion`, refusés par la limite de débit |
| `qasim.motion`, les trois publications épinglées (dunes au couchant, planète bleue, halo vert) | adresses inconnues : il faut les liens |
| <https://www.instagram.com/reel/DdrVZn6xccv/> | `john.schnei`, refusé par la limite de débit |
| <https://www.instagram.com/reel/DfraSYxARF8/>, <https://www.instagram.com/reel/Dft9fKQAEGu/> | `john.schnei`, non tentés ; vignettes du film déjà retenu |
| <https://www.instagram.com/reel/DcLM87dsvYW/>, <https://www.instagram.com/reel/DcaSyoQMoV1/> | `studiohuncho`, vignette seule |
| <https://www.instagram.com/reel/DhNwAneMhXZ/>, <https://www.instagram.com/reel/Dgc_MNqsXl9/> | `lyov.aleksanyan`, vignette seule |
| <https://www.instagram.com/reel/DehLzz2uJ87/> | `ping.motiondesign`, vignette seule |
| <https://x.com/lexifinadotcom/status/2129733723381706938> | téléchargement en échec |
| <https://www.youtube.com/watch?v=fDW3ruHOa80> | YouTube, 403 |
| <https://www.youtube.com/watch?v=Rf_jYOCLM5U> | YouTube, 403 |
| <https://www.youtube.com/watch?v=N8CTI5k_90w> | YouTube, connexion demandée |
| <https://www.youtube.com/watch?v=skbgLATU97k> | YouTube, 403 |
| <https://www.youtube.com/watch?v=RjIi6nrYF30> | YouTube, 403 |
| <https://www.youtube.com/watch?v=_2-DrtdMtos> | YouTube, 403 |
| <https://www.youtube.com/watch?v=gtDW5WnnURU> | YouTube, 403 |
| <https://www.youtube.com/watch?v=2q6PjGneR3Q> | YouTube, 403 |
| <https://www.youtube.com/watch?v=RS2CyNigors> | YouTube, 403 |
| <https://www.youtube.com/watch?v=zDHqbotkN1w> | YouTube, 403 |
| <https://vimeo.com/1156796803> | Vimeo, connexion demandée |
| <https://vimeo.com/1203512354> | Vimeo, connexion demandée |
| <https://player.vimeo.com/video/1211487896> | téléchargement interrompu |
| <https://player.vimeo.com/video/1211490457> | téléchargement interrompu |
| <https://contra.com/p/EBOAXoRA-ondra-ai-product-launch-spec> | page introuvable (404) |

## Où continuer

Annuaires publics qui recensent ces films : <https://www.revid.ai/launch-videos>, <https://motionvideo.xyz/creatives>, <https://representstudio.com>, <https://launchvideo.com>, <https://animatiq.ai/launch-directory>, <https://launchscene.app>. Les deux derniers annoncent plusieurs milliers de films ; ils n'ont pas été parcourus en entier.
