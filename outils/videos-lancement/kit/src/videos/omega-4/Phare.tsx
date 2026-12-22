import React from "react";
import { Cam, projette } from "./Mer";

/** La tour du phare, en silhouette sur la mer. H = hauteur de la lanterne (m). La lumière, elle, vient du nuanceur (feu + faisceau). */
export const Tour: React.FC<{ cam: Cam; x: number; z: number; H?: number; o?: number; teinte?: string; lampe?: number }> = ({ cam, x, z, H = 15, o = 1, teinte = "#2a2422", lampe = 1 }) => {
  if (o < 0.01) return null; const a = projette(cam, x, H, z), b = projette(cam, x, 0, z), e = a.e, X = (d: number) => a.x + d * e, Y = (y: number) => b.y - y * e, k = Math.round(x * 10 + z);
  return <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, opacity: o, filter: "blur(0.6px)" }}><defs><linearGradient id={`t${k}`} x1="0" x2="1"><stop offset="0" stopColor="#6b4632" /><stop offset=".22" stopColor="#3a2c25" /><stop offset=".5" stopColor={teinte} /><stop offset="1" stopColor="#1b1918" /></linearGradient><linearGradient id={`r${k}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#16191a" stopOpacity=".72" /><stop offset="1" stopColor="#16191a" stopOpacity="0" /></linearGradient></defs>
    {/* reflets sombres : un îlot bas, une colonne étroite */}
    <ellipse cx={X(0.3)} cy={Y(-0.35)} rx={8.4 * e} ry={0.62 * e} fill="#14181a" opacity=".6" style={{ filter: `blur(${0.16 * e}px)` }} />
    <rect x={X(-1)} y={Y(0)} width={2 * e} height={9 * e} fill={`url(#r${k})`} style={{ filter: `blur(${0.3 * e}px)` }} />
    <path d={`M${X(-8)} ${Y(-0.12)} C${X(-6.4)} ${Y(0.35)} ${X(-5.6)} ${Y(0.5)} ${X(-4.5)} ${Y(0.95)} S${X(-3)} ${Y(1.5)} ${X(-2.2)} ${Y(1.55)} L${X(1.8)} ${Y(1.7)} C${X(2.9)} ${Y(1.65)} ${X(3.4)} ${Y(1.1)} ${X(4.6)} ${Y(0.85)} S${X(7)} ${Y(0.3)} ${X(8.6)} ${Y(-0.12)} Z`} fill="#201d1c" />
    <path d={`M${X(-1.02)} ${Y(1.2)} L${X(-0.6)} ${Y(H - 1.1)} H${X(0.6)} L${X(1.02)} ${Y(1.2)} Z`} fill={`url(#t${k})`} />
    <g fill="#1e1b1a"><rect x={X(-0.98)} y={Y(H - 1.28)} width={1.96 * e} height={0.34 * e} /><path d={`M${X(-0.98)} ${Y(H - 1.28)} v${-0.62 * e} M${X(-0.5)} ${Y(H - 1.28)} v${-0.62 * e} M${X(0)} ${Y(H - 1.28)} v${-0.62 * e} M${X(0.5)} ${Y(H - 1.28)} v${-0.62 * e} M${X(0.98)} ${Y(H - 1.28)} v${-0.62 * e} M${X(-0.98)} ${Y(H - 0.68)} h${1.96 * e}`} stroke="#1e1b1a" strokeWidth={0.07 * e} fill="none" />
      <path d={`M${X(-0.72)} ${Y(H + 0.72)} Q${X(-0.5)} ${Y(H + 1.7)} ${X(0)} ${Y(H + 1.9)} Q${X(0.5)} ${Y(H + 1.7)} ${X(0.72)} ${Y(H + 0.72)} Z`} /><rect x={X(-0.05)} y={Y(H + 2.7)} width={0.1 * e} height={0.9 * e} /><rect x={X(-0.55)} y={Y(H + 0.75)} width={0.09 * e} height={2 * e} /><rect x={X(0.46)} y={Y(H + 0.75)} width={0.09 * e} height={2 * e} /></g>
    {/* deux fenêtres allumées dans la tour */}
    <g fill="#ffb673" opacity={0.85 * lampe}><rect x={X(-0.12)} y={Y(H * 0.62)} width={0.24 * e} height={0.5 * e} rx={0.1 * e} /><rect x={X(-0.12)} y={Y(H * 0.3)} width={0.24 * e} height={0.5 * e} rx={0.1 * e} /></g></svg>;
};
