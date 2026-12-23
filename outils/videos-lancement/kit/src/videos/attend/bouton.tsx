import React from "react";
import { BOITES, Morceau, surScene, Vue } from "../../kit/omega";
import { TITRE } from "../extrait/Extrait";
import { arrive, borne } from "../extrait/base";
import { useI } from "../film/pieces";
import { clic, main, Vue as Camera, voyage } from "../travail/base";
import { passe } from "../../kit/Suite";
import { Adam, CLIC, Cle5, COCHES, F, GRISE, HEURES, leve, RANGE, SousPhrase, trajet } from "./base";
import { CASE, HAUT, L, Pose, VUE } from "./debut";
import { FAC, Facture, Feuille } from "./papiers";

/* Une seule prise : la fenêtre entière, le bouton, l'extrait qu'Adam relit, encore le bouton, puis la fenêtre entière. */
const B = BOITES["attend-bouton-0"], S = 5.3, GROS: Camera = { s: S, x: 133 - B.x * S, y: 366 - (B.y + B.h / 2) * S }, LIT: Camera = { s: 1.6, x: 714 - 520 * 1.6, y: 0 };
const AVANT = 224, RECULE = F.lire - 1, PLONGE = F.confirme - 1, RESSORT = F.reprend - 2;
export const camera = (t: number): Camera => { const a = passe(t, AVANT), b = passe(t, RECULE), c = passe(t, PLONGE), d = passe(t, RESSORT); return d > 0 ? voyage(d, GROS, VUE) : c > 0 ? voyage(c, LIT, GROS) : b > 0 ? voyage(b, GROS, LIT) : voyage(a, VUE, GROS); };
/** Sa place d'attente : à droite du bouton, sur la même ligne. En coordonnées de la page quand la fenêtre est entière. */
export const PLACE = surScene(VUE, B.x + B.l + 15.4, B.y + B.h / 2), R_PLACE = 8.93 * VUE.s;

const Heure: React.FC = () => {
  const t = useI(), v = t >= CLIC + 1 ? "14 h 06" : [...HEURES].reverse().find(([d]) => t >= d)?.[1]; if (!v) return null;
  const o = t < RECULE + 20 ? 1 - borne((t - RECULE) / 4) : borne((t - PLONGE - 14) / 4) * (1 - borne((t - RESSORT) / 4)); if (o <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: 560, textAlign: "center", fontSize: 62, ...TITRE, fontWeight: 450, letterSpacing: "-.035em", lineHeight: "76px", color: GRISE, opacity: o, fontVariantNumeric: "tabular-nums" }}>{v}</div>;
};
/* la lecture d'Adam : cinq lignes, une par demi-temps */
const LIGNE1 = F.lire + 23, PAS = 8.5;
export const Bouton: React.FC = () => {
  const t = useI(); if (t < RANGE + 6 || t >= F.compta + 4) return null;
  const v = camera(t), a = passe(t, AVANT), b = passe(t, RECULE), c = passe(t, PLONGE), d = passe(t, RESSORT), fait = t >= CLIC + 1;
  const presque = (p: number) => 1 - borne((p - 0.08) / 0.45), revient = (p: number) => borne((p - 0.12) / 0.3);
  const fenetre = d > 0 ? revient(d) : a >= 1 ? 0 : borne((t - RANGE - 6) / 3) * presque(a), extrait = c > 0 ? presque(c) : b > 0 ? revient(b) : 0;
  const rang = Math.floor((t - LIGNE1) / PAS) + 1, lu = rang >= 1 && rang <= 5 && c <= 0 ? rang : 0;
  const etat = COCHES.filter((x) => t >= x).length, ext = arrive(t, RANGE + 22, 10), presse = clic(t, CLIC);
  return <><SousPhrase fond="#fff" o={1 - borne((t - F.compta + 1) / 3.5)}><Pose v={v}>
    {fenetre > 0 && <div style={{ opacity: fenetre }}><Feuille l={L} h={HAUT} />{d > 0 ? <Vue nom={"facture-" + (etat + 1)} style={{ clipPath: "none" }} /> : <><Vue nom="attend-2b" o={borne((t - RANGE - 13.5) / 3)} style={{ clipPath: "none" }} />{t > RANGE + 22 && <Vue nom="attend-extrait" o={borne((t - RANGE - 21) / 1.5)} style={{ clipPath: "none", transform: `translateY(${(1 - ext) * 260}px)` }} />}</>}</div>}
    {extrait > 0 && <><Vue nom={lu ? "attend-ligne-" + lu : "attend-extrait"} o={extrait} style={{ clipPath: "none" }} />
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${(FAC.x - LIT.x) / LIT.s}px,${(FAC.y - LIT.y) / LIT.s}px) scale(${1 / LIT.s})`, opacity: borne(extrait * 1.6) }}><Facture lu={[0, 1, 2, 3].map((k) => leve(t, LIGNE1 + PAS * k, 5))} /></div></>}
    {(a > 0.02 && t < RESSORT + 20) && <Morceau nom={fait ? "attend-bouton-1" : "attend-bouton-0"} k={1 - 0.075 * presse} o={d > 0 ? 1 - borne((d - 0.86) / 0.14) : borne(a / 0.03)} />}
  </Pose></SousPhrase><Heure /></>;
};
/** Adam : il entre quand on l'attend, relit, clique, s'en va. */
export const CurseurAdam: React.FC = () => {
  const t = useI(); if (t < F.adam + 3 || t > CLIC + 34) return null;
  const lig = (k: number): [number, number] => surScene(LIT, 660, BOITES["attend-l" + k].y + 9), g: [number, number] = [815, 398];
  const K: [number, number, number, number][] = [[0, 0, 1180, 780], [F.adam + 4, F.adam + 24, 905, 508], [RECULE + 1, LIGNE1 - 1, ...lig(1)]]; for (let k = 2; k <= 5; k++) K.push([LIGNE1 + PAS * (k - 1) - 4, LIGNE1 + PAS * (k - 1) + 1, ...lig(k)]);
  K.push([PLONGE + 1, CLIC - 6, ...g], [CLIC + 10, CLIC + 30, 1090, 800]); const m = main(t, K);
  return <Adam x={m.x} y={m.y} k={1.25 - 0.1 * clic(t, CLIC)} />;
};
/** Le trajet du guide pendant ces plans, quand la fenêtre est entière. Le reste du temps, la caméra l'emporte avec le bouton. Il longe le bord gauche de la fenêtre et passe entre deux lignes. */
const yc = (n: number) => CASE("facture-c" + n)[1], BORD = VUE.x, ENTRE = (yc(5) + yc(6)) / 2;
export const GUIDE_BOUTON: Cle5[] = [[RANGE - 6.5, RANGE - 2, 680, 612, 17], [RANGE + 31, RANGE + 43, ...PLACE, R_PLACE, [[PLACE[0], 612]]], [RESSORT + 4, COCHES[0] - 1, BORD, yc(4), 15, [[PLACE[0], ENTRE], [BORD, ENTRE]]], [COCHES[0] + 2, COCHES[1] - 0.5, BORD, yc(5), 15], [COCHES[1] + 2, COCHES[2] - 0.5, BORD, yc(6), 15], [COCHES[2] + 4, COCHES[2] + 15, BORD, yc(4), 15]];
export const vuParCamera = (t: number, g: { x: number; y: number; r: number }) => { const v = camera(t), k = v.s / VUE.s; return { x: v.x + (g.x - VUE.x) * k, y: v.y + (g.y - VUE.y) * k, r: g.r * k }; };
export { trajet };
