# Les transitions, mesurées image par image

Relevé sur les références à 60 images par seconde (une image toutes les 16,7 ms) et sur quatre vidéos de qasim.motion à 30 i/s (celle citée ici : `yt-dlp https://www.instagram.com/reel/DhFiJwqNVvX/`, à garder hors du dépôt). Les courbes sont ajustées sur la position ou la surface réelle des objets, pas à l'œil. Tout se règle avec `ms()` : `de={ms(230)}`.

## Les trois lois

1. **Ce qui entre commence avant que ce qui sort ait fini.** Recouvrement de 100 à 200 ms. Le premier mot de la phrase suivante arrive quand la moitié de l'ancienne est encore là.
2. **Un objet fait le pont.** Ce qui suit naît de ce qui précède, à la même place : le nombre devient pilule, l'icône devient panneau, le mot s'ouvre en carte, la pilule se referme en curseur.
3. **Une coupe tombe au pic de vitesse, jamais à l'arrêt.** Le plan suivant arrive dans le même sens et ralentit. C'est la seule coupe franche permise.

**Corrigé le 22/12 au soir : un geste, puis le calme.** Cette ligne disait « rien ne s'arrête », et nos films en sont sortis agités. Dayflow, la vidéo que Teo aime, passe 40 % de son temps au calme et ne fait que trois grands mouvements par dix secondes. Après chaque geste, l'objet et la phrase restent en place 0,6 s au moins ; seul le fond dérive (`<Lumiere>`).

## Durées et courbes

| Ce qui bouge | Durée | Courbe | Dans le kit |
|---|---|---|---|
| Un mot qui apparaît, flou puis net, sur place | 117 ms par mot | linéaire sur l'opacité et le flou | `Mots mode="mot"` |
| Écart entre deux mots, phrase posée | 133 ms | | `cadence` par défaut |
| Écart entre deux mots, titre au-dessus d'une fenêtre | 67 ms | | `cadence={ms(67)}` |
| Lettres qui montent sous un masque | une lettre toutes les 17 ms, 330 ms chacune | arrivée douce | `Mots mode="monte"` |
| Titre découvert de gauche à droite | 200 à 260 ms en tout | linéaire | `Mots mode="balaye"` |
| Phrase qui sort lettre par lettre, vers le haut, par les deux bouts | 115 ms par lettre, 300 ms en tout | `E.doux` | `Mots a={…}` |
| Phrase qui sort en bloc : s'écarte, se floute, pâlit | 190 ms | `E.doux` | `Mots sortie="flou"` |
| Nombre géant → pilule | 600 ms | `E.milieu` | `AutourDe` + `scale` |
| Ciel → papier | 350 ms, centré sur le milieu du geste | `E.milieu` | opacité de `<Papier />` |
| Cartes floues → papier | 660 ms | `E.doux` | `RelaisFlou` |
| Largeur d'une carte qui naît | 63 % en 120 ms, 95 % en 360 ms | exponentielle | `Naissance`, `amorti()` |
| Tache qui découvre un paysage | 10 % à 33 ms, 50 % à 80 ms, tout à 230 ms | `E.jet` | `Tache` |
| Iris sombre aux bords flous | moitié de l'écran en 100 ms, le reste en 500 ms | exponentielle puis linéaire | `Iris` |
| Tuile qui tombe | 367 ms, arrêt net, aucun rebond | `E.chute` | `Chute` |
| Poussée avant une coupe | + 8 % en 250 ms | `E.chute` | `CoupeEnVitesse` |
| Macro après la coupe | de 75 à 100 % en 700 ms | exponentielle, 290 ms | `CoupeEnVitesse` |
| Recul après un clic | 860 ms | `E.milieu` | caméra |
| Pression sur un bouton | 80 % en 50 ms, retour en 70 ms, deux ondes de 190 ms | `E.jet` | `ClicQuiOuvre` |

Règle générale : **une sortie dure 100 à 200 ms, une entrée 250 à 500 ms**. Départ immédiat et fin longue pour ce qui arrive ; accélération jusqu'au bout pour ce qui part.

## Les dix gestes

L'heure est celle de la référence, pour ouvrir l'original et comparer (`cote-a-cote.py`). Le numéro est celui de la bande d'essai (`Transitions`, 1,5 s par geste).

**1. Le nombre devient pilule, la phrase en sort.** Réf. 2, 0,75 à 1,65 s. `AutourDe`
Le nombre rétrécit et monte (600 ms). La pilule de verre naît derrière lui à 460 ms, floue, *avant* qu'il ait fini. À 545 ms les mots glissent de derrière la pilule, gauche d'abord, droite 50 ms après. L'icône à 690 ms, le reflet à 830 ms. Le paysage descend pendant tout ce temps.

