import React from "react";
import { E, GEANT, INTER, melange, mix } from "../../kit/theme";
import { courbe, entre, lin, lisse, q, useT } from "./outils";

/** 0 → 2,6 s. « Votre entreprise tourne avec / 10 logiciels » : le nombre roule de 1 à 10 pendant que le trait monte. */
const TAILLE = 320, H = TAILLE * 1.16, HR = TAILLE * 0.84, LC = 0.465 * TAILLE;
const COURBE = "M -30 460 C 420 462 900 442 1240 330 S 1700 96 1960 -28";
const bez = (() => { const S: [number, number][] = []; const c = (a: number[], b: number[], d: number[], e: number[]) => { for (let i = 0; i <= 90; i++) { const u = i / 90, v = 1 - u; S.push([v ** 3 * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * d[0] + u ** 3 * e[0], v ** 3 * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * d[1] + u ** 3 * e[1]]); } }; c([-30, 460], [420, 462], [900, 442], [1240, 330]); c([1240, 330], [1580, 218], [1700, 96], [1960, -28]); return S; })();

/** le rouleau s'attarde sur chaque chiffre et saute vite au suivant */
const pose = (v: number) => { const b = Math.floor(v), f = v - b; return b + lisse(0.22, 0.78, f); };
const Chiffre: React.FC<{ v: number; vit: number; l?: number }> = ({ v, vit, l = 1 }) => (
  <span style={{ display: "inline-block", position: "relative", width: LC * l, height: H * 1.3, margin: `${-H * 0.15}px 0`, overflow: "hidden", verticalAlign: "top", maskImage: "linear-gradient(180deg,transparent 12%,#000 27%,#000 74%,transparent 90%)" }}>
    <span style={{ position: "absolute", left: 0, right: 0, top: H * 0.15 + (H - HR) / 2, transform: `translateY(${-(pose(v) % 10) * HR}px)`, filter: vit > 0.02 ? `blur(${Math.min(13, vit * 34)}px)` : undefined }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <span key={i} style={{ display: "block", height: HR, lineHeight: `${HR}px`, textAlign: "center" }}>{d}</span>)}</span>
  </span>);

export const P1Nombre: React.FC = () => {
  const t = useT(); if (!entre(t, 0, 2.66)) return null;
  const so = q(t, 2.34, 2.62, E.sortie), val = (x: number) => 1 + 9 * q(x, 0.36, 1.3, E.doux), v = val(t), vit = v - val(t - 1 / 60);
  const diz = q(t, 1.1, 1.32), place = q(t, 0.98, 1.36, E.doux), tr = q(t, 0, 1.28, E.doux), k = Math.round(tr * (bez.length - 1)), tete = bez[k];
  const lettre = (ch: string, i: number) => { const d = 0.3 + i * 0.043, a = q(t, d, d + 0.62); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: Math.min(1, a * 2), transform: `translateY(${(1 - a) * 250}px)`, filter: a < 0.97 ? `blur(${(1 - a) * 20}px)` : undefined }}>{ch}</span>; };
  const ph = "Votre entreprise tourne avec";
  return (<div style={{ position: "absolute", inset: 0 }}>
    <svg width="1920" height="1080" style={{ position: "absolute", opacity: (1 - so) * 0.92 }}>
      <path d={COURBE} pathLength={1} strokeDasharray={`${tr} 2`} fill="none" stroke="#fff" strokeWidth="9" opacity=".22" style={{ filter: "blur(7px)" }} />
      <path d={"M" + bez.slice(0, k + 1).map((b) => b.map((n) => n.toFixed(1)).join(" ")).join(" L")} fill="none" stroke="#fff" strokeWidth="3.2" opacity=".62" />
      {tr < 1 ? <><circle cx={tete[0]} cy={tete[1]} r="26" fill="#fff" opacity=".4" style={{ filter: "blur(10px)" }} /><circle cx={tete[0]} cy={tete[1]} r="7" fill="#fff" /></> : null}
    </svg>
    <div style={{ position: "absolute", inset: 0, opacity: 1 - so, transform: `translateY(${-so * 90}px) scale(${mix(1, 1.012, q(t, 1.3, 2.4, lin)) + so * 0.07})`, transformOrigin: "50% 38%", filter: so > 0.02 ? `blur(${so * 26}px)` : undefined }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 213 - 38, textAlign: "center", fontFamily: INTER, fontWeight: 600, fontSize: 60, letterSpacing: "-.045em", lineHeight: "76px", color: "#fff", whiteSpace: "pre" }}>{[...ph].map((ch, i) => { const d = 0.06 + i * 0.011, a = q(t, d, d + 0.3, E.doux), acc = i > 5 && i < 16, r = acc ? courbe(t, [[0.1, 1], [0.36, 1], [0.62, 0]]) : 0; return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: a, color: acc ? melange("#ffffff", "#f0303a", r) : "#fff", filter: a < 0.97 ? `blur(${(1 - a) * 12}px)` : undefined }}>{ch}</span>; })}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 203, height: H, display: "flex", justifyContent: "center", ...GEANT, lineHeight: `${H}px`, fontSize: TAILLE, color: "#fff", whiteSpace: "pre", textShadow: "0 12px 46px rgba(24,36,56,.30), 0 3px 10px rgba(24,36,56,.16)" }}>
        <span style={{ display: "inline-flex", transform: `translateY(${(1 - q(t, 0.26, 0.9)) * 240}px)`, opacity: q(t, 0.26, 0.5, lin), filter: t < 0.8 ? `blur(${(1 - q(t, 0.26, 0.8)) * 18}px)` : undefined }}>
          <span style={{ display: "inline-block", width: LC * place, overflow: "visible", opacity: diz, transform: `translateY(${(1 - diz) * 130}px)`, filter: diz < 0.97 ? `blur(${(1 - diz) * 16}px)` : undefined }}>1</span>
          <Chiffre v={v >= 10 ? 0 : v} vit={vit} />
        </span>
        {[..." logiciels"].map(lettre)}
      </div>
    </div>
  </div>);
};
