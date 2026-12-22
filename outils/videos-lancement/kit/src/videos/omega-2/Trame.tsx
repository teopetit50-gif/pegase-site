import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { E, mix } from "../../kit/theme";
import { cles, courbe, lin, q, useT } from "./outils";

/** Le survol des collines (decor/survol.py), une cellule = un pixel, affiché à travers une grille fixe d'écran. */
const MAILLE: [number, number][] = [[-3.2, 12.6], [-1.7, 12.54], [-1.2, 12.25], [-0.7, 12.25], [-0.2, 12.32], [0, 13.76], [0.5, 14.02], [1, 14.3], [1.5, 14.59], [2, 14.83], [2.5, 15.0], [3, 15.1], [4, 15.22], [5, 15.32], [6, 15.46], [7, 15.62], [8, 15.75], [19, 12.8], [31.6, 12.76], [32, 12.66], [33, 12.64], [34, 12.65], [35, 12.69], [36, 12.84], [37, 13.0]];
const maille = (t: number) => { const i = Math.max(1, MAILLE.findIndex(([a]) => t < a)); const [a, x] = MAILLE[i - 1], [b, y] = MAILLE[i]; return mix(x, y, Math.min(1, Math.max(0, (t - a) / (b - a)))); };
const SCENE = { a: { t0: -3.2, n: 390 }, b: { t0: 29.4, n: 225 } };

const Image1: React.FC<{ sc: "a" | "b"; i: number; c: number; o?: number }> = ({ sc, i, c, o = 1 }) => {
  const pl = Math.floor(i / 30), k = i % 30;
  return <Img src={staticFile(`decor/${sc}-${String(pl).padStart(2, "0")}.webp`)} style={{ position: "absolute", left: -(k % 6) * 160 * c, top: -Math.floor(k / 6) * 90 * c, width: 960 * c, height: 450 * c, maxWidth: "none", imageRendering: "pixelated", opacity: o }} />;
};
const Decor: React.FC<{ sc: "a" | "b"; t: number; o?: number }> = ({ sc, t, o = 1 }) => {
  const c = maille(t), S = SCENE[sc], x = Math.min(S.n - 1, Math.max(0, (t - S.t0) * 30)), i = Math.floor(x + 1e-6), r = x - i;
  return (<div style={{ position: "absolute", left: 960 - 80 * c, top: 540 - 45 * c, width: 160 * c, height: 90 * c, overflow: "hidden", opacity: o }}>
    <Image1 sc={sc} i={i} c={c} />{r > 0.02 && i < S.n - 1 ? <Image1 sc={sc} i={i + 1} c={c} o={r} /> : null}
  </div>);
};
/** Joints fins et point clair au centre de chaque cellule. */
const Grille: React.FC<{ c: number; o: number; point: number }> = ({ c, o, point }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current?.getContext("2d"); if (!g) return; g.clearRect(0, 0, 1920, 1080); if (o <= 0) return;
    const x0 = (960 % c) - c, y0 = (540 % c) - c;
    g.fillStyle = "rgba(16,26,40,.17)"; for (let x = x0; x < 1920; x += c) g.fillRect(x, 0, 1.15, 1080); for (let y = y0; y < 1080; y += c) g.fillRect(0, y, 1920, 1.15);
    const d = c * 0.32, m = (c - d) / 2; g.fillStyle = `rgba(255,255,255,${point})`; for (let x = x0; x < 1920; x += c) for (let y = y0; y < 1080; y += c) g.fillRect(x + m, y + m, d, d);
  }, [c, o, point]);
  return <canvas ref={ref} width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }} />;
};

/** Les masses floues du milieu : vert-gris sur les bords, jaune pâle entre les deux, qui dérivent lentement. */
const masses = (t: number) => { const d = (t - 15) / 16, x = (a: number, b: number) => `${(a + b * d).toFixed(2)}%`, m = (px: string, py: string, rx: number, ry: number, c: string, o: number) => `radial-gradient(${rx}% ${ry}% at ${px} ${py},rgba(${c},${o}) 0%,rgba(${c},${(o * 0.55).toFixed(3)}) 45%,rgba(${c},0) 100%)`;
  return [m(x(1, 7), x(74, 4), 27, 30, "92,122,92", 0.5), m(x(99, -4), x(80, -2), 27, 27, "104,126,92", 0.46), m(x(76, -14), x(86, -6), 24, 20, "96,122,116", 0.3), m(x(40, -10), x(92, -3), 30, 24, "214,216,120", 0.5), m(x(84, 8), x(70, 6), 20, 22, "222,216,130", 0.36), m(x(97, 0), x(103, 0), 30, 22, "150,166,118", 0.6 * Math.max(0, d) ** 0.5), m(x(18, 6), x(101, -2), 26, 18, "206,206,128", 0.4)].join(","); };

