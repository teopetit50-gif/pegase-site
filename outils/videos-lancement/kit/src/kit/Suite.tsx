import React from "react";
import { Img, staticFile } from "remotion";
import { arrive, borne, Cles, O, Rond } from "../videos/extrait/base";
import { piste } from "../videos/film/suit";
import { BOITES } from "./omega";
import { Ombre } from "./ombre";

/**
 * LA SUITE : un objet devient le suivant (REGLES.md, § 0.3). Repère 1280 × 720, `t` en images à 30 i/s.
 * Exemple complet, à copier : src/videos/suite/Suite.tsx.
 *
 *   const f = trajet(t, [[0, PASTILLE], [44, FEUILLE], [118, FENETRE]]);   // une seule forme pour tout le film
 *   <Carte f={f}><Etat t={t} de={-9} a={48}>…</Etat><Etat t={t} de={54} a={122}>…</Etat></Carte>
 *
 * La forme voyage, son contenu se vide au départ et revient à l'arrivée : la page n'est jamais vide.
 */
export type Forme = { x: number; y: number; l: number; h: number; r: number };
const PASSE: Cles = [[0, 0], [1, 0.012], [2, 0.045], [3, 0.115], [4, 0.24], [5, 0.41], [6, 0.565], [7, 0.685], [8, 0.775], [9, 0.843], [10, 0.893], [11, 0.93], [12, 0.957], [13, 0.976], [14, 0.989], [15, 0.997], [16, 1], [20, 1]];
/** 0 puis 1 en 16 images (une demi-seconde) : élan court, plein milieu en quatre images, freinage trois fois plus long, arrêt net. */
export const passe = (t: number, de: number) => piste(t - de, PASSE);
export const mele = <T extends Record<string, number>>(a: T, b: T, p: number): T => Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * p])) as T;
/** La forme à l'instant t : [image du départ, forme visée]. La première est la forme de départ. */
export const trajet = <T extends Record<string, number>>(t: number, E: [number, T][]): T => E.slice(1).reduce((f, [de, v]) => mele(f, v, passe(t, de)), E[0][1]);

