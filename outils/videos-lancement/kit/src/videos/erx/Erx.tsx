import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { PlanI, RETARD } from "../film/pieces";
import { Adresse, Signature } from "./fin";
import { Suivi } from "./guide";
import { ECH } from "./heure";
import { Main, Matin } from "./matin";
import { Nuits } from "./nuits";
import { F } from "./temps";
import { Texte } from "./texte";
import { Tournant } from "./tournant";

export const IMAGES = F.fin;
/** Toute la scène, dans du blanc : une fenêtre entière fait les deux tiers de la largeur, rien ne touche le bord (REGLES § 0, « Pas trop près »).
    La minuscule rotation cale les lettres, comme dans `Plan` : sans lui, un texte posé saute d'une fraction de pixel dès qu'un curseur entre. */
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "640px 360px", transform: `scale(${ECH}) rotate(-0.04deg)` }}>{children}</div>;
/** Un seul plan, du premier au dernier instant : chaque objet devient le suivant, rien n'est coupé. */
export const Erx: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><PlanI de={0} a={F.fin + 1}>
  <Scene><Nuits /><Matin /><Signature /><Tournant /><Adresse /><Texte /><Suivi /><Main /></Scene>
</PlanI></AbsoluteFill></Depart.Provider></Clair.Provider>;
