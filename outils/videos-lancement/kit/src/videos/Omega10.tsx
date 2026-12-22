import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte, E, p, suivre, useF } from "../kit/theme";
import { Aurore } from "./omega-10/Aurore";
import { Geant, Journee, Phrase, Pile } from "./omega-10/Acte1";

import { Champ, Enleve, Macro, MACRO, Travail, TRAVAIL } from "./omega-10/Acte2";

import { Banque, Fiche, GONFLE, NUIT, PAPIER, Pret } from "./omega-10/Acte3";

import { CocheVole, LOGO, MoinsDeTravail, Signature, Trou } from "./omega-10/Fin";

/** Vidéo 10 · « Du travail en moins ». 36 s. Style : référence 10 (aurore rouge puis turquoise, sérif lumineuse, verre). Voir decoupages/10.md. */
export const DUREE_10 = 1080;

/** L'aurore : une seule, continue. Seuls sa force, son flou et sa teinte changent. */
const Ciel: React.FC = () => {
  const f = useF();
  const g = suivre(f, [{ f: 0, force: 0.42, flou: 0.25, zoom: 1.12 }, { f: 29.9, force: 0.46, flou: 0.25, zoom: 1.12 }, { f: 30, force: 0.78, flou: 0.1, zoom: 1.05 }, { f: 40, force: 1, flou: 0, zoom: 1 }, { f: 134.9, force: 1, flou: 0.1, zoom: 1.1 }, { f: 135, force: 1, flou: 0.25, zoom: 1.2 }, { f: 172, force: 0.95, flou: 0.3, zoom: 1.24 }, { f: 205, force: 0.56, flou: 0.4, zoom: 1.28 }, { f: 224, force: 0.56, flou: 0.4, zoom: 1.3 }, { f: 238, force: 1, flou: 0.05, zoom: 1.12 }, { f: 330, force: 1, flou: 0.1, zoom: 1 }, { f: 420, force: 1, flou: 0.55, zoom: 1.12 }, { f: 555, force: 0.98, flou: 0.7, zoom: 1.2 }, { f: 645, force: 1, flou: 0.6, zoom: 1.1 }, { f: 872, force: 1, flou: 0.35, zoom: 1.22 }, { f: 970, force: 0.96, flou: 0.45, zoom: 1.06 }, { f: 1080, force: 1, flou: 0.6, zoom: 1 }], (x) => x);
  return <Aurore t={0.6 + (f / 30) * 0.95} teinte={p(f, 224, 13, E.doux)} force={g.force} flou={g.flou} zoom={g.zoom} />;
};

export const Omega10: React.FC = () => {
  const f = useF();
  return (
    <AvecCharte charte="ref10">
      <AbsoluteFill style={{ background: "#030203", overflow: "hidden" }}>
        {(f >= 345 && f < 420) || (f >= 653 && f < 872) || f >= 896 ? null : <Ciel />}
        {f < 30 ? <Geant /> : null}
        {f >= 30 && f < 76 ? <Phrase /> : null}
        {f >= 66 && f < 135 ? <Pile /> : null}
        {f >= 135 && f < 240 ? <Journee /> : null}
        {f >= 232 && f < 296 ? <Enleve /> : null}
        {f >= 288 && f < MACRO ? <Champ /> : null}
        {f >= MACRO && f < TRAVAIL ? <Macro /> : null}
        {f >= TRAVAIL && f < 570 ? <Travail /> : null}
        {f >= 553 && f < 656 ? <Banque /> : null}
        {f >= PAPIER - 1 && f < GONFLE ? <Pret /> : null}
        {f >= GONFLE && f < NUIT + 24 ? <><AbsoluteFill style={{ background: "#f9f8f6" }} />{f < GONFLE + 9 ? <Pret /> : null}{f < NUIT + 1 ? <Fiche /> : null}</> : null}
        {f >= NUIT ? <Trou><Ciel /></Trou> : null}
        <CocheVole />
        {f >= NUIT + 3 && f < LOGO + 1 ? <MoinsDeTravail /> : null}
        {f >= LOGO - 2 ? <Signature /> : null}
      </AbsoluteFill>
    </AvecCharte>
  );
};
