# Les règles des films Omega · version 1, figée le 23/12/2026

**C'est le seul fichier de règles.** Il remplace `BRIEF.md`, `FINITIONS.md`, `TRANSITIONS.md`, `HISTOIRES.md` et les scripts, rangés dans `archives/` : ne pas les suivre, ils se contredisent. Il a été réglé sur trois films finis : la présentation (« magnifique, top »), le film 3 et le film 6.

**Il ne bouge plus pendant la fabrication.** Teo, le 23/12 : « on modifie les règles à chaque fois ». Une remarque de Teo se corrige partout dans le film concerné, et part à la session qui coordonne ; elle entrera dans une version 2, pour tous les films en même temps. Pour un cas que cette page ne prévoit pas : faire comme la vidéo suivie, et le noter dans le découpage.

## 1. Le sujet

- **Le héros est le produit.** Omega est un ERX : il fait le travail, décharge les équipes et réunit tout au même endroit. Une seule idée par film.
- Jamais une histoire de relance de facture, ni la semaine d'une employée.
- Le film suit **une** vidéo que Teo aime, plan par plan : l'instant copié est écrit dans le code. On reprend sa mise en page, sa lumière, son rythme, ses tailles. Les mots, les données, le logo, le son et les images sont à nous.
- Durée : 24 à 48 secondes.

## 2. L'image

1. **Une seule chose à lire par écran**, qu'on peut dire en cinq mots.
2. **Trois lignes au plus dans une carte**, une en noir, les autres en gris. Un tableau plus long n'est permis que comme fond : gris, flou ou coupé, avec une seule ligne en couleur qui en sort.
3. **Texte de carte : 32 px au moins**, en 1920. Seule exception : ce qui sert de décor et n'a pas besoin d'être lu. L'adresse du dernier plan : 36 px au moins.
4. **Phrases : 76 à 90 px.** Teo a trouvé 92 à 112 « un tout petit peu trop gros ». Un mot seul peut être bien plus grand quand la vidéo suivie le fait.
5. **Une seule couleur par film** : un noir, deux gris, une teinte et ses clairs. Un paysage garde ses couleurs. Une seconde teinte n'est permise que pour un état : une erreur, un paiement reçu.
6. **Une lumière derrière** : un voile très flou de la teinte du film, un paysage, ou le noir éclairé de la vidéo suivie. Un fond blanc nu seulement pour une phrase courte ou un tableau.
7. **Pas de menu à gauche, pas de barre du haut**, pas d'initiales de couleur, pas d'icône blanche sur un carré de couleur par ligne, un seul bouton.
8. **Chaque carte part d'un composant 21st.dev lu avant**, son numéro écrit dans le code. Jamais dessinée de tête.
9. Pas de flèche ni de trait à main levée sur une phrase. À la place : un bloc de couleur derrière le mot, un cadre en tirets qui se referme, une étiquette posée à l'endroit exact.
10. Pas d'objet 3D naïf, pas de personne, pas de visage, pas de néon.

## 3. Le texte

- Vouvoiement, français, mots simples. Aucun superlatif, aucune promesse chiffrée.
- « système », « logiciel » ou « ERX », jamais « moteur ». Ne jamais nommer FILED, CASHD, REPUT, OFFLOAD, une région ou une marque tierce.
- Les noms, montants et numéros sont ceux déjà publiés sur le site. Rien d'inventé.

## 4. Le mouvement

