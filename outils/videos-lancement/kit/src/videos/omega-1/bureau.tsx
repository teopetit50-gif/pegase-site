import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { borne, flouV, mix } from "./commun";

/* LE DÉCOR : un bureau seul sur une colline, quatre heures du même ciel (decor/bureau.py puis decor/heures.py). */
export type Heure = "soir" | "nuit" | "aube" | "jour";
/** Cadrage : le point (fx, fy) de l'image, en fraction, posé au point (px, py) de l'écran, au grossissement s (1 = l'image couvre l'écran). */
export type Vue = { t: number; s: number; f: [number, number]; p: [number, number]; e?: (x: number) => number };
/** Coins de l'écran de l'ordinateur et lampe, relevés par bureau.py dans chaque cadrage. */
export const ECRAN = { A: { x: 0.4903, y: 0.6051, w: 0.0422, h: 0.0454 }, B: { x: 0.4006, y: 0.6305, w: 0.1364, h: 0.1501 } } as const;
const LAMPE = { A: [0.4285, 0.507], B: [0.194, 0.318] } as const;
export const CENTRE_ECRAN = { A: [0.5114, 0.6278], B: [0.4688, 0.7056] } as { A: [number, number]; B: [number, number] };

type Cadre = { s: number; x: number; y: number };
const cadreDe = (v: Vue): Cadre => ({ s: v.s, x: v.p[0] - v.f[0] * 1920 * v.s, y: v.p[1] - v.f[1] * 1080 * v.s });
/** Entre deux clés, le zoom est exact (grossissement géométrique autour d'un point fixe) ; `e` est la courbe de la clé d'arrivée. */
export const cadre = (t: number, cles: Vue[]): Cadre => {
  if (t <= cles[0].t) return cadreDe(cles[0]); const z = cles[cles.length - 1]; if (t >= z.t) return cadreDe(z);
  const i = cles.findIndex((c, n) => t >= c.t && t < cles[n + 1].t), a = cadreDe(cles[i]), b = cadreDe(cles[i + 1]), k = (cles[i + 1].e ?? ((x: number) => x))((t - cles[i].t) / (cles[i + 1].t - cles[i].t));
  const s = a.s * (b.s / a.s) ** k, w = Math.abs(b.s - a.s) < 1e-4 ? k : (s - a.s) / (b.s - a.s);
  return { s, x: mix(a.x, b.x, w), y: mix(a.y, b.y, w) };
};
/** Point de l'image → point de l'écran. */
export const versEcran = (c: Cadre, fx: number, fy: number) => [c.x + fx * 1920 * c.s, c.y + fy * 1080 * c.s] as const;

