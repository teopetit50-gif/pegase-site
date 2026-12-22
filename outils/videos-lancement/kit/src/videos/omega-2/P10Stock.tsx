import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CARTE, CHIFFRE, E, melange, mix } from "../../kit/theme";
import { cles, lin, q, useT } from "./outils";
import { Contenu, T } from "./Carte";

/** 19,7 → 21,9 s. « Le stock est réservé. » : la courbe des articles réservés se trace, le compteur s'arrête sur 38. */
const PTS: [number, number][] = [[456, 634], [500, 622], [560, 596], [641, 571], [720, 567], [800, 566], [870, 562], [930, 552], [1000, 530], [1083, 494]];
const chemin = (() => { let d = `M${PTS[0]}`; for (let i = 1; i < PTS.length; i++) { const p = PTS[i - 1], q1 = PTS[i], a = PTS[i - 2] ?? p, b = PTS[i + 1] ?? q1; d += ` C${p[0] + (q1[0] - a[0]) / 6} ${p[1] + (q1[1] - a[1]) / 6} ${q1[0] - (b[0] - p[0]) / 6} ${q1[1] - (b[1] - p[1]) / 6} ${q1[0]} ${q1[1]}`; } return d; })();
const yDe = (x: number) => { const i = Math.max(1, PTS.findIndex((p) => x <= p[0])), a = PTS[i - 1], b = PTS[i]; return mix(a[1], b[1], Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0])))); };
export const P10Stock: React.FC = () => {
  const t = useT(), u = q(t, 19.84, 20.42, (x) => 1 - (1 - x) ** 1.9), xt = mix(456, 1083, u), f = q(t, 20.36, 20.56, E.doux), svol = q(t, 21.2, 21.4);
  return (<Contenu de={19.4} a={21.88} x0={333} y0={247} w0={826}>
    <T x={381} y={306} s={41} g={600}>Mouvements de stock</T>
    <div style={{ position: "absolute", left: 380, top: 363, display: "flex", alignItems: "center" }}><span style={{ fontFamily: CHIFFRE, fontWeight: 600, fontSize: 50, lineHeight: "56px", letterSpacing: "-.06em", minWidth: 58, textAlign: "right", color: melange("#c40f36", "#17171a", f) }}>{Math.round(38 * q(t, 19.82, 20.44, (x) => 1 - (1 - x) ** 2.2))}</span><span style={{ fontFamily: CARTE, fontSize: 30, fontWeight: 500, color: "#3a3a40", marginLeft: 12, position: "relative", top: 3 }}>articles</span></div>
    <T x={590} y={394} s={24} c="#128a53" o={f} style={{ display: "flex", alignItems: "center", gap: 5 }}><ArrowUpRight size={22} />réservés</T>
    <div style={{ position: "absolute", left: 782, top: 364, width: 325, height: 55, borderRadius: 28, background: "#ececee" }}><div style={{ position: "absolute", left: 111, top: 6, width: 104, height: 43, borderRadius: 22, background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,.10)" }} />{["Jour", "Semaine", "Mois"].map((x, i) => <T key={x} x={56 + i * 107} y={27.5} s={22} d="c" g={i === 1 ? 600 : 500} c={i === 1 ? "#17171a" : "#66666d"}>{x}</T>)}</div>
    {[45, 30, 15, 0].map((v, i) => <T key={v} x={441} y={458 + i * 74} s={22} d="d" c="#74747b" f={CHIFFRE}>{v}</T>)}
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
      <defs><linearGradient id="s10" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ee3a66" stopOpacity=".36" /><stop offset="1" stopColor="#ee3a66" stopOpacity=".03" /></linearGradient><clipPath id="c10"><rect x="440" y="430" width={xt - 440} height="260" /></clipPath><filter id="g10" x="-20%" y="-60%" width="140%" height="240%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      <line x1="458" y1="680" x2="1083" y2="680" stroke="#dcdce0" strokeWidth="1.6" />
      <g clipPath="url(#c10)"><path d={`${chemin} L1083 680 L456 680Z`} fill="url(#s10)" /><path d={chemin} fill="none" stroke="#f0547c" strokeWidth="13" opacity={0.5} filter="url(#g10)" /><path d={chemin} fill="none" stroke="#bf0f3c" strokeWidth="5.6" strokeLinecap="round" /></g>
      {u > 0 ? <><circle cx={xt} cy={yDe(xt)} r={mix(26, 9, q(t, 20.36, 20.5, lin))} fill="#ee3a66" opacity={0.28 * (1 - q(t, 20.44, 20.6, lin))} /><circle cx={xt} cy={yDe(xt)} r={mix(8, 10.5, svol)} fill="#bf0f3c" stroke="#fff" strokeWidth="2.4" /></> : null}
      {svol > 0 ? <circle cx={1083} cy={494} r={24 * svol} fill="rgba(240,120,146,.18)" stroke="#c81d40" strokeOpacity=".7" strokeWidth="2" /> : null}
    </svg>
    {["Lun.", "Mar.", "Mer.", "Jeu."].map((x, i) => <T key={x} x={484 + i * 189} y={720} s={21} d="c" c="#74747b">{x}</T>)}
    <div style={{ position: "absolute", left: 779, top: 784, transform: "translate(-50%,-50%)", fontSize: 26, whiteSpace: "pre", color: "#66666d", fontWeight: 500 }}><b style={{ color: "#17171a", fontWeight: 600 }}>38 articles</b> pour Lemaire   ·   <b style={{ color: "#17171a", fontWeight: 600 }}>Dépôt nord</b></div>
  </Contenu>);
};
void cles;
