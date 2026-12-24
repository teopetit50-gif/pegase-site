#!/bin/bash
# sonder.sh <largeur> <hauteur> pages… : dit en texte ce que l'œil verrait de travers (débordement, textes l'un sur l'autre, `zoom` restant).
# BASE=https://omegaai.fr par défaut. Un chevauchement signalé se regarde toujours sur la photo : les pièces empilées exprès en font partie.
ICI="$(cd "$(dirname "$0")" && pwd)"; BIN="$("$ICI/construis.sh")" || exit 1; T="$(mktemp)"; L=$1; H=$2; shift 2
EXPR="$(cat "$ICI/sonde.txt")" "$BIN" "$L" "$H" /tmp rien "$@" > "$T" 2>&1; python3 "$ICI/lire.py" "$T"; rm -f "$T"