export const Bureau: React.FC<{
  t: number; cam?: "A" | "B"; vue: (t: number) => Cadre; /** heures superposées : la première est opaque, les suivantes montent par-dessus */ heures: [Heure, number][];
  /** lampe et écran allumés, 0 à 1 */ lampe?: number; ecran?: number; /** dérive du ciel, px */ derive?: number; /** entre le ciel et la colline */ derriere?: React.ReactNode; /** sur l'écran de l'ordinateur, dans un cadre de 1000 × 625 */ surEcran?: React.ReactNode; monte?: number;
}> = ({ t, cam = "A", vue, heures, lampe = 0, ecran = 0, derive = 0, derriere, surEcran, monte = 0 }) => {
  const c0 = vue(t), a = vue(t - 0.011), b = vue(t + 0.011), va = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y), Math.abs(b.x + 1920 * b.s - a.x - 1920 * a.s), Math.abs(b.y + 1080 * b.s - a.y - 1080 * a.s)), n = va < 3 ? 1 : Math.min(20, 3 + Math.floor(va / 7)), src = (s: string) => staticFile(`decor/bureau-${s}.webp`);
  const suffixe = (h: Heure) => (h === "soir" ? (lampe > 0 ? "-lampe" : "") : h === "nuit" ? (ecran > 0 ? "-ecran" : lampe > 0 ? "-lampe" : "") : ""), force = (h: Heure) => (h === "nuit" && ecran > 0 ? ecran : lampe);
  const [lx, ly] = LAMPE[cam], e = ECRAN[cam];
  return (<AbsoluteFill style={{ overflow: "hidden", background: "#7d93a3" }}>{Array.from({ length: n }, (_, i) => {
    const c = n === 1 ? c0 : vue(t + (i / (n - 1) - 0.5) * 0.022), k = 1 + (c.s - 1) * 0.42, cx = c.x + 960 * c.s - 960, cy = c.y + 540 * c.s - 540;
    const ciel: React.CSSProperties = { position: "absolute", left: "-6%", top: "-10%", width: "112%", height: "112%", objectFit: "cover", transform: `translate(${cx * 0.42 + derive}px,${cy * 0.42 + monte * 0.3}px) scale(${k})` };
    const sol: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${c.x}px,${c.y + monte}px) scale(${c.s})` };   // jamais left/top : le navigateur les arrondit au pixel et la dérive lente saccade
    return (<AbsoluteFill key={i} style={{ opacity: 1 / (i + 1) }}>
      {heures.map(([h, o]) => (o > 0 ? <Img key={h} src={src(`ciel-${h}`)} style={{ ...ciel, opacity: o }} /> : null))}
      {derriere}
      {heures.map(([h, o]) => (o > 0 ? <React.Fragment key={h}><Img src={src(`${cam}-${h}`)} style={{ ...sol, opacity: o }} />{suffixe(h) ? <Img src={src(`${cam}-${h}${suffixe(h)}`)} style={{ ...sol, opacity: o * borne(force(h)) }} /> : null}</React.Fragment> : null))}
      {lampe > 0 ? <Halo x={c.x + lx * 1920 * c.s} y={c.y + monte + ly * 1080 * c.s} r={(cam === "A" ? 210 : 470) * c.s} o={0.62 * lampe} c="255,196,128" /> : null}
      {ecran > 0 ? <Halo x={c.x + (e.x + e.w / 2) * 1920 * c.s} y={c.y + monte + (e.y + e.h / 2) * 1080 * c.s} r={(cam === "A" ? 190 : 520) * c.s} o={0.5 * ecran} c="255,226,205" /> : null}
      {surEcran ? <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 625, overflow: "hidden", borderRadius: 8, transformOrigin: "0 0", transform: `translate(${c.x + e.x * 1920 * c.s}px,${c.y + monte + e.y * 1080 * c.s}px) scale(${(e.w * 1920 * c.s) / 1000},${(e.h * 1080 * c.s) / 625})` }}>{surEcran}</div> : null}
    </AbsoluteFill>);
  })}</AbsoluteFill>);
};
const Halo: React.FC<{ x: number; y: number; r: number; o: number; c: string }> = ({ x, y, r, o, c }) => <div style={{ position: "absolute", left: x - r * 1.414, top: y - r * 1.414, width: 2.828 * r, height: 2.828 * r, background: `radial-gradient(circle closest-side,rgba(${c},.62) 0%,rgba(${c},.30) 16%,rgba(${c},.11) 38%,rgba(${c},.03) 66%,rgba(${c},0) 100%)`, mixBlendMode: "screen", opacity: o }} />;

/** L'arrière des cartes : le même cadre, très flou, déjà calculé. Il avance toujours un peu. */
export const Arriere: React.FC<{ heures: [Heure, number][]; zoom?: number; dx?: number; dy?: number; o?: number; voile?: number }> = ({ heures, zoom = 1.12, dx = 0, dy = 0, o = 1, voile = 0 }) => (o > 0 ? <AbsoluteFill style={{ overflow: "hidden", opacity: o }}>
  {heures.map(([h, k]) => (k > 0 ? <Img key={h} src={staticFile(`decor/bureau-flou-${h}.webp`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", transform: `translate(${dx}px,${dy}px) scale(${zoom})`, opacity: k }} /> : null))}
  {voile > 0 ? <AbsoluteFill style={{ background: `rgba(246,244,240,${voile})` }} /> : null}</AbsoluteFill> : null);

/* L'HEURE À ROULEAUX. Chaque colonne est à une position fractionnaire ; le flou suit sa vitesse. */
export const Colonne: React.FC<{ pos: number; vit: number; taille: number; base?: number; couleur: string; large?: number; graisse?: number }> = ({ pos, vit, taille, base = 10, couleur, large = 0.61, graisse = 600 }) => {
  const H = taille * 1.12, e = Math.floor(pos + 1e-6), fr = pos - e;
  return <span style={{ position: "relative", display: "inline-block", width: taille * (large + 0.3), margin: `0 ${-taille * 0.15}px`, height: H, overflow: "hidden", maskImage: fr > 0.002 ? "linear-gradient(180deg,transparent 1%,#000 15%,#000 85%,transparent 99%)" : undefined }}>
    <span style={{ position: "absolute", inset: 0, filter: flouV(Math.min(taille * 0.12, Math.abs(vit) * taille * 0.3)) }}>{[0, 1].map((k) => (k === 1 && fr < 0.002 ? null : <span key={k} style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", lineHeight: `${H}px`, color: couleur, fontWeight: graisse, transform: `translateY(${(k - fr) * H}px)` }}>{(((e + k) % base) + base) % base}</span>))}</span></span>;
};
/** Positions des quatre rouleaux pour une heure en minutes : les dizaines ne partent que dans la dernière unité. */
const rouleaux = (m: number) => { const u = m % 10, r1 = Math.max(0, u - 9), m60 = m % 60, r2 = Math.max(0, m60 - 59), h = Math.floor(m / 60), d = (x: number) => x * x * (3 - 2 * x); return [Math.floor(h / 10) + (h % 10 === 9 ? d(r2) : 0), (h % 10) + d(r2), Math.floor(m60 / 10) + d(r1), Math.floor(m) % 10 + d(u % 1)]; };
export const Horloge: React.FC<{ m: (t: number) => number; t: number; taille: number; couleur: string; graisse?: number }> = ({ m, t, taille, couleur, graisse }) => {
  const a = rouleaux(m(t)), b = rouleaux(m(t - 1 / 60)), col = (i: number, base = 10) => <Colonne pos={a[i]} vit={Math.min(2, Math.abs(a[i] - b[i]) > 5 ? 0 : Math.abs(a[i] - b[i]))} taille={taille} base={base} couleur={couleur} graisse={graisse} />;
  return <span style={{ display: "inline-flex", alignItems: "center", fontFamily: "'Geist', sans-serif", fontSize: taille, letterSpacing: 0, fontFeatureSettings: '"tnum" 1', height: taille * 1.12 }}>{col(0)}{col(1)}<DeuxPoints taille={taille} couleur={couleur} />{col(2, 6)}{col(3)}</span>;
};
export const DeuxPoints: React.FC<{ taille: number; couleur: string }> = ({ taille, couleur }) => <span style={{ width: taille * 0.27, height: taille * 1.12, position: "relative", display: "inline-block" }}>{[0.40, 0.72].map((y) => <span key={y} style={{ position: "absolute", left: taille * 0.075, top: taille * (y - 0.002) , width: taille * 0.12, height: taille * 0.12, borderRadius: taille, background: couleur }} />)}</span>;
/** D'une heure à l'autre, chaque chiffre va droit au sien, l'un après l'autre. "22:04" → "01:37". */
export const HeureRoule: React.FC<{ t: number; suite: [number, string][]; taille: number; couleur: string }> = ({ t, suite, taille, couleur }) => {
  const pos = (k: number, q: number) => { let x = Number(suite[0][1].replace(":", "")[k]); for (let i = 1; i < suite.length; i++) { const cible = Number(suite[i][1].replace(":", "")[k]), de = suite[i][0] + k * 0.05, u = borne((q - de) / 0.55), e = 1 - (1 - u) ** 4; x += ((((cible - (x % 10)) % 10) + 10) % 10 + (k > 1 ? 10 : 0)) * e; if (u < 1) break; x = Math.round(x); } return x; };
  const c = (k: number) => <Colonne pos={pos(k, t)} vit={pos(k, t) - pos(k, t - 1 / 60)} taille={taille} couleur={couleur} />;
  return <span style={{ display: "inline-flex", alignItems: "center", fontFamily: "'Geist', sans-serif", fontSize: taille, fontFeatureSettings: '"tnum" 1', height: taille * 1.12 }}>{c(0)}{c(1)}<DeuxPoints taille={taille} couleur={couleur} />{c(2)}{c(3)}</span>;
};
