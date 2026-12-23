import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Nom, Voici } from "../extrait/ouverture";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, Horloge } from "../travail/base";
import { G } from "./base";
import { Cherche, Collegue, Crois, Pose, Si } from "./debut";
import { Combien, Demande, Reponse, Solde } from "./produit";

/** FILM 7, « DEMANDEZ. » : une question du matin. Aujourd'hui quelqu'un s'arrête et cherche ; ici le logiciel répond, avec l'écran qui le prouve. Découpage : decoupages/7.md. */
export const IMAGES = G.fin;
/** Une image par plan, pour la planche. */
export const PLANS = [40, 124, 160, 206, 256, 306, 400, 462, 552, 606, 692, 768, 882, 960, 1040, 1112, 1188, 1252, 1346, 1416];
const POSE_LOGO = 47;
/** L'adresse reste lisible 0,8 s de plus que dans le film modèle. */
const TIENT = 24;
export const Demandez: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Pose /><Collegue /><Cherche /><Crois /><Si />
  <Horloge i={(t) => { const n = t - G.voici - 9; return RETARD + (n < POSE_LOGO ? n : n < POSE_LOGO + 10 ? POSE_LOGO : n - 10); }}><Voici /><Nom /></Horloge>
  <Demande /><Reponse /><Combien /><Solde />
  <Dit de={G.arrete} a={G.logo} mots={[["Et", G.arrete + 1], ["personne", G.arrete + 4], ["ne", G.arrete + 8.4], ["s’est", G.arrete + 11]]} cle="arrêté." q={G.arrete + 17} t={66} part="recule" />
  <Horloge i={(t) => { const n = t - G.logo + 1396; return n < 1532 ? n : Math.max(1532, n - TIENT); }}><Promesse lignes={[[["Demandez.", 1417]], [["Il", 1429], ["répond.", 1433]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
