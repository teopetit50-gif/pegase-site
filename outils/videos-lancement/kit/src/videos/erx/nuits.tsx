import React from "react";
import { PlanI, Recul, useI } from "../film/pieces";
import { entre, glisse, monte, vient } from "../travail/base";
import { borne } from "./base";
import { H, Heure, Ligne, ligne, trajet } from "./heure";
import { case_, Douze, EP, ORDRE, Tiroir } from "./pile";
import { Pose } from "./papier";
import { Lecture, PRES_C, PRES_S } from "./produit";
import { F, NUIT1, NUIT2, PAS_HEURE } from "./temps";

/* ── UN SEUL PLAN, de 22 h à 6 h, deux fois. L'heure ne quitte jamais l'écran. ── */
const G = 66, P = { un: ["Il", "est", H, "."], rentre: [H, "Tout", "le", "monde", "est", "rentré."], logiciel: [H, "Votre", "logiciel", "aussi."], rien: ["À", H, ",", "rien", "n’a", "bougé."], reprenons: ["Reprenons", "à", H, "."], omega: [H, "Omega,", "lui,", "commence."], lit: [H, "Il", "lit", "la", "facture."], trouve: [H, "Il", "retrouve", "la", "commande."], suivante: [H, "Puis", "il", "prend", "la", "suivante."], douze: ["À", H, ",", "douze", "factures", "sont", "lues."] };
const milieu = (m: string[], large?: number) => ligne(m, G, 360, large).heure, haut = (m: string[]) => ligne(m, 46, 76).heure, HL = 105, GL = 60, liste = (m: string[]) => ligne(m, GL, HL).heure, SEULE = { x: 640, y: HL, k: 2.6 }, MARQUE = 78;
/** Pendant la nuit, l'heure est géante au-dessus de la liste, qui reste exactement à sa place. */
/** L'heure avance d'un cran par `pas`, huit crans par nuit. */
const cran = (t: number, de: number) => glisse(de + (t - de) * 2, de);
const nuit = (t: number, de: number) => Array.from({ length: 8 }, (_, k) => cran(t, de + k * PAS_HEURE)).reduce((a, b) => a + b, 0);
/** L'image où chaque facture est lue, la seconde nuit : la première dans la fenêtre, puis les autres au fil des heures. */
export const LUES = [F.suivante + 30, F.suivante + 54, ...Array.from({ length: 10 }, (_, k) => NUIT2 + 6 + k * 6.7)];
export const RETOUR = F.reprenons + 9;
export const Nuits: React.FC = () => {
  const t = useI(), Z = F.parti; if (t >= Z) return null;
  const v = trajet(t, [[0, milieu(P.un)], [F.rentre - 7, milieu(P.rentre)], [F.logiciel - 7, liste(P.logiciel)], [F.nuit - 4, SEULE], [F.rien - 3, liste(P.rien)], [F.reprenons - 4, SEULE], [RETOUR + 13, milieu(P.reprenons)], [F.omega - 4, milieu(P.omega, MARQUE)], [F.lit - 4, haut(P.lit)], [F.trouve - 2, haut(P.trouve)], [F.compare, { x: 84 + 50, y: 256, k: 46 / G }], [F.suivante, liste(P.suivante)], [NUIT2 - 17, SEULE], [F.douze - 3, liste(P.douze)]]);
  const q = 21 + cran(t, 21) + nuit(t, NUIT1) - 8 * glisse(t, RETOUR) + nuit(t, NUIT2);
  const ruban = borne((t - F.nuit - 6) / 5) * (1 - borne((t - F.rien) / 4)) + borne((t - F.reprenons - 5) / 3) * (1 - borne((t - RETOUR - 15) / 4)) + borne((t - NUIT2 + 7) / 5) * (1 - borne((t - F.douze) / 4));
  const rond = glisse(t, F.omega - 4) - glisse(t, F.lit - 4), D1 = F.logiciel + 1, dy1 = 2.75 * vient(t, D1) + (t > RETOUR - 6 ? 2.75 * vient(D1 + 22 - (t - RETOUR + 4) * 1.1, D1) : 0), S = F.suivante, g = glisse(t, S), swap = t > S + 10, [sx, sy] = case_(0);
  return <PlanI de={0} a={Z}><Recul s={1 + 0.42 * entre(t, 0)} dy={monte(t, Z)}>
    {t >= D1 && dy1 < 560 && t < F.omega && <div style={{ position: "absolute", inset: 0, transform: `translateY(${dy1}px)` }}><Tiroir /><Douze /></div>}
    {t > S + 6 && <Douze sans={t > S + 29 ? undefined : 0} lues={LUES} dy={2.75 * vient(t, S + 7)} />}
    <Lecture />
    {swap && t <= S + 29 && <Pose p={ORDRE[0]} x={PRES_C[0] + (sx - PRES_C[0]) * g} y={PRES_C[1] + (sy - PRES_C[1]) * g} s={PRES_S * Math.pow(EP / PRES_S, g)} />}
    <Ligne de={2} a={F.rentre - 10} mots={P.un} c={G} y={360} /><Ligne de={F.rentre + 9} a={F.logiciel - 10} mots={P.rentre} c={G} y={360} /><Ligne de={F.logiciel + 9} a={F.nuit - 7} mots={P.logiciel} c={GL} y={HL} />
    <Ligne de={F.rien + 10} a={F.reprenons - 7} mots={P.rien} c={GL} y={HL} /><Ligne de={RETOUR + 25} a={F.omega - 7} mots={P.reprenons} c={G} y={360} /><Ligne de={F.omega + 13} a={F.lit - 7} mots={P.omega} c={G} y={360} large={MARQUE} />
    <Ligne de={F.lit + 9} a={F.trouve - 5} mots={P.lit} /><Ligne de={F.trouve + 10} a={F.compare - 3} mots={P.trouve} /><Ligne de={S + 13} a={NUIT2 - 20} mots={P.suivante} c={GL} y={HL} /><Ligne de={F.douze + 10} a={Z + 20} mots={P.douze} c={GL} y={HL} />
    <Heure v={v} q={q} ruban={ruban} rond={rond} de={8} />
  </Recul></PlanI>;
};
