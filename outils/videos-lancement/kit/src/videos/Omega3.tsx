import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte, E } from "../kit/theme";
import { Entre, Filtres, lin, Polices, q, useT } from "./omega-3/base";
import { Grille, Papier3 } from "./omega-3/objets";
import { P1Bureau } from "./omega-3/P1Bureau";
import { P2Logiciel, TitreEssais } from "./omega-3/P2Essais";
import { ImageHeures, Phrase } from "./omega-3/P3Confier";
import { Formulaire, TitreRegles } from "./omega-3/P4Regles";
import { Barre, TitreDemande } from "./omega-3/P5Demande";
import { Carte6, TitreListe, TuileActrice } from "./omega-3/P6Liste";
import { Coulee, Tableau, TitreTableau } from "./omega-3/P7Tableau";
import { Matin } from "./omega-3/P8Matin";
import { Fin } from "./omega-3/P9Fin";

/** Durée en images de base 30 : 33,6 s, comme la référence. */
export const DUREE_3 = 1009;

/** Le fond : papier, puis les touches qui naissent du bouton « Activer », et celles, plus blanches, du bouton final. */
const Fond: React.FC = () => {
  const t = useT(), sort = q(t, 25.97, 26.1, E.doux);
  return (<>
    <Papier3 />
    {t > 13.35 && t < 26.12 ? <AbsoluteFill style={{ opacity: 1 - sort }}><Grille naissance={t < 14.4 ? { t: 13.385, x: 1346, y: 823, vitesse: 10500 } : undefined} ondes={[{ t: 14.02, x: 960, y: 540 }, { t: 15.22, x: 960, y: 560, force: 0.75 }, { t: 20.42, x: 330, y: 700, force: 0.4, vitesse: 2600 }, { t: 21.3, x: 1400, y: 300, force: 0.6 }]} anneaux={[{ t: 15.95, x: 1542, y: 690, vitesse: 2620, large: 105 }]} /></AbsoluteFill> : null}
    {t > 32.2 ? <Grille naissance={{ t: 32.275, x: 960, y: 684, vitesse: 13000, force: 0.25, teinte: 0 }} blanche={1} creux={0.6} /> : null}
  </>);
};
const Film: React.FC = () => {
  const t = useT(), couvre = q(t, 15.99, 16.37, lin);
  return (<>
    <Filtres /><Fond />
    <Entre a={0} b={4.935}><P1Bureau /></Entre>
    <Entre a={4.86} b={7.62}><P2Logiciel /></Entre>
    <Entre a={3.66} b={7.54}><TitreEssais /></Entre>
    <Entre a={8.7} b={11.5}><Phrase /></Entre>
    <Entre a={7.38} b={8.8}><ImageHeures /></Entre>
    <Entre a={11.04} b={13.505}><Formulaire /></Entre>
    <Entre a={11.34} b={13.93}><TitreRegles /></Entre>
    {t >= 16.22 && t < 16.46 ? <TuileActrice /> : null}
    <Entre a={13.42} b={16.46}><Barre efface={couvre} /></Entre>
    <Entre a={13.86} b={16.1}><TitreDemande /></Entre>
    <Entre a={16.0} b={22.06}><Carte6 vue={couvre} sans={t < 16.44} /></Entre>
    <Entre a={16.5} b={22.0}><TitreListe /></Entre>
    <Entre a={21.72} b={26.13}><Tableau /></Entre>
    <Entre a={21.96} b={25.8}><TitreTableau /></Entre>
    {(t >= 15.965 && t < 16.22) || (t >= 16.46 && t < 22.42) ? <TuileActrice /> : null}
    <Entre a={25.88} b={29.62}><Matin /></Entre>
    <Entre a={25.5} b={26.13}><Coulee /></Entre>
    <Entre a={29.61} b={40}><Fin /></Entre>
  </>);
};
export const Omega3: React.FC = () => (<AbsoluteFill style={{ background: "#fafaf8", overflow: "hidden" }}><AvecCharte charte="ref1"><Polices><Film /></Polices></AvecCharte></AbsoluteFill>);
