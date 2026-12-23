import { loadFont } from "@remotion/fonts";
import React, { createContext, useContext, useEffect, useState } from "react";
import { continueRender, delayRender, Easing, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SYMBOLE } from "./symbole";

/* Les règles, tirées des retours de Teo sur les films d'Omega :
   · une fois posé, rien ne bouge plus d'un pixel ; tout mouvement a un début et une fin ;
   · un objet devient le suivant, la caméra voyage : jamais de coupe ;
   · dessin fin : du texte, des filets, le symbole. Pas d'icône, pas de tuile de couleur, pas d'étiquette ;
   · une lumière (le soir violet et orange), un accent orange, le bleu du site sur ce qui est choisi. */
export const POLICE = "'Google Sans', sans-serif";
const prets = Promise.all([
  loadFont({ family: "Google Sans", url: staticFile("GoogleSans-latin.woff2"), weight: "400 700" }),
  loadFont({ family: "Google Sans", url: staticFile("GoogleSans-latin-ext.woff2"), weight: "400 700", unicodeRange: "U+0100-02FF,U+1E00-1EFF" }),
]);
export const C = { papier: "#f5f5f2", encre: "#121212", gris: "#737373", pale: "#a3a3a3", filet: "#e5e5e5", creux: "#f6f6f5", accent: "#ee5a1c", bleu: "#0a55ff", blanc: "#ffffff" };
export const OMBRE = "0 1px 2px rgba(40,24,48,.06), 0 24px 60px -18px rgba(40,24,48,.22)";
export const OMBRE_FEUILLE = "0 0 0 1px rgba(30,24,40,.05), 0 14px 34px -14px rgba(40,24,48,.24)";

export type Ease = (x: number) => number;
export const E = {
  arrivee: Easing.bezier(0.16, 1, 0.3, 1),
  sortie: Easing.bezier(0.7, 0, 0.84, 0),
  milieu: Easing.bezier(0.65, 0, 0.35, 1),
  voyage: Easing.bezier(0.66, 0, 0.2, 1),
  main: Easing.bezier(0.45, 0, 0.12, 1),
  lin: ((x) => x) as Ease,
};
export const borne = (x: number) => Math.min(1, Math.max(0, x));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const pr = (t: number, a: number, b: number, e: Ease = E.arrivee) => (t <= a ? 0 : t >= b ? 1 : e((t - a) / (b - a)));
const hex = (h: string) => (h[0] === "#" ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.slice(0, 3).map(Number));
export const melange = (a: string, b: string, u: number) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], borne(u)))).join(",")})`; };

/* ---------- Le temps ----------
   Tout est en secondes. `S` sous-images par image (flou de mouvement), obturateur ouvert 60 % du temps. */
const Temps = createContext<number | null>(null);
const Sous = createContext(1);
export const AvecSous: React.FC<{ S: number; children: React.ReactNode }> = ({ S, children }) => <Sous.Provider value={S}>{children}</Sous.Provider>;
export const useT = () => {
  const local = useContext(Temps), S = useContext(Sous), f = useCurrentFrame(), { fps } = useVideoConfig();
  return local ?? (Math.floor(f / S) + ((f % S) / S) * 0.6) / fps;
};
export const A: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => <Temps.Provider value={t}>{children}</Temps.Provider>;

/** Un extrait dure DUREE et boucle : à RET, tous les états reviennent à leur départ. */
export const DUREE = 6.4, RET = 5.7;
export const useE = () => { const t = useT(), r = 1 - pr(t, RET, RET + 0.45, E.milieu); return (a: number, d = 0.5, e: Ease = E.arrivee) => pr(t, a, a + d, e) * r; };

export const Polices: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ok, set] = useState(false), [h] = useState(() => delayRender("polices"));
  useEffect(() => { prets.then(() => { set(true); continueRender(h); }); }, [h]);
  return ok ? <>{children}</> : null;
};
let ctx: CanvasRenderingContext2D | null = null;
export const mesure = (txt: string, taille: number, graisse = 500, chasse = -0.025) => {
  ctx ??= document.createElement("canvas").getContext("2d")!;
  ctx.font = `${graisse} 100px 'Google Sans'`; (ctx as unknown as { letterSpacing: string }).letterSpacing = `${chasse * 100}px`;
  return (ctx.measureText(txt).width * taille) / 100;
};

/* ---------- La caméra ----------
   Une vue = centre (x, y) et largeur vue (l). D'une vue à l'autre, le trajet de van Wijk : on recule, on traverse, on approche. */
export type Vue = [number, number, number];
export const trajet = (a: Vue, b: Vue, u: number, rho = 1.25): Vue => {
  if (u <= 0) return a; if (u >= 1) return b;
  const dx = b[0] - a[0], dy = b[1] - a[1], d2 = dx * dx + dy * dy, r2 = rho * rho;
  if (d2 < 1e-6) { const S = Math.log(b[2] / a[2]); return [a[0], a[1], a[2] * Math.exp(S * u)]; }
  const d1 = Math.sqrt(d2), b0 = (b[2] ** 2 - a[2] ** 2 + r2 * r2 * d2) / (2 * a[2] * r2 * d1), b1 = (b[2] ** 2 - a[2] ** 2 - r2 * r2 * d2) / (2 * b[2] * r2 * d1);
  const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), S = (r1 - r0) / rho, s = u * S, c0 = Math.cosh(r0);
  const k = (a[2] / (r2 * d1)) * (c0 * Math.tanh(rho * s + r0) - Math.sinh(r0));
  return [a[0] + k * dx, a[1] + k * dy, (a[2] * c0) / Math.cosh(rho * s + r0)];
};
export type Trajet = { de: number; a: number; vers: Vue; e?: Ease; rho?: number };
export const camera = (t: number, depart: Vue, trajets: Trajet[]): Vue => {
  let v = depart;
  for (const k of trajets) { if (t <= k.de) break; v = trajet(v, k.vers, pr(t, k.de, k.a, k.e ?? E.voyage), k.rho); }
  return v;
};
export const Monde: React.FC<{ vue: Vue; w?: number; h?: number; children: React.ReactNode }> = ({ vue: [x, y, l], w = 1920, h = 1080, children }) => {
  const s = w / l;
  return <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${w / 2 - x * s}px,${h / 2 - y * s}px) scale(${s})` }}>{children}</div>;
};

