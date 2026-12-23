import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge } from "../travail/base";
import { Fiche } from "./fiche";
import { Mur, Omega, Personne, Previent, Recues, Retour, Rythme, Trou } from "./mur";
import { F, TENUE } from "./temps";

/** LE FILM 4, « Il en manque un ». Un client ne commande plus : le spectateur le rate, le logiciel aussi, Omega non. Texte : decoupages/4-v5-texte.md. */
export const IMAGES = F.fin;
const LUE = 1532;
export const Silence: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Mur /><Previent /><Recues /><Personne /><Omega /><Rythme /><Trou /><Fiche /><Retour />
  <Horloge i={(t) => { const n = t - F.logo + 1396; return n < LUE ? n : n < LUE + TENUE ? LUE : n - TENUE; }}><Promesse lignes={[[["remarque", 1416.6], ["ce qui", 1420.6]], [["n’arrive", 1430], ["plus.", 1435]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
