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
import { chute } from "./ou";
import { BAS, FENTE, LA, MX, rectDe, TIROIR } from "./places";
import { LOGO_Y } from "./tournant";
import { COLS, F, CLIC2, TOMBE2, VAGUE } from "./temps";

/* ── LA SIGNATURE, sur les douze mêmes factures. « Un ERP range. » : le logiciel gris. « Un ERX exécute. » : elles sont lues. Puis tout rentre dans le nom. ── */
export const Signature: React.FC = () => {
  const t = useI(); if (t <= F.soir + 21 || t > F.appel) return null;
  const p = glisse(t, F.erp - 2), n = TOMBE2.filter((d) => t > d + 7).length, part = -8.9 * monte(t, F.erx + 13);
  return <>
    {p < 1 && <Loupe r={rectDe(p, AUTOUR, TIROIR)} trait={borne(p * 9)}><Soir v={voyage(p, IMMEUBLE, DEDANS(VOISINE))} tiroir={[VOISINE, borne((p - 0.45) / 0.3)]} /></Loupe>}
    {p >= 1 && t < F.erx + 14 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${part}px)` }}><Tiroir n={n} titre={1 - borne((t - F.erx + 10) / 5)} /></div>}
    <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: BAS, clipPath: t < F.erx ? FENTE : undefined }}>
      <Douze lues={VAGUE} nom={(k) => borne((t - TOMBE2[k] - 9) / 4) * (1 - borne((t - F.logo + 4) / 4))} ou={(k) => { if (t < TOMBE2[k]) return null; const [x, y] = case_(k), q = glisse(t, F.logo - 2 + (k % COLS) * 1.2); return q >= 1 ? null : { x: x + (MX - x) * q, y: y - chute(y) * vient(t, TOMBE2[k]) + (LOGO_Y - y) * q, s: EP * Math.pow(0.1, q) }; }} /></div>
  </>;
};
/** L'adresse, sous le logo, sur trois lignes. Le curseur entre par la droite, clique au bout du bloc et ressort du même côté : il ne passe jamais sur l'adresse. */
export const Adresse: React.FC = () => {
  const t = useI(), D = F.appel; if (t < D) return null;
  const X = MX + 136, Y = 710, m = main(t, [[0, 0, 880, 920], [D + 12, CLIC2 - 3, X, Y], [CLIC2 + 6, CLIC2 + 23, X + 136, Y + 62]]), a = arrive(t, CLIC2 + 1, 14);
  const rang = (y: number): React.CSSProperties => ({ position: "absolute", left: 0, width: LA, top: y - 60, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 11, fontSize: 58, ...TITRE, fontWeight: 500, color: "#111214" });
  return <>
    <div style={rang(604)}><M de={D + 5} dy={24}>Réservez</M><M de={D + 9} dy={24}>votre</M></div>
    <div style={rang(702)}><span style={{ display: "inline-block", transform: `scale(${1.12 - 0.045 * clic(t, CLIC2)})` }}><Cle de={D + 12} t={66}>appel offert</Cle></span></div>
    <div style={rang(804)}><M de={D + 18} dy={24}>sur</M><M de={D + 21} dy={24}>omegaai.fr.</M></div>
    {t > CLIC2 + 1 && a < 1 && <svg width={LA} height={BAS} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><circle cx={X} cy={Y} r={12 + 70 * a} fill="none" stroke={O} strokeWidth={4 * (1 - a) + 0.5} opacity={1 - a} /></svg>}
    {t > D + 13 && <Curseur x={m.x} y={m.y} k={0.8 - 0.08 * clic(t, CLIC2)} />}
  </>;
};
