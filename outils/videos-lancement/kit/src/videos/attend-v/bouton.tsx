import React from "react";
import { surScene } from "../../kit/omega";
import { TITRE } from "../extrait/Extrait";
import { arrive, borne } from "../extrait/base";
import { useI } from "../film/pieces";
import { clic, main, Vue as Camera, voyage } from "../travail/base";
import { passe } from "../../kit/Suite";
import { Adam, CLIC, Cle5, COCHES, F, GRISE, HEURES, LA, LARGEUR, MARGE, RANGE, SousPhrase } from "./base";
import { CASE, HAUT, L, Pose, VUE } from "./debut";
import { BV, VueV } from "./ecrans";
import { Feuille, GOUT } from "./papiers";

/* Une seule prise : la fenêtre entière, le bouton, l'extrait qu'Adam relit, encore le bouton, puis la fenêtre entière.
   En hauteur, l'extrait est un panneau : il monte du bas de la fenêtre, et redescend quand Adam a confirmé. P : sa place et son échelle dans la fenêtre. */
const N = BV.panneau, P = { x: 21.5, y: 206, k: 0.945 }, B = { x: P.x + BV.bouton.x * P.k, y: P.y + BV.bouton.y * P.k, l: BV.bouton.l * P.k, h: BV.bouton.h * P.k };
/** Le bouton seul : 520 de large avec Omega à sa droite, la phrase au-dessus, l'heure dessous. Le panneau relu : toute la largeur. */
const S = 520 / B.l, YB = 552, SL = LARGEUR / (N.l * P.k), YL = 392;
const GROS: Camera = { s: S, x: MARGE - B.x * S, y: YB - (B.y + B.h / 2) * S }, LIT: Camera = { s: SL, x: MARGE - P.x * SL, y: YL - P.y * SL };
const AVANT = 224, RECULE = F.lire - 1, PLONGE = F.confirme - 1, RESSORT = F.reprend - 2, FERME = RESSORT + 11;
export const camera = (t: number): Camera => { const a = passe(t, AVANT), b = passe(t, RECULE), c = passe(t, PLONGE), d = passe(t, RESSORT); return d > 0 ? voyage(d, GROS, VUE) : c > 0 ? voyage(c, LIT, GROS) : b > 0 ? voyage(b, GROS, LIT) : voyage(a, VUE, GROS); };
/** Sa place d'attente : à droite du bouton, sur la même ligne. En coordonnées de la page quand la fenêtre est entière. */
export const PLACE = surScene(VUE, B.x + B.l + 14.6, B.y + B.h / 2), R_PLACE = 8.4 * VUE.s;

