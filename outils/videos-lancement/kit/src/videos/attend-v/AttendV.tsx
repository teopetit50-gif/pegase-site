import React from "react";
import { AbsoluteFill } from "remotion";
import { Decor } from "../../kit/Decor";
import { Clair, Depart } from "../extrait/base";
import { PlanI, RETARD, useI } from "../film/pieces";
import { Calque, Cle5, F, Guide, MX, POSE, SousPhrase, SURE, trajet } from "./base";
import { Bouton, CurseurAdam, GUIDE_BOUTON, vuParCamera } from "./bouton";
import { Debut, monteFacture, rangLu } from "./debut";
import { Fin } from "./fin";
import { BON, FAC, GOUT, LUES, RANG } from "./papiers";
import { Phrases } from "./phrases";
import { Carte, Compta, GUIDE_COMPTA, GUIDE_JOURNAL, GUIDE_SEUIL, Journal, Seuil, suitLaLigne, suitLeSeuil } from "./suite";

/** LE FILM 9, « Il attend. », en hauteur : 1080 × 1920, refait pour le téléphone. Même texte, mêmes instants, mêmes trajets que videos/attend. */
export const IMAGES = F.fin;
/* Le guide lit, compare, range, attend, reprend : un seul trajet du début à la fin, sur les bords des feuilles et dans leur intervalle. */
const lire: Cle5[] = LUES.map((u, k) => [POSE[k] - (k ? 14 : 20), POSE[k] - (k ? 9.5 : 12), FAC.x, FAC.y + u.y, 14]), pas = [116, 136.5, 144, 151.5, 159.5].map((d, k) => [d, [131, 141, 148.5, 156, 166.5][k], GOUT, FAC.y + RANG(k), 17] as Cle5), SOUS = FAC.y + 301;
const TRAJET: Cle5[] = [[0, 0, FAC.x, FAC.y + 20, 14], ...lire, [POSE[3] - 3, SURE - 0.5, BON.x, rangLu(5), 15, [[FAC.x, SOUS], [BON.x, SOUS]]], [F.retrouve - 3, F.retrouve + 8, GOUT, BON.y + 67, 17], ...pas, ...GUIDE_BOUTON, ...GUIDE_COMPTA, ...GUIDE_SEUIL, ...GUIDE_JOURNAL, [F.logo - 12, F.logo - 1, MX, 480, 196]];
const LeGuide: React.FC = () => { const t = useI(); if (t >= F.logo) return null; const g = suitLaLigne(t, suitLeSeuil(t, vuParCamera(t, trajet(t, TRAJET)))); return <Guide {...g} y={g.y + monteFacture(t)} />; };
const Suite: React.FC = () => (useI() < F.compta - 3 ? null : <SousPhrase><Carte /><Compta /><Seuil /><Journal /></SousPhrase>);
export const AttendV: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />
  <PlanI de={0} a={F.fin + 1}><Calque><Bouton /></Calque><Calque><Suite /></Calque><Calque><Debut /></Calque><Calque><LeGuide /><CurseurAdam /></Calque><Calque><Phrases /></Calque><Calque><Fin /></Calque></PlanI>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
