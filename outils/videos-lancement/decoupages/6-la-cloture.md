# Film 6 · La clôture

Le fil : la fin du mois, et **une seule facture**, celle de Net Service (318,00 €, reçue le 9 novembre). Au début on la cherche partout le dernier jour ; ensuite on la voit arriver, lue et classée le jour même.

Règles : `../REGLES.md` (version 2). Film modèle : `kit/src/videos/travail/`. Code : `kit/src/videos/cloture/`.

## L'histoire, plan par plan

| | La phrase | L'écran | Ce qui se passe |
|---|---|---|---|
| 1 | Le mois est fini, **pas vos comptes.** | la phrase seule | |
| 2 | Vous pointez la banque **ligne par ligne.** | un relevé, tenu à la main dans un tableur | on tape le numéro de chaque pièce, on coche, on descend |
| 3 | Il manque **une facture.** | le même relevé | la ligne « Net Service, 318,00 € » reste sans pièce |
| 4 | **Pas ici.** · **Ici non plus.** · **Personne ne l'a.** | la messagerie, le dossier partagé, le téléphone | la ligne devient la recherche ; on cherche à trois endroits |
| 5 | Et la clôture recule **d'une semaine.** | le calendrier de décembre | on déplace la clôture du 1er au 8 |
| 6 | Et si rien n'attendait **la fin du mois ?** | la phrase seule | le rendez-vous déplacé devient la barre qui écrit la phrase |
| 7 | (Voici Omega) | le signe et le nom | |
| 8 | Une facture arrive **le 9 novembre.** | la facture de Net Service | elle entre dans la fenêtre de l'accueil |
| 9 | Omega la lit **et la rapproche.** · Vous **confirmez.** · Elle est classée **le jour même.** | la vraie fenêtre « facture » | deux étapes seules, un clic, quatre étapes de plus |
| 10 | Et les suivantes **aussi.** | la même fenêtre, trois autres factures (12, 17 et 24 novembre) | elles défilent, toutes à six étapes sur six |
| 11 | Le 30, vous n'avez **rien à rattraper.** · Vous savez **où vous en êtes.** | la vraie fenêtre « trésorerie » | le graphique du mois se trace |
| 12 | Le mois est fini, **vos comptes aussi.** | la phrase seule, puis le signe et l'adresse | |

## Ce qui se suit d'un plan à l'autre

- Net Service, entretien : 265,00 € hors taxes, 53,00 € de TVA, 318,00 €. Facture du 9 novembre, échéance le 23, prélevée le 23 sur le relevé, commande BC-0409.
- Papeteries Dumas, 12 novembre, BC-0418, comme sur l'accueil. Cartons Vidal, 17 novembre. Atelier Bertin, 24 novembre. Les échéances de décembre sont celles de la fenêtre « Paiements à venir ».
- Décembre 2026 : le 1er est un mardi, le 8 aussi.

## Les fenêtres

`cloture-0` à `cloture-6`, `cloture-dumas`, `cloture-vidal`, `cloture-bertin`, `mois`, `mois-vide` : la page d'accueil, photographiée par `outils/ecrans.cjs` (fonctions `cloture` et `mois`), le texte posé dans la vraie page avant la photo.
