# Sources, vidéo 4 « Il comprend votre entreprise »

| Élément | Origine | Licence |
|---|---|---|
| Ciel du couchant et du matin (`kit/public/decor/mer4-ciel.webp`, `mer4-jour.webp`) | Poly Haven, « Industrial Sunset (Pure Sky) », `industrial_sunset_puresky.hdr`, étalonné et recadré par `decor/ciel4.py` | CC0 (domaine public) |
| Phare et îlot (`kit/public/decor/mer4-phare-soir.webp`, `mer4-phare-jour.webp`) | Modelés et rendus par `decor/phare4.py` (Blender) | À nous |
| Mer, lumières, faisceau, ondes | Nuanceur WebGL écrit pour cette vidéo (`kit/src/videos/omega-4/Mer.tsx`) | À nous |
| Icônes | `lucide-react` | ISC |
| Polices | Geist, Fira Sans, Fira Mono (déjà dans le kit) | OFL |
| Musique et bruitages | Synthèse par `outils/son.py` à partir de `son/4.json` | À nous |

Aucune image, aucun son et aucun texte ne vient d'une vidéo de référence.

Le fichier son n'est pas versionné (8 Mo). Pour le refaire, depuis `kit/` : `python3 ../outils/son.py ../son/4.json /tmp/4.wav && ffmpeg -i /tmp/4.wav -af volume=-1.4dB ../son/4.wav`.

## Composants 21st.dev étudiés pour les cartes

Lus pour leur structure (ombres, rayons, graisses, espacements), puis réécrits à l'image dans `kit/src/videos/omega-4/cartes4.tsx` et les fichiers des plans. Aucun code, aucune photo et aucun logo n'en a été repris ; le code téléchargé est resté hors du dépôt.

| Notre carte | Composants lus | Ce qu'on en garde |
|---|---|---|
| Fiche client | 43825 (Profile Card), 45590 (Contact Card), 47495 (Pinned Nested Chart Tooltip) | la tuile du nom, l'en-tête sur deux lignes, la bulle de lecture ancrée au point |
| Facture | 25157 (Invoice Line Items Table), 30337 (Receipt) | la bande de couleur en tête, les filets de deux forces, le bloc des totaux à droite |
| Question d'Omega | 53730 (Approval), 23792 (AI Approval), 47297 (Tool Approval) | l'état en haut à droite, le pied teinté qui porte les boutons, la preuve jointe au message |
| Liste des prix | 37513 (Two-Plan Diff), 47459 (Run Card) | la ligne active relevée, l'arc qui tourne puis le rond coché |
