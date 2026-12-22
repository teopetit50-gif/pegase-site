import React from "react";
import { Plus } from "lucide-react";
import { Img, staticFile } from "remotion";
import { E, INTER, mix } from "../../kit/theme";
import { cles, Frappe, lin, q, useT } from "./outils";

/** 31,9 → 36,6 s. « Hier, dix logiciels. / Aujourd'hui, un seul. », puis la signature et le bouton qui se remplit sous le clic. */
const LB = 722, XB = 960 - LB / 2, YB = 480, HB = 140;
export const P16Fin: React.FC = () => {
  const t = useT(); if (t < 31.8) return null;
  const s1 = q(t, 33.9, 34.2, E.sortie), logo = q(t, 34.32, 34.66), bt = q(t, 34.44, 34.74), clic = 35.13, rem = q(t, clic, clic + 0.24, E.recul), xc = 940, col = rem > 0.4, bd = q(t, 34.62, 34.86);
  const cur = { x: cles(t, [[34.5, 1250], [34.68, 1190], [34.98, 942], [36, 940]], E.recul), y: cles(t, [[34.5, 1120], [34.68, 970], [34.98, 566], [36, 566]], E.recul) }, app = t < clic ? q(t, clic - 0.1, clic, lin) : 1 - q(t, clic, clic + 0.22), oc = 1 - q(t, 35.42, 35.6, lin);
  const lettres = (s: string, de: number, pas: number) => [...s].map((ch, i) => { const a = q(t, de + i * pas, de + i * pas + 0.18, E.doux); return <span key={i} style={{ display: "inline-block", opacity: a, filter: a < 0.95 ? `blur(${(1 - a) * 9}px)` : undefined }}>{ch}</span>; });
  const Interieur: React.FC<{ blanc?: boolean }> = ({ blanc }) => <div style={{ position: "absolute", left: 0, top: 0, width: LB, height: HB, fontFamily: INTER, fontWeight: 500, fontSize: 49, letterSpacing: "-.045em", lineHeight: `${HB}px`, color: blanc ? "#fff" : "#161718", whiteSpace: "pre" }}>
    <Plus size={44} strokeWidth={2} color={blanc ? "#fff" : "#e0162a"} style={{ position: "absolute", left: 44, top: 48, opacity: q(t, 34.5, 34.7, lin) }} /><span style={{ position: "absolute", left: 112 }}>{lettres("Réserver un appel", 34.52, 0.014)}</span>
    <div style={{ position: "absolute", left: 519, top: 37, width: 3, height: 66, background: blanc ? "#fff" : "#e0162a", opacity: q(t, 34.72, 34.86, lin) }} /><span style={{ position: "absolute", left: 547, color: blanc ? "#fff" : "#6d706c" }}>{lettres("Offert", 34.76, 0.016)}</span></div>;
  return (<div style={{ position: "absolute", inset: 0 }}>
    {t < 34.25 ? <div style={{ position: "absolute", left: 0, right: 0, top: 187 - s1 * 90, opacity: 1 - s1, filter: s1 > 0.02 ? `blur(${s1 * 16}px)` : undefined }}><Frappe taille={82} couleur="#1f4024" chaud="#d8203f" interligne={1.12} finBloc={33.5} lignes={[[{ t: "Hier,", de: 31.86 }, { t: "dix", de: 31.96 }, { t: "logiciels.", de: 32.03 }], [{ t: "Aujourd'hui,", de: 32.32 }, { t: "un", de: 32.56 }, { t: "seul.", de: 32.68 }]]} /></div> : null}
    {logo > 0 ? <div style={{ position: "absolute", left: 960, top: 361, transform: `translate(-50%,-50%) scale(${mix(0.95, 1, logo)})`, display: "flex", alignItems: "center", filter: logo < 0.97 ? `blur(${(1 - logo) * 18}px)` : undefined, opacity: Math.min(1, logo * 1.3) }}>
      <div style={{ width: 93, height: 93, borderRadius: 21, background: "linear-gradient(180deg,#f8372a,#ec1100 45%)", position: "relative", boxShadow: "0 6px 18px rgba(236,17,0,.2)" }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: "17%", top: "17%", width: "66%" }} /></div>
      <span style={{ fontFamily: INTER, fontWeight: 600, fontSize: 104, letterSpacing: "-.055em", color: "#121213", margin: "0 26px 0 24px", lineHeight: 1.1 }}>Omega</span>
      <div style={{ width: 154, height: 76, borderRadius: 40, background: "linear-gradient(180deg,#f02c59,#ec1846)", color: "#fff", fontFamily: INTER, fontWeight: 600, fontSize: 50, letterSpacing: "-.02em", display: "grid", placeItems: "center", opacity: mix(0.5, 1, bd) }}><span style={{ opacity: bd }}>ERX</span></div></div> : null}
    {bt > 0 ? <div style={{ position: "absolute", left: XB, top: YB, width: LB, height: HB, borderRadius: HB / 2, overflow: "hidden", opacity: Math.min(1, bt * 1.3), transform: `scale(${mix(0.86, 1, bt) * (1 - 0.018 * app)},${mix(0.94, 1, bt) * (1 - 0.03 * app)})`, background: "linear-gradient(180deg,rgba(250,250,238,.72),rgba(238,242,222,.62))", backdropFilter: "blur(20px)", boxShadow: `inset 0 0 0 2px rgba(255,255,255,.66), 0 18px 44px rgba(${Math.round(mix(40, 200, rem))},${Math.round(mix(60, 30, rem))},30,${mix(0.16, 0.3, rem)})` }}>
      <Interieur />{rem > 0 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: Math.max(0, xc - XB - rem * 470), right: Math.max(0, LB - (xc - XB) - rem * 470), overflow: "hidden", borderRadius: col ? `${mix(40, 70, rem)}px / 70px` : 70, background: "linear-gradient(180deg,#f3210f,#ec1100 40%,#e81000)", boxShadow: "inset 0 0 0 2px rgba(255,120,100,.35)" }}><div style={{ position: "absolute", top: 0, left: -Math.max(0, xc - XB - rem * 470) }}><Interieur blanc /></div></div> : null}
    </div> : null}
    <div style={{ position: "absolute", left: 0, right: 0, top: 712 - 26, textAlign: "center", fontFamily: INTER, fontWeight: 500, fontSize: 40, letterSpacing: "-.04em", lineHeight: "52px", color: "#121511" }}>{t > 35.5 ? lettres("omegaai.fr", 35.56, 0.026) : null}</div>
    {t > 34.5 && oc > 0 ? <svg viewBox="0 0 24 24" style={{ position: "absolute", left: cur.x - 10, top: cur.y - 6, width: 78, height: 78, opacity: oc, transform: `scale(${1 - 0.16 * app})`, transformOrigin: "16% 10%", filter: "drop-shadow(0 6px 8px rgba(0,0,0,.28))" }}><path d="M4 2.5 L4 19.2 L8.2 15.4 L11 21.6 L14.2 20.2 L11.4 14.2 L17.2 13.8 Z" fill="#111" stroke="#fff" strokeWidth="1" strokeLinejoin="round" /></svg> : null}
  </div>);
};
