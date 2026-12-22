import React from "react";
import { Boxes, Truck, Warehouse } from "lucide-react";
import { CARTE, E, melange, mix } from "../../kit/theme";
import { lin, q, useT } from "./outils";
import { Contenu, T } from "./Carte";

/** 21,9 → 23,9 s. « Le fournisseur a sa commande. » : à la place du globe, le plan des deux dépôts vu de dessus, rond comme lui. */
const CX = 872, CY = 551, RR = 232;
const Depot: React.FC<{ x: number; y: number; w: number; h: number; k: number; r: number }> = ({ x, y, w, h, k, r }) => { const F = melange("#ffffff", "#dc1846", k), L = melange("#c9ced6", "#ffb3c4", k); return (<g transform={`translate(${x} ${y}) rotate(${r})`}>
  <rect x={-w / 2 + 7} y={-h / 2 + 10} width={w} height={h} rx="6" fill="#39424f" opacity=".2" /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx="6" fill={F} stroke={melange("#b8bfc9", "#a80c34", k)} strokeWidth="1.6" />
  {Array.from({ length: Math.floor((w - 20) / 19) }).map((_, i) => <rect key={i} x={-w / 2 + 12 + i * 19} y={-h / 2 + 10} width="10" height={h - 34} rx="2" fill={L} opacity=".8" />)}
  {Array.from({ length: Math.floor((w - 16) / 26) }).map((_, i) => <rect key={"q" + i} x={-w / 2 + 11 + i * 26} y={h / 2 - 15} width="17" height="10" rx="1.5" fill={melange("#98a2b0", "#8c0a2c", k)} />)}
</g>); };
const ROUTE = "M642 702 C700 690 716 640 712 590 C708 530 742 520 790 512", R2 = "M838 512 C900 520 912 560 926 600 C936 630 962 634 990 626";
export const P11Fournisseur: React.FC = () => {
  const t = useT(), k = q(t, 22.4, 22.62, E.doux), r1 = q(t, 22.44, 23.1, E.doux), r2 = q(t, 22.86, 23.36, E.doux), hl = q(t, 22.52, 22.68, lin), tour = mix(-5, 3, q(t, 21.95, 23.9, lin));
  return (<Contenu de={21.9} a={23.88} x0={470} y0={207} w0={808}>
    <T x={514} y={266} s={41} g={600}>Commande fournisseur</T>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
      <defs><clipPath id="c11"><circle cx={CX} cy={CY} r={RR} /></clipPath><radialGradient id="r11" cx=".36" cy=".26" r=".82"><stop offset="0" stopColor="#f4f5f7" /><stop offset=".6" stopColor="#dfe2e7" /><stop offset="1" stopColor="#b9bfc9" /></radialGradient><radialGradient id="o11" cx=".4" cy=".34" r=".68"><stop offset=".62" stopColor="#5a6474" stopOpacity="0" /><stop offset="1" stopColor="#5a6474" stopOpacity=".34" /></radialGradient></defs>
      <circle cx={CX} cy={CY} r={RR} fill="url(#r11)" />
      <g clipPath="url(#c11)"><g transform={`rotate(${tour} ${CX} ${CY})`}>
        {Array.from({ length: 15 }).map((_, i) => <React.Fragment key={i}><line x1={600 + i * 40} y1="280" x2={560 + i * 40} y2="830" stroke="#c3c9d2" strokeWidth="1.2" /><line x1="600" y1={300 + i * 40} x2="1160" y2={276 + i * 40} stroke="#c3c9d2" strokeWidth="1.2" /></React.Fragment>)}
        {/* rues, îlots, parc */}
        <path d="M600 556 C700 540 760 566 860 560 S1040 500 1150 520" fill="none" stroke="#fff" strokeWidth="20" /><path d="M742 280 C760 380 700 470 716 590 S690 760 640 840" fill="none" stroke="#fff" strokeWidth="17" /><path d="M960 300 C930 400 980 480 960 590 S1000 760 990 840" fill="none" stroke="#fff" strokeWidth="15" /><path d="M640 420 C760 400 900 430 1130 380" fill="none" stroke="#fff" strokeWidth="11" />
        {[[660, 470, 34, 40], [664, 606, 30, 46], [1010, 420, 54, 40], [1030, 470, 40, 28], [880, 470, 42, 42], [886, 350, 48, 38], [1000, 340, 40, 34], [780, 620, 56, 38], [850, 640, 44, 60], [1050, 570, 34, 50], [690, 350, 34, 40]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="5" fill="#fff" opacity=".78" stroke="#ccd1d9" strokeWidth="1" />)}
        <ellipse cx="896" cy="604" rx="0" ry="0" fill="#dfe8dc" />
        <Depot x={806} y={448} w={150} h={96} k={k} r={-4} /><Depot x={1008} y={640} w={112} h={78} k={0} r={5} />
        <path d={ROUTE} fill="none" stroke="#dc1846" strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - r1} /><path d={R2} fill="none" stroke="#dc1846" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 11" opacity={r2} />
        {r1 > 0.02 && r1 < 1 ? <circle r="10" fill="#dc1846" stroke="#fff" strokeWidth="3"><set attributeName="cx" to="0" /></circle> : null}
        <g style={{ offsetPath: `path("${ROUTE}")`, offsetDistance: `${r1 * 100}%`, offsetRotate: "auto" } as React.CSSProperties} opacity={q(t, 22.42, 22.52, lin)}><rect x="-19" y="-9" width="26" height="18" rx="3" fill="#17171a" stroke="#fff" strokeWidth="1.6" /><rect x="8" y="-8" width="12" height="16" rx="3" fill="#dc1846" stroke="#fff" strokeWidth="1.6" /></g>
      </g></g>
      <circle cx={CX} cy={CY} r={RR} fill="url(#o11)" /><circle cx={CX} cy={CY} r={RR - 0.7} fill="none" stroke="#c0c6cf" strokeWidth="1.4" />
    </svg>
    <div style={{ position: "absolute", left: 614, top: 676, width: 512, height: 230, borderRadius: 24, background: "rgba(255,255,255,.95)", boxShadow: "0 12px 34px rgba(40,50,60,.14), 0 0 0 1px rgba(224,226,230,.9)" }} />
    <T x={644} y={713} s={27} g={600}>Commande BC-0119</T>
    <div style={{ position: "absolute", left: 624, top: 844, width: 492, height: 50, borderRadius: 14, background: `rgba(247,205,214,${0.72 * hl})` }} />
    {([[Truck, "Papeteries Dumas", "Confirmée"], [Boxes, "Cartouche d'encre noire", "200"], [Warehouse, "Dépôt nord", "Jeudi"]] as const).map(([Ic, a, b], i) => <React.Fragment key={a}><Ic size={29} strokeWidth={2} color={["#2f6fe0", "#e0873a", "#c2123a"][i]} style={{ position: "absolute", left: 643, top: 750 + i * 52 }} /><T x={695} y={765 + i * 52} s={27.5} c="#2a2a2f" g={450} f={CARTE}>{a}</T><T x={1095} y={765 + i * 52} s={27.5} d="d" c="#ab0f34" g={600}>{b}</T></React.Fragment>)}
  </Contenu>);
};