/* ---------- Le texte ---------- */
type TexteP = { x: number; y: number; t: number; g?: number; c?: string; a?: "g" | "c" | "d"; o?: number; ch?: number; style?: React.CSSProperties; children: React.ReactNode };
/** Un texte posé : (x, y) = bord (ou centre) et milieu de la ligne. */
export const Tx: React.FC<TexteP> = ({ x, y, t, g = 400, c = C.encre, a = "g", o = 1, ch = -0.025, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(${a === "g" ? "0" : a === "c" ? "-50%" : "-100%"},-50%)`, fontFamily: POLICE, fontSize: t, fontWeight: g, color: c, opacity: o, letterSpacing: `${ch}em`, lineHeight: 1.3, whiteSpace: "pre", ...style }}>{children}</div>
);
/** Un texte en remplace un autre, au même endroit, en montant. `u` 0 → 1. */
export const Passe: React.FC<{ u: number; de: React.ReactNode; vers: React.ReactNode; ca?: string; cb?: string; a?: "g" | "c" | "d" }> = ({ u, de, vers, ca, cb, a = "g" }) => {
  const cote = a === "g" ? { left: 0 } : a === "d" ? { right: 0 } : { left: "50%" }, m = a === "c" ? "-50%" : "0";
  return <span style={{ position: "relative", display: "inline-block", verticalAlign: "top", overflow: "hidden", height: "1.3em", lineHeight: 1.3 }}>
    <span style={{ display: "block", visibility: "hidden", height: 0 }}>{de}</span><span style={{ display: "block", visibility: "hidden", height: 0 }}>{vers}</span>
    {u < 1 ? <span style={{ position: "absolute", top: 0, ...cote, color: ca, transform: `translate(${m},${-u * 105}%)` }}>{de}</span> : null}
    {u > 0 ? <span style={{ position: "absolute", top: 0, ...cote, color: cb, transform: `translate(${m},${(1 - u) * 105}%)` }}>{vers}</span> : null}</span>;
};
/** Un montant en remplace un autre, chiffre par chiffre, calé à droite ou à gauche. `t0` : instant ; revient à `ret`. */
export const Roule: React.FC<{ de: string; vers: string; t0: number; cad?: number; d?: number; ret?: number; cb?: string; g?: number; ch?: number }> = ({ de, vers, t0, cad = 0.028, d = 0.42, ret = RET, cb, g = 400, ch = -0.055 }) => {
  const t = useT(), n = Math.max(de.length, vers.length), x = [...de.padStart(n, " ")], y = [...vers.padStart(n, " ")];
  return <span style={{ display: "inline-flex", height: "1.3em", lineHeight: 1.3 }}>{x.map((c, i) => {
    const u = pr(t, t0 + i * cad, t0 + i * cad + d) * (1 - pr(t, ret, ret + 0.4, E.milieu)); if (c === y[i]) return <span key={i} style={{ whiteSpace: "pre", color: cb ? melange(C.encre, cb, u) : undefined }}>{c}</span>;
    const l = (z: string) => (z === " " ? 0 : mesure(z, 1, g, ch));
    return <span key={i} style={{ position: "relative", display: "inline-block", clipPath: "inset(0 -0.3em)", height: "1.3em", width: `${mix(l(c), l(y[i]), u)}em` }}>
      <span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "pre", top: 0, transform: `translateY(${-u * 105}%)` }}>{c}</span>
      <span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "pre", top: 0, transform: `translateY(${(1 - u) * 105}%)`, color: cb ?? undefined }}>{y[i]}</span></span>;
  })}</span>;
};
/** Une frappe au clavier, avec son trait. */
export const Frappe: React.FC<{ txt: string; de: number; vit?: number; trait?: [number, number] }> = ({ txt, de, vit = 0.045, trait }) => {
  const t = useT(), k = t > RET ? Math.ceil(txt.length * (1 - pr(t, RET, RET + 0.35, E.lin))) : Math.floor(borne((t - de) / (vit * txt.length)) * txt.length + 1e-6), on = trait ? t >= trait[0] && t < trait[1] : false;
  return <span style={{ whiteSpace: "pre" }}>{txt.slice(0, k)}<span style={{ display: "inline-block", width: "0.09em", height: "1.1em", margin: "0 0 0 0.09em", verticalAlign: "-0.17em", background: C.bleu, opacity: on ? 1 : 0 }} /></span>;
};

/* ---------- Les phrases du film ---------- */
export type Bout = string | { p: string; c?: string };
/** Une ou plusieurs lignes, mot à mot : chaque mot monte de derrière sa ligne, puis tout repart par le haut. */
export const Phrase: React.FC<{ l: Bout[][]; y: number; de: number; a: number; taille?: number; couleur?: string; verre?: boolean; cad?: number; gris?: number[] }> = ({ l, y, de, a, taille = 62, couleur = C.encre, verre, cad = 0.055, gris = [] }) => {
  const t = useT(); let n = 0; if (t < de || t > a + 0.7) return null;
  return <>{l.map((ligne, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: y + i * taille * 1.24 - taille * 0.65, display: "flex", justifyContent: "center", gap: `${taille * 0.235}px`, fontFamily: POLICE, fontSize: taille, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1.3, whiteSpace: "pre", color: gris.includes(i) ? C.gris : couleur }}>
    {ligne.flatMap((b) => (typeof b === "string" ? b.split(" ").filter(Boolean).map((m) => ({ m, p: undefined as undefined | { c?: string } })) : [{ m: b.p, p: { c: b.c } }])).map(({ m, p }, j) => {
      const d = de + n * cad, s = a + n * 0.018, u = pr(t, d, d + 0.62), v = pr(t, s, s + 0.34, E.sortie), dy = (1 - u) * 108 - v * 108; n++;
      const mot = <span style={{ display: "inline-block", transform: `translateY(${dy}%)` }}>{m}</span>;
      if (!p) return <span key={j} style={{ overflow: "hidden", padding: "0 0.05em", margin: "0 -0.05em", height: "1.3em" }}>{mot}</span>;
      const w = pr(t, d + 0.02, d + 0.58) * (1 - v);
      return <span key={j} style={{ position: "relative", height: "1.3em", padding: "0 0.3em", color: p.c }}><span style={{ position: "absolute", inset: "0.02em 0", borderRadius: "0.42em", background: verre ? "rgba(255,255,255,.2)" : "#fff", boxShadow: verre ? "inset 0 0 0 1.5px rgba(255,255,255,.34)" : OMBRE_FEUILLE, opacity: borne(borne((w - 0.12) * 1.8) * (1 - v * 4)), transform: `scale(${mix(0.86, 1, w)})` }} /><span style={{ position: "relative", display: "inline-block", overflow: "hidden", height: "1.3em", padding: "0 0.05em", margin: "0 -0.05em" }}>{mot}</span></span>;
    })}</div>)}</>;
};

/* ---------- Les objets ---------- */
export const Boite: React.FC<{ x: number; y: number; w: number; h: number; r?: number; fond?: string; ombre?: string; o?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, r = 24, fond = "#fff", ombre, o = 1, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, background: fond, boxShadow: ombre, opacity: o, ...style }}>{children}</div>
);
export const Filet: React.FC<{ x: number; y: number; w: number; c?: string; e?: number; o?: number }> = ({ x, y, w, c = C.filet, e = 1, o = 1 }) => <div style={{ position: "absolute", opacity: o, left: x, top: y - e / 2, width: w, height: e, borderRadius: e, background: c }} />;
export const Symbole: React.FC<{ x: number; y: number; t: number; c?: string; o?: number }> = ({ x, y, t, c = C.encre, o = 1 }) => <svg viewBox="0 0 512 512" style={{ position: "absolute", left: x - t / 2, top: y - t / 2, width: t, height: t, overflow: "visible", opacity: o }}><path d={SYMBOLE} fill={c} fillRule="evenodd" /></svg>;
/** Une coche fine qui se trace. */
export const Coche: React.FC<{ x: number; y: number; t?: number; u: number; c?: string; e?: number }> = ({ x, y, t = 30, u, c = C.accent, e = 2.4 }) => u <= 0 ? null : <svg viewBox="0 0 24 24" fill="none" style={{ position: "absolute", left: x - t / 2, top: y - t / 2, width: t, height: t, overflow: "visible" }}><path d="M4.500 12.800 9.600 17.800 19.500 6.800" stroke={c} strokeWidth={e} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${u} 2`} /></svg>;
export const Case: React.FC<{ x: number; y: number; t?: number; u: number }> = ({ x, y, t = 42, u }) => <><Boite x={x - t / 2} y={y - t / 2} w={t} h={t} r={t * 0.3} fond={melange("#ffffff", "#262626", u)} style={{ boxShadow: `inset 0 0 0 ${t * 0.09}px ${melange("#bdbdbd", "#262626", u)}` }} /><Coche x={x} y={y} t={t * 0.68} u={u} c="#fff" e={3} /></>;
export const Bascule: React.FC<{ x: number; y: number; k?: number; u: number; c?: string }> = ({ x, y, k = 1, u, c = C.encre }) => <div style={{ position: "absolute", left: x, top: y, width: 104, height: 60, borderRadius: 30, background: melange("#d6d8d2", c, u), transform: `translate(-50%,-50%) scale(${k})` }}><div style={{ position: "absolute", left: 6 + 44 * u, top: 6, width: 48, height: 48, borderRadius: 24, background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,.18)" }} /></div>;
/** Le bouton noir ; son mot change, sa largeur suit. `appui` : l'instant du clic. */
export const Bouton: React.FC<{ x: number; y: number; de: string; vers?: string; u?: number; appui?: number; clair?: boolean; h?: number; actif?: number; a?: "g" | "c" | "d"; coche?: boolean; l?: number; ia?: boolean; fond?: string }> = ({ x, y, de, vers = de, l, u = 0, appui = -9, clair, h = 80, actif = 1, a = "g", coche = false, ia, fond = "#262626" }) => {
  const t = useT(), f = h * 0.385, k = coche ? f * 1.25 * u : 0, n = mix(mesure(de, f, 500, -0.012), mesure(vers, f, 500, -0.012), u) + h * 0.86 + k, w = l ?? n, r = (w - n) / 2, z = t < appui ? pr(t, appui - 0.09, appui, E.lin) : 1 - pr(t, appui, appui + 0.3), gx = a === "g" ? x : a === "c" ? x - w / 2 : x - w;
  return <div style={{ position: "absolute", left: gx, top: y - h / 2, width: w, height: h, borderRadius: h * 0.17, background: clair ? "#fff" : ia ? "linear-gradient(rgba(32,16,29,.19),rgba(32,16,29,.19)), linear-gradient(110deg,#2d00f7,#f4001d,#f21a00,#dd3700,#f06a00,#f28900)" : melange("#d9d9d9", fond, actif), boxShadow: clair ? `inset 0 0 0 1px #e5e5e5` : undefined, transform: `scale(${1 - 0.045 * z})` }}>
    {coche ? <Coche x={r + h * 0.43 + f * 0.45} y={h / 2} t={f * 0.95} u={pr(u, 0.35, 1, E.lin)} c="#fff" e={3} /> : null}
    <Tx x={r + h * 0.43 + k} y={h / 2} t={f} g={500} ch={-0.012} c={clair ? "#404040" : "#fff"}><Passe u={u} de={de} vers={vers} /></Tx></div>;
};
/** La flèche. `cles` : [instant du départ, instant de l'arrivée, x, y]. */
export const Souris: React.FC<{ de: [number, number]; cles: [number, number, number, number][]; clics?: number[]; k?: number; o?: number }> = ({ de, cles, clics = [], k = 1, o = 1 }) => {
  const t = useT(); let [x, y] = de;
  for (const [a, b, u, v] of cles) { const q = pr(t, a, b, E.main), arc = Math.sin(Math.PI * q) * Math.hypot(u - x, v - y) * 0.05; x = mix(x, u, q); y = mix(y, v, q) - arc; }
  const z = clics.reduce((m, c) => Math.max(m, t < c ? pr(t, c - 0.09, c, E.lin) : 1 - pr(t, c, c + 0.26)), 0);
  return <svg viewBox="0 0 24 24" style={{ position: "absolute", left: x - 11 * k, top: y - 6 * k, width: 62 * k, height: 62 * k, opacity: o, overflow: "visible", transform: `scale(${1 - 0.17 * z})`, transformOrigin: "18% 12%", filter: "drop-shadow(0 5px 7px rgba(20,12,28,.28))" }}><path d="M4.300 2.700 L4.300 18.900 L8 15.400 L10.700 21.300 L13.900 19.900 L11.300 14.100 L16.600 13.700 Z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
};
/** Le soir : le ciel violet et orangé, sans relief. */
export const Soir: React.FC<{ w: number; h: number; y?: number }> = ({ w, h, y = 0.5 }) => <Img src={staticFile("bureau-ciel-soir.webp")} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, objectFit: "cover", objectPosition: `50% ${y * 100}%` }} />;
/** Le paysage du film : les collines en fleurs sous le soir. C'est la première vidéo de la formation. `u` : la profondeur, les collines avancent quand on y entre. */
export const Paysage: React.FC<{ u?: number }> = ({ u = 0 }) => <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#b59fbc" }}><Img src={staticFile("bureau-ciel-soir.webp")} style={{ position: "absolute", left: 0, top: 0, width: 1600, height: 900 }} /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(58,26,96,.52) 0%, rgba(74,34,104,.34) 34%, rgba(90,40,100,0) 62%)" }} /><Img src={staticFile("collines-sol.webp")} style={{ position: "absolute", left: -50, top: 4 + 46 * u, width: 1700, transform: `scale(${1 - 0.028 * u})`, transformOrigin: "50% 60%" }} /></div>;
export { SYMBOLE };
