import React, { useLayoutEffect, useRef } from "react";
import { Img, random, staticFile } from "remotion";
import { E, INTER, melange, mix } from "../../kit/theme";
import { cles, courbe, entre, Flou, lin, lisse, q, useT } from "./outils";

/** 11,66 → 15,3 s. La tuile s'envole de la roue, bascule en 3D, tombe dans le paysage ; l'impact lance l'onde de points et la pilule « Omega [ERX] ». */
const IMPACT = 13.24;
const Y = (t: number) => courbe(t, [[11.62, 601], [11.72, 470], [11.82, 262], [11.92, 206], [12.0, 194], [12.12, 202], [12.3, 250], [12.5, 303], [12.7, 366], [12.9, 436], [13.05, 497], [13.16, 556], [13.24, 566], [13.32, 558], [13.4, 553], [13.6, 540], [16, 540]]);
const X = (t: number) => mix(960, 651, q(t, 13.3, 13.66, E.recul));
const COTE = (t: number) => mix(mix(114, 236, q(t, 11.62, 11.86, E.doux)), 122, q(t, 13.33, 13.66, E.recul));

/** La tuile avec une vraie épaisseur : une pile de carrés arrondis dans l'espace, la face devant, la gloss par-dessus. */
export const Tuile3D: React.FC<{ c: number; rx: number; ry: number; rz: number; lueur: number; ep: number; gloss: number }> = ({ c, rx, ry, rz, lueur, ep, gloss }) => {
  const n = ep > 0.02 ? 15 : 1, D = c * 0.2 * ep, r = c * 0.215, ombre = Math.min(1, Math.max(0, (-rx - 6) / 26));
  return (<div style={{ width: c, height: c, position: "relative", perspective: 1100 }}>
    <div style={{ position: "absolute", inset: -c * 0.42, borderRadius: c, background: `radial-gradient(closest-side,rgba(255,28,30,${0.62 * lueur}) 34%,rgba(240,20,30,${0.24 * lueur}) 62%,rgba(240,20,30,0))` }} />
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)` }}>
      {Array.from({ length: n }).map((_, i) => { const k = n > 1 ? i / (n - 1) : 1, front = i === n - 1, z = (k - 0.5) * D, bis = Math.max(0, 1 - Math.min(k, 1 - k) * 7) * c * 0.012; return (
        <div key={i} style={{ position: "absolute", inset: bis, borderRadius: r, transform: `translateZ(${z}px)`, background: front ? "linear-gradient(172deg,#ff3327 0%,#f41a10 34%,#ea1206 100%)" : melange("#7d0a08", "#c81510", k), boxShadow: front ? `inset 0 ${c * 0.012}px ${c * 0.02}px rgba(255,190,180,.55), inset 0 -${c * 0.014}px ${c * 0.03}px rgba(120,0,0,.45)` : undefined }}>
          {front ? <><div style={{ position: "absolute", inset: 0, borderRadius: r, background: "#4a0505", opacity: ombre * 0.36 }} /><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: "17%", top: "17%", width: "66%", filter: "drop-shadow(0 2px 2px rgba(90,0,0,.35))" }} /><div style={{ position: "absolute", inset: 0, borderRadius: r, background: "linear-gradient(158deg,rgba(255,255,255,.42) 0%,rgba(255,255,255,.10) 26%,rgba(255,255,255,0) 44%)", opacity: gloss * (1 - ombre) }} /></> : null}
        </div>); })}
    </div>
  </div>);
};

/** L'onde de l'impact et la traînée : des points rouges posés sur la même grille de 16 px, qui gonflent au passage. */
const Points: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current?.getContext("2d"); if (!g) return; g.clearRect(0, 0, 1920, 1080);
    const P = 16, cy = 560, yT = Y(t), c = COTE(t);
    // 1. la traînée : colonne étroite de points rouges, et la grille pâle de part et d'autre
    const tr = q(t, 12.14, 12.4, lin) * (1 - q(t, 13.2, 13.36, lin));
    if (tr > 0) for (let i = -9; i <= 9; i++) for (let j = 1; j < 26; j++) {
      const x = 960 + i * P, y = yT - c * 0.36 - j * P + ((yT * 0.35) % P), h = yT - c * 0.5 - y; if (h < -40) continue;
      const pale = Math.exp(-((i / 6.2) ** 2)) * Math.exp(-h / 210) * 0.32 * tr; g.fillStyle = `rgba(255,255,255,${pale})`; g.fillRect(x - 1.3, y - 1.3, 2.6, 2.6);
      const haut = 60 + 110 * q(t, 12.3, 13.1, lin), a = Math.exp(-((i * P / (7 + h * 0.10)) ** 2)) * Math.max(0, 1 - h / haut) * (0.45 + 0.75 * random(`${i}-${j}-${Math.floor(t * 14)}`)) * tr;
      if (a > 0.06) { g.fillStyle = `rgba(240,26,58,${Math.min(0.95, a * 1.25)})`; g.beginPath(); g.arc(x, y, 2 + 4.6 * a, 0, 7); g.fill(); }
    }
    // 2. les anneaux
    const anneau = (a: number, b: number, larg: number, force: number, creux: number, graine: number) => {
      if (force <= 0 || a <= 20) return;
      for (let i = -62; i <= 62; i++) for (let j = -26; j <= 26; j++) {
        const x = i * P, y = j * P, u = x / a, v = y / b, rho = Math.hypot(u, v); if (rho > 1.03 || rho < 1 - larg * 2.6) continue;
        const cot = lisse(creux, creux + 0.34, Math.abs(u) / Math.max(rho, 0.001)), n = 0.62 + 0.55 * random(`${graine}-${i}-${j}`), bande = (1 - lisse(0.985, 1.03, rho)) * Math.exp(-(((1 - rho) / larg) ** 1.4));
        const m = bande * cot * n * force; if (m < 0.05) continue;
        g.fillStyle = `rgba(232,22,60,${Math.min(0.96, 0.25 + m)})`; g.beginPath(); g.arc(960 + x, cy + y, Math.min(7.2, 7.6 * Math.sqrt(m)), 0, 7); g.fill();
      }
    };
    const d = t - IMPACT;
    if (d > 0 && d < 0.46) {
      const a = 300 + 3700 * d, b = 0.205 * a + 12, f = 1 - q(t, 13.42, 13.58, lin);
      anneau(a, b, 0.15, 1.35 * f, 0.5, 1); anneau(a * 0.8, b * 0.84, 0.1, 0.5 * f, 0.55, 4); anneau(a * 0.64, b * 0.7, 0.1, 0.85 * f, 0.6, 2); if (d > 0.05) anneau(a * 0.5, b * 0.56, 0.12, 0.62 * f, 0.62, 5); if (d > 0.09) anneau(a * 0.36, b * 0.42, 0.14, 0.34 * f, 0.6, 6);
    }
    const a2 = courbe(t, [[13.45, 470], [13.6, 556], [13.8, 640], [14.1, 700], [14.4, 728], [14.9, 756]]), f2 = q(t, 13.42, 13.6, lin) * (1 - q(t, 14.3, 14.86, E.doux));
    anneau(a2, a2 * 0.318 + 2, mix(0.3, 0.13, q(t, 13.6, 14.3, lin)), 0.8 * f2, 0.4, 3);
  }, [t]);
  return <canvas ref={ref} width={1920} height={1080} style={{ position: "absolute", inset: 0 }} />;
};

export const P6Tuile: React.FC = () => {
  const t = useT(); if (!entre(t, 11.62, 15.34)) return null;
  const c = COTE(t), v = (Y(t + 1 / 120) - Y(t - 1 / 120)) * 0.3, vx = Math.abs(X(t + 1 / 120) - X(t - 1 / 120)) * 0.35;
  const rx = cles(t, [[11.66, 0], [11.84, -8], [12.02, -31], [12.32, -12], [12.62, 9], [12.86, 0]]), ry = cles(t, [[11.66, 0], [11.84, 10], [12.02, 8], [12.32, -28], [12.62, 7], [12.86, 0]]), rz = cles(t, [[11.66, 0], [11.8, -3], [12.02, -5], [12.3, -11], [12.6, -4], [12.88, 0]]);
  const ep = q(t, 11.68, 11.86, lin) * (1 - q(t, 12.95, 13.2, lin)), pil = q(t, 13.38, 13.62, E.recul), so = q(t, 15.04, 15.24, E.sortie), sol = q(t, 12.5, 13.1, lin) * (1 - q(t, 13.28, 13.4, lin)), lueur = q(t, 11.8, 12.1, lin) * (1 - q(t, 13.36, 13.6, lin)) * (1 + 0.35 * Math.exp(-(((t - IMPACT - 0.04) / 0.07) ** 2)));
  const w = mix(150, 828, pil), nom = "Omega", bd = q(t, 14.08, 14.36), ec = 1 + 0.02 * q(t, 13.7, 15.2, lin);
  return (<div style={{ position: "absolute", inset: 0 }}>
    {sol > 0 ? <div style={{ position: "absolute", left: 660, top: 660, width: 600, height: 150, borderRadius: 400, background: "radial-gradient(closest-side,rgba(240,30,34,.42),rgba(240,30,34,0))", opacity: sol }} /> : null}
    <Points />
    <div style={{ position: "absolute", inset: 0, opacity: 1 - so, filter: so > 0.02 ? `blur(${so * 26}px)` : undefined, transform: `scale(${ec * (1 + so * 0.04)})` }}>
      {pil > 0 ? <div style={{ position: "absolute", left: mix(X(t) - 75, 546, pil), top: 540 - 97, width: w, height: 194, borderRadius: 97, background: "linear-gradient(180deg,rgba(252,252,246,.80),rgba(244,244,228,.72))", backdropFilter: "blur(26px) saturate(1.1)", boxShadow: "inset 0 0 0 1.6px rgba(255,255,255,.82), inset 0 -14px 30px rgba(255,255,255,.22), 0 22px 54px rgba(24,40,30,.20)", opacity: q(t, 13.42, 13.54, lin) }} /> : null}
      <Flou sx={vx} sy={Math.abs(v)} style={{ position: "absolute", left: X(t) - c / 2, top: Y(t) - c / 2, width: c, height: c }}><Tuile3D c={c} rx={rx} ry={ry} rz={rz} ep={ep} lueur={lueur} gloss={mix(0.5, 1, ep)} /></Flou>
      <div style={{ position: "absolute", left: 738, top: 540 - 84, fontFamily: INTER, fontWeight: 600, fontSize: 124, letterSpacing: "-.055em", lineHeight: "164px", color: "#121213", whiteSpace: "pre" }}>{[...nom].map((ch, i) => { const d = 13.48 + i * 0.042, a = q(t, d, d + 0.17, E.doux); return <span key={i} style={{ display: "inline-block", opacity: a, transform: `translateX(${(1 - a) * -14}px)`, filter: a < 0.96 ? `blur(${(1 - a) * 12}px)` : undefined }}>{ch}</span>; })}</div>
      <div style={{ position: "absolute", left: 1146, top: 540 - 45, width: 184, height: 90, borderRadius: 45, background: "linear-gradient(180deg,#f02c59,#ec1846)", color: "#fff", fontFamily: INTER, fontWeight: 600, fontSize: 60, letterSpacing: "-.02em", display: "grid", placeItems: "center", opacity: Math.min(1, bd * 1.4), transform: `scale(${mix(0.62, 1, bd)})`, filter: bd < 0.96 ? `blur(${(1 - bd) * 14}px)` : undefined }}>ERX</div>
    </div>
  </div>);
};
