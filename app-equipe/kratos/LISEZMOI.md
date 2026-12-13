# Kratos V1 : l'écoute du R1

Demande de Teo du 13/12/2026 : « notre propre Fathom » pour le premier rendez-vous, qui transcrit en direct, propose des relances pendant que le dirigeant parle, coûte zéro euro et transcrit aussi bien que Fathom. Il l'a nommée Kratos V1 le même jour et a fourni le logo (`logo/source.png`).

Kratos est une app Mac à part d'Omega Équipe. Elle reste légère (65 Mo) parce qu'elle doit tourner à côté d'une visio et du modèle de transcription sur un Mac de 8 Go ; Omega Équipe, avec sa page WhatsApp, pèse 1,2 Go.

## Ce qu'elle fait

1. **Elle capte deux sources**, sur deux pistes séparées : le micro (notre voix en visio, ou toute la salle sur place) et le son du Mac (la voix du client dans Zoom, Meet ou Teams). C'est le principe de Fathom sans robot. Deux pistes donnent « Omega » et « Client » sans reconnaître les voix.
2. **Elle transcrit en direct, sur le Mac.** Le son est découpé en prises de parole (une pause de 0,7 s ferme la prise, 12 à 15 s au plus), et chaque prise part au serveur de whisper.cpp lancé en local (`127.0.0.1:8177`) avec le modèle Whisper large v3 turbo. Rien ne sort du Mac.
3. **Elle propose des relances.** Toutes les quarante secondes environ, quand il y a du nouveau, Claude relit la transcription et rend : deux relances au plus (ses mots, puis la question à poser), les douze points du R1 qu'il a entendus, les chiffres cités. L'appel passe par `claude -p`, donc par l'abonnement Claude du Mac : aucune clé d'API.
4. **Elle refait une passe à la fin.** Au clic sur « Terminer », tout l'enregistrement est relu par blocs de 28 s au plus : Whisper lit mieux une longue phrase d'un seul tenant. C'est cette version qui s'écrit dans `transcription.txt`, au format que lit Omega Équipe (« 12:34 - Nom », puis le texte).

Au R1, on écoute : la fenêtre montre une seule relance en grand, les autres attendent dessous, et elle ne dit rien quand il n'y a rien à creuser.

## Elle démarre toute seule sur un Google Meet

Demande de Teo du 13/12/2026 : « comme Fathom, qu'elle rejoigne l'appel dès qu'on a un call Google Meet ». Kratos ne rejoint pas l'appel comme un participant (il faudrait un robot connecté à un compte, hors du Mac) : il reste ouvert dans la barre des menus et veille.

1. **La veille** (`Sources/Veille.swift`) demande au Mac, toutes les deux secondes, quel programme se sert du micro. Le Mac le dit sans autorisation. Quand c'est un navigateur (Brave, Chrome, Arc, Edge, Safari) depuis quatre secondes, Kratos lui demande ses onglets Google Meet par AppleScript ; le Mac pose alors, une fois, la question « Kratos souhaite contrôler Brave ». Kratos ne lit que les onglets dont l'adresse commence par `https://meet.google.com/`.
2. **Un onglet est une salle** (`meet.google.com/abc-defg-hij`) : la séance démarre, micro et son du Mac. Le client prend le nom du rendez-vous lu dans le titre de l'onglet (« Meet – R1 Sodimat »), sauf si un client a été saisi dans la fenêtre pour ce rendez-vous. L'écoute commence avant la fin du chargement du modèle, pour ne rien perdre du début.
3. **Un bandeau flotte en haut à droite** (`Sources/Bandeau.swift`), par-dessus l'appel et sans prendre le clavier : « Kratos écoute », la durée, la relance du moment, et trois boutons. « Ouvrir » montre la fenêtre, « Terminer » lance la passe finale, « Il refuse » efface tout (le son et le texte) après une confirmation.
4. **La séance se termine seule** quand le navigateur a rendu le micro depuis vingt secondes et ne joue plus de son, ou depuis trois minutes dans tous les cas. Arrêtée à la main pendant l'appel, elle ne reprend pas avant l'appel suivant.

Kratos n'apparaît pas dans l'appel, alors que le robot de Fathom s'y voit : c'est à nous de dire en début de rendez-vous qu'il est transcrit. Le bandeau le rappelle pendant les deux premières minutes.

