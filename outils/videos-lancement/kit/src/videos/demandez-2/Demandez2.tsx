import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge } from "../travail/base";
import { Calcul, Encore, Lundi, Marque, Meme, Oui } from "./apres";
import { Crois, Lettres, Pose, Quelquun } from "./avant";
import { J } from "./base";

/** FILM 7, deuxième version : la même question, posée à quelqu'un puis à Omega. */
export const IMAGES = J.fin;
/** L'adresse reste lisible 0,8 s de plus que dans le film modèle. */
const TIENT = 24;
export const Demandez2: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Pose /><Lettres /><Quelquun /><Crois /><Meme /><Encore /><Oui /><Calcul /><Lundi /><Marque />
  <Horloge i={(t) => { const n = t - J.appel + 1490; return n < 1532 ? n : Math.max(1532, n - TIENT); }}><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
