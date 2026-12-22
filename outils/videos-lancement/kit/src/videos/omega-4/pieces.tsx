import React from "react";
import { GEIST, C, E, p, mix, useF, alpha, ms } from "../../kit/theme";
import type { LucideIcon } from "lucide-react";

export const ACCENT = "#f0702c";
/** Un temps de la musique (100 à la minute), en images base 30. */
export const TEMPS = 18;

export type Bout = string | { t: string; couleur?: string; graisse?: number } | { el: React.ReactNode; l?: number };
/**
 * Titre à la manière de la référence : chaque lettre monte de sous la ligne de base, masquée, floue puis nette.
 * Sortie (référence 4, 10,80 à 10,93 s) : lettre à lettre de gauche à droite, vers le haut, masquée ; 115 ms par lettre, 300 ms en tout. Une ligne = un tableau de bouts.
 */
export const Titre: React.FC<{ lignes: Bout[][]; de: number | number[]; a?: number; taille: number; couleur?: string; graisse?: number; aligne?: "left" | "center" | "right"; interligne?: number; cadence?: number; course?: number; ombre?: string; style?: React.CSSProperties }> =
  ({ lignes, de, a, taille, couleur = "#fff", graisse = 600, aligne = "left", interligne = 1.12, cadence = 0.36, course = 10, ombre, style }) => {
    const f = useF(); let g = 0; const N = Math.max(1, lignes.flat().reduce((s, b) => s + (typeof b === "string" ? b.length : "el" in b ? b.l ?? 6 : b.t.length), 0)), sort = (i: number) => (a === undefined ? 0 : p(f, a + (i / N) * ms(185), ms(115), E.doux));
    const masque: React.CSSProperties = { display: "inline-block", whiteSpace: "pre", clipPath: "inset(-14% -14% -4% -14%)", paddingBottom: "0.16em", marginBottom: "-0.16em", verticalAlign: "top" };
    return <div style={{ position: "absolute", fontFamily: GEIST, fontSize: taille, fontWeight: graisse, letterSpacing: "-0.043em", lineHeight: interligne, color: couleur, textAlign: aligne, whiteSpace: "nowrap", filter: ombre ? `drop-shadow(${ombre})` : undefined, ...style }}>
      {lignes.map((bouts, il) => { let n = 0; const d0 = Array.isArray(de) ? de[il] ?? de[de.length - 1] : de + il * 7;
        return <div key={il} style={{ height: `${interligne}em` }}>{bouts.map((b, ib) => {
          if (typeof b !== "string" && "el" in b) { const d = d0 + n * cadence; n += b.l ?? 6; const t = p(f, d, course + 4), s = sort(g); g += b.l ?? 6;
            return <span key={ib} style={{ display: "inline-flex", verticalAlign: "top", height: `${interligne}em`, alignItems: "center", margin: "0 0.1em", opacity: Math.min(1, t * 2) * (1 - s), transform: `translateY(${(1 - t) * 0.6 - s * 0.6}em) scale(${mix(0.8, 1, t)})`, filter: 1 - t + s > 0.03 ? `blur(${(1 - t + s) * 9}px)` : undefined }}>{b.el}</span>; }
          const txt = typeof b === "string" ? b : b.t, coul = typeof b === "string" ? undefined : b.couleur, gr = typeof b === "string" ? undefined : b.graisse;
          return txt.split(/(?<= )/).map((mot, j) => {
            return <span key={`${ib}-${j}`} style={masque}><span style={{ display: "inline-block" }}>
              {[...mot].map((ch, k) => { const d = d0 + n++ * cadence, t = p(f, d, course), s = sort(g++); return <span key={k} style={{ display: "inline-block", whiteSpace: "pre", color: coul, fontWeight: gr, transform: t < 1 || s > 0 ? `translateY(${(1 - t) * 1.08 - s * 1.16}em)` : undefined, filter: t < 0.97 || s > 0.04 ? `blur(${((1 - t) * 0.075 + s * 0.03) * taille}px)` : undefined, opacity: f < d || s >= 1 ? 0 : Math.min(1, t * 3) }}>{ch}</span>; })}
            </span></span>; }); })}</div>; })}
    </div>;
  };

