import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge } from "../travail/base";
import { F } from "./base";
import { Accord, Attente, Travaille } from "./facture";
import { Arrete, AttendAdam, AVous, Compta, Journal, Panne, Seuil } from "./suite";

/** LE FILM 9, « Il attend. » : le film va vite, s'arrête pour de vrai, puis reprend quand Adam a dit oui. Texte : textes/9-il-attend.md. */
export const IMAGES = F.fin;
/** La fin commune, tenue plus longtemps à l'arrêt : `pause` images de repos en plus à l'image `a`. */
const tenue = (n: number, a: number, pause: number) => (n < a ? n : n < a + pause ? a : n - pause);
export const Attend: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Travaille /><Arrete /><Attente /><Panne /><AttendAdam /><Accord /><Compta /><Seuil /><Journal /><AVous />
  <Horloge i={(t) => (t < F.appel ? 1396 + tenue(t - F.logo, 66, F.appel - F.logo - 94) : 1490 + tenue(t - F.appel, 36, F.fin - F.appel - 70))}><Promesse lignes={[[["Vous", 1416.6], ["gardez", 1422]], [["la", 1429], ["main.", 1433]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
