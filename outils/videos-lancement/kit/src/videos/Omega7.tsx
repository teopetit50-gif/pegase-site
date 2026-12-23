import React from "react";
import { AbsoluteFill } from "remotion";
import { Colonne } from "./omega-7/Colonne";
import { Demande } from "./omega-7/Demande";
import { Dossier } from "./omega-7/Dossier";
import { Fin } from "./omega-7/Fin";
import { DUREE, FOND, Horloge } from "./omega-7/base";
import { Suite } from "./omega-7/Reponse";

/** FILM 7, « Demandez. » : copie plan par plan de la vidéo `perplexity`. Découpage : decoupages/7.md. */
export const DUREE_7 = DUREE;
export const Omega7: React.FC<{ planche?: number[] }> = ({ planche }) => (
  <AbsoluteFill style={{ background: FOND }}><Horloge planche={planche}><Demande /><Suite /><Dossier /><Colonne /><Fin /></Horloge></AbsoluteFill>
);
/** Les instants de la planche, en secondes de l'exemple ; le dernier est à nous. */
export const PLANCHE_7 = [1.75, 2.75, 3.75, 4.5, 6, 7, 11.75, 13, 15.5, 17.25, 19.5, 22.5, 26.25, 27.75, 28.9, 30.5, 31.75, 77.6, 79.25, 81, 82.6, 84.3, 85.6, 86.5, 88.5, 89.75, 90.5, 91.5, 94.5];