**2. Le ciel devient papier.** Réf. 2, 3,00 à 3,55 s. `Mots a`, `Papier`
Le sol sort par le **bas** pendant que la phrase descend vers le centre. À 180 ms, ses lettres partent vers le haut par les deux bouts. À 230 ms, le premier mot suivant monte **à la place laissée libre**, sur la même ligne, alors que le milieu de l'ancienne phrase est encore lisible. Le fond vire au papier entre 200 et 450 ms. La pilule se referme en curseur de saisie.

**3. La tuile tombe et ouvre le paysage.** Réf. 2, 11,00 à 11,55 s. `Mots sortie="flou"`, `Chute`, `Tache`
La phrase s'écarte et se floute (100 à 290 ms) pendant que la tuile accélère, floue dans le sens vertical. Impact à 333 ms, arrêt net. **17 ms après**, le paysage s'ouvre depuis le point d'impact.

**4. On entre dans le détail.** Réf. 2, 14,25 à 15,10 s. `CoupeEnVitesse`
Le titre s'efface de gauche à droite, la fenêtre pousse de 8 %, coupe à 250 ms. Le détail arrive à 75 % de sa taille et continue de grossir en ralentissant. Le nouveau titre attend 280 ms après la coupe. Le fond du détail déborde du cadre.

**5. Le clic ouvre un panneau, la caméra recule.** Réf. 2, 15,25 à 16,35 s. `ClicQuiOuvre`
La tuile s'écrase, un liseré et un anneau partent. 110 ms après le clic elle s'étire vers le bas, à sa propre largeur, toute en couleur ; la couleur remonte et découvre le contenu. La caméra recule sans attendre, flou dans le sens du mouvement **sur la fenêtre, pas sur le panneau**. La courbe du panneau se dessine et le titre change *pendant* le recul.

**6. Les cartes laissent la place à une phrase.** Réf. 2, 23,80 à 24,70 s. `RelaisFlou`
Tout se floute sur place en 200 ms. Le premier mot arrive à 150 ms, **par-dessus** les cartes floues. Le papier ne recouvre tout qu'à 650 ms, quand la phrase est déjà à moitié écrite. Une pilule arrive vide, puis son icône, puis son texte.

**7. Le mot s'ouvre en carte.** qasim.motion, Perplexity, 4,30 à 5,20 s. `MotQuiSOuvre`, `Naissance`
Les deux mots s'écartent de plus en plus vite (300 ms). Une carte naît dans l'écart, les lettres s'effacent du centre vers les bords. Elle s'élargit, sa hauteur ne bouge presque pas. Une teinte très claire laisse la place au blanc de gauche à droite, le contenu suit 200 ms après la naissance.

**8. Coupe dans l'élan.** qasim.motion, 6,60 à 7,00 s. `CoupeEnVitesse sens="gauche"`
La carte accélère vers la gauche pendant 230 ms, le flou grandit avec la vitesse. Coupe au maximum. Le gros plan arrive déjà en mouvement et se pose en 200 ms. Le fond change complètement.

**9. L'iris.** qasim.motion, 26,85 à 27,45 s. `Iris`
L'objet cliqué pâlit en 150 ms. Un disque sombre sans contour visible jaillit. Le texte est lisible 80 ms plus tard, un peu trop grand, et se pose en 300 ms. **Phrase courte seulement** : elle doit tenir dans le disque.

**10. La mise au point.** Réf. 3, 15,05 à 15,60 s. `MiseAuPoint`, `Mots mode="balaye"`
La pilule se floute et disparaît (130 ms). Le paysage reste seul et net **80 ms**. La fenêtre arrive floue et inclinée, son titre se découvre en même temps ; le paysage se floute 30 ms après, pas avant.

## Ce qui trahit une mauvaise transition

- Tout arrive de la même façon : opacité de 0 à 1 et 20 px vers le haut.
- Un trou : l'ancien est parti, le nouveau n'est pas là, l'écran est vide pendant 200 ms.
- Une coupe alors que rien ne bouge.
- Un mouvement rapide sans flou, ou un flou dans tous les sens alors que l'objet va tout droit.
- Un flou qui laisse voir les bords de l'image, un détail réduit dont on voit le fond s'arrêter.
- Un rebond, une élasticité : il n'y en a aucun dans les références.
- Une entrée lente au démarrage. Ce qui arrive part vite et finit doucement.
- La nouvelle phrase posée **sur** l'ancienne : elle prend la place déjà libérée.

## Vérifier

```bash
# déplier une transition, une vignette par image
bash outils/transition.sh ~/ref/ref2.mp4 14.25 14.80 /tmp/t.jpg
# leur transition au-dessus de la nôtre, même horloge, une image toutes les 33 ms
python3 outils/cote-a-cote.py ~/ref/ref2.mp4 14.25 kit/out/essai.mp4 4.50 0.6 /tmp/cote.jpg 33
```

Rendre seulement les images de la transition (`--frames=270-330 --scale=0.5 --muted`, quelques secondes), comparer, corriger, recommencer. Lire la planche colonne par colonne : au même instant, même part du chemin faite, même flou, même recouvrement. Un écart de deux images se voit.
