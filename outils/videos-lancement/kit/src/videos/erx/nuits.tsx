import React from "react";
import { Bord, Marque, Plaque, Voile } from "./petits";
import { useI } from "../film/pieces";
import { glisse, monte, vient, voyage } from "../travail/base";
import { arrive, borne } from "./base";
import { DEDANS, ETEINT, Facade, SUIVIE } from "./facade";
import { Lecture, Vols } from "./lecture";
import { Suivi } from "./guide";
import { place, store } from "./ou";
import { Douze, Tiroir } from "./pile";
import { COIN } from "./places";
import { T } from "../extrait/base";
import { F, LUES, OUVRE, PLONGE, rangee, TOMBE } from "./temps";

const LUE = Array.from({ length: 12 }, (_, k) => LUES[rangee(k)]);

/* ── LES DEUX NUITS. Les bureaux s'éteignent, le logiciel gris range douze factures, rien ne bouge. Puis les douze mêmes, lues une par une. ── */
const ENTIER = { s: 1, x: 0, y: 0 };
export const Nuits: React.FC = () => {
  const t = useI(); if (t > F.parti + 20) return null;
  const p = glisse(t, PLONGE), n = TOMBE.filter((d) => t > d + 8).length, part = -6.2 * monte(t, F.reprenons + 23), lab = arrive(t, F.rien + 15, 10), sans = borne((t - F.reprenons + 7) / 5), pres = voyage(glisse(t, F.rien - 1) - glisse(t, F.reprenons - 3), ENTIER, COIN);
  // « Rien n'a bougé » : on va voir de près, puis on revient.
  const vu: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: pres.s === 1 ? undefined : `translate(${pres.x}px,${pres.y}px) scale(${pres.s})` };
  const nom = (k: number) => t < F.lit ? borne((t - TOMBE[k] - 9) / 4) : t < F.suivante ? (k ? 1 : 1 - borne((t - F.lit) / 3)) : (k ? 1 : borne((t - F.suivante - 18) / 4)) * (1 - borne((t - F.douze - 10) / 4));
  return <>
    {t > OUVRE - 3 && p < 1 && <Facade v={voyage(p, { ...ENTIER, y: 3.6 * vient(t, OUVRE) }, DEDANS(SUIVIE))} store={(k) => store(t, k === SUIVIE ? PLONGE - 8 : OUVRE + 15 + 2.2 * ETEINT.indexOf(k))} tiroir={[SUIVIE, borne((p - 0.45) / 0.3)]} />}
    {p < 1 && <Voile o={borne(p * 11)} />}
    <div style={vu}>{p >= 1 && t < F.reprenons + 25 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${part}px)` }}><Tiroir n={n} titre={1 - borne((t - F.rien - 14.5) / 2)} /></div>}</div>
    {t >= F.lit && <><Lecture /><Suivi dessous /></>}
    <div style={vu}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: t < F.nuit ? "inset(240px 105px 25px 105px)" : undefined }}><Douze ou={(k) => place(t, k)} nom={nom} lues={LUE} coche={1 - borne((t - F.parti - 4) / 5)} /></div>

    {/* Ce que le logiciel sait dire : combien il en reste. L'étiquette sort du tiroir et grandit ; elle y rentre avant qu'il s'en aille. */}
    {lab > 0 && sans < 1 && <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(1150px,222px) scale(${0.36 + 0.3 * lab * (1 - sans * sans)})`, opacity: borne((t - F.rien - 15) / 2) * (1 - sans) }}><Plaque x={-190} y={-32} l={236} h={64} r={14}><T x={118} y={32} t={30} g={600} a="c" c="#2b2d30" e={-0.03}>12 à traiter</T></Plaque></div>}</div>
    {t >= F.lit && <><Vols /><Bord /><Marque /></>}
  </>;
};
