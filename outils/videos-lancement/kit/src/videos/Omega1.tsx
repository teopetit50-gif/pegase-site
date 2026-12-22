import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain } from "../kit/Scene";
import { AvecCharte } from "../kit/theme";
import { AttendPolices, Entre, Feuille, Filtres } from "./omega-1/commun";
import { Ouverture } from "./omega-1/1-ouverture";
import { Recherche } from "./omega-1/2-recherche";

/** Vidéo 1 · Le film. Calquée sur la référence 2 ; tous les repères sont en secondes (voir decoupages/1.md). */
export const DUREE = 40.2;
export const Omega1: React.FC = () => (
  <AbsoluteFill style={{ background: "#f4f2ef" }}><AvecCharte charte="ref2"><AttendPolices><Filtres />
    <Feuille />
    <Entre de={0} a={5.3}><Ouverture /></Entre>
    <Entre de={4.98} a={11.02}><Recherche /></Entre>
    <Grain force={0.03} />
  </AttendPolices></AvecCharte></AbsoluteFill>
);