/** Flou de mouvement orienté, pour les gestes rapides. */
export const Flou: React.FC<{ x?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 0, y = 0, children, style }) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, ""), actif = Math.abs(x) + Math.abs(y) > 0.6;
  return <div style={{ position: "absolute", inset: 0, filter: actif ? `url(#${id})` : undefined, ...style }}>{actif ? <svg width="0" height="0" style={{ position: "absolute" }}><filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${Math.abs(x).toFixed(2)} ${Math.abs(y).toFixed(2)}`} /></filter></svg> : null}{children}</div>;
};

/** Verre : fond clair translucide, liseré fin plus vif en haut, ombre large et douce. */
export const verre = (force = 0.26, flou = 18): React.CSSProperties => ({ background: `linear-gradient(180deg, rgba(255,250,242,${force + 0.08}), rgba(255,246,234,${force - 0.05}))`, backdropFilter: flou ? `blur(${flou}px) saturate(1.15)` : undefined, boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,.42), inset 0 1.5px 0 rgba(255,255,255,.5), 0 18px 50px rgba(24,16,10,.20), 0 3px 10px rgba(24,16,10,.12)` });

/** La lumière du soir sur le papier : les plans clairs gardent celle de la mer. o : présence ; vif : plus chaude juste après l’éclat. */
export const Soir: React.FC<{ o?: number; vif?: number; sud?: number }> = ({ o = 1, vif = 0, sud = 58 }) => { const f = useF(), d = Math.sin(f / 46) * 3, k = 1 + 0.55 * vif; if (o <= 0.002) return null;
  return <div style={{ position: "absolute", inset: 0, opacity: o, background: `radial-gradient(1500px 640px at ${sud + d}% 111%, rgba(255,138,66,${0.46 * k}), rgba(255,178,124,${0.25 * k}) 42%, transparent 78%), radial-gradient(1250px 720px at ${97 - d}% -12%, rgba(255,176,122,${0.36 * k}), rgba(255,206,168,${0.16 * k}) 46%, transparent 76%), radial-gradient(900px 620px at -6% 30%, rgba(255,206,172,${0.3 * k}), transparent 74%), #fffdfb` }} />; };

/** Un reflet qui traverse : à poser dans un parent en overflow hidden. */
export const Reflet: React.FC<{ de: number; duree?: number; force?: number }> = ({ de, duree = 16, force = 0.75 }) => { const f = useF(), t = p(f, de, duree, E.doux); if (t <= 0 || t >= 1) return null;
  return <div style={{ position: "absolute", top: "-60%", bottom: "-60%", width: "26%", left: `${mix(-40, 125, t)}%`, transform: "rotate(18deg)", background: `linear-gradient(90deg, transparent, rgba(255,255,255,${force}), transparent)`, filter: "blur(6px)" }} />; };

/** Étiquette de verre au bout d'une tige, plantée sur une lumière. (x,y) = la lumière à l'écran, s = échelle, o = ouverture 0..1. */
export const Etiquette: React.FC<{ x: number; y: number; s: number; o: number; I: LucideIcon; titre: string; sous: string; tige?: number; verre?: boolean; op?: number; orange?: boolean; cote?: -1 | 0 | 1 }> = ({ x, y, s, o, I, titre, sous, tige = 92, verre: v = true, op = 1, orange, cote = 0 }) => {
  if (o <= 0.001 || op <= 0.004) return null; const t1 = Math.min(1, o / 0.4), t2 = Math.max(0, (o - 0.3) / 0.7), k = 1 - Math.pow(1 - t2, 3), h = tige * t1, larg = 34 + Math.max(titre.length * 15.4, sous.length * 12.2) + 112, demi = larg / 2, dx = cote * (demi - 52);
  return <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "0 0", opacity: op }}>
    <div style={{ position: "absolute", left: -1, top: -h, width: 2, height: Math.max(0, h - 9), background: `linear-gradient(180deg, rgba(255,255,255,.75), rgba(255,255,255,.12))` }} />
    <div style={{ position: "absolute", left: -demi + dx, top: -h - 96, width: larg, height: 96, borderRadius: 48, overflow: "hidden", clipPath: k < 1 ? `inset(0 ${(1 - k) * (larg - 96)}px 0 0 round 48px)` : undefined, transform: k < 1 ? `translateX(${(1 - k) * (demi - 48 - dx)}px) scale(${mix(0.3, 1, Math.min(1, t2 * 3.2))})` : undefined, transformOrigin: "48px 100%", display: "flex", alignItems: "center", gap: 18, padding: "0 30px 0 14px", boxSizing: "border-box", color: "#fff", fontFamily: GEIST, ...verre(orange ? 0.3 : 0.24, v ? 14 : 0) }}>
      <span style={{ width: 68, height: 68, borderRadius: 34, flex: "none", background: orange ? ACCENT : "rgba(255,255,255,.94)", display: "grid", placeItems: "center", boxShadow: "0 4px 12px rgba(30,18,10,.18)" }}><I size={32} strokeWidth={2.1} color={orange ? "#fff" : "#1d1a17"} /></span>
      <span style={{ display: "flex", flexDirection: "column", gap: 3, opacity: Math.min(1, t2 * 1.6), textShadow: "0 1px 10px rgba(40,24,12,.35)" }}><b style={{ fontSize: 29, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1.08, whiteSpace: "nowrap" }}>{titre}</b><span style={{ fontSize: 23.5, fontWeight: 450, letterSpacing: "-0.015em", opacity: 0.86, lineHeight: 1.1, whiteSpace: "nowrap" }}>{sous}</span></span>
    </div>
  </div>;
};

