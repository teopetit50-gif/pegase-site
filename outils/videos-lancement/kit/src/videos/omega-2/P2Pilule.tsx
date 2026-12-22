import React from "react";
import { E, mix } from "../../kit/theme";
import { cles, entre, Flou, Frappe, lin, q, useT } from "./outils";
import { MiniFenetre } from "./Fenetres";

/** 2,7 → 5,05 s. « Et vous passez vos journées / de l'un [fenêtres] à l'autre. » La pilule s'étire et devient la barre de recherche. */
const glisse = (t: number) => cles(t, [[3.66, 0.4], [4.2, 1.02], [4.27, 1.06], [4.42, 2.02], [4.55, 2.06], [4.68, 3.02], [4.76, 3.06], [4.94, 4.2]], E.recul);
export const Pellicule: React.FC<{ h: number }> = ({ h }) => {
  const t = useT(), g = glisse(t), v = Math.abs(glisse(t + 1 / 120) - glisse(t - 1 / 120)), s = 0.36, pas = 320 * s + 6;
  return (<Flou sx={v * pas * 0.5} sy={0} style={{ position: "absolute", inset: 0 }}>
    {Array.from({ length: 9 }).map((_, i) => <React.Fragment key={i}>
      <div style={{ position: "absolute", left: (i - g) * pas - 46, top: h / 2 - 235 * s * 0.5 - 4, width: 320 * s, height: 235 * s }}><MiniFenetre n={[5, 2, 4, 0, 6, 1, 10, 7, 3][i]} ombre={false} style={{ transform: `scale(${s})`, transformOrigin: "0 0" }} /></div>
      <div style={{ position: "absolute", left: (i - g) * pas - 46, top: h / 2 + 235 * s * 0.5 + 2, width: 320 * s, height: 235 * s }}><MiniFenetre n={[10, 9, 2, 11, 3, 6, 8, 2, 1][i]} ombre={false} style={{ transform: `scale(${s})`, transformOrigin: "0 0" }} /></div>
    </React.Fragment>)}
  </Flou>);
};
export const LP = 341, HP = 122;
export const P2Pilule: React.FC = () => {
  const t = useT(); if (!entre(t, 2.55, 5.12)) return null;
  const so = q(t, 4.86, 5.11, E.doux), w = LP * q(t, 3.62, 3.92), s = 1 + 0.022 * q(t, 2.7, 4.9, lin);
  return (<div style={{ position: "absolute", inset: 0, opacity: 1 - so, transform: `scale(${s * mix(1, 0.93, so)})`, filter: so > 0.02 ? `blur(${so * 15}px)` : undefined, transformOrigin: "50% 45%" }}>
    <Frappe taille={84} style={{ position: "absolute", left: 0, right: 0, top: 360, textShadow: "0 4px 22px rgba(24,40,64,.18)" }} lignes={[
      [{ t: "Et", de: 2.56 }, { t: "vous", de: 2.68 }, { t: "passez", de: 2.8 }, { t: "vos", de: 2.94 }, { t: "journées", de: 3.06 }],
      [{ t: "de", de: 3.34 }, { t: "l'un", de: 3.44 }, { el: <span style={{ display: "inline-block", width: LP, height: 90, position: "relative" }}><span style={{ position: "absolute", left: (LP - w) / 2, top: -16, width: w, height: HP, borderRadius: HP / 2, overflow: "hidden", border: "6px solid #fff", boxSizing: "border-box", background: "#eceef2", boxShadow: "0 14px 34px rgba(20,34,54,.26)", opacity: t > 4.98 || t < 3.63 ? 0 : 1, display: "block" }}><Pellicule h={HP - 12} /></span></span>, de: 3.66 }, { t: "à", de: 3.88 }, { t: "l'autre.", de: 3.98 }],
    ]} />
  </div>);
};
