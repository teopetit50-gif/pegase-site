import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain } from "../kit/Scene";
import { AvecCharte } from "../kit/theme";
import { Basculement, Poids, Soir } from "./omega-1/1-soir";
import { Nuit } from "./omega-1/2-nuit";
import { Cle, Fin, Matin } from "./omega-1/3-matin";
import { AttendPolices, Entre, Filtres } from "./omega-1/commun";
import { Attente } from "./omega-1/Attente";
import { T } from "./omega-1/temps";

/** Vidéo 1 · Le film : une nuit dans une entreprise, de 19 h au plein jour. Repères dans omega-1/temps.ts, intentions dans decoupages/1.md. */
export const DUREE = T.fin;
export const Omega1: React.FC = () => (
  <AbsoluteFill style={{ background: "#f4f2ef" }}><AvecCharte charte="ref2"><AttendPolices><Filtres />
    <Entre de={0} a={T.papier}><Soir /></Entre>
    <Entre de={T.papier} a={T.iris + 0.5}><Poids /></Entre>
    <Entre de={T.iris} a={T.facture + 0.5}><Basculement /></Entre>
    <Entre de={T.ecran} a={T.blanc + 0.4}><Nuit /></Entre>
    <Entre de={T.blanc} a={T.ouvre + 0.5}><Cle /></Entre>
    <Entre de={T.ouvre} a={T.range}><Matin /></Entre>
    <Entre de={T.range} a={T.fin + 1}><Fin /></Entre>
    <Grain force={0.03} />
    <Attente />
  </AttendPolices></AvecCharte></AbsoluteFill>
);