/** Le support blanc qui change de forme. Bords calculés au dixième de pixel : aucun saut. `trait` et `ombre` : 0 à 1. */
export const Carte: React.FC<{ f: Forme; fond?: string; ombre?: number; trait?: number; o?: number; children?: React.ReactNode }> = ({ f, fond = "#fff", ombre = 1, trait = 1, o = 1, children }) => o <= 0 ? null : (
  <div style={{ position: "absolute", inset: 0, opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${f.x}px,${f.y}px)` }}><Ombre l={f.l} h={f.h} dy={Math.min(34, 10 + f.h * 0.06)} flou={Math.min(76, 26 + f.h * 0.11)} retrait={Math.min(34, f.h * 0.1)} c="48,38,28" o={0.27 * ombre} /></div>
    <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={f.x} y={f.y} width={f.l} height={f.h} rx={Math.min(f.r, f.h / 2)} fill={fond} stroke={`rgba(20,18,16,${0.11 * trait})`} strokeWidth={1.2} /></svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: `inset(${f.y + 0.5}px ${1280 - f.x - f.l + 0.5}px ${720 - f.y - f.h + 0.5}px ${f.x + 0.5}px round ${Math.min(f.r, f.h / 2)}px)` }}>{children}</div>
  </div>);
/** Un contenu de la carte : visible de `de` à `a`. Il part en trois images, il revient en quatre. */
export const Etat: React.FC<{ t: number; de: number; a: number; children: React.ReactNode }> = ({ t, de, a, children }) => { const o = Math.min(borne((t - de + 0.5) / 4), borne((a - t) / 3)); return o <= 0 ? null : <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>; };
/** Pose un dessin fait pour une largeur `l` sur la forme : il grandit et rapetisse avec elle. */
export const Pose: React.FC<{ f: Forme; l: number; children: React.ReactNode }> = ({ f, l, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: l, transformOrigin: "0 0", transform: `translate(${f.x}px,${f.y}px) scale(${f.l / l})` }}>{children}</div>;
const image = (nom: string, style: React.CSSProperties) => { const b = BOITES[nom]; return <Img src={staticFile(`ecrans/${nom}.webp`)} style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, ...style }} />; };
/** Une vraie fenêtre d'Omega, dans l'état atteint à l'instant t : [image, nom]. Elle change d'un coup, comme un vrai logiciel. */
export const Ecran: React.FC<{ f: Forme; t: number; etats: [number, string][] }> = ({ f, t, etats }) => <Pose f={f} l={BOITES[etats[0][1]].l}>{image(etats.filter(([de], k) => k === 0 || t >= de).pop()![1], { clipPath: "inset(.7px round 11px)" })}</Pose>;
/** La même, qui se remplit rang par rang. `coupes` : les hauteurs où couper, en pixels de la fenêtre ; le premier rang est déjà là. */
export const Rangs: React.FC<{ f: Forme; t: number; nom: string; coupes: number[]; de: number; pas?: number }> = ({ f, t, nom, coupes, de, pas = 3 }) => { const b = BOITES[nom], c = [0, ...coupes, b.h]; return <Pose f={f} l={b.l}>{c.slice(0, -1).map((y, k) => { const e = k ? arrive(t, de + (k - 1) * pas, 9) : 1, o = k ? borne((t - de - (k - 1) * pas + 0.6) / 3) : 1; return o <= 0 ? null : <React.Fragment key={y}>{image(nom, { clipPath: `inset(${y || 0.7}px .7px ${Math.max(0.7, b.h - c[k + 1])}px .7px${k ? "" : " round 11px 11px 0 0"})`, opacity: o, transform: `translateY(${(1 - e) * 20}px)` })}</React.Fragment>; })}</Pose>; };

/** La phrase du haut. Elle change mot par mot, en roulant, pendant que l'objet du dessous travaille. `*mot*` : en orange. `null` : plus de phrase. */
export const Titres: React.FC<{ t: number; liste: [number, string | null][]; x?: number; y?: number; c?: number; pas?: number }> = ({ t, liste, x = 640, y = 78, c = 41, pas = 2 }) => <>{liste.map(([de, texte], k) => {
  const fin = liste[k + 1]?.[0] ?? 1e6; if (!texte || t < de - 1 || t > fin + 7) return null;
  return <div key={k} style={{ position: "absolute", left: x - 640, width: 1280, top: y - c * 0.72, height: c * 1.44, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.235, fontSize: c, fontWeight: 520, letterSpacing: "-.045em", whiteSpace: "nowrap", color: "#111214", clipPath: "inset(-6% 0 -6% 0)" }}>{texte.split(" ").map((m, i) => {
    const a = arrive(t, de + i * pas, 9), q = borne((t - fin + 5 - i * 0.5) / 6), s = q * q, or = m.startsWith("*"); return <span key={i} style={{ display: "inline-block", color: or ? "#ee6f26" : undefined, transform: `translateY(${((1 - a) * 1.25 - s * 1.35) * c}px) rotate(${(1 - a) * 5}deg)`, opacity: Math.min(borne((t - de - i * pas + 0.5) / 2), 1 - borne((q - 0.55) / 0.45)) }}>{m.replace(/\*/g, "")}</span>; })}</div>; })}</>;
/** Un nombre qui défile jusqu'à sa valeur, chiffre par chiffre. Net, sans flou. `v` : la valeur à l'instant, si elle suit autre chose que le temps (une étape cochée dans la fenêtre). */
export const Defile: React.FC<{ t: number; de: number; duree?: number; depuis?: number; vers: number; v?: number }> = ({ t, de, duree = 18, depuis = 0, vers, v: vue }) => { const v = vue ?? depuis + (vers - depuis) * arrive(t, de, duree), n = String(vers).length; return <span style={{ display: "inline-flex", height: "1.2em", lineHeight: "1.2em", overflow: "hidden", fontVariantNumeric: "tabular-nums" }}>{Array.from({ length: n }, (_, k) => { const p = 10 ** (n - 1 - k), u = v / p, e = Math.floor(u), r = p === 1 ? u - e : borne((u - e) * p - (p - 1)), y = (e % 10) + r; return <span key={k} style={{ display: "inline-block", height: "1.2em", transform: `translateY(${-y * 1.2}em)` }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((x, i) => <span key={i} style={{ display: "block", height: "1.2em" }}>{x}</span>)}</span>; })}</span>; };
/** L'étiquette qui sort du bord d'une fenêtre et dit ce qu'il faut voir. (x, y) : son bord gauche, son milieu. */
export const Etiquette: React.FC<{ t: number; de: number; a: number; x: number; y: number; l: number; h?: number; children: React.ReactNode }> = ({ t, de, a, x, y, l, h = 46, children }) => { const e = passe(t, de), s = passe(t, a - 9), k = e * (1 - s); if (k <= 0.004) return null; return <Carte f={{ x: x - (1 - k) * 34, y: y - h / 2, l: h + (l - h) * k, h, r: h / 2 }} o={borne(k * 5)}>
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x - (1 - k) * 34}px,${y - h / 2}px)`, height: h, display: "flex", alignItems: "center", gap: 10, paddingLeft: 17, fontSize: 18.5, fontWeight: 500, letterSpacing: "-.025em", color: "#1b1d20", whiteSpace: "nowrap" }}><i style={{ width: 9, height: 9, borderRadius: 9, background: O }} />{children}</div></Carte>; };
/** Le guide : le petit carré orange d'Omega. Il saute d'un point à l'autre et arrive avant le reste. [départ, arrivée, x, y] */
export const Guide: React.FC<{ t: number; de: number; a: number; K: [number, number, number, number][]; c?: number }> = ({ t, de, a, K, c = 30 }) => { const e = arrive(t, de, 7) * (1 - borne((t - a) / 4)); if (e <= 0) return null; let x = K[0][2], y = K[0][3], v = 0;
  for (let k = 1; k < K.length; k++) { const [d, f, X, Y] = K[k], p = borne((t - d) / (f - d)), q = p * p * p * (10 - 15 * p + 6 * p * p); v += p > 0 && p < 1 ? Math.sin(Math.PI * p) * Math.sign(Y - y || X - x) : 0; x += (X - x) * q; y += (Y - y) * q; }
  return <div style={{ position: "absolute", left: 0, top: 0, width: c, height: c, borderRadius: c * 0.29, overflow: "hidden", background: O, display: "grid", placeItems: "center", boxShadow: "0 5px 14px rgba(230,96,30,.3)", transform: `translate(${x - c / 2}px,${y - c / 2}px) rotate(${v * 9}deg) scale(${e})` }}><Rond r={c * 0.46} signe="#fff" fond="transparent" /></div>; };
