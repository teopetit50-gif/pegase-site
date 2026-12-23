# L'atelier des vidéos de la page Formation

Le film du héros et les dix-huit extraits de `/formation`, en français et en anglais. Un seul projet Remotion :
les extraits sont aussi les vidéos qu'on traverse dans le film.

Refait le 23/12/2026. Teo : « les vidéos de présentation ne sont pas assez bien faites, regarde comment la session
"récupérer idée vidéos Omag" fait pour les refaire en mieux ».

## Les règles, tirées de ses retours

- Une fois posé, rien ne bouge plus d'un pixel. Ni tremblement, ni dérive, ni rebond, ni grain.
- Jamais de coupe : la caméra voyage. Elle entre dans une vidéo, en sort, glisse à la suivante. Vite (moins d'une seconde),
  puis elle s'arrête pour laisser lire.
- Un objet devient le suivant : le paysage est la première vidéo, la vidéo des relances devient le logiciel,
  les relances partent du logiciel vers la porte des envois.
- **Les écrans sont ceux du vrai tableau de bord d'Omega**, celui de la page d'accueil, jamais une fenêtre inventée (voir plus bas).
- En dehors des écrans, le dessin reste fin : du texte, des filets, le symbole.
- Une lumière (le soir violet et orange), un accent orange `#ee5a1c`, le bleu du site sur ce qui est choisi.
- Une phrase à la fois, toujours au même endroit, quatre mots par seconde au plus. Moins d'une minute.
- Chaque geste a son écran à lui : pas dix-huit fois la même liste.
- Aucune durée de vidéo, aucun prix, aucun vrai nom de client, « Données d'exemple » sous chaque titre.

## Le film (38,4 s)

| De | À l'écran |
|---|---|
| 0 | Le paysage. « Votre équipe change de logiciel. », « Qui va lui montrer ? » |
| 3,7 | La caméra recule : c'était une vidéo. « Nous le faisons, en vidéo. » |
| 6,6 | Dirigeant, comptable, commercial, technicien : chacun sa vidéo, on glisse de l'une à l'autre |
| 15,2 | Le mur. « Chaque geste a sa vidéo. » |
| 18,2 | On plonge dans les relances ; la vidéo devient le logiciel. « Votre équipe s'entraîne sur vos vrais dossiers. » |
| 23,3 | Les relances partent et s'arrêtent à la porte. « Rien ne part chez vos clients. » |
| 27,7 | L'interrupteur s'ouvre. « Elle est prête : nous ouvrons les envois. » |
| 30,3 | Le mur, tout est vu. « Notre but : en quatrième semaine, chacun travaille seul. » |
| 33,9 | On rentre dans le paysage : le symbole, la phrase, l'adresse. Puis ça repart |

## Où changer quoi

- `src/Film.tsx` : les phrases (`Mots`), les instants (`T`), les vues de la caméra (`TRAJETS`), la place des vidéos (`CARTES`).
- `src/gestes/tous.tsx` : les dix-huit écrans. `L("français", "English")` à chaque texte.
- `src/gestes/cadre.tsx` : la fenêtre, le menu, les tableaux, l'agrandissement (`Z`).
- `src/base.tsx` : la caméra, les phrases mot à mot, les boutons, la souris, les chiffres qui roulent.
- `outils/partition.py` : la musique et les bruits, calés sur les instants de `T` (à reporter à la main si `T` change).

## Refaire

```bash
npm ci
mkdir -p public && cp ../../public/polices/google-sans/*.woff2 decor/*.webp public/
npx tsc --noEmit
npx remotion bundle src/index.ts --out-dir=build && cp -r build build-rendu
./outils/planches.sh out/a fr '[0.05,1.45,3,5]'      # les dix-huit gestes, quatre instants chacun
./outils/film.sh out/f fr 1.5,3.4,5.5,8.6            # le film aux instants voulus
./outils/tout.sh film ; ./outils/tout.sh extraits    # les images, dans rendu/
python3 outils/partition.py && python3 outils/son.py son/film.json son/film.wav
ffmpeg -y -i son/film.wav -af loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.25 -ar 48000 son/film-n.wav
./outils/monter.sh film fr ../../public/formation/bienvenue
mkdir -p sortie/gestes/en && ./outils/suite.sh        # les 36 extraits, encodés et vérifiés dans sortie/
```

`outils/allers.py` cherche les tremblements dans les images, `outils/verifier.py` dans la vidéo finie, `outils/planche-extrait.py`
montre un extrait pendant ses transformations : c'est là que se cachent les défauts, pas aux arrêts.

Le flou de mouvement est vrai : une passe nette, on repère les images qui bougent, et celles-là seulement sont refaites
en 5 sous-images (16 pendant les grands trajets de caméra), puis moyennées. Demande numpy, Pillow et scipy.

## D'où ça vient

- Paysage : `collines-sol.webp`, une colline modelée pour Omega (herbe et fleurs dessinées par le calcul, éclairées par un ciel
  Poly Haven, CC0), reprise de l'atelier des vidéos de lancement ; `bureau-ciel-soir.webp`, ciel `qwantani_dusk_2_puresky`
  de Poly Haven (CC0).
- Google Sans : la police du site (OFL). Symbole : le nôtre. Son : entièrement synthétisé, aucun échantillon.
- Rien n'est copié d'un film ou d'un site tiers.

## Le tableau de bord (Teo, 23/12/2026 : « pourquoi le dashboard n'est pas celui d'Omega ? »)

Les premières versions montraient une fenêtre simplifiée. Les dix-sept écrans d'ordinateur reprennent maintenant pièce par pièce
`components/accueil-sx/gen/SxPlateforme.tsx` et `SxFiche.tsx` : menu Holding Laurent, recherche ⌘K, pastille bleue, fil d'Ariane,
équipe en ligne, Partager, « Demander à l'IA » au bord de feu, onglets, en-têtes à icône, filets de colonnes, bandeau
« Résumé de l'IA ». **Une seule pièce de l'accueil n'est pas reprise : la tuile noire à icône** (« arrête de mettre ce truc-là, j'aime pas le design », Teo, 23/12/2026) : un titre commence par la pastille de la personne ou de la société, ou par rien. Le téléphone reprend celui de l'accueil. **Si le tableau de bord du site change, changer
`src/gestes/cadre.tsx` et refaire les vidéos.**

