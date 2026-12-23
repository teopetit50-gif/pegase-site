#!/bin/bash
# tout.sh film|extraits : rend dans rendu/, paquet figé dans build-rendu/ (on peut continuer à écrire pendant ce temps)
export BUILD=build-rendu
VITE=$(node -e '
const T={recul:3.7,r:[6.6,8.75,10.9,13.05],mur:15.2,plonge:18.2,part:23.3,mur2:30.3,fin:33.9},k=[[T.recul,1],...T.r.map(x=>[x,.75]),[T.mur,1.05],[T.plonge,.95],[T.part,.95],[T.mur2,1.05],[T.fin,1]];
console.log(k.map(([a,d])=>Math.round((a+d*.12)*60)+"-"+Math.round((a+d*.86)*60)).join(","))')
if [ "$1" = film ]; then for l in fr en; do VITE=$VITE S2=16 node outils/rendre.mjs Bienvenue "{\"l\":\"$l\"}" rendu/film-$l 5 2>&1 | grep -v -i "memory\|docker"; done
else for g in ${2:-connexion importer inviter paiement decider acces coordonnees banque fournisseur relances tva devis situation mail comptes inventaire exporter bon}; do for l in fr en; do echo "$g $l"; V=999-999; [ $g = mail ] && V=118-143,170-187 # la réponse qui devient bulle va vite : 16 sous-images
  VITE=$V S2=16 node outils/rendre.mjs Extrait "{\"l\":\"$l\",\"g\":\"$g\"}" rendu/$g-$l 5 2>&1 | grep "fini\|Error\|rror:"; done; done; fi
