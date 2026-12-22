# L'atelier des écrans de la page Formation (dans l'app)

Six maquettes de la page **Formation** de l'app Omega, dessinées le
22/12/2026 à la demande de Teo, pour illustrer `/formation`. **Cette page
n'existe pas encore dans l'app** : ces images montrent ce qu'on veut
construire. Avant d'en mettre une en ligne, vérifier que l'app sait le faire,
ou que Yacer s'y engage.

| image (`public/formation/ecrans/`) | ce qu'elle montre | place prévue sur `/formation` |
|---|---|---|
| `parcours.webp` | le prochain geste, 3 sur 7, envois fermés | sous le film |
| `gestes.webp` | la vidéo vue d'un côté, le geste fait de l'autre | 02, « Chaque geste a sa vidéo » |
| `video-et-ecran.webp` | la vidéo dans un volet, à côté de la banque | 02, à la place de l'extrait provisoire |
| `permis.webp` | 12 factures inventées, 6 erreurs glissées dedans | section nouvelle |
| `equipe.webp` | qui est prêt, qui bloque, ouvrir les envois | 03, « Nous ouvrons les envois » |
| `nouveautes.webp` | ce qui a changé, et le geste à refaire | 03, « Chaque nouveauté arrive avec sa vidéo » |

Chaque image fait 2560 × 1600. **Aucune n'est encore posée sur la page.**

Tout est inventé : la société, ses clients, ses fournisseurs, et les six
personnes (Nadia, Hugo, Inès, Karim, Paul, Élise). Les écrans racontent une
seule histoire : Nadia à 3 gestes sur 7, puis au milieu du geste de la banque,
puis avec son permis, puis prête dans la vue d'Élise.

## Refaire une image

```bash
node outils/ecrans-formation/rendre.mjs
```

```bash
GARDER=1 node outils/ecrans-formation/rendre.mjs permis
```

- `plans.html` : les six plans. `{{ok}}` pose une icône, `{lire}` le triangle.
- `formation.css` : ce que cette page ajoute aux trois feuilles de
  `outils/ecrans-erx/`, d'où viennent la fenêtre, le menu et la police.
- `construire.py` : assemble `ecrans.html` (fabriqué, non versionné), avec les
  icônes d'`ecrans-erx` et les espaces insécables.
- `rendre.mjs` : s'arrête en erreur si un texte déborde ou se coupe.

Le menu suit le rôle : Nadia ne voit ni les ventes ni le stock, Élise voit tout.
Aucune durée de vidéo n'est affichée, tant qu'aucune n'est tournée.
