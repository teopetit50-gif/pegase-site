import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Nom, Voici } from "../extrait/ouverture";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, Horloge } from "../travail/base";
import { F, Regle } from "./pieces";
import { Code, Facture, Feuille, Groupe, Lui } from "./plans";

/** LE FILM « Réglé sur vous ». Même langage que « Le logiciel qui fait le travail » : d'habitude c'est l'entreprise qui change, ici c'est le logiciel. */
export const IMAGES = F.fin;
/** L’instant où le nom, puis l’adresse, sont posés : on les tient plus longtemps que le film modèle, le temps de lire. */
const POSE_LOGO = 47, POSE_APPEL = 1524;
export const RegleSurVous: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Dit de={F.changez} a={F.vous} mots={[["Vous", F.changez - 4], ["changez", F.changez + 1], ["de", F.changez + 5]]} cle="logiciel." q={F.changez + 10} />
  <Dit de={F.vous} a={F.code} mots={[["Et", F.vous + 1], ["c’est", F.vous + 3.6], ["vous", F.vous + 7]]} cle="qui changez." q={F.vous + 14} vientBas part="recule" />
  <Code /><Feuille /><Lui />
  <Horloge i={(t) => { const n = t - F.voici - 9; return RETARD + (n < POSE_LOGO ? n : n < POSE_LOGO + 10 ? POSE_LOGO : n - 10); }}><Voici /><Nom /></Horloge>
  <Regle /><Facture /><Groupe />
  <Dit de={F.sien} a={F.logo} mots={[["Cette", F.sien + 1], ["fois,", F.sien + 3.6], ["c’est", F.sien + 9], ["lui", F.sien + 12]]} cle="qui change." q={F.sien + 18} vientBas part="recule" />
  <Horloge i={(t) => { const i = t - F.logo + 1396; return i < POSE_APPEL ? i : i < POSE_APPEL + 26 ? POSE_APPEL : i - 26; }}><Promesse lignes={[[["Réglé", 1417.6]], [["sur", 1424], ["vous.", 1428]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
