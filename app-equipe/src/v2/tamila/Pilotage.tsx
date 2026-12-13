/* ══════════════════════════════════════════════════════════════════════
   Les briques du Pilotage de TAMILA (copie 1:1 d'Insights › Reporting de Plain), reprises telles quelles de
   components/espace2/tamila/Pilotage.tsx (origin/main de pegase-site) le 06/12/2026 pour le Suivi mensuel :
   Barres, Courbe, Repartition, Section, Carte, comme l'onglet Argent de la fiche d'un chantier de Daliro
   (components/espace2/daliro/ArgentPilotage.tsx). Seuls changent les imports de Next : le lien passe par
   ../lien (l'ancre de l'app), la copie « pour l'assistant » par le presse-papier et l'annonce de l'app.
   Styles : ./tamp.css, ./tamp-pilotage.css ; les jetons de Daliro (.tamp.dal-ap) sont dans ../daliro/dal-initiative.css.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from "react";
import Link from "../lien";
import { dire } from "../../coquille/Communs.jsx";
import { TamIcone, type NomTamIcone } from "./TamIcone";
import "./tamp.css";
import "./tamp-pilotage.css";

/* la carte `main` de Plain (TamCadre.tsx) */
export function PlainCarte({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`tamp${className ? ` ${className}` : ""}`}>
      <main className="tamp-carte">{children}</main>
    </div>
  );
}

/* Un menu ouvert (TamCadre.tsx) : Échap ou un clic dehors le referme. */
export function useOuvert<T extends HTMLElement>() {
  const [ouvert, setOuvert] = useState(false);
  const boite = useRef<T>(null);
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: MouseEvent) => {
      if (!boite.current?.contains(e.target as Node)) setOuvert(false);
    };
    const echap = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(false);
    };
    document.addEventListener("mousedown", dehors);
    document.addEventListener("keydown", echap);
    return () => {
      document.removeEventListener("mousedown", dehors);
      document.removeEventListener("keydown", echap);
    };
  }, [ouvert]);
  return { ouvert, setOuvert, boite };
}

/* navigateur.ts de Tamila : copier, puis le dire */
function copierEtDire(texte: string, quoi = "Copié dans le presse-papier.") {
  void navigator.clipboard
    .writeText(texte)
    .then(() => dire(quoi))
    .catch(() => dire("Le presse-papier a refusé la copie.", { erreur: true }));
}

/* la largeur rendue d'un graphique (les textes restent à leur taille, comme Recharts) */
function useLargeur() {
  const ref = useRef<HTMLDivElement>(null);
  const [l, setL] = useState(316);
  useEffect(() => {
    const e = ref.current;
    if (!e) return;
    const o = new ResizeObserver(([x]) => setL(Math.max(120, Math.round(x.contentRect.width))));
    o.observe(e);
    return () => o.disconnect();
  }, []);
  return { ref, l };
}

const graduer = (max: number) => {
  const pas = max <= 3 ? 1 : max <= 6 ? 2 : Math.ceil(max / 3 / 5) * 5 || 1;
  return [0, pas, pas * 2, pas * 3];
};

