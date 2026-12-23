import React from "react";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, ENCRE, O, Rond } from "../extrait/base";
import { mele, useI } from "../film/pieces";

/** LES OBJETS DU FILM 10. Tout est posé dans la scène de 1280 × 720 ; un rectangle se décrit par R, et passe d'un état à l'autre avec `va`. */
export type R = { x: number; y: number; l: number; h: number; r: number };
export const va = (p: number, a: R, b: R): R => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, l: a.l + (b.l - a.l) * p, h: a.h + (b.h - a.h) * p, r: a.r + (b.r - a.r) * p });
export const nb = (p: number, a: number, b: number) => a + (b - a) * p;
export const COQUE = "#f3f0eb", DOUX = "#f6f3ef", FILET = "#ddd8d1", GRIS = "#85807a", CREME = "#fffaf5", PALE = "#b9b3ab";

/** Une carte : une coque gris chaud, un intérieur blanc. `x`, `y` suivent la scène au point près, sans caler sur un pixel entier. */
export const Plaque: React.FC<{ b: R; o?: number; marge?: number; ombre?: number; fond?: string; dedans?: string; children?: React.ReactNode }> = ({ b, o = 1, marge = 12, ombre = 0.3, fond = COQUE, dedans = "#fff", children }) => o <= 0 ? null : (
  <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, transform: `translate(${b.x}px,${b.y}px)`, opacity: o }}>
    <Ombre l={b.l} h={b.h} dy={34} flou={80} retrait={36} c="70,45,25" o={ombre} />
    <i style={{ position: "absolute", inset: 0, borderRadius: b.r, background: fond, boxShadow: "0 0 0 1.1px rgba(60,40,25,.1), 0 2px 6px rgba(70,45,25,.05)" }} />
    {marge > 0 && <i style={{ position: "absolute", inset: marge, borderRadius: Math.max(4, b.r - marge), background: dedans, boxShadow: "0 0 0 1px rgba(60,40,25,.05)" }} />}{children}
  </div>);

/** Un texte qui peut changer de taille et d'ancrage sans sauter : `a` = 0 à gauche, .5 au centre, 1 à droite. */
export const Mo: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; a?: number; e?: number; o?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, t, g = 500, c = ENCRE, a = 0, e = -0.035, o = 1, children, style }) => o <= 0 ? null : (
  <div style={{ position: "absolute", left: 0, top: 0, fontSize: 40, fontWeight: g, color: c, letterSpacing: `${e}em`, lineHeight: 1.2, whiteSpace: "nowrap", opacity: o, transformOrigin: "0 0", transform: `translate(${x}px,${y + t * 0.05}px) scale(${t / 40}) translate(${-a * 100}%,-50%)`, ...style }}>{children}</div>);

export const Avatar: React.FC<{ x: number; y: number; r: number; i: string; fond?: string; c?: string; o?: number }> = ({ x, y, r, i, fond = "#e9e4dd", c = "#5d5852", o = 1 }) => o <= 0 ? null : <>
  <i style={{ position: "absolute", left: 0, top: 0, width: 2 * r, height: 2 * r, borderRadius: "50%", background: fond, opacity: o, transform: `translate(${x - r}px,${y - r}px)` }} /><Mo x={x} y={y - r * 0.02} t={r * 0.88} g={600} c={c} a={0.5} e={-0.02} o={o}>{i}</Mo></>;
export const Omega: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, opacity: o, transformOrigin: "0 0", transform: `translate(${x - r}px,${y - r}px) scale(${r / 40})` }}><Rond r={40} signe="#fff" /></div>;

/** Une phrase, en haut de l'écran. Chaque mot arrive en noir, par le bas ; posée, elle ne bouge plus. `@` devant un mot : le rond d'Omega. */
export const Phrase: React.FC<{ de: number; a: number; y?: number; t?: number; pas?: number; quand?: number[]; children: string }> = ({ de, a, y = 68, t: c = 43, pas = 2.1, quand, children }) => {
  const t = useI(), s = borne((t - a) / 4.5); if (t < de - 1 || s >= 1) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.2, fontSize: c, fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.1, whiteSpace: "nowrap", opacity: 1 - s, transform: `translateY(${-c * 0.55 * s * s}px)` }}>
    {children.split(" ").map((m, k) => { const d = quand ? quand[k] : de + k * pas, e = arrive(t, d, 8); return <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: c * 0.17, marginLeft: m[0] === "@" ? c * 0.14 : 0, opacity: borne((t - d + 0.6) / 2.6), transform: `translateY(${(1 - e) * c * 0.62}px)` }}>{m[0] === "@" && <Rond r={c * 0.4} signe="#fff" />}{m.replace("@", "")}</span>; })}</div>;
};

