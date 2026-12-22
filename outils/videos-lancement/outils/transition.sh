#!/bin/bash
# Déplie une transition image par image : une vignette par image de la vidéo, avec l'heure exacte en millisecondes.
# usage : bash transition.sh <video.mp4> <début s> <fin s> <sortie.jpg> [une image sur N, 1 par défaut] [largeur de vignette, 420]
V=$1; A=$2; B=$3; O=$4; N=${5:-1}; L=${6:-420}
IPS=$(ffprobe -v error -select_streams v -show_entries stream=r_frame_rate -of csv=p=0 "$V" | tr -d ','); T=$(python3 -c "import math; f=eval('$IPS'); n=math.ceil(($B-$A)*f/$N); print(n)")
C=${COLONNES:-5}; R=$(( (T + C - 1) / C ))
ffmpeg -v error -y -ss "$A" -i "$V" -t "$(python3 -c "print($B-$A)")" -vf "select='not(mod(n,$N))',scale=$L:-2:flags=lanczos,drawtext=text='%{eif\:(t+$A)*1000\:d} ms':x=6:y=6:fontsize=15:fontcolor=yellow:box=1:boxcolor=black@0.65,tile=${C}x${R}:padding=3" -fps_mode vfr -frames:v 1 -q:v 3 "$O" && echo "$O : $T images, ${IPS} i/s"
