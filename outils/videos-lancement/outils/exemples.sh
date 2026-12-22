#!/bin/bash
# Télécharge des vidéos d'exemple et les découpe en planches horodatées. Référence de travail : rien ne va dans le dépôt ni dans nos vidéos.
# usage : bash exemples.sh <dossier hors dépôt> <nom…>              vingt images par vidéo, largeur 596
#         bash exemples.sh <dossier hors dépôt> <nom>:<début>-<fin>  un passage de près : vingt images entre deux secondes, largeur 900
# ce qu'il y a à prendre dans chacune : ../EXEMPLES.md et ../recherche/exemples-2.md
R=$1; shift; mkdir -p "$R"; export R
C=https://cutsheet.studio
declare -A U=([northline]=https://www.motionstash.io/home/northline.mp4 [tables]=https://www.motionstash.io/home/tables.mp4 [hercules]=https://www.motionstash.io/home/hercules.mp4 [commas]=https://www.motionstash.io/v2/films/commas.mp4 [holo]=https://www.motionstash.io/v2/films/holo.mp4 [spark]=https://www.motionstash.io/home/spark.mp4
 [granola]=https://project.olafmotion.com/assets/video/granola.mp4 [zapier]=https://project.olafmotion.com/assets/video/zapier.mp4 [figma]=https://project.olafmotion.com/assets/video/figma.mp4
 [ramp]=$C/media-stream/ramp-linkedin-2026-09-22/stream-720.mp4 [calendly]=$C/media-stream/calendly-linkedin-2026-08-20/stream-720.mp4 [attio]=$C/media-stream/attio-linkedin-2026-02-04/stream-720.mp4 [notion]=$C/media-stream/notion-x-2026-11-04/stream-720.mp4 [mercury]=$C/media-stream/mercury-x-2026-09-16/stream-720.mp4
 [rampcompta]=$C/media-stream/ramp-linkedin-2026-02-12/stream-720.mp4 [lovable]=$C/media-stream/lovable-linkedin-2026-10-14/stream-720.mp4
 [perplexity]=$C/media-stream/perplexity-x-2026-02-25/stream-720.mp4 [canva]=$C/media-stream/canva-x-2026-10-22/stream-720.mp4 [monid]=$C/media-stream/monid-x-2026-12-14/stream-720.mp4
 [zerodrift]=$C/media-stream/zerodrift-linkedin-2026-12-01/stream-720.mp4 [elevenrt]=$C/media-stream/elevenlabs-linkedin-2026-10-20/stream-720.mp4 [stripe]=$C/media-stream/stripe-x-2026-04-29/stream-720.mp4
 [resend]=https://project.olafmotion.com/assets/video/resend.mp4 [drive]=https://project.olafmotion.com/assets/video/google-drive.mp4 [bond]=https://project.olafmotion.com/assets/video/bond.mp4
 [vector]=https://project.olafmotion.com/assets/video/screen-to-vector.mp4 [eleven]=https://project.olafmotion.com/assets/video/elevenlabs.mp4
 [airbnb]=https://www.motionstash.io/v2/films/hero/airbnb.mp4 [elevenms]=https://www.motionstash.io/v2/films/hero/elevenlabs.mp4)
for a in "$@"; do n=${a%%:*}; f="$R/$n.mp4"; [ -n "${U[$n]}" ] || { echo "$n : inconnu, au choix ${!U[*]}"; continue; }
  [ -s "$f" ] || curl -sSL -m 120 -A "Mozilla/5.0" -o "$f" "${U[$n]}"
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f") || { echo "$n : échec"; continue; }
  s=0; e=$d; w=596; o=$n; case "$a" in *:*) p=${a#*:}; s=${p%-*}; e=${p#*-}; w=900; o="$n-$s-$e";; esac
  ffmpeg -y -v error -ss "$s" -i "$f" -t "$(python3 -c "print($e-$s)")" -vf "fps=20/($e-$s):round=up,scale=$w:-2,drawtext=text='%{pts\\:hms\\:$s}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x5:padding=4" -frames:v 1 -q:v 3 "$R/$o.jpg" && echo "$R/$o.jpg ($d s)"
done
