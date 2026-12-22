import React from "react";
import { AbsoluteFill } from "remotion";
import { Mail, MessageSquareOff, PhoneOff } from "lucide-react";
import { CARTE, CHIFFRE, E, GEIST, mix, p, useF } from "../../kit/theme";
import { Fond } from "./Fond";
import { fil } from "./monde";
import { ACCENT, Titre } from "./pieces";

const MOIS = ["Déc.", "Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov."];
const V = [0.44, 0.6, 0.5, 0.7, 0.56, 0.66, 0.6, 0.8, 0.7], BAS = 474;
const cx = (i: number) => 100 + i * 96, cy = (v: number) => BAS - v * 224;
/** Place de la fiche à l'écran : macro qui longe la courbe, puis recul. */
const vue = (f: number) => {
  const a = fil(f, [{ f: 396, x: -128, y: -232, s: 2.3 }, { f: 414, x: -140, y: -232, s: 2.3 }, { f: 446, x: -640, y: -226, s: 2.3 }, { f: 480, x: -1190, y: -220, s: 2.3 }, { f: 520, x: -1300, y: -216, s: 2.3 }]);
  const t = p(f, 517, 24, E.recul), lent = Math.max(0, f - 534) * 0.32, s = p(f, 562, 15, E.sortie);
  return { x: mix(a.x, 66, t) - lent - s * 2300, y: mix(a.y, 112, t) - lent * 0.4, s: mix(a.s, 1.12, t) * (1 + Math.max(0, f - 534) * 0.0004), t, s2: s };
};
export const pointCourbe = (i: number, f: number) => { const v = vue(f); return { x: v.x + v.s * cx(i), y: v.y + v.s * cy(V[i]) }; };
const chemin = (pts: { x: number; y: number }[]) => { let d = `M${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], k = (b.x - a.x) * 0.42; d += ` C${(a.x + k).toFixed(2)} ${a.y.toFixed(2)} ${(b.x - k).toFixed(2)} ${b.y.toFixed(2)} ${b.x.toFixed(2)} ${b.y.toFixed(2)}`; } return d; };

const Ligne: React.FC<{ date: string; quoi: string; droite: string; fort?: boolean; t: number }> = ({ date, quoi, droite, fort, t }) => <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "15px 0", borderTop: "1.5px solid #eeebe6", opacity: t, transform: `translateY(${(1 - t) * 14}px)` }}>
  <span style={{ width: 78, color: "#8b857d", fontSize: 20 }}>{date}</span><span style={{ flex: 1, fontSize: 21, color: "#1d1a17", fontWeight: fort ? 600 : 400 }}>{quoi}</span><span style={{ fontSize: fort ? 20 : 19, fontFamily: fort ? CHIFFRE : CARTE, color: fort ? "#1d1a17" : "#8b857d" }}>{droite}</span></div>;

export const Client: React.FC<{ sansFond?: boolean }> = ({ sansFond }) => {
  const f = useF(), v = vue(f), pts = V.map((_, i) => pointCourbe(i, f)), trace = p(f, 368, 30, E.doux), ouvre = p(f, 397, 17, E.recul), carte = p(f, 520, 18, E.doux);
  const vers = (x: number, y: number) => ({ left: v.x + v.s * x, top: v.y + v.s * y });
  const vide = (i: number) => p(f, 474 + (i - 9) * 7, 12), pouls = 0.5 + 0.5 * Math.sin((f - 480) / 5.2);
  const larg = 2.6 * v.s * mix(1, 1.18, 1 - ouvre), dern = pts[8], choc = p(f, 470, 26, E.arrivee);
  return <AbsoluteFill style={{ overflow: "hidden" }}>
    {f > 505 && !sansFond ? <Fond nuit={0.12} pan={(f - 540) * 0.012 + v.s2 * 7} graine="c" h={520} flou={mix(24, 30, v.s2)} /> : null}
    {/* la lueur de la courbe grandit jusqu'à devenir le papier de la fiche */}
    {ouvre > 0 && f < 416 ? <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, overflow: "visible", filter: `blur(${mix(14, 46, ouvre)}px)` }}><path d={chemin([{ x: pts[0].x - 500, y: pts[0].y }, ...pts, { x: pts[8].x + 500, y: pts[8].y }])} fill="none" stroke={ouvre < 0.25 ? "#ffd9b8" : "#fff"} strokeWidth={6 + 2500 * ouvre * ouvre} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
    {ouvre > 0 ? <div style={{ position: "absolute", inset: 0, opacity: p(f, 405, 8, E.doux) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1256, height: 1240, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, borderRadius: 44, background: "#fff", boxShadow: `0 0 0 ${16 * carte}px rgba(255,247,236,${0.3 * carte}), 0 50px 120px rgba(30,18,10,${0.34 * carte})`, filter: v.s2 > 0.02 ? `blur(${v.s2 * 16}px)` : undefined, fontFamily: CARTE, color: "#1d1a17" }}>
        {v.t < 0.02 ? <div style={{ position: "absolute", left: -3000, top: -2000, width: 7000, height: 6000, background: "#fff" }} /> : null}
        {/* en-tête */}
        <div style={{ position: "absolute", left: 52, right: 52, top: 40, display: "flex", alignItems: "center", gap: 22, opacity: Math.max(0, v.t * 2 - 0.6) }}>
          <span style={{ width: 76, height: 76, borderRadius: 22, background: "linear-gradient(160deg,#3b4a4c,#26302f)", color: "#f6efe4", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 600 }}>L</span>
          <span style={{ flex: 1 }}><b style={{ fontSize: 37, fontWeight: 600, letterSpacing: "-0.01em", display: "block", lineHeight: 1.1 }}>Lemaire SAS</b><span style={{ fontSize: 21, color: "#8b857d" }}>Client · livré par le dépôt nord</span></span>
          <span style={{ fontSize: 20, fontWeight: 500, color: "#b04a16", background: "#fdeee3", borderRadius: 30, padding: "10px 20px" }}>Rien depuis trois mois</span>
        </div>
        <div style={{ position: "absolute", left: 52, right: 52, top: 138, display: "flex", gap: 44, fontSize: 22, color: "#8b857d", borderBottom: "1.5px solid #eeebe6", opacity: Math.max(0, v.t * 2 - 0.7) }}>
          {["Commandes", "Factures", "Échanges", "Contacts"].map((o, i) => <span key={o} style={{ padding: "0 2px 15px", color: i === 0 ? "#1d1a17" : undefined, fontWeight: i === 0 ? 600 : 400, boxShadow: i === 0 ? `0 3px 0 ${ACCENT}` : undefined }}>{o}</span>)}<span style={{ marginLeft: "auto", fontSize: 19 }}>12 derniers mois</span></div>
        {/* la grille du graphique */}
        {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 60, width: v.t > 0.004 ? 1136 : 2400, top: BAS - k * 72, height: 1, background: k ? "repeating-linear-gradient(90deg,#e9e5df 0 5px,transparent 5px 11px)" : "#dcd7cf" }} />)}
        {MOIS.map((m, i) => { const vu = i > 8, actif = i <= 8 && f > 414 && Math.abs(v.x + v.s * cx(i) - 1050) < 160 && f < 480; return <span key={m} style={{ position: "absolute", left: cx(i) - 60, width: 120, textAlign: "center", top: BAS + 18, fontSize: 18.5, fontWeight: actif || vu ? 600 : 400, color: vu ? (carte > 0.5 ? "#b04a16" : "#1d1a17") : actif ? "#1d1a17" : "#9b958d", opacity: vu ? 0.25 + 0.75 * vide(i) : 1 }}>{m}</span>; })}
        {[9, 10, 11].map((i) => <React.Fragment key={i}><div style={{ position: "absolute", left: cx(i) - 25, top: BAS - 58 - 25 + 0, width: 50, height: 50, borderRadius: 25, border: `2px dashed rgba(240,112,44,${(0.45 + 0.35 * pouls) * vide(i)})`, transform: `scale(${mix(0.5, 1, vide(i))})`, boxSizing: "border-box", display: "grid", placeItems: "center", fontFamily: CHIFFRE, fontWeight: 500, fontSize: 19, color: `rgba(176,74,22,${vide(i)})` }}>0</div></React.Fragment>)}
        {/* le bas de la fiche */}
        <div style={{ position: "absolute", left: 52, top: 558, width: 610, opacity: Math.max(0, v.t * 2 - 0.8) }}>
          <b style={{ fontSize: 24, fontWeight: 600, display: "block", marginBottom: 14 }}>Dernières commandes</b>
          {([["18 août", "Classeurs, ramettes A4, cartouches", "421,20 €", true], ["16 juil.", "Ramettes A4, enveloppes C4", "Livrée"], ["17 juin", "Classeurs, cartouches", "Livrée"], ["19 mai", "Ramettes A4, cartouches", "Livrée"], ["16 avr.", "Classeurs, enveloppes C4", "Livrée"], ["18 mars", "Ramettes A4, classeurs", "Livrée"]] as [string, string, string, boolean?][]).map((l, i) => <Ligne key={i} date={l[0]} quoi={l[1]} droite={l[2]} fort={l[3]} t={p(f, 524 + i * 2.4, 12)} />)}
        </div>
        <div style={{ position: "absolute", left: 714, top: 558, width: 490, opacity: Math.max(0, v.t * 2 - 0.8) }}>
          <b style={{ fontSize: 24, fontWeight: 600, display: "block", marginBottom: 14 }}>Derniers échanges</b>
          {([[Mail, "21 août", "« Merci, tout est bien arrivé. »"], [PhoneOff, "Depuis", "Aucun appel."], [MessageSquareOff, "Depuis", "Aucun message."]] as const).map(([I, d, t], i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 0", borderTop: "1.5px solid #eeebe6", opacity: p(f, 528 + i * 3, 12) }}><span style={{ width: 46, height: 46, borderRadius: 14, background: i ? "#fdeee3" : "#f3f0eb", display: "grid", placeItems: "center" }}><I size={22} color={i ? "#c2571d" : "#5c564e"} strokeWidth={2} /></span><span><span style={{ display: "block", fontSize: 18, color: "#8b857d" }}>{d}</span><span style={{ fontSize: 21.5, fontWeight: i ? 600 : 400 }}>{t}</span></span></div>)}
        </div>
      </div>
    </div> : null}
    {/* la courbe : la même, de la mer à la fiche */}
    <div style={{ position: "absolute", inset: 0, filter: v.s2 > 0.02 ? `blur(${v.s2 * 16}px)` : undefined }}>
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}><defs><linearGradient id="sous" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ACCENT} stopOpacity=".20" /><stop offset="1" stopColor={ACCENT} stopOpacity="0" /></linearGradient></defs>
        {ouvre > 0 ? <path d={`${chemin(pts)} L${pts[8].x} ${v.y + v.s * BAS} L${pts[0].x} ${v.y + v.s * BAS} Z`} fill="url(#sous)" opacity={ouvre} /> : null}
        <path d={chemin(pts)} pathLength={1} fill="none" stroke={ACCENT} strokeWidth={larg * 2.6} strokeLinecap="round" strokeDasharray={`${trace} 2`} opacity={mix(0.55, 0.0, ouvre)} style={{ filter: "blur(11px)" }} />
        <path d={chemin(pts)} pathLength={1} fill="none" stroke={ouvre < 0.5 ? "#ff8a45" : ACCENT} strokeWidth={larg} strokeLinecap="round" strokeDasharray={`${trace} 2`} opacity={trace > 0 ? 1 : 0} />
        {pts.map((q, i) => { const s = p(f, 398 + i * 0.8, 12), d = i === 8, r = (d ? 7.4 : 5.4) * v.s * s; return <circle key={i} cx={q.x} cy={q.y} r={r} fill="#fff" stroke={ACCENT} strokeWidth={2.5 * v.s * s} />; })}
        {choc > 0 && choc < 1 ? <circle cx={dern.x} cy={dern.y} r={mix(8, 74, choc) * (v.s / 2.3) + 6} fill="none" stroke={ACCENT} strokeWidth={5 * (1 - choc)} opacity={1 - choc} /> : null}
      </svg>
    </div>
    {f > 410 && f < 490 ? <Titre lignes={[["Ce client commandait"], ["chaque mois."]]} de={[416, 426]} a={456} taille={120} couleur="#0f0f10" style={{ left: 112, top: 92 }} /> : null}
    {f > 466 && f < 524 ? <Titre lignes={[["Plus rien"], ["depuis trois mois."]]} de={[470, 478]} a={503} taille={120} couleur="#0f0f10" style={{ left: 880, top: 172 }} /> : null}
    {/* la bulle */}
    {f > 536 ? (() => { const t = p(f, 538, 15), s = v.s2; return <div style={{ position: "absolute", left: 1432 - s * 2400, top: 486, width: 446, boxSizing: "border-box", padding: "28px 26px 30px 68px", background: "#fff", borderRadius: 28, boxShadow: "0 26px 70px rgba(30,18,10,.30), 0 4px 14px rgba(30,18,10,.10)", opacity: Math.min(1, t * 2), transform: `translateX(${(1 - t) * -46}px) scale(${mix(0.86, 1, t)})`, transformOrigin: "0% 50%", filter: s > 0.02 ? `blur(${s * 16}px)` : t < 0.9 ? `blur(${(1 - t) * 8}px)` : undefined, fontFamily: GEIST }}>
      <span style={{ position: "absolute", left: 32, top: 44, width: 15, height: 15, borderRadius: 8, background: ACCENT, boxShadow: `0 0 0 ${7 + 3 * pouls}px rgba(240,112,44,.20)` }} />
      <b style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.12, color: "#0f0f10", display: "block" }}>Ce client s’éloigne.</b><span style={{ fontSize: 25, color: "#8a857e", letterSpacing: "-0.015em", lineHeight: 1.3, display: "block", marginTop: 7 }}>Il commandait chaque mois. Omega l’a remarqué.</span></div>; })() : null}
  </AbsoluteFill>;
};
