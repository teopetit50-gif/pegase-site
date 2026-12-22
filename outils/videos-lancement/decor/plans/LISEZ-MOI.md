# Étude du 22/12 au soir : huit plans dans la DA de Dayflow

**Une étude, pas encore le film.** Huit plans qui partent chacun d'un plan de Dayflow, avec nos mots, nos données et nos décors. C'est la méthode retenue le 22/12 à 21 h (tête de `HISTOIRES.md`) ; la vidéo à suivre pour le film 3 n'est pas encore attribuée. Les phrases sont celles de l'ancien script. Planche : `livraisons/etude-3.jpg`.

Ce qui peut resservir ailleurs : la matière (`matiere.js` : nappes de couleur fonction du temps, vitres dépolies, feuilles en perspective), le bureau en bois calculé en 3D (`bureau.py`), les points qui dessinent un volume (plan `accord`).

## Les plans

| | À l'écran | Phrase | Ce que le plan veut dire |
|---|---|---|---|
| 1 `bureau` | Un bureau laqué vert contre un mur de noyer, le soleil du matin dans un feuillage, l'ordinateur ouvert sur Omega. | aucune | Un vrai lieu de travail, au calme. |
| 2 `vitres` | Quinze fenêtres de travail en verre dépoli, l'une derrière l'autre : factures, banque, messages, agenda, dossiers, tableau. | Vos équipes ont un métier. Ce n'est pas celui-là. | La journée passe d'une fenêtre à l'autre. |
| 3 `bandes` | Les mêmes fenêtres, ramenées à une bande chacune. | aucune | Omega les prend en main. |
| 4 `matinee` | Les cinq bandes deviennent cinq lignes ; à la place des heures, les quatre verbes : il lit, il rapproche, il rédige, il range. | Ce qui prenait la journée / est fait avant qu'elle commence. | Le travail, fait, en une page. |
| 5 `porte` | Les journées se posent à plat, une à une, vers une porte ouverte sur le ciel. | Il leur reste / l'essentiel. | Le temps rendu. |
| 6 `accord` | Un cube de lumière, une coche faite de points. | Rien ne part sans votre accord. | Le contrôle. |
| 7 `phrase` | Le ciel, seul. | Vos équipes font leur métier. Omega fait le reste. | La promesse. |
| 8 `fin` | L'escalier, le nom en haut. | Réserver un appel · omegaai.fr | La suite. |

Les passages viendront avec l'animation : 2 → 3 les vitres se redressent et se resserrent ; 3 → 4 chaque bande se floute, puis sa ligne s'écrit dedans ; 4 → 5 la page se pose à plat et devient la première nappe.

## Fabrication

- `node decor/plans/fenetres.mjs` dessine les six fenêtres ; `node decor/plans/plans.mjs <dossier> vitres,bandes,matinee,porte,accord,phrase,fin` rend les plans (moins d'une seconde chacun).
- `node decor/plans/plans.mjs <dossier> ecran`, copié en `decor/plans/ecran.png`, puis `decor/venv/bin/python decor/plans/bureau.py <sortie.png>` calcule le bureau.
- `decor/plans/matiere.js` porte la matière commune : `nappe` (dégradés, déjà fonction du temps), `verre` (vitres dépolies), `surQuad` (feuilles en perspective).
- Titres en Rethink Sans, « Ce matin » en Instrument Serif : ce sont les polices libres les plus proches de celles de l'exemple.

## Données montrées

Toutes déjà publiées sur le site : facture 8841 de la Sté Électra, 1 032,48 € ; virements Atelier Bertin 1 240,00 € et Lemaire SAS 684,00 € ; demande d'Atelier Bertin pour 40 prises et sa réponse. Aucune marque tierce : les fenêtres et leurs pictogrammes sont dessinés pour le film.
