import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Nom, Voici } from "../extrait/ouverture";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, Horloge } from "../travail/base";
import { F } from "./base";
import { Additionnez, Demandez, Dirigez, Outils, Question } from "./debut";
import { Groupe, Reponse } from "./produit";

/** LE FILM « Tout au même endroit » : une question simple, une journée pour y répondre ; puis la même question, et la réponse à l'écran. */
export const IMAGES = F.fin;
const POSE_LOGO = 47;
export const Endroit: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Dirigez /><Question /><Demandez /><Outils /><Additionnez />
  <Dit de={F.mois} a={F.meme} mots={[["Et", F.mois - 2], ["le", F.mois + 0.4], ["mois", F.mois + 3], ["prochain,", F.mois + 6]]} cle="tout recommence." q={F.mois + 15} t={66} vientBas />
  <Dit de={F.meme} a={F.voici} mots={[["Et", F.meme - 2], ["si", F.meme + 0.4], ["tout", F.meme + 3.2], ["était", F.meme + 7]]} cle="au même endroit ?" q={F.meme + 15} t={66} vientBas part="recule" />
  <Horloge i={(t) => { if (t < F.voici) return -1e4; const n = t - F.voici - 6.5; return RETARD + (n < POSE_LOGO ? n : n < POSE_LOGO + 10.5 ? POSE_LOGO : n - 10.5); }}><Voici /><Nom /></Horloge>
  <Groupe /><Reponse />
  <Dit de={F.personne} a={F.logo} mots={[["Vous", F.personne - 2], ["n’avez", F.personne + 1.4], ["dérangé", F.personne + 5]]} cle="personne." q={F.personne + 15} t={66} part="recule" />
  <Horloge i={(t) => t - F.logo + 1396}><Promesse /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
