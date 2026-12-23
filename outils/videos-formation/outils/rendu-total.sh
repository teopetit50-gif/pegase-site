#!/bin/bash
# rendu-total.sh : les 36 extraits (deux files), puis les deux films ; à lancer après avoir figé build-rendu/
cd "$(dirname "$0")/.."; export CONC=2
A="connexion importer inviter paiement decider acces coordonnees banque fournisseur"; B="relances tva devis situation mail comptes inventaire exporter bon"
./outils/tout.sh extraits "$A" > rendu/ext-a.log 2>&1 & ./outils/tout.sh extraits "$B" > rendu/ext-b.log 2>&1 & wait
CONC=4 ./outils/tout.sh film > rendu/film.log 2>&1; echo termine > rendu/termine
