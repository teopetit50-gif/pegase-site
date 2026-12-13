# Omega Équipe : concordance de la coquille avec efferd dashboard-12

- **Date** : 12/12/2026.
- **Outil** : `app-equipe/outils/recette-efferd/concordance-app.mjs`, à 1440 px, sur la recette construite avec l'instantané.
- **Référence** : les styles calculés relevés sur efferd.com/view/dashboard-12, dans `reference/mesures-dark-1440.json` et `reference/mesures-light-1440.json`, produits par `mesures-ref.mjs`.
- **Règle** : tailles, marges, rayons et typographie identiques à ±0,5 px près. Les couleurs sont comparées une fois rendues : chaque fond est composé sur ceux de ses ancêtres, et le même moteur calcule les deux côtés, à ±3 près par canal sRGB. Les rayons « ronds » (au-delà de 40 px) sont tenus pour égaux, quelle que soit leur écriture.
- **Lecture** : à gauche, la clé du relevé ; à droite, l'élément d'Omega Équipe qui en tient la place. Pour une couleur, la valeur calculée est suivie du rendu en sRGB.

## Sombre : 101 / 101

| Élément (relevé → app) | Propriété | Référence | Omega Équipe | |
|---|---|---|---|---|
| sidebarContainer → `.ef-barre` | width | 256px | 256px | = |
| logo → `.ef-barre-haut .ef-logo` | width | 32px | 32px | = |
| logo → `.ef-barre-haut .ef-logo` | height | 32px | 32px | = |
| logo → `.ef-barre-haut .ef-logo` | border-radius | 10px | 10px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | width | 32px | 32px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | height | 32px | 32px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | border-radius | 10px | 10px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | color | oklch(0.985 0 0) → 250,250,250 | oklch(0.985 0 0) → 250,250,250 | = |
| search → `.ef-recherche` | width | 224px | 224px | = |
| search → `.ef-recherche` | height | 32px | 32px | = |
| search → `.ef-recherche` | padding | 8px 2px 8px 8px | 8px 2px 8px 8px | = |
| search → `.ef-recherche` | gap | 8px | 8px | = |
| search → `.ef-recherche` | border-radius | 8px | 8px | = |
| search → `.ef-recherche` | background-color | oklch(0.205 0 0) → 23,23,23 | oklch(0.205 0 0) → 23,23,23 | = |
| search → `.ef-recherche` | color | oklch(0.708 0 0) → 161,161,161 | oklch(0.708 0 0) → 161,161,161 | = |
| search → `.ef-recherche` | font-size | 14px | 14px | = |
| search → `.ef-recherche` | font-weight | 400 | 400 | = |
| search → `.ef-recherche` | line-height | 20px | 20px | = |
| search → `.ef-recherche` | box-shadow | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | = |
| kbd → `.ef-recherche .ef-kbd` | width | 20px | 20px | = |
| kbd → `.ef-recherche .ef-kbd` | height | 20px | 20px | = |
| kbd → `.ef-recherche .ef-kbd` | border-radius | 5px | 5px | = |
| kbd → `.ef-recherche .ef-kbd` | font-size | 12px | 12px | = |
| kbd → `.ef-recherche .ef-kbd` | font-weight | 500 | 500 | = |
| kbd → `.ef-recherche .ef-kbd` | background-color | oklch(0.269 0 0) → 38,38,38 | oklch(0.269 0 0) → 38,38,38 | = |
| kbd → `.ef-recherche .ef-kbd` | color | oklch(0.708 0 0) → 161,161,161 | oklch(0.708 0 0) → 161,161,161 | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | height | 32px | 32px | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | padding | 0px 8px | 0px 8px | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | font-size | 12px | 12px | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | font-weight | 300 | 300 | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | color | oklab(0.985 0 0 / 0.7) → 178,178,178 | oklab(0.985 0 0 / 0.7) → 178,178,178 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | width | 224px | 224px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | height | 32px | 32px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | padding | 8px | 8px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | gap | 8px | 8px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | border-radius | 8px | 8px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | background-color | oklch(0.205 0 0) → 23,23,23 | oklch(0.205 0 0) → 23,23,23 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | color | oklch(0.985 0 0) → 250,250,250 | oklch(0.985 0 0) → 250,250,250 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | font-size | 14px | 14px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | font-weight | 400 | 400 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | line-height | 20px | 20px | = |
| menuActiveSvg → `.ef-menu-bouton[data-actif] svg` | width | 16px | 16px | = |
| menuActiveSvg → `.ef-menu-bouton[data-actif] svg` | height | 16px | 16px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | width | 224px | 224px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | height | 32px | 32px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | padding | 8px | 8px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | font-size | 14px | 14px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | font-weight | 400 | 400 | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | color | oklch(0.708 0 0) → 161,161,161 | oklch(0.708 0 0) → 161,161,161 | = |
| whatsNew → `.ef-carte-nouveau` | width | 224px | 224px | = |
| whatsNew → `.ef-carte-nouveau` | padding | 12px 12px 4px | 12px 12px 4px | = |
| whatsNew → `.ef-carte-nouveau` | gap | 8px | 8px | = |
| whatsNew → `.ef-carte-nouveau` | border-radius | 10px | 10px | = |
| whatsNew → `.ef-carte-nouveau` | background-color | oklch(0.205 0 0) → 23,23,23 | oklch(0.205 0 0) → 23,23,23 | = |
| whatsNew → `.ef-carte-nouveau` | box-shadow | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | = |
| whatsNewTitle → `.ef-carte-nouveau-titre` | font-size | 12px | 12px | = |
| whatsNewTitle → `.ef-carte-nouveau-titre` | font-weight | 300 | 300 | = |
| whatsNewTitle → `.ef-carte-nouveau-titre` | color | oklch(0.708 0 0) → 161,161,161 | oklch(0.708 0 0) → 161,161,161 | = |
| whatsNewItem → `.ef-carte-nouveau-item` | height | 32px | 32px | = |
| whatsNewItem → `.ef-carte-nouveau-item` | font-size | 14px | 14px | = |
| whatsNewItem → `.ef-carte-nouveau-item` | color | oklch(0.708 0 0) → 161,161,161 | oklch(0.708 0 0) → 161,161,161 | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | height | 28px | 28px | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | font-size | 12px | 12px | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | color | oklch(0.708 0 0) → 161,161,161 | oklch(0.708 0 0) → 161,161,161 | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | border-radius | 8px | 8px | = |
| user → `.ef-compte` | width | 224px | 224px | = |
| user → `.ef-compte` | height | 32px | 32px | = |
| user → `.ef-compte` | padding | 8px | 8px | = |
| user → `.ef-compte` | border-radius | 8px | 8px | = |
| user → `.ef-compte` | font-size | 14px | 14px | = |
| user → `.ef-compte` | color | oklch(0.708 0 0) → 161,161,161 | oklch(0.708 0 0) → 161,161,161 | = |
| userAvatar → `.ef-compte .ef-avatar` | width | 16px | 16px | = |
| userAvatar → `.ef-compte .ef-avatar` | height | 16px | 16px | = |
| userAvatar → `.ef-compte .ef-avatar` | border-radius | 3.35544e+07px | 999px | = |
| inset → `.ef-inset` | margin | 8px 8px 8px 0px | 8px 8px 8px 0px | = |
| inset → `.ef-inset` | padding | 0px | 0px | = |
| inset → `.ef-inset` | border-radius | 14px | 14px | = |
| inset → `.ef-inset` | background-color | oklab(0.205 0 0 / 0.6) → 18,18,18 | oklch(0.182 0 0) → 18,18,18 | = |
| inset → `.ef-inset` | box-shadow | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | = |
| h1 → `.ef-titre` | height | 28px | 28px | = |
| h1 → `.ef-titre` | font-size | 18px | 18px | = |
| h1 → `.ef-titre` | font-weight | 500 | 500 | = |
| h1 → `.ef-titre` | line-height | 28px | 28px | = |
| h1 → `.ef-titre` | letter-spacing | -0.45px | -0.45px | = |
| h1 → `.ef-titre` | color | oklch(0.985 0 0) → 250,250,250 | oklch(0.985 0 0) → 250,250,250 | = |
| askAi → `.ef-btn--assistant` | height | 32px | 32px | = |
| askAi → `.ef-btn--assistant` | padding | 0px 10px 0px 8px | 0px 10px 0px 8px | = |
| askAi → `.ef-btn--assistant` | gap | 6px | 6px | = |
| askAi → `.ef-btn--assistant` | border-radius | 10px 0px 0px 10px | 10px 0px 0px 10px | = |
| askAi → `.ef-btn--assistant` | font-size | 14px | 14px | = |
| askAi → `.ef-btn--assistant` | font-weight | 500 | 500 | = |
| askAi → `.ef-btn--assistant` | background-color | oklch(0.269 0 0) → 38,38,38 | oklch(0.269 0 0) → 38,38,38 | = |
| askAi → `.ef-btn--assistant` | color | oklch(0.985 0 0) → 250,250,250 | oklch(0.985 0 0) → 250,250,250 | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | width | 32px | 32px | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | height | 32px | 32px | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | border-radius | 0px 10px 10px 0px | 0px 10px 10px 0px | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | background-color | oklch(0.269 0 0) → 38,38,38 | oklch(0.269 0 0) → 38,38,38 | = |
| body → `body` | font-family | Geist, "Geist Fallback" | Geist, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" | = |
| body → `body` | font-size | 16px | 16px | = |
| body → `body` | background-color | oklch(0.145 0 0) → 10,10,10 | oklch(0.145 0 0) → 10,10,10 | = |
| body → `body` | color | oklch(0.985 0 0) → 250,250,250 | oklch(0.985 0 0) → 250,250,250 | = |

