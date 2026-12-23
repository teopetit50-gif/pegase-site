import React from "react";
import { glisse, vient, voyage, Vue } from "../travail/base";
import { borne, C, Cadre, Coins, melange, TITRE, useT, va, vue } from "../recit/feuille";

/**
 * « RACONTEZ-NOUS VOTRE JOURNÉE. », version 9 : LES PASSAGES. Relevés sur acme, passés en clair : un objet devient le suivant, des carrés balaient l'écran, un carré orange court le long du trait.
 * RÈGLE DU REPOS, inchangée : on part vite, on finit doucement, puis plus rien ne bouge.
 */
export const F = { dit: 0, croyez: 90, ecrivez: 135, heure: 190, ecrit: 250, faux: 318, huit: 358, existe: 412, pas: 460, fenetre: 508, menu: 568, sept: 616, rien: 672, raconte: 742, devenu: 790, nom: 870, appel: 932, fin: 1024 };

/** Un cadrage par son centre : le point (cx, cy) de la feuille au milieu de l'écran, à l'échelle `s`. Tailles : REGLES § 0, « Pas trop près ». */
export const centre = (cx: number, cy: number, s: number): Cadre => ({ x: cx - 640 / s, y: cy - 360 / s, s });
/** L'échelle d'une vue, l'abscisse de la feuille qui se trouve sous le point `x` de l'écran. */
export const sous = (c: Cadre, x: number) => c.x + x / c.s;

/** Un trajet vif, de 0 à 1 : `glisse` (REGLES § 5.3), ramené à `duree` images. */
export const file = (t: number, de: number, duree = 21) => glisse((t - de) * (21 / duree), 0);
/** Une arrivée : 1 au départ, 0 une fois posé. Le gros du chemin en cinq images. */
export const pose = (t: number, de: number, k = 1.25) => vient((t - de) * k, 0) / 205;
/** Un départ : 0 puis 1, en accélérant. */
export const part = (t: number, de: number, duree = 7) => { const q = borne((t - de) / duree); return q * q * q; };

/** La caméra : de repos en repos, en filant. */
export const camera = (t: number, debut: Cadre, K: [number, number, Cadre][]): Vue => { let v = vue(debut); for (const [de, duree, c] of K) { if (t < de) break; v = duree ? voyage(file(t, de, duree), v, vue(c)) : vue(c); } return v; };

/* ── Les phrases du film ── */
/** Des mots qui montent un à un de sous la ligne, orange puis noirs, et repartent par le haut. `garde` : les premiers mots, déjà là, qui restent. */
export const Phrase: React.FC<{ x: number; y: number; t: number; texte: string; de: number; a?: number; pas?: number; garde?: number; reste?: number; ox?: string }> = ({ x, y, t: c, texte, de, a = 1e9, pas = 2.2, garde = 0, reste = 0, ox = "0" }) => {
  const t = useT(); if (t < de - 0.01 || t > a + 14) return null; let n = -1;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${ox})`, fontSize: c, ...TITRE }}>{texte.split("\n").map((l, k) => <div key={k} style={{ clipPath: "inset(.05em -.2em -.1em)" }}>{l.split(" ").map((m, j) => { n++;
    const la = n < garde, d = de + (n - garde) * pas, e = la ? 0 : pose(t, d), s = n < reste ? 0 : part(t, a + (n - reste) * 1.1), vu = la || t >= d;
    return <span key={j}>{j ? " " : ""}<span style={{ display: "inline-block", transform: `translateY(${e * 1.3 - s * 1.3}em)`, opacity: vu && s < 1 ? 1 : 0, color: la ? C.encre : melange(C.orange, C.encre, (t - d - 5) / 7) }}>{m}</span></span>; })}</div>)}</div>;
};

/** Le trait qui relie : il se trace, puis sa queue rattrape sa tête. Rien ne reste accroché au bord de l'image. */
export const Fil: React.FC<{ d: string; de: number; duree: number; s: number; fuit?: number; vite?: number }> = ({ d, de, duree, s, fuit = 1e9, vite = 14 }) => { const t = useT(), b = va(t, de, duree), a = va(t, fuit, vite); return b <= 0 || a >= 1 ? null : <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={d} fill="none" stroke={C.encre} strokeWidth={1.15 / s} pathLength={1} strokeDasharray={`0 ${a} ${Math.max(0, b - a)} 2`} /></svg>; };

/* ── La plaque pêche qui claque ── */
export const Claque: React.FC<{ x: number; y: number; t: number; texte: string; de: number; a: number }> = ({ x, y, t: c, texte, de, a }) => {
  const t = useT(); if (t < de || t >= a) return null; const e = pose(t, de, 1.6), s = va(t, a - 5, 5);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(-50%) scale(${1 + 0.5 * e})`, padding: `${c * 0.5}px ${c * 0.62}px ${c * 0.54}px`, clipPath: s > 0 ? `inset(0 0 ${s * 100}% 0)` : undefined, background: melange(C.orange, C.peche, (t - de) / 7), fontSize: c, ...TITRE }}>{texte}<Coins m={5} l={5.6} o={borne((t - de - 7) / 3)} /></div>;
};

