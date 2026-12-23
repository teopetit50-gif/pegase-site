import React, { useLayoutEffect, useRef } from "react";
import { borne, Champ, doux, N, OUTFIT, Peinture, RAMPE } from "./Plis";
import { mix } from "./theme";

/**
 * LES GESTES DU FILM 2, relevés image par image sur Holo : une forme du plan devient le plan suivant.
 * Tous les temps sont en base 30, comptés depuis le début du film.
 */

/** Écriture par balayage : la lettre arrive transparente, passe au bleu, puis à sa couleur. k : 0 rien, 1 tout. part : elle s'efface par la gauche. */
export const Ecrit: React.FC<{ k: number; part?: number; couleur?: string; via?: string; fond?: string; style?: React.CSSProperties; children: string }> = ({ k, part = 0, couleur = N.encre, via = "#5f9cf0", fond = "transparent", style, children }) => {
  const net = k >= 1 && part <= 0, F = -34 + 172 * k, O = -34 + 172 * part;
  const g = part > 0 ? `linear-gradient(94deg,transparent ${O - 6}%,${via} ${O + 12}%,${couleur} ${O + 32}%)` : `linear-gradient(94deg,${couleur} ${F - 32}%,${via} ${F - 12}%,${fond} ${F + 6}%)`;
  return <span style={{ display: "inline-block", whiteSpace: "pre", padding: "0.1em 0.08em", margin: "-0.1em -0.08em", ...(net ? { color: couleur } : { backgroundImage: g, backgroundClip: "text", WebkitBackgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" }), ...style }}>{children}</span>;
};

/** La phrase du film : Outfit, 84 px, centrée sur y. */
export const Ligne2: React.FC<{ x?: number; y?: number; taille?: number; graisse?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 960, y = 540, taille = 84, graisse = 500, children, style }) => <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, display: "flex", justifyContent: "center", alignItems: "center", ...style }}><div style={{ display: "flex", alignItems: "center", flex: "none", fontFamily: OUTFIT, fontSize: taille, fontWeight: graisse, letterSpacing: "-0.035em", lineHeight: 1.18, whiteSpace: "pre", color: N.encre }}>{children}</div></div>;

/** Deux textes au même endroit : l'ancien tombe et se floute pendant que le nouveau se met au point. q : 0 l'ancien, 1 le nouveau. */
export const Releve: React.FC<{ q: number; a: React.ReactNode; b: React.ReactNode; d?: number }> = ({ q, a, b, d = 46 }) => { const u = doux(0, 0.62, q), v = doux(0.34, 1, q); return <span style={{ display: "inline-grid", alignItems: "center", justifyItems: "center" }}>{u < 1 ? <span style={{ gridArea: "1/1", opacity: 1 - u, transform: `translateY(${d * u}px)`, filter: u > 0.03 ? `blur(${7 * u}px)` : undefined, display: "flex", alignItems: "center" }}>{a}</span> : null}{v > 0 ? <span style={{ gridArea: "1/1", opacity: v, transform: `translateY(${-d * (1 - v)}px)`, filter: v < 0.97 ? `blur(${7 * (1 - v)}px)` : undefined, display: "flex", alignItems: "center" }}>{b}</span> : null}</span>; };

/* ---- une boîte qui change de place, de taille et de rayon ---- */
export type R = [x: number, y: number, w: number, h: number, r: number];
export const entre = (a: R, b: R, q: number): R => a.map((v, i) => mix(v, b[i], q)) as R;
export const Boite: React.FC<{ r: R; style?: React.CSSProperties; children?: React.ReactNode }> = ({ r: [x, y, w, h, r], style, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: Math.min(r, w / 2, h / 2), overflow: "hidden", ...style }}>{children}</div>;

/* ---- les mots géants remplis de lumière : les masques sont calculés une fois, la lumière à chaque image ---- */
type Masque = { net: Uint8ClampedArray; mou: Uint8ClampedArray; halo: Uint8ClampedArray; x0: number; x1: number; y0: number; y1: number };
const CACHE = new Map<string, Masque>();
const masque = (id: string, w: number, h: number, flou: number, halo: number, dessine: (c: CanvasRenderingContext2D) => void): Masque => {
  const vu = CACHE.get(id); if (vu) return vu;
  const s = document.createElement("canvas"); s.width = w; s.height = h; const z = s.getContext("2d")!; z.fillStyle = "#000"; dessine(z);
  const un = (b: number) => { const o = document.createElement("canvas"); o.width = w; o.height = h; const k = o.getContext("2d", { willReadFrequently: true })!; if (b) k.filter = `blur(${b}px)`; k.drawImage(s, 0, 0); const d = k.getImageData(0, 0, w, h).data, a = new Uint8ClampedArray(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; return a; };
  const m = { net: un(0), mou: un(flou), halo: un(halo), x0: w, x1: 0, y0: h, y1: 0 };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (m.halo[j * w + i]) { if (i < m.x0) m.x0 = i; if (i > m.x1) m.x1 = i; if (j < m.y0) m.y0 = j; if (j > m.y1) m.y1 = j; }
  CACHE.set(id, m); return m;
};
/** voir : visibilité de chaque point, 0 à 1. En partant, la lumière pâlit puis se dissout. */
export const Lettres: React.FC<{ id: string; w?: number; h?: number; dessine: (c: CanvasRenderingContext2D) => void; f: Champ; voir?: Champ; flou?: number; halo?: number; fonte?: Champ; bord?: Champ; tranches?: { x: number; w: number; dy: number }[]; style?: React.CSSProperties }> = ({ id, w = 1920, h = 1080, dessine, f, voir, flou = 19, halo = 9, fonte = () => 0, bord = () => 0.44, tranches, style }) => {
  const ref = useRef<HTMLCanvasElement>(null), fixe = useRef<HTMLCanvasElement | null>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.clearRect(0, 0, w, h);
    const peint = (z: CanvasRenderingContext2D) => {
      const m = masque(id, w, h, flou, halo, dessine), W = m.x1 - m.x0 + 1, H = m.y1 - m.y0 + 1, im = z.createImageData(W, H), d = im.data;
      for (let j = m.y0, q = 0; j <= m.y1; j++) for (let i = m.x0; i <= m.x1; i++, q += 4) {
        const n = j * w + i, ha = m.halo[n]; if (!ha) continue; const v = voir ? borne(voir(i, j)) : 1; if (v <= 0) continue;
        const s = Math.max(borne(fonte(i, j)), 1 - v), coeur = borne((m.mou[n] / 255 - 0.52) * 2.5), e = coeur * coeur * (3 - 2 * coeur), b0 = bord(i, j), t = Math.round(borne((b0 + (f(i, j) - b0) * e) * (0.3 + 0.7 * v)) * 1023) * 3;
        d[q] = RAMPE[t]; d[q + 1] = RAMPE[t + 1]; d[q + 2] = RAMPE[t + 2]; d[q + 3] = (m.net[n] * (1 - s) + Math.max(0, ha * 1.7 - 178) * s) * (v * v * (3 - 2 * v));
      }
      z.putImageData(im, m.x0, m.y0);
    };
    if (!tranches) return peint(c);
    if (!fixe.current) { const o = document.createElement("canvas"); o.width = w; o.height = h; peint(o.getContext("2d")!); fixe.current = o; }
    for (const t of tranches) if (t.dy < h) c.drawImage(fixe.current, t.x, 0, t.w, h - t.dy, t.x, t.dy, t.w, h - t.dy);
  });
  return <canvas ref={ref} width={w} height={h} style={{ position: "absolute", left: 0, top: 0, ...style }} />;
};

