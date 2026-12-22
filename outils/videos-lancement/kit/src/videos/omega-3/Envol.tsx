import React from "react";
import { useF } from "../../kit/theme";
import { cadreMur, MUR } from "./Bureau";
import { im, lin, q, T } from "./temps";
import { Suite } from "./Travail";

/**
 * Les feuilles se soulèvent de la pile (decor/feuilles.py). Même caméra que le mur : la suite couvre le haut de son image.
 * À T.couvre la facture est droite, de face, à la taille exacte de la carte qui attend dessous : on passe de l'une à l'autre en 100 ms, sans que rien ne bouge.
 */
export const ENVOL = 48;
export const Envol: React.FC = () => {
  const f = useF(), c = cadreMur(f);
  return <div style={{ opacity: 1 - q(f, T.couvre, T.couvre + 0.1, lin) }}><Suite nom="envol" de={im(T.envol)} n={ENVOL} tenue style={{ left: 960 - c.x * c.s, top: 540 - c.y * c.s, width: MUR.w * c.s, height: MUR.w * c.s * 0.5625 }} /></div>;
};