La fenêtre fermée, Kratos continue de veiller : son signe reste dans la barre des menus, avec un point rouge pendant l'écoute. Le menu coupe ou remet l'écoute automatique, et règle l'ouverture de Kratos à l'allumage du Mac (un fichier `~/Library/LaunchAgents/fr.omegaai.kratos.plist`, qui lance l'app avec `--discret`, sans fenêtre). Ce réglage est coupé au départ.

## Ce qu'il faut sur le Mac

- macOS 14.4 au moins (la capture du son du Mac en dépend).
- `whisper-cpp` par Homebrew (`whisper-server`).
- Le modèle `~/Library/Application Support/Kratos/modeles/ggml-large-v3-turbo.bin` (1,62 Go, dépôt `ggerganov/whisper.cpp` sur Hugging Face).
- Pour les relances : Claude en ligne de commande connecté à l'abonnement (`claude`, puis `/login`, une fois). Sans lui, la transcription marche et la fenêtre dit que les relances sont coupées.
- Le Mac demande trois autorisations : le micro, l'enregistrement de l'audio du système, et le droit de lire les onglets du navigateur (Automatisation). Il les redemande après chaque reconstruction, parce que la signature locale change. Kratos les demande donc toutes les trois à la première ouverture d'une nouvelle construction, plutôt qu'au milieu d'un rendez-vous ; le bouton « Demander les autorisations du Mac » de la fenêtre les redemande.

## Construire

```
zsh app-equipe/kratos/construire.sh              # kratos/build/Kratos.app
zsh app-equipe/kratos/construire.sh --installer  # puis /Applications/Kratos.app, ouverte
zsh app-equipe/kratos/construire.sh --essais     # d'abord les cas d'essai (outils/essais.swift : écho, onglet Google Meet)
python3 app-equipe/kratos/outils/logo.py         # refait logo/icone.png, logo-blanc.png et barre.png depuis logo/source.png (Pillow)
```

Il ne faut que les outils de ligne de commande d'Apple (`swiftc`, `codesign`, `sips`, `iconutil`). La compilation prend une vingtaine de secondes.

## Vérifier sans micro

```
Kratos --essai <son du Mac.wav> [--micro <micro.wav>] [--client <nom>] [--noms "a, b"] [--sans-analyse]
Kratos --image <dossier>
Kratos --essai-veille <secondes>
Kratos --a-l-allumage oui|non
open -a /Applications/Kratos.app --args --essai-capture 45
```

`--essai-capture` est le seul essai qui passe par le vrai micro et le vrai son du Mac : l'app s'ouvre, démarre comme pour un rendez-vous, écoute le temps donné puis termine seule. Le journal garde le niveau le plus fort entendu sur chaque source et le nombre de répliques par piste. Il faut fermer Kratos avant de le lancer (une seule fenêtre à la fois : un second lancement met la première devant et s'arrête).

`--essai` rejoue un ou deux fichiers audio comme un rendez-vous, sans fenêtre : le direct, l'analyse, la passe finale, puis il imprime la transcription, les relances, les points et le dossier de la séance. `--image` dessine hors écran la fenêtre (avant, pendant) et le bandeau flottant (au début, avec une relance), sans autorisation de capture d'écran. `--essai-veille` fait tourner la veille seule : elle regarde pour de vrai quel programme se sert du micro et imprime ce qu'elle ferait (« DÉMARRE », « TERMINE ») ; `KRATOS_NAVIGATEUR=<identifiant>` tient un autre programme pour un navigateur et `KRATOS_ONGLETS=<programme>` rend ses onglets à sa place (une ligne « adresse, tabulation, titre »). `--a-l-allumage` écrit ou retire le fichier d'ouverture à l'allumage du Mac. `KRATOS_CLAUDE=<programme>` désigne un autre `claude`, par exemple un faux qui rend une réponse écrite d'avance.

Relevé du 13/12/2026 sur le Mac de Teo (M2, 8 Go), avec un faux R1 de 55 s en deux voix de synthèse : l'essai entier dure 24 s, chargement du modèle compris ; le serveur Whisper monte à 1,73 Go et Kratos à 20 Mo sans fenêtre, 65 Mo avec ; `lireTranscription` d'Omega Équipe relit les six répliques et les deux voix. Le même jour, essai de capture réel : Teo a autorisé le micro et l'audio du système, sa voix au micro et une voix de synthèse jouée par les haut-parleurs sont ressorties sur les deux pistes, aux bonnes heures.

Relevé du 13/12/2026 pour le démarrage tout seul. Sans micro : la veille a vu un programme tenu pour un navigateur prendre le micro, a lu un faux onglet « Meet – R1 Essai Distribution », a démarré 2 s après et terminé 19 s après que le micro a été rendu. Sur l'app installée : Teo a répondu aux trois questions du Mac (micro autorisé, onglets de Brave autorisés, son du Mac entendu ensuite), et une phrase jouée pendant le chargement du modèle est ressortie à 0:02 sous « Client » : le début d'un appel n'est plus perdu. Pas encore vu : un vrai Google Meet dans Brave du début à la fin, et les clics sur le bandeau.

## Où sont les choses

| Fichier | Rôle |
|---|---|
| `Sources/Capture.swift` | Le micro (`AVAudioEngine`) et le son du Mac (prise Core Audio, `CATapDescription`). Les deux se rebranchent seuls quand un casque est branché ou retiré. |
| `Sources/Decoupe.swift` | Le 16 kHz mono, la découpe en prises de parole, l'écriture des pistes sur disque. |
| `Sources/Whisper.swift` | Le serveur whisper.cpp, l'envoi d'une prise, le nettoyage de ce que Whisper invente sur un silence. |
| `Sources/Analyse.swift` | Les consignes, les douze points (mêmes clés que `src/lib/salle.js`), l'appel à `claude -p`. |
| `Sources/Seance.swift` | Le rendez-vous de bout en bout : démarrer, le direct, les relances, la passe finale. |
| `Sources/Veille.swift` | Qui se sert du micro, les onglets Google Meet du navigateur, le démarrage et l'arrêt tout seuls, les autorisations, l'ouverture à l'allumage du Mac. |
| `Sources/Bandeau.swift` | Le bandeau flottant d'une séance démarrée toute seule. |
| `Sources/Fenetre.swift` | La fenêtre (SwiftUI). |
| `Sources/Kratos.swift` | L'entrée, l'app (fenêtre, barre des menus, bandeau), `--essai`, `--image`, `--essai-veille`, `--essai-capture`. |

Tout ce que Kratos garde vit hors du dépôt, dans `~/Library/Application Support/Kratos/` : `modeles/`, `journal.txt` (jamais le texte d'un rendez-vous) et `seances/<date heure client>/` avec `micro.wav`, `mac.wav`, `direct.txt`, `transcription.txt` et `notes.txt` (relances, points, chiffres). Aucune donnée de rendez-vous n'entre dans un dépôt.

## Ce que la V1 ne fait pas encore

- **Elle n'écrit pas dans Omega Équipe.** La transcription finale se copie depuis la fenêtre ou se dépose dans l'onglet Transcription ; Claude peut la ranger avec `ranger_transcription`. Elle ne lit pas non plus la fiche d'audit : on la colle avant de démarrer.
- **Elle ne met pas de nom sur chaque voix.** Deux personnes chez le client sont toutes deux « Client ». Fathom lit le nom de l'orateur dans la fenêtre de la visio ; cette lecture reste à faire.
- **Sur place, une seule piste** (« Salle ») : les voix sont mêlées, et les relances doivent deviner qui parle.
- **Sans casque, le micro réentend le client.** Kratos retire du micro toute suite d'au moins trois mots que le Mac vient de jouer (`sansEcho`) : à l'essai réel du 13/12, nos mots sont gardés et l'écho retiré. Quand on parle en même temps que lui, Whisper peut mêler les deux voix : un casque reste le plus sûr. La vraie parade, l'annulation d'écho du Mac sur le micro, reste à essayer pendant une visio.
- **Les pistes audio restent sur le disque** (115 Mo par heure et par piste) : à supprimer à la main quand le compte rendu est validé.
- **Rien n'a été comparé à Fathom sur un vrai rendez-vous.** Les essais ont porté sur des voix de synthèse et sur moins d'une minute de vraie capture. Le premier R1 se fait avec Fathom en parallèle, pour comparer les deux transcriptions.
- **Un casque branché ou retiré en cours de rendez-vous** : les deux captures se rebranchent seules, mais ce cas n'a pas encore été essayé en vrai.
- **Le démarrage tout seul ne vaut que pour Google Meet dans un navigateur.** Zoom, Teams et un rendez-vous sur place se démarrent par le bouton. Firefox ne donne pas ses onglets : il n'est pas reconnu.
- **Kratos ne sait pas quel onglet tient le micro.** Si un vieil onglet Meet est resté ouvert et que le navigateur prend le micro pour autre chose (un vocal sur WhatsApp Web), Kratos démarre : le bandeau le montre, « Il refuse » efface.
- **Si Meet rend le micro quand on se coupe**, la séance tient tant que le navigateur joue le son de l'appel, et se termine au bout de trois minutes sinon. Ce cas n'a pas été observé.