/* ── La carte de connexion : 1000 × 564, en coordonnées de la carte ── */
export const LC = 1000, HC = 564, CHAMP: R = { x: 48, y: 150, l: 904, h: 170, r: 38 }, BOUTON: R = { x: 660, y: 388, l: 292, h: 112, r: 56 };
export const caseR = (k: number): R => ({ x: 48 + k * 154.4, y: 178, l: 132, h: 170, r: 30 });
/** La phrase tapée, et la place de chacune de ses lettres (mesurée dans la police, pour 1 px de corps). */
export const TAPE = "Votre comptable se connecte.", N = TAPE.length;
const XL = [0, 0.589, 1.093, 1.453, 1.752, 2.273, 2.461, 2.959, 3.482, 4.294, 4.818, 5.164, 5.666, 6.214, 6.434, 6.955, 7.143, 7.615, 8.136, 8.324, 8.822, 9.345, 9.863, 10.387, 10.898, 11.377, 11.717, 12.238, 12.396];
/** La phrase a la largeur des points qui la remplacent : la lettre devient un point presque sans bouger. */
const PAS = 26.3, CORPS = (N * PAS) / XL[N], X0 = CHAMP.x + 44, YP = CHAMP.y + 108;
export const Point: React.FC<{ x: number; y: number; r?: number; c?: string; k?: number; o?: number }> = ({ x, y, r = 8, c = ENCRE, k = 1, o = 1 }) => <i style={{ position: "absolute", left: -r, top: -r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: c, opacity: o, transform: `translate(${x}px,${y}px) scale(${k})` }} />;
const Barre: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => <i style={{ position: "absolute", left: 0, top: 0, width: 3.4, height: h, borderRadius: 2, background: O, transform: `translate(${x}px,${y - h / 2}px)` }} />;

/** Le champ : la phrase se tape (`frappe`), ses lettres deviennent des points (`points`), puis trois points se tapent (`suite`). `vague` : la lumière qui passe sur les points. */
export const Champ: React.FC<{ frappe: number; pas: number; points: number; pasPoint: number; suite: number[]; vague?: number; o?: number }> = ({ frappe, pas, points, pasPoint, suite, vague = 1e4, o = 1 }) => {
  const t = useI(), n = Math.floor((t - frappe) / pas), plus = suite.filter((d) => t >= d).length, onde = (k: number) => { const u = (t - vague - k * 0.75) / 3.4; return Math.abs(u) < 1 ? Math.cos((u * Math.PI) / 2) ** 2 : 0; };
  const fin = suite[suite.length - 1] + 7, libre = t > points + N * pasPoint + 4, clign = Math.floor((t - points) / 8) % 2 === 0;
  return o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
    <i style={{ position: "absolute", left: CHAMP.x, top: CHAMP.y, width: CHAMP.l, height: CHAMP.h, borderRadius: CHAMP.r, background: DOUX, boxShadow: `inset 0 0 0 3.2px ${ENCRE}` }} /><Mo x={X0} y={CHAMP.y + 44} t={23} g={400} c={GRIS} e={-0.012}>Mot de passe</Mo>
    {[...TAPE].map((l, k) => { if (n < k) return null; const d = points + k * pasPoint, but = X0 + (k + 0.5) * PAS, ici = X0 + ((XL[k] + XL[k + 1]) / 2 + 0.027) * CORPS, w = onde(k);
      return t >= d ? <Point key={k} x={ici + (but - ici) * arrive(t, d, 8)} y={YP - 9 * w} k={1 + 0.5 * w} c={w > 0.05 ? mele(ENCRE, O, w * 1.6) : ENCRE} />
        : <span key={k} style={{ position: "absolute", left: 0, top: 0, fontSize: CORPS, fontWeight: 500, lineHeight: 1, letterSpacing: "-.055em", whiteSpace: "pre", transform: `translate(${X0 + XL[k] * CORPS}px,${YP - CORPS * 0.48}px)` }}>{l}</span>; })}
    {suite.slice(0, plus).map((d, k) => { const w = onde(N + k); return <Point key={k} x={X0 + (N + k + 0.5) * PAS} y={YP - 9 * w} k={(1 + 0.5 * w) * (0.4 + 0.6 * arrive(t, d, 4))} c={w > 0.05 ? mele(ENCRE, O, w * 1.6) : ENCRE} />; })}
    {n >= 0 && t < points && <Barre x={X0 + XL[Math.min(N, n + 1)] * CORPS + 5} y={YP} h={CORPS * 1.05} />}
    {libre && t < fin && (plus > 0 || clign) && <Barre x={X0 + (N + plus) * PAS + 6} y={YP} h={44} />}
  </div>;
};
/** L'heure, en minutes depuis minuit. */
export const heure = (m: number) => { const v = ((Math.round(m) % 1440) + 1440) % 1440, h = Math.floor(v / 60), n = v % 60; return `${h} h ${String(n).padStart(2, "0")}`; };
/** L'en-tête : le nom, le poste, l'heure. */
export const EnTete: React.FC<{ minutes: number; o?: number; oh?: number }> = ({ minutes, o = 1, oh = 1 }) => o <= 0 ? null : <><Avatar x={84} y={84} r={34} i="M" o={o} /><Mo x={134} y={69} t={33} g={600} o={o}>Maya</Mo><Mo x={134} y={103} t={22} g={400} c={GRIS} e={-0.012} o={o}>Comptable</Mo><Mo x={LC - 52} y={85} t={56} g={500} a={1} e={-0.045} o={o * oh} style={{ fontVariantNumeric: "tabular-nums" }}>{heure(minutes)}</Mo></>;
/** Le pied : Omega à gauche, le bouton à droite. */
export const Pied: React.FC<{ vif: boolean; appui?: number; o?: number; ob?: number }> = ({ vif, appui = 0, o = 1, ob = 1 }) => <><Omega x={76} y={444} r={25} o={o} /><Mo x={114} y={443} t={34} g={600} o={o}>Omega</Mo>
  {ob > 0 && <div style={{ position: "absolute", left: BOUTON.x, top: BOUTON.y, width: BOUTON.l, height: BOUTON.h, borderRadius: BOUTON.r, background: vif ? O : "#ebe7e2", display: "grid", placeItems: "center", fontSize: 38, fontWeight: 600, letterSpacing: "-.035em", color: vif ? CREME : PALE, opacity: ob, transform: `scale(${1 - 0.055 * appui})` }}>Continuer</div>}</>;
