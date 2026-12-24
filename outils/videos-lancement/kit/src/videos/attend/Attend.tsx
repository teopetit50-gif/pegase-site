import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Curseur, Depart, Loin } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { PlanI, RETARD, useI } from "../film/pieces";
import { clic, Horloge, main, useT } from "../travail/base";
import { Titres } from "../../kit/Suite";
import { Cle5, F, Guide, HAUTEUR, POSE, RECUL, SousPhrase, SURE, trajet } from "./base";
import { Bouton, CurseurAdam, GUIDE_BOUTON, vuParCamera } from "./bouton";
import { Debut } from "./debut";
import { FAC, RANG } from "./papiers";
import { Carte, Compta, GUIDE_COMPTA, GUIDE_JOURNAL, GUIDE_SEUIL, hauteur, Journal, Seuil, suitLaLigne, suitLeSeuil } from "./suite";

/** LE FILM 9, « Il attend. » : le film va vite, s'arrête pour de vrai, puis reprend quand Adam a dit oui. Texte : textes/9-il-attend.md. */
export const IMAGES = F.fin;
/* La phrase du haut. L'orange est réservé aux personnes : Adam, vous. */
const PHRASES: [number, string | null][] = [[1, "Il lit la facture."], [F.retrouve, "Il retrouve la commande."], [F.compare, "Il compare les montants."], [F.arrete, "Et il s’arrête."], [F.panne, "Ce n’est pas une panne."], [F.adam, "Il attend *Adam.*"], [F.lire, "*Adam* lit d’abord."], [F.confirme, "Il confirme."], [F.reprend, "Omega reprend."],
  [F.compta, "La comptabilité attend toujours votre accord."], [F.seuil, "Pour le reste, vous fixez un seuil."], [F.dessous, "En dessous, il agit."], [F.dessus, "Au-dessus, il attend."], [F.journal, "Le journal garde qui a dit oui."], [F.vous, "Quand il s’arrête, c’est à *vous.*"], [F.logo - 9, null]];
const Phrases: React.FC = () => <Titres t={useI()} liste={PHRASES} pas={2.4} />;
/* Le guide lit, compare, range, attend, reprend : un seul trajet du début à la fin, dans les marges. */
const lire: Cle5[] = ([[100, 175], [100, 304], [264, 337], [430, 337]] as const).map(([x, y], k) => [POSE[k] - (k ? 14 : 20), POSE[k] - (k ? 9.5 : 12), x, y, 14, k === 2 ? [[100, 337]] : undefined]), pas = [116, 136.5, 144, 151.5, 159.5].map((d, k) => [d, [131, 141, 148.5, 156, 166.5][k], 680, FAC.y + RANG(k), 17] as Cle5);
const TRAJET: Cle5[] = [[0, 0, 30, 60, 14], ...lire, [POSE[3] - 3, SURE - 0.5, 714, 551, 15, [[714, 337]]], [F.retrouve - 3, F.retrouve + 8, 680, 205, 17], ...pas, ...GUIDE_BOUTON, ...GUIDE_COMPTA, ...GUIDE_SEUIL, ...GUIDE_JOURNAL, [F.logo - 12, F.logo - 1, 640, 360 - HAUTEUR, 196]];
const LeGuide: React.FC = () => { const t = useI(), g = suitLaLigne(t, suitLeSeuil(t, vuParCamera(t, trajet(t, TRAJET)))); return <Guide {...g} />; };

const Suite: React.FC = () => (useI() < F.compta - 3 ? null : <SousPhrase><Carte /><Compta /><Seuil /><Journal /></SousPhrase>);
/* La fin commune. Le curseur entre, clique sur « appel offert », ressort : la phrase tient le temps qu'on la lise. */
const CLIQUE = F.appel + 53, FERME = F.appel + 71;
const Clique: React.FC = () => { const t = useT(); if (t < F.appel + 32 || t > FERME + 6) return null; const m = main(t, [[0, 0, 850, 900], [F.appel + 33, CLIQUE - 3, 738, 379], [CLIQUE + 7, CLIQUE + 26, 930, 910]]); return <PlanI de={-1e4} a={1e6} fond="transparent"><Curseur x={m.x} y={m.y} k={0.72 - 0.06 * clic(t, CLIQUE)} /></PlanI>; };
const Fin: React.FC = () => { const t = useT(), n = t - F.appel; return <><Horloge i={(t) => (t < F.appel ? 1396 + Math.min(t - F.logo, 93.9) : 1490 + (n < 36 ? n : t < FERME ? 36 : 36 + t - FERME))}><Promesse lignes={[[["Vous", 1416.6], ["gardez", 1422]], [["la", 1429], ["main.", 1433]]]} /><Appel presse={clic(t, CLIQUE)} /></Horloge><Clique /></>; };
/** La phrase et l'objet, d'un seul bloc, au milieu de l'image. */
const Bloc: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateY(${hauteur(useI())}px)` }}>{children}</div>;
export const Attend: React.FC = () => <Clair.Provider value={true}><Loin.Provider value={RECUL}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />
  <PlanI de={0} a={F.logo}><Bloc><Bouton /><Suite /><Debut /><LeGuide /><CurseurAdam /><Phrases /></Bloc></PlanI><Fin />
</AbsoluteFill></Depart.Provider></Loin.Provider></Clair.Provider>;
