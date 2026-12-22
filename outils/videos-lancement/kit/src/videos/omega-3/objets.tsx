import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { alpha, E, INTER, mix } from "../../kit/theme";
import { borne, flouV, impulsion, lin, mesurer, q, useT } from "./base";

export const ROUGE = "#d5132a", TUILE = "#ff2700", ENCRE = "#0f0f10", VOILE = "#fdecee", CHAMP = "#f6f5f1", GRIS = "#8b8883";
export const OMBRE_CARTE = "0 44px 90px rgba(46,40,34,.13), 0 14px 34px rgba(46,40,34,.07), 0 2px 6px rgba(46,40,34,.05)";

/** Le papier de la référence : presque blanc en haut, à peine plus sourd aux coins. */
export const Papier3: React.FC = () => (<AbsoluteFill style={{ background: "radial-gradient(95% 120% at 50% 45%, #fbfbf9 0%, #fafaf8 55%, #f7f7f5 100%)" }}><AbsoluteFill style={{ background: "radial-gradient(60% 55% at 50% 0%, #fefefc 0%, rgba(254,254,252,0) 100%)" }} /></AbsoluteFill>);

/** La tuile rouge du symbole. Halo rouge très doux dessous, comme sur la référence. */
export const Tuile3: React.FC<{ c: number; halo?: number; ouvre?: number; style?: React.CSSProperties; children?: React.ReactNode; penche?: number }> = ({ c, halo = 1, ouvre = 1, style, children, penche = 0 }) => (
  <div style={{ width: c, height: c, borderRadius: c * 0.235, background: `linear-gradient(180deg,#ff3a16 0%,${TUILE} 30%,#fb2500 100%)`, position: "relative", flexShrink: 0, boxShadow: `0 ${c * 0.1}px ${c * 0.26}px ${alpha(TUILE, 0.26 * halo)}, 0 ${c * 0.025}px ${c * 0.07}px ${alpha("#7a1200", 0.16 * halo)}`, ...style }}>
    {children ?? <Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: "15%", top: "15%", width: "70%", height: "70%", transform: `rotate(${penche}deg) scale(${ouvre},${ouvre})`, opacity: borne(ouvre * 1.6) }} />}
  </div>
);
/** Tuile portant une icône plutôt que le symbole. */
export const TuileIcone: React.FC<{ c: number; fond?: string; children: React.ReactNode; ombre?: string; r?: number; style?: React.CSSProperties }> = ({ c, fond = `linear-gradient(180deg,#e4263c,${ROUGE})`, children, ombre, r = 0.235, style }) => (
  <div style={{ width: c, height: c, borderRadius: c * r, background: fond, display: "grid", placeItems: "center", color: "#fff", flexShrink: 0, boxShadow: ombre, ...style }}>{children}</div>
);

type Onde = { t: number; x: number; y: number; force?: number; vitesse?: number; teinte?: number };
/**
 * La grille de touches en relief. Une onde part d'un point : chaque touche s'écarte du centre, son ombre se resserre et rosit, puis elle revient.
 * `naissance` : les touches naissent en cercle depuis un point, cernées de rouge, puis blanchissent.
 */
