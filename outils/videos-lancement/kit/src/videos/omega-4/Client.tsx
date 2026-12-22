import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight, LucideIcon, Mail, MessageSquareOff, Package, PhoneOff } from "lucide-react";
import { Etat, Puce, TITRE } from "../../kit/Cartes";
import { CARTE, CHIFFRE, E, GEIST, mix, p, useF } from "../../kit/theme";
import { Bulle, Euros, Lecture, Matiere, MATIERE, Pastille } from "./cartes4";
import { camLarge, COURBE, fil, PHARE_LARGE } from "./monde";
import { projette } from "./Mer";
import { Tour } from "./Phare";
import { ACCENT, Titre, Soir } from "./pieces";

const MOIS = ["Déc.", "Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov."];
const V = [0.44, 0.6, 0.5, 0.7, 0.56, 0.66, 0.6, 0.8, 0.7], BAS = 474;
const cx = (i: number) => 100 + i * 96, cy = (v: number) => BAS - v * 224;
/** Contour du phare de decor/phare4.py, en mètres depuis le pied (axe de la tour, hauteur) : flèche, dôme, lanterne, galerie, fût. */
const DROITE: [number, number][] = [[0.05, 18.4], [0.1, 17.4], [0.8, 16.3], [0.8, 16.15], [0.7, 16.1], [0.7, 15.3], [1.25, 15.3], [1.25, 13.9], [1, 13.7], [1.1, 0]];
const SILHOUETTE = [...DROITE, ...[...DROITE].reverse().map(([x, y]) => [-x, y] as [number, number])], ECH = PHARE_LARGE.y / 15.5;
/** Place de la fiche à l'écran : macro qui longe la courbe, puis recul. */
const vue = (f: number) => {
  const a = fil(f, [{ f: 396, x: -128, y: -232, s: 2.3 }, { f: 414, x: -140, y: -232, s: 2.3 }, { f: 446, x: -640, y: -226, s: 2.3 }, { f: 480, x: -1190, y: -220, s: 2.3 }, { f: 520, x: -1300, y: -216, s: 2.3 }]);
  const t = p(f, 517, 24, E.recul), lent = Math.max(0, f - 534) * 0.5;
  return { x: mix(a.x, 66, t) - lent, y: mix(a.y, 112, t) - lent * 0.4, s: mix(a.s, 1.12, t) * (1 + Math.max(0, f - 534) * 0.0009), t };
};
export const pointCourbe = (i: number, f: number) => { const v = vue(f); return { x: v.x + v.s * cx(i), y: v.y + v.s * cy(V[i]) }; };
const chemin = (pts: { x: number; y: number }[]) => { let d = `M${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], k = (b.x - a.x) * 0.42; d += ` C${(a.x + k).toFixed(2)} ${a.y.toFixed(2)} ${(b.x - k).toFixed(2)} ${b.y.toFixed(2)} ${b.x.toFixed(2)} ${b.y.toFixed(2)}`; } return d; };

const COMMANDES: [string, string][] = [["18 août", "Classeurs, ramettes A4, cartouches"], ["16 juillet", "Ramettes A4, enveloppes C4"], ["17 juin", "Classeurs, cartouches"], ["19 mai", "Ramettes A4, cartouches"]];
const ECHANGES: [LucideIcon, string, string][] = [[Mail, "« Merci, tout est bien arrivé. »", "21 août"], [PhoneOff, "Aucun appel.", "Depuis le 21 août"], [MessageSquareOff, "Aucun message.", "Depuis le 21 août"], [Mail, "Aucun mail.", "Depuis le 21 août"]];
const Ligne: React.FC<{ I: LucideIcon; m: Matiere; titre: string; sous: string; t: number; trait: boolean; children?: React.ReactNode }> = ({ I, m, titre, sous, t, trait, children }) => <div style={{ display: "flex", alignItems: "center", gap: 20, height: 92, boxSizing: "border-box", borderTop: trait ? "1.5px solid #eeebe6" : undefined, opacity: t, transform: `translateY(${(1 - t) * 16}px)`, filter: t < 0.9 ? `blur(${(1 - t) * 6}px)` : undefined }}>
  <Pastille I={I} m={m} taille={58} /><span style={{ flex: 1, whiteSpace: "nowrap" }}><b style={{ display: "block", fontSize: 26.5, fontWeight: 600, letterSpacing: "-0.018em", lineHeight: 1.2, color: "#1d1a17" }}>{titre}</b><span style={{ fontSize: 23, fontWeight: 500, color: "#8b857d", letterSpacing: "-0.01em" }}>{sous}</span></span>{children}</div>;

export const Client: React.FC = () => {
  const f = useF(), v = vue(f), pts = V.map((_, i) => pointCourbe(i, f)), trace = p(f, 368, 30, E.doux), ouvre = p(f, 397, 17, E.recul), carte = p(f, 520, 18, E.doux);
  const vers = (x: number, y: number) => ({ left: v.x + v.s * x, top: v.y + v.s * y });
  const vide = (i: number) => p(f, 474 + (i - 9) * 7, 12), pouls = 0.5 + 0.5 * Math.sin((f - 480) / 5.2);
  const larg = 2.6 * v.s * mix(1, 1.18, 1 - ouvre), cam = camLarge(f), tour = projette(cam, PHARE_LARGE.x, 0, cam.z + PHARE_LARGE.dz), couvert = p(f, 399, 4, E.doux), dern = pts[8], choc = p(f, 470, 26, E.arrivee);
  return <AbsoluteFill style={{ overflow: "hidden" }}>
    {/* la courbe passe derrière le phare ; le papier, lui, passe devant */}
    {f >= COURBE && f < 416 ? <><svg width="1920" height="1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d={chemin(pts)} pathLength={1} fill="none" stroke={ACCENT} strokeWidth={larg} strokeLinecap="round" strokeDasharray={`${trace} 2`} opacity={trace > 0 ? 1 : 0} /></svg>
      <Tour cam={cam} x={PHARE_LARGE.x} z={cam.z + PHARE_LARGE.dz} H={PHARE_LARGE.y} /></> : null}
    {/* la lueur de la courbe grandit jusqu'à devenir le papier de la fiche */}
    {ouvre > 0 && f < 416 ? <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, overflow: "visible", filter: `blur(${mix(14, 46, ouvre)}px)` }}><path d={chemin([{ x: pts[0].x - 500, y: pts[0].y }, ...pts, { x: pts[8].x + 500, y: pts[8].y }])} fill="none" stroke={ouvre < 0.25 ? "#ffd9b8" : "#fff"} strokeWidth={6 + 2500 * ouvre * ouvre} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
    {ouvre > 0 ? <div style={{ position: "absolute", inset: 0, opacity: p(f, 405, 8, E.doux) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1256, height: 1240, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, borderRadius: 44, background: "#fff", boxShadow: `0 0 0 1px rgba(60,40,24,${0.08 * carte}), 0 0 0 ${16 * carte}px rgba(255,246,234,${0.40 * carte}), 0 0 0 ${17.4 * carte}px rgba(255,255,255,${0.34 * carte}), 0 70px 110px -20px rgba(96,54,44,${0.5 * carte})`, fontFamily: CARTE, color: "#1d1a17" }}>
        {v.t < 0.02 ? <div style={{ position: "absolute", left: -3000, top: -2000, width: 7000, height: 6000, background: "#fff" }} /> : null}
        {/* le papier garde la lumière du couchant, puis blanchit quand la fiche recule */}
        {f < 536 ? <div style={{ position: "absolute", inset: 0, borderRadius: 44, overflow: v.t < 0.02 ? "visible" : "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `scale(${1 / v.s}) translate(${-v.x}px,${-v.y}px)` }}><Soir o={1 - p(f, 518, 17, E.doux)} vif={1 - p(f, 408, 26)} sud={66} /></div></div> : null}
        {/* en-tête */}
        <div style={{ position: "absolute", left: 52, right: 52, top: 36, display: "flex", alignItems: "center", gap: 24, opacity: Math.max(0, v.t * 2 - 0.6) }}>
          <Puce taille={90} couleurs={MATIERE.eau}><span style={{ fontSize: 46, fontWeight: 600, letterSpacing: "-0.02em" }}>L</span></Puce>
          <span style={{ flex: 1 }}><b style={{ ...TITRE, fontSize: 50, display: "block" }}>Lemaire SAS</b><span style={{ fontSize: 26, fontWeight: 500, color: "#8b857d", letterSpacing: "-0.012em" }}>Client, livré par le dépôt nord</span></span>
          <Etat ton="ambre" taille={25}>Rien depuis trois mois</Etat>
        </div>
        <div style={{ position: "absolute", left: 52, right: 52, top: 150, display: "flex", gap: 46, fontSize: 27, fontWeight: 600, letterSpacing: "-0.018em", color: "#958f87", borderBottom: "2px solid #ece9e4", opacity: Math.max(0, v.t * 2 - 0.7) }}>
          {["Commandes", "Factures", "Échanges", "Contacts"].map((o, i) => <span key={o} style={{ padding: "0 3px 15px", position: "relative", color: i === 0 ? "#1d1a17" : undefined }}>{o}{i ? null : <i style={{ position: "absolute", left: 0, right: 0, bottom: -3, height: 4, borderRadius: 3, background: ACCENT }} />}</span>)}<span style={{ marginLeft: "auto", fontSize: 23, fontWeight: 500 }}>12 derniers mois</span></div>
        {/* les trois mois sans rien : une zone, pas un trou */}
        <div style={{ position: "absolute", left: cx(9) - 48, top: BAS - 172, width: 288 * p(f, 470, 30, E.recul), height: 171, background: "linear-gradient(180deg, rgba(240,112,44,.02), rgba(240,112,44,.15))", maskImage: "linear-gradient(180deg, transparent, #000 62%)" }} />
        {/* la grille du graphique */}
        {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 60, width: v.t > 0.004 ? 1136 : 2400, top: BAS - k * 72, height: 1, background: k ? "#f0ece6" : "#dcd7cf" }} />)}
        {MOIS.map((m, i) => { const vu = i > 8, actif = i <= 8 && f > 414 && Math.abs(v.x + v.s * cx(i) - 1050) < 160 && f < 480; return <span key={m} style={{ position: "absolute", left: cx(i) - 60, width: 120, textAlign: "center", top: BAS + 17, fontSize: 21, letterSpacing: "-0.012em", fontWeight: actif || vu ? 600 : 500, color: vu ? (carte > 0.5 ? "#b04a16" : "#1d1a17") : actif ? "#1d1a17" : "#9b958d", opacity: vu ? 0.25 + 0.75 * vide(i) : 1 }}>{m}</span>; })}
        {[9, 10, 11].map((i) => <div key={i} style={{ position: "absolute", left: cx(i) - 28, top: BAS - 86, width: 56, height: 56, borderRadius: 28, background: "#fff", boxShadow: `0 0 0 ${2 + pouls}px rgba(240,112,44,.16), 0 10px 18px -8px rgba(140,62,18,.5)`, opacity: vide(i), transform: `scale(${mix(0.5, 1, vide(i))})`, boxSizing: "border-box", display: "grid", placeItems: "center", fontWeight: 600, fontSize: 26, color: "#b04a16" }}>0</div>)}
        {/* le bas de la fiche */}
        {([["Dernières commandes", 52, 640], ["Derniers échanges", 742, 462]] as [string, number, number][]).map(([t, x, w], c) => <div key={t} style={{ position: "absolute", left: x, top: 556, width: w, opacity: Math.max(0, v.t * 2 - 0.8) }}>
          <div style={{ display: "flex", alignItems: "center", height: 48, marginBottom: 8 }}><b style={{ ...TITRE, fontSize: 31, flex: 1 }}>{t}</b>{c ? null : <span style={{ display: "flex", alignItems: "center", gap: 7, height: 46, padding: "0 16px 0 20px", borderRadius: 23, fontSize: 23, fontWeight: 600, letterSpacing: "-0.015em", color: "#3a3631", boxShadow: "0 0 0 1px rgba(40,30,20,.07), 0 2px 5px rgba(40,30,20,.10), 0 8px 16px -8px rgba(40,30,20,.20)" }}>Tout voir<ArrowRight size={21} strokeWidth={2.4} /></span>}</div>
          {c === 0 ? COMMANDES.map((l, i) => <Ligne key={i} t={p(f, 523 + i * 2.4, 11)} I={Package} m={i ? "brume" : "couchant"} titre={l[1]} sous={l[0]} trait={i > 0}>{i ? <Etat ton="gris" taille={21}>Livrée</Etat> : <Euros v="421,20" taille={33} />}</Ligne>)
            : ECHANGES.map((l, i) => <Ligne key={i} t={p(f, 526 + i * 2.4, 11)} I={l[0]} m={i ? "brume" : "eau"} titre={l[1]} sous={l[2]} trait={i > 0} />)}
        </div>)}
        {/* ce que dit le dernier point */}
        <Lecture x={cx(8) + 30} y={cy(V[8]) - 98} t={p(f, 531, 10)} titre="Dernière commande">18 août<span style={{ width: 5, height: 5, borderRadius: 3, background: "#8d877f" }} /><Euros v="421,20" taille={27} couleur="#fff" doux="#c9c3bb" /></Lecture>
      </div>
    </div> : null}
    {/* la courbe : la même, de la mer à la fiche */}
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}><defs><linearGradient id="sous" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ACCENT} stopOpacity={0.2 + 0.12 * v.t} /><stop offset="1" stopColor={ACCENT} stopOpacity="0" /></linearGradient>{couvert < 1 ? <mask id="phare" maskUnits="userSpaceOnUse" x="-600" y="0" width="3200" height="1080"><rect x="-600" y="0" width="3200" height="1080" fill="#fff" /><polygon points={SILHOUETTE.map(([x, y]) => `${tour.x + x * tour.e * ECH},${tour.y - y * tour.e * ECH}`).join(" ")} fill="#000" opacity={1 - couvert} /></mask> : null}</defs>
        {ouvre > 0 ? <path d={`${chemin(pts)} L${pts[8].x} ${v.y + v.s * BAS} L${pts[0].x} ${v.y + v.s * BAS} Z`} fill="url(#sous)" opacity={ouvre} /> : null}
        {v.t > 0 ? <path d={chemin(pts)} fill="none" stroke={ACCENT} strokeWidth={9} strokeLinecap="round" opacity={0.42 * v.t} transform="translate(0 6)" style={{ filter: "blur(8px)" }} /> : null}
        <path d={chemin(pts)} pathLength={1} fill="none" stroke={ACCENT} strokeWidth={larg + 1.7 * v.t} strokeLinecap="round" strokeDasharray={`${trace} 2`} opacity={trace > 0 ? 1 : 0} mask={couvert < 1 ? "url(#phare)" : undefined} />
        {pts.map((q, i) => { const s = p(f, 398 + i * 0.8, 12), d = i === 8, r = (d ? 7.4 + 2 * v.t : 5.4 + 0.7 * v.t) * v.s * s; return <circle key={i} cx={q.x} cy={q.y} r={r} fill="#fff" stroke={ACCENT} strokeWidth={(2.5 + 0.7 * v.t) * v.s * s} />; })}
        {choc > 0 && choc < 1 ? <circle cx={dern.x} cy={dern.y} r={mix(8, 74, choc) * (v.s / 2.3) + 6} fill="none" stroke={ACCENT} strokeWidth={5 * (1 - choc)} opacity={1 - choc} /> : null}
      </svg>
    </div>
    {f > 404 && f < 490 ? <Titre lignes={[["Ce client commandait"], ["chaque mois."]]} de={[405, 412]} a={461} taille={120} couleur="#0f0f10" style={{ left: 112, top: 92 }} /> : null}
    {f > 466 && f < 524 ? <Titre lignes={[["Plus rien"], ["depuis trois mois."]]} de={[470, 478]} a={509} taille={120} couleur="#0f0f10" style={{ left: 880, top: 172 }} /> : null}
    <Bulle x={1440} y={492} w={452} de={538} titre="Ce client s’éloigne.">Il commandait <span style={{ color: "#1d1a17" }}>chaque mois</span>.<br />Omega l’a remarqué.</Bulle>
  </AbsoluteFill>;
};
