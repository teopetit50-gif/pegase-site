# Vidéo 4, deuxième version : une seule matière, une seule ligne

> **Abandonnée le 22/12/2026 au soir.** Teo veut la direction artistique de playbook-gtm.com : une interface de logiciel nette, une phrase centrée au-dessus, un fond clair ou un paysage flou. Les perles et la baguette de verre ne servent plus. Ne rien produire à partir de ce document.

Reprise complète après le retour de Teo du 22/12 sur la v1 (« j'aime pas, c'est mal fini »). **État au 22/12 au soir : la matière et la lumière sont prêtes, l'histoire et les textes sont en cours de réécriture par la coordination.** La chaîne, les phrases et les données ci-dessous sont une proposition en attente, pas un texte validé. Rien n'est animé.

Deux images sans texte, en 1920 × 1080 : `livraisons/omega-4-matiere-perle.jpg` et `livraisons/omega-4-matiere-baguette.jpg`.

## Ce que la matière sait faire

Déjà essayé en image fixe, donc disponible pour la nouvelle histoire :

- une perle seule, en grand ; une rangée de perles régulières ; des places vides creusées dans la surface ;
- une baguette épaisse qui s'amincit jusqu'au fil ; un fil qui traverse l'image, avec ou sans perle dessus ;
- un galet allongé qui porte un mot court (« Oui ») ;
- un ciel tiède, froid ou de fin de journée derrière le même objet.

Limites : un mot court tient dans le verre, une phrase non. Une image en qualité finale demande 3 à 4 min de calcul : mieux vaut peu de transformations, courtes, et de longs temps posés.

## L'objet

Une perle d'ambre posée sur une surface de porcelaine, dans une lumière de matin. Elle ne quitte jamais l'écran, elle change de forme. Son axe reste à la même hauteur dans les six images ; la phrase reste en bas à gauche.

## La chaîne

| # | Phrase | Ce que devient l'objet | Comment il passe à la suite |
|---|---|---|---|
| 1 | Un client passe commande. | une perle : une commande | la caméra recule, la perle est la première d'une rangée |
| 2 | Il revient chaque mois. | neuf perles à intervalles réguliers : une habitude | la rangée glisse, la surface se creuse trois fois, rien ne vient s'y poser |
| 3 | Omega l'a vu : plus rien depuis trois mois. | trois creux vides : le silence se voit | les creux se referment, les neuf perles fondent en une baguette de verre |
| 4 | Omega voit aussi votre marge se resserrer. | la baguette s'étire et s'amincit : la marge | le verre se rassemble en un seul volume, à droite |
| 5 | Je prépare vos nouveaux prix ? | un bouton de verre : « Oui » | on appuie, il s'étire en fil d'un bord à l'autre ; une perle reste dessus |
| 6 | Vous dirigez. Omega veille. | le fil est l'horizon, il souligne le nom ; la perle est le soleil | image finale, immobile une seconde au moins |

## La donnée qui fait le lien

Une seule par image, posée contre l'objet, 40 px : le nom ne quitte pas l'écran pendant que l'objet se transforme. Valeurs de la démonstration publiée sur omegaai.fr, aucune autre.

| Images | Donnée | Remarque |
|---|---|---|
| 1 et 2 | Lemaire SAS, 421,20 € | le client et sa commande |
| 3 | Lemaire SAS | le montant s'efface avec les commandes, le nom reste seul devant les places vides |
| 4 | Ramette A4, achat 48,00 €, vente 62,00 € | la forme de la marge est mise en scène, aucun nombre n'est accroché à un point précis |
| 5 | Ramette A4, vente 62,00 € | le nouveau prix n'est pas publié, donc pas affiché |
| 6 | Omega | le nom prend la place de la donnée |

## Ce qui a été retiré

La mer, le phare, les étiquettes, la fiche client, la facture en double (une septième idée, sans place dans la chaîne), les courbes, la liste d'actions, les cinq teintes de pictogrammes.

## Couleurs et matière

Deux teintes et un neutre : ambre (vers `#f0702c`), bleu pâle (vers `#c6dcf2`), blanc crème. Verre dépoli teinté dans la masse, éclairé par derrière : l'ombre porte une tache de lumière orange. Le ciel n'est qu'un dégradé très large, sans nuage dessiné ni strie. Texte : Geist 600, 66 px, `#2a2224`.

## Refaire les images

```bash
cd decor && for s in nu-point nu-rythme nu-absence nu-oui; do venv/bin/python ligne4.py $s /tmp/x/$s.exr 25 64; done
for s in point rythme absence marge oui horizon; do venv/bin/python ligne4.py $s /tmp/x/$s.exr 100 110; done     # 2 à 4 min chacune
venv/bin/python cadres4.py /tmp/x /tmp/fonds && node ../outils/cadres4.js /tmp/fonds /tmp/cadres
```

## Pour l'animation, une fois les images acceptées

La caméra est presque fixe et la scène légère : les passages (fonte, étirement, retrait) se calculent en 3D par séquences courtes, le reste se compose dans Remotion à partir de ces rendus. Viser trois grands gestes par dix secondes et 40 % de temps calme (`outils/densite.py`).