export const Grille: React.FC<{ ondes?: Onde[]; naissance?: Onde; blanche?: number; anneaux?: { t: number; x: number; y: number; vitesse: number; large?: number; force?: number }[]; creux?: number }> = ({ ondes = [], naissance, blanche = 0, anneaux = [], creux = 0.42 }) => {
  const t = useT(), touches: React.ReactNode[] = [];
  for (let i = -1; i < 8; i++) for (let j = -1; j < 4; j++) {
    const x = 130 + i * 282, y = 132 + j * 282, cx = x + 125, cy = y + 125;
    if (x > 1920 || y > 1080 || x + 250 < 0 || y + 250 < 0) continue;
    let dx = 0, dy = 0, rose = 0, o = 1, cerne = 0;
    for (const w of ondes) {
      const d = Math.hypot(cx - w.x, cy - w.y) || 1, a = w.t + d / (w.vitesse ?? 3000), k = impulsion(t, a - 0.05, 0.09, 0.15) * (w.force ?? 1) * mix(1, 0.72, borne(d / 1400));
      dx += ((cx - w.x) / d) * 24 * k; dy += ((cy - w.y) / d) * 24 * k; rose = Math.max(rose, k * (w.teinte ?? 1));
    }
    if (naissance) {
      const d = Math.hypot(cx - naissance.x, cy - naissance.y) || 1, a = naissance.t + d / (naissance.vitesse ?? 6400);
      o = q(t, a, a + (blanche ? 0.11 : 0.07), E.doux); cerne = (naissance.teinte ?? 1) * o * (1 - q(t, a + 0.04, a + 0.15, E.doux)); const k = impulsion(t, a, 0.05, 0.08) * (naissance.force ?? 1);
      dx += ((cx - naissance.x) / d) * 13 * k; dy += ((cy - naissance.y) / d) * 13 * k; rose = Math.max(rose, 0.8 * k * (naissance.teinte ?? 1));
    }
    if (o <= 0) continue;
    const souffle = 0.5 + 0.5 * Math.sin(t * 1.4 + random(`k${i}${j}`) * 6.28);
    touches.push(<div key={`${i}.${j}`} style={{ position: "absolute", left: x, top: y, width: 250, height: 250, borderRadius: 58, opacity: o, transform: `translate(${dx}px,${dy}px)`,
      background: blanche ? "linear-gradient(180deg,#ffffff,#fdfdfd)" : `linear-gradient(180deg,rgb(251,250,${249 + souffle}) 0%,#f8f7f5 60%,#f5f4f1 100%)`,
      boxShadow: `0 ${mix(7, 10, rose)}px ${mix(18, 22, rose)}px rgba(${mix(96, 170, rose)},${mix(88, 60, rose)},${mix(72, 62, rose)},${(blanche ? 0.075 : 0.085) + 0.17 * rose}), 0 2px 4px rgba(${mix(96, 190, rose)},${mix(88, 70, rose)},${mix(72, 74, rose)},${0.05 + 0.13 * rose}), inset 0 2px 0 rgba(255,255,255,.95)${cerne > 0.01 ? `, 0 0 0 2px ${alpha(ROUGE, 0.42 * cerne)}` : rose > 0.02 ? `, 0 0 0 1.5px ${alpha(ROUGE, 0.1 * rose)}` : ""}` }} />);
  }
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: blanche ? "transparent" : "linear-gradient(180deg,#f4f3f0,#efeeea)", opacity: naissance ? q(t, naissance.t + 0.04, naissance.t + 0.28, E.doux) : 1 }} />
      {anneaux.map((a, k) => { const d = t - a.t; if (d < 0) return null; const R = 60 + a.vitesse * d, L = a.large ?? 95, f = (a.force ?? 1) * q(t, a.t, a.t + 0.1) * (1 - q(t, a.t + 0.42, a.t + 0.75, lin)); return f <= 0 ? null : <div key={k} style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${a.x}px ${a.y}px, transparent ${Math.max(0, R - L)}px, ${alpha(ROUGE, 0.05 * f)} ${R - L * 0.35}px, ${alpha(ROUGE, 0.05 * f)} ${R + L * 0.35}px, transparent ${R + L}px)` }} />; })}
      {touches}
      {anneaux.map((a, k) => { const d = t - a.t; if (d < 0) return null; const R = 60 + a.vitesse * d, L = a.large ?? 95, f = (a.force ?? 1) * q(t, a.t, a.t + 0.1) * (1 - q(t, a.t + 0.42, a.t + 0.75, lin)); return f <= 0 ? null : <div key={k} style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${a.x}px ${a.y}px, transparent ${Math.max(0, R - L)}px, ${alpha(ROUGE, 0.13 * f)} ${R - L * 0.35}px, ${alpha(ROUGE, 0.13 * f)} ${R + L * 0.35}px, transparent ${R + L}px)` }} />; })}
      <AbsoluteFill style={{ background: `radial-gradient(38% 60% at 50% ${blanche ? 48 : 12}%, rgba(251,251,249,${creux}) 0%, rgba(251,251,249,${creux * 0.8}) 45%, rgba(251,251,249,0) 100%)` }} />
    </AbsoluteFill>
  );
};

