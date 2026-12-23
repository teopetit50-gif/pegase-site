import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, Horloge } from "../travail/base";
import { F } from "./base";
import { Arrive, Pile, Roue, Suite } from "./debut";
import { Facture, Paiement } from "./produit";
import { Tournant } from "./tournant";

export const IMAGES = F.fin;
/** L'adresse reste posée jusqu'à la dernière image : l'horloge du dernier plan s'arrête avant son effacement. */
export const Erx: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Arrive /><Suite /><Roue /><Pile /><Tournant /><Facture /><Paiement />
  <Dit de={F.clic} a={F.logo} mots={[["Vous", F.clic + 1], ["avez", F.clic + 4.4], ["cliqué", F.clic + 8]]} cle="une fois." q={F.clic + 16} t={70} />
  <Horloge i={(t) => Math.min(1533, t - F.logo + 1396)}><Promesse lignes={[[["Un", 1416.6], ["ERP", 1420], ["range.", 1424]], [["Un", 1431], ["ERX", 1434.6], ["exécute.", 1439]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
