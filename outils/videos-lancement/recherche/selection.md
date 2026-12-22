# Cinq nouvelles vidéos : les références retenues

Choisies parmi les 174 vidéos du [`catalogue.md`](catalogue.md). Ce fichier se suffit : il donne pour chaque référence l'adresse, la commande, la charte mesurée, les gestes, le rythme et une histoire neuve. Le `../BRIEF.md` reste la règle commune.

| N° | Référence | Style en trois mots | Notre histoire | Note |
|---|---|---|---|---|
| 6 | [Dayflow](https://x.com/jerryliu/status/2073116662602342734) | pastel, feuilles, profondeur | **La clôture** : le mois se ferme jour après jour | 9,5 |
| 7 | [Treg](https://x.com/treg_ai/status/2128097126182010957) | nuit, points, jaune-vert | **Demandez.** : une question, le bon dossier | 9,5 |
| 8 | [Cloudflare](https://x.com/tjcages/status/1976657115633868884) | orange, tracé, trame | **Le plan s'agrandit** : l'activité monte, le système suit | 9 |
| 9 | [Tesseract](https://x.com/trymirage/status/2102429594804429138) | vieil écran, phosphore, photo | **Il attend** : l'ancien logiciel et son curseur | 9 |
| 10 | [Cardinal](https://contra.com/p/sccglZNe-cardinal-ai-launch-video-motion-graphics) | papier découpé, aplats, encre | **Vingt-neuf pense-bêtes** | 8,5 |

**Réserve honnête sur la 10.** Cardinal est la plus différente de tout ce que nous avons, et ses plans de 7,7 s à 24,4 s sont au niveau des références. Le reste est en dessous : titres centrés sur beige, deux plans d'archives avec des personnes. S'en tenir à cette fenêtre. Si Teo la trouve trop simple, la remplaçante est la table de travail de `kimi_moonshot-7467` (catalogue), avec une autre histoire : celle des pense-bêtes ne s'y transpose pas telle quelle.

**Comment les mesures ont été prises.** Couleurs : images extraites de la vidéo, converties en bt709 (sauf Treg, livrée en pleine échelle bt601), puis couleurs dominantes ; à quatre unités près. Rayons et tailles : en pixels, sur des extraits à l'échelle 1920×1080. Ombres : estimées à l'œil. Polices : les équivalents libres ont été affichés à côté de l'original ; les noms d'origine ne sont pas connus. Ruptures : changements brusques d'une image à l'autre, coupes et transitions très rapides confondues. **Tempo : calculé sur le signal, non écouté** ; deux valeurs quand le calcul hésite. La lecture en continu n'a pas été regardée.

## Préparer le travail

Les cinq commandes ont été rejouées le 22/12/2026 : quatre fichiers en 1920×1080, le cinquième en 2000×1124.

```bash
pip install -q --break-system-packages yt-dlp
R=~/ref; mkdir -p "$R"          # toujours hors dépôt
F='bv*[height<=1080]+ba/b[height<=1080]/bv*+ba/b'
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref6.mp4" https://x.com/jerryliu/status/2073116662602342734
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref7.mp4" https://x.com/treg_ai/status/2128097126182010957
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref8.mp4" https://x.com/tjcages/status/1976657115633868884
yt-dlp -N 8 -f "$F" --merge-output-format mp4 -o "$R/ref9.mp4" https://x.com/trymirage/status/2102429594804429138
curl -L -o "$R/ref10.mp4" "https://media.contra.com/video/upload/fl_progressive/q_auto:best,w_2000/bttcxythronz5kzsxhxs.mp4"

# planches horodatées (2 images par seconde), pour N = 6 à 10
N=6; ffmpeg -v error -y -i "$R/ref$N.mp4" -vf "fps=2,scale=480:-2,drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x6:padding=4" "$R/planche-$N-%02d.jpg"
# un passage à 10 images par seconde (ici de 17 s à 22 s)
ffmpeg -v error -y -ss 17 -t 5 -i "$R/ref$N.mp4" -vf fps=10 -q:v 3 "$R/passage-$N-%03d.jpg"
```

Polices libres (à placer en `.woff2` dans `kit/public/polices/`, à déclarer dans `theme.ts`) :

```bash
npm i --no-save geist @fontsource/figtree @fontsource/instrument-serif @fontsource/instrument-sans @fontsource/schibsted-grotesk @fontsource/courier-prime @fontsource-variable/newsreader @fontsource-variable/archivo
```

Chartes à ajouter à `CHARTES` (mêmes champs que les cinq premières ; une charte ne suffit pas, lire aussi la section de la vidéo) :

```ts
ref6:  { titre: "'Figtree', sans-serif",           accent: "#fc6428", papier: "#f6f4f2", haut: "#f8f8f8", bord: "#eceef4", tuile: "#fc6428", badge: "#5c78e0", clic: "#5c78e0" },
ref7:  { titre: "'Geist Pixel', monospace",        accent: "#dcfc34", papier: "#0b0b0b", haut: "#1f1f1f", bord: "#090909", tuile: "#dcfc34", badge: "#dcfc34", clic: "#dcfc34" },
ref8:  { titre: "'Schibsted Grotesk', sans-serif", accent: "#ff4801", papier: "#fef9f4", haut: "#fffefa", bord: "#fcf6f0", tuile: "#ff4801", badge: "#0c94fc", clic: "#ff4801" },
ref9:  { titre: "'Courier Prime', monospace",      accent: "#cbede1", papier: "#041c04", haut: "#0e130f", bord: "#050605", tuile: "#cbede1", badge: "#3098b4", clic: "#ffffff" },
ref10: { titre: "'Newsreader', serif",             accent: "#ff5221", papier: "#ff5221", haut: "#ff5221", bord: "#ff5221", tuile: "#fee91f", badge: "#8cd6e1", clic: "#1c1c1c" },
```

Rappels du brief qui valent pour les cinq : 60 images par seconde, aucune marque ni logo tiers à l'écran, aucune personne, aucun fichier de la référence repris, chiffres de la démonstration publiée uniquement.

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

### Gestes signature

1. **Le texte encadre l'objet** (13 s, 17 s, 21 s) : « Votre journée » à gauche, l'objet au centre, la suite à droite. Le mot suivant s'éclaire quand l'objet a fini de se transformer.
2. **La compression** (5 à 11 s) : de vraies fenêtres empilées en profondeur s'écrasent en bandes de 100 px, leur contenu devient flou, un titre propre apparaît dessus.
3. **Le classeur** (15 à 19 s) : un panneau se relève vers nous comme un écran, d'autres dépassent derrière lui.
4. **Les feuilles deviennent des marches** (20 à 23 s) : elles se couchent en perspective et mènent à une porte de ciel. Même matière du début à la fin.
5. **Le bloc qui se tranche** (28 à 31 s) : un volume bleu flou, sommets marqués de points blancs, se sépare en couches fines à liseré clair.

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

### Gestes signature

1. **Le rideau de lumière** (1 à 4 s) : une bande verticale balaie le globe ; les points qu'elle touche s'allument et gardent leur couleur.
2. **La phrase à pilules** : gris pour les mots fixes, pilules sombres pour les mots choisis. Elle passe au jaune-vert à la validation, puis **rétrécit et se range en haut à gauche** : elle reste le titre de tout ce qui suit.
3. **Les cartes en arc** (8 à 13 s) : posées sur l'horizon comme sur une roue, la centrale plus grande et cerclée.
4. **Le compteur qui baisse** (16 à 23 s) : 523, 167, 92 ; chaque case cochée éteint des points sur le plan et réduit la liste au même instant.
5. **La fiche au centre, ses dix liens** (26 à 30 s) : un trait part vers chaque carte, qui se remplit puis se coche ; jauge « 10 / 10 » sous la photo.
6. **La fiche à onglets** (33 à 45 s) : même en-tête fixe, contenu dense différent par onglet : anneau, barres, réseau, texte.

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

### Gestes signature

1. **Le tracé de construction** (0 à 3 s) : axes en pointillés, cercles, rectangle ; la forme se dessine puis se remplit.
2. **Le soleil tramé** (3 à 9 s) : le halo monte dans un quadrillage de petits caractères qui scintillent. Il revient à la fin.
3. **Le bouton qui avale l'écran** (9,6 à 11 s) : il grossit, ses bords deviennent des carrés, et le blanc de la pilule est déjà le papier du plan suivant.
4. **Du détail au plan entier** (13 à 19 s) : macro sur une seule boîte, puis recul jusqu'au schéma complet, encadré comme une pièce sélectionnée.
5. **La courbe qui part** (34 à 37 s) : pics rouges irréguliers, puis un point, et tout ce qui suit est plat et calme.
6. **Avant contre après** (38 à 42 s) : deux panneaux, l'orange pousse le crème hors du cadre.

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

### Gestes signature

1. **L'entrée dans l'écran** (0 à 7 s) : une seule poussée, de la pièce entière jusqu'au phosphore. La courbure du verre et le bord beige sortent du cadre sans coupe.
2. **Le curseur est le personnage** : carré clignotant, puis flèche en gros pixels ; il clique sur le cube, et le film démarre.
3. **Une forme, huit matières au moins** (11 à 13 s, puis 20 à 27 s) : même silhouette, même course, en caractères verts, fil de fer, encre, rayures, facettes, papier.
4. **Les panneaux en suspension** (13 à 20 s) : fiches à titre énorme autour d'un champ de saisie, reliées par des fils, au-dessus d'un sol quadrillé.
5. **Le retour** (24 à 28 s) : on ressort de l'écran, la pièce est la même, l'image dedans ne l'est plus.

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

## Vidéo 10 · Vingt-neuf pense-bêtes

**Référence de style** : Cardinal, par Andrey Ramirez, 31 s, 2000×1124, 30 i/s, **fichier sans piste son**. **Durée visée** : 30 à 34 s. **Fichier** : `omega-10-pense-betes-v1.mp4`

### Charte

| Élément | Relevé |
|---|---|
| Aplats | rouge orangé `#ff5221`, jaune `#fee91f`, bleu `#8cd6e1`, bleu grisé `#a1d0d7` |
| Neutres | noir `#1c1c1c`, blanc cassé `#f8f6f2`, sable `#d0c4b4` ; le beige `#ede4db` est à éviter en fond uni |
| Filets | grille à 1 px, blanc à 30 % sur le rouge et le bleu |
| Carrés | pense-bête à motif : angles vifs ; pense-bête à icône : rayon 8 à 10 px ; inclinés de 2 à 10 degrés, souvent un second carré dépasse dessous |
| Encre | trait noir de 4 px, bouclé, coupé par le bord du carré ; flèches rouges de 5 px, à boucle, pointe ouverte |
| Étapes | pilules jaunes de 96 px de haut, entièrement rondes, décalées en escalier |
| Ombres | aucune dans la source. Nous en ajouterons une, courte et nette, sous le coin décollé : c'est là que nous pouvons faire mieux |
| Polices | titres et pense-bêtes : **Newsreader** 300 à 400, grand corps optique, interlettrage −0,03 em ; pilules et tampons : **Instrument Sans** 500 et 600 |

### Gestes signature

1. **Les lettres découpées** (8 à 10 s) : chaque lettre sur son papier de couleur, éparpillée, puis alignée sur une bande blanche.
2. **Le carré qui change** (7,7 s puis 12 à 14 s) : il reste au centre, son icône et sa couleur changent à chaque temps.
3. **L'avalanche** (14,3 à 15 s) : en moins d'une seconde, étoiles, macarons et bandeaux couvrent l'écran. Une rupture par image, puis tout s'efface.
4. **L'escalier d'étapes** (15,5 à 19,8 s) : pilules en diagonale, reliées par des flèches qui se tracent.
5. **Trois aplats, trois phrases** (19,8 à 22 s) : rouge, bleu, jaune, un temps chacun.
6. **Le grand recul** (22,4 à 24,4 s) : un pense-bête au centre, puis neuf, puis quinze, chacun à sa place dans la grille.

### Rythme

Vingt-cinq ruptures en 31 s, franches, sur le temps ; 38 % d'images presque immobiles entre deux gestes, ce qui donne l'effet papier découpé. Pas de tempo à relever : en composer un, vers 110, sec et joueur.

### Histoire

Beaucoup d'entreprises tiennent grâce à des petits carrés collés partout. Omega les lit, les trie, les fait, et les rend un par un à signer. **L'image forte** : vingt-neuf carrés en désordre qui se rangent par couleur ; le compte exact de la démonstration.

| Moment | Texte | À l'écran |
|---|---|---|
| L'accroche | Rappeler Lemaire. | un seul carré jaune, écriture à l'encre, plein écran rouge ; il se colle avec un petit rebond |
| Le débordement | Relancer. Vérifier. Classer. Répondre. | un carré par temps fort, puis avalanche de tampons : « Urgent », « À relancer », « Demain », « Vu ? » |
| Le constat | Votre entreprise tient sur des pense-bêtes. | recul : ils couvrent tout l'écran |
| Le tri | Omega les lit tous. | ils se retournent, prennent quatre couleurs, glissent dans la grille : `3` réponses, `6` relances, `12` factures, `8` messages |
| La méthode | Lire. Rapprocher. Rédiger. Vous demander. | escalier de pilules, flèches à l'encre, sur bleu |
| Le détail | Rien ne part sans votre accord. | macro : un carré se déplie en vraie relance, dense et lisible ; « Valider » ; le carré se décolle et s'envole |
| Le compte | `29` | le nombre plein écran descend à mesure que les carrés partent |
| La fin | Il en reste un. Le vôtre. | un dernier carré vierge, un trait d'encre y dessine le symbole ; Omega · Les agents font le travail. Vous gardez la main. · Réserver un appel · omegaai.fr |

**Faisable avec** : SVG et CSS, textures de papier libres, tracés à l'encre animés ; aucune 3D. **À éviter** : archives, logos de réseaux, titres centrés sur beige. Soigner ce qui manque à la source : grain du papier, coin qui se soulève, ombre portée, carte vraiment dense quand un carré s'ouvre. **Ne double pas** : la 3 pèse une pile de papier sous une lumière de bureau ; ici tout est graphique, plat, coloré et compté.

---

## Ordre de production conseillé

1. **La 7 et la 8** d'abord : tout se dessine en code, le niveau des sources est haut, le risque faible.
2. **La 6** ensuite : la matière des feuilles demande des essais.
3. **La 10** : simple à monter, exigeante sur le papier et l'encre.
4. **La 9** en dernier, avec du temps pour la 3D : la pièce doit tenir le plein écran.
