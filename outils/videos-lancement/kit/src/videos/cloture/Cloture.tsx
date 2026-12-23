import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Nom, Voici } from "../extrait/ouverture";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, Horloge } from "../travail/base";
import { F } from "./base";
import { Banque, Recule } from "./probleme";
import { Facture, Sait } from "./produit";

/** FILM 6, « LA CLÔTURE » : une facture qu'on cherche le dernier jour ; la même, classée le jour où elle arrive. */
export const IMAGES_CLOTURE = F.fin;
const POSE_LOGO = 47;
export const Cloture: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Dit de={F.mois} a={F.banque} mots={[["Le", 1], ["mois", 3.6], ["est", 7], ["fini,", 9.6]]} cle="pas vos comptes." q={21} />
  <Banque /><Recule />
  <Horloge i={(t) => { const n = t - F.voici - 9; return RETARD + (n < POSE_LOGO ? n : n < POSE_LOGO + 10 ? POSE_LOGO : n - 10); }}><Voici /><Nom /></Horloge>
  <Facture />
  <Dit de={F.rien} a={F.sait} mots={[["Le", F.rien + 1], ["30,", F.rien + 3.6], ["vous", F.rien + 8], ["n’avez", F.rien + 11]]} cle="rien à rattraper." q={F.rien + 18} />
  <Sait />
  <Dit de={F.aussi} a={F.logo} mots={[["Le", F.aussi + 1], ["mois", F.aussi + 3.6], ["est", F.aussi + 7], ["fini,", F.aussi + 9.6]]} cle="vos comptes aussi." q={F.aussi + 18} part="recule" />
  <Horloge i={(t) => t - F.logo + 1396}><Promesse lignes={[[["Le", 1416.6], ["logiciel", 1420.6], ["qui", 1426]], [["fait", 1431], ["le", 1435.4], ["travail.", 1439]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
