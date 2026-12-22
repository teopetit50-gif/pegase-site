import React from "react";
import { AbsoluteFill } from "remotion";
import { amorti, E, INTER, LUMIERE, mix, ms, p, useF } from "../../kit/theme";

/** Les couleurs relevées sur la référence 10. */
export const T = { turq: "#0cb3b0", turqVif: "#3fe3dd", turqClair: "#8ff2ee", braise: "#ff5a26", rouge: "#c01e05", rose: "#fde0e0", encre: "#0b0b0c", papier: "#f9f8f6", gris: "#8b8b90", nuit: "#030506" };
/** Interface : grotesque serrée, chiffres alignés. */
export const UI: React.CSSProperties = { fontFamily: INTER, letterSpacing: "-0.022em", fontFeatureSettings: '"cv11" 1', fontOpticalSizing: "auto", whiteSpace: "nowrap", lineHeight: 1.2 };
/** Montants : chiffres de même largeur. */ export const CHIF = '"tnum" 1, "lnum" 1, "cv11" 1';
/** La voix du film : sérif lumineuse. */
export const VOIX: React.CSSProperties = { fontFamily: LUMIERE, fontWeight: 400, letterSpacing: "-0.012em", whiteSpace: "nowrap", lineHeight: 1.12 };
export const halo = (k = 1) => `drop-shadow(0 0 ${5 * k}px rgba(255,255,255,${0.42 * k})) drop-shadow(0 0 ${22 * k}px rgba(255,255,255,${0.2 * k}))`;
const lin = (x: number) => x;

/**
 * LE BALAYAGE COLORÉ. Rien n'apparaît d'un bloc : la ligne se découvre de gauche à droite, d'abord teintée, puis à sa couleur.
 * Un seul nœud de texte (le crénage reste juste) ; le front est flou. `a` : même geste pour partir, toujours de gauche à droite.
 */
