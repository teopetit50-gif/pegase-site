import React from "react";
import { Bord, Marque, Plaque, Voile } from "./petits";
import { useI } from "../film/pieces";
import { glisse, monte, vient, voyage } from "../travail/base";
import { arrive, borne } from "./base";
import { DEDANS, ETEINT, Facade, SUIVIE } from "./facade";
import { Lecture, Vols } from "./lecture";
import { case_, Douze, EP, Ou, Tiroir } from "./pile";
import { COIN, GRANDE, PILE_C } from "./places";
import { T } from "../extrait/base";
import { F, LUES, OUVRE, PILE, PLONGE, TOMBE } from "./temps";

/* ── LES DEUX NUITS. Les bureaux s'éteignent, le logiciel gris range douze factures, rien ne bouge. Puis les douze mêmes, lues une par une. ── */
const ENTIER = { s: 1, x: 0, y: 0 };
export const store = (t: number, de: number) => { const p = borne((t - de) / 6); return p * p * (3 - 2 * p); };
/** Où est chaque facture, à chaque instant. */
const place = (t: number, k: number): Ou | null => {
  const [x, y0] = case_(k), S = F.suivante; if (t < TOMBE[k] || t > F.parti + 16) return null;
  if (t < F.lit) return { x, y: y0 - 1.75 * vient(t, TOMBE[k]), s: EP };
  const p = glisse(t, PILE[k]), g = glisse(t, F.parti), dans = (q: Ou): Ou => p <= 0 ? q : { x: q.x + (PILE_C.x - q.x) * p + (PILE_C.versX - PILE_C.x) * g, y: q.y + (PILE_C.y - q.y) * p + (PILE_C.versY - PILE_C.y) * g, s: q.s * Math.pow(PILE_C.s / q.s, p) * Math.pow(PILE_C.versS / PILE_C.s, g), a: k ? (((k * 7) % 5) - 2) * 1.7 * p * (1 - g) : 0, o: 1 - borne((t - F.parti - 10) / 4), ombre: k ? 1 - 0.9 * p : 1 };
  if (k) return t < S ? { x, y: y0 - 6.7 * monte(t, F.lit + 13 + k * 0.9), s: EP } : dans({ x, y: y0 + 3.7 * vient(t, S + 6 + k * 0.7), s: EP });
  const q = glisse(t, F.lit) - glisse(t, S); return dans({ x: x + (GRANDE.x - x) * q, y: y0 + (GRANDE.y - y0) * q, s: EP * Math.pow(GRANDE.s / EP, q) });
};
export const Nuits: React.FC = () => {
  const t = useI(); if (t > F.parti + 20) return null;
  const p = glisse(t, PLONGE), n = TOMBE.filter((d) => t > d + 8).length, part = -6.2 * monte(t, F.reprenons + 20), lab = arrive(t, F.rien + 15, 10), pres = voyage(glisse(t, F.rien - 1) - glisse(t, F.reprenons - 3), ENTIER, COIN);
  // « Rien n'a bougé » : on va voir de près, puis on revient.
  const vu: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: pres.s === 1 ? undefined : `translate(${pres.x}px,${pres.y}px) scale(${pres.s})` };
  const nom = (k: number) => t < F.lit ? borne((t - TOMBE[k] - 9) / 4) : t < F.suivante ? (k ? 1 : 1 - borne((t - F.lit) / 3)) : (k ? 1 : borne((t - F.suivante - 18) / 4)) * (1 - borne((t - F.douze - 10) / 4));
  return <>
    {t > OUVRE - 3 && p < 1 && <Facade v={voyage(p, { ...ENTIER, y: 3.6 * vient(t, OUVRE) }, DEDANS(SUIVIE))} store={(k) => store(t, k === SUIVIE ? PLONGE - 8 : OUVRE + 15 + 2.2 * ETEINT.indexOf(k))} tiroir={[SUIVIE, borne((p - 0.45) / 0.3)]} />}
    {p < 1 && <Voile o={borne(p * 11)} />}
    <div style={vu}>{p >= 1 && t < F.reprenons + 22 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${part}px)` }}><Tiroir n={n} /></div>}</div>
    {t >= F.lit && <Lecture />}
    <div style={vu}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: t < F.nuit ? "inset(240px 105px 25px 105px)" : undefined }}><Douze ou={(k) => place(t, k)} nom={nom} lues={LUES} coche={1 - borne((t - F.parti - 4) / 5)} /></div>

    {/* Ce que le logiciel sait dire : combien il en reste. L'étiquette sort du tiroir et grandit. */}
    {lab > 0 && t < F.reprenons + 22 && <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(1150px,${222 + part}px) scale(${0.36 + 0.3 * lab})`, opacity: borne((t - F.rien - 15) / 2) }}><Plaque x={-190} y={-32} l={236} h={64} r={14}><T x={118} y={32} t={30} g={600} a="c" c="#2b2d30" e={-0.03}>12 à traiter</T></Plaque></div>}</div>
    {t >= F.lit && <><Vols /><Bord /><Marque /></>}
  </>;
};
