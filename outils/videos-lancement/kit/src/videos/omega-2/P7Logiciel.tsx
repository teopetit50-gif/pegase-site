import React from "react";
import { alpha, E, INTER, mix } from "../../kit/theme";
import { Img, staticFile } from "remotion";
import { cles, entre, Flou, lin, q, Titre, useT } from "./outils";
import { Ecran, HW, LW, Panneau, PH, PW } from "./Ecran";

/** 15,2 → 19,8 s. La fenêtre se redresse, on plonge sur « Marquer signé », le clic déploie le panneau, on recule. */
export const DROITE = 1582, HAUT = 210;
export const PiluleMot: React.FC<{ icone?: React.ReactNode; children: React.ReactNode; h?: number }> = ({ icone, children, h = 76 }) => <span style={{ display: "inline-flex", alignItems: "center", gap: h * 0.19, height: h, padding: `0 ${h * 0.37}px 0 ${icone ? h * 0.17 : h * 0.37}px`, margin: `0 ${h * 0.02}px`, borderRadius: h / 2, background: "linear-gradient(180deg,#fff,#fbfbfb)", boxShadow: "0 9px 22px rgba(40,50,48,.13), 0 1px 3px rgba(40,50,48,.08)", fontFamily: INTER, fontWeight: 500, fontSize: h * 0.52, letterSpacing: "-.045em", color: "#141416", whiteSpace: "pre" }}>{icone}{children}</span>;
export const TuileMot: React.FC<{ c: number }> = ({ c }) => <span style={{ width: c, height: c, borderRadius: c * 0.24, background: "linear-gradient(180deg,#f8372a,#ec1100 45%)", display: "inline-block", position: "relative" }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", inset: "17%", width: "66%" }} /></span>;
export const Rond: React.FC<{ x: number; y: number; de: number; a?: number; r?: number; tient?: boolean; leger?: boolean }> = ({ x, y, de, a = 1e9, r = 46, tient = true, leger }) => {
  const t = useT(), e = q(t, de, de + 0.32), s = q(t, a, a + 0.18, lin), o2 = q(t, de + 0.05, de + 0.5), v = (1 - s) * (leger ? 0.75 : 1) * (tient ? mix(1, 0.62, q(t, de + 0.35, de + 0.7, lin)) : 1 - q(t, de + 0.42, de + 0.86, lin)); if (t < de || v <= 0) return null;
  return (<div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
    <div style={{ position: "absolute", left: -r * 1.7, top: -r * 1.7, width: r * 3.4, height: r * 3.4, borderRadius: 999, background: `radial-gradient(closest-side,${alpha("#e8294b", 0.34)},${alpha("#e8294b", 0)})`, opacity: v, transform: `scale(${e})` }} />
    <div style={{ position: "absolute", left: -r * e, top: -r * e, width: 2 * r * e, height: 2 * r * e, borderRadius: 999, background: alpha("#f07c92", 0.26), border: `2px solid ${alpha("#c81d40", 0.62)}`, boxSizing: "border-box", opacity: v }} />
    {o2 < 1 ? <div style={{ position: "absolute", left: -r * (0.7 + o2), top: -r * (0.7 + o2), width: 2 * r * (0.7 + o2), height: 2 * r * (0.7 + o2), borderRadius: 999, border: `1.8px solid ${alpha("#c81d40", 0.75 * (1 - o2))}`, boxSizing: "border-box" }} /> : null}
  </div>);
};
/** la référence ne zoome pas ici : elle coupe net sur le bouton, puis recule */
const COUPE = 16.58;
const zoom = (t: number) => t < 17 ? (t < COUPE ? 1 : 7.4) : Math.exp(cles(t, [[17.0, Math.log(7.4)], [17.2, Math.log(5.9)], [17.6, Math.log(2.62)], [17.9, Math.log(1.5)], [18.2, Math.log(1.075)], [18.55, 0]], lin));
const lissee = (t: number) => { let s = 0; for (let i = -4; i <= 4; i++) s += zoom(t + i * 0.018); return t > 16.8 ? s / 9 : zoom(t); };

export const P7Logiciel: React.FC = () => {
  const t = useT(); if (!entre(t, 15.18, 19.95)) return null;
  const e = q(t, 15.22, 15.98), z = lissee(t), dz = Math.abs(lissee(t + 1 / 120) - lissee(t - 1 / 120)) / z, so = q(t, 19.36, 19.74, E.doux), signe = q(t, 16.96, 17.14, E.doux);
  const pan = q(t, 17.02, 17.32, E.doux), mf = t > 16.8 ? Math.min(3, dz * 26) : 0;
  return (<div style={{ position: "absolute", inset: 0 }}>
    {/* la fenêtre : le coin haut droit ne bouge pas, tout grandit depuis lui */}
    <div style={{ position: "absolute", left: DROITE - LW, top: HAUT, width: LW, height: HW, opacity: q(t, 15.24, 15.42, lin) * (1 - so), filter: [e < 0.94 ? `blur(${(1 - e) ** 1.6 * 34}px)` : "", so > 0.02 ? `blur(${so * 40}px)` : ""].join(" ").trim() || undefined, transform: e > 0.9995 && so === 0 ? undefined : `perspective(2100px) translateY(${(1 - e) * 96}px) rotateX(${(1 - e) * 24}deg) rotateY(${(1 - e) * -9}deg) rotateZ(${(1 - e) * 1.6}deg) scale(${mix(0.96, 1, e) * (1 - so * 0.03)})` }}>
      <Flou sx={mf} sy={mf * 0.6} style={{ position: "absolute", inset: 0, transformOrigin: "100% 0", transform: `scale(${z})`, borderRadius: 13, background: "#dee1e6", boxShadow: `0 ${34 / z}px ${90 / z}px rgba(24,36,40,.32), 0 ${6 / z}px ${18 / z}px rgba(24,36,40,.16)` }}>
        <Ecran signe={signe} />
        {pan > 0 ? <div style={{ position: "absolute", right: 29, top: 86, width: PW, height: PH, transform: `translateY(${(1 - pan) * 14}px) scale(${mix(0.95, 1, pan)})`, transformOrigin: "78% 0", opacity: q(t, 17.02, 17.11, lin) }}><Panneau coche={[q(t, 17.86, 18.12), q(t, 18.12, 18.38), q(t, 18.38, 18.64)]} survol={q(t, 19.0, 19.2, E.doux)} /></div> : null}
      </Flou>
    </div>
    {/* anneaux du clic, à l'échelle du zoom */}
    <Rond x={DROITE - 84.5 * z} y={HAUT + 60 * z} de={16.8} r={mix(122, 160, q(t, 16.95, 17.2, lin)) * Math.min(1, z / 5.4)} tient={false} />
    {t < COUPE ? <Titre de={15.14} taille={64} morceaux={["Voici toute votre entreprise."]} /> : null}
    <Titre de={16.61} a={17.56} taille={64} morceaux={["Un devis est ", { el: <PiluleMot>signé</PiluleMot> }, "."]} />
    <Titre de={17.78} a={19.68} taille={64} morceaux={[{ el: <PiluleMot icone={<TuileMot c={50} />}>Omega</PiluleMot> }, " met tout à jour."]} />
  </div>);
};
