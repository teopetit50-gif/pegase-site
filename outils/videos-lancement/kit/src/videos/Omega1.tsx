import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain } from "../kit/Scene";
import { AvecCharte } from "../kit/theme";
import { AttendPolices, Entre, Feuille, Filtres } from "./omega-1/commun";
import { Ouverture } from "./omega-1/1-ouverture";
import { Recherche } from "./omega-1/2-recherche";
import { Chute, Revelation } from "./omega-1/3-revelation";
import { Demonstration } from "./omega-1/4-demonstration";
import { Erx } from "./omega-1/5-erx";
import { Fin } from "./omega-1/6-fin";

/** Vidéo 1 · Le film. Calquée sur la référence 2 ; tous les repères sont en secondes (voir decoupages/1.md). */
export const DUREE = 40.2;
export const Omega1: React.FC = () => (
  <AbsoluteFill style={{ background: "#f4f2ef" }}><AvecCharte charte="ref2"><AttendPolices><Filtres />
    <Feuille />
    <Entre de={0} a={5.3}><Ouverture /></Entre>
    <Entre de={4.98} a={11.3}><Recherche /></Entre>
    <Entre de={10.98} a={24.7}><Revelation /></Entre>
    <Entre de={10.98} a={11.3}><Chute /></Entre>
    <Entre de={14.35} a={24.7}><Demonstration /></Entre>
    <Entre de={23.9} a={35.2}><Erx /></Entre>
    <Entre de={34.9} a={41}><Fin /></Entre>
    <Grain force={0.03} />
  </AttendPolices></AvecCharte></AbsoluteFill>
);
