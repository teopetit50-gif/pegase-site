import React, { createContext, useContext } from "react";
import { AbsoluteFill } from "remotion";
import { alpha, C, E, melange, mix, p, Plan, useCharte, useF } from "../../kit/theme";

/** Toute la vidéo se règle en SECONDES ABSOLUES, celles du découpage : `useT()` rend l'instant courant, même à l'intérieur d'un acte. */
const Debut = createContext(0);
export const useT = () => useContext(Debut) + useF() / 30;
/** Instant absolu → image du kit (base 30, comptée depuis le début de l'acte) : ce que `Montant`, `Courbe` ou `Niveau` attendent dans `de`. */
export const useIm = () => { const d = useContext(Debut); return (t: number) => (t - d) * 30; };
export const Acte: React.FC<{ de: number; a: number; nom?: string; children: React.ReactNode }> = ({ de, a, nom, children }) => (<Plan de={de * 30} duree={(a - de) * 30} nom={nom}><Debut.Provider value={de}>{children}</Debut.Provider></Plan>);
/** Progression 0→1 entre deux instants, en secondes. */
export const q = (t: number, de: number, duree: number, ease: (x: number) => number = E.arrivee) => p(t * 30, de * 30, duree * 30, ease);
export const lineaire = (x: number) => x;
/** Valeurs clés [instant, valeur] : courbe douce qui passe par tous les points (Hermite monotone). */
export const cles = (t: number, k: [number, number][]) => {
  const n = k.length; if (t <= k[0][0]) return k[0][1]; if (t >= k[n - 1][0]) return k[n - 1][1];
  let i = 0; while (t >= k[i + 1][0]) i++;
  const pente = (j: number) => (j < 0 || j >= n - 1 ? 0 : (k[j + 1][1] - k[j][1]) / (k[j + 1][0] - k[j][0]));
  const m = (j: number) => { const a = pente(j - 1), b = pente(j); return j === 0 || j === n - 1 || a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = k[i + 1][0] - k[i][0], s = (t - k[i][0]) / h, s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * k[i][1] + (s3 - 2 * s2 + s) * h * m(i) + (-2 * s3 + 3 * s2) * k[i + 1][1] + (s3 - s2) * h * m(i + 1);
};
export const ROUGE = "#d0002c", TUILE = "#ec1000";

/** Un mot (ou un objet) d'une phrase, avec son instant d'arrivée et de sortie. `lettres` : écart entre deux lettres, en secondes ; sinon le mot arrive d'un bloc. */
export type Mot5 = { t?: string; el?: React.ReactNode; de: number; a?: number; couleur?: string; /** couleur d'arrivée, qui vire à `couleur` */ depuis?: string; vire?: number; lettres?: number; graisse?: number; police?: string; taille?: number; style?: React.CSSProperties; /** les lettres tombent au lieu de monter */ dHaut?: boolean };
/** Une ligne posée au pixel : `cap` est le haut des capitales, `x` le bord gauche ou le centre. */
export const Phrase: React.FC<{ mots: Mot5[]; x: number; cap: number; taille: number; aligne?: "left" | "center"; couleur?: string; chasse?: number; graisse?: number; police?: string; ombre?: string; style?: React.CSSProperties }> = ({ mots, x, cap, taille, aligne = "center", couleur = C.encre, chasse = -0.045, graisse = 600, police, ombre, style }) => {
  const t = useT(), titre = useCharte().titre;
  const unite = (cle: string, contenu: React.ReactNode, de: number, a: number | undefined, m: Mot5, masque: boolean, d: number) => {
    const k = q(t, de, d), s = a === undefined ? 0 : q(t, a, 0.13, E.doux), y = masque ? (1 - k) * 0.92 : (1 - k) * 0.22, coul = m.couleur ?? couleur;
    const flou = (1 - k) * (masque ? 0.09 : 0.2) * taille + s * 0.16 * taille, op = Math.min(1, k * (masque ? 2.4 : 1.5)) * (1 - s);
    const v = m.depuis ? melange(m.depuis, coul, q(t, m.vire ?? de + 0.2, 0.3, E.doux)) : coul;
    return <span key={cle} style={{ display: "inline-block", whiteSpace: "pre", opacity: op, color: v, transform: k < 1 || s > 0 ? `translateY(${(m.dHaut ? -y : y) * taille - s * 0.72 * taille}px)` : undefined, filter: flou > 0.3 ? `blur(${flou * 0.6}px)` : undefined }}>{contenu}</span>;
  };
  return (
    <div style={{ position: "absolute", left: x, top: cap - 0.137 * taille, transform: aligne === "center" ? "translateX(-50%)" : undefined, fontFamily: police ?? titre, fontSize: taille, fontWeight: graisse, letterSpacing: `${chasse}em`, lineHeight: 1, whiteSpace: "pre", color: couleur, textShadow: ombre, ...style }}>
      {mots.map((m, i) => {
        const st: React.CSSProperties = { fontFamily: m.police, fontSize: m.taille, fontWeight: m.graisse, ...m.style };
        if (m.el) return <span key={i} style={{ display: "inline-flex", verticalAlign: "middle", ...st }}>{unite(`e${i}`, m.el, m.de, m.a, m, false, 0.5)}</span>;
        const L = [...(m.t ?? "")];
        if (m.lettres === undefined) return <span key={i} style={{ display: "inline-block", ...st }}>{unite(`m${i}`, m.t, m.de, m.a, m, false, 0.42)}</span>;
        return <span key={i} style={{ display: "inline-block", clipPath: `inset(${m.a !== undefined && t >= m.a ? -22 : -60}% -40% -10% -40%)`, ...st }}>{L.map((ch, j) => unite(`${i}-${j}`, ch, m.de + j * m.lettres!, m.a === undefined ? undefined : m.a + Math.min(j, L.length - 1 - j + 4) * 0.016, { ...m, vire: m.vire === undefined ? undefined : m.vire + j * m.lettres! }, true, 0.36))}</span>;
      })}
    </div>
  );
};

/** La pilule blanche posée dans une phrase : tuile ou icône, puis nom. */
export const Pastille: React.FC<{ h: number; w?: number; icone: React.ReactNode; texte: string; taille: number; rose?: number; style?: React.CSSProperties }> = ({ h, w, icone, texte, taille, rose = 1, style }) => (
  <span style={{ height: h, width: w, padding: w ? 0 : `0 ${h * 0.3}px 0 ${h * 0.155}px`, borderRadius: h, background: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: h * 0.15, fontSize: taille, letterSpacing: "-0.045em", lineHeight: 1, color: C.encre, boxSizing: "border-box", boxShadow: `0 ${h * 0.12}px ${h * 0.34}px rgba(60,20,24,.07), 0 0 0 1px rgba(208,0,44,${0.05 + 0.1 * rose}), 0 ${h * 0.16}px ${h * 0.6}px ${alpha(ROUGE, 0.17 * rose)}`, ...style }}>{icone}<span style={{ position: "relative", top: -h * 0.012 }}>{texte}</span></span>
);


/** Papier de la référence 5 : presque blanc au centre. */
export const Papier5: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#f6f4f2" }}><AbsoluteFill style={{ background: "radial-gradient(95% 80% at 50% 38%, #fbfaf8 0%, rgba(251,250,248,0) 100%)" }} />{children}</AbsoluteFill>
);

