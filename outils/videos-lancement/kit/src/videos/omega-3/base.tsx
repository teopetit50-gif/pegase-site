import React, { useEffect, useState } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { E, INTER, mix, POLICES } from "../../kit/theme";

/**
 * Socle de la vidéo 3. Tout se règle en SECONDES de la référence : une clé relevée à 11,3 s s'écrit 11.3.
 * La vidéo reste donc juste quelle que soit la cadence (60 i/s, ou sous-images pour le flou de mouvement).
 */
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
export const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** Progression 0→1 entre deux instants. */
export const q = (t: number, a: number, b: number, ease: (x: number) => number = E.arrivee) => ease(borne((t - a) / (b - a)));
export const lin = (x: number) => x;
/** Bosse : monte puis redescend, 0 aux deux bouts. */
export const bosse = (t: number, a: number, b: number) => { const u = borne((t - a) / (b - a)); return Math.sin(Math.PI * u) ** 2; };
/** Impulsion qui part d'un coup et s'éteint doucement. */
export const impulsion = (t: number, a: number, monte: number, tombe: number) => (t < a ? 0 : t < a + monte ? E.arrivee((t - a) / monte) : Math.exp(-(t - a - monte) / tombe));

/**
 * Piste : passe par toutes les valeurs relevées, sans à-coup ni dépassement (interpolation cubique monotone).
 * clés = [instant, v1, v2, …].
 */
export function piste(t: number, cles: number[][]): number[] {
  const n = cles.length, d = cles[0].length - 1;
  if (t <= cles[0][0]) return cles[0].slice(1);
  if (t >= cles[n - 1][0]) return cles[n - 1].slice(1);
  let i = 0; while (t >= cles[i + 1][0]) i++;
  const h = cles[i + 1][0] - cles[i][0], u = (t - cles[i][0]) / h, sortie: number[] = [];
  const pente = (k: number, c: number) => {
    if (k === 0 || k === n - 1) return 0;
    const h0 = cles[k][0] - cles[k - 1][0], h1 = cles[k + 1][0] - cles[k][0], s0 = (cles[k][c] - cles[k - 1][c]) / h0, s1 = (cles[k + 1][c] - cles[k][c]) / h1;
    if (s0 * s1 <= 0) return 0;
    const w0 = 2 * h1 + h0, w1 = h1 + 2 * h0; return (w0 + w1) / (w0 / s0 + w1 / s1);
  };
  for (let c = 1; c <= d; c++) {
    const a = cles[i][c], b = cles[i + 1][c], m0 = pente(i, c) * h, m1 = pente(i + 1, c) * h, u2 = u * u, u3 = u2 * u;
    sortie.push((2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b + (u3 - u2) * m1);
  }
  return sortie;
}

/** Attend les polices avant de dessiner : les lettres se placent d'après leur chasse réelle, crénage compris. */
export const Polices: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pret, poser] = useState(false), [attente] = useState(() => delayRender("polices"));
  useEffect(() => {
    const l = ["600 90px Inter", "700 90px Inter", "500 40px Inter", "500 30px 'Fira Sans'", "600 30px 'Fira Sans'", "700 30px 'Fira Sans'", "700 90px 'Fira Mono'", "500 40px 'Fira Mono'"];
    POLICES.then(() => Promise.all(l.map((x) => document.fonts.load(x, "Aéàœ’")))).then(() => document.fonts.ready).then(() => { poser(true); continueRender(attente); });
  }, [attente]);
  return pret ? <>{children}</> : null;
};

type Style = { taille: number; graisse: number; chasse: number; police: string };
const memoire = new Map<string, { x: number[]; w: number }>();
let regle: HTMLSpanElement | null = null;
/** Position de chaque lettre, telle que le navigateur compose la ligne entière. */
export function mesurer(texte: string, s: Style) {
  const cle = `${texte}|${s.taille}|${s.graisse}|${s.chasse}|${s.police}`, vu = memoire.get(cle);
  if (vu) return vu;
  if (!regle) { regle = document.createElement("span"); document.body.appendChild(regle); }
  regle.style.cssText = `position:fixed;left:0;top:-4000px;white-space:pre;font-family:${s.police};font-size:${s.taille}px;font-weight:${s.graisse};letter-spacing:${s.chasse}em;line-height:1;`;
  regle.textContent = texte;
  const n = regle.firstChild as Text, x: number[] = [], r = document.createRange(), g = regle.getBoundingClientRect();
  for (let i = 0; i < texte.length; i++) { r.setStart(n, i); r.setEnd(n, i + 1); x.push(r.getBoundingClientRect().left - g.left); }
  const o = { x, w: g.width - s.chasse * s.taille }; memoire.set(cle, o); return o;
}

