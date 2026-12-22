import React from "react";
import { FileText, FolderClosed, LucideIcon, Printer } from "lucide-react";
import { Montant, Puce } from "../../kit/Cartes";
import { CARTE, C, E, GEIST, mix, p, useF } from "../../kit/theme";
import { ACCENT } from "./pieces";

/** Les matières des tuiles de cette vidéo : l'eau, la nuit, le couchant, le sable. [haut, bas] */
export const MATIERE = { eau: ["#4f8088", "#24474d"], nuit: ["#45464c", "#17181b"], couchant: ["#ff9b58", "#ea5f1b"], sable: ["#d8b594", "#a97c55"], brume: ["#b9b4ad", "#8a847c"] } as const;
export type Matiere = keyof typeof MATIERE;
export const Pastille: React.FC<{ I: LucideIcon; m: Matiere; taille?: number; style?: React.CSSProperties }> = ({ I, m, taille = 56, style }) => <Puce taille={taille} couleurs={MATIERE[m]} style={style}><I size={taille * 0.5} strokeWidth={2.1} /></Puce>;

/** Les trois articles de Papeteries Dumas : mêmes tuiles sur la facture, dans la question et dans la liste. Prix publiés sur le site. */
export const ARTICLES: { nom: string; sous: string; achat: string; vente: string; marge: number; I: LucideIcon; m: Matiere }[] = [
  { nom: "Cartouche d’encre noire", sous: "Réf. CE-N01", achat: "6,20", vente: "8,90", marge: 0.78, I: Printer, m: "nuit" },
  { nom: "Ramette A4, carton de 5", sous: "Papier", achat: "48,00", vente: "62,00", marge: 0.66, I: FileText, m: "eau" },
  { nom: "Classeur à levier", sous: "Rangement", achat: "2,40", vente: "3,45", marge: 0.72, I: FolderClosed, m: "sable" },
];
export const Euros: React.FC<{ v: string; taille: number; de?: number; couleur?: string; doux?: string; graisse?: number; style?: React.CSSProperties }> = ({ v, ...r }) => <Montant valeur={v} unite="€" serre doux="#9a948c" {...r} />;

/** Le mot d'Omega, accroché au bord d'une fiche : point orange, phrase, une ligne où l'essentiel reste noir. */
export const Bulle: React.FC<{ x: number; y: number; w: number; de: number; titre: string; children: React.ReactNode }> = ({ x, y, w, de, titre, children }) => { const f = useF(), t = p(f, de, 13), pouls = 0.5 + 0.5 * Math.sin((f - de) / 5.2); if (f < de) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", padding: "30px 30px 32px 74px", background: "#fff", borderRadius: 30, boxShadow: "0 0 0 1px rgba(40,26,14,.05), 0 3px 8px rgba(40,26,14,.10), 0 40px 70px -22px rgba(40,26,14,.50)", opacity: Math.min(1, t * 2), transform: `translateX(${(1 - t) * -46}px) scale(${mix(0.86, 1, t)})`, transformOrigin: "0% 50%", filter: t < 0.9 ? `blur(${(1 - t) * 8}px)` : undefined, fontFamily: GEIST }}>
    <svg width="22" height="44" viewBox="0 0 22 44" style={{ position: "absolute", left: -20, top: 36 }}><path d="M22 0C22 12 14 15 3.500 19.500a2.700 2.700 0 0 0 0 5C14 29 22 32 22 44Z" fill="#fff" /></svg>
    <span style={{ position: "absolute", left: 33, top: 47, width: 17, height: 17, borderRadius: 9, background: ACCENT, boxShadow: `0 0 0 ${7 + 3 * pouls}px rgba(240,112,44,.20)` }} />
    <b style={{ fontSize: 41, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.1, color: C.encre, display: "block", whiteSpace: "nowrap" }}>{titre}</b><span style={{ fontSize: 27, fontWeight: 450, color: "#8d877f", letterSpacing: "-0.022em", lineHeight: 1.28, display: "block", marginTop: 10 }}>{children}</span></div>; };

/** Petite carte de lecture d'un point de courbe. */
export const Lecture: React.FC<{ x: number; y: number; t: number; titre: string; children: React.ReactNode }> = ({ x, y, t, titre, children }) => t <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, padding: "13px 20px 14px", borderRadius: 18, background: "linear-gradient(180deg,#34312e,#191715)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.16), 0 16px 30px -10px rgba(30,20,12,.55)", color: "#fff", fontFamily: CARTE, whiteSpace: "nowrap", opacity: t, transform: `translateY(${(1 - t) * 14}px) scale(${mix(0.9, 1, t)})`, transformOrigin: "0 100%" }}><span style={{ display: "block", fontSize: 21, fontWeight: 500, color: "#b9b3ab", lineHeight: 1.2 }}>{titre}</span><span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 27, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 3 }}>{children}</span></div>;

