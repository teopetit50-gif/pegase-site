import React from "react";
import { SYMBOLE } from "../../kit/symbole";
import { O } from "../extrait/base";
import { Vue } from "../travail/base";
import { borne } from "./base";
import { Tiroir } from "./pile";
import { BAS, HAUT, LA, Rect, TIROIR } from "./places";

/* ── LES BUREAUX, EN HAUTEUR : vingt-cinq fenêtres plus hautes que larges, dans un immeuble qui remplit la page. Le soir, un store descend derrière chacune. Le film commence et finit devant elles. ── */
/** Une fenêtre a les proportions du logiciel gris et celles de la fenêtre d'Omega : l'un et l'autre y entrent sans se déformer. */
export const LF = 84, HF = 98, NB = 25, RG = 5;
export const fenetre = (k: number): [number, number] => [94 + (k % RG) * 112, 340 + Math.floor(k / RG) * 113];
/** La fenêtre qu'on suit, et sa voisine. L'ordre où les autres s'éteignent : au hasard, mais toujours le même. */
export const SUIVIE = 12, VOISINE = 13;
export const ETEINT = Array.from({ length: NB }, (_, k) => k).filter((k) => k !== SUIVIE).sort((a, b) => ((a * 11 + 5) % 31) - ((b * 11 + 5) % 31));
/** Moins de fenêtres, mais la nuit tombe aussi longtemps : l'écart entre deux stores s'allonge d'autant. */
export const ECART = 28 / (NB - 2);
/** L'échelle où une fenêtre a exactement la taille du logiciel gris, et la vue qui l'y met. */
export const PLEIN = TIROIR.l / LF;
export const vueDe = (k: number, s: number, X: number, Y: number): Vue => { const [x, y] = fenetre(k); return { s, x: X - (x + LF / 2) * s, y: Y - (y + HF / 2) * s }; };
export const DEDANS = (k: number) => vueDe(k, PLEIN, TIROIR.x + TIROIR.l / 2, TIROIR.y + TIROIR.h / 2);
/** L'immeuble entier, du toit au rez-de-chaussée, et le cadre où il tient. */
export const IMMEUBLE: Vue = { s: 1, x: 0, y: 0 }, AUTOUR: Rect = { x: 40, y: HAUT - 8, l: 640, h: 736 };
const MURS = ["#ffe6d1", "#ffe0c6", "#ffead8"];
/** `seule` : rien que la fenêtre orange, à poser par-dessus ce qui se replie. `store(k)` : 0 = allumée, 1 = store descendu. `orange` : la fenêtre d'Omega. `tiroir` : le logiciel gris derrière la fenêtre k. */
export const Facade: React.FC<{ v: Vue; store: (k: number) => number; orange?: [number, number]; tiroir?: [number, number]; blanche?: [number, number]; seule?: boolean; children?: React.ReactNode }> = ({ v, store, orange, tiroir, blanche, seule, children }) => {
  return (
  <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: BAS, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
    {!seule && <svg width={LA} height={BAS} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={96} y={289} width={76} height={24} rx={3} fill="#e6e6e3" /><rect x={192} y={298} width={40} height={14} rx={2} fill="#ecece9" /><rect x={536} y={293} width={56} height={20} rx={3} fill="#e6e6e3" />
      <rect x={62} y={312} width={596} height={696} rx={6} fill="#f4f4f2" stroke="#e2e2df" /><rect x={54} y={308} width={612} height={14} rx={4} fill="#e9e9e6" stroke="#dededb" />
      {/* Le rez-de-chaussée : une entrée entre quatre vitrines, sur le trottoir. */}
      <rect x={56} y={907} width={608} height={7} rx={2} fill="#e9e9e6" />{[82, 184, 440, 542].map((x) => <rect key={x} x={x} y={929} width={96} height={62} rx={3} fill="#fbfbfa" stroke="#dcdcd8" />)}
      <rect x={296} y={925} width={128} height={83} rx={3} fill="#e6e6e3" /><rect x={303} y={932} width={55} height={76} fill="#fbfbfa" /><rect x={362} y={932} width={55} height={76} fill="#fbfbfa" /><rect x={46} y={1007} width={628} height={4} rx={2} fill="#dededb" />
      {Array.from({ length: NB }, (_, k) => { const [x, y] = fenetre(k), p = borne(store(k)), h = HF * p, g = k % 4; return <g key={k}>
        <rect x={x - 3} y={y - 3} width={LF + 6} height={HF + 6} rx={4} fill="#fff" stroke="#dcdcd8" />
        {p < 1 && <><rect x={x} y={y} width={LF} height={HF} rx={2} fill={MURS[k % 3]} />
          {/* Ce qu'on devine derrière : un bureau, un écran, une lampe, une armoire. */}
          <rect x={x + 58 - (g % 2) * 3} y={y + 44} width={18} height={54} rx={1.6} fill="#f8cfac" />
          <g fill="#f3bd92"><rect x={x + 6 + g} y={y + 72} width={46} height={3} rx={1} /><rect x={x + 10 + g} y={y + 75} width={2.4} height={23} /><rect x={x + 46 + g} y={y + 75} width={2.4} height={23} /><rect x={x + 17 + g} y={y + 54} width={24} height={16} rx={1.6} /></g>
          <path d={`M${x + 27 + g * 3} ${y}v16l-8 8h16l-8 -8`} fill="#fff6ec" stroke="#f3bd92" strokeWidth={1.4} />
          <rect x={x + LF / 2 - 1} y={y} width={2} height={HF} fill="#fff" /></>}
        {p > 0 && <g><path d={`M${x} ${y + 2}a2 2 0 0 1 2 -2h${LF - 4}a2 2 0 0 1 2 2v${Math.max(0, h - 2)}h${-LF}z`} fill="#eceef0" /><path d={`M${x} ${y + 2}a2 2 0 0 1 2 -2h${LF - 4}a2 2 0 0 1 2 2v3.9h${-LF}z`} fill="#e0e3e6" />
          {(!tiroir || tiroir[0] !== k || tiroir[1] < 1) && Array.from({ length: 10 }, (_, j) => 13 + j * 8.6).filter((j) => j < h - 1).map((j) => <rect key={j} x={x} y={y + j} width={LF} height={0.9} fill="#dfe2e5" opacity={tiroir && tiroir[0] === k ? 1 - tiroir[1] : 1} />)}
          {p < 1 && <rect x={x} y={y + h - 2} width={LF} height={2} fill="#cfd3d7" />}</g>}
      </g>; })}
    </svg>}
    {blanche && blanche[1] > 0 && <i style={{ position: "absolute", left: fenetre(blanche[0])[0], top: fenetre(blanche[0])[1], width: LF, height: HF, borderRadius: 2, background: "#fff", opacity: blanche[1] }} />}
    {children}
    {orange && orange[1] > 0 && (() => { const [x, y] = fenetre(orange[0]); return <svg width={LA} height={BAS} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: orange[1] }}><rect x={x} y={y} width={LF} height={HF} rx={2} fill={O} /><g transform={`translate(${x + LF / 2 - 23} ${y + HF / 2 - 23}) scale(${46 / 432}) translate(-40 -40)`}><path d={SYMBOLE} fill="#fff" fillRule="evenodd" /></g></svg>; })()}
    {tiroir && tiroir[1] > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: tiroir[1], transformOrigin: "0 0", transform: `translate(${fenetre(tiroir[0])[0]}px,${fenetre(tiroir[0])[1]}px) scale(${1 / PLEIN}) translate(${-TIROIR.x}px,${-TIROIR.y}px)` }}><Tiroir n={0} /></div>}
  </div>);
};
