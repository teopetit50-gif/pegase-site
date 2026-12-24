import React from "react";
import { Ombre } from "../../kit/ombre";
import { useI } from "../film/pieces";
import { glisse, monte } from "../travail/base";
import { arrive, borne, Photo } from "./base";
import { Bon, HC, LC, PIECES, RANGS } from "./papier";
import { place } from "./ou";
import { B, BASSE, GRANDE, sur } from "./places";
import { Trait } from "./petits";
import { CHAMPS, F } from "./temps";

/* ── SOUS LA FACTURE : la carte d'Omega se remplit, puis, à la même place, les commandes défilent jusqu'à la bonne. ── */
/** Ce qui est lu : le texte, sa place sur la facture (centre, taille), ce qu'on surligne, et la valeur de la carte où il va. */
const f = PIECES.dumas, LU: [string, number, number, number, readonly [number, number, number, number], number][] = [[f.nom, 130, 24, 15.6, [63, 13, 136, 21], 1], [f.date, 334, 73, 11.6, [206, 64.5, 172, 17], 2], [f.ech, 334, 89, 11.6, [206, 80.5, 172, 17], 4], [f.cde, 344, 105, 11.6, [206, 96.5, 172, 17], 3]];
/** L'heure où le guide est sur chaque ligne, et sa hauteur. */
export const LU_Y = [...LU.map((l) => sur(GRANDE, 0, l[2])[1]), sur(GRANDE, 0, RANGS[3])[1]];
/** La carte de la page d'accueil, sans sa phrase ni son bouton : 376 de large, agrandie jusqu'à la largeur de la facture. */
const CL = B["lecture-lue"], SL = BASSE.l / CL.l;
/** Les lignes de la carte : on voit d'abord le cadre seul, elles paraissent une à une quand elle est à sa place. */
const RANGEES = [[17, 28], [50, 5], [62, 23], [87, 23], [112, 23], [137, 23], [162, 24]];
const VOL = 11, DEFILE = [null, "perrin", "roche", "dumas"] as const, PASF = 1 + 18 / BASSE.h;
export const Lecture: React.FC = () => {
  const t = useI(), S = F.suivante; if (t < F.lit + 5 || t > S + 16) return null;
  const o = place(Math.min(t, S - 1), 0)!, l = LC * o.s, h = o.h ?? 0, sort = glisse(t, F.lit + 3), d = borne((t - F.trouve + 4) / 32), roule = 3 * d * d * d * (10 - 15 * d + 6 * d * d);
  // La carte sort de derrière la facture, par le bas, puis garde sa place et sa taille pour devenir une feuille.
  const x = o.x - l / 2, y = o.y - h / 2 + (BASSE.y - GRANDE.y) * sort - 5.9 * monte(t, S + 9), r = 11;
  return <div style={{ position: "absolute", left: 0, top: 0, width: l, height: h, transform: `translate(${x}px,${y}px)` }}><Ombre l={l} h={h} dy={30} flou={60} retrait={30} c="48,38,28" o={0.32} />
    <div style={{ position: "absolute", inset: 0, borderRadius: r, background: roule > 0 && roule < 3 ? "#e9e8e5" : "#fff", overflow: "hidden", boxShadow: "0 0 0 1px rgba(30,26,22,.1), 0 2px 5px rgba(40,34,28,.05)" }}>
      {DEFILE.map((q, i) => Math.abs(i - roule) >= PASF ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translateY(${(i - roule) * PASF * h}px) scale(${q ? l / LC : l / CL.l})`, width: q ? LC : CL.l, height: q ? HC : CL.h, background: "#fff" }}>
        {q ? <Bon p={q} /> : <><Photo nom="lecture-vide" />{RANGEES.map(([a, b], j) => { const e = 1 - borne((t - F.lit - 20 - j * 0.9) / 3); return e <= 0 ? null : <i key={-a} style={{ position: "absolute", left: 19, top: a, width: CL.l - 38, height: b, background: "#fff", opacity: e }} />; })}
          {[...LU.map((v) => v[5]), 5].map((v, j) => { const b = B[`lecture-v${v}`], e = borne((t - CHAMPS[j] - (j < 4 ? VOL - 1 : 4)) / 1.4); return e <= 0 ? null : <div key={v} style={{ position: "absolute", inset: 0, clipPath: `inset(${b.y - 3}px 17px ${CL.h - b.y - b.h - 3}px 150px)` }}><Photo nom="lecture-lue" o={e} /></div>; })}</>}</div>)}
    </div></div>;
};
/** Au-dessus de la facture : ce qui est lu se surligne, se détache et va s'écrire dans la carte. Il voyage sur sa propre étiquette : aucun texte ne passe à nu sur un autre. */
export const Vols: React.FC = () => {
  const t = useI(); if (t < CHAMPS[0] - 2 || t > F.trouve + 2) return null;
  return <>{LU.map(([, , , , z], j) => <Trait key={j} c={GRANDE} z={z} de={CHAMPS[j] - 1} a={CHAMPS[j] + 12} />)}<Trait c={GRANDE} z={[146, RANGS[3] - 14, 234, 28]} de={CHAMPS[4] - 1} a={F.trouve - 8} />
    {LU.map(([texte, px, py, c, , v], j) => { const p = glisse(CHAMPS[j] + (t - CHAMPS[j]) * (21 / VOL), CHAMPS[j]), o = borne((t - CHAMPS[j]) / 1.5) * (1 - borne((t - CHAMPS[j] - VOL + 1) / 1.4)); if (o <= 0) return null;
      const b = B[`lecture-v${v}`], [x0, y0] = sur(GRANDE, px, py), x1 = BASSE.x + (b.x + b.l / 2) * SL, y1 = BASSE.y + (b.y + 9) * SL, T0 = 12 * SL, s = (c * GRANDE.s) / T0, q = arrive(t, CHAMPS[j], 6);
      return <div key={j} style={{ position: "absolute", left: 0, top: 0, padding: "4px 9px", borderRadius: 7, background: `rgba(254,232,220,${1 - borne((p - 0.9) / 0.1)})`, fontSize: T0, fontWeight: 500, letterSpacing: "-.02em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#17181a", opacity: o, transformOrigin: "0 0", transform: `translate(${x0 + (x1 - x0) * p}px,${y0 + (y1 - y0) * p}px) scale(${s * Math.pow(1 / s, p) * (1 + 0.12 * q * (1 - p))}) translate(-50%,-50%)` }}>{texte}</div>; })}</>;
};