## Clair : 101 / 101

| Élément (relevé → app) | Propriété | Référence | Omega Équipe | |
|---|---|---|---|---|
| sidebarContainer → `.ef-barre` | width | 256px | 256px | = |
| logo → `.ef-barre-haut .ef-logo` | width | 32px | 32px | = |
| logo → `.ef-barre-haut .ef-logo` | height | 32px | 32px | = |
| logo → `.ef-barre-haut .ef-logo` | border-radius | 10px | 10px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | width | 32px | 32px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | height | 32px | 32px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | border-radius | 10px | 10px | = |
| toggle → `.ef-barre-haut .ef-btn--icone[aria-expanded]` | color | oklch(0.145 0 0) → 10,10,10 | oklch(0.145 0 0) → 10,10,10 | = |
| search → `.ef-recherche` | width | 224px | 224px | = |
| search → `.ef-recherche` | height | 32px | 32px | = |
| search → `.ef-recherche` | padding | 8px 2px 8px 8px | 8px 2px 8px 8px | = |
| search → `.ef-recherche` | gap | 8px | 8px | = |
| search → `.ef-recherche` | border-radius | 8px | 8px | = |
| search → `.ef-recherche` | background-color | oklch(1 0 0) → 255,255,255 | oklch(1 0 0) → 255,255,255 | = |
| search → `.ef-recherche` | color | oklch(0.556 0 0) → 115,115,115 | oklch(0.556 0 0) → 115,115,115 | = |
| search → `.ef-recherche` | font-size | 14px | 14px | = |
| search → `.ef-recherche` | font-weight | 400 | 400 | = |
| search → `.ef-recherche` | line-height | 20px | 20px | = |
| search → `.ef-recherche` | box-shadow | oklab(0.922 0 0 / 0.3) 0px 0px 0px 1px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | oklab(0.922 0 0 / 0.3) 0px 0px 0px 1px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | = |
| kbd → `.ef-recherche .ef-kbd` | width | 20px | 20px | = |
| kbd → `.ef-recherche .ef-kbd` | height | 20px | 20px | = |
| kbd → `.ef-recherche .ef-kbd` | border-radius | 5px | 5px | = |
| kbd → `.ef-recherche .ef-kbd` | font-size | 12px | 12px | = |
| kbd → `.ef-recherche .ef-kbd` | font-weight | 500 | 500 | = |
| kbd → `.ef-recherche .ef-kbd` | background-color | oklch(0.97 0 0) → 245,245,245 | oklch(0.97 0 0) → 245,245,245 | = |
| kbd → `.ef-recherche .ef-kbd` | color | oklch(0.556 0 0) → 115,115,115 | oklch(0.556 0 0) → 115,115,115 | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | height | 32px | 32px | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | padding | 0px 8px | 0px 8px | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | font-size | 12px | 12px | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | font-weight | 300 | 300 | = |
| groupLabel → `.ef-groupe:not(.ef-groupe--portee) .ef-groupe-titre` | color | oklab(0.145 0 0 / 0.7) → 82,82,82 | oklab(0.145 0 0 / 0.7) → 82,82,82 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | width | 224px | 224px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | height | 32px | 32px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | padding | 8px | 8px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | gap | 8px | 8px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | border-radius | 8px | 8px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | background-color | oklab(0.940577 0 0) → 235,235,235 | oklab(0.9406 0 0) → 235,235,235 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | color | oklch(0.205 0 0) → 23,23,23 | oklch(0.205 0 0) → 23,23,23 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | font-size | 14px | 14px | = |
| menuActive → `.ef-menu-bouton[data-actif]` | font-weight | 400 | 400 | = |
| menuActive → `.ef-menu-bouton[data-actif]` | line-height | 20px | 20px | = |
| menuActiveSvg → `.ef-menu-bouton[data-actif] svg` | width | 16px | 16px | = |
| menuActiveSvg → `.ef-menu-bouton[data-actif] svg` | height | 16px | 16px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | width | 224px | 224px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | height | 32px | 32px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | padding | 8px | 8px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | font-size | 14px | 14px | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | font-weight | 400 | 400 | = |
| menuInactive → `.ef-menu-item:not([data-actif]) > .ef-menu-bouton:not([data-actif])` | color | oklch(0.556 0 0) → 115,115,115 | oklch(0.556 0 0) → 115,115,115 | = |
| whatsNew → `.ef-carte-nouveau` | width | 224px | 224px | = |
| whatsNew → `.ef-carte-nouveau` | padding | 12px 12px 4px | 12px 12px 4px | = |
| whatsNew → `.ef-carte-nouveau` | gap | 8px | 8px | = |
| whatsNew → `.ef-carte-nouveau` | border-radius | 10px | 10px | = |
| whatsNew → `.ef-carte-nouveau` | background-color | oklch(1 0 0) → 255,255,255 | oklch(1 0 0) → 255,255,255 | = |
| whatsNew → `.ef-carte-nouveau` | box-shadow | oklab(0.922 0 0 / 0.3) 0px 0px 0px 1px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | oklab(0.922 0 0 / 0.3) 0px 0px 0px 1px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | = |
| whatsNewTitle → `.ef-carte-nouveau-titre` | font-size | 12px | 12px | = |
| whatsNewTitle → `.ef-carte-nouveau-titre` | font-weight | 300 | 300 | = |
| whatsNewTitle → `.ef-carte-nouveau-titre` | color | oklch(0.556 0 0) → 115,115,115 | oklch(0.556 0 0) → 115,115,115 | = |
| whatsNewItem → `.ef-carte-nouveau-item` | height | 32px | 32px | = |
| whatsNewItem → `.ef-carte-nouveau-item` | font-size | 14px | 14px | = |
| whatsNewItem → `.ef-carte-nouveau-item` | color | oklch(0.556 0 0) → 115,115,115 | oklch(0.556 0 0) → 115,115,115 | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | height | 28px | 28px | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | font-size | 12px | 12px | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | color | oklch(0.556 0 0) → 115,115,115 | oklch(0.556 0 0) → 115,115,115 | = |
| footerSm → `.ef-menu-bouton--sm[aria-label="Aide"]` | border-radius | 8px | 8px | = |
| user → `.ef-compte` | width | 224px | 224px | = |
| user → `.ef-compte` | height | 32px | 32px | = |
| user → `.ef-compte` | padding | 8px | 8px | = |
| user → `.ef-compte` | border-radius | 8px | 8px | = |
| user → `.ef-compte` | font-size | 14px | 14px | = |
| user → `.ef-compte` | color | oklch(0.556 0 0) → 115,115,115 | oklch(0.556 0 0) → 115,115,115 | = |
| userAvatar → `.ef-compte .ef-avatar` | width | 16px | 16px | = |
| userAvatar → `.ef-compte .ef-avatar` | height | 16px | 16px | = |
| userAvatar → `.ef-compte .ef-avatar` | border-radius | 3.35544e+07px | 999px | = |
| inset → `.ef-inset` | margin | 8px 8px 8px 0px | 8px 8px 8px 0px | = |
| inset → `.ef-inset` | padding | 0px | 0px | = |
| inset → `.ef-inset` | border-radius | 14px | 14px | = |
| inset → `.ef-inset` | background-color | oklch(1 0 0) → 255,255,255 | oklch(1 0 0) → 255,255,255 | = |
| inset → `.ef-inset` | box-shadow | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | = |
| h1 → `.ef-titre` | height | 28px | 28px | = |
| h1 → `.ef-titre` | font-size | 18px | 18px | = |
| h1 → `.ef-titre` | font-weight | 500 | 500 | = |
| h1 → `.ef-titre` | line-height | 28px | 28px | = |
| h1 → `.ef-titre` | letter-spacing | -0.45px | -0.45px | = |
| h1 → `.ef-titre` | color | oklch(0.145 0 0) → 10,10,10 | oklch(0.145 0 0) → 10,10,10 | = |
| askAi → `.ef-btn--assistant` | height | 32px | 32px | = |
| askAi → `.ef-btn--assistant` | padding | 0px 10px 0px 8px | 0px 10px 0px 8px | = |
| askAi → `.ef-btn--assistant` | gap | 6px | 6px | = |
| askAi → `.ef-btn--assistant` | border-radius | 10px 0px 0px 10px | 10px 0px 0px 10px | = |
| askAi → `.ef-btn--assistant` | font-size | 14px | 14px | = |
| askAi → `.ef-btn--assistant` | font-weight | 500 | 500 | = |
| askAi → `.ef-btn--assistant` | background-color | oklch(0.97 0 0) → 245,245,245 | oklch(0.97 0 0) → 245,245,245 | = |
| askAi → `.ef-btn--assistant` | color | oklch(0.205 0 0) → 23,23,23 | oklch(0.205 0 0) → 23,23,23 | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | width | 32px | 32px | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | height | 32px | 32px | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | border-radius | 0px 10px 10px 0px | 0px 10px 10px 0px | = |
| askMore → `.ef-groupe-boutons .ef-btn--icone` | background-color | oklch(0.97 0 0) → 245,245,245 | oklch(0.97 0 0) → 245,245,245 | = |
| body → `body` | font-family | Geist, "Geist Fallback" | Geist, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" | = |
| body → `body` | font-size | 16px | 16px | = |
| body → `body` | background-color | oklch(1 0 0) → 255,255,255 | oklch(1 0 0) → 255,255,255 | = |
| body → `body` | color | oklch(0.145 0 0) → 10,10,10 | oklch(0.145 0 0) → 10,10,10 | = |
