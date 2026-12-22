import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile } from "remotion";

/**
 * LA VALLÉE, seul décor de la vidéo : quatre couches peintes (decor/vallee.py), superposées avec leur parallaxe dans un canvas partagé par toute l'image.
 * Les morceaux du début y découpent leur part ; la fin la montre entière. Les points ne sont qu'un détail : l'onde qui passe quand la tuile se pose.
 */
const COUCHES: HTMLImageElement[] = []; let charge: Promise<void> | null = null;
const charger = () => (charge ??= Promise.all([0, 1, 2, 3].map(async (k) => { const i = new Image(); i.src = staticFile(`decor/vallee-${k}.webp`); await i.decode(); COUCHES[k] = i; })).then(() => undefined));
const useVallee = () => {
  const [ok, set] = useState(COUCHES.filter(Boolean).length === 4), [h] = useState(() => (ok ? null : delayRender("vallée")));
  useEffect(() => { charger().then(() => { set(true); if (h !== null) continueRender(h); }); }, [h]);
  return ok;
};

/** px, py : décalage du premier plan en pixels ; zoom autour du centre. chemin : part du chemin peinte en rouge depuis nous vers l'horizon (0 à 1). trace : opacité du chemin clair (0 sous les cartes, 1 par défaut). */
export type VueFond = { px: number; py: number; zoom: number; chemin?: number; trace?: number };
const PROF = [0.1, 0.4, 0.7, 1];
/** Le chemin clair qui traverse la vallée, de l'horizon jusqu'à nous. */
const CHEMIN: [number, number][] = [[0.5005, 0.452], [0.503, 0.466], [0.522, 0.482], [0.545, 0.498], [0.532, 0.517], [0.484, 0.536], [0.44, 0.56], [0.432, 0.592], [0.476, 0.628], [0.545, 0.664], [0.584, 0.71], [0.55, 0.764], [0.462, 0.812], [0.392, 0.868], [0.392, 0.93], [0.455, 1.0], [0.53, 1.09]];
const PTS: [number, number][] = [];
for (let i = 0; i < CHEMIN.length - 1; i++) for (let k = 0; k < 14; k++) { const P = (j: number) => CHEMIN[Math.max(0, Math.min(CHEMIN.length - 1, j))], u = k / 14, f = (c: 0 | 1) => { const a = P(i - 1)[c], b = P(i)[c], d = P(i + 1)[c], e = P(i + 2)[c]; return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u ** 3); }; PTS.push([f(0), f(1)]); }

let NET: HTMLCanvasElement | null = null, cle = "";
const composer = (v: VueFond) => {
  const k = `${v.px.toFixed(2)},${v.py.toFixed(2)},${v.zoom.toFixed(5)},${(v.chemin ?? 0).toFixed(4)},${(v.trace ?? 1).toFixed(2)}`;
  if (!NET) { NET = document.createElement("canvas"); NET.width = 1920; NET.height = 1080; } if (k === cle) return; cle = k;
  const g = NET.getContext("2d")!; g.imageSmoothingQuality = "high"; const z = (i: number) => 1 + (v.zoom - 1) * (0.35 + 0.65 * PROF[i]);
  [0, 1, 2, 3].forEach((i) => { const s = z(i); g.drawImage(COUCHES[i], 960 - 1152 * s + v.px * PROF[i], 540 - 648 * s + v.py * PROF[i], 2304 * s, 1296 * s); });
  if (v.trace === 0) return; g.globalAlpha = v.trace ?? 1;
  const s = z(2), P = PTS.map(([u, w]) => [960 + (u * 1920 - 960) * s + v.px * (0.4 + 0.6 * Math.max(0, (w - 0.45) / 0.55)), 540 + (w * 1080 - 540) * s + v.py * 0.7, (1.1 + 26 * Math.max(0, (w - 0.452) / 0.55) ** 1.15) * s]);
  const N = P.length, ruban = (de: number, dx: number, large: number, c: string) => { if (N - de < 2) return; g.beginPath(); for (let i = de; i < N; i++) g.lineTo(P[i][0] - P[i][2] * 0.5 * large + dx * P[i][2], P[i][1]); for (let i = N - 1; i >= de; i--) g.lineTo(P[i][0] + P[i][2] * 0.5 * large + dx * P[i][2], P[i][1]); g.closePath(); g.fillStyle = c; g.fill(); };
  ruban(0, 0.14, 1.06, "rgba(30,70,56,.26)"); ruban(0, 0, 1, "rgba(251,249,241,.93)");
  const r = Math.round((1 - (v.chemin ?? 0)) * N); if (r < N - 1) { ruban(r, 0, 1.01, "#dc1230"); ruban(r, -0.24, 0.2, "rgba(255,150,140,.5)"); } g.globalAlpha = 1;
};

/** Un morceau de la vallée. `r` : [x, y, l, h] dans l'image entière. `k` : finesse du canvas. */
export const Morceau: React.FC<{ r: readonly [number, number, number, number]; vue: VueFond; k?: number; style?: React.CSSProperties }> = ({ r, vue, k = 1.5, style }) => {
  const ok = useVallee(), ref = useRef<HTMLCanvasElement>(null), [x, y, w, h] = r;
  useLayoutEffect(() => { const g = ref.current?.getContext("2d"); if (!g || !ok) return; composer(vue); g.imageSmoothingQuality = "high"; g.drawImage(NET!, x, y, w, h, 0, 0, w * k, h * k); });
  return <canvas ref={ref} width={Math.round(w * k)} height={Math.round(h * k)} style={{ width: w, height: h, display: "block", ...style }} />;
};

/** Le paysage plein cadre. `onde` : rayon en pixels d'un cercle de points clairs qui s'élargit depuis (ox, oy), `force` son intensité. */
export const Paysage2: React.FC<{ vue: VueFond; onde?: number; force?: number; ox?: number; oy?: number; flou?: number; voile?: number; teinte?: string }> = ({ vue, onde, force = 1, ox = 960, oy = 540, flou = 0, voile = 0, teinte = "#f3f5f5" }) => {
  const ok = useVallee(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current?.getContext("2d"); if (!g || !ok) return; composer(vue); g.drawImage(NET!, 0, 0); if (onde === undefined || force <= 0.01) return;
    const pas = 20; for (let i = 0; i <= 96; i++) for (let j = 0; j <= 54; j++) { const X = i * pas, Y = j * pas, d = Math.hypot(X - ox, (Y - oy) * 1.7), a = Math.exp(-(((d - onde) / 120) ** 2)) * force; if (a < 0.03) continue; const c = 7 * Math.sqrt(a); g.fillStyle = `rgba(255,255,255,${0.85 * a})`; g.beginPath(); g.roundRect(X - c / 2, Y - c / 2, c, c, 1.6); g.fill(); }
  });
  return (<AbsoluteFill style={{ background: "#d5e0e4", overflow: "hidden" }}>
    <canvas ref={ref} width={1920} height={1080} style={{ position: "absolute", inset: 0, filter: flou > 0.3 ? `blur(${flou}px)` : undefined, transform: flou > 0.3 ? `scale(${1 + flou / 330})` : undefined }} />
    {voile > 0 ? <AbsoluteFill style={{ background: teinte, opacity: voile }} /> : null}
  </AbsoluteFill>);
};
