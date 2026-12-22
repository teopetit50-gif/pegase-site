> **Abandonné le 22/12/2026 au soir.** La piste « une feuille de papier » n'est pas la DA des exemples. Le film 2 est maintenant dans `HISTOIRES.md`, ses images dans `kit/src/videos/Cadres2.tsx`.

# Vidéo 2, reprise : une seule feuille

Remplace la mise en scène du film v2, refusée le 22/12 (« mal fini »). Règles : le haut de `FINITIONS.md`. **Images fixes seulement : aucune animation avant l'accord de Teo.** Planche : `livraisons/cadres-2.jpg`.

**L'idée.** Une feuille de papier traverse tout le film. Recto blanc, imprimé ; verso rouge fondu vers le ciel, la même matière que le fond. Elle ne quitte jamais l'écran et garde la mémoire de ses plis.

| Étape | La feuille | La phrase | Comment elle devient la suivante | Ce qui reste lisible pendant ce temps |
|---|---|---|---|---|
| 1 | le devis D-0312, que la signature rouge vient valider | Votre client dit oui. | elle se plie en deux et se dresse | le montant, jusqu'à ce que « Réservé » soit face à nous |
| 2 | un chevalet posé debout, « Réservé », 38 articles | Le stock est réservé. | ses côtés se rabattent, le verso passe dehors : une boîte | « 38 articles », jusqu'à ce que « Lemaire SAS » arrive devant |
| 3 | un colis, BL-0871, Lemaire SAS | La livraison part. | la boîte s'ouvre et se remet à plat | « Lemaire SAS », qui finit au pied de la facture |
| 4 | la facture F-2054, plis encore marqués, un coin qui se relève | La facture est prête. | elle s'amincit autour du montant, qui ne bouge pas | 2 150,00 € |
| 5 | une bande de relevé sur la tranche, « + 2 150,00 € » | La banque la reconnaît. | la bande se couche et se replie sur elle-même, volet après volet | 2 150,00 €, puis « Omega » quand le dernier volet se rabat |
| 6 | la même bande repliée en accordéon, cinq volets pour cinq étapes, Omega dessus | Toute votre entreprise. Au même endroit. | fin, immobile une seconde | Omega |

La phrase reste au même endroit, à la même taille, du début à la fin. Deux teintes, rouge et ciel, et un neutre, le blanc du papier.

**Fabrication.** `decor/impression.py` imprime les faces et le fond, `decor/feuille.py` plie et éclaire la feuille dans Blender, `decor/cadres.py` pose les phrases et monte la planche.

```bash
cd decor && python3 impression.py <imp> && venv/bin/python feuille.py <imp> <rendus> devis,reserve,colis,facture,releve,repli 1920 64
python3 cadres.py <rendus> <cadres> ../livraisons/cadres-2.jpg
```

Matière publiée : D-0312, F-2054, BL-0871, Lemaire SAS, 38 articles, 2 150,00 €.
