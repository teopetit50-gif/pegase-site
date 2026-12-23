import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { PlanI, RETARD } from "../film/pieces";
import { Adresse, Signature } from "./fin";
import { Suivi } from "./guide";
import { Main, Matin } from "./matin";
import { Nuits } from "./nuits";
import { F } from "./temps";
import { Texte } from "./texte";
import { Tournant } from "./tournant";

export const IMAGES = F.fin;
/** Un seul plan, du premier au dernier instant : chaque objet devient le suivant, rien n'est coupé. */
export const Erx: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}><PlanI de={0} a={F.fin + 1}>
  <Nuits /><Matin /><Signature /><Tournant /><Adresse /><Texte /><Suivi /><Main />
</PlanI></AbsoluteFill></Depart.Provider></Clair.Provider>;