/** Le curseur va d'un point à l'autre, à vitesse nulle aux deux bouts. [départ, arrivée, x, y] */
export const chemin = (t: number, K: [number, number, number, number][]): [number, number] => { let x = K[0][2], y = K[0][3]; for (const [de, a, X, Y] of K.slice(1)) { const p = borne((t - de) / (a - de)), q = p * p * p * (10 - 15 * p + 6 * p * p); x += (X - x) * q; y += (Y - y) * q; } return [x, y]; };
/** Le bouton s'enfonce, puis revient. */
export const appui = (t: number, de: number) => arrive(t, de, 2.4) - arrive(t, de + 2.8, 5);
/** LA PLONGÉE. La caméra fonce sur le point (x, y) de la scène en huit images, tient, puis ressort. `s` : le grossissement. Rien n'est flou : au plus vite, elle ne dure que deux images. */
const FONCE: Cles = [[0, 0], [1, 0.006], [2, 0.022], [3, 0.055], [4, 0.13], [5, 0.34], [6, 0.7], [7, 0.86], [8, 0.93], [9, 0.963], [10, 0.982], [11, 0.993], [12, 1], [16, 1]];
export const plonge = (t: number, de: number, a: number, x: number, y: number, s: number): React.CSSProperties => { const p = piste(t - de, FONCE) * (1 - piste(t - a, FONCE)), z = Math.pow(s, p), q = s === 1 ? p : (z - 1) / (s - 1); return { position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${(640 - x * s) * q}px,${(360 - y * s) * q}px) scale(${z})` }; };
/** Les fils qui partent d'un nom vers ce qu'il contient. `p` : 0 à 1, la part tracée ; un point orange court au bout. */
export const Fil: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; q?: number }> = ({ x1, y1, x2, y2, p, q = 0 }) => { const m = (x1 + x2) / 2, B = (k: number) => { const u = 1 - k, X = u ** 3 * x1 + 3 * u * u * k * m + 3 * u * k * k * m + k ** 3 * x2, Y = u ** 3 * y1 + 3 * u * u * k * y1 + 3 * u * k * k * y2 + k ** 3 * y2; return [X, Y]; }, c = q > 0 && q < 1 ? B(1 - q) : null; return p <= 0 ? null : <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`} fill="none" stroke="#f3a27a" strokeWidth={1.8} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - p} />{c && <circle cx={c[0]} cy={c[1]} r={4.6} fill={O} />}</svg>; };
