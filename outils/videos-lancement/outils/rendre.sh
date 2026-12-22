#!/bin/bash
# Rendu complet à 60 i/s par tronçons muets, repris là où il s'est arrêté, puis assemblage avec le son.
# usage (depuis kit/, en arrière-plan) : bash ../outils/rendre.sh <Composition> <nombre d'images en base 30> <dossier> <son.wav> <sortie.mp4>
# Après une correction : supprimer les seuls tronçons touchés (pNNN.mp4) et relancer la même commande.
C=$1; T=$(($2*2)); O=$3; S=$4; F=$5; PAS=${PAS:-60}; mkdir -p "$O"; : > "$O/liste.txt"; : > "$O/rendu.log"
P="/tmp/paquet-$C"; npx remotion bundle src/index.ts --log=error --out-dir="$P" > /dev/null || exit 1
i=0; for a in $(seq 0 $PAS $((T-1))); do b=$((a+PAS-1)); [ $b -ge $T ] && b=$((T-1)); p=$(printf "p%03d" $i)
  for essai in 4 2 1; do [ -s "$O/$p.mp4" ] && break
    timeout 1700 npx remotion render "$P" "$C" "$O/tmp-$p.mp4" --timeout=180000 --frames=$a-$b --muted --crf=14 --jpeg-quality=95 --concurrency=$essai --log=error > "$O/$p.log" 2>&1 && mv "$O/tmp-$p.mp4" "$O/$p.mp4"; done
  [ -s "$O/$p.mp4" ] && e=ok || e=ECHEC; echo "$(date +%T) $p images $((a/2))-$((b/2)) $e" >> "$O/rendu.log"; echo "file '$p.mp4'" >> "$O/liste.txt"; i=$((i+1)); done
grep -q ECHEC "$O/rendu.log" && { echo "tronçons en échec" >> "$O/rendu.log"; exit 1; }
ffmpeg -y -v error -f concat -safe 0 -i "$O/liste.txt" -c copy "$O/muet.mp4"
ffmpeg -y -v error -i "$O/muet.mp4" -i "$S" -map 0:v -map 1:a -c:v libx264 -preset slow -crf ${CRF:-19} -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart -shortest "$F"
echo "fini $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$F") images, $(du -h "$F" | cut -f1)" >> "$O/rendu.log"
