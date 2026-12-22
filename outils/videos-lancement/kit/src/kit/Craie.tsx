import { HandGrab } from "lucide-react";
import React from "react";
import { random } from "remotion";
import { INTER } from "./theme";

/**
 * LE TRAIT DE CRAIE, relevé sur T0 : un trait plein aux bords déchirés, qui s'effile et perd de petits éclats au bout.
 * Dessiné point par point, sans filtre : net à toute taille, identique à chaque rendu.
 */
export type Pt = [number, number];
export const VERT = "#1bff99", ROSE = "#ee2a7f", CREME = "#f4f2ee", NUIT = "#000000";

/** La courbe lissée qui passe par tous les points, échantillonnée tous les `pas` pixels. */
const courbe = (pts: Pt[], pas: number, droit?: boolean): Pt[] => {
  const brut: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b, c, d] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    for (let k = 0; k < 60; k++) {
      const t = k / 60, t2 = t * t, t3 = t2 * t;
      const v = (j: 0 | 1) => droit ? b[j] + (c[j] - b[j]) * t : 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3);
      brut.push([v(0), v(1)]);
    }
  }
  brut.push(pts[pts.length - 1]);
  const s: Pt[] = [brut[0]]; let reste = pas;
  for (let i = 1; i < brut.length; i++) {
    let [x, y] = brut[i - 1]; const [X, Y] = brut[i]; let d = Math.hypot(X - x, Y - y);
    while (d >= reste) { const u = reste / d; x += (X - x) * u; y += (Y - y) * u; s.push([x, y]); d -= reste; reste = pas; }
    reste -= d;
  }
  return s;
};

/** w : épaisseur. bouts : épaisseur au départ et à l'arrivée (1 = bout rond et plein). sec : 0 feutre, 1 craie sèche. a : part déjà tracée. */
export const Craie: React.FC<{ pts: Pt[]; w: number; couleur?: string; graine: string; bouts?: [number, number]; ventre?: number; sec?: number; droit?: boolean; a?: number }> = ({ pts, w, couleur = VERT, graine, bouts = [1, 1], ventre = 0.5, sec = 0.4, droit, a = 1 }) => {
  const s0 = courbe(pts, 3.2, droit), s = s0.slice(0, Math.max(2, Math.round(s0.length * a))), n = s.length, L = (n - 1) * 3.2, r = w / 2;
  const lent = (i: number, k: string, p: number) => { const q = i / p, j = Math.floor(q), u = q - j, e = u * u * (3 - 2 * u); return (random(`${graine}${k}${j}`) * (1 - e) + random(`${graine}${k}${j + 1}`) * e) - 0.5; };
  const g: string[] = [], d: string[] = [], eclats: string[] = [];
  s.forEach(([x, y], i) => {
    const [x0, y0] = s[Math.max(0, i - 2)], [x1, y1] = s[Math.min(n - 1, i + 2)], l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l;
    const t = i / (n - 1), forme = t < ventre ? bouts[0] + (1 - bouts[0]) * Math.sin((t / ventre) * Math.PI / 2) : bouts[1] + (1 - bouts[1]) * Math.sin(((1 - t) / (1 - ventre)) * Math.PI / 2);
    const bout = Math.min(i * 3.2, L - i * 3.2), rond = bout < r * forme ? Math.sqrt(Math.max(0, 1 - (1 - bout / (r * forme)) ** 2)) : 1;
    /* Un bord net, l'autre déchiré : la craie est tenue penchée. Le déchirement grandit vers la fin du trait. */
    const bord = (k: string, usure: number) => {
      const u = sec * usure * (0.45 + 0.75 * t), fin = (random(`${graine}${k}f${i}`) - 0.5) * (Math.min(2.6, w * 0.09) + u * w * 0.09), moyen = lent(i, k + "m", 7) * w * (0.03 + u * 0.13), large = lent(i, k + "l", 34) * w * 0.1;
      const morsure = sec > 0.3 && random(`${graine}${k}q${Math.floor(i / 4)}`) < u * 0.12 ? -r * (0.15 + 0.42 * random(`${graine}${k}p${Math.floor(i / 4)}`)) : 0;
      return Math.max(0.4, r * forme * rond + (fin + moyen + large + morsure) * Math.min(1, rond + 0.25));
    };
    const G = bord("g", 0.3), D = bord("d", 1.15);
    g.push(`${(x + nx * G).toFixed(1)} ${(y + ny * G).toFixed(1)}`); d.unshift(`${(x - nx * D).toFixed(1)} ${(y - ny * D).toFixed(1)}`);
    if (sec > 0.6 && random(`${graine}e${i}`) < sec * 0.1 * (0.4 + t)) {
      const c = random(`${graine}c${i}`) < 0.12 ? 1 : -1, h = c * (r * forme + 2 + random(`${graine}h${i}`) * w * 0.12), q = 1.5 + random(`${graine}t${i}`) * w * 0.07, X = x + nx * h, Y = y + ny * h, tx = (x1 - x0) / l, ty = (y1 - y0) / l;
      eclats.push(`M${X - tx * q * 1.8} ${Y - ty * q * 1.8}L${X + nx * q * 0.7} ${Y + ny * q * 0.7}L${X + tx * q * 1.6} ${Y + ty * q * 1.6}L${X - nx * q * 0.6} ${Y - ny * q * 0.6}Z`);
    }
  });
  return <path d={`M${g.join("L")}L${d.join("L")}Z${eclats.join("")}`} fill={couleur} />;
};

