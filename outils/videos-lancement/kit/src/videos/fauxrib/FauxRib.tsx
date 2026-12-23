import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { RETARD } from "../film/pieces";
import { F } from "./base";
import { Plans } from "./plans";

/** FILM 6, « CE N'EST PAS VOTRE FOURNISSEUR » : deux factures pareilles, une seule est vraie. */
export const IMAGES_FAUXRIB = F.fin;
export const FauxRib: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}><Plans /></AbsoluteFill></Depart.Provider></Clair.Provider>;