/* ---- les grains : la pastille éclate, les points se resserrent sur la silhouette du plan suivant ---- */
const hasard = (i: number, j: number, s: number) => { const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
export const Grains: React.FC<{ k: number; part: number; dedans: (x: number, y: number) => boolean; pas?: number }> = ({ k, part, dedans, pas = 24 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.clearRect(0, 0, 1920, 1080);
    for (let j = 0; j * pas < 1080; j++) for (let i = 0; i * pas < 1920; i++) {
      const x = (i + 0.5) * pas, y = (j + 0.5) * pas, h = hasard(i, j, 1), int = dedans(x, y), seuil = int ? (0.12 * doux(0, 0.2, k) + k * k) * 1.05 : 0.05 * doux(0, 0.2, k) * (1 - doux(0.45, 0.9, k));
      if (h > seuil || hasard(i, j, 3) < part || Math.hypot(x - 960, y - 540) > 60 + 3000 * k * (0.75 + 0.5 * hasard(i, j, 4))) continue;
      const t = Math.round(borne(0.36 + 0.5 * hasard(i, j, 2) - 0.12 * (y / 1080)) * 1023) * 3, r = mix(6.5, pas / 2, doux(0.55, 1, k)), a = mix(r, 2, doux(0.6, 1, k));
      c.fillStyle = `rgb(${RAMPE[t]},${RAMPE[t + 1]},${RAMPE[t + 2]})`; c.beginPath(); c.roundRect(x - r, y - r, 2 * r, 2 * r, a); c.fill();
    }
  });
  return <canvas ref={ref} width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} />;
};

/** Une lumière peinte en plein écran. */
export const Fond: React.FC<{ f: Champ; fin?: boolean; style?: React.CSSProperties }> = ({ f, fin, style }) => <Peinture w={1920} h={1080} f={f} rx={fin ? 1 : 0.25} ry={0.25} style={style} />;