/* ── Les carrés ── */
const alea = (k: number) => { const v = Math.sin(k * 78.233 + 12.9898) * 43758.5453; return v - Math.floor(v); };
const TONS = ["#fbd8c5", "#f9ab82", C.orange];
/** Où en est le balayage : l'abscisse où l'ancien plan laisse sa place au nouveau (toujours sous des carrés pleins). */
export const front = (t: number, de: number, duree: number, l: number, bande: number) => l + bande * 1.5 - borne((t - de) / duree) * (l + bande * 3);
/** Un rideau de carrés qui file de droite à gauche : ils grossissent, couvrent, puis rapetissent. */
export const Balayage: React.FC<{ de: number; duree: number; x?: number; y?: number; l?: number; h?: number; cote?: number; bande?: number }> = ({ de, duree, x = 0, y = 0, l = 1280, h = 720, cote = 40, bande = 260 }) => {
  const t = useT(); if (t < de || t > de + duree) return null; const f = front(t, de, duree, l, bande), P = ["", "", ""];
  for (let i = 0; i * cote < l; i++) { const u = (i * cote + cote / 2 - f) / bande, k = borne((1.5 - Math.abs(u)) / 0.95), c = cote * k + (k >= 1 ? 0.6 : 0); if (k <= 0.04) continue;
    for (let j = 0; j * cote < h; j++) { const r = alea(i * 31 + j * 7), q = borne(k * 1.25 - r * 0.25), d = q >= 1 ? c : cote * q; if (q <= 0) continue; P[k >= 1 ? 2 : k > 0.55 ? 1 : 0] += `M${(i * cote + (cote - d) / 2).toFixed(2)} ${(j * cote + (cote - d) / 2).toFixed(2)}h${d.toFixed(2)}v${d.toFixed(2)}h-${d.toFixed(2)}z`; } }
  return <svg width={l} height={h} style={{ position: "absolute", left: x, top: y }}>{P.map((d, k) => <path key={k} d={d} fill={TONS[k]} />)}</svg>;
};
/** Des carrés pris au hasard : ceux qui sont là à l'instant `t`, ceux qui viennent d'arriver, et ceux qui manquent encore. */
export const mosaique = (t: number, de: number, duree: number, nx: number, ny: number, l: number, h: number) => { let la = "", neufs = "", reste = ""; const w = l / nx, g = h / ny; for (let k = 0; k < nx * ny; k++) { const d = t - de - alea(k + 5) * duree; const s = `M${((k % nx) * w).toFixed(2)} ${(Math.floor(k / nx) * g).toFixed(2)}h${(w + 0.4).toFixed(2)}v${(g + 0.4).toFixed(2)}h-${(w + 0.4).toFixed(2)}z`; if (d < 0) { reste += s; continue; } la += s; if (d < 2.4) neufs += s; } return { la, neufs, reste }; };

/** Un point qui court le long d'un chemin fait de segments. `q` : de 0 à 1. */
export const court = (P: [number, number][], q: number): [number, number] => { const L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0); let r = q * T; for (let i = 0; i < L.length; i++) { if (r <= L[i]) { const k = L[i] ? r / L[i] : 0; return [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]; } r -= L[i]; } return P[P.length - 1]; };
