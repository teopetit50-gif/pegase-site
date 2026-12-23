import { loadFont } from "@remotion/fonts";
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { Mots, Morceau } from "./Mots";

/**
 * LA LUMIÈRE PLISSÉE, relevée au pixel sur Holo : la forme et les plis sont les siens, vus à travers un verre cannelé.
 * Tout est peint à partir d'un seul nombre par pixel, t : 0 = blanc, 0,3 = bleu pâle, 0,7 = le bleu du film, 1 = bleu profond.
 * UNE SEULE COULEUR : Teo a refusé l'arc-en-ciel de Holo le 22/12 (« il y a trop de couleurs, il faut plus de sobriété »).
 */
loadFont({ family: "Outfit", url: staticFile("polices/Outfit.woff2"), weight: "100 900" });
export const OUTFIT = "'Outfit', sans-serif";
export const N = { encre: "#0a0a0a", gris: "#737373", clair: "#a3a3a3", filet: "#e8e9ec", blanc: "#ffffff" };

const ETAPES: [number, number, number, number][] = [[0, 255, 255, 255], [0.1, 245, 249, 254], [0.24, 219, 233, 252], [0.33, 188, 216, 250], [0.41, 156, 198, 247], [0.5, 127, 178, 244], [0.6, 98, 157, 240], [0.7, 74, 134, 234], [0.78, 61, 121, 229], [0.86, 50, 107, 220], [0.93, 41, 95, 208], [1, 34, 84, 192]];
export const RAMPE = (() => { const r = new Uint8Array(1024 * 3); for (let i = 0; i < 1024; i++) { const t = i / 1023; let k = 0; while (k < ETAPES.length - 2 && t > ETAPES[k + 1][0]) k++; const a = ETAPES[k], b = ETAPES[k + 1], u = (t - a[0]) / (b[0] - a[0]); for (let c = 0; c < 3; c++) r[i * 3 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * u; } return r; })();
export const borne = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const doux = (a: number, b: number, v: number) => { const t = borne((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export type Champ = (x: number, y: number) => number;

/** Le verre cannelé : dans chaque pli, l'image est élargie autour du centre et s'aplatit près des bords, puis saute d'un pli à l'autre. */
export const pli = (x: number, large = 245, force = 1.9, origine = 960 + 122.5) => { const k = Math.floor((x - origine) / large), c = origine + (k + 0.5) * large; const u = (x - c) / large; return { x: c + large * force * 0.5 * Math.sin(Math.PI * u), k, u }; };

/** Mesuré sur Holo : un pli ne grossit pas, il décale l'image, vers le haut puis vers le bas un pli sur deux, et davantage près de ses bords. */
export const decale = (q: { k: number; u: number }, amplitude: number) => (q.k % 2 ? -1 : 1) * amplitude * (2 * q.u) ** 2;
/** Lit une courbe donnée par quelques points. */
export const courbe = (pts: [number, number][], v: number) => { if (v <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (v < pts[i][0]) { const a = pts[i - 1], b = pts[i], u = (v - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * u; } return pts[pts.length - 1][1]; };

/** Un rectangle peint. ry : finesse verticale (la lumière est douce, 0,25 suffit ; les bords de plis demandent rx = 1). */
export const Peinture: React.FC<{ w: number; h: number; f: Champ; rx?: number; ry?: number; style?: React.CSSProperties }> = ({ w, h, f, rx = 1, ry = 0.25, style }) => {
  const ref = useRef<HTMLCanvasElement>(null), W = Math.round(w * rx), H = Math.round(h * ry);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!, im = c.createImageData(W, H), d = im.data;
    for (let j = 0, q = 0; j < H; j++) for (let i = 0; i < W; i++, q += 4) { const t = Math.round(borne(f((i + 0.5) / rx, (j + 0.5) / ry)) * 1023) * 3, g = Math.random() - 0.5; d[q] = RAMPE[t] + g; d[q + 1] = RAMPE[t + 1] + g; d[q + 2] = RAMPE[t + 2] + g; d[q + 3] = 255; }
    c.putImageData(im, 0, 0);
  });
  return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, ...style }} />;
};

/**
 * Une forme remplie de lumière : un mot géant, des colonnes. Le bord est toujours bleu, le cœur suit le champ (il peut être blanc).
 * flou : largeur du liseré ; fonte : là où elle vaut 1, le contour lui-même se dissout.
 */
export const Forme: React.FC<{ w?: number; h?: number; dessine: (c: CanvasRenderingContext2D) => void; f: Champ; flou?: number; halo?: number; fonte?: Champ; bord?: Champ; style?: React.CSSProperties }> = ({ w = 1920, h = 1080, dessine, f, flou = 24, halo = 9, fonte = () => 0, bord = () => 0.44, style }) => {
  const ref = useRef<HTMLCanvasElement>(null); const [attente] = useState(() => delayRender("forme"));
  useLayoutEffect(() => {
    let vivant = true;
    document.fonts.load("600 100px Outfit").then(() => {
      if (!vivant) return;
      const masque = (b: number) => { const o = document.createElement("canvas"); o.width = w; o.height = h; const k = o.getContext("2d", { willReadFrequently: true })!; if (b) k.filter = `blur(${b}px)`; const s = document.createElement("canvas"); s.width = w; s.height = h; const z = s.getContext("2d")!; z.fillStyle = "#000"; dessine(z); k.drawImage(s, 0, 0); return k.getImageData(0, 0, w, h).data; };
      const net = masque(0), mou = masque(flou), fondu = masque(halo), c = ref.current!.getContext("2d")!, im = c.createImageData(w, h), d = im.data;
      for (let j = 0, q = 0; j < h; j++) for (let i = 0; i < w; i++, q += 4) {
        if (fondu[q + 3] === 0) continue; const s = borne(fonte(i, j)), coeur = borne((mou[q + 3] / 255 - 0.52) * 2.5), e = coeur * coeur * (3 - 2 * coeur), b0 = bord(i, j), t = Math.round(borne(b0 + (f(i, j) - b0) * e) * 1023) * 3;
        d[q] = RAMPE[t]; d[q + 1] = RAMPE[t + 1]; d[q + 2] = RAMPE[t + 2]; d[q + 3] = net[q + 3] * (1 - s) + Math.max(0, fondu[q + 3] * 1.7 - 178) * s;
      }
      c.putImageData(im, 0, 0); continueRender(attente);
    });
    return () => { vivant = false; };
  });
  return <canvas ref={ref} width={w} height={h} style={{ position: "absolute", left: 0, top: 0, ...style }} />;
};

/** La boule de lumière : deux lobes chauds, une bande blanche qui traverse. tour : rotation. */
export const Boule: React.FC<{ cx: number; cy: number; r: number; tour?: number }> = ({ cx, cy, r, tour = 0 }) => (
  <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden" }}>
    <Peinture w={2 * r} h={2 * r} rx={0.6} ry={0.6} f={(X, Y) => {
      const x = X / r - 1, y = Y / r - 1, m = Math.min(1, x * x + y * y), z = Math.sqrt(1 - m), ct = Math.cos(tour), st = Math.sin(tour), a0 = x * ct + z * st, b = z * ct - x * st;
      const a = a0 + 0.16 * Math.sin(3.1 * y + 1.3) + 0.07 * Math.sin(5 * b), v = y + 0.17 * Math.sin(2.7 * a0 + 0.7) + 0.05 * Math.sin(6 * a0 + 3 * y);
      const lobe = (u0: number, v0: number, ru: number, rv: number, i: number) => { const c = Math.cos(i), s = Math.sin(i), p = (a - u0) * c + (v - v0) * s, q = -(a - u0) * s + (v - v0) * c; return 1 - doux(0.15, 1.18, Math.sqrt((p / ru) ** 2 + (q / rv) ** 2)); };
      const bas = lobe(-0.06, 0.46, 0.86, 0.56, 0.42) * (1 - 0.42 * Math.exp(-(((a - 0.28) / 0.3) ** 2) - ((v - 0.34) / 0.13) ** 2)), haut = Math.max(lobe(0.5, -0.78, 1.5, 0.36, 0.62), 0.94 * doux(0.62, 1, m) * doux(0.05, 0.7, x - 0.35 * y)), rive = 0.24 * doux(0.5, 1, m) + 0.36 * lobe(0.5, 0.28, 0.75, 0.55, 0.5);
      return borne(Math.max(bas, haut) * 1.1 + rive * (1 - Math.max(bas, haut)), 0.02, 1);
    }} />
  </div>
);

/** Le titre : Outfit, serré, noir ou blanc. 84 px au plus (Teo, 22/12 : « un tout petit peu trop gros »). */
export const Titre: React.FC<{ m: Morceau[]; x?: number; y?: number; taille?: number; couleur?: string; graisse?: number }> = ({ m, x, y, taille = 84, couleur = N.encre, graisse = 500 }) => (
  <div style={{ position: "absolute", left: x ?? 0, right: x === undefined ? 0 : undefined, top: y ?? 540 - taille * 0.59, display: "flex", justifyContent: x === undefined ? "center" : "flex-start" }}><Mots de={0} taille={taille} police={OUTFIT} graisse={graisse} chasse={-0.035} couleur={couleur} morceaux={m} aligne={x === undefined ? "center" : "left"} interligne={1.18} /></div>
);
