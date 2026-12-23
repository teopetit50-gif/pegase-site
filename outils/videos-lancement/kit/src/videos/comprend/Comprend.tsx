import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Nom, Voici } from "../extrait/ouverture";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, Horloge } from "../travail/base";
import { Cherchez, Ecrit, Outils, Reponse } from "./probleme";
import { Demande, Fiche } from "./produit";
import { F, TENUE } from "./temps";

/** LE FILM 4, « Il comprend votre entreprise ». La question d'une cliente, à 9 h 04 : tout ce qu'il faut ouvrir pour lui répondre, puis un logiciel qui a déjà tout lu. */
export const IMAGES = F.fin;
const POSE_LOGO = 47, LUE = 1532;
export const Comprend: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Ecrit /><Cherchez /><Outils />
  <Dit de={F.attend} a={F.lu} mots={[["À", F.attend + 1], ["9 h 26,", F.attend + 4]]} cle="elle attend encore." q={F.attend + 12} />
  <Dit de={F.lu} a={F.voici} mots={[["Et", F.lu + 1], ["si", F.lu + 3.6], ["votre", F.lu + 6.4], ["logiciel", F.lu + 10]]} cle="avait tout lu ?" q={F.lu + 18} t={64} vientBas part="recule" />
  <Horloge i={(t) => { const n = t - F.voici - 9; return RETARD + (n < POSE_LOGO ? n : n < POSE_LOGO + 10 ? POSE_LOGO : n - 10); }}><Voici /><Nom /></Horloge>
  <Fiche /><Demande /><Reponse />
  <Dit de={F.chaque} a={F.logo} mots={[["Il", F.chaque + 1], ["comprend", F.chaque + 3.4], ["chaque", F.chaque + 7], ["client,", F.chaque + 10.4]]} cle="dans chaque société." q={F.chaque + 17} t={58} vientBas part="recule" />
  <Horloge i={(t) => { const n = t - F.logo + 1396; return n < LUE ? n : n < LUE + TENUE ? LUE : n - TENUE; }}><Promesse lignes={[[["Il", 1416.6], ["comprend", 1420.6]], [["votre", 1430], ["entreprise.", 1435]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
