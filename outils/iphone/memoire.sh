#!/bin/bash
# memoire.sh <largeur> <hauteur> pages… : la mémoire que prend chaque page dans le moteur de l'iPhone, en s'arrêtant 2,5 s sur chaque écran, comme un visiteur. Environ une minute par page. Une seule mesure à la fois : deux ensemble, ou un Mac déjà chargé, donnent des chiffres faux.
# À passer dès qu'une page reçoit une maquette réduite, une animation ou un flou.
# Repères relevés sur l'iPhone de Teo le 24/12/2026 : une page à 378 Mo descend sans se recharger, à 1 127 et 1 187 Mo elle se rechargeait à chaque descente. Viser moins de 400. Sans les arrêts (ARRET=0), on ne voit rien : c'est en arrivant sur une maquette que la page grossit.
# Ça saccade ? FLUIDE=1 donne le calcul par image, écran par écran : au-delà de 16 ms, ça saccade (scale.com : 2 à 7). DEPUIS=5900 JUSQUA=7900 ne mesure qu'un morceau.
# Le banc répond comme un téléphone, sans souris (doigt.js) ; JSD=/dev/null pour l'éviter.
# BASE=https://omegaai.fr par défaut. iPad : DENSITE=2 IDEM=1 memoire.sh 820 1180 / ; pour savoir ce qui pèse : CALQUES=2000,3300 N=12.
ICI="$(cd "$(dirname "$0")" && pwd)"; BIN="$("$ICI/construis.sh" defile)" || exit 1; L=$1; H=$2; shift 2; export ARRET=${ARRET:-2.5} JSD="${JSD:-$ICI/doigt.js}"
"$BIN" "$L" "$H" "${PAS:-30}" "$@" & P=$!; ( sleep $((60+80*$#)); kill $P 2>/dev/null ) >/dev/null 2>&1 & G=$!
wait $P; R=$?; pkill -P $G 2>/dev/null; kill $G 2>/dev/null; exit $R