- `cadre.tsx` : `Fenetre` (menu, barre, titre, onglets), `Tableau` et `Rang`, `Bande` (le résumé), `CadreIA`, `Pastille`, `Pilier`.
- `icones.ts` : les icônes Solar, relevées telles quelles sur la page d'accueil.
- Un écran, un geste : autour du geste, seulement ce qu'il faut pour le comprendre.

## Proportions (Teo, 23/12/2026 : « c'est trop zoomé par rapport à la vidéo », puis « encore trop grossier et zoomé »)

- La fenêtre fait 982 × 578 aux vraies dimensions de l'application (texte de 12 à 14 px, filets de 1 px), puis tout est
  agrandi d'un seul coup de `Z` (1,3). À l'écran : 80 % de la largeur.
- La fenêtre et le téléphone tiennent **toujours en entier** dans le cadre, avec du ciel tout autour.
- La caméra ne s'approche jamais dans un extrait : seul le geste bouge. Dans le film, elle va d'une vidéo à l'autre.
- Dans le film, les phrases font 60 à 80 px sur 1080 de haut, pas davantage.
- La souris contourne les gros montants : passée dessus, son flou les rend illisibles sur une image arrêtée.
- Un objet qui se transforme cache ce qu'il recouvre : jamais deux textes l'un sur l'autre, même au retour de la boucle.
- `outils/rendu-total.sh` refait tout (36 extraits puis les deux films) à partir du paquet figé `build-rendu/`.
