import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte } from "../kit/theme";
import { Fond } from "./omega-2/Trame";
import { P1Nombre } from "./omega-2/P1Nombre";
import { P2Pilule } from "./omega-2/P2Pilule";
import { P3Barre } from "./omega-2/P3Barre";
import { P4Cascade } from "./omega-2/P4Cascade";
import { P5Roue } from "./omega-2/P5Roue";
import { P6Tuile } from "./omega-2/P6Tuile";
import { P7Logiciel } from "./omega-2/P7Logiciel";
import { Demonstration } from "./omega-2/Demonstration";
import { P15Reseau } from "./omega-2/P15Reseau";
import { P16Fin } from "./omega-2/P16Fin";
import { Souris } from "./omega-2/Souris";

/** Vidéo 2 : « Tout au même endroit ». Chaque plan se règle en secondes absolues ; le découpage est dans decoupages/2.md. */
export const DUREE2 = 36.6;
export const Omega2: React.FC = () => (
  <AvecCharte charte="ref3"><AbsoluteFill style={{ background: "#8ea2b8", overflow: "hidden" }}>
    <Fond /><P1Nombre /><P2Pilule /><P3Barre /><P4Cascade /><P5Roue /><P6Tuile /><P7Logiciel /><Demonstration /><P15Reseau /><P16Fin /><Souris />
  </AbsoluteFill></AvecCharte>
);
