import React from "react";
import { arrive, borne, Cles, Frappe, piste, Plan, Rond, useClair, useN } from "./base";

/* ── « Voici » : verre chauffé par la lumière qui se referme ── */
const ECHELLE_MOT: Cles = [[-8, 2.5], [-7, 2.12], [-6, 1.83], [-5, 1.59], [-4, 1.39], [-3, 1.28], [-2, 1.21], [-1, 1.175], [0, 1.147], [2, 1.09], [4, 1.046], [6, 1.02], [8, 1], [11, 0.975]];
const RAYON: Cles = [[-7, 720], [-4, 660], [0, 640], [2, 612], [4, 572], [6, 530], [8, 490], [9, 442], [10, 370], [11, 230], [12, 130]];
const HAUT: Cles = [[-7, 420], [-4, 380], [0, 325], [2, 250], [4, 200], [6, 198], [8, 210], [9, 225], [10, 262], [11, 330], [12, 360]];
const LETTRES: [string, number][] = [["V", -6.2], ["o", -8], ["i", -7], ["c", -6], ["i", -1.5]];

const LUEUR = "rgba(122,66,28,.25) 76deg, #8a4d24 96deg, #c98356 118deg, #e8956a 136deg, #ee7746 158deg, #d95f2f 182deg, #e08350 204deg, #eeb186 230deg, #eabb98 250deg, #9c7c69 270deg, rgba(120,92,78,.3) 286deg", LUEUR_CLAIRE = "rgba(253,222,202,.3) 76deg, #fcdcc7 96deg, #fac5a4 118deg, #f7a97e 136deg, #f58c56 158deg, #f3783c 182deg, #f69b6c 204deg, #fbc7a8 230deg, #fcd9c4 250deg, #fde8dc 270deg, rgba(253,236,226,.3) 286deg";
const Lueur: React.FC = () => {
  const clair = useClair(), n = useN(), R = piste(n, RAYON), e = R * 0.62, X = 1.12, o = piste(n, [[-7.5, 0], [-6, 0.3], [-4.5, 0.85], [-3, 1], [0, 0.98], [2, 0.84], [4, 0.79], [6, 0.76], [8, 0.72], [9, 0.66], [10, 0.58], [11, 0.4], [11.7, 0.28], [12, 0.1]]), L = R + e;
  return <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `linear-gradient(180deg,rgba(0,0,0,${piste(n, [[-6, 0], [-3, 0.12], [0, 0.45], [3, 1]])}) 38%,#000 86%)` }}><div style={{ position: "absolute", left: 640 - L * X, top: piste(n, HAUT) - L, width: 2 * L * X, height: 2 * L, borderRadius: "50%", opacity: o, filter: `blur(${piste(n, [[-4, 58], [6, 50], [10, 40], [11, 32]])}px)`,
    background: `conic-gradient(from ${piste(n, [[-7, -8], [4, 0], [12, 10]])}deg, transparent 0 62deg, ${clair ? LUEUR_CLAIRE : LUEUR}, transparent 300deg)`,
    WebkitMaskImage: `radial-gradient(closest-side, transparent ${100 * (R - e * 0.95) / L}%, rgba(0,0,0,.35) ${100 * (R - e * 0.5) / L}%, #000 ${100 * R / L}%, #000 ${100 * (R + e * 0.15) / L}%, rgba(0,0,0,.35) ${100 * (R + e * 0.6) / L}%, transparent 100%)` }} /></div>;
};
const CHAUD = ["linear-gradient(100deg,#e06a3b 4%,#ffb083 30%,#e8683a 52%,#a24719 78%,#5e2a10 100%)", "linear-gradient(150deg,#ea7544 8%,#ffa877 34%,#c8551f 58%,#4a2210 78%,#d9764a 100%)", "linear-gradient(180deg,#f08250 10%,#b84d1f 46%,#ffb48c 88%)", "linear-gradient(120deg,#c9572a 6%,#ffab7e 38%,#7d3514 66%,#ee8656 96%)", "linear-gradient(180deg,#a8461c 10%,#ef7d4a 50%,#ffd0b4 90%)"];
const CHAUD_CLAIR = ["linear-gradient(100deg,#e8683a 4%,#ff9a63 34%,#f07335 62%,#d9561f 100%)", "linear-gradient(150deg,#ee7746 8%,#ff9f6b 38%,#e8622a 70%,#f58a55 100%)", "linear-gradient(180deg,#f58a55 10%,#e35f28 52%,#ff9f6b 92%)", "linear-gradient(120deg,#e35f28 6%,#ff9f6b 42%,#e0602c 72%,#f58a55 96%)", "linear-gradient(180deg,#e0602c 10%,#f58a55 54%,#ffb088 92%)"];
const LettreVerre: React.FC<{ l: string; i: number; de: number }> = ({ l, i, de }) => {
  const clair = useClair(), n = useN(), chaud = arrive(n, -7 + i * 2.3, 9), sort = (1 - borne((n - 7 - i * 0.7) / 3.6)) * piste(n, [[7, 1], [9, 0.72], [10, 0.45], [11.4, 0]]), vient = borne((n - de) / 2.2);
  const base: React.CSSProperties = { WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", padding: "0 .06em", margin: "0 -.06em" };
  return <span style={{ position: "relative", display: "inline-block", opacity: vient * sort }}>
    <span style={{ ...base, position: "relative", display: "inline-block", opacity: 1 - chaud, filter: clair ? undefined : `blur(${1 + 9 * Math.sin(Math.PI * borne((n - de) / 11))}px)`, backgroundImage: clair ? "linear-gradient(178deg,#fbc7a8 22%,#f7a97e 42%,#fbd3bd 62%,#fde8dc 82%)" : "linear-gradient(178deg,#7a3a14 22%,#b05a24 38%,#2a1a10 52%,#a39a94 66%,#d8cdc6 80%)" }}>{l}</span>
    <span style={{ ...base, position: "absolute", left: 0, top: 0, opacity: chaud, filter: clair ? undefined : `blur(${(1 - chaud) * 8}px)`, backgroundImage: (clair ? CHAUD_CLAIR : CHAUD)[i] }}>{l}</span></span>;
};
export const Voici: React.FC = () => { const n = useN(); return (
  <Plan de={-9} a={12} fond="#000"><Lueur />
    <div style={{ position: "absolute", left: 0, width: 1280, top: 350, textAlign: "center", fontSize: 388, fontWeight: 400, letterSpacing: "-.045em", lineHeight: 1, whiteSpace: "nowrap", transform: `translateY(-50%) scale(${piste(n, ECHELLE_MOT)})` }}>{LETTRES.map(([l, de], i) => <LettreVerre key={i} l={l} i={i} de={de} />)}</div>
  </Plan>); };

/* ── Le signe, ses anneaux, puis le nom ── */
export const ECLAT_CLAIR = "radial-gradient(closest-side,rgba(247,140,86,.9) 52%,rgba(249,170,128,.6) 63%,rgba(251,200,170,.32) 76%,rgba(253,226,210,.12) 90%,transparent)";
export const Croissant: React.FC<{ r: number; c: string; o: number; dx: number; dy: number; trou: number; flou: number }> = ({ r, c, o, dx, dy, trou, flou }) => {
  const t = useClair() ? ({ "#2c1603": "#fef1e9", "#7c3c12": "#fbcbad", "#76390f": "#fcd5bd" } as Record<string, string>)[c] ?? c : c, m = `radial-gradient(circle at ${50 + 50 * dx}% ${50 + 50 * dy}%, transparent ${r * trou - flou * 1.5}px, rgba(0,0,0,.12) ${r * trou - flou * 0.9}px, rgba(0,0,0,.5) ${r * trou - flou * 0.1}px, rgba(0,0,0,.88) ${r * trou + flou * 0.8}px, #000 ${r * trou + flou * 1.4}px)`;
  return <div style={{ position: "absolute", left: 640 - r, top: 360 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: t, opacity: o, WebkitMaskImage: m }} />;
};
export const Nom: React.FC = () => {
  const n = useN(), clair = useClair(); if (n < 12 || n >= 62) return null;
  const r = piste(n, [[12, 196], [13, 170], [14, 151], [15, 141], [17, 122], [19, 110], [22, 98], [26, 89], [30, 82], [31, 78], [33, 66.5], [35, 60], [38, 55.5], [42, 53], [46, 52.5]]);
  const p = piste(n, [[22, 0], [26, 0.05], [30, 0.19], [31, 0.31], [32, 0.5], [33, 0.66], [35, 0.815], [38, 0.92], [42, 0.985], [46, 1]]);
  const g = piste(n, [[49, 1], [53, 0.988], [56, 0.965], [59, 0.92], [61, 0.86], [62, 0.81]]);
  const an = 1 - piste(n, [[24, 0], [30, 0.32], [31, 0.42], [33, 0.7], [35, 0.95], [36.5, 1]]), eclat = 1 - borne((n - 12) / 6);
  return (
    <Plan de={12} a={62} fond="#000">
      <div style={{ position: "absolute", inset: 0, transform: `scale(${g})` }}>
        {n > 12.5 && <Croissant r={piste(n, [[12, 215], [13, 304], [14, 379], [15, 432], [17, 502], [19, 550], [22, 611], [26, 690], [30, 800], [36, 1100]])} c="#2c1603" o={an * borne((n - 12.4) / 0.6)} dx={0} dy={0} trou={0.92} flou={26} />}
        <Croissant r={piste(n, [[12, 205], [13, 236], [14, 276], [15, 309], [17, 346], [19, 375], [22, 404], [26, 456], [30, 554], [31, 600], [33, 720], [36, 1000]])} c="#7c3c12" o={an} dx={piste(n, [[14, 0.27], [22, 0.25], [30, 0.085]])} dy={piste(n, [[14, 0.2], [22, 0.17], [30, 0.05]])} trou={piste(n, [[14, 0.86], [22, 0.86], [30, 0.95]])} flou={piste(n, [[12, 46], [15, 30], [30, 40]])} />
        <Croissant r={piste(n, [[13, 120], [14, 140], [15, 159], [17, 188], [19, 208], [22, 237], [26, 296], [30, 429], [31, 500], [33, 697], [36, 1000]])} c="#76390f" o={an * borne((n - 13.5) / 3)} dx={piste(n, [[14, -0.24], [22, -0.22], [30, -0.06]])} dy={piste(n, [[14, -0.2], [22, -0.18], [30, -0.04]])} trou={piste(n, [[14, 0.88], [22, 0.88], [30, 0.97]])} flou={piste(n, [[14, 18], [22, 26], [31, 44]])} />
        <div style={{ position: "absolute", left: "50%", top: 360, display: "flex", alignItems: "center", gap: 29, transform: `translate(-50%,-50%) translateX(calc((50% - 52.5px) * ${1 - p}))` }}>
          <span style={{ width: 105, height: 105, position: "relative", flex: "none" }}>
            {eclat > 0 && <><i style={{ position: "absolute", inset: 52.5 - r * 1.75, borderRadius: "50%", opacity: eclat, background: clair ? ECLAT_CLAIR : "radial-gradient(closest-side,rgba(178,82,22,.95) 52%,rgba(150,68,16,.62) 63%,rgba(110,48,10,.28) 76%,rgba(70,30,6,.08) 90%,transparent)" }} /><i style={{ position: "absolute", inset: 52.5 - r * 1.07, borderRadius: "50%", opacity: eclat * eclat, filter: `blur(${(1 - eclat) * 8}px)`, background: "rgba(222,98,44,.75)" }} /></>}
            <Rond r={52.5} signe={clair ? "#fff" : "#000"} style={{ position: "absolute", inset: 0, transform: `scale(${r / 52.5})` }} /></span>
          <Frappe texte="Omega" de={32} pas={2.1} style={{ fontSize: 86, fontWeight: 600, letterSpacing: "-.025em", lineHeight: 1, color: clair ? "#111214" : "#f4f4f7", transform: "translateY(3px)" }} />
        </div>
      </div>
    </Plan>);
};
