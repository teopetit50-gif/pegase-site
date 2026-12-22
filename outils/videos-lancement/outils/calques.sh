#!/bin/bash
# Les images d'un côté, les phrases de l'autre : changer un mot ne recalcule plus le film.
# usage, depuis kit/ :
#   bash ../outils/calques.sh images  <Composition> <images base 30> <dossier>                          le film sans ses phrases (long, une fois)
#   bash ../outils/calques.sh phrases <Composition> <images base 30> <dossier> <son.wav> <sortie.mp4>   les phrases seules, posées dessus (à chaque réécriture)
# La composition lit la propriété `calque` (exemple : src/videos/Omega6.tsx). DE et A bornent un essai, en tronçons de 60 images (DE=17 A=18).
set -e
Q=$1; C=$2; T=$(($3*2)); O=$4; S=$5; F=$6; mkdir -p "$O"; P="/tmp/calque-$Q-$C"; N=$(((T+59)/60-1)); DE=${DE:-0}; A=${A:-$N}
npx remotion bundle src/index.ts --log=error --out-dir="$P" > /dev/null
if [ "$Q" = images ]; then
  for i in $(seq $DE $A); do p=$(printf "i%03d" $i); [ -s "$O/$p.mp4" ] && continue; a=$((i*60)); b=$((a+59)); [ $b -ge $T ] && b=$((T-1))
    npx remotion render "$P" "$C" "$O/tmp-$p.mp4" --props='{"calque":"images"}' --frames=$a-$b --muted --crf=14 --jpeg-quality=95 --concurrency=${CONC:-3} --timeout=180000 --log=error && mv "$O/tmp-$p.mp4" "$O/$p.mp4"; echo "$(date +%T) $p" >> "$O/calques.log"; done
else
  a=$((DE*60)); b=$((A*60+59)); [ $b -ge $T ] && b=$((T-1)); : > "$O/liste-images.txt"; for i in $(seq $DE $A); do echo "file '$(printf "i%03d" $i).mp4'" >> "$O/liste-images.txt"; done
  npx remotion render "$P" "$C" "$O/phrases.mov" --props='{"calque":"phrases"}' --frames=$a-$b --muted --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png --concurrency=${CONC:-3} --timeout=180000 --log=error
  ffmpeg -y -v error -f concat -safe 0 -i "$O/liste-images.txt" -i "$O/phrases.mov" -ss $(python3 -c "print($a/60)") -i "$S" -filter_complex "[0:v][1:v]overlay=format=auto:shortest=1,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -preset slow -crf ${CRF:-19} -c:a aac -b:a 256k -movflags +faststart -shortest "$F"
  echo "$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$F") images, $(du -h "$F" | cut -f1)"
fi