export function Barres({ valeurs, etiquettes, moyenne, couleurs }: { valeurs: number[]; etiquettes: [string, string]; moyenne?: string; couleurs?: (string | null)[] }) {
  const { ref, l } = useLargeur();
  const H = 155;
  const axe = 30;
  const w = l - axe;
  const haut = 140;
  const max = Math.max(1, ...valeurs.map(Math.abs));
  const ticks = graduer(max);
  const top = ticks[3];
  const n = valeurs.length || 1;
  const pas = w / n;
  const larg = Math.min(15, Math.max(3, pas - 2));
  const moy = valeurs.length ? valeurs.reduce((s, v) => s + v, 0) / valeurs.length : 0;
  const y = (v: number) => haut - (Math.max(0, v) / top) * (haut - 8);
  const vide = !valeurs.some((v) => v !== 0);
  return (
    <div ref={ref}>
      <svg className="tamp-graphe" width={l} height={H + 18} viewBox={`0 0 ${l} ${H + 18}`} role="img" aria-label={`${etiquettes[0]} → ${etiquettes[1]}`}>
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} className="tamp-grille-trait" x1={(w / 8) * i + 0.5} x2={(w / 8) * i + 0.5} y1={0} y2={haut} />
        ))}
        <line className="tamp-grille-trait" x1={0} x2={w} y1={haut + 0.5} y2={haut + 0.5} />
        {vide ? (
          <text x={w / 2} y={haut / 2} fontSize={12} textAnchor="middle" className="tamp-vide-graphe">
            Aucune donnée
          </text>
        ) : (
          valeurs.map((v, i) => {
            const c = couleurs?.[i] ?? (v === max ? "var(--p-barre-pic)" : v < max / 6 ? "var(--p-barre-faible)" : "var(--p-barre)");
            const h = Math.max(v ? 2 : 0, haut - y(Math.abs(v)));
            return <rect key={i} x={i * pas + (pas - larg) / 2} y={haut - h} width={larg} height={h} rx={2} fill={c} />;
          })
        )}
        {moyenne && !vide ? (
          <g>
            <line className="tamp-moyenne" x1={0} x2={w} y1={y(moy)} y2={y(moy)} />
            <g className="tamp-moyenne-etiquette" transform={`translate(2 ${Math.max(0, y(moy) - 14)})`}>
              <rect width={moyenne.length * 5.6 + 40} height={14} rx={4} />
              <text x={4} y={10.5} fontSize={10}>
                Moyenne <tspan style={{ fill: "var(--p-texte-1)" }}>{moyenne}</tspan>
              </text>
            </g>
          </g>
        ) : null}
        {ticks.slice(0, 4).map((t, i) => (
          <text key={t} x={w + 10} y={haut - (i / 3) * (haut - 8) + 4} fontSize={14}>
            {t}
          </text>
        ))}
        <text x={w * 0.3} y={H + 14} fontSize={12} textAnchor="middle">
          {etiquettes[0]}
        </text>
        <text x={w * 0.9} y={H + 14} fontSize={12} textAnchor="middle">
          {etiquettes[1]}
        </text>
      </svg>
    </div>
  );
}

