import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/attend-v/boites.json";
import { Boite } from "../../kit/omega";

/* Les vrais composants de la page d'accueil, ouverts dans une largeur de téléphone : outils/vertical/ecrans-film-9.cjs. Même usage que Vue et Morceau de kit/omega.tsx. */
export const BV = boites as Record<string, Boite>;
export const VueV: React.FC<{ nom: string; o?: number; style?: React.CSSProperties }> = ({ nom, o = 1, style }) => { const b = BV[nom]; return o <= 0 ? null : <Img src={staticFile(`ecrans/attend-v/${nom}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, opacity: o, ...style }} />; };