/** Onde de clic : disque plein qui s'ouvre, puis s'efface. */
export const Onde: React.FC<{ de: number; x: number; y: number; r?: number; couleur?: string; duree?: number }> = ({ de, x, y, r = 120, couleur = ACCENT, duree = 13 }) => { const f = useF(), t = p(f, de, duree, E.arrivee), s = p(f, de + 3, duree - 1, E.doux); if (f < de || s >= 1) return null; const R = mix(r * 0.18, r, t);
  return <div style={{ position: "absolute", left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: "50%", background: alpha(couleur, 0.28 * (1 - s)), boxShadow: `inset 0 0 0 ${mix(5, 2, t)}px ${alpha(couleur, 0.95 * (1 - s))}, 0 0 ${r * 0.4}px ${alpha(couleur, 0.35 * (1 - s))}` }} />; };

/** Curseur : la flèche noire à liseré blanc de la référence. */
export const Fleche: React.FC<{ x: number; y: number; s?: number; appui?: number; op?: number }> = ({ x, y, s = 1, appui = 0, op = 1 }) => <svg width={44 * s} height={52 * s} viewBox="0 0 44 52" style={{ position: "absolute", left: x - 5 * s, top: y - 4 * s, opacity: op, transform: `scale(${1 - 0.14 * appui})`, transformOrigin: "12% 10%", filter: `drop-shadow(0 ${5 * s}px ${8 * s}px rgba(0,0,0,.32))` }}><path d="M5 4 L5 38.5 L13.6 30.6 L19.4 44.4 L26.2 41.5 L20.4 28 L32.4 27.4 Z" fill="#0c0c0d" stroke="#fff" strokeWidth="3.2" strokeLinejoin="round" /></svg>;

/** Chiffres à rouleaux : chaque chiffre défile et se pose, avec un flou vertical tant qu'il va vite. */
export const Rouleaux: React.FC<{ texte: string; de: number; duree?: number; tours?: number; style?: React.CSSProperties }> = ({ texte, de, duree = 22, tours = 1, style }) => { const f = useF(); let k = 0;
  return <span style={{ display: "inline-flex", fontVariantNumeric: "tabular-nums", lineHeight: 1.2, ...style }}>{[...texte].map((c, i) => { if (!/\d/.test(c)) return <span key={i} style={{ whiteSpace: "pre" }}>{c}</span>; const j = k++, fin = Number(c) + 10 * (tours + (j > 1 ? 1 : 0)), q = (x: number) => fin * p(x, de + j * 1.2, duree, E.arrivee), v = q(f), vit = Math.abs(q(f + 0.5) - q(f - 0.5)), n = Math.floor(v), r = v - n;
    return <span key={i} style={{ position: "relative", display: "inline-block", overflow: "hidden", height: "1.2em", width: "0.6em" }}><span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", top: 0, transform: `translateY(${-r * 1.2}em)`, filter: vit > 0.08 ? `blur(${Math.min(5, vit * 4)}px)` : undefined, opacity: f < de ? 0 : 1 }}><span style={{ display: "block", height: "1.2em" }}>{n % 10}</span><span style={{ display: "block", height: "1.2em" }}>{(n + 1) % 10}</span></span></span>; })}</span>; };
export { C };