1. **Une coupe tombe en plein élan.** Tout l'écran accélère pendant 8 à 11 images (base 30), coupe au plus vite, et le plan suivant arrive déjà lancé **dans le même sens**, puis freine trois fois plus longtemps. Jamais de coupe sur une image arrêtée.
2. **Mieux qu'une coupe : un élément du plan devient le plan suivant.** La ligne devient la carte, le bouton devient l'écran, la case devient le fond.
3. **Une carte ne se vide jamais avant de changer : deux images vides au plus.** L'ancien contenu part pendant que la carte bouge, le nouveau est là quand elle freine.
4. **Un titre se remplace mot sur mot**, au même endroit : le premier mot nouveau arrive pendant que les derniers anciens partent.
5. Dans une pile, chaque carte garde son texte. Des éléments en groupe ne se croisent pas.
6. **Après chaque grand geste, 0,6 s de calme**, sauf dans un passage voulu rapide (la vidéo suivie fait foi). Une phrase reste lisible une seconde au moins ; un mot seul, 0,4 s.
7. Ce qui arrive part vite et finit doucement. Aucun rebond. Pas de fondu simple : l'ancien se floute pendant que le nouveau se met au point.
8. Le flou suit la vidéo copiée : net aux coupes pour Commas et T0, flou au pic de vitesse pour Bienvenue.
9. Logo et adresse immobiles 0,8 s à la fin.

## 5. Le son

Musique originale (`outils/son.py`, modèle `outils/son-presentation.json`), jamais celle de la vidéo suivie. Un clic par clic, un impact pour les deux ou trois vrais temps forts. −14 LUFS, crête sous −1 dB. Pas de voix.

## 6. La fabrication, sans aller-retour

1. **Planche** : une image par plan. Celles des films 1, 2, 4, 5 et 10 sont arrêtées.
2. **Brouillon** en demi-taille, sans son, en arrière-plan : depuis `kit/`, `ECHELLE=0.5 bash ../outils/rendre.sh <Composition> <images en base 30> out/brouillon - out/brouillon.mp4`.
3. **Contrôle automatique** : `python3 -I ../outils/controle.py out/brouillon.mp4 --brouillon`. Un « faux » se corrige. Un « à voir » se regarde.
4. **Chaque passage à l'œil**, sous la vidéo suivie : `outils/passages.py`, douze images par passage. Trois questions : même élan des deux côtés ? toujours quelque chose à lire ? rien qui se croise ?
5. Recommencer 2 à 4 jusqu'à ne plus rien trouver. **Puis** envoyer le commit du brouillon à la session qui coordonne : une relecture, une liste.
6. **Son, rendu complet** (1920 × 1080, 60 i/s), `controle.py` sur le fichier final, envoi du commit. La session qui coordonne l'envoie à Teo ; si Teo écrit directement à une session, elle applique et prévient.

## 7. Les pièces

| Besoin | Prendre |
|---|---|
| cartes, listes, champs, boutons, roue | `Sobre.tsx` |
| lumière, brume, tableau de fond, fenêtre de verre, gros bouton | `Lumiere.tsx` |
| arrivée, départ, plongée, coup de caméra, mots un par un | `Mouvement.tsx` |
| bascule en volume, disque, passages tout faits | `Elan.tsx`, `Passages.tsx` |

`Cartes.tsx`, `CartesOmega.tsx`, `Logiciel.tsx` sont l'ancien dessin, refusé : ne plus s'en servir. Tout se règle en base 30 (`useF()`, `<Plan>`), la composition est à 60 i/s.

Pour chercher un geste ou une mesure, et seulement pour ça : `EXEMPLES.md`, `recherche/exemples-2.md`, `recherche/transitions.md`. En cas de désaccord, c'est cette page qui compte.

## 8. Ce qui ne se fait jamais

- Aucun fichier de la vidéo suivie, de 21st.dev ou d'un tiers dans nos films ou dans le dépôt. Les planches qui en montrent ne se commitent pas.
- 21st.dev : une requête à la fois ; arrêt dès que la réponse contient « challenge » ; rien de payant.
- Travailler sur sa branche, ajouter ses fichiers chemin par chemin. Rien sur `main`, pas de PR, pas de déploiement. Aucun nom de modèle d'IA dans les fichiers.
- Ne jamais dire « fini » d'un film dont un passage n'a pas été regardé, ni « le son est bon » sans dire qu'il n'a pas été écouté.
