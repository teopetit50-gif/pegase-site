#!/bin/bash
# film.sh <préfixe> <langue> '<instants>' '<instants>' … : une planche par liste, en parallèle
npx remotion bundle src/index.ts --out-dir=build --log=error >/dev/null || exit 1
P=$1; L=$2; shift 2; i=0; for t in "$@"; do i=$((i+1)); ./outils/planche.sh "$P$i.jpg" PlancheFilm "{\"t\":[$t],\"l\":\"$L\",\"k\":${K:-0.5},\"n\":${N:-2}}" & done; wait