/** Filtres de flou dans un seul sens (v : vertical, h : horizontal), par crans de 1 px. À poser une fois. */
export const Filtres: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}><defs>
    {Array.from({ length: 40 }, (_, i) => i + 1).map((k) => (<React.Fragment key={k}>
      <filter id={`fv${k}`} x="-10%" y="-150%" width="120%" height="400%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`0 ${k}`} /></filter>
      <filter id={`fh${k}`} x="-60%" y="-20%" width="220%" height="140%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${k} 0`} /></filter>
    </React.Fragment>))}
  </defs></svg>
);
export const flouV = (px: number) => (Math.abs(px) < 0.6 ? undefined : `url(#fv${Math.min(40, Math.round(Math.abs(px)))})`);
export const flouH = (px: number) => (Math.abs(px) < 0.6 ? undefined : `url(#fh${Math.min(40, Math.round(Math.abs(px)))})`);

/** Ce qu'une lettre peut faire : décalage, opacité, flou vertical (v) ou rond (r), couleur, taille. */
export type Etat = { x?: number; y?: number; o?: number; v?: number; r?: number; c?: string; s?: number };
type Ligne_ = Partial<Style> & {
  /** abscisse de gauche, du centre ou de droite selon `ancre` */ x: number; /** ligne de base */ base: number; texte: string; ancre?: "g" | "c" | "d";
  couleur?: string; /** masque sous la ligne de base, en fraction du corps */ masque?: number | false;
  /** couleurs par tranche : [à partir de la lettre, couleur] */ tranches?: [number, string][];
  /** état de la lettre i du mot m. undefined = posée. */ lettre?: (i: number, m: number, n: number) => Etat | undefined; style?: React.CSSProperties; ombre?: string;
};
/** Une ligne de titre, lettre par lettre, au pixel de la composition normale. */
export const Ligne: React.FC<Ligne_> = ({ x, base, texte, ancre = "g", taille = 93, graisse = 600, chasse = -0.053, police = INTER, couleur = "#0f0f10", masque = 0.3, tranches, lettre, style, ombre }) => {
  const g = mesurer(texte, { taille, graisse, chasse, police }), x0 = ancre === "g" ? x : ancre === "c" ? x - g.w / 2 : x - g.w;
  const coul = (i: number) => (tranches ? tranches.reduce((c, [k, v]) => (i >= k ? v : c), couleur) : couleur);
  let m = 0; const etats = [...texte].map((ch, i) => { if (i && texte[i - 1] === " ") m++; return ch === " " ? undefined : lettre?.(i, m, texte.length); });
  const pose = etats.every((e) => e === undefined), H = taille * 1.24, haut = 0.97 * taille;
  const commun: React.CSSProperties = { position: "absolute", left: 0, top: 0, whiteSpace: "pre", lineHeight: `${H}px` };
  return (
    <div style={{ position: "absolute", left: x0, top: base - haut, width: g.w, height: H, fontFamily: police, fontSize: taille, fontWeight: graisse, letterSpacing: `${chasse}em`, color: couleur, textShadow: ombre, clipPath: !pose && masque !== false ? `inset(-${taille * 2}px -${taille}px ${H - haut - masque * taille}px -${taille}px)` : undefined, ...style }}>
      {pose ? (tranches ? <span style={commun}>{decoupe(texte, tranches).map(([s, c], k) => <span key={k} style={{ color: c ?? couleur }}>{s}</span>)}</span> : <span style={commun}>{texte}</span>)
        : [...texte].map((ch, i) => {
          if (ch === " ") return null;
          const e = etats[i] ?? {}; if (e.o !== undefined && e.o <= 0.003) return null;
          const f = [flouV(e.v ?? 0), e.r && e.r > 0.3 ? `blur(${e.r}px)` : undefined].filter(Boolean).join(" ");
          return <span key={i} style={{ ...commun, transform: `translate(${g.x[i] + (e.x ?? 0)}px,${e.y ?? 0}px)${e.s !== undefined ? ` scale(${e.s})` : ""}`, transformOrigin: "50% 78%", opacity: e.o, color: e.c ?? coul(i), filter: f || undefined }}>{ch}</span>;
        })}
    </div>
  );
};
const decoupe = (t: string, tr: [number, string][]) => { const c: [string, string | undefined][] = []; let a = 0, k: string | undefined; for (const [i, v] of tr) { c.push([t.slice(a, i), k]); a = i; k = v; } c.push([t.slice(a), k]); return c.filter(([s]) => s); };

