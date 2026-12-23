# Ce que Teo aime, ce qu'il rejette, et comment trier

22/12/2026, quatrième version. À lire **avant** de choisir une référence ou de rendre un plan. Ce fichier passe avant les notes de `catalogue.md` et avant la version 2 de `selection.md`.

## Les six références validées par Teo

« Oui top » à Spark, T0 et Commas, puis « Holo aussi, mon exemple 1, mon exemple 2 aussi, note tout ça, Commas aussi ». **Toute vidéo Omega part de ces six films, et d'aucun autre.**

| | Film | Ce qu'on lui prend |
|---|---|---|
| 1 | [Evey](https://www.instagram.com/reels/DfZiBU0o2Cp/), exemple 1 de Teo | la lumière floue qui vit derrière tout le film et change le fond |
| 2 | [acme](https://www.instagram.com/reels/Ded5mkEMC_V/), exemple 2 de Teo | une forme qui en devient une autre, du logo au plan suivant |
| 3 | [Spark](https://www.motionstash.io/home/spark.mp4) | la pastille de la phrase qui grandit et devient la scène ; l'écran de logiciel sobre, une seule couleur |
| 4 | [T0](https://x.com/MarkKnd/status/2095477905845547492) | le trait qui guide l'œil d'un mot au suivant ; la case du tableau qui remplit l'écran |
| 5 | [Commas](https://www.motionstash.io/v2/films/commas.mp4) | les lettres en vrac qui se rangent ; le panneau qui se remplit de lumière avant son contenu |
| 6 | [Holo](https://www.motionstash.io/v2/films/holo.mp4) | un même dégradé qui remplit les lettres, puis une image, puis un bouton |

**Ce qui domine, planches côte à côte :** un fond noir ou blanc, presque jamais gris, jamais de touches de clavier ; une teinte vive qui éclaire ; une grande linéale serrée, une phrase courte ; un vrai écran de logiciel à filets fins ; un objet qui passe d'un plan au suivant. Seul Commas s'appuie sur un paysage, et il le transforme aussitôt.

**L'étalon du mouvement** applique tout cela à Omega : `kit/src/videos/EtalonPassages.tsx`, avec ses composants dans `kit/src/kit/Elan.tsx` et `Passages.tsx`. Voir la fin de ce fichier. Les transitions elles-mêmes, mesurées : `transitions.md`.

## Les deux exemples parfaits

Donnés par Teo le 22/12/2026 : « voici l'exemple parfait, cherches-en d'autres qui sont dans la même DA, regarde la manière de faire les transitions », puis « elle aussi ».

| | Film | Durée | Fond clair | Fond sombre | Secousses | Changements francs |
|---|---|---|---|---|---|---|
| **1** | [Evey, publié par kendel4204](https://www.instagram.com/reels/DfZiBU0o2Cp/) | 48 s | 5 % | **81 %** | 6,0 | 28, un toutes les 1,5 s |
| **2** | [acme, publié par ab.nasirr](https://www.instagram.com/reels/Ded5mkEMC_V/) | 18 s | 53 % | **39 %** | 9,2 | 7 pics nets, un toutes les 1,3 s |
| Repère | Dayflow, aimé aussi | 42 s | 95 % | 0 % | 2,4 | |

**Deux règles de la version précédente étaient fausses.** « Fond clair obligatoire » : le premier exemple est sombre 81 % du temps. « Pas de lueur, de pixels, d'icônes en orbite ni de filets » : les deux exemples en ont. Teo a dit que le clair est mieux, et ça reste vrai à qualité égale, mais ce n'est pas ce qui décide. **Ce qui décide : l'enchaînement et la finition.**

## La règle : chaque plan naît du plan d'avant

Lu image par image, à 30 images par seconde, sur les deux exemples.

1. **Un élément du plan devient le plan suivant.** acme : trois formes s'assemblent en logo, le logo devient un cube en filets, le cube se pose dans un carré blanc, le carré se multiplie et ouvre tout l'écran (images 28 à 146). Evey : la boule rose et cyan revient à chaque étape, derrière un mot, derrière un bouton, puis au-dessus du logo final.
2. **La lumière change le fond, pas une coupe.** Evey : une onde floue vit derrière tout le film. Elle monte, couvre le noir et laisse le blanc (90 à 104), puis fait l'inverse (162 à 168). Elle change de teinte en fondu, sur 30 à 45 images.
3. **Quand il y a une coupe, elle est à pleine vitesse.** Le plan sortant accélère sur 6 à 8 images, la coupe tombe au plus vite, le plan entrant arrive déjà lancé, **dans la même direction**, et freine sur 8 à 12 images. Jamais de fondu enchaîné mou, jamais d'arrêt avant de partir.
4. **Les mots arrivent un par un**, en gris, puis passent au blanc ou au noir, avec 2 à 4 images d'écart. Un seul mot change de style.
5. **Le clic a une conséquence visible.** Une onde plie le panneau, la ligne devient une pastille pleine, ou la fenêtre naît sous le curseur.
6. **La caméra ne s'arrête jamais tout à fait.** Entre deux gestes, une dérive lente. Départ lent, milieu très rapide, arrivée longue.
7. **Une seule teinte d'accent à la fois**, et une police sans empattement, grande, serrée.
8. **Le contenu est vrai** : une question d'entretien, un calendrier, une transcription, des noms, lisibles en entier.

## Le tri, en sept questions

Un « non » à l'une des quatre premières élimine la référence, ou le plan.

1. Puis-je nommer l'objet qui passe d'un plan au suivant ?
2. Les coupes tombent-elles en plein mouvement, dans la même direction des deux côtés ?
3. Chaque arrivée freine-t-elle longuement, sans rebond ni arrêt sec ?
4. Une image arrêtée au hasard est-elle assez propre pour être imprimée ?
5. Peut-on lire une vraie donnée de travail, en entier ?
6. Y a-t-il une seule teinte d'accent, et une lumière qui vit derrière ?
7. Une entreprise sérieuse signerait-elle ce film ? Teo a rejeté ce qui fait « jeux vidéo » : chiffres en gros pixels, écran cathodique, carte en points, tout qui clignote en même temps.

## Comment ces films ont été trouvés, et leurs mesures

Chemin suivi : comparaison par ressemblance d'image entre les deux exemples et 4 419 affiches de films de lancement. Elle a retrouvé Evey, publié aussi par le studio [Motionstash](https://www.motionstash.io/), puis d'autres films du même studio. 56 films regardés en planches, six image par image. Spark, T0, Commas et Holo sont validés. **Blackbox ne l'est pas : ne rien produire dessus.**

| | Film | Durée | Clair / sombre | Secousses | Changements | Départ / freinage |
|---|---|---|---|---|---|---|
| Repère | Evey | 48 s | 5 / 81 % | 6,0 | 28 | 6 / 8 images |
| **1** | [Spark, Motionstash](https://www.motionstash.io/home/spark.mp4) | 52 s | 69 / 31 % | 6,0 | 28 | 7 / 9 images |
| **2** | [T0, par Mark Vassilevskiy](https://x.com/MarkKnd/status/2095477905845547492) | 23 s | 48 / 52 % | 3,5 | 14 | 6 / 6 images |
| **3** | [Commas, Motionstash](https://www.motionstash.io/v2/films/commas.mp4) | 44 s | 94 / 0 % | 6,0 | 31 | 10 / 11 images |
| **4** | [Blackbox, par Varchasva](https://x.com/Varcyyyy/status/2095593764417146919) | 15 s | 3 / 91 % | **22,1** | 15 | 4 / 6 images |
| **5** | [Holo, Motionstash](https://www.motionstash.io/v2/films/holo.mp4) | 45 s | 90 / 1 % | 13,9 | 31 | 8 / 10 images |

1. **Spark.** Marque inventée par le studio pour montrer son travail. Le rythme d'Evey, en orange. La pilule « 22 » de la phrase grandit et devient la scène (images 58 à 78). La couleur arrive d'abord en nappe floue dans la carte, l'image apparaît ensuite dedans (185 à 191, 206 à 215). Du noir au blanc par une coupe nette sur un écran déjà en mouvement (319 à 322). Une ligne du tableau se soulève et s'éclaire (748 à 758). À ne pas reprendre : l'homme à l'écran.
2. **T0.** Le plus proche d'Omega : un logiciel de comptabilité. Noir et blanc alternés, un vert, un rose pour l'erreur. Des traits de craie relient un mot au suivant et guident la caméra (178 à 250). Le tableur en erreur se réduit à une case, elle passe au vert et remplit l'écran (385 à 428).
3. **Commas.** La version claire. Un paysage vire au bleu, se découpe en virgule et devient le logo (104 à 131). Tableaux de gestion denses, qui défilent, avec un reflet bleu qui remplit chaque panneau avant son contenu (543 à 555).
4. **Blackbox.** La famille d'acme : la barre orange du graphique s'épaissit, un lieu apparaît dedans, on y entre, un trait devient un carré, le carré devient le logo (165 à 270, à 24 images par seconde). **Le plus risqué** : plus de secousses que Tesseract (17,8), rejeté. Prendre l'enchaînement, pas le bruit.
5. **Holo.** Un même dégradé rose, orange et bleu devient tour à tour les lettres, une image faite de points, une boule, un champ de saisie (0 à 392). À ne pas reprendre : la mascotte.

**En réserve.** [Bolt, par Skale](https://x.com/SkaleSolutions/status/2100210137093075131), 54 s : la même onde bleue qui balaie le texte et amène la phrase suivante, mais un peu plus rude. [RunInfra, par Hazene](https://x.com/Hazene_Edit/status/2116558650257158493), 37 s : carrés verts sur blanc, très calme. [Contra, par Mark Vassilevskiy](https://x.com/MarkKnd/status/2007499950389862447), 30 s : blanc, lueur mauve, grille qui s'ouvre. [Bloop](https://x.com/DarshPatel2714/status/2133151861033288191), 32 s : même palette qu'Evey, finition en dessous.

**Ce qui n'est pas établi.** Evey est publié par deux comptes différents, et Commas figure chez Motionstash comme chez Addx Studio, un autre studio avec lequel kendel4204 travaille : l'auteur réel n'est pas connu. Aucun son écouté. Aucun compte utilisé.

## Ses avis précédents, dans ses mots

> « Il y a que la première que je trouve bien. Sinon, les 2 autres, c'est trop IA, c'est mal fait. Enfin, toutes les autres sont mal faites. »
> « C'est aussi le niveau de finition, c'est pas que la couleur. […] Mais oui, le clair est mieux, ça c'est sûr et certain. […] Les autres sont trop un petit peu jeux vidéo, tu vois. Elle fait plus pro, posé, tu vois. »

« La première », confirmé par Teo : **Dayflow**. Rejetés : Treg, Cloudflare, Tesseract, et le film rouge puis turquoise de john.schnei avec sa reprise par qasim.motion. Sous l'image de Stripe : « elle ok à la limite ». Sur les quatre films du réseau Instagram : « non, autre, regarde, cherche d'autres ».

## Dayflow et les rejetés, chiffrés

Dix images par seconde sur tout le film. « Fond » : la clarté médiane de l'image. « Couleur vive » : part de l'image à la fois très saturée et lumineuse. « Secousses » : changements brusques de toute l'image, pour dix secondes.

| Film | Fond clair | Fond sombre | Couleur vive | Secousses |
|---|---|---|---|---|
| **Dayflow, aimé** | 95 % du temps | 0 % | 1,0 % | 2,4 |
| Ses références 1, 2, 3 et 5 | 55 à 89 % | 0 à 17 % | 0,3 à 1,2 % | 2,2 à 7,7 |
| Cloudflare, rejeté | 64 % | 0 % | **31 %** | 1,6 |
| Treg, rejeté | 19 % | **81 %** | 0,3 % | 0,9 |
| Tesseract, rejeté | 7 % | **76 %** | 0,9 % | **17,8** |
| Rouge-turquoise, rejeté | 35 % | **64 %** | 5,0 % | 9,9 |

**La clarté ne suffit pas.** Cloudflare est clair les deux tiers du temps, calme, et rejeté quand même. Treg est calme aussi. Ce qui les sépare de Dayflow se voit en taille réelle, à la finition :

| | Dayflow | Les rejetés |
|---|---|---|
| **De quoi c'est fait** | feuilles et volumes qui ont une épaisseur, posés dans une lumière | contours, pointillés, points, pixels, aplats : un schéma ou un écran de jeu |
| **Le bord d'une carte** | une ombre courte et douce ; un seul filet de couleur, à gauche | un trait gris sur du noir, des poignées de sélection, des tirets |
| **Le contenu** | des lignes entières qu'on lit : tâche, heure, catégorie | des libellés techniques, des compteurs, ou une carte presque vide |
| **Les lettres** | une linéale sobre, un mot en sérif | gros pixels, chasse fixe en capitales |
| **La couleur** | pastel, fondue dans la lumière | jaune fluo, magenta, orange plein cadre, lueur turquoise |
| **Le mouvement** | un seul geste à la fois, long, qui ralentit | tout bouge, tourne, clignote ou se transforme |
| **Le vide** | autour de l'objet, pour le laisser respirer | rempli de points et de grilles, ou noir |

**À lire avec les deux exemples parfaits en tête** : ce tableau explique les quatre rejets, il n'interdit pas le noir. Nuance : Dayflow a un petit cadenas en points, et la référence 5 quelques mots en pixels. Un détail de ce genre passe ; un film bâti dessus, non. Quatre rejets et cinq films aimés mesurés ne font pas une science : la règle se corrige à chaque avis de Teo.

## Archive : quatre propositions claires (avant les deux exemples)

Seule Stripe a eu un avis, « ok à la limite ». Le tri par la clarté dont parle ce passage est abandonné.

Cherchées ensuite, avec ce tri : 957 affiches de films de lancement triées sur leur clarté, environ 440 regardées, 48 retenues, 44 films nouveaux regardés en neuf images, sept en grand. **Ne rien produire dessus avant l'accord de Teo.** Dayflow reste la référence de la vidéo 6.

| | Film | Pourquoi il tient | Fond clair | Couleur vive | Secousses |
|---|---|---|---|---|---|
| **A** | [Legora](https://x.com/WeAreLegora/status/2107078811925746132), 47 s, 1920×1080, 30 i/s | lumière du jour qui glisse sur un fond blanc, plaques de verre épais, un seul objet à la fois, gros plan sur « Oui / Non » | 100 % | 0 % | 0,0 |
| **B** | [Stripe](https://x.com/stripe/status/2049621560743608481), 41 s, 1920×1080, 50 i/s | blanc teinté de lilas, gros plans sur de vrais écrans de gestion, lignes d'un relevé qui se posent une à une, puis recul sur tout le tableau de bord | 92 % | 1,7 % | 2,5 |
| **C** | [Gmail](https://x.com/Google/status/2009265269382742346), 71 s, 1920×1080, 30 i/s | bleu très pâle, grandes feuilles inclinées avec leur ombre, vrais messages, réponse rédigée puis envoyée | 100 % | 0,2 % | 0,0 |
| **D** | [Ramp](https://x.com/rampglass/status/2124885462921904233), 34 s, 1920×1080, 30 i/s | mots géants vus à travers du verre coloré, services de l'entreprise en lettres pleine page, beaucoup de vide | 97 % | 0,1 % | 6,8 |

**Leurs limites.** Legora : textes gris sur gris, à foncer. Stripe : ouverture et fin violettes foncées, à ne pas reprendre. Gmail : 71 s, trop long, et des mots en dégradé bleu. Ramp : un passage sur fond noir, et le plus vif des quatre.

**Ce que ça change pour les scripts 7 à 10 :** les histoires peuvent rester, c'est l'habillage qui change. Proposition : 7 « Demandez. » avec Stripe, 8 « Le plan s'agrandit » avec Ramp, 9 « Il attend » avec Legora, 10 « Du travail en moins » avec Gmail. Deux images fortes sont à réinventer, parce qu'elles viennent des films rejetés : la carte de nuit (7) et le plan tracé à l'encre orange (8).

**En réserve.** [Mercury](https://x.com/immad/status/2112578524192416169), 37 s, paie et banque, gris chaud, très sobre, mais une ouverture sombre. [Lightfern](https://x.com/lightfern_ai/status/2122708345442214132), 30 s, gravure bleue sur blanc, magnifique, mais une maquette de ville en 3D qui peut retomber dans « jeu vidéo ». [Le café, par john.schnei](https://www.instagram.com/reel/Dg9-v7UA5yC/), 47 s, reel Instagram : fond blanc 99,6 % du temps, vraies photos de produits, posé ; il passe le tri, mais il raconte une marque et montre peu d'écrans de gestion. Écarté après examen : [Saldoa](https://x.com/pythonhubdev/status/2130256911480258578), beaux objets réels, mais chiffres en pixels. Écarté à tort à cause du noir : [le film pour Linear, par john.schnei](https://www.instagram.com/reel/DgNlicJgISM/), lueur bleu-violet, icônes en orbite. À revoir avec la nouvelle règle. Teo ne l'a pas vu.

**Ce qui n'a pas été fait.** Films vus en images fixes, sans le son. Pour A, B, C et D, un seul passage a été regardé image par image : la charte et les transitions seront mesurées une fois le choix fait.

## Archive : quatre films du réseau Instagram, refusés par Teo

**Refusés le 22/12/2026.** Ma lecture : bien rangés et calmes, mais chaque plan remplace le précédent au lieu d'en sortir.

Chemin suivi : les pages publiques de john.schnei et de qasim.motion, puis les créateurs qu'ils citent et ceux qui commentent leurs reels. 63 pages de comptes ouvertes, dont 53 montraient des publications ; 42 reels vus en images fixes. La liste des abonnements demande une connexion : elle n'a pas été lue. Aucun compte utilisé.

| Film | Durée | Fond clair | Fond sombre | Couleur vive | Secousses |
|---|---|---|---|---|---|
| **Dayflow, aimé** | 42 s | 95 % | 0 % | 1,0 % | 2,4 |
| 1. [Highbeam, par john.schnei](https://www.instagram.com/reel/DdrVZn6xccv/) | 14 s | 100 % | 0 % | 0 % | 0,7 |
| 2. [Ren, publié par leonmotion.design](https://www.instagram.com/reel/DfkOrL9vqmy/) | 52 s | 93 % | 0 % | 0,1 % | 2,9 |
| 3. [Muse, publié par leonmotion.design](https://www.instagram.com/reel/DetmrL8uC0u/) | 35 s | 95 % | 0 % | 0,4 % | 2,3 |
| 4. [Base44, par wix.motion.studio](https://www.instagram.com/reel/Db01I4btGVm/) | 54 s | 65 % | 18 % | 2,8 % | 7,4 |

1. **Highbeam.** Trésorerie : des cartes de comptes, un tableau dont les cases passent de « calcul en cours » au chiffre, une liste de fichiers, des documents lus un par un. Le sujet le plus proche d'Omega. Limite : 14 s seulement, à compléter par nos propres plans.
2. **Ren.** Un ordinateur posé sur un bureau en bois. L'heure est écrite à l'écran et la lumière de la pièce suit : matin, après-midi, fin de journée, soir. Idée à garder pour Omega : une journée d'entreprise, d'une seule vue. À ne pas reprendre : la boule à visage.
3. **Muse.** Ciel et nuages, bleu très pâle, messages en relief doux, gros plan sur la barre de saisie. À ne pas reprendre : la peluche, la soucoupe, les logos flottants.
4. **Base44.** Papier grainé, vraies photos d'atelier et de matière, fenêtres de gestion posées dessus. Le plus vif des quatre, avec un passage noir au milieu : à ralentir. Des personnes dans certaines photos : prendre des lieux et des objets.

**En réserve.** [Getflip, par creativelasse](https://www.instagram.com/reel/DgLEHNTIAsm/) : une très belle ouverture, un bureau clair avec un tableau de liège et des notes jaunes, puis une carte en pixels et du bleu vif. [Parloa, par joe.motions](https://www.instagram.com/reel/Dgs_VmfIa3j/) : très posé, mais presque vide. [Stoa, par ab.nasirr](https://www.instagram.com/reel/DgnbMN_Ooce/) : bon usage du vert et des lettres à empattements, mais 45 % du temps dans le sombre.

**Non vus** (Instagram demande une connexion) : [wix.motion.studio, Studio Two](https://www.instagram.com/reel/Df2zSIPtyS6/), [stepan.straufvfx](https://www.instagram.com/reel/DgxqmcPNBpq/), [leonjoelboeseleger](https://www.instagram.com/reel/DR-T9IwjUq4/), [addimotions](https://www.instagram.com/reel/Dgh7xH-srKR/).

## Nos premières vidéos, relues avec la même règle

Regardées en planches le 22/12/2026, au moment où Teo les a refusées. « Changements » : comptés comme pour les références (Evey : 28 en 48 s).

| Vidéo | Changements | Ce qui ne va pas | À garder |
|---|---|---|---|
| 1 | film non livré, planche seule | un bureau posé dans l'herbe, quatre ciels, une couleur par icône ; douze plans sans objet commun | l'histoire : la nuit travaille, le matin on valide. L'étalon la reprend |
| 2, film | 15 en 38 s | dix petites fenêtres sur dix morceaux de paysage ; une couleur par icône ; texte minuscule dans les cartes | le fil rouge qui relie les écrans |
| 2 et 3, nouvelles images | | du papier, un colis, un carnet : le logiciel a disparu ; petite phrase isolée à gauche | rien |
| 4 | 18 en 42 s | mer et phare, une carte postale ; les plans se suivent sans naître l'un de l'autre | la courbe des commandes qui s'arrête |
| 5 | 16 en 36 s | touches grises, plaque rouge en relief, tableau de bord de six couleurs | la phrase tapée qui règle l'écran |
| 6 | **1 en 39 s** | la plus propre, mais aucun rythme : tout glisse à la même vitesse ; pastel sans teinte forte | les lignes, sobres et lisibles |
| 10 | 14 en 36 s | lettres à empattements, rouge puis turquoise ; style déjà refusé | la liste du matin qui se coche |

## L'étalon du mouvement

« Le travail de la nuit », 18 secondes. L'écran, les plages horaires et les 29 éléments sont ceux de la page Gestion du site. La vidéo : `livraisons/etalon-mouvement.mp4`.

**Première version, 22 s, refusée par Teo** le 22/12/2026 : « toujours un gros problème dans les transitions, c'est mal fait, regarde comment ils font leurs transitions, c'est pas animé ». Il renvoie aux vidéos déjà faites pour Omega : la plus aboutie est `public/formation/bienvenue.mp4`. L'erreur : appliquer l'idée des références (un objet qui traverse le film) sans reprendre leur geste. La caméra bougeait à peine, sans flou de mouvement ni volume, et le même rectangle orange servait à tout.

**Seconde version : chaque coupe reprend un passage précis. Pas encore validée par Teo.**

| Coupe (30 i/s) | Passage repris | Chez nous |
|---|---|---|
| 47 | Evey 1,40 à 1,70 s | la phrase et les cartes foncent vers la caméra, puis « Omega le fait cette nuit. » |
| 93 | Evey 6,90 à 7,50 s | la phrase file à gauche, l'écran de la nuit arrive incliné de la droite |
| 176 | Bienvenue 2,73 à 3,90 s | la caméra plonge dans la barre orange, qui devient le plein écran |
| 212 | Bienvenue 5,07 à 5,90 s | la phrase est aspirée vers le haut, la liste du matin monte du bas en perspective |
| 272 | Evey 8,75 à 9,60 s | la liste bascule vers le haut, la facture se redresse |
| 338 | Commas 38,70 à 39,50 s | tout recule, coupe sur le bouton très grossi |
| 372 | Bienvenue 11,40 à 12,40 s | un disque s'ouvre derrière le bouton, qui devient une case du mur des 29 |
| 440 | Spark 46,20 à 46,90 s | léger recul, coupe sur le logo très grossi |

**Pour l'employer dans une autre vidéo :** pour chaque coupe, choisir d'abord le passage dans `transitions.md` et le reprendre à l'identique, contenu mis à part. Ne jamais en inventer un.