const Heure: React.FC = () => {
  const t = useI(), v = t >= CLIC + 1 ? "14 h 06" : [...HEURES].reverse().find(([d]) => t >= d)?.[1]; if (!v) return null;
  const o = t < RECULE + 20 ? 1 - borne((t - RECULE + 2) / 3) : borne((t - PLONGE - 14) / 4) * (1 - borne((t - RESSORT + 2) / 3)); if (o <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: LA, top: 654, textAlign: "center", fontSize: 72, ...TITRE, fontWeight: 450, letterSpacing: "-.035em", lineHeight: "88px", color: GRISE, opacity: o, fontVariantNumeric: "tabular-nums" }}>{v}</div>;
};
/* la lecture d'Adam : cinq lignes, une par demi-temps */
const LIGNE1 = F.lire + 23, PAS = 8.5;
/** Le panneau, à sa place dans la fenêtre. `bouton` : son bouton une fois confirmé. */
const Panneau: React.FC<{ nom: string; dy?: number; confirme?: boolean }> = ({ nom, dy = 0, confirme }) => <div style={{ position: "absolute", left: 0, top: 0, width: N.l, height: N.h, transformOrigin: "0 0", transform: `translate(${P.x}px,${P.y + dy}px) scale(${P.k})` }}><Feuille l={N.l} h={N.h} r={12} /><VueV nom={nom} style={{ clipPath: "inset(.7px round 12px)" }} />{confirme && <VueV nom="bouton-1" style={{ left: BV.bouton.x, top: BV.bouton.y }} />}</div>;
export const Bouton: React.FC = () => {
  const t = useI(); if (t < RANGE + 6 || t >= F.compta + 4) return null;
  const v = camera(t), a = passe(t, AVANT), b = passe(t, RECULE), c = passe(t, PLONGE), d = passe(t, RESSORT), fait = t >= CLIC + 1;
  /* un gros plan se fait dans la fenêtre : elle garde sa taille et ses bords ronds, son contenu grossit, et le bouton en sort. Elle s'efface avant que la phrase du bouton arrive. */
  const fenetre = d > 0 ? borne((d - 0.7) / 0.22) : a >= 1 ? 0 : borne((t - RANGE - 6) / 3) * (1 - borne((t - AVANT + 1) / 3)), extrait = t > PLONGE - 1 ? 1 - borne((t - PLONGE + 1) / 2.6) : b > 0 ? borne((b - 0.6) / 0.28) : 0;
  const rang = Math.floor((t - LIGNE1) / PAS) + 1, lu = rang >= 1 && rang <= 5 && c <= 0 ? rang : 0;
  const etat = COCHES.filter((x) => t >= x).length, ext = arrive(t, RANGE + 22, 10), sorti = passe(t, FERME), presse = clic(t, CLIC);
  const dans = (base: Camera) => ({ position: "absolute" as const, left: 0, top: 0, width: L, height: HAUT, transformOrigin: "0 0", transform: `translate(${(v.x - base.x) / base.s}px,${(v.y - base.y) / base.s}px) scale(${v.s / base.s})` });
  return <><SousPhrase libre o={1 - borne((t - F.compta + 4) / 3.5)}>
    {fenetre > 0 && <div style={{ opacity: fenetre }}><Pose v={VUE}><Feuille l={L} h={HAUT} /><div style={{ position: "absolute", left: 0, top: 0, width: L, height: HAUT, clipPath: "inset(0 round 11.5px)" }}><div style={dans(VUE)}>
      <VueV nom={d > 0 ? "fenetre-" + (etat + 1) : "fenetre-0"} o={d > 0 ? 1 : borne((t - RANGE - 8) / 3.5)} style={{ clipPath: "none" }} />
      {d > 0 ? sorti < 1 && <Panneau nom="panneau" dy={sorti * 330} confirme /> : t > RANGE + 21 && <Panneau nom="panneau" dy={(1 - ext) * 330} />}</div></div></Pose></div>}
    {extrait > 0 && <div style={{ opacity: extrait }}><Pose v={LIT}><div style={{ position: "absolute", left: P.x, top: P.y, transformOrigin: "0 0", transform: `scale(${P.k})` }}><Feuille l={N.l} h={N.h} r={12} /></div><div style={{ position: "absolute", left: 0, top: 0, width: L, height: HAUT + 20, clipPath: `inset(${P.y}px ${L - P.x - N.l * P.k}px ${HAUT + 20 - P.y - N.h * P.k}px ${P.x}px round ${12 * P.k}px)` }}><div style={dans(LIT)}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${P.x}px,${P.y}px) scale(${P.k})` }}><VueV nom={lu ? "ligne-" + lu : "panneau"} style={{ clipPath: "none" }} /></div></div></div></Pose></div>}
    {a > 0.02 && fenetre < 1 && t < RESSORT + 20 && <Pose v={v}><VueV nom={fait ? "bouton-1" : "bouton-0"} o={d > 0 ? 1 : borne(a / 0.03)} style={{ left: B.x, top: B.y, width: B.l, height: B.h, transform: `scale(${1 - 0.075 * presse})` }} /></Pose>}
  </SousPhrase><Heure /></>;
};
/** Adam : il entre quand on l'attend, relit, laisse passer le bouton, clique, s'en va. Sa pointe reste entre l'intitulé et la valeur : il ne cache rien de ce qu'on lit. */
export const CurseurAdam: React.FC = () => {
  const t = useI(); if (t < F.adam + 3 || t > CLIC + 34) return null;
  const lig = (k: number): [number, number] => { const b = BV["l" + k]; return surScene(LIT, P.x + 142 * P.k, P.y + (b.y + 9) * P.k); }, g: [number, number] = [541, 588];
  const K: [number, number, number, number][] = [[0, 0, 760, 1330], [F.adam + 4, F.adam + 24, 500, 748], [RECULE + 1, LIGNE1 - 1, ...lig(1)]]; for (let k = 2; k <= 5; k++) K.push([LIGNE1 + PAS * (k - 1) - 4, LIGNE1 + PAS * (k - 1) + 1, ...lig(k)]);
  K.push([LIGNE1 + PAS * 5 - 0.5, PLONGE + 2, 474, 744], [PLONGE + 5, CLIC - 6, ...g], [CLIC + 10, CLIC + 30, 760, 1340]); const m = main(t, K);
  return <Adam x={m.x} y={m.y} k={1.25 - 0.1 * clic(t, CLIC)} />;
};
/** Le trajet du guide pendant ces plans, quand la fenêtre est entière. Le reste du temps, la caméra l'emporte avec le bouton. Il longe les bords de la fenêtre. */
const yc = (n: number) => CASE(n)[1], BORD = VUE.x, BAS = VUE.y + HAUT * VUE.s;
export const GUIDE_BOUTON: Cle5[] = [[RANGE - 6.5, RANGE - 2, GOUT, BAS, 17], [RANGE + 31, RANGE + 43, ...PLACE, R_PLACE, [[PLACE[0], BAS]]], [RESSORT + 4, COCHES[0] - 1, BORD, yc(4), 15, [[PLACE[0], BAS], [BORD, BAS]]], [COCHES[0] + 2, COCHES[1] - 0.5, BORD, yc(5), 15], [COCHES[1] + 2, COCHES[2] - 0.5, BORD, yc(6), 15], [COCHES[2] + 4, COCHES[2] + 15, BORD, yc(4), 15]];
export const vuParCamera = (t: number, g: { x: number; y: number; r: number }) => { const v = camera(t), k = v.s / VUE.s; return { x: v.x + (g.x - VUE.x) * k, y: v.y + (g.y - VUE.y) * k, r: g.r * k }; };
