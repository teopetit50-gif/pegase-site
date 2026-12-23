import React from "react";
import { SYMBOLE } from "../../kit/symbole";
import { O } from "../extrait/base";
import { Vue } from "../travail/base";
import { borne } from "./base";
import { Tiroir } from "./pile";
import { HAUT, Rect, TIROIR } from "./places";

/* ── LES BUREAUX : trente fenêtres. Le soir, un store descend derrière chacune. Le film commence et finit devant elles. ── */
export const LF = 148, HF = 68, NB = 30;
export const fenetre = (k: number): [number, number] => [146 + (k % 6) * 168, 190 + Math.floor(k / 6) * 102];
/** La fenêtre qu'on suit, et sa voisine. L'ordre où les autres s'éteignent : au hasard, mais toujours le même. */
export const SUIVIE = 14, VOISINE = 15;
export const ETEINT = Array.from({ length: NB }, (_, k) => k).filter((k) => k !== SUIVIE).sort((a, b) => ((a * 11 + 5) % 31) - ((b * 11 + 5) % 31));
/** L'échelle où une fenêtre a exactement la taille du logiciel gris, et la vue qui l'y met. */
export const PLEIN = TIROIR.l / LF;
export const vueDe = (k: number, s: number, X: number, Y: number): Vue => { const [x, y] = fenetre(k); return { s, x: X - (x + LF / 2) * s, y: Y - (y + HF / 2) * s }; };
export const DEDANS = (k: number) => vueDe(k, PLEIN, TIROIR.x + TIROIR.l / 2, TIROIR.y + TIROIR.h / 2);
/** L'immeuble entier, du toit au rez-de-chaussée, et le cadre où il tient. */
export const IMMEUBLE: Vue = { s: 0.93, x: 640 * 0.07, y: HAUT - 132 * 0.93 }, AUTOUR: Rect = { x: 120, y: HAUT - 12, l: 1040, h: 612 };
const MURS = ["#ffe6d1", "#ffe0c6", "#ffead8"];
/** `seule` : rien que la fenêtre orange, à poser par-dessus ce qui se replie. `store(k)` : 0 = allumée, 1 = store descendu. `orange` : la fenêtre d'Omega. `tiroir` : le logiciel gris derrière la fenêtre k. */
export const Facade: React.FC<{ v: Vue; store: (k: number) => number; orange?: [number, number]; tiroir?: [number, number]; blanche?: [number, number]; seule?: boolean; children?: React.ReactNode }> = ({ v, store, orange, tiroir, blanche, seule, children }) => {
  return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
    {!seule && <svg width={1280} height={920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={150} y={132} width={86} height={24} rx={3} fill="#e6e6e3" /><rect x={258} y={142} width={46} height={14} rx={2} fill="#ecece9" /><rect x={1010} y={136} width={64} height={20} rx={3} fill="#e6e6e3" />
      <rect x={112} y={156} width={1056} height={604} rx={6} fill="#f4f4f2" stroke="#e2e2df" /><rect x={104} y={152} width={1072} height={14} rx={4} fill="#e9e9e6" stroke="#dededb" />
      {/* Le rez-de-chaussée : une entrée entre quatre vitrines, sur le trottoir. */}
      <rect x={106} y={684} width={1068} height={7} rx={2} fill="#e9e9e6" />{[146, 356, 742, 952].map((x) => <rect key={x} x={x} y={702} width={182} height={46} rx={3} fill="#fbfbfa" stroke="#dcdcd8" />)}
      <rect x={574} y={700} width={132} height={60} rx={3} fill="#e6e6e3" /><rect x={582} y={707} width={56} height={53} fill="#fbfbfa" /><rect x={642} y={707} width={56} height={53} fill="#fbfbfa" /><rect x={96} y={760} width={1088} height={4} rx={2} fill="#dededb" />
      {Array.from({ length: NB }, (_, k) => { const [x, y] = fenetre(k), p = borne(store(k)), h = HF * p, g = k % 5; return <g key={k}>
        <rect x={x - 3} y={y - 3} width={LF + 6} height={HF + 6} rx={4} fill="#fff" stroke="#dcdcd8" />
        {p < 1 && <><rect x={x} y={y} width={LF} height={HF} rx={2} fill={MURS[k % 3]} />
          {/* Ce qu'on devine derrière : un bureau, un écran, une lampe, une armoire. */}
          <g fill="#f3bd92"><rect x={x + 12 + g * 6} y={y + 46} width={58} height={3} rx={1} /><rect x={x + 18 + g * 6} y={y + 49} width={2.4} height={19} /><rect x={x + 62 + g * 6} y={y + 49} width={2.4} height={19} /><rect x={x + 26 + g * 6} y={y + 29} width={24} height={15} rx={1.6} /></g>
          <rect x={x + 104 + (g % 2) * 10} y={y + 24} width={22} height={44} rx={1.6} fill="#f8cfac" /><path d={`M${x + 76 + g * 5} ${y}v11l-8 8h16l-8 -8`} fill="#fff6ec" stroke="#f3bd92" strokeWidth={1.4} />
          <rect x={x + LF / 2 - 1} y={y} width={2} height={HF} fill="#fff" /></>}
        {p > 0 && <g><path d={`M${x} ${y + 2}a2 2 0 0 1 2 -2h${LF - 4}a2 2 0 0 1 2 2v${Math.max(0, h - 2)}h${-LF}z`} fill="#eceef0" /><path d={`M${x} ${y + 2}a2 2 0 0 1 2 -2h${LF - 4}a2 2 0 0 1 2 2v3h${-LF}z`} fill="#e0e3e6" />
          {(!tiroir || tiroir[0] !== k || tiroir[1] < 1) && Array.from({ length: 7 }, (_, j) => 12 + j * 8).filter((j) => j < h - 1).map((j) => <rect key={j} x={x} y={y + j} width={LF} height={0.9} fill="#dfe2e5" opacity={tiroir && tiroir[0] === k ? 1 - tiroir[1] : 1} />)}
          {p < 1 && <rect x={x} y={y + h - 2} width={LF} height={2} fill="#cfd3d7" />}</g>}
      </g>; })}
    </svg>}
    {blanche && blanche[1] > 0 && <i style={{ position: "absolute", left: fenetre(blanche[0])[0], top: fenetre(blanche[0])[1], width: LF, height: HF, borderRadius: 2, background: "#fff", opacity: blanche[1] }} />}
    {children}
    {orange && orange[1] > 0 && (() => { const [x, y] = fenetre(orange[0]); return <svg width={1280} height={920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: orange[1] }}><rect x={x} y={y} width={LF} height={HF} rx={2} fill={O} /><g transform={`translate(${x + LF / 2 - 23} ${y + HF / 2 - 23}) scale(${46 / 432}) translate(-40 -40)`}><path d={SYMBOLE} fill="#fff" fillRule="evenodd" /></g></svg>; })()}
    {tiroir && tiroir[1] > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: tiroir[1], transformOrigin: "0 0", transform: `translate(${fenetre(tiroir[0])[0]}px,${fenetre(tiroir[0])[1]}px) scale(${1 / PLEIN}) translate(${-TIROIR.x}px,${-TIROIR.y}px)` }}><Tiroir n={0} /></div>}
  </div>);
};
