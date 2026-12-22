#!/bin/bash
# Rend des images isolées vite (un seul paquet, trois à la fois). À lancer depuis kit/. Numéros d'images en BASE 30, comme dans le code.
# usage : bash ../outils/images.sh <Composition> <dossier> <img> <img> …
set -e; C=$1; O=$2; shift 2; mkdir -p "$O"; P=${PAQUET:-/tmp/paquet-$C-img}; npx remotion bundle src/index.ts --log=error --out-dir="$P" >/dev/null
printf '%s\n' "$@" | xargs -P 3 -I{} sh -c 'n=$(python3 -c "print(round({}*2))"); timeout 120 npx remotion still "'"$P"'" "'"$C"'" "'"$O"'/f{}.jpg" --frame=$n --image-format=jpeg --jpeg-quality=90 --log=error > /dev/null || echo "image {} : échec"'
ls "$O" | wc -l
