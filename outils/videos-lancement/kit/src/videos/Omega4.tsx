import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte, E, mix, p, useF } from "../kit/theme";
import { Client } from "./omega-4/Client";
import { Facture } from "./omega-4/Facture";
import { Fin } from "./omega-4/Fin";
import { Fond } from "./omega-4/Fond";
import { Large } from "./omega-4/Large";
import { Marge } from "./omega-4/Marge";
import { Reponse } from "./omega-4/Reponse";
/** Vidéo 4 : « Il comprend votre entreprise ». 1 260 images en base 30, un temps = 18 images. Chaque plan lit l'image globale. */
export const DUREE4 = 1260;
export const Omega4: React.FC = () => { const f = useF(); const vu = (a: number, b: number) => f >= a && f < b;
  return <AvecCharte charte="ref4"><AbsoluteFill style={{ background: "#1c1816" }}>
    {vu(0, 416) ? <Large /> : null}
    {vu(366, 566) ? <Client /> : null}
    {vu(566, 577) ? <Fond nuit={0.12} pan={(f - 540) * 0.012 + p(f, 562, 15, E.sortie) * 7} graine="c" h={520} flou={mix(24, 30, p(f, 562, 15, E.sortie))} /> : null}
    {vu(566, 706) ? <Facture partie="fond" /> : null}
    {vu(566, 580) ? <Client sansFond /> : null}
    {vu(566, 706) ? <Facture partie="feuilles" /> : null}
    {vu(688, 854) ? <Marge /> : null}
    {vu(1082, DUREE4) ? <Fin /> : null}
    {vu(850, 1101) ? <Reponse /> : null}
  </AbsoluteFill></AvecCharte>; };
