#!/bin/bash
# Télécharge les cinq vidéos de référence (même auteur) et les découpe : 10 images par seconde + planches horodatées.
# Référence de travail seulement : rien de ces fichiers ne va dans nos vidéos ni dans le dépôt.
# usage : bash references.sh <dossier hors dépôt> [numéros…]     ex. : bash references.sh ~/ref 3
R=$1; shift; mkdir -p "$R"
command -v yt-dlp >/dev/null || pip install -q --break-system-packages yt-dlp 2>&1 | grep -v notice
SRC=([1]=https://x.com/mathiaschpl/status/2113354959429173381 [2]=https://x.com/Gregoirechp/status/2125533822137610480 [3]=https://x.com/Gregoirechp/status/2129956618485829976 [4]= [5]=https://x.com/mathiaschpl/status/2116681322693276007)
un() {
  i=$1; f="$R/ref$i.mp4"
  [ -s "$f" ] || [ -z "${SRC[$i]}" ] || timeout 150 yt-dlp -q --no-warnings -N 8 -f "bv*[height<=1080]+ba/b" --merge-output-format mp4 -o "$f" "${SRC[$i]}"
  # secours (et seule source de la 4) : les exemples publics de playbook-gtm.com, en 720p
  [ -s "$f" ] || [ "$i" = 5 ] || curl -sSL -A "Mozilla/5.0" -o "$f" "https://playbook-gtm.com/media/motion-$i.mp4"
  [ -s "$f" ] || { echo "ref$i : échec"; return 1; }
  mkdir -p "$R/fr$i"; ffmpeg -v error -y -i "$f" -vf fps=10 -q:v 3 "$R/fr$i/f_%04d.jpg"
  ffmpeg -v error -y -i "$f" -vf "fps=2,scale=480:-1,drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x6:padding=4" "$R/planche-$i-%02d.jpg"
  echo "ref$i : $(ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of csv=p=0 "$f" | tr '\n' ' ')"
}
for i in "${@:-1 2 3 4 5}"; do for j in $i; do un $j & done; done; wait
