import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge } from "../travail/base";
import { Nuits } from "./nuits";
import { Matin, Soir } from "./produit";
import { F } from "./temps";
import { Tournant } from "./tournant";

export const IMAGES = F.fin;
/** L'adresse reste posée jusqu'à la dernière image : l'horloge du dernier plan s'arrête avant son effacement. */
export const Erx: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Nuits /><Matin /><Soir /><Tournant />
  <Horloge i={(t) => Math.min(1533, t - F.appel + 1490)}><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
