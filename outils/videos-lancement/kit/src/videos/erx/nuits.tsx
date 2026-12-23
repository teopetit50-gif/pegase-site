import React from "react";
import { Bord, Loupe, Marque, Plaque } from "./petits";
import { useI } from "../film/pieces";
import { glisse, monte, vient, voyage } from "../travail/base";
import { arrive, borne } from "./base";
import { AUTOUR, DEDANS, ETEINT, Facade, IMMEUBLE, SUIVIE } from "./facade";
import { Lecture, Vols } from "./lecture";
import { Suivi } from "./guide";
import { place, store } from "./ou";
import { Douze, Tiroir } from "./pile";
import { COIN, FENTE, rectDe, TIROIR } from "./places";
import { T } from "../extrait/base";
import { F, LUES, OUVRE, PLONGE, rangee, TOMBE } from "./temps";

const LUE = Array.from({ length: 12 }, (_, k) => LUES[rangee(k)]);

/* ── LES DEUX NUITS. Les bureaux s'éteignent, le logiciel gris range douze factures, rien ne bouge. Puis les douze mêmes, lues une par une. ── */
const ENTIER = { s: 1, x: 0, y: 0 };
export const Nuits: React.FC = () => {
  const t = useI(); if (t > F.parti + 20) return null;
  const p = glisse(t, PLONGE), n = TOMBE.filter((d) => t > d + 8).length, part = -6.2 * monte(t, F.reprenons + 27), lab = arrive(t, F.rien + 15, 10), sans = borne((t - F.reprenons + 7) / 5), pres = voyage(glisse(t, F.rien - 1) - glisse(t, F.reprenons - 5), ENTIER, COIN);
  // « Rien n'a bougé » : le tiroir garde sa place et ses bords, c'est son contenu qu'on voit de près. Puis on revient.
  const vu: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: pres.s === 1 ? undefined : `translate(${pres.x}px,${pres.y}px) scale(${pres.s})` };
  const nom = (k: number) => t < F.lit ? borne((t - TOMBE[k] - 9) / 4) : t < F.suivante ? (k ? 1 : 1 - borne((t - F.lit) / 3)) : (k ? 1 : borne((t - F.suivante - 18) / 4)) * (1 - borne((t - F.douze - 10) / 4));
  return <>
    {t > OUVRE - 3 && p < 1 && <Loupe r={rectDe(p, { ...AUTOUR, y: AUTOUR.y + 3.6 * vient(t, OUVRE) }, TIROIR)} trait={borne(p * 9)}><Facade v={voyage(p, { ...IMMEUBLE, y: IMMEUBLE.y + 3.6 * vient(t, OUVRE) }, DEDANS(SUIVIE))} store={(k) => store(t, k === SUIVIE ? PLONGE - 8 : OUVRE + 15 + 2.2 * ETEINT.indexOf(k))} tiroir={[SUIVIE, borne((p - 0.45) / 0.3)]} /></Loupe>}
    {p >= 1 && t < F.reprenons + 29 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateY(${part}px)` }}><Loupe r={TIROIR} trait={pres.s > 1 ? 1 : 0}><div style={vu}><Tiroir n={n} titre={1 - borne((t - F.rien - 14.5) / 2)} /></div></Loupe></div>}
    {t >= F.lit && <><Lecture /><Suivi dessous /></>}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: t < F.nuit || pres.s > 1.02 ? FENTE : undefined }}><div style={vu}><Douze ou={(k) => place(t, k)} nom={nom} lues={LUE} coche={1 - borne((t - F.parti - 4) / 5)} /></div></div>
    {/* Ce que le logiciel sait dire : combien il en reste. L'étiquette sort du tiroir et grandit ; elle y rentre avant qu'il s'en aille. */}
    {lab > 0 && sans < 1 && <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(1140px,171px) scale(${0.7 + 0.6 * lab * (1 - sans * sans)})`, opacity: borne((t - F.rien - 15) / 2) * (1 - sans) }}><Plaque x={-190} y={-32} l={236} h={64} r={14}><T x={118} y={32} t={30} g={600} a="c" c="#2b2d30" e={-0.03}>12 à traiter</T></Plaque></div>}
    {t >= F.lit && <><Vols /><Bord /><Marque /></>}
  </>;
};
