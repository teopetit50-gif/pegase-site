import React from "react";
import { AbsoluteFill } from "remotion";
import { Tag, Truck } from "lucide-react";
import { E, GEIST, mix, p, useF } from "../../kit/theme";
import { Feu, Mer } from "./Mer";
import { traitFacture } from "./Facture";
import { ACCENT, Etiquette, Titre } from "./pieces";

const H0 = 452, MOIS = ["Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov."];
const pas = (u: number, c: number, l = 0.13) => { const t = Math.min(1, Math.max(0, (u - c + l / 2) / l)); return t * t * (3 - 2 * t); };
/** L'écart entre prix de vente (l'horizon) et prix d'achat, en px : il se referme par paliers, comme une hausse de tarif. */
const ecart = (x: number) => { const u = x / 1920; return 428 - 128 * pas(u, 0.24) - 116 * pas(u, 0.46) - 100 * pas(u, 0.66) - 34 * pas(u, 0.84); };

export const Marge: React.FC = () => {
  const f = useF(), T = f / 30, derive = (f - 700) * 0.09, h = H0 + derive;
  const tr = traitFacture(Math.min(f, 704)), et = p(f, 688, 18, E.recul), x0 = mix(tr.x0, -40, et), x1 = mix(tr.x1, 1960, et), yT = mix(tr.y, h, et);
  const tete = mix(-60, 1610, p(f, 712, 92, (t) => t * t * (3 - 2 * t) * 0.55 + t * 0.45)), ferme = 1 - p(f, 827, 15, E.recul), ouvre = p(f, 706, 16, E.arrivee);
  const Y = (x: number) => h + ecart(x) * ferme * ouvre; const pts: string[] = []; for (let x = -40; x <= tete; x += 12) pts.push(`${x} ${Y(x).toFixed(1)}`); pts.push(`${tete.toFixed(1)} ${Y(tete).toFixed(1)}`);
  const haut = ecart(tete) * ferme * ouvre, fini = 1 - p(f, 826, 8, E.doux), entre = p(f, 690, 14, E.doux), aire = `M-40 ${h} L${tete} ${h} L${tete} ${Y(tete)} L${[...pts].reverse().join(" L")} Z`;
  const feux: Feu[] = [[-9, 60], [7.5, 48], [15, 95], [-19, 105], [2.5, 140], [-3.5, 36], [11.2, 33]].map(([x, z], i) => ({ x, y: 0.28, z, i: 0.5 + 0.12 * Math.sin(T * 2.2 + i * 2), r: 0.075 }));
  const fEcr = Math.min(172, haut * 0.52), motX = Math.min(tete - fEcr * 1.62, tete - 40), blanc = p(f, 838, 16, E.recul);
  return <AbsoluteFill style={{ overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: entre }}><Mer t={T + 5} cam={{ x: (f - 700) * 0.006, y: 4.6, z: 0, h, F: 2300 }} feux={feux} nuit={0.62} /></AbsoluteFill>
    <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}><defs>
      <linearGradient id="ec" gradientUnits="userSpaceOnUse" x1="0" y1={h} x2="0" y2={h + 430}><stop offset="0" stopColor="#ff7a35" stopOpacity=".95" /><stop offset=".45" stopColor={ACCENT} stopOpacity=".72" /><stop offset="1" stopColor="#e2591c" stopOpacity=".46" /></linearGradient>
      <pattern id="tr" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12 V0" stroke="#fff" strokeOpacity=".13" strokeWidth="1.5" /></pattern></defs>
      {tete > 0 ? <><path d={aire} fill="url(#ec)" style={{ filter: "drop-shadow(0 0 26px rgba(255,120,50,.35))" }} /><path d={aire} fill="url(#tr)" /></> : null}
      {/* le trait orange de la facture devient l'horizon, puis le prix de vente */}
      <path d={`M${x0} ${yT} H${x1}`} stroke={et < 1 || ferme < 0.12 ? "#ff8a45" : "#fff"} strokeWidth={mix(7, 3.5, et) + (1 - ferme) * 4} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 9px rgba(255,190,130,.8))" }} />
      {tete > 0 ? <path d={`M${pts.join(" L")}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" opacity={0.96} /> : null}
      <g opacity={fini}>{MOIS.map((_, i) => { const x = 150 + i * 178, vu = p(f, 0, 1) * (tete > x ? 1 : 0); return <React.Fragment key={i}><circle cx={x} cy={h} r={5} fill="#fff" opacity={mix(0.5, 1, vu) * et} /><circle cx={x} cy={Y(x)} r={6} fill="#fff" opacity={vu} /></React.Fragment>; })}</g>
      {tete > 60 && fini > 0 ? <g opacity={fini} stroke="#fff" strokeWidth={2.5}><path d={`M${tete} ${h + 5} V${Y(tete) - 5}`} strokeDasharray="1 9" strokeLinecap="round" /><circle cx={tete} cy={Y(tete)} r={11} fill={ACCENT} strokeWidth={4} /><circle cx={tete} cy={h} r={11} fill="#fff" stroke="none" /></g> : null}
    </svg>
    <div style={{ opacity: fini }}>{MOIS.map((m, i) => { const x = 150 + i * 178; return <span key={m} style={{ position: "absolute", left: x - 60, width: 120, textAlign: "center", top: 1010, fontFamily: GEIST, fontSize: 25, fontWeight: 500, color: "#fff", letterSpacing: "-0.01em", opacity: (tete > x ? 0.95 : 0.4) * p(f, 704 + i * 2, 12) }}>{m}</span>; })}
      {tete > 260 ? <span style={{ position: "absolute", left: motX, top: h + haut / 2, transform: "translate(-50%,-54%)", fontFamily: GEIST, fontWeight: 600, fontSize: fEcr, letterSpacing: "-0.05em", lineHeight: 1, color: "#fff", opacity: p(tete, 260, 160), whiteSpace: "nowrap" }}>Marge</span> : null}
      <Etiquette x={tete + 26} y={h - 8} s={0.9} o={p(f, 726, 16, (t) => t)} I={Tag} titre="Prix de vente" sous="Inchangé" tige={30} cote={0} />
      <Etiquette x={tete + 26} y={Math.min(1000, Y(tete) + 154)} s={0.9} o={p(f, 733, 16, (t) => t)} I={Truck} titre="Prix d’achat" sous="Papeteries Dumas" tige={0} cote={0} orange />
    </div>
    <Titre lignes={[["Ce fournisseur a augmenté ses prix."]]} de={706} a={764} taille={98} style={{ left: 112, top: 108 }} ombre="0 2px 30px rgba(20,12,6,.35)" />
    {f > 768 ? <Titre lignes={[["Vos prix de vente n’ont pas bougé."]]} de={773} a={824} taille={98} style={{ left: 112, top: 108 }} ombre="0 2px 30px rgba(20,12,6,.35)" /> : null}
    {/* l'écart refermé s'ouvre en page blanche */}
    {blanc > 0 ? <div style={{ position: "absolute", left: -60, right: -60, top: h - mix(3, 760, blanc), height: mix(6, 1700, blanc), background: "#fff", boxShadow: `0 0 ${mix(20, 90, blanc)}px ${mix(6, 40, blanc)}px rgba(255,${Math.round(mix(150, 246, blanc))},${Math.round(mix(80, 236, blanc))},.9)` }} /> : null}
  </AbsoluteFill>;
};