/** La main de la référence : gant blanc cerné de noir. (x, y) = bout du doigt. `appui` 0→1. */
export const Main: React.FC<{ x: number; y: number; appui?: number; o?: number; c?: number }> = ({ x, y, appui = 0, o = 1, c = 58 }) => (o <= 0 ? null : (
  <svg viewBox="0 0 26 26" width={c} height={c} style={{ position: "absolute", left: x - c * 0.33, top: y - c * 0.07, overflow: "visible", opacity: o, transform: `scale(${1 - 0.14 * appui})`, transformOrigin: "33% 7%", filter: "drop-shadow(0 4px 5px rgba(0,0,0,.24))" }}>
    <path d="M6.700 15.300V3.900a1.950 1.950 0 0 1 3.900 0V9.600a1.850 1.850 0 0 1 3.700.2V10.600a1.800 1.800 0 0 1 3.600.3V12a1.700 1.700 0 0 1 3.400.1V16.300c0 4.300-2.900 7.600-7.200 7.600h-1.400c-2.700 0-4.500-1-5.900-2.700L3 17.600c-1.500-1.900 1-3.800 2.500-2.500z" fill="#fff" stroke="#121212" strokeWidth="1.350" strokeLinejoin="round" />
    <path d="M10.600 14.800v4.200M14.200 14.800v4.200M17.700 14.800v4.200" stroke="#121212" strokeWidth="1.050" strokeLinecap="round" />
  </svg>
));
/** La flèche de souris (plan du logiciel de plus). */
export const Fleche: React.FC<{ x: number; y: number; appui?: number; o?: number; c?: number }> = ({ x, y, appui = 0, o = 1, c = 46 }) => (o <= 0 ? null : (
  <svg viewBox="0 0 24 24" width={c} height={c} style={{ position: "absolute", left: x - c * 0.17, top: y - c * 0.1, overflow: "visible", opacity: o, transform: `scale(${1 - 0.15 * appui})`, transformOrigin: "17% 10%", filter: "drop-shadow(0 4px 5px rgba(0,0,0,.3))" }}>
    <path d="M4 2.500V19.200L8.200 15.400L11 21.600L14.200 20.200L11.400 14.200L17.200 13.800Z" fill="#111" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" />
  </svg>
));

