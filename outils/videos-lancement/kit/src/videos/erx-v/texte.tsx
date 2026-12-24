import React from "react";
import { useI } from "../film/pieces";
import { glisse } from "../travail/base";
import { borne } from "./base";
import { C1, COUPE, H, Heure, Ligne, ligne, Place, trajet, Y1 } from "./heure";
import { MX } from "./places";
import { F, NUIT1, NUIT2, OUVRE, PAS_HEURE, PAS1, RETOUR } from "./temps";

/* ── LA PHRASE, EN HAUT, ET L'HEURE. L'heure est un mot de la phrase ; trois fois, elle remplit l'écran. ── */
const P = {
  un: ["Il", "est", H, "."], rentre: [H, "Tout", "le", "monde", "est", "rentré."], logiciel: [H, "Votre", "logiciel", "aussi."], rien: ["À", H, ",", "rien", "n’a", "bougé."],
  reprenons: ["Reprenons", "à", H, "."], omega: [H, "Omega,", "lui,", "commence."], lit: [H, "Il", "lit", "la", "facture."], trouve: [H, "Il", "retrouve", "la", "commande."], compare: [H, "Il", "compare", "les", "montants."],
  suivante: [H, "Puis", "il", "prend", "la", "suivante."], douze: ["À", H, ",", "douze", "factures", "sont", "lues."], parti: [H, "Rien", "n’est", "parti.", COUPE, "Tout", "attend", "votre", "accord."], oui: [H, "Vous", "dites", "oui."],
  suit: [H, "Le", "reste", "suit."], soir: ["Ce", "soir,", "à", H, ",", "il", "recommence."],
};
const MARQUE = 78, haut = (m: string[], large?: number): Place => ligne(m, C1, Y1, large).heure;
const OUV: Place = { x: MX, y: 560, k: 2.4 }, SEULE: Place = { x: MX, y: 214, k: 1.62 };
/** Où est le signe d'Omega dans « Omega, lui, commence. » : le guide en sort. */
export const SIGNE = haut(P.omega, MARQUE), SEULE_C = SEULE;
/** L'heure avance d'un cran, en une dizaine d'images. */
const cran = (t: number, de: number) => glisse(de + (t - de) * 2, de);
const nuit = (t: number, de: number) => Array.from({ length: 8 }, (_, k) => cran(t, de + k * PAS_HEURE)).reduce((a, b) => a + b, 0);
/** L'heure qu'il est à l'image `t` : 18 h, 22 h, 6 h, 22 h, 6 h, 8 h, puis 22 h. */
export const heureA = (t: number) => 18 + [3, 11.5, 20, 28.5].reduce((a, d) => a + cran(t, d), 0) + nuit(t, NUIT1) - 8 * glisse(t, RETOUR) + nuit(t, NUIT2) + cran(t, PAS1 + 8) + cran(t, PAS1 + 20) + 14 * glisse(F.soir - 2 + (t - F.soir + 2) * 0.8, F.soir - 2);
/** Les mots n'arrivent qu'une fois le bloc de l'heure passé : il ne doit jamais mordre sur eux. */
const PHRASES: [keyof typeof P, number, number, number?][] = [["un", OUVRE + 16, F.rentre], ["rentre", F.rentre + 12, F.logiciel], ["logiciel", F.logiciel + 7, F.nuit], ["rien", F.rien + 12, F.reprenons], ["reprenons", F.reprenons + 11, F.omega], ["omega", F.omega + 13, F.lit, MARQUE], ["lit", F.lit + 7, F.trouve], ["trouve", F.trouve + 11, F.compare], ["compare", F.compare + 7, F.suivante], ["suivante", F.suivante + 7, NUIT2 - 5], ["douze", F.douze + 13, F.parti], ["parti", F.parti + 12, F.oui], ["oui", F.oui + 6, F.suit], ["suit", F.suit + 6, F.soir], ["soir", F.soir + 7, F.erp]];
export const Texte: React.FC = () => {
  const t = useI(), part = borne((t - F.erp + 7) / 5); if (t > F.erp) return null;
  const v = trajet(t, [[0, OUV], [OUVRE, haut(P.un)], [F.rentre - 4, haut(P.rentre)], [F.logiciel - 4, haut(P.logiciel)], [F.nuit - 4, SEULE], [F.rien - 3, haut(P.rien)], [F.reprenons - 4, haut(P.reprenons)], [F.omega - 4, SIGNE], [F.lit - 4, haut(P.lit)], [F.trouve - 4, haut(P.trouve)], [F.compare - 4, haut(P.compare)], [F.suivante - 4, haut(P.suivante)], [NUIT2 - 8, SEULE], [F.douze - 3, haut(P.douze)], [F.parti - 4, haut(P.parti)], [F.oui - 4, haut(P.oui)], [F.suit - 4, haut(P.suit)], [F.soir - 4, haut(P.soir)]]);
  const seule = (a: number, z: number) => borne((t - a) / 5) * (1 - borne((t - z) / 4)), ruban = 1 - borne((t - OUVRE) / 5) + seule(F.nuit + 5, F.rien) + seule(NUIT2 + 1, F.douze), rond = glisse(t, F.omega - 4) - glisse(t, F.lit - 4);
  return <>{PHRASES.map(([k, de, a, large]) => <Ligne key={k} de={de} a={a - 7} mots={P[k]} large={large} puis={k === "parti" ? [5, F.parti + 38] : undefined} />)}
    <div style={{ position: "absolute", inset: 0, opacity: 1 - part, transform: `translateY(${-17 * part * part}px)` }}><Heure v={v} q={heureA(t)} ruban={ruban} rond={rond} /></div></>;
};
