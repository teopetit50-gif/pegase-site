# Sources, vidéo 4 « Il comprend votre entreprise »

| Élément | Origine | Licence |
|---|---|---|
| Ciel du couchant (`kit/public/decor/mer4-ciel.webp`) | Poly Haven, « Industrial Sunset (Pure Sky) », `industrial_sunset_puresky.hdr`, étalonné et recadré par `decor/ciel4.py` | CC0 (domaine public) |
| Mer, lumières, faisceau, ondes | Nuanceur WebGL écrit pour cette vidéo (`kit/src/videos/omega-4/Mer.tsx`) | À nous |
| Icônes | `lucide-react` | ISC |
| Polices | Geist, Fira Sans, Fira Mono (déjà dans le kit) | OFL |
| Musique et bruitages | Synthèse par `outils/son.py` à partir de `son/4.json` | À nous |

Aucune image, aucun son et aucun texte ne vient d'une vidéo de référence.

Le fichier son n'est pas versionné (8 Mo). Pour le refaire, depuis `kit/` : `python3 ../outils/son.py ../son/4.json /tmp/4.wav && ffmpeg -i /tmp/4.wav -af volume=-1.4dB ../son/4.wav`.