/** Un mot qui en remplace un autre : l'ancien file vers le haut, le nouveau monte de dessous. u 0→1. */
export const Roule: React.FC<{ u: number; h: number; avant: React.ReactNode; apres: React.ReactNode; flou?: number; style?: React.CSSProperties }> = ({ u, h, avant, apres, flou = 9, style }) => {
  const v = Math.sin(Math.PI * borne(u)) * flou;
  return (<div style={{ position: "relative", height: h, overflow: "hidden", ...style }}>
    {u < 1 ? <div style={{ position: "absolute", inset: 0, transform: `translateY(${-u * h}px)`, filter: flouV(v), opacity: 1 - u * 0.6 }}>{avant}</div> : null}
    {u > 0 ? <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - u) * h}px)`, filter: flouV(v), opacity: 0.4 + 0.6 * u }}>{apres}</div> : null}
  </div>);
};

/** Texte tapé, avec son trait de saisie. `n` : nombre de lettres visibles. */
export const Saisie: React.FC<{ x: number; base: number; texte: string; n: number; taille: number; graisse?: number; chasse?: number; police?: string; couleur?: string; trait?: string; traitVisible?: boolean; epais?: number; lueur?: number }> = ({ x, base, texte, n, taille, graisse = 500, chasse = -0.03, police = INTER, couleur = ENCRE, trait = ENCRE, traitVisible = true, epais = 3, lueur }) => {
  const k = Math.max(0, Math.min(texte.length, Math.floor(n))), g = mesurer(texte, { taille, graisse, chasse, police }), fin = k >= texte.length ? g.w : g.x[k] ?? 0;
  return (<>
    <div style={{ position: "absolute", left: x, top: base - taille * 0.97, lineHeight: `${taille * 1.24}px`, fontFamily: police, fontSize: taille, fontWeight: graisse, letterSpacing: `${chasse}em`, whiteSpace: "pre", color: couleur }}>{texte.slice(0, k)}</div>
    {traitVisible ? <div style={{ position: "absolute", left: x + fin + taille * 0.06, top: base - taille * 0.92, width: epais, height: taille * 1.16, background: trait, borderRadius: 2, boxShadow: lueur ? `0 0 ${lueur}px ${alpha(ROUGE, 0.7)}` : undefined }} /> : null}
  </>);
};

/** Liseré tracé sur le bord d'une boîte arrondie, depuis le milieu du haut (ou du bas), avec une tête lumineuse. */
export const Lisere: React.FC<{ b: number[]; u: number; o?: number; epais?: number; depuis?: "haut" | "bas"; couleur?: string; deux?: boolean }> = ({ b: [x0, y0, x1, y1, r0], u, o = 1, epais = 2.5, depuis = "haut", couleur = ROUGE, deux }) => {
  if (u <= 0 || o <= 0) return null;
  const w = x1 - x0, h = y1 - y0, r = Math.min(r0, h / 2, w / 2), c = w / 2;
  const droite = depuis === "haut" ? `M${c} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${c}` : `M${c} ${h}H${w - r}A${r} ${r} 0 0 0 ${w} ${h - r}V${r}A${r} ${r} 0 0 0 ${w - r} 0H${c}`;
  const gauche = depuis === "haut" ? `M${c} 0H${r}A${r} ${r} 0 0 0 0 ${r}V${h - r}A${r} ${r} 0 0 0 ${r} ${h}H${c}` : `M${c} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0H${c}`;
  const tour = `${droite}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0H${c}`;
  const trace = (d: string, k: string) => (<g key={k}><path d={d} fill="none" stroke={couleur} strokeWidth={epais} pathLength={1} strokeDasharray={`${u} 2`} opacity={o} />{u < 1 ? <path d={d} fill="none" stroke="#ff5a6c" strokeWidth={epais * 2.6} strokeLinecap="round" pathLength={1} strokeDasharray={`0 ${Math.max(0, u - 0.03)} 0.03 2`} opacity={o * 0.85} style={{ filter: "blur(3px)" }} /> : null}</g>);
  return <svg width={w} height={h} style={{ position: "absolute", left: x0, top: y0, overflow: "visible" }}>{deux ? [trace(droite, "d"), trace(gauche, "g")] : trace(tour, "t")}</svg>;
};

/** Grain de pellicule, seulement sur les images. */
export const Pellicule: React.FC<{ force?: number }> = ({ force = 1 }) => {
  const t = useT(), k = Math.floor(t * 24);
  return <div style={{ position: "absolute", inset: 0, opacity: force * 0.5, backgroundImage: `url(${staticFile("decor/grain.webp")})`, backgroundSize: "720px 720px", backgroundPosition: `${Math.floor(random(`gx${k}`) * 720)}px ${Math.floor(random(`gy${k}`) * 720)}px`, pointerEvents: "none" }} />;
};
/** Ce qui précharge une image de fond : une balise invisible, que Remotion attend. */
export const Prechauffe: React.FC<{ src: string }> = ({ src }) => <Img src={staticFile(src)} style={{ position: "absolute", width: 2, height: 2, opacity: 0.001 }} />;
