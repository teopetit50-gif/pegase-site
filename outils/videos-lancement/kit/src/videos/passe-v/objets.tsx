import React from "react";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, ENCRE, O, Rond } from "../extrait/base";
import { mele, useI } from "../film/pieces";

/** LES OBJETS DU FILM 10, EN HAUTEUR. Tout est posé dans la scène de 720 × 1280 (REGLES.md, § 10) ; un rectangle se décrit par R, et passe d'un état à l'autre avec `va`. */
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

/** Une phrase, en haut de l'écran : une ligne, ou deux, coupées par `|`. Chaque mot arrive en noir, par le bas ; posée, elle ne bouge plus. `@` devant un mot : le rond d'Omega. */
export const Phrase: React.FC<{ de: number; a: number; t?: number; pas?: number; quand?: number[]; children: string }> = ({ de, a, t: c = 44, pas = 2.1, quand, children }) => {
  const t = useI(), s = borne((t - a) / 4.5); if (t < de - 1 || s >= 1) return null; const L = children.split("|").map((l) => l.trim().split(" ")), Y = L.length > 1 ? [174, 231] : [224];
  return <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - s, transform: `translateY(${-c * 0.55 * s * s}px)` }}>{L.map((mots, l) => <div key={l} style={{ position: "absolute", left: 0, width: 720, top: Y[l] - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.2, fontSize: c, fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.1, whiteSpace: "nowrap" }}>
    {mots.map((m, i) => { const k = i + (l ? L[0].length : 0), d = quand ? quand[k] : de + k * pas, e = arrive(t, d, 8); return <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: c * 0.17, opacity: borne((t - d + 0.6) / 2.6), transform: `translateY(${(1 - e) * c * 0.62}px)` }}>{m[0] === "@" && <Rond r={c * 0.4} signe="#fff" />}{m.replace("@", "")}</span>; })}</div>)}</div>;
};

/* ── La carte de connexion : 624 × 680, en coordonnées de la carte ── */
export const LC = 624, HC = 680, CHAMP: R = { x: 36, y: 252, l: 552, h: 152, r: 36 }, BOUTON: R = { x: 288, y: 524, l: 300, h: 116, r: 58 };
/** Les six cases du voleur, en rang sous l'en-tête ; les six mêmes chez Maya, en deux rangs de trois ; et le matin, au milieu de la carte. */
export const caseR = (k: number): R => ({ x: 36 + k * 94, y: 172, l: 82, h: 140, r: 24 });
export const caseM = (k: number): R => ({ x: 36 + (k % 3) * 189, y: 172 + Math.floor(k / 3) * 243, l: 174, h: 229, r: 34 });
export const caseJ = (k: number): R => ({ ...caseR(k), y: 258 });
/** La phrase tapée, et la place de chacune de ses lettres (mesurée dans la police, pour 1 px de corps). */
export const TAPE = "Votre comptable se connecte.", N = TAPE.length;
const XL = [0, 0.589, 1.093, 1.453, 1.752, 2.273, 2.461, 2.959, 3.482, 4.294, 4.818, 5.164, 5.666, 6.214, 6.434, 6.955, 7.143, 7.615, 8.136, 8.324, 8.822, 9.345, 9.863, 10.387, 10.898, 11.377, 11.717, 12.238, 12.396];
/** La phrase remplit le champ ; les points, un peu plus serrés, laissent la place des trois suivants. */
const PAS = 15.7, CORPS = 39.2, X0 = CHAMP.x + 28, YP = CHAMP.y + 99;
export const Point: React.FC<{ x: number; y: number; r?: number; c?: string; k?: number; o?: number }> = ({ x, y, r = 5.4, c = ENCRE, k = 1, o = 1 }) => <i style={{ position: "absolute", left: -r, top: -r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: c, opacity: o, transform: `translate(${x}px,${y}px) scale(${k})` }} />;
const Barre: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => <i style={{ position: "absolute", left: 0, top: 0, width: 2.8, height: h, borderRadius: 2, background: O, transform: `translate(${x}px,${y - h / 2}px)` }} />;

