#!/bin/bash
# memoire.sh <largeur> <hauteur> pages… : la mémoire que prend chaque page quand on la descend, dans le moteur de l'iPhone. Environ huit secondes par page.
# À passer dès qu'une page reçoit une maquette réduite, une animation ou un flou. Viser moins de 450 Mo ; au-delà de 700, un iPhone peut recharger la page.
# BASE=https://omegaai.fr par défaut. iPad : DENSITE=2 IDEM=1 memoire.sh 820 1180 / ; pour savoir ce qui pèse : CALQUES=2000,3300 N=12.
ICI="$(cd "$(dirname "$0")" && pwd)"; BIN="$("$ICI/construis.sh" defile)" || exit 1; L=$1; H=$2; shift 2
"$BIN" "$L" "$H" "${PAS:-30}" "$@" & P=$!; ( sleep $((40+40*$#)); kill $P 2>/dev/null ) >/dev/null 2>&1 & G=$!
wait $P; R=$?; pkill -P $G 2>/dev/null; kill $G 2>/dev/null; exit $R
