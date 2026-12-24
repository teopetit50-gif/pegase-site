import React from "react";
import { BOITES, Vue } from "../../kit/omega";
import { arrive, borne } from "../extrait/base";
import { useI } from "../film/pieces";
import { main, vient, Vue as Camera } from "../travail/base";
import { EGAL, F, HA, HAUT_OBJET, LA, LARGEUR, leve, MARGE, NOIR, POSE, RANGE, SousPhrase, SURE, Valeur } from "./base";
import { BV, VueV } from "./ecrans";
import { Bon, BON, CREME, EnTete, FAC, Facture, Feuille, GOUT, H_CARTE, LUES, RANG } from "./papiers";

/** Où se trouvent, dans la page, les choses qui se transforment : la fenêtre entière, et les cases de ses lignes. */
export const L = BV["fenetre-0"].l, HAUT = BV["fenetre-0"].h, VUE: Camera = { s: LARGEUR / L, x: MARGE, y: HAUT_OBJET };
export const CASE = (k: number) => { const b = BV["case-" + k]; return [VUE.x + (b.x + b.l / 2) * VUE.s, VUE.y + (b.y + b.h / 2) * VUE.s] as [number, number]; };
export const Pose: React.FC<{ v: Camera; l?: number; h?: number; children: React.ReactNode }> = ({ v, l = L, h = HAUT, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: l, height: h, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>{children}</div>;

/* ── 1 : chaque champ lu sur la facture part se poser dans l'extrait ── */
const E = BV["lu-1"], LU: Camera = { s: BON.l / E.l, x: BON.x, y: BON.y };
/** Le rang de l'extrait, au milieu de sa ligne. */
export const rangLu = (k: number) => LU.y + (BV["v" + k].y + 9) * LU.s;
const Extrait: React.FC = () => {
  const t = useI(), quand = [...POSE, SURE];
  return <Pose v={LU} l={E.l} h={E.h}><Feuille l={E.l} h={E.h} r={11} /><VueV nom="lu-0" style={{ clipPath: "inset(.7px round 11px)" }} />{quand.map((d, k) => { const b = BV["v" + (k + 1)], p = k < 4 ? 1 : leve(t, SURE + 1); return t < d ? null : <VueV key={k} nom="lu-1" style={{ clipPath: `inset(${b.y - 3}px ${E.l - b.x - b.l - 5 + (1 - p) * (b.l + 10)}px ${E.h - b.y - b.h - 3}px ${b.x - 5}px)` }} />; })}</Pose>;
};
/** La valeur sort de dessous la feuille, par la droite, passe sous l'extrait et s'allume à sa place. On ne la voit que dans l'intervalle : elle ne traverse aucun texte. */
const Vole: React.FC<{ k: number }> = ({ k }) => {
  const t = useI(), d = POSE[k], u = LUES[k], b = BV["v" + (k + 1)], fin = (12 * LU.s) / u.t; if (t < d - 9 || t > d + 11) return null;
  const n = borne((t - d + 9) / 8), p = n * n * n * (10 - 15 * n + 6 * n * n), x0 = FAC.x + u.x, y0 = FAC.y + u.y, bout = BON.x + u.l + 10, x = x0 + (bout - x0 - u.l) * p, arr = arrive(t, d - 2, 4), part = arrive(t, d + 3, 7), droite = LU.x + (b.x + b.l) * LU.s;
  const bloc = (x: number, y: number, s: number, o: number, clip?: string) => <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})`, opacity: o, clipPath: clip, width: u.l, height: 0 }}><Valeur x={0} y={0} t={u.t} g={k ? 550 : 600} p={1} c={NOIR}>{u.v}</Valeur></div>;
  return <>{t < d - 0.5 && <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, clipPath: `inset(0 ${LA - BON.x}px 0 ${FAC.x + FAC.l + 1}px)` }}>{bloc(x, y0, 1, 1)}</div>}{arr > 0 && bloc(droite - u.l * fin, rangLu(k + 1), fin, 1, `inset(-40px ${(1 - arr) * (u.l + 14) - 8}px -40px ${part * (u.l + 16) - 8}px)`)}</>;
};

/* ── 2 : l'extrait cède sa place aux bons de commande, qui défilent jusqu'au bon ── */
const BONS = [["BC-0412", "Atelier Bertin", "Mobilier"], ["BC-0413", "Route Express", "Livraison"], ["BC-0414", "Cartons Vidal", "Emballages"], ["BC-0415", "Net Service", "Entretien"], ["BC-0416", "Loca Pro", "Véhicules"], ["BC-0417", "Atelier Bertin", "Mobilier"]], PASN = H_CARTE + 16, DEPART = HA + 10 - BON.y, COURSE = DEPART + PASN * BONS.length;
const D2 = F.retrouve - 1, A2 = 97, OUVRE = 101;

/** La facture arrive par le bas ; le guide est posé sur son bord et monte avec elle. */
export const monteFacture = (t: number) => vient(t, -5) * 1.6;
export const Debut: React.FC = () => {
  const t = useI(); if (t >= RANGE + 21) return null;
  const n = borne((t - D2) / (A2 - D2)), q = n * n * n * (10 - 15 * n + 6 * n * n), defile = COURSE * q, ouvre = arrive(t, OUVRE, 15), h = H_CARTE + (BON.h - H_CARTE) * ouvre;
  const lu = POSE.map((d) => leve(t, d - 14, 5)), m = EGAL.map((d) => leve(t, d - 7, 6));
  /* ── 3 : comparés, les deux papiers se rangent chacun dans sa case de la fenêtre ── */
  const range = (de: number, cx: number, cy: number, [x, y]: [number, number]) => { const g = main(t, [[0, 0, 0, 0], [de, de + 12, 1, 1]]).x, s = Math.pow(0.034, g), w = (s - 1) / (0.034 - 1); return { transformOrigin: `${cx}px ${cy}px`, transform: `translate(${(x - cx) * w}px,${(y - cy) * w}px) scale(${s})`, opacity: 1 - borne((g - 0.93) / 0.07) }; };
  const bas = monteFacture(t), bas2 = vient(t, -1) * 1.6, YC = FAC.y + FAC.h / 2, plein: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: LA, height: HA };
  return <>
    {t < A2 && <SousPhrase><div style={{ ...plein, transform: `translateY(${bas2 - defile}px)` }}><Extrait />
      {t > D2 && BONS.map(([a, b, c], k) => <div key={a} style={{ position: "absolute", left: BON.x, top: BON.y + DEPART + PASN * k, width: BON.l, height: H_CARTE }}><Feuille l={BON.l} h={H_CARTE} fond={CREME} ombre={0.5} /><EnTete n={a} qui={b} quoi={c} /></div>)}</div></SousPhrase>}
    {t > D2 && <div style={{ ...plein, ...range(RANGE + 2, BON.x + BON.l / 2, YC, CASE(2)) }}>
      {t < OUVRE + 12 && <div style={{ position: "absolute", left: BON.x, top: BON.y + COURSE + PASN, width: BON.l, height: H_CARTE, opacity: 1 - borne((ouvre - 0.15) / 0.4), transform: `translateY(${-defile + ouvre * (BON.h - H_CARTE)}px)` }}><Feuille l={BON.l} h={H_CARTE} fond={CREME} ombre={0.5} /><EnTete n="BC-0419" qui="Net Service" quoi="Entretien" /></div>}
      <div style={{ position: "absolute", left: BON.x, top: BON.y + COURSE, transform: `translateY(${-defile}px)` }}><Bon h={h} p={leve(t, A2 - 1, 6)} m={m} /></div></div>}
    <div style={{ ...plein, ...range(RANGE, FAC.x + FAC.l / 2, YC, CASE(1)) }}><div style={{ position: "absolute", left: FAC.x, top: FAC.y, transform: `translateY(${bas}px)` }}><Facture lu={lu} m={m} /></div></div>
    {POSE.map((_, k) => <Vole key={k} k={k} />)}
    {EGAL.map((d, k) => t > d + 0.5 && t < RANGE + 6 ? <Coche key={k} x={GOUT} y={FAC.y + RANG(k)} de={d + 0.5} o={1 - borne((t - RANGE) / 4)} /> : null)}
  </>;
};
/** La coche des lignes comparées : celle de la fenêtre, photographiée. */
const Coche: React.FC<{ x: number; y: number; de: number; o: number }> = ({ x, y, de, o }) => { const t = useI(), b = BOITES["facture-case"], k = 1.4 * (0.4 + 0.6 * arrive(t, de, 7)); return <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, opacity: o, transform: `scale(${k})` }}><Vue nom="facture-case" style={{ clipPath: "none", left: -b.l / 2, top: -b.h / 2 }} /></div>; };