/**
 * Les touches : grille serrée en relief, vivante. Des vagues lentes les soulèvent ; un clic les fait basculer en cercle depuis le point touché.
 * `clics` : [instant, x, y, force de la teinte]. `cx`, `cy` : déplacement de la caméra (parallaxe), `s` : grossissement. `entree` : elles naissent en cercle depuis le centre.
 */
export const Touches5: React.FC<{ clics?: [number, number, number, number?][]; opacite?: number; cx?: number; cy?: number; s?: number; entree?: number }> = ({ clics = [], opacite = 1, cx: dx = 0, cy: dy = 0, s = 1, entree = -9 }) => {
  const t = useT(), P = 118 * s, K = 107 * s, out: React.ReactNode[] = [], ox0 = ((-dx % P) + P) % P, oy0 = ((-dy % P) + P) % P, i0 = Math.floor(dx / P), j0 = Math.floor(dy / P);
  const nx = Math.ceil(1920 / P) + 2, ny = Math.ceil(1080 / P) + 2;
  for (let i = -1; i < nx; i++) for (let j = -1; j < ny; j++) {
    const x = i * P + ox0 - P * 0.45, y = j * P + oy0 - P * 0.95, cx = x + K / 2, cy = y + K / 2, I = i + i0, J = j + j0;
    const v = 0.5 + 0.5 * Math.sin((I * 118) / 260 - t * 1.25 + 1.2 * Math.sin((J * 118) / 330 + t * 0.4) + (J * 118) / 420), haut = v * v;
    let sx = 1, sy = 1, teinte = 0;
    clics.forEach(([tc, ox, oy, force = 1], c) => { const dt = t - tc; if (dt <= 0 || dt > 1.5) return; const d = Math.hypot(cx - ox, cy - oy), r = 1700 * dt * (1 - 0.18 * dt), u = (r - d) / 230, h = (((I * 7 + J * 3 + c) % 3) + 3) % 3; if (u > 0 && u < 1) { const b = Math.abs(Math.cos(u * Math.PI)); if (h === 0) sx = Math.max(0.06, b); else if (h === 1) sy = Math.max(0.06, b); else sx = sy = 0.86 + 0.14 * b; } teinte += force * Math.exp(-(((d - r + 60) / 170) ** 2)) * Math.max(0, 1 - dt / 1.3); });
    const nait = entree < 0 ? 1 : q(t, entree + Math.hypot(cx - 960, cy - 540) / 2600, 0.4); if (nait <= 0) continue;
    out.push(<div key={`${i}-${j}`} style={{ position: "absolute", left: x, top: y, width: K, height: K, borderRadius: 26 * s, opacity: nait, background: `linear-gradient(180deg, ${melange("#f3f1ef", "#fbfaf9", haut)}, ${melange("#f1efed", "#f7f5f4", haut)})`, boxShadow: `0 ${2 + 5 * haut}px ${7 + 9 * haut}px rgba(74,58,54,${0.065 + 0.095 * haut}), 0 0 5px rgba(74,58,54,.055), inset 0 1.5px 0 rgba(255,255,255,.9)`, transform: sx < 1 || sy < 1 ? `scale(${sx},${sy})` : `translateY(${-1.6 * haut}px) scale(${0.8 + 0.2 * nait})` }}>{teinte > 0.01 ? <div style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: "#f5b9c3", opacity: Math.min(0.75, teinte * 0.62), boxShadow: `0 5px 14px rgba(208,0,44,${0.12 * Math.min(1, teinte)})` }} /> : null}</div>);
  }
  return <AbsoluteFill style={{ opacity: opacite, overflow: "hidden" }}>{out}<AbsoluteFill style={{ background: "radial-gradient(70% 62% at 50% 46%, rgba(248,246,244,.45) 0%, rgba(248,246,244,0) 100%)" }} /></AbsoluteFill>;
};