export const Balaye: React.FC<{ de: number; duree?: number; a?: number; dureeSortie?: number; couleur?: string; teinte?: string; bande?: number; flou?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ de, duree = 12, a, dureeSortie = 9, couleur = "#ffffff", teinte = T.turqVif, bande = 0.42, flou = 6, style, children }) => {
  const f = useF(), t = p(f, de, duree, E.jet), s = a === undefined ? 0 : p(f, a, dureeSortie, lin);
  if (f < de || s >= 1) return <span style={{ ...style, display: "inline-block", visibility: "hidden" }}>{children}</span>;
  const b = mix(0, 1 + bande * 1.5, t), e = mix(-0.35, 1.02, s), pc = (x: number) => `${(x * 100).toFixed(2)}%`;
  const encre = t < 1 ? `linear-gradient(90deg,${couleur} ${pc(b - bande * 1.5)},${teinte} ${pc(b - bande * 0.55)},transparent ${pc(b)})` : undefined;
  const bord: React.CSSProperties = { padding: "0.18em 0.06em 0.24em", margin: "-0.18em -0.06em -0.24em" };
  const sortie: React.CSSProperties = s > 0 ? { maskImage: `linear-gradient(90deg,transparent ${pc(e)},#000 ${pc(e + 0.35)})`, WebkitMaskImage: `linear-gradient(90deg,transparent ${pc(e)},#000 ${pc(e + 0.35)})` } : {};
  const front = `linear-gradient(90deg,transparent ${pc(b - bande * 0.95)},#000 ${pc(b - bande * 0.4)},#000 ${pc(b)},transparent ${pc(b + 0.06)})`;
  return (
    <span style={{ position: "relative", display: "inline-block", ...style, ...sortie }}>
      <span style={{ display: "inline-block", ...bord, ...(encre ? { backgroundImage: encre, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" } : { color: couleur }) }}>{children}</span>
      {t < 1 && flou > 0 ? <span aria-hidden style={{ position: "absolute", left: 0, top: 0, ...bord, margin: 0, transform: "translate(-0.06em,-0.18em)", color: teinte, filter: `blur(${flou}px)`, opacity: 0.8, maskImage: front, WebkitMaskImage: front }}>{children}</span> : null}
    </span>
  );
};

/** Crénage relevé dans la police pour les titres animés lettre par lettre (en cadratins). */
const CRENAGE: Record<string, number> = { Vo: -0.11, re: -0.01, ga: -0.02, vo: -0.03, ve: -0.03, "e.": -0.02, To: -0.069, ut: -0.01, "rê": -0.01 };
/** Titre lettre par lettre : `pose(i, n)` rend le style de la lettre i. */
export const Lettres: React.FC<{ texte: string; taille: number; pose: (i: number, n: number, ch: string) => React.CSSProperties; style?: React.CSSProperties }> = ({ texte, taille, pose, style }) => {
  const L = [...texte];
  return <div style={{ ...VOIX, fontSize: taille, ...style }}>{L.map((ch, i) => <span key={i} style={{ display: "inline-block", whiteSpace: "pre", marginRight: `${CRENAGE[ch + (L[i + 1] ?? "")] ?? 0}em`, ...pose(i, L.length, ch) }}>{ch}</span>)}</div>;
};

/** Le trou qui s'ouvre, réglé sur la référence : cœur plein tout de suite, bord flou étroit (le kit laisse un voile gris sur tout le cadre), plein écran en 500 ms. `vite` : multiplie le rayon. */
export const Iris10: React.FC<{ de: number; x?: number; y?: number; vite?: number; children: React.ReactNode }> = ({ de, x = 960, y = 540, vite = 1, children }) => {
  const f = useF(), t = f - de;
  if (t <= 0) return null;
  const R = vite * (500 * amorti(f, de, 1.3) + 46 * t + 760 * (t / 17) ** 3), s = (k: number, a: number) => `rgba(0,0,0,${a}) ${(R * k).toFixed(1)}px`;
  const g = `radial-gradient(circle at ${x}px ${y}px, ${[s(0, 1), s(0.66, 1), s(0.76, 0.94), s(0.86, 0.78), s(0.96, 0.54), s(1.06, 0.28), s(1.17, 0.09), s(1.3, 0)].join(",")})`;
  return <AbsoluteFill style={{ opacity: p(f, de, 1.5, (q) => q), ...(R < 2300 ? { maskImage: g, WebkitMaskImage: g } : {}) }}>{children}</AbsoluteFill>;
};

/** VERRE sur l'aurore : le fond est déjà flou, un voile suffit. Double filet intérieur, bas ombré, reflet qui suit la lumière (en haut à droite). `v` : opacité du voile. */
export const VerreNuit: React.FC<{ w: number; h: number; r?: number; v?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ w, h, r = 42, v = 0.09, style, children }) => (
  <div style={{ position: "relative", width: w, height: h, borderRadius: r, boxSizing: "border-box", background: `linear-gradient(200deg,rgba(255,255,255,${v * 1.75}) 0%,rgba(255,255,255,${v}) 46%,rgba(255,255,255,${v * 0.72}) 100%)`, boxShadow: "0 34px 70px -30px rgba(0,0,0,.62), 0 12px 30px -18px rgba(0,0,0,.45)", overflow: "hidden", ...style }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: r, padding: 1.6, background: "linear-gradient(205deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.2) 34%,rgba(255,255,255,.11) 66%,rgba(255,255,255,.26) 100%)", WebkitMask: "linear-gradient(#000,#000) content-box exclude, linear-gradient(#000,#000)", mask: "linear-gradient(#000,#000) content-box exclude, linear-gradient(#000,#000)" }} />
    <div style={{ position: "absolute", inset: 2, borderRadius: r - 2, boxShadow: "inset 0 1px 0 rgba(255,255,255,.10), inset 0 -22px 40px -26px rgba(0,0,0,.35)" }} />
    {children}
  </div>
);

/** Coche ronde en dégradé turquoise : disque qui se remplit, trait qui se trace. t 0→1. */
export const Coche10: React.FC<{ t: number; taille?: number; c1?: string; c2?: string; vide?: string; epais?: number }> = ({ t, taille = 58, c1 = "#63e6dd", c2 = "#0a8f8d", vide = "rgba(0,0,0,.16)", epais = 4.5 }) => {
  const d = p(t, 0, 0.55, E.jet), k = p(t, 0.35, 0.65, E.jet), id = `g${c1.slice(1)}${c2.slice(1)}`;
  return (
    <svg width={taille} height={taille} viewBox="0 0 58 58" style={{ display: "block", flexShrink: 0, overflow: "visible" }}>
      <defs><linearGradient id={id} x1="0.85" y1="0" x2="0.15" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
      <circle cx="29" cy="29" r={26.5} fill="none" stroke={vide} strokeWidth={epais * 0.8} opacity={1 - d} />
      <circle cx="29" cy="29" r={29 * d} fill={`url(#${id})`} />
      {k > 0 ? <path d="M18.4 29.8 L25.7 37 L40 21.8" fill="none" stroke="#fff" strokeWidth={epais} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 2`} /> : null}
    </svg>
  );
};

/** L'arc qui tourne : ce qui est en cours. */
export const Arc: React.FC<{ taille?: number; couleur?: string; epais?: number; opacite?: number }> = ({ taille = 34, couleur = T.turqVif, epais = 3.4, opacite = 1 }) => {
  const f = useF();
  return <svg width={taille} height={taille} viewBox="0 0 34 34" style={{ display: "block", flexShrink: 0, opacity: opacite, transform: `rotate(${f * 14}deg)` }}><circle cx="17" cy="17" r="13.5" fill="none" stroke={couleur} strokeOpacity={0.2} strokeWidth={epais} /><path d="M17 3.5 A13.5 13.5 0 0 1 30.5 17" fill="none" stroke={couleur} strokeWidth={epais} strokeLinecap="round" /></svg>;
};

/** Mot en cours : gris, traversé par une lueur. */
export const Lueur: React.FC<{ children: string; couleur?: string; vif?: string; style?: React.CSSProperties }> = ({ children, couleur = "rgba(255,255,255,.34)", vif = "rgba(255,255,255,.95)", style }) => {
  const f = useF(), x = ((f * 4.6) % 190) - 45;
  return <span style={{ display: "inline-block", backgroundImage: `linear-gradient(90deg,${couleur} ${x - 34}%,${vif} ${x}%,${couleur} ${x + 34}%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", ...style }}>{children}</span>;
};

/** Un mot roule vers le suivant (« Lundi » → « Mardi »), sous masque, avec flou de vitesse. */
export const Roule: React.FC<{ de: number; duree?: number; avant: React.ReactNode; apres: React.ReactNode; h: number; style?: React.CSSProperties }> = ({ de, duree = 9, avant, apres, h, style }) => {
  const f = useF(), t = p(f, de, duree, E.recul), v = Math.abs(p(f + 0.5, de, duree, E.recul) - p(f - 0.5, de, duree, E.recul));
  return (
    <span style={{ position: "relative", display: "inline-block", height: h, lineHeight: `${h}px`, overflow: "hidden", verticalAlign: "top", maskImage: t > 0 && t < 1 ? "linear-gradient(180deg,transparent,#000 24%,#000 76%,transparent)" : undefined, ...style }}>
      <span style={{ display: "block", transform: `translateY(${-t * h}px)`, filter: v > 0.02 ? `blur(${Math.min(5, v * 26)}px)` : undefined }}><span style={{ display: "block", height: h }}>{avant}</span><span style={{ display: "block", height: h }}>{apres}</span></span>
    </span>
  );
};

/** Montée d'un objet : flou qui se résout, sans rebond. */
export const entree = (f: number, de: number, dy = 90, tau = 4.2) => { const t = f <= de ? 0 : 1 - Math.exp(-(f - de) / tau), o = p(f, de, ms(130), lin); return { t, style: { opacity: o, transform: `translateY(${(1 - t) * dy}px)`, filter: o < 1 ? `blur(${(1 - o) * 12}px)` : undefined } as React.CSSProperties }; };
export { lin };
/** Mélange de deux couleurs, hexadécimales ou déjà mélangées. */
const rvb = (c: string) => (c.startsWith("#") ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number));
export const mel = (a: string, b: string, t: number) => { const A = rvb(a), B = rvb(b), k = Math.min(1, Math.max(0, t)); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], k))).join(",")})`; };
