import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { PlanI, RETARD } from "../film/pieces";
import { Adresse, Signature } from "./fin";
import { Suivi } from "./guide";
import { Main, Matin } from "./matin";
import { Nuits } from "./nuits";
import { BAS, LA } from "./places";
import { F } from "./temps";
import { Texte } from "./texte";
import { Tournant } from "./tournant";

export const IMAGES = F.fin;
/** Toute la scène, en 720 × 1280, agrandie 1,5 fois : 1080 × 1920. Elle remplit la page, sans recul : la version large, elle, garde du blanc autour. */
const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: BAS }}>{children}</div>;
/** Un seul plan, du premier au dernier instant : chaque objet devient le suivant, rien n'est coupé. */
export const ErxV: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><PlanI de={0} a={F.fin + 1}>
  <Scene><Matin dessous /><Nuits /><Matin /><Signature /><Tournant /><Adresse /><Texte /><Suivi /><Main /></Scene>
</PlanI></AbsoluteFill></Depart.Provider></Clair.Provider>;