/** La main blanche. `cle` : [instant, x, y][] ; `clics` : instants. */
export const Main5: React.FC<{ cle: [number, number, number][]; clics?: number[]; de: number; a: number; taille?: number; blanc?: boolean }> = ({ cle, clics = [], de, a, taille = 54, blanc }) => {
  const t = useT(), x = cles(t, cle.map((k) => [k[0], k[1]])), y = cles(t, cle.map((k) => [k[0], k[2]])), o = q(t, de, 0.2) * (1 - q(t, a, 0.2, E.doux));
  if (o <= 0) return null;
  const app = clics.reduce((m, c) => Math.max(m, t < c ? q(t, c - 0.12, 0.12, E.doux) : 1 - q(t, c, 0.25)), 0), coul = blanc ? "#ffffff" : ROUGE;
  return (<>
    {clics.map((c) => { const k = q(t, c, 0.55); return k > 0 && k < 1 ? <div key={c} style={{ position: "absolute", left: x + 14, top: y + 6, width: 0, height: 0 }}>{[1, 0.58].map((z) => <div key={z} style={{ position: "absolute", left: -74 * z * k - 8, top: -74 * z * k - 8, width: 148 * z * k + 16, height: 148 * z * k + 16, borderRadius: 999, border: `2.5px solid ${alpha(coul, 0.45 * (1 - k))}`, background: alpha(coul, 0.08 * (1 - k)), boxSizing: "border-box" }} />)}</div> : null; })}
    <svg viewBox="0 0 24 24" style={{ position: "absolute", left: x - 10, top: y - 4, width: taille, height: taille, opacity: o, transform: `scale(${1 - 0.15 * app})`, transformOrigin: "42% 8%", filter: "drop-shadow(0 5px 6px rgba(20,8,10,.26))" }}>
      <path d="M9.1 21.6c-.5-1.1-1.2-1.9-2.2-2.9-1.500-1.500-2.700-3.200-3.300-4.700-.5-1.300 1-2.300 2.100-1.500l2.400 1.900V4.300c0-1.900 2.700-1.900 2.700 0v5.200c.2-1.300 2.500-1.300 2.600.2.400-1.100 2.500-1 2.600.6.600-1 2.500-.7 2.500 1v3.500c0 1.700-.4 2.700-.9 4-.4 1-.6 1.700-.7 2.800z" fill="#fff" stroke="#131314" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M10.900 14.200v3.400M13.400 14.200v3.400M15.900 14.300v3.300" stroke="#131314" strokeWidth="1" strokeLinecap="round" />
    </svg>
  </>);
};

