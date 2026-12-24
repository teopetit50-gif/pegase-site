# Fabriquer et poser les voix

Chaîne essayée le 24/12/2026 sur les films 2 et 6. Tout tourne sur le processeur, sans service payant.

1. `gref.py 0,1` : invente une voix par film d'après `refs.json` (Qwen3-TTS VoiceDesign, licence Apache 2.0). Écrit `ref/<n>-<prise>.wav`.
2. `note.py 'ref/*.wav'` : débit, hauteur, propreté du son. Choisir une prise par film à 15 à 19 signes par seconde, l'écrire dans `choix.json` : `{"6": {"wav": "ref/06-1.wav"}}`.
3. `dire.py <dossier> 0,1,2 2,6` : la voix choisie dit tout le texte du film, par blocs de trois à cinq phrases, en trois prises (modèle Base, qui garde le même timbre). Deux minutes de calcul par prise pour deux films.
4. `autres.py <nom>` puis `coupaut.py <nom>` : les répliques d'autres personnes (cliente, fournisseur…).
5. `couper.py <dossier> 0,1,2` : transcrit, compte les fautes, coupe aux silences. Des fautes comme « relie » pour « relit » sont des homophones.
6. `poser.py <dossier> 2,6` : prend la prise qui tient dans l'image, la cale sur la phrase affichée, baisse la musique sous la voix, écrit le mp4 sans toucher aux images.
7. `verif.py <dossier> 2,6` : images intactes, −14 LUFS, crête, écart voix/musique, mots compris dans le mixage.

- `qw` et `vx` sont deux environnements Python (`qwen-tts` d'un côté, `faster-whisper`, `speechmos` et `torch` de l'autre). `qw.path` et `qb.path` donnent le dossier des modèles VoiceDesign et Base.
- Écrire « Oméga » dans le texte à dire, jamais « Omega ».
- Les feuilles des films (`f/<n>.json`) sont celles de `voix/<n>.json`. Les mp4 sans voix se nomment `../films/omega-<n>.mp4`, leur son `../films/fond-<n>.wav`.
- La machine vérifie les mots et les niveaux, pas le jeu : c'est une oreille humaine qui décide.
