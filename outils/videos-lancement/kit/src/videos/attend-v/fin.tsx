import React from "react";
import { passe } from "../../kit/Suite";
import { arrive, borne, Cles, Curseur, O, piste, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";
import { clic, main } from "../travail/base";
import { F, LA, MX } from "./base";

/* LA FIN. Omega, au centre, se resserre et glisse à gauche ; son nom sort de derrière lui. La promesse, puis l'appel, le bouton, l'adresse : une seule colonne, au-dessus de ce qu'Instagram recouvre.
   Mêmes instants que la version large (film/final.tsx) : le rond, le nom, chaque mot, le clic. */
const L0 = F.logo, A0 = F.appel, CLIQUE = A0 + 53, Y = 480, R = 58, NOM = 112, XF = 174;
const RS: Cles = [[0, 196], [1, 172], [2, 154], [3, 144], [5, 129], [7, 119], [10, 109], [14, 98], [18, 88], [20, 79], [22, 70.5], [25, 64.4], [28, 61.2], [34, 59], [44, 58], [60, 58]];
const XS: Cles = [[0, 0], [4, 0.006], [9, 0.036], [12, 0.074], [14, 0.117], [16, 0.181], [18, 0.285], [19, 0.382], [20, 0.515], [21, 0.66], [22, 0.764], [23, 0.828], [25, 0.906], [28, 0.961], [32, 0.99], [38, 1], [60, 1]];
export const Fin: React.FC = () => {
  const t = useI(); if (t < L0) return null;
  const r = piste(t - L0, RS), x = MX + (XF - MX) * piste(t - L0, XS), part = borne((t - A0 + 5) / 6), b = A0 + 8, e = arrive(t, b, 11), W = 300, H = 78, BY = 712, k = clic(t, CLIQUE), onde = arrive(t, CLIQUE, 13);
  const m = main(t, [[0, 0, 760, 1330], [A0 + 33, CLIQUE - 3, 474, 733], [CLIQUE + 7, CLIQUE + 26, 770, 1340]]);
  return <>
    <div style={{ position: "absolute", left: 0, top: Y - NOM * 0.58, width: LA, height: NOM * 1.16, clipPath: `inset(0 0 0 ${x + r}px)` }}><div style={{ position: "absolute", left: x + r + 26, top: 0, display: "flex", fontSize: NOM, ...TITRE, lineHeight: 1.16, color: "#111214" }}>{[..."Omega"].map((l, i) => { const d = L0 + 15 + i * 2, a = arrive(t, d, 12); return <span key={i} style={{ display: "inline-block", opacity: borne((t - d) / 2), transform: a < 1 ? `translateX(${-(1 - a) * 56}px)` : undefined }}>{l}</span>; })}</div></div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 108, height: 108, transformOrigin: "0 0", transform: `translate(${x - r}px,${Y - r}px) scale(${r / 54})` }}><Rond r={54} signe="#fff" fond={O} /></div>
    {part < 1 && <Ligne y={604} t={57} o={1 - borne((part - 0.45) / 0.55)} dy={-part * part * 50}><M de={L0 + 20.6} dy={20}>Vous</M><M de={L0 + 26} dy={20}>gardez</M><M de={L0 + 33} dy={20}>la</M><M de={L0 + 37} dy={20}>main.</M></Ligne>}
    {/* la barre orange de la version large, couchée sous la promesse : elle se tire, puis se retire du même côté */}
    {t > L0 + 50 && part < 1 && <i style={{ position: "absolute", left: 116, top: 646, width: 488, height: 5, borderRadius: 2.5, background: O, clipPath: `inset(0 ${(1 - passe(t, L0 + 51)) * 100}% 0 ${part * part * 100}% round 2.5px)` }} />}
    {t >= A0 - 1 && <Ligne y={604} t={50}><M de={A0 + 0.4} dy={22}>Réservez</M><M de={A0 + 5} dy={22}>votre</M></Ligne>}
    {/* fond opaque à 99,6 % : pas de calque à part pour son texte (voir Amorce, dans AttendV) */}
    {t >= b && <div style={{ position: "absolute", left: MX - W / 2, top: BY - H / 2, width: W, height: H, borderRadius: 20, background: O + "fe", display: "grid", placeItems: "center", color: "#fff", fontSize: 42, ...TITRE, fontWeight: 540, letterSpacing: "-.045em", opacity: borne((t - b) / 2), transform: `translateY(${(1 - e) * 34}px) scale(${1 - 0.05 * k})`, overflow: "hidden" }}><i style={{ position: "absolute", left: W * 0.72 - 200, top: H * 0.7 - 200, width: 400, height: 400, borderRadius: 200, background: "#fff", opacity: t < CLIQUE ? 0 : 0.26 * (1 - borne((t - CLIQUE - 3) / 10)), transform: `scale(${onde})` }} /><span style={{ position: "relative" }}>appel offert</span></div>}
    {t >= A0 + 16 && <Ligne y={808} t={50}><M de={A0 + 17} dy={22}>sur</M><M de={A0 + 21.4} dy={22}>omegaai.fr.</M></Ligne>}
    {t > A0 + 32 && t < CLIQUE + 27 && <Curseur x={m.x} y={m.y} k={0.72 - 0.06 * k} />}
  </>;
};
const Ligne: React.FC<{ y: number; t: number; o?: number; dy?: number; children: React.ReactNode }> = ({ y, t, o = 1, dy = 0, children }) => <div style={{ position: "absolute", left: 0, top: y - t * 0.72, width: LA, height: t * 1.44, display: "flex", alignItems: "center", justifyContent: "center", gap: t * 0.2, fontSize: t, ...TITRE, fontWeight: 500, color: "#111214", opacity: o, transform: dy ? `translateY(${dy}px)` : undefined }}>{children}</div>;
