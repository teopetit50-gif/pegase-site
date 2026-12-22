# Vidéo 2, reprise : une seule feuille

Remplace la mise en scène du film v2, refusée le 22/12 (« mal fini »). Règles : le haut de `FINITIONS.md`. **Images fixes seulement : aucune animation avant l'accord de Teo.** Planche : `livraisons/cadres-2.jpg`.

**L'idée.** Une feuille de papier traverse tout le film. Recto blanc, imprimé ; verso rouge fondu vers le ciel, la même matière que le fond. Elle ne quitte jamais l'écran et garde la mémoire de ses plis.

| Étape | La feuille | La phrase | Comment elle devient la suivante |
|---|---|---|---|
| 1 | le devis D-0312, que la signature rouge vient valider | Votre client dit oui. | elle se plie en deux et se dresse |
| 2 | un chevalet posé debout, « Réservé », 38 articles | Le stock est réservé. | ses côtés se rabattent, le verso passe dehors : une boîte |
| 3 | un colis, BL-0871, Lemaire SAS | La livraison part. | la boîte s'ouvre et se remet à plat |
| 4 | la facture F-2054, plis encore marqués, un coin qui se relève | La facture est prête. | elle s'amincit autour du montant, qui ne bouge pas |
| 5 | une bande de relevé sur la tranche, « + 2 150,00 € » | La banque la reconnaît. | la bande s'enroule, puis se rouvre en page, et les autres pages glissent dessous |
| 6 | une liasse, tranches blanches et rouges, Omega en couverture | Toute votre entreprise. Au même endroit. | fin, immobile une seconde |

La phrase reste au même endroit, à la même taille, du début à la fin. Deux teintes, rouge et ciel, et un neutre, le blanc du papier.

**Fabrication.** `decor/impression.py` imprime les faces et le fond, `decor/feuille.py` plie et éclaire la feuille dans Blender, `decor/cadres.py` pose les phrases et monte la planche.

```bash
cd decor && python3 impression.py <imp> && venv/bin/python feuille.py <imp> <rendus> devis,reserve,colis,facture,releve,liasse 1920 64
python3 cadres.py <rendus> <cadres> ../livraisons/cadres-2.jpg
```

Matière publiée : D-0312, F-2054, BL-0871, Lemaire SAS, 38 articles, 2 150,00 €.
