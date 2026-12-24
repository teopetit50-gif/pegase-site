# La voix des dix films

> **Abandonnée.** Le 24/12/2026, après l'essai sur les films 2 et 6 : « j'aime pas les voix, les pose pas, donne toutes les vidéos finies avec juste les bruitages ». Ne pas reposer de voix sans une nouvelle demande de Teo. Ce dossier garde les feuilles et la méthode.

Demande de Teo, le 23/12/2026 : « tu dois poser la voix sur chacune des vidéos. Les voix doivent être différentes. Tu peux peut-être faire 2 vidéos avec la même voix, mais sinon les voix doivent changer. »

**Les images ne bougent plus.** On ajoute la voix au son du film fini ; aucun rendu n'est à refaire.

## Qui fait quoi

1. **Chaque session a écrit la feuille de son film** : `voix/<n>.json`, sur sa branche.
2. **La coordination a posé l'essai** sur les films 2 et 6, au même endroit, à partir des mp4 finis.
3. Une voix par film. Les répliques d'autres personnes (la cliente du film 5, le fournisseur du film 6…) ont leur propre voix.

Les voix sont inventées de toutes pièces par un modèle libre, utilisable pour du commercial. On n'imite jamais une vraie personne. Le compte ElevenLabs de l'environnement est gratuit, sans droit commercial, et sert à une autre session : ne pas l'utiliser.

## La feuille : `voix/<n>.json`

```json
{
  "film": 6,
  "duree": 42.0,
  "phrases": [
    { "de": 0.3, "a": 2.7, "ecran": "Une de ces deux factures est fausse.", "dit": "Une de ces deux factures est fausse." },
    { "de": 31.8, "a": 33.4, "ecran": "« On n'a pas changé de compte. »", "dit": "On n'a pas changé de compte.", "qui": "le fournisseur, au téléphone" }
  ],
  "silences": [ { "de": 14.0, "a": 15.6, "pourquoi": "la surprise du film" } ]
}
```

- **`dit` reprend la phrase de l'écran, mot pour mot.** L'œil et l'oreille reçoivent la même phrase. On ne la rallonge pas, on ne la commente pas.
- **`de`** : l'instant où le premier mot devient lisible. **`a`** : l'instant où la phrase s'en va, moins 0,15 s. En secondes du film fini, relevées dans le code, pas à l'œil.
- **`dit` s'écrit comme on le prononce** : « vingt-deux heures », « rib », « Omega ». Pas de chiffres, pas de sigles.
- **Pas plus de 15 lettres par seconde.** Si une phrase ne tient pas entre `de` et `a`, ajouter `"serre": true` et ne rien couper : elle pourra déborder un peu sur le passage qui suit, si rien d'autre n'est à lire.
- **Une question tapée dans un champ, une réponse, une phrase entre guillemets** : `qui` dit qui parle. Si la voix la doublerait pour rien, ne pas la mettre.
- **Un silence voulu reste un silence.** Le mettre dans `silences`. La voix ne remplit jamais un moment fait pour se taire.
- **La fin** : « Omega. » puis la phrase de signature. « Réservez votre appel offert sur omegaai point f r. » seulement s'il reste au moins 3,5 s pour elle.