/** LA montée des titres : chaque mot surgit de sous la ligne de base, opaque, flou à la verticale. `debuts` : un instant par mot. */
export const monte = (t: number, debuts: number[] | number, taille: number, o: { pas?: number; lettre?: number; duree?: number } = {}) => {
  const { pas = 0.067, lettre = 0.008, duree = 0.3 } = o, vus: Record<number, number> = {};
  return (i: number, m: number): Etat | undefined => {
    const k = (vus[m] ??= i), d = (Array.isArray(debuts) ? debuts[Math.min(m, debuts.length - 1)] : debuts + m * pas) + (i - k) * lettre;
    if (t >= d + duree) return undefined;
    if (t < d) return { o: 0 };
    const y = (x: number) => (1 - E.arrivee(borne((x - d) / duree))) * taille * 1.22, v = (y(t - 0.012) - y(t + 0.004)) * 0.42;
    return { y: y(t), v: Math.min(16, v) };
  };
};
/** Variante rouge : lettre après lettre, un halo de la couleur suit la montée. */
export const monteLettres = (t: number, debut: number, taille: number, pas = 0.017, duree = 0.3) => (i: number): Etat | undefined => {
  const d = debut + i * pas; if (t >= d + duree) return undefined; if (t < d) return { o: 0 };
  const y = (x: number) => (1 - E.arrivee(borne((x - d) / duree))) * taille * 1.22; return { y: y(t), v: Math.min(16, (y(t - 0.012) - y(t + 0.004)) * 0.42) };
};
/** Variante « apparition » : le mot naît pâle, flou et un peu bas. */
export const nait = (t: number, debuts: number[], duree = 0.19) => (_: number, m: number): Etat | undefined => {
  const d = debuts[Math.min(m, debuts.length - 1)]; if (t >= d + duree) return undefined; if (t < d) return { o: 0 };
  const u = E.doux((t - d) / duree); return { o: u, y: (1 - u) * 9, r: (1 - u) * 7 };
};
/** Efface la ligne d'un bord à l'autre (masque doux). sens 1 : de gauche à droite. */
export const efface = (u: number, sens = 1, doux = 14): React.CSSProperties => {
  if (u <= 0) return {}; if (u >= 1) return { opacity: 0 };
  const c = mix(-doux, 100 + doux, u), g = `linear-gradient(${sens > 0 ? 90 : 270}deg,transparent ${c - doux}%,#000 ${c + doux}%)`; return { maskImage: g, WebkitMaskImage: g };
};
/** L'inverse : dévoile. */
export const devoile = (u: number, sens = 1, doux = 14): React.CSSProperties => {
  if (u >= 1) return {}; if (u <= 0) return { opacity: 0 };
  const c = mix(-doux, 100 + doux, u), g = `linear-gradient(${sens > 0 ? 90 : 270}deg,#000 ${c - doux}%,transparent ${c + doux}%)`; return { maskImage: g, WebkitMaskImage: g };
};
/** Boîte par ses bords [x0, y0, x1, y1, rayon], telle que relevée sur la référence. */
export const boite = ([x0, y0, x1, y1, r]: number[]): React.CSSProperties => ({ position: "absolute", left: x0, top: y0, width: x1 - x0, height: y1 - y0, borderRadius: r });
/** Caméra : point (cx, cy) fixe, grossissement s. */
export const Zoom: React.FC<{ s: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ s, cx = 960, cy = 540, dx = 0, dy = 0, children, style }) => (
  <div style={{ position: "absolute", inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${dx}px,${dy}px) scale(${s})`, ...style }}>{children}</div>
);
export const Entre: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => { const t = useT(); return t >= a && t < b ? <>{children}</> : null; };