export function Courbe({ valeurs, etiquettes }: { valeurs: number[]; etiquettes: [string, string] }) {
  const { ref, l } = useLargeur();
  const H = 155;
  const axe = 30;
  const w = l - axe;
  const haut = 125;
  const max = Math.max(1, ...valeurs);
  const ticks = graduer(max).filter((_, i) => i % 1 === 0);
  const top = ticks[3];
  const pts = valeurs.map((v, i) => [(i / Math.max(1, valeurs.length - 1)) * w, haut - (v / top) * (haut - 8)] as const);
  const ligne = pts.map(([x, yy], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${yy.toFixed(1)}`).join(" ");
  return (
    <div ref={ref}>
      <svg className="tamp-graphe" width={l} height={H} viewBox={`0 0 ${l} ${H}`} role="img" aria-label="Évolution">
        <defs>
          <linearGradient id="tamp-aire" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--ef-chart-1)" stopOpacity={0.3} />
            <stop offset="1" stopColor="var(--ef-chart-1)" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} className="tamp-grille-trait" x1={(w / 8) * i + 0.5} x2={(w / 8) * i + 0.5} y1={0} y2={haut} />
        ))}
        {pts.length ? <path d={`${ligne} L${w} ${haut} L0 ${haut} Z`} fill="url(#tamp-aire)" opacity={0.6} /> : null}
        {pts.length ? <path d={ligne} fill="none" stroke="var(--ef-chart-1)" strokeWidth={1.5} /> : null}
        {[0, 1, 3].map((i) => (
          <text key={i} x={w + 10} y={haut - (i / 3) * (haut - 8) + 4} fontSize={14}>
            {ticks[i]}
          </text>
        ))}
        <text x={w * 0.68} y={haut + 20} fontSize={12} textAnchor="middle">
          {etiquettes[1]}
        </text>
      </svg>
    </div>
  );
}

export type LigneRep = { cle: string; nom: string; valeur: number; libelle: string; href?: string; icone?: NomTamIcone; couleur?: string; badge?: { texte: string; ton: "rouge" | "ambre" } };
export function Repartition({ lignes, vide }: { lignes: LigneRep[]; vide: [string, string] }) {
  if (!lignes.length)
    return (
      <div className="tamp-encadre">
        <b>{vide[0]}</b>
        {vide[1]}
      </div>
    );
  const max = Math.max(1, ...lignes.map((l) => Math.abs(l.valeur)));
  return (
    <div className="tamp-repartition">
      {lignes.map((l) => {
        const corps = (
          <>
            <span className="tamp-rep-nom">
              <TamIcone nom={l.icone ?? "Project"} taille={18} />
              <span>{l.nom}</span>
            </span>
            <span className="tamp-rep-barre">
              <span style={{ width: `${(Math.abs(l.valeur) / max) * 100}%`, background: l.couleur ?? "var(--p-icone-2)" }} />
            </span>
            <span className="tamp-rep-valeur">
              {l.libelle}
              {l.badge ? (
                <span className="tamp-badge" data-ton={l.badge.ton}>
                  {l.badge.texte}
                </span>
              ) : null}
            </span>
          </>
        );
        return l.href ? (
          <Link key={l.cle} className="tamp-rep-ligne" href={l.href}>
            {corps}
          </Link>
        ) : (
          <div key={l.cle} className="tamp-rep-ligne">
            {corps}
          </div>
        );
      })}
    </div>
  );
}

export function Section({ titre, children }: { titre: string; children: React.ReactNode }) {
  const [ouverte, setOuverte] = useState(true);
  return (
    <section className="tamp-rsection" aria-label={titre}>
      <div className="tamp-rsection-titre">
        <button type="button" aria-expanded={ouverte} onClick={() => setOuverte((o) => !o)}>
          <h2 style={{ font: "inherit" }}>{titre}</h2>
          <TamIcone nom="Chevron" taille={14} style={{ transform: ouverte ? "rotate(90deg)" : undefined }} />
        </button>
      </div>
      {ouverte ? children : null}
    </section>
  );
}

export function Carte({ titre, aide, valeur, suffixe, signal, children }: { titre: string; aide: string; valeur: string; suffixe: string; signal?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="tamp-rcarte">
      <div className="tamp-rcarte-tete">
        {titre}
        <span title={aide} aria-label={aide} style={{ display: "flex" }}>
          {/* l'icône d'information de Plain (cercle et « i », 14) */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20m0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16m0 6a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1m0-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5" />
          </svg>
        </span>
        {signal}
        {/* « Ask Agent » de Plain : copier la carte pour l'assistant */}
        <button
          type="button"
          className="tamp-icone tamp-agent"
          style={{ marginLeft: signal ? 0 : "auto", width: 26, height: 26, padding: 5 }}
          aria-label={`Copier « ${titre} » pour l'assistant`}
          title="Copier pour l'assistant : la valeur de la carte et ce qu'elle mesure"
          onClick={(e) => {
            const carte = (e.currentTarget.closest(".tamp-rcarte") as HTMLElement | null)?.innerText ?? "";
            copierEtDire(`${titre} : ${valeur} ${suffixe}\n${aide}\n${carte.split("\n").slice(2).join("\n")}`, "Carte copiée pour l'assistant.");
          }}
        >
          <TamIcone nom="Comment" taille={14} />
        </button>
      </div>
      <div className="tamp-rvaleur">
        {valeur} <span>{suffixe}</span>
      </div>
      {children}
    </div>
  );
}

