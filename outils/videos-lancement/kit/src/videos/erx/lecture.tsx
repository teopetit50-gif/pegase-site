import React from "react";
import { Img, staticFile } from "remotion";
import { BOITES } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { useI } from "../film/pieces";
import { glisse, monte } from "../travail/base";
import { arrive, borne } from "./base";
import { Bon, HP, LP, PIECES } from "./papier";
import { case_, EP } from "./pile";
import { CARTE, CARTE_V, DROITE, GRANDE, sur } from "./places";
import { Trait } from "./petits";
import { CHAMPS, F } from "./temps";

/* ── À DROITE DE LA FACTURE : la carte d'Omega se remplit, puis, à la même place, les commandes défilent jusqu'à la bonne. ── */
export const Carte: React.FC<{ nom: string; o?: number; clip?: string }> = ({ nom, o = 1, clip = "inset(1px round 11px)" }) => o <= 0 ? null : <Img src={staticFile(`ecrans/${nom}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: CARTE.l, height: CARTE.h, opacity: o, clipPath: clip }} />;
/** Ce qui est lu : le texte, sa place sur la facture (centre, taille), ce qu'on surligne, et la valeur de la carte où il va. */
const f = PIECES.dumas, LU: [string, number, number, number, readonly [number, number, number, number], number][] = [[f.nom, 148, 41, 17, [72, 29, 152, 24], 1], [f.date, 336, 116, 12, [214, 106, 162, 20], 2], [f.ech, 336, 136, 12, [214, 126, 162, 20], 4], [f.cde, 344, 156, 12, [214, 146, 162, 20], 3]];
/** L'heure où le guide est sur chaque ligne, et sa hauteur. */
export const LU_Y = [...LU.map((l) => sur(GRANDE, 0, l[2])[1]), sur(GRANDE, 0, 426)[1]];
/** Les lignes de la carte : on voit d'abord le cadre seul, elles paraissent une à une quand il est à sa place. */
const RANGEES = [[27, 23], [58, 20], [78, 20], [105, 9], [122, 18], [148, 18], [174, 18], [198, 20], [226, 18]];
const VOL = 11, DEFILE = [null, "perrin", "roche", "dumas"] as const, PASF = 551 + 22;
export const Lecture: React.FC = () => {
  const t = useI(), S = F.suivante; if (t < F.lit + 5 || t > S + 16) return null;
  const g = glisse(t, F.lit), sort = glisse(t, F.lit + 3), d = borne((t - F.trouve + 4) / 32), roule = 3 * d * d * d * (10 - 15 * d + 6 * d * d), m = glisse(t, F.trouve - 2);
  const [cx, cy] = case_(0), fy = cy + (GRANDE.y - cy) * g, fx = cx + (GRANDE.x - cx) * g, fs = EP * Math.pow(GRANDE.s / EP, g), k = (HP * fs) / 551;
  // La carte sort de derrière la facture, puis garde sa place et change de largeur pour devenir une feuille.
  const L0 = CARTE.l * CARTE_V.s, l = (L0 + (LP * DROITE.s - L0) * m) * k, h = 551 * k, X = fx + (CARTE_V.x + L0 / 2 - fx) * sort + (DROITE.x - CARTE_V.x - L0 / 2) * m, Y = fy - 5.9 * monte(t, S + 9), r = 18 - 10 * m;
  return <>
    <div style={{ position: "absolute", left: 0, top: 0, width: l, height: h, transform: `translate(${X - l / 2}px,${Y - h / 2}px)` }}><Ombre l={l} h={h} dy={36} flou={70} retrait={34} c="48,38,28" o={0.34} />
      <div style={{ position: "absolute", inset: 0, borderRadius: r * k, background: roule > 0 && roule < 3 ? "#e9e8e5" : "#fff", overflow: "hidden", boxShadow: "0 0 0 1px rgba(30,26,22,.1), 0 2px 5px rgba(40,34,28,.05)" }}>
        {DEFILE.map((q, i) => { const y = (i - roule) * PASF * k; return Math.abs(i - roule) >= 1 ? null : <div key={i} style={{ position: "absolute", left: l / 2, top: 0, transformOrigin: "0 0", transform: `translateY(${y}px) scale(${q ? DROITE.s * k : CARTE_V.s * k}) translateX(${-(q ? LP : CARTE.l) / 2}px)`, width: q ? LP : CARTE.l, height: q ? HP : CARTE.h, background: "#fff" }}>
          {q ? <Bon p={q} /> : <><Carte nom="carte-vide" clip="inset(3px)" />{RANGEES.map(([y, h], j) => { const o = 1 - borne((t - F.lit - 20 - j * 0.7) / 3); return o <= 0 ? null : <i key={-y} style={{ position: "absolute", left: 24, top: y, width: 252, height: h, background: "#fff", opacity: o }} />; })}{[...LU.map((v) => v[5]), 5].map((v, j) => { const b = BOITES[`carte-v${v}`]; return <Carte key={v} nom="carte-lue" o={borne((t - CHAMPS[j] - (j < 4 ? VOL - 1 : 4)) / 1.4)} clip={`inset(${b.y - 4}px 20px ${CARTE.h - b.y - b.h - 4}px 120px)`} />; })}</>}</div>; })}
      </div></div>
  </>;
};
/** Au-dessus de la facture : ce qui est lu se surligne, se détache et va s'écrire dans la carte. */
export const Vols: React.FC = () => {
  const t = useI(); if (t < CHAMPS[0] - 2 || t > F.trouve + 2) return null;
  return <>{LU.map(([, , , , z], j) => <Trait key={j} c={GRANDE} z={z} de={CHAMPS[j] - 1} a={CHAMPS[j] + 12} />)}<Trait c={GRANDE} z={[150, 402, 226, 48]} de={CHAMPS[4] - 1} a={F.trouve - 8} />
    {LU.map(([texte, px, py, c, , v], j) => { const p = glisse(CHAMPS[j] + (t - CHAMPS[j]) * (21 / VOL), CHAMPS[j]), o = borne((t - CHAMPS[j]) / 1.5) * (1 - borne((t - CHAMPS[j] - VOL + 1) / 1.4)); if (o <= 0) return null;
      const b = BOITES[`carte-v${v}`], [x0, y0] = sur(GRANDE, px, py), x1 = CARTE_V.x + (b.x + b.l / 2) * CARTE_V.s, y1 = CARTE_V.y + (b.y + 9) * CARTE_V.s, s = (c * GRANDE.s) / 21.6, q = arrive(t, CHAMPS[j], 6);
      return <div key={j} style={{ position: "absolute", left: 0, top: 0, fontSize: 21.6, fontWeight: 500, letterSpacing: "-.02em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#17181a", opacity: o, transformOrigin: "0 0", transform: `translate(${x0 + (x1 - x0) * p}px,${y0 + (y1 - y0) * p - 34 * Math.sin(Math.PI * p) * (1 - p)}px) scale(${s * Math.pow(1 / s, p) * (1 + 0.12 * q * (1 - p))}) translate(-50%,-50%)` }}>{texte}</div>; })}</>;
};