/** La caméra : un point du monde au centre de l'écran, un grossissement. [instant, x, y, s]. Le grossissement s'interpole en logarithme : le zoom paraît régulier. */
export type VueCle = [number, number, number, number];
export const vue = (t: number, k: VueCle[]) => ({ x: cles(t, k.map((z) => [z[0], z[1]])), y: cles(t, k.map((z) => [z[0], z[2]])), s: Math.exp(cles(t, k.map((z) => [z[0], Math.log(z[3])]))) });
/** Vitesse de la caméra à l'écran, en pixels par image à 60 i/s. */
export const vitesseVue = (t: number, k: VueCle[]) => { const a = vue(t - 1 / 120, k), b = vue(t + 1 / 120, k); return { x: (b.x - a.x) * b.s, y: (b.y - a.y) * b.s, z: Math.abs(b.s / a.s - 1) }; };
/** Valeur qui défile sur des rouleaux : `v` et `v0` (une image plus tôt). Chiffres en chasse fixe. */
export const Compte: React.FC<{ v: number; v0: number; n: number; taille: number; couleur?: string; police?: string; graisse?: number; largeur?: number; milliers?: boolean }> = ({ v, v0, n, taille, couleur = C.encre, police, graisse = 600, largeur = 0.62, milliers = true }) => {
  const H = taille * 1.12, pos = (x: number, k: number) => { const u = x / 10 ** k; if (k === 0) return u; const b = Math.floor(u + 1e-9); return b + Math.max(0, (u - b - 0.9) * 10); }, chiffres = Math.max(1, String(Math.floor(v + 1e-6)).length), cols: React.ReactNode[] = [];
  for (let k = n - 1; k >= 0; k--) { const o = k < chiffres, y = pos(v, k), d = Math.min(9, Math.abs(y - pos(v0, k))); if (!o) continue;
    cols.push(<span key={k} style={{ display: "inline-block", position: "relative", width: taille * largeur, height: H, overflow: "hidden", marginRight: milliers && k > 0 && k % 3 === 0 ? taille * 0.22 : 0, maskImage: "linear-gradient(180deg,transparent 0,#000 15%,#000 85%,transparent 100%)" }}><span style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-(y % 10) * H}px)`, filter: d > 0.04 ? `blur(${Math.min(taille * 0.09, d * taille * 0.12)}px)` : undefined }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((c, i) => <span key={i} style={{ display: "block", height: H, lineHeight: `${H}px`, textAlign: "center" }}>{c}</span>)}</span></span>); }
  return <span style={{ display: "inline-flex", fontFamily: police, fontWeight: graisse, fontSize: taille, color: couleur, letterSpacing: 0, height: H, lineHeight: `${H}px`, verticalAlign: "top" }}>{cols}</span>;
};
/** Grain de pellicule des plans filmés. */
export const Pellicule: React.FC<{ force?: number }> = ({ force = 0.14 }) => { const n = Math.floor(useT() * 24) % 12; return <AbsoluteFill style={{ mixBlendMode: "overlay", opacity: force, pointerEvents: "none" }}><svg width="100%" height="100%"><filter id="pel"><feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed={n + 3} /><feColorMatrix type="matrix" values="1.6 0 0 0 -.3  1.6 0 0 0 -.3  1.6 0 0 0 -.3  0 0 0 0 1" /></filter><rect width="100%" height="100%" filter="url(#pel)" /></svg></AbsoluteFill>; };
export { alpha, C, E, melange, mix };
