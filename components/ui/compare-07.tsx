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
   · au téléphone, une liste à la place du tableau : une ligne par nom, avec
     sa limite en deux ou trois mots (`bref`) ; le détail s'ouvre au toucher.
     Avant, chaque rangée devenait un bloc de quatre lignes : six blocs,
     « trop de texte et compliqué à lire » (Teo, 27/12/2026).
   ══════════════════════════════════════════════════════════════════════ */

export type LigneCompare = { nom: string; role?: string; valeur: ReactNode; conclusion: ReactNode; bref?: string };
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
    <>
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
              <td>{l.valeur}</td>
              <td>{l.conclusion}</td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
    <div className="c7-bref">
      {groupes.map((g) => (
        <div key={g.nom}>
          <p>{g.nom}</p>
          {g.lignes.map((l) => (
            <details key={l.nom}>
              <summary>
                <strong>{l.nom}</strong>
                <span>{l.bref ?? l.conclusion}</span>
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
                  <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <dl>
                <dt>{colonnes.valeur}</dt>
                <dd>{l.valeur}</dd>
                <dt>{colonnes.conclusion}</dt>
                <dd>{l.conclusion}</dd>
              </dl>
            </details>
          ))}
        </div>
      ))}
    </div>
    </>
  );
}
