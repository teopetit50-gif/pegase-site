import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { PlanI, RETARD, useI } from "../film/pieces";
import { Horloge } from "../travail/base";
import { Cle5, Couleur, F, Guide, Ligne, POSE, SURE, trajet } from "./base";
import { Bouton, CurseurAdam, GUIDE_BOUTON, vuParCamera } from "./bouton";
import { Debut } from "./debut";
import { FAC, LUES, RANG } from "./papiers";
import { Carte, Compta, GUIDE_COMPTA, GUIDE_JOURNAL, GUIDE_SEUIL, Journal, Seuil } from "./suite";

/** LE FILM 9, « Il attend. » : le film va vite, s'arrête pour de vrai, puis reprend quand Adam a dit oui. Texte : textes/9-il-attend.md. */
export const IMAGES = F.fin;
const mots = (de: number, pas: number, s: string): [string, number][] => { let d = de; return s.split(" ").map((m) => { const r: [string, number] = [m.replace("~", " "), d]; d += pas * (0.55 + m.length / 9); return r; }); };
const Phrases: React.FC = () => <>
  <Ligne fin={F.retrouve} mots={mots(1, 3, "Il lit la facture.")} />
  <Ligne fin={F.compare} mots={mots(F.retrouve + 1, 3, "Il retrouve la commande.")} />
  <Ligne fin={F.arrete - 1} mots={mots(F.compare + 1, 3, "Il compare les montants.")} />
  <Ligne fin={F.panne - 1} mots={[["Et", F.arrete], ["il", F.arrete + 4], ["s’arrête.", F.coupe - 5]]} />
  <Ligne fin={F.adam - 1} mots={mots(F.panne, 3.4, "Ce n’est pas une panne.")} />
  <Ligne fin={F.lire - 1} mots={[["Il", F.adam], ["attend", F.adam + 3], [<Couleur key="a">Adam.</Couleur>, F.adam + 9]]} />
  <Ligne fin={F.confirme - 1} mots={[[<Couleur key="a">Adam</Couleur>, F.lire], ["lit", F.lire + 3], ["d’abord.", F.lire + 5.5]]} />
  <Ligne fin={F.reprend - 1} mots={mots(F.confirme, 3, "Il confirme.")} />
  <Ligne fin={F.compta - 2} mots={mots(F.reprend, 3, "Omega reprend.")} />
  <Ligne fin={F.seuil - 1} mots={mots(F.compta - 1, 2.4, "La comptabilité attend toujours votre accord.")} />
  <Ligne fin={F.dessous - 1} mots={mots(F.seuil, 2.6, "Pour le reste, vous fixez un seuil.")} />
  <Ligne fin={F.dessus - 1} mots={mots(F.dessous, 3, "En dessous, il agit.")} />
  <Ligne fin={F.journal - 1} mots={mots(F.dessus, 3, "Au-dessus, il attend.")} />
  <Ligne fin={F.vous - 1} mots={mots(F.journal, 2.6, "Le journal garde qui a dit oui.")} />
  <Ligne fin={F.logo - 7} mots={[...mots(F.vous, 3, "Quand il s’arrête, c’est à"), [<Couleur key="v">vous.</Couleur>, F.vous + 21]]} />
</>;
/* Le guide lit, compare, range, attend, reprend : un seul trajet du début à la fin. */
const lire = LUES.map((u, k) => [POSE[k] - (k ? 14 : 20), POSE[k] - (k ? 9.5 : 12), FAC.x + u.x - 27, FAC.y + u.y, 14] as Cle5), pas = [116, 136.5, 144, 151.5, 159.5].map((d, k) => [d, [131, 141, 148.5, 156, 166.5][k], 680, FAC.y + RANG(k), 17] as Cle5);
const TRAJET: Cle5[] = [[0, 0, 30, 60, 14], ...lire, [POSE[3] - 2, SURE - 1, 714, 551, 15], [F.retrouve - 3, F.retrouve + 8, 680, 205, 17], ...pas, ...GUIDE_BOUTON, ...GUIDE_COMPTA, ...GUIDE_SEUIL, ...GUIDE_JOURNAL, [F.logo - 15, F.logo - 1, 640, 360, 196]];
const ONDES = [100, 303, 319, 335, 351, 367, 575, 637, 653, 700, 806, 822, 838, 902, 936, 952, 984];
const LeGuide: React.FC = () => { const t = useI(), g = vuParCamera(t, trajet(t, TRAJET)); return <Guide {...g} ondes={ONDES} />; };

/** La fin commune, tenue plus longtemps à l'arrêt : `pause` images de repos en plus à l'image `a`. */
const tenue = (n: number, a: number, pause: number) => (n < a ? n : n < a + pause ? a : n - pause);
export const Attend: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <PlanI de={0} a={F.logo}><Bouton /><Carte /><Compta /><Seuil /><Journal /><Debut /><LeGuide /><CurseurAdam /><Phrases /></PlanI>
  <Horloge i={(t) => (t < F.appel ? 1396 + tenue(t - F.logo, 66, Math.max(0, F.appel - F.logo - 94)) : 1490 + tenue(t - F.appel, 36, F.fin - F.appel - 70))}><Promesse lignes={[[["Vous", 1416.6], ["gardez", 1422]], [["la", 1429], ["main.", 1433]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
