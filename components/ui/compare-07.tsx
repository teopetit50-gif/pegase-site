import type { ReactNode } from "react";

/* ══════════════════════════════════════════════════════════════════════
   Compare07 — un tableau à trois colonnes, la dernière pour ce qu'il faut
   retenir. Repris de 21st.dev (« Compare Section », Shadcn Studio,
   23/12/2026) pour « Qui reçoit quoi » de /vos-donnees.

   Gardé : le vrai <table> avec sa légende lue à voix haute, les en-têtes de
   ligne, les grandes rangées à filet, la colonne de conclusion.
   Changé :
   · les lignes sont rangées par groupe (un <tbody> chacun) ;
   · pas de carte ni de fond gris : le tableau prend les filets de la page ;
   · au téléphone, chaque rangée devient un bloc avec le nom de la colonne
     devant la valeur, au lieu d'un défilement de côté.
   ══════════════════════════════════════════════════════════════════════ */

export type LigneCompare = { nom: string; role?: string; valeur: ReactNode; conclusion: ReactNode };
export type GroupeCompare = { nom: string; lignes: LigneCompare[] };

export function Compare07({
  legende,
  colonnes,
  groupes,
}: {
  legende: string;
  colonnes: { nom: string; valeur: string; conclusion: string };
  groupes: GroupeCompare[];
}) {
  return (
    <table className="c7">
      <caption className="sr-only">{legende}</caption>
      <thead>
        <tr>
          <th scope="col">{colonnes.nom}</th>
          <th scope="col">{colonnes.valeur}</th>
          <th scope="col">{colonnes.conclusion}</th>
        </tr>
      </thead>
      {groupes.map((g) => (
        <tbody key={g.nom}>
          <tr className="c7-groupe">
            <th scope="rowgroup" colSpan={3}>
              {g.nom}
            </th>
          </tr>
          {g.lignes.map((l) => (
            <tr key={l.nom}>
              <th scope="row">
                <strong>{l.nom}</strong>
                {l.role && <span>{l.role}</span>}
              </th>
              <td data-colonne={colonnes.valeur}>{l.valeur}</td>
              <td data-colonne={colonnes.conclusion}>{l.conclusion}</td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
