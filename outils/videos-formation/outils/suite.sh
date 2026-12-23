#!/bin/bash
# suite.sh : encode et vérifie chaque extrait dès qu'il est rendu (instant de l'affiche : là où le résultat se lit)
declare -A A=([connexion]=5 [importer]=5 [inviter]=5 [paiement]=5 [decider]=5 [acces]=5 [coordonnees]=5 [banque]=5 [fournisseur]=5 [relances]=5 [tva]=5 [devis]=5 [situation]=5.2 [mail]=5.2 [comptes]=5 [inventaire]=5 [exporter]=5 [bon]=5.3)
for g in ${1:-connexion importer inviter paiement decider acces coordonnees banque fournisseur relances tva devis situation mail comptes inventaire exporter bon}; do for l in fr en; do
  O=sortie/gestes/$g; [ $l = en ] && O=sortie/gestes/en/$g; ./outils/monter.sh extrait rendu/$g-$l/net $O ${A[$g]} && echo "$l $(python3 outils/verifier.py $O.mp4) | source : $(python3 outils/allers.py rendu/$g-$l/net)"; done; done
