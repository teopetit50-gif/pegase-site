import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Nom, Voici } from "../extrait/ouverture";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, F, Horloge } from "./base";
import { Chaque, Faites, Lui, Payez, Retapez, Trois } from "./debut";
import { Fil, Groupe, Matin } from "./produit";

/** LE FILM « Le logiciel qui fait le travail ». Même langage que le premier film, une seule histoire : vous faites le travail de votre logiciel, puis il le fait lui-même. */
export const IMAGES = F.fin;
const POSE_LOGO = 47;
export const Travail: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Payez /><Faites /><Retapez /><Chaque /><Trois /><Lui />
  <Horloge i={(t) => { const n = t - F.voici - 9; return RETARD + (n < POSE_LOGO ? n : n < POSE_LOGO + 10 ? POSE_LOGO : n - 10); }}><Voici /><Nom /></Horloge>
  <Fil />
  <Dit de={F.rien} a={F.matin} mots={[["Vous", F.rien + 1], ["n’avez", F.rien + 5]]} cle="rien tapé." q={F.rien + 13} t={72} />
  <Matin /><Groupe />
  <Dit de={F.sien} a={F.votre} mots={[["Il", F.sien + 1], ["fait", F.sien + 3.6], ["son", F.sien + 7], ["travail.", F.sien + 10]]} cle="" q={0} t={72} vientBas />
  <Dit de={F.votre} a={F.logo} mots={[["Vous", F.votre + 1], ["faites", F.votre + 4.6]]} cle="le vôtre." q={F.votre + 12} t={72} vientBas part="recule" />
  <Horloge i={(t) => t - F.logo + 1396}><Promesse lignes={[[["Le", 1416.6], ["logiciel", 1420.6], ["qui", 1426]], [["fait", 1431], ["le", 1435.4], ["travail.", 1439]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
