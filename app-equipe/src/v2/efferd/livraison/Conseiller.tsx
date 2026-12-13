/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* Copié tel quel de components/espace2/sb/Conseiller.tsx (origin/main de pegase-site) le 06/12/2026 pour la formation
   (« Prêt à démarrer ») ; seule la directive « use client » de Next est retirée. */

/* ══════════════════════════════════════════════════════════════════════
   Le gabarit « Advisors » de Supabase, au 1:1 (22/10/2026)

   La page Security Advisor : en-tête de 48 px, onglets de gravité
   (Errors / Warnings / Info, chacun avec son carré de couleur et son
   compte), barre d'outils teintée, grille des problèmes ; un clic sur une
   ligne ouvre son détail dans un volet à droite. En bas, le pied à trois
   colonnes. Mesures et classes dans ./sb.css. Les pages de /espace2 qui
   listent des points à traiter par gravité (contrôles, urgences) s'en
   servent : elles ne fournissent que leurs onglets, leurs lignes et leur
   détail.
   ══════════════════════════════════════════════════════════════════════ */

import { useState } from "react";
import { ListChecks, X } from "lucide-react";

export type SbGravite = { cle: string; libelle: string; teinte: "rouge" | "ambre" | "vert" | "bleu" | "gris"; unite: [string, string] };

export type SbProbleme = {
  cle: string;
  gravite: string;
  type: string;
  element: React.ReactNode;
  description: React.ReactNode;
  /** le contenu du volet de détail */
  detail: React.ReactNode;
};

export function SbConseiller({
  titre,
  gravites,
  problemes,
  actions,
  vide,
  pied,
  colonnes = ["Type", "Élément", "Description"],
}: {
  titre: string;
  gravites: SbGravite[];
  problemes: SbProbleme[] | null;
  actions?: React.ReactNode;
  vide: (g: SbGravite) => { titre: string; texte: string };
  pied?: { titre: string; texte: React.ReactNode; action?: React.ReactNode }[];
  colonnes?: [string, string, string];
}) {
  /* l'onglet ouvert d'abord : la première gravité qui a quelque chose */
  const [choix, setChoix] = useState<string | null>(null);
  const [ouvert, setOuvert] = useState<string | null>(null);
  const premier = gravites.find((g) => problemes?.some((p) => p.gravite === g.cle))?.cle ?? gravites[0].cle;
  const actif = choix ?? premier;
  const g = gravites.find((x) => x.cle === actif) ?? gravites[0];
  const lignes = (problemes ?? []).filter((p) => p.gravite === actif);
  const detail = lignes.find((p) => p.cle === ouvert) ?? null;
  const v = vide(g);

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-medium text-sm">{titre}</h1>
      </div>
      <div className="flex w-fit items-center gap-1 rounded-lg border p-0.5" role="tablist" aria-label="Gravité">
        {gravites.map((x) => {
          const n = (problemes ?? []).filter((p) => p.gravite === x.cle).length;
          return (
            <button
              key={x.cle}
              type="button"
              role="tab"
              aria-selected={x.cle === actif}
              className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted"
              onClick={() => {
                setChoix(x.cle);
                setOuvert(null);
              }}
            >
              <span className="min-w-0 truncate">
                <span className="flex shrink-0 text-muted-foreground" data-teinte={x.teinte} aria-hidden="true" />
                {x.libelle}
              </span>
              <span className="text-muted-foreground text-xs">{problemes ? `${n} ${n > 1 ? x.unite[1] : x.unite[0]}` : "…"}</span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div>
          <span className="text-muted-foreground text-xs">
            {lignes.length} {lignes.length > 1 ? g.unite[1] : g.unite[0]}
          </span>
        </div>
        <div>{actions}</div>
      </div>
      <div className="flex min-w-0 flex-col gap-4" role="tabpanel">
        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="hover:bg-muted/50">
                {colonnes.map((c) => (
                  <th className="h-10 px-2 text-left font-medium text-muted-foreground text-xs" key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lignes.map((p) => (
                <tr className="hover:bg-muted/50"
                  key={p.cle}
                  aria-selected={p.cle === ouvert}
                  tabIndex={0}
                  onClick={() => setOuvert(p.cle === ouvert ? null : p.cle)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOuvert(p.cle === ouvert ? null : p.cle);
                    }
                  }}
                >
                  <td className="border-t px-2 py-2.5">
                    <span className="flex items-center gap-2">
                      <span className="flex shrink-0 text-muted-foreground" data-teinte={g.teinte} aria-hidden="true" />
                      {p.type}
                    </span>
                  </td>
                  <td className="border-t px-2 py-2.5">{p.element}</td>
                  <td className="text-muted-foreground text-xs">{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {problemes && !lignes.length ? (
            <div className="py-3 text-muted-foreground text-sm">
              <ListChecks width={18} height={18} strokeWidth={1.5} aria-hidden="true" />
              <p style={{ margin: 0 }}>{v.titre}</p>
              <span>{v.texte}</span>
            </div>
          ) : null}
        </div>
        {detail ? (
          <aside className="text-pretty text-muted-foreground text-sm" aria-label={`Détail : ${detail.type}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{detail.type}</span>
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => setOuvert(null)} aria-label="Fermer le détail">
                <X width={14} height={14} aria-hidden="true" />
              </button>
            </div>
            <div className="flex min-w-0 flex-col gap-4">{detail.detail}</div>
          </aside>
        ) : null}
      </div>
      {pied?.length ? (
        <div className="flex flex-wrap items-center gap-2">
          {pied.map((x) => (
            <div key={x.titre}>
              <strong className="font-medium">{x.titre}</strong>
              <p>{x.texte}</p>
              {x.action}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
