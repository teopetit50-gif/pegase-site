import React from "react";
import { Frappe, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Forme, M, useI } from "../film/pieces";
import { glisse } from "../travail/base";
import { arrive, BLOC, borne, F } from "./base";
import { LA, MX } from "./places";

/* ── « Un ERP range. » : le P tourne et devient un X. « Un ERX exécute. » Le bloc orange devient ensuite le logo. ── */
const C = 78, UN = 2.534 * C, LETTRE = 0.61 * C, VIDE = 0.2 * C, RANGE = 2.553 * C, TB = 48.5, LB = 3.615 * TB + 60, HB = 68, GAP = 19;
const X1 = MX - (UN + LETTRE + VIDE + RANGE) / 2, X2 = MX - (UN + LETTRE + GAP + LB) / 2, XB = X2 + UN + LETTRE + GAP + LB / 2;
/** La signature, en haut : son milieu et son échelle. */
export const HAUT_Y = 214, HAUT_S = 1.1, LOGO_S = 1.3, LOGO_Y = 560;
/** Le logo posé : le rond, puis le nom. */
const NOM = 3.298 * 86, GL = MX - (105 + 29 + NOM) / 2, XL = GL + 52.5;
const ligne: React.CSSProperties = { position: "absolute", left: 0, top: 360, fontSize: C, ...TITRE, lineHeight: 1.2, color: "#111214" };
export const Tournant: React.FC = () => {
  const t = useI(), A = F.erp + 6; if (t < A) return null;
  const R = F.erx, g = glisse(t, R), x = X1 + (X2 - X1) * g, e = arrive(t, R + 11, 9), L1 = F.logo, m = glisse(t, L1), n = glisse(t, L1 + 21), part = borne((t - L1) / 6), signe = arrive(t, L1 + 11, 8), xb = XB + (MX - XB) * m + (XL - MX) * n;
  const roule = (de: number, h = 1.2) => ({ display: "inline-block", transform: `translateY(${de * h}em)` });
  const masque = t < R ? undefined : "inset(0 -20px 0 -6px)";
  // En haut de la page tant que la liste travaille dessous. Puis le bloc vient au milieu, devient le logo, et le logo laisse la place à l'adresse.
  const w = glisse(t, F.appel - 3), ech = (HAUT_S + (LOGO_S - HAUT_S) * m) * (1 - 0.25 * w), cy = HAUT_Y + (LOGO_Y - HAUT_Y) * m - 90 * w;
  return <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: 720, transformOrigin: `${MX}px 360px`, transform: `translateY(${cy - 360}px) scale(${ech})` }}>
    {part < 1 && <div style={{ position: "absolute", inset: 0, opacity: 1 - part, transform: `translateX(${-34 * part * part}px)` }}>
      <div style={{ ...ligne, transform: `translate(${x}px,-50%)` }}><M de={A + 1} dy={32}>Un</M>{" "}<M de={A + 4.6} dy={32}>ER</M></div>
      <div style={{ ...ligne, height: 1.2 * C, clipPath: masque, transform: `translate(${x + UN}px,-50%)` }}><M de={A + 4.6} dy={32}><span style={roule(-g)}>P</span></M>{t >= R && <span style={{ position: "absolute", left: 0, top: 0, color: "#ef6a28", ...roule(1 - g) }}>X</span>}</div>
      <div style={{ ...ligne, height: 1.2 * C, clipPath: masque, transform: `translate(${x + UN + LETTRE + VIDE}px,-50%)` }}><M de={A + 11} dy={32}><span style={roule(-g)}>range.</span></M></div></div>}
    {t > R + 10 && <div style={{ position: "absolute", inset: 0, opacity: borne((t - R - 10.6) / 1.8), transformOrigin: `${XB - LB / 2}px 360px`, transform: `translateX(${(1 - e) * 30}px) scale(${0.84 + 0.16 * e})` }}>
      <Forme x={xb} y={360} l={LB + (105 - LB) * m} h={HB + (105 - HB) * m} r={10 + 42.5 * m} fond={BLOC} />
      {part < 1 && <div style={{ position: "absolute", left: 0, top: 360, fontSize: TB, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#fffaf0", opacity: 1 - borne((t - L1) / 4), transform: `translate(${xb}px,0) translate(-50%,-51%)` }}>exécute.</div>}
      {t > L1 + 10 && <div style={{ position: "absolute", left: 0, top: 0, opacity: borne((t - L1 - 10.6) / 3), transform: `translate(${xb - 52.5}px,307.5px) scale(${0.7 + 0.3 * signe})`, transformOrigin: "52.5px 52.5px" }}><Rond r={52.5} signe="#fff" fond="transparent" /></div>}</div>}
    {t > L1 + 26 && <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${xb + 58}px)` }}><div style={{ position: "absolute", left: 0, top: 360, transform: `translate(${GL + 134}px,calc(-50% + 3px))` }}><Frappe texte="Omega" de={L1 + 30 - 258} pas={2.1} style={{ fontSize: 86, fontWeight: 600, letterSpacing: "-.025em", lineHeight: 1, color: "#111214" }} /></div></div>}
  </div>;
};
