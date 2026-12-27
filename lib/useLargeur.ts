import { useSyncExternalStore } from "react";

/* Vrai quand l'écran répond à la requête (« (min-width: 1024px) »). Le HTML servi
   est celui de `auServeur` : la feuille de style doit afficher la même chose tant
   que la page n'est pas animée, sinon le bloc saute au chargement. */
export function useLargeur(requete: string, auServeur = false) {
  return useSyncExternalStore(
    (prevenir) => {
      const m = window.matchMedia(requete);
      m.addEventListener("change", prevenir);
      return () => m.removeEventListener("change", prevenir);
    },
    () => window.matchMedia(requete).matches,
    () => auServeur,
  );
}
