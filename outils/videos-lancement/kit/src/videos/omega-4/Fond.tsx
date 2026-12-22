import React from "react";
import { AbsoluteFill, random } from "remotion";
import { useF } from "../../kit/theme";
import { BLANC, Feu, Mer, ORANGE } from "./Mer";
/** La mer très floue derrière les cartes. Les lumières y deviennent de grands halos. pan : glissement latéral (m). */
export const Fond: React.FC<{ nuit?: number; pan?: number; h?: number; flou?: number; graine?: string; expo?: number; n?: number; feu?: number }> = ({ nuit = 0.55, pan = 0, h = 560, flou = 26, graine = "f", expo = 1, n = 26, feu = 1 }) => {
  const f = useF(), T = f / 30;
  const feux: Feu[] = Array.from({ length: n }, (_, k) => { const z = 13 + 70 * Math.pow(random(`${graine}z${k}`), 1.4); return { x: (random(`${graine}x${k}`) - 0.5) * (z * 1.3 + 14), y: 0.3, z, i: feu * (1.1 + 0.9 * random(`${graine}i${k}`)) * (1 + 0.12 * Math.sin(T * 3 + k)), c: k % 5 === 2 ? ORANGE : BLANC, r: 0.21 }; });
  return <AbsoluteFill style={{ background: "#2a2420", overflow: "hidden" }}><Mer t={T + 9} cam={{ x: pan, y: 4.6, z: 0, h, F: 2100 }} feux={feux} nuit={nuit} expo={expo} finesse={0.4} flou={flou} /></AbsoluteFill>;
};