/** Les deux prix, en petit : la vente ne bouge pas, l'achat monte, l'écart se referme. Mêmes paliers que le plan de la mer. */
export const EcartMini: React.FC<{ w: number; h: number; de: number; clair?: boolean }> = ({ w, h, de, clair }) => { const f = useF(), t = p(f, de, 26, (x) => 1 - (1 - x) ** 2), id = `em${React.useId().replace(/[^a-z0-9]/gi, "")}`, pal = (u: number) => [[0.24, 0.3], [0.46, 0.27], [0.66, 0.23], [0.84, 0.08]].reduce((s, [c, a]) => { const k = Math.min(1, Math.max(0, (u - c + 0.08) / 0.16)); return s - a * k * k * (3 - 2 * k); }, 1);
  const y0 = 10, X = (u: number) => 8 + u * (w - 24), Y = (u: number) => y0 + (h - 22) * pal(u), pts: string[] = []; for (let u = 0; u <= t + 1e-6; u += 0.02) pts.push(`${X(u).toFixed(1)} ${Y(u).toFixed(1)}`); const u1 = Math.min(1, Math.floor(t / 0.02) * 0.02);
  return <svg width={w} height={h} style={{ display: "block", overflow: "visible" }}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a45" stopOpacity=".62" /><stop offset="1" stopColor="#f0702c" stopOpacity=".12" /></linearGradient></defs>
    <path d={`M${X(0)} ${y0} H${X(u1)} V${Y(u1)} L${[...pts].reverse().join(" L")} Z`} fill={`url(#${id})`} /><path d={`M${X(0)} ${y0} H${X(u1)}`} stroke={clair ? "#1d1a17" : "#fff"} strokeWidth={5} strokeLinecap="round" /><path d={`M${pts.join(" L")}`} fill="none" stroke="#ff8a45" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <text x={X(0) + 22} y={y0 + h * 0.36} fontSize="29" fontWeight="600" letterSpacing="-0.03em" fill="#fff" fontFamily={GEIST} opacity={p(f, de + 8, 10)}>Marge</text><circle cx={X(u1)} cy={y0} r={8} fill={clair ? "#1d1a17" : "#fff"} opacity={t > 0.05 ? 1 : 0} /><circle cx={X(u1)} cy={Y(u1)} r={8} fill="#ff8a45" opacity={t > 0.05 ? 1 : 0} /></svg>; };

/** Note blanche plantée sur un point : tuile pleine, deux lignes, un petit dessin. sens : la note est au-dessus (-1) ou au-dessous (1) du point (x, y). */
export const Note: React.FC<{ x: number; y: number; sens: -1 | 1; de: number; I: LucideIcon; m: Matiere; titre: string; sous: string; dessin?: "plat" | "monte"; w?: number }> = ({ x, y, sens, de, I, m, titre, sous, dessin, w = 420 }) => { const f = useF(), t = p(f, de, 13); if (f < de) return null; const gx = Math.min(1884 - w / 2, x + w / 2 - 62), dx = x - gx, tr = p(f, de + 6, 18, E.doux), D = dessin === "monte" ? "M5 39 H22 C30 39 30 27 38 27 H48 C56 27 56 14 64 14 C71 14 71 6 79 6" : "M5 22 H79";
  return <div style={{ position: "absolute", left: gx - w / 2, top: y, width: w, height: 104, transform: `translateY(${sens < 0 ? "-100%" : "0"}) translateY(${(1 - t) * 26 * -sens}px) scale(${mix(0.86, 1, t)})`, transformOrigin: `${w / 2 + dx}px ${sens < 0 ? "100%" : "0"}`, opacity: Math.min(1, t * 2), filter: t < 0.9 ? `blur(${(1 - t) * 7}px)` : undefined, fontFamily: GEIST }}>
    <svg width="44" height="22" viewBox="0 0 44 22" style={{ position: "absolute", left: w / 2 + dx - 22, [sens < 0 ? "bottom" : "top"]: -19, transform: sens < 0 ? "rotate(180deg)" : undefined }}><path d="M0 22C12 22 15 14 19.500 3.500a2.700 2.700 0 0 1 5 0C29 14 32 22 44 22Z" fill="#fff" /></svg>
    <div style={{ position: "absolute", inset: 0, borderRadius: 28, background: "#fff", boxShadow: "0 0 0 1px rgba(40,26,14,.05), 0 3px 8px rgba(30,18,10,.16), 0 34px 56px -20px rgba(30,18,10,.62)", display: "flex", alignItems: "center", gap: 18, padding: "0 24px 0 18px" }}>
      <Pastille I={I} m={m} taille={68} /><span style={{ flex: 1, whiteSpace: "nowrap" }}><b style={{ display: "block", fontSize: 31, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.12, color: C.encre }}>{titre}</b><span style={{ fontSize: 24.5, fontWeight: 450, letterSpacing: "-0.02em", color: "#8d877f" }}>{sous}</span></span>
      {dessin ? <svg width="84" height="44" viewBox="0 0 84 44" style={{ overflow: "visible" }}><path d={D} pathLength={1} strokeDasharray={`${tr} 2`} fill="none" stroke={dessin === "monte" ? ACCENT : "#8a847c"} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="79" cy={dessin === "monte" ? 6 : 22} r={7.5 * p(f, de + 21, 6)} fill="#fff" stroke={dessin === "monte" ? ACCENT : "#8a847c"} strokeWidth="4.500" /></svg> : null}
    </div></div>; };
