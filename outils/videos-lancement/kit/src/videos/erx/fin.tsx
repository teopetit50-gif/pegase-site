import React from "react";
import { Curseur, O } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { clic, glisse, main, monte, vient, voyage } from "../travail/base";
import { arrive, borne } from "./base";
import { AUTOUR, DEDANS, IMMEUBLE, VOISINE } from "./facade";
import { Soir } from "./matin";
import { case_, Douze, EP, Tiroir } from "./pile";
import { Loupe } from "./petits";
import { FENTE, rectDe, TIROIR } from "./places";
import { F, CLIC2, TOMBE2, VAGUE } from "./temps";

/* ── LA SIGNATURE, sur les douze mêmes factures. « Un ERP range. » : le logiciel gris. « Un ERX exécute. » : elles sont lues. Puis tout rentre dans le nom. ── */
export const Signature: React.FC = () => {
  const t = useI(); if (t <= F.soir + 21 || t > F.appel) return null;
  const p = glisse(t, F.erp - 2), n = TOMBE2.filter((d) => t > d + 7).length, part = -6.2 * monte(t, F.erx + 13);
  return <>
    {p < 1 && <Loupe r={rectDe(p, AUTOUR, TIROIR)} trait={borne(p * 9)}><Soir v={voyage(p, IMMEUBLE, DEDANS(VOISINE))} tiroir={[VOISINE, borne((p - 0.45) / 0.3)]} /></Loupe>}
    {p >= 1 && t < F.erx + 14 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${part}px)` }}><Tiroir n={n} titre={1 - borne((t - F.erx + 10) / 5)} /></div>}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: t < F.erx ? FENTE : undefined }}>
      <Douze lues={VAGUE} nom={(k) => borne((t - TOMBE2[k] - 9) / 4) * (1 - borne((t - F.logo + 4) / 4))} ou={(k) => { if (t < TOMBE2[k]) return null; const [x, y] = case_(k), q = glisse(t, F.logo - 2 + (k % 6) * 0.8); return q >= 1 ? null : { x: x + (640 - x) * q, y: y - 1.75 * vient(t, TOMBE2[k]) + (360 - y) * q, s: EP * Math.pow(0.1, q) }; }} /></div>
  </>;
};
/** L'adresse, sous le logo. Le curseur clique sur le rendez-vous. */
export const Adresse: React.FC = () => {
  const t = useI(), D = F.appel; if (t < D) return null;
  const m = main(t, [[0, 0, 1120, 900], [D + 12, CLIC2 - 3, 745, 452], [CLIC2 + 6, CLIC2 + 23, 800, 540]]), a = arrive(t, CLIC2 + 1, 14);
  return <>
    <div style={{ position: "absolute", left: 0, width: 1280, top: 370, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 15, fontSize: 58, ...TITRE, fontWeight: 500, color: "#111214" }}><span style={{ display: "flex", gap: 10 }}><M de={D + 5} dy={24}>Réservez</M><M de={D + 9} dy={24}>votre</M></span><span style={{ display: "inline-block", transform: `scale(${1 - 0.045 * clic(t, CLIC2)})` }}><Cle de={D + 12} t={58}>appel offert</Cle></span><span style={{ display: "flex", gap: 10 }}><M de={D + 18} dy={24}>sur</M><M de={D + 21} dy={24}>omegaai.fr.</M></span></div>
    {t > CLIC2 + 1 && a < 1 && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><circle cx={745} cy={452} r={12 + 70 * a} fill="none" stroke={O} strokeWidth={4 * (1 - a) + 0.5} opacity={1 - a} /></svg>}
    {t > D + 13 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, CLIC2)} />}
  </>;
};
