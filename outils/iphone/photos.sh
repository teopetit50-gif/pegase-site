#!/bin/bash
# photos.sh <largeur> <hauteur> <dossier> pages… : photographie chaque page vue par vue, comme sur l'iPhone.
# BASE=https://omegaai.fr par défaut. L'iPhone de Teo : 430 × 819. Un iPhone courant, barres de Safari comprises : 390 × 664.
# Exemple : outils/iphone/photos.sh 430 819 /tmp/photos / /tarifs && python3 outils/iphone/planches.py /tmp/photos 9 220 / /tarifs
ICI="$(cd "$(dirname "$0")" && pwd)"; BIN="$("$ICI/construis.sh")" || exit 1
L=$1; H=$2; D=$3; shift 3; mkdir -p "$D"; D="$(cd "$D" && pwd)"; export ATT=${ATT:-900}
"$BIN" "$L" "$H" "$D" vues "$@" 2>&1 & P=$!
( sleep $((90+60*$#)); kill $P 2>/dev/null ) >/dev/null 2>&1 & G=$!
wait $P; R=$?; pkill -P $G 2>/dev/null; kill $G 2>/dev/null; exit $R
