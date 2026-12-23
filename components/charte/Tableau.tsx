import type { ReactNode } from "react";
import "./tableau.css";

/* Un vrai tableau (<table>), lu tel quel par Google, par les IA et par les
   lecteurs d'écran. Sous 760 px chaque ligne devient une fiche : l'intitulé
   de la colonne passe au-dessus de sa case (data-colonne). `accent` : le
   rang de la colonne qui porte le bleu pâle du site, une seule. */
export default function Tableau({
  legende,
  colonnes,
  lignes,
  accent,
}: {
  legende: string;
  colonnes: string[];
  lignes: { cle: string; cases: ReactNode[] }[];
  accent?: number;
}) {
  return (
    <table className="ch-tab">
      <caption className="sr-only">{legende}</caption>
      <thead>
        <tr>
          {colonnes.map((c, i) => (
            <th key={c} scope="col" data-accent={i === accent || undefined}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {lignes.map((l) => (
          <tr key={l.cle}>
            {l.cases.map((c, i) =>
              i === 0 ? (
                <th key={i} scope="row">
                  {c}
                </th>
              ) : (
                <td key={i} data-colonne={colonnes[i]} data-accent={i === accent || undefined}>
                  {c}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
