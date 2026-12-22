import React from "react";
import { AbsoluteFill } from "remotion";
import { Tag, Truck } from "lucide-react";
import { E, GEIST, amorti, mix, ms, p, useF } from "../../kit/theme";
import { Feu, Mer } from "./Mer";
import { traitFacture } from "./Facture";
import { Note } from "./cartes4";
import { ACCENT, Titre } from "./pieces";

const H0 = 452, MOIS = ["Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov."];
const pas = (u: number, c: number, l = 0.13) => { const t = Math.min(1, Math.max(0, (u - c + l / 2) / l)); return t * t * (3 - 2 * t); };
/** L'écart entre prix de vente (l'horizon) et prix d'achat, en px : il se referme par paliers, comme une hausse de tarif. */
const ecart = (x: number) => { const u = x / 1920; return 428 - 128 * pas(u, 0.24) - 116 * pas(u, 0.46) - 100 * pas(u, 0.66) - 34 * pas(u, 0.84); };

/** Coupe au pic de la poussée : le trait de la facture est déjà l’horizon. */
export const COUPE2 = 702;
export const Marge: React.FC = () => {
  const f = useF(), T = f / 30, derive = (f - 700) * 0.09, h = mix(traitFacture(Math.min(f, COUPE2)).y, H0 + derive, p(f, 692, 20, E.recul));
  const tr = traitFacture(Math.min(f, COUPE2)), et = p(f, 692, 9.5, E.chute), x0 = mix(tr.x0, -40, et), x1 = mix(tr.x1, 1960, et), yT = h;
  const tete = mix(-60, 1610, p(f, 712, 92, (t) => t * t * (3 - 2 * t) * 0.55 + t * 0.45)), ferme = 1 - p(f, 827, 15, E.recul), ouvre = p(f, 706, 16, E.arrivee);
  const Y = (x: number) => h + ecart(x) * ferme * ouvre; const pts: string[] = []; for (let x = -40; x <= tete; x += 12) pts.push(`${x} ${Y(x).toFixed(1)}`); pts.push(`${tete.toFixed(1)} ${Y(tete).toFixed(1)}`);
  const haut = ecart(tete) * ferme * ouvre, fini = 1 - p(f, 826, 8, E.doux), arrive = 1 - amorti(f, COUPE2 - 1, ms(290)), aire = `M-40 ${h} L${tete} ${h} L${tete} ${Y(tete)} L${[...pts].reverse().join(" L")} Z`;
  const feux: Feu[] = [[-9, 60], [7.5, 48], [15, 95], [-19, 105], [2.5, 140], [-3.5, 36], [11.2, 33]].map(([x, z], i) => ({ x, y: 0.28, z, i: 0.5 + 0.12 * Math.sin(T * 2.2 + i * 2), r: 0.075 }));
  const fEcr = Math.max(1, Math.min(172, haut * 0.52, (tete - 64) / 2.84)), motX = tete - fEcr * 1.41 - 22, blanc = p(f, 838, 12, E.milieu);
  return <AbsoluteFill style={{ overflow: "hidden" }}>
    <AbsoluteFill style={{ display: f < COUPE2 ? "none" : undefined }}><Mer t={T + 5} cam={{ x: (f - 700) * 0.006, y: 4.6, z: -20 * arrive, h, F: 2300 * (1 - 0.42 * arrive) }} feux={feux} nuit={0.62} /></AbsoluteFill>
    {/* la coupe : la lumière du trait se répand sur l’eau */}
    {f >= COUPE2 && f < 730 ? <div style={{ position: "absolute", left: 0, right: 0, top: h - 420, height: 840, opacity: Math.exp(-(f - COUPE2) / 6), background: "linear-gradient(180deg, transparent, rgba(255,150,84,.34) 34%, rgba(255,226,190,.95) 50%, rgba(255,150,84,.42) 66%, transparent)" }} /> : null}
    <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}><defs>
      <linearGradient id="ec" gradientUnits="userSpaceOnUse" x1="0" y1={h} x2="0" y2={h + 430}><stop offset="0" stopColor="#ff7a35" stopOpacity=".95" /><stop offset=".45" stopColor={ACCENT} stopOpacity=".72" /><stop offset="1" stopColor="#e2591c" stopOpacity=".46" /></linearGradient>
      <pattern id="tr" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12 V0" stroke="#fff" strokeOpacity=".13" strokeWidth="1.5" /></pattern></defs>
      {tete > 0 ? <><path d={aire} fill="url(#ec)" style={{ filter: "drop-shadow(0 0 26px rgba(255,120,50,.35))" }} /><path d={aire} fill="url(#tr)" /></> : null}
      {/* le trait orange de la facture devient l'horizon, puis le prix de vente */}
      <path d={`M${x0} ${yT} H${x1}`} stroke={f < COUPE2 || ferme < 0.12 ? "#ff8a45" : "#fff"} strokeWidth={mix(7, 3.5, p(f, COUPE2, 6)) + (1 - ferme) * 4} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 9px rgba(255,190,130,.8))" }} />
      {tete > 0 ? <path d={`M${pts.join(" L")}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" opacity={0.96} /> : null}
      <g opacity={fini}>{MOIS.map((_, i) => { const x = 150 + i * 178, vu = p(f, 0, 1) * (tete > x ? 1 : 0); return <React.Fragment key={i}><circle cx={x} cy={h} r={5} fill="#fff" opacity={mix(0.5, 1, vu) * p(f, COUPE2, 8)} /><circle cx={x} cy={Y(x)} r={6} fill="#fff" opacity={vu} /></React.Fragment>; })}</g>
      {tete > 60 && fini > 0 ? <g opacity={fini} stroke="#fff" strokeWidth={2.5}><path d={`M${tete} ${h + 5} V${Y(tete) - 5}`} strokeDasharray="1 9" strokeLinecap="round" /><circle cx={tete} cy={Y(tete)} r={11} fill={ACCENT} strokeWidth={4} /><circle cx={tete} cy={h} r={11} fill="#fff" stroke="none" /></g> : null}
    </svg>
    <div style={{ opacity: fini }}>{MOIS.map((m, i) => { const x = 150 + i * 178; return <span key={m} style={{ position: "absolute", left: x - 60, width: 120, textAlign: "center", top: 1010, fontFamily: GEIST, fontSize: 25, fontWeight: 500, color: "#fff", letterSpacing: "-0.01em", opacity: (tete > x ? 0.95 : 0.4) * p(f, 704 + i * 2, 12) }}>{m}</span>; })}
      {tete > 260 ? <span style={{ position: "absolute", left: motX, top: h + haut / 2, transform: "translate(-50%,-54%)", fontFamily: GEIST, fontWeight: 600, fontSize: fEcr, letterSpacing: "-0.05em", lineHeight: 1, color: "#fff", opacity: p(tete, 260, 160), whiteSpace: "nowrap" }}>Marge</span> : null}
      <Note x={tete} y={h - 40} sens={-1} de={726} I={Tag} m="nuit" titre="Prix de vente" sous="Inchangé" dessin="plat" w={416} />
      <Note x={tete} y={Math.min(886, Y(tete) + 40)} sens={1} de={733} I={Truck} m="couchant" titre="Prix d’achat" sous="Papeteries Dumas" dessin="monte" w={452} />
    </div>
    <Titre lignes={[["Ce fournisseur a augmenté ses prix."]]} de={709} a={766} taille={98} style={{ left: 112, top: 108 }} ombre="0 2px 30px rgba(20,12,6,.35)" />
    {f > 769 ? <Titre lignes={[["Vos prix de vente n’ont pas bougé."]]} de={770} a={831} taille={98} style={{ left: 112, top: 108 }} ombre="0 2px 30px rgba(20,12,6,.35)" /> : null}
    {/* l'écart refermé s'ouvre en page blanche */}
    {blanc > 0 ? <div style={{ position: "absolute", left: -60, right: -60, top: h - mix(3, 760, blanc), height: mix(6, 1700, blanc), background: "linear-gradient(180deg, #ff9a5c 0%, #ffbd90 12%, #ffe3cd 24%, #fff8f2 36%, #ffffff 45%, #fff6ef 56%, #ffdcc2 70%, #ffbd90 84%, #ff9a5c 100%)", maskImage: "linear-gradient(180deg, transparent, #000 15%, #000 85%, transparent)", boxShadow: `0 0 ${mix(20, 90, blanc)}px ${mix(6, 40, blanc)}px rgba(255,${Math.round(mix(150, 246, blanc))},${Math.round(mix(80, 236, blanc))},.9)` }} /> : null}
  </AbsoluteFill>;
};