/** Une croix de craie : le grand trait qui descend, puis le petit qui le barre. */
export const Croix: React.FC<{ x: number; y: number; k?: number; couleur?: string; graine: string }> = ({ x, y, k = 1, couleur, graine }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <Craie graine={graine + "a"} couleur={couleur} w={52} bouts={[0.42, 0.2]} ventre={0.68} sec={1} pts={[[104, -288], [66, -170], [8, -20], [-42, 118], [-116, 284]]} />
    <Craie graine={graine + "b"} couleur={couleur} w={36} bouts={[0.3, 0.6]} ventre={0.6} sec={0.8} pts={[[-216, -204], [-90, -106], [40, -8], [150, 66], [228, 148]]} />
  </g>
);

/** Le plan de travail : une scène en SVG, où chaque mot est posé sur sa ligne. */
export const Feuille: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, overflow: "hidden" }}>{children}</svg>;
/** Un filet de construction, en tirets gris. */
export const Repere: React.FC<{ d: string; force?: number; jour?: boolean }> = ({ d, force = 0.24, jour }) => <path d={d} fill="none" stroke={jour ? "#000" : "#fff"} strokeOpacity={force} strokeWidth={2} strokeDasharray="17 13" vectorEffect="non-scaling-stroke" />;
/** Un mot, posé sur sa ligne de base. `seuls` : ne montrer que ces lettres (pour repasser devant un trait de craie). */
export const Mot: React.FC<{ x: number; y: number; taille: number; couleur?: string; graisse?: number; ancre?: "start" | "middle" | "end"; seuls?: number[]; chasse?: number; children: string }> = ({ x, y, taille, couleur = CREME, graisse = 560, ancre = "start", seuls, chasse = -0.035, children }) => (
  <text x={x} y={y} textAnchor={ancre} fill={couleur} style={{ fontFamily: INTER, fontSize: taille, fontWeight: graisse, letterSpacing: `${chasse}em`, whiteSpace: "pre" }}>{seuls ? [...children].map((c, i) => <tspan key={i} fillOpacity={seuls.includes(i) ? 1 : 0}>{c}</tspan>) : children}</text>
);
/** La main fermée, quand on tient une case. */
export const Prise: React.FC<{ x: number; y: number; taille?: number }> = ({ x, y, taille = 60 }) => <HandGrab size={taille} fill="#fff" color="#111" strokeWidth={1.5} style={{ position: "absolute", left: x, top: y, filter: "drop-shadow(0 2px 3px rgba(0,0,0,.28))" }} />;
