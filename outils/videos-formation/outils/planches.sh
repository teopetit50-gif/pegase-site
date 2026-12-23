#!/bin/bash
# planches.sh <préfixe> <langue> '<instants>' : les 18 gestes en trois planches
npx remotion bundle src/index.ts --out-dir=build --log=error >/dev/null || exit 1
i=0; for g in '"connexion","importer","inviter","paiement","decider","acces"' '"coordonnees","banque","fournisseur","relances","tva","devis"' '"situation","mail","comptes","inventaire","exporter","bon"'; do i=$((i+1)); ./outils/planche.sh "$1$i.jpg" Planche "{\"g\":[$g],\"t\":$3,\"l\":\"$2\",\"k\":0.4}" & done; wait
