import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte, E, ms, p, useF } from "../kit/theme";
import { CoupeEnVitesse } from "../kit/Transitions";
import { Attente } from "./omega-4/Attente";
import { Client } from "./omega-4/Client";
import { Facture, traitFacture } from "./omega-4/Facture";
import { Fin } from "./omega-4/Fin";
import { Fond } from "./omega-4/Fond";
import { Large } from "./omega-4/Large";
import { COUPE2, Marge } from "./omega-4/Marge";
import { Reponse } from "./omega-4/Reponse";
/** Vidéo 4 : « Il comprend votre entreprise ». 1 260 images en base 30, un temps = 18 images. Chaque plan lit l'image globale. */
export const DUREE4 = 1260;
/** Coupe dans l’élan entre la fiche et la facture. */
const COUPE1 = 576;
export const Omega4: React.FC = () => { const f = useF(), pousse = 1 + 0.16 * p(f, COUPE2 - ms(300), ms(300), E.chute), tr = traitFacture(Math.min(f, COUPE2)), axe = `${(tr.x0 + tr.x1) / 2}px ${tr.y}px`; const vu = (a: number, b: number) => f >= a && f < b;
  return <AvecCharte charte="ref4"><AbsoluteFill style={{ background: "#f0c9b2" }}>
    <Attente />
    {vu(0, 416) ? <Large /> : null}
    {/* fiche → facture : les cartes filent, coupe au pic de vitesse. Les fonds restent dehors : rien ne découvre leurs bords. */}
    {vu(505, COUPE1) ? <Fond nuit={0} pan={(f - 540) * 0.012 - 8 * p(f, COUPE1 - ms(230), ms(230), (x) => x ** 3)} graine="c" h={520} flou={24} /> : null}
    {/* facture → marge : poussée sur le trait orange, coupe au pic, le trait est l'horizon */}
    {vu(COUPE1, COUPE2) ? <AbsoluteFill style={{ transform: `scale(${pousse})`, transformOrigin: axe }}><Facture partie="fond" /></AbsoluteFill> : null}
    {vu(366, COUPE2) ? <AbsoluteFill style={{ transform: `scale(${pousse})`, transformOrigin: axe }}><CoupeEnVitesse coupe={COUPE1} sens="gauche" elan={600} avant={<Client />} apres={<Facture partie="feuilles" />} /></AbsoluteFill> : null}
    {vu(692, 854) ? <Marge /> : null}
    {vu(1082, DUREE4) ? <Fin /> : null}
    {vu(844, 1101) ? <Reponse /> : null}
  </AbsoluteFill></AvecCharte>; };