/** Tout le fond de la vidéo, de la première à la dernière image. */
export const Fond: React.FC = () => {
  const t = useT();
  const enA = t < 11 ? Math.min(t, 9.6) : t - 15.2, enB = t < 31.4 ? mix(29.4, 31.4, q(t, 18.8, 31.4, lin)) : t;
  const versB = q(t, 18.6, 19.6, E.doux), tm = versB > 0.5 ? enB : enA;
  const flou = cles(t, [[2.55, 0], [2.9, 12], [7.95, 12], [8.3, 44], [11.8, 46], [13.25, 40], [13.5, 0], [15.08, 0], [15.4, 58], [31.4, 50], [31.72, 26], [31.95, 0], [33.75, 0], [34.15, 13], [34.5, 9], [34.95, 0]]);
  const monte = t > 11 && t < 15.6 ? courbe(t, [[11.6, 318], [12.0, 308], [12.3, 282], [12.7, 212], [13.1, 108], [13.3, 58], [13.6, 30], [14.4, 12], [15.6, 0]]) : 0;
  const grille = cles(t, [[11.7, 1], [11.9, 0], [13.34, 0], [13.62, 1], [15.06, 1], [15.36, 0], [31.45, 0], [31.7, 1]]), sombre = t > 11 ? 1 - q(t, 13.25, 13.75, E.doux) : 0, vif = t > 11 ? q(t, 13.25, 13.8, E.doux) * (1 - versB) : 0, milieu = cles(t, [[15.05, 0], [15.5, 1], [31.4, 1], [31.7, 0.42], [31.95, 0]]);
  const lum = t < 11 ? 1.07 : mix(1, 0.88, sombre) * mix(1, 1.42, vif), sat = t < 11 ? 1.04 : mix(1, 0.84, sombre) * mix(1, 0.86, vif) * mix(1, 0.62, milieu);
  return (<AbsoluteFill style={{ background: "#8ea2b8", overflow: "hidden" }}>
    <AbsoluteFill style={{ filter: [flou > 0.3 ? `blur(${flou}px)` : "", lum !== 1 ? `brightness(${lum})` : "", sat !== 1 ? `saturate(${sat})` : ""].join(" ").trim() || undefined, transform: flou > 0.3 ? `scale(${1 + flou / 420})` : undefined }}>
      {versB < 1 ? <div style={{ position: "absolute", inset: 0, transform: monte ? `translateY(${monte}px)` : undefined }}><Decor sc="a" t={enA} />{monte ? <div style={{ position: "absolute", inset: 0, transform: "scaleY(-1)", transformOrigin: "50% 0" }}><Decor sc="a" t={enA} /></div> : null}</div> : null}{versB > 0 ? <Decor sc="b" t={enB} o={versB} /> : null}
    </AbsoluteFill>
    {sombre > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(54,62,88,.52) 0%,rgba(96,108,122,.20) 42%,rgba(40,50,48,.16) 62%,rgba(34,40,40,.12) 100%)", opacity: sombre }} /> : null}
    {vif > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(214,226,230,.40) 0%,rgba(222,232,232,.46) 34%,rgba(240,244,226,.10) 50%,rgba(240,244,226,.08) 100%)", opacity: vif }} /> : null}
    {t > 31 ? <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(240,246,248,.14),rgba(238,242,232,.24))", opacity: q(t, 33.8, 34.3, lin) }} /> : null}
    {milieu > 0 ? <AbsoluteFill style={{ background: "radial-gradient(75% 82% at 50% 34%,rgba(235,241,243,.97) 0%,rgba(235,241,242,.92) 46%,rgba(233,239,236,.66) 84%,rgba(230,236,228,.50) 100%)", opacity: milieu }} /> : null}
    {milieu > 0 ? <AbsoluteFill style={{ opacity: milieu, background: masses(t) }} /> : null}
    {grille > 0 ? <Grille c={maille(tm)} o={grille} point={courbe(flou, [[0, 0.48], [15, 0.38], [46, 0.16]]) * (t > 11 && t < 13.4 ? 0.5 : 1)} /> : null}
  </AbsoluteFill>);
};