/** Le champ : la phrase se tape (`frappe`), ses lettres deviennent des points (`points`), puis trois points se tapent (`suite`). `vague` : la lumière qui passe sur les points. */
export const Champ: React.FC<{ frappe: number; pas: number; points: number; pasPoint: number; suite: number[]; vague?: number; o?: number }> = ({ frappe, pas, points, pasPoint, suite, vague = 1e4, o = 1 }) => {
  const t = useI(), n = Math.floor((t - frappe) / pas), plus = suite.filter((d) => t >= d).length, onde = (k: number) => { const u = (t - vague - k * 0.75) / 3.4; return Math.abs(u) < 1 ? Math.cos((u * Math.PI) / 2) ** 2 : 0; };
  const fin = suite[suite.length - 1] + 7, libre = t > points + N * pasPoint + 4, clign = Math.floor((t - points) / 8) % 2 === 0;
  return o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
    <i style={{ position: "absolute", left: CHAMP.x, top: CHAMP.y, width: CHAMP.l, height: CHAMP.h, borderRadius: CHAMP.r, background: DOUX, boxShadow: `inset 0 0 0 2.8px ${ENCRE}` }} /><Mo x={X0} y={CHAMP.y + 44} t={22} g={400} c={GRIS} e={-0.012}>Mot de passe</Mo>
    {[...TAPE].map((l, k) => { if (n < k) return null; const d = points + k * pasPoint, but = X0 + (k + 0.5) * PAS, ici = X0 + ((XL[k] + XL[k + 1]) / 2 + 0.027) * CORPS, w = onde(k);
      return t >= d ? <Point key={k} x={ici + (but - ici) * arrive(t, d, 8)} y={YP - 7 * w} k={1 + 0.5 * w} c={w > 0.05 ? mele(ENCRE, O, w * 1.6) : ENCRE} />
        : <span key={k} style={{ position: "absolute", left: 0, top: 0, fontSize: CORPS, fontWeight: 500, lineHeight: 1, letterSpacing: "-.055em", whiteSpace: "pre", transform: `translate(${X0 + XL[k] * CORPS}px,${YP - CORPS * 0.48}px)` }}>{l}</span>; })}
    {suite.slice(0, plus).map((d, k) => { const w = onde(N + k); return <Point key={k} x={X0 + (N + k + 0.5) * PAS} y={YP - 7 * w} k={(1 + 0.5 * w) * (0.4 + 0.6 * arrive(t, d, 4))} c={w > 0.05 ? mele(ENCRE, O, w * 1.6) : ENCRE} />; })}
    {n >= 0 && t < points && <Barre x={X0 + XL[Math.min(N, n + 1)] * CORPS + 4} y={YP} h={CORPS * 1.05} />}
    {libre && t < fin && (plus > 0 || clign) && <Barre x={X0 + (N + plus) * PAS + 4} y={YP} h={34} />}
  </div>;
};
/** L'heure, en minutes depuis minuit. */
export const heure = (m: number) => { const v = ((Math.round(m) % 1440) + 1440) % 1440, h = Math.floor(v / 60), n = v % 60; return `${h} h ${String(n).padStart(2, "0")}`; };
/** L'en-tête : le nom, le poste, l'heure. */
export const EnTete: React.FC<{ minutes: number; o?: number; oh?: number }> = ({ minutes, o = 1, oh = 1 }) => o <= 0 ? null : <><Avatar x={76} y={92} r={36} i="M" o={o} /><Mo x={130} y={76} t={36} g={600} o={o}>Maya</Mo><Mo x={130} y={112} t={23} g={400} c={GRIS} e={-0.012} o={o}>Comptable</Mo><Mo x={LC - 40} y={93} t={60} g={500} a={1} e={-0.045} o={o * oh} style={{ fontVariantNumeric: "tabular-nums" }}>{heure(minutes)}</Mo></>;
/** Le pied : Omega à gauche, le bouton à droite. */
export const Pied: React.FC<{ vif: boolean; appui?: number; o?: number; ob?: number }> = ({ vif, appui = 0, o = 1, ob = 1 }) => <><Omega x={63} y={582} r={27} o={o} /><Mo x={104} y={581} t={36} g={600} o={o}>Omega</Mo>
  {ob > 0 && <div style={{ position: "absolute", left: BOUTON.x, top: BOUTON.y, width: BOUTON.l, height: BOUTON.h, borderRadius: BOUTON.r, background: vif ? O : "#ebe7e2", display: "grid", placeItems: "center", fontSize: 40, fontWeight: 600, letterSpacing: "-.035em", color: vif ? CREME : PALE, opacity: ob, transform: `scale(${1 - 0.055 * appui})` }}>Continuer</div>}</>;
