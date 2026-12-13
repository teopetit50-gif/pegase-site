// Le thème d'espace2 (components/espace2/theme.ts) : sombre par défaut, clair au choix dans le menu du compte,
// retenu sur ce Mac. Il se pose sur <html> en data-v2-theme, pour que les menus et fenêtres rendus dans <body>
// prennent les mêmes couleurs. Seul le stockage change : espace2 passait par Collection.tsx.
import { useEffect, useSyncExternalStore } from 'react';
import { CLE_THEME } from './espace2/amorce';

export type Theme = 'sombre' | 'clair';

const abonnes = new Set<() => void>();
/* 19/12/2026 : le design « verre bleu » (reel montré par Teo) a pour thème de départ le clair ; « Sombre » en devient la
   version de nuit. Le choix est retenu sous une nouvelle clé : l'ancien réglage (sombre par défaut) ne masque pas le
   nouveau design à la première ouverture. */
const CLE_THEME_VERRE = `${CLE_THEME}.verre`;
const lire = (): Theme => {
  try {
    return localStorage.getItem(CLE_THEME_VERRE) === 'sombre' ? 'sombre' : 'clair';
  } catch {
    return 'clair';
  }
};
const poser = (t: Theme) => {
  document.documentElement.dataset.v2Theme = t === 'clair' ? 'light' : 'dark';
  // la classe .dark de la référence (shadcn : @custom-variant dark (&:is(.dark *))) pour les pages refaites
  document.documentElement.classList.toggle('dark', t !== 'clair');
};
/** Posé avant le premier rendu (src/main.jsx) : pas d'éclair blanc en sombre. */
export const amorcerTheme = () => poser(lire());

export function useTheme(): [Theme, (t: Theme) => void] {
  const theme = useSyncExternalStore((f) => { abonnes.add(f); return () => { abonnes.delete(f); }; }, lire);
  useEffect(() => poser(theme), [theme]);
  return [
    theme,
    (t) => {
      try {
        localStorage.setItem(CLE_THEME_VERRE, t);
      } catch {
        /* stockage refusé : le thème vaut pour la visite */
      }
      poser(t);
      abonnes.forEach((f) => f());
    },
  ];
}
