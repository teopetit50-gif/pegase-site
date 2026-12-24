import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Curseur, borne, Depart, arrive } from "../extrait/base";
import { PlanI, RETARD, useI } from "../film/pieces";
import { clic, main } from "../travail/base";
import * as P from "./apres";
import { Crois, Envoi, Releve, Repondeur, Tableur } from "./avant";
import { Carte, ECHELLE, forme, geo, J, lie, Ligne, mesure, ORANGE, PERLE, usePolice, va, YO } from "./base";
import type { Geo } from "./base";

/** FILM 7, troisième version : une seule carte, trois demandes. */
export const IMAGES = J.fin;

/* ── La forme de la carte, du début à la fin ── */
const GRANDE = geo(90, YO, 1100, 398, 38), DISCUTE = geo(170, YO, 940, 530, 26), FEUILLE = geo(170, YO, 940, 526, 26), CALC = geo(170, YO, 940, 538, 26), BULLE = geo(408, 277, 562, 176, 68), MOT = geo(478, 274, 324, 170, 85), LOGO = geo(640 - P.RM, P.YM - P.RM, 2 * P.RM, 2 * P.RM, P.RM), DEDANS = geo(220, 330, 840, 110, 32);
const GEOS: [number, Geo, number?][] = [[J.message - 3, DISCUTE, 0.9], [J.releve - 3, FEUILLE, 0.9], [J.tableur - 3, CALC, 0.9], [J.crois - 2, BULLE, 0.9], [J.retour - 2, GRANDE, 0.95], [J.oui - 3, MOT, 0.9], [J.calcul - 3, P.GT, 0.95], [J.loyers - 3, P.GT2, 0.85], [J.reserve - 1, P.GRES, 0.95], [J.barre2 - 3, P.GB, 0.9]];
const GEOS2: [number, Geo, number?][] = [[P.ZOOM_A - 3, P.GZ, 0.95], [J.barre3 - 3, P.GB, 0.9], [J.fiche - 3, P.GF, 0.95], [P.ZOOM_F - 3, P.GV, 0.95], [J.trois - 3, P.GL(2), 0.9], [J.logo - 2, P.GL(2), 0.8]];
/** Le plongeon : la question s'efface, le symbole grossit au milieu de la barre, qui garde sa taille et ses bords ; on clique, et c'est lui qui s'ouvre en fenêtre. */
const PLONGE = J.clic2 - 9, OUVRE = J.clic2 + 4, ZR = 2.3, XZ = 640, YZ = P.GB.y + P.GB.h / 2;

/** Les étiquettes de la trésorerie : leur taille. KT : ses points de repère, relevés à l'échelle 1,2. */
const CE = 23, KT = P.ST / 1.2;
const CURSEURS: [number, number, [number, number, number, number][], number[]][] = [
  [58, 105, [[0, 0, 1230, 920], [59, 79, 1086, 511], [84, 104, 1210, 920]], [81]],
  [J.retour + 44, J.oui + 19, [[0, 0, 1240, 920], [J.retour + 45, J.retour + 68, 1122, 504], [J.oui + 1, J.oui + 18, 1270, 920]], [J.oui - 5]],
  [J.calcul + 42, J.reserve + 6, [[0, 0, 760, 880], [J.calcul + 43, J.calcul + 66, 552, 584], [J.loyers + 6, J.loyers + 28, 752, 238], [J.salaires - 12, J.salaires + 3, 560, 256], [J.salaires + 6, J.salaires + 20, 744, 452], [J.salaires + 22, J.salaires + 32, 560, 504], [J.salaires + 34, J.salaires + 48, 744, 620], [J.salaires + 56, J.salaires + 78, 900, 890]], []],
  [J.barre3 + 18, J.fiche + 16, [[0, 0, 1600, 420], [J.barre3 + 18, J.clic3 - 2, 1122, 380], [J.clic3 + 3, J.clic3 + 18, 1600, 440]], [J.clic3]],
  [J.logo + 50, J.logo + 104, [[0, 0, 1100, 920], [J.logo + 51, P.CLIC_M - 2, 930, 450], [P.CLIC_M + 6, P.CLIC_M + 28, 1120, 930]], [P.CLIC_M]],
];

const Film: React.FC = () => {
  const t = useI(), O = J.oui, R = J.retour, plonge = va(t, PLONGE - 3, 0.72), avant = t < OUVRE, sortie = borne((t - OUVRE + 1) / 4);
  const g = forme(t, GRANDE, GEOS), disque = geo(XZ - P.RB * ZR, YZ - P.RB * ZR, 2 * P.RB * ZR, 2 * P.RB * ZR, P.RB * ZR), g2 = forme(t, forme(t, disque, [[OUVRE - 2, P.GA, 0.8]]), GEOS2);
  const arc = t < O + 60 ? borne((t - R - 6) / 8) * (1 - borne((t - J.calcul) / 8)) : borne((t - J.barre2 - 5) / 7), arc2 = borne((t - J.barre3 - 5) / 7) * (1 - borne((t - J.fiche) / 7)), om = 1 - borne((t - J.logo - 6) / 6), seules = 1 - borne((t - J.logo + 3) / 5), LE = mesure("Fournisseurs couverts", CE, 550, -0.035) + CE * 2.95, XE = P.XT + 770 * P.ST;
  const gris = borne((t - J.crois - 2) / 6) * (1 - borne((t - R - 1) / 7)), rond2 = arrive(t, J.barre2 + 9, 11);
  /* le rond d'Omega : il guide d'un plan à l'autre */
  const rq = arrive(t, R + 12, 11) * (1 - borne((t - O) / 5));
  const guide = (): [number, number, number] | null => {
    if (t < P.ZOOM_A + 6) return null; const Z = P.GZ, y = (k: number) => Z.y + (44 * (k - 0.5) + 44) * P.SG, K: [number, number, number, number, number][] = [
      ...P.ATTEND.map(([k, d], n) => [d - 6, n ? 0.45 : 0.6, Z.x, y(k), 21] as [number, number, number, number, number]), [J.barre3 - 1, 0.85, P.XR, P.YR, P.RB], [J.fiche - 2, 0.65, P.GF.x + 216 * P.SF, P.GF.y + 161.5 * P.SF, 15], [P.ZOOM_F, 0.7, P.GV.x, P.yLigne(1), 24], ...[2].map((k) => [P.LIGNE_F(k) - 4, 0.45, P.GV.x, P.yLigne(k), 24] as [number, number, number, number, number]), [P.LIGNE_F(4) + 5, 0.5, P.GV.x, P.yLigne(4) - P.defile(1e5), 24], [J.trois - 2, 0.7, P.GL(2).x + 48, P.GL(2).y + 65, 0]];
    return K.reduce<[number, number, number]>((a, [de, d, x, yy, r]) => { const p = va(t, de, d); return [lie(a[0], x, p), lie(a[1], yy, p), lie(a[2], r, p)]; }, [Z.x, y(1), 21 * arrive(t, P.ZOOM_A + 6, 9)]);
  }, G = guide(), logo = t >= J.logo + 6, xl = 640 - (640 - P.XM) * va(t, J.logo + 8, 0.85), ol = borne((t - J.logo - 3) / 4);
  return <PlanI de={0} a={J.fin}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateY(14px) scale(${ECHELLE})` }}>{/* un fond qui ne change jamais de taille : sans lui, un objet qui entre hors cadre fait tressauter tous les textes */}<i style={{ position: "absolute", left: -500, top: -400, width: 2300, height: 1600, background: "rgba(255,255,255,.004)" }} />
    {(avant || sortie < 1) && t < J.barre3 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: 1 - sortie }}>
      <Repondeur t={t} />{t > J.barre2 && (() => { const s = forme(t, DEDANS, [[J.barre2 + 2, P.GR(0), 0.8]]); return <div style={{ opacity: 1 - borne((t - OUVRE + 5) / 4) }}><Carte g={s}><P.Demande t={t} k={0} g={s} de={J.barre2 + 14} /></Carte></div>; })()}<Carte g={g} arc={arc} teinte={[PERLE, gris]} ombre={1 - gris} coin={gris > 0 ? lie(g.r, 16, gris) : undefined}><Envoi t={t} /><Releve t={t} /><Tableur t={t} /><Crois t={t} /><P.Question t={t} /><P.Tresorerie t={t} /><P.Barre t={t} de={J.barre2} a={PLONGE} texte={P.QUESTION2} tape={J.barre2 + 15} duree={24} />{avant && <P.Bouton x={lie(P.XR, XZ, plonge)} y={lie(P.YR, YZ, plonge)} r={P.RB * rond2 * lie(1, ZR, plonge)} t={t} k={J.clic2} />}</Carte>
      <P.Bouton x={1112} y={494} r={36 * rq} t={t} k={O - 5} /></div>}
    <Ligne de={J.barre2 + 4} a={OUVRE - 7} cases={[[["Demandez encore.", J.barre2 + 4]]]} />
    <P.Oui t={t} />
    <P.Etiquette t={t} de={J.loyers + 24} a={J.reserve - 8} x={XE} y={YO + 116} c={CE} l={LE} texte="Loyers couverts" /><P.Etiquette t={t} de={J.salaires + 38} a={J.reserve - 8} x={XE} y={YO + 242} c={CE} l={LE} texte="Salaires couverts" /><P.Etiquette t={t} de={J.salaires + 46} a={J.reserve - 8} x={XE} y={YO + 179} c={CE} l={LE} texte="Fournisseurs couverts" />
    <P.Etiquette t={t} de={J.reserve + 22} a={J.barre2 - 4} x={556} y={512} c={32} texte="Intacte" />
    {!avant && t < J.logo + 13 && <>
      {t > J.barre3 && [0, 1].map((k) => { const s = forme(t, DEDANS, [[J.barre3 + 1 + k * 2, P.GR(k), 0.8], [J.fiche - 2, DEDANS, 0.6], [J.trois + 2 + (1 - k) * 2, P.GL(k), 0.85], [J.logo - 2, k ? LOGO : P.GL(0), 0.65]]); return t > J.fiche + 12 && t < J.trois ? null : <Carte key={k} g={s} ombre={k ? om : seules}><P.Demande t={t} k={k} g={s} de={t > J.trois ? J.trois + 15 - 3 * k : J.barre3 + 11 + 3 * k} />{k === 1 && ol > 0 && <i style={{ position: "absolute", inset: 0, background: ORANGE, opacity: ol }} />}</Carte>; })}
      <Carte g={g2} arc={arc2} ombre={seules} teinte={[ORANGE, 1 - borne((t - OUVRE - 2) / 5)]}><P.Accord t={t} /><P.Barre t={t} de={J.barre3} a={J.clic3} texte={P.QUESTION3} tape={J.barre3 + 16} duree={18} /><P.Fiche t={t} />{t > J.trois && !logo && <P.Demande t={t} k={2} g={g2} de={J.trois + 9} />}</Carte></>}
    {!avant && t < OUVRE + 6 && <P.Bouton x={XZ} y={YZ} r={P.RB * ZR} t={-9} k={0} o={1 - borne((t - OUVRE) / 5)} />}
    {G && G[2] > 0.5 && <P.Bouton x={G[0]} y={G[1]} r={G[2]} t={t} k={J.clic3} />}
    {t > J.logo + 15 && <Carte g={forme(t, geo(560, 440, 160, 30, 15), [[J.logo + 14, P.GM, 0.85]])} arc={1 - borne((t - P.CLIC_M) / 5)} bord={t > P.CLIC_M + 8 ? "transparent" : undefined}><P.Final t={t} /></Carte>}
    {t > J.logo + 8 && <P.Bouton x={xl} y={P.YM} r={P.RM} t={-9} k={0} />}<P.Marque t={t} /><P.Adresse t={t} />
    {t < J.oui + 14 && <Ligne de={1} a={O - 2} cases={[[["Lundi,", 1], ["Mardi,", J.releve], ["Mercredi,", J.tableur], ["Jeudi,", J.crois + 3, undefined, false, 12], ["Mercredi,", R + 2, undefined, false, 9], ["Mardi,", R + 8], ["Lundi,", R + 14]], [["8 h 42.", 5], ["quelqu’un", J.message + 5, undefined, false, 11], ["il répond.", J.crois + 5, undefined, false, 14], ["", R + 2, undefined, false, 9], ["la même question", R + 15]], [["", 0], ["s’arrête.", J.message + 7, undefined, false, 9], ["cherche.", J.releve + 3, undefined, false, 9], ["additionne.", J.tableur + 3, undefined, false, 9], ["", J.crois + 3, undefined, false, 12], ["à Omega.", R + 19]]]} />}
    {t > J.calcul && <Ligne de={J.calcul + 8} a={J.barre2 - 7} cases={P.REPONSE} />}
    <Ligne de={OUVRE + 2} a={J.trois - 8} cases={[[["Trois.", OUVRE + 2], ["Et encore.", J.barre3 + 3, undefined, false, 11], ["Le 26.", J.fiche + 3, undefined, false, 10]], [["Les voici.", OUVRE + 8], ["", J.barre3 + 3, undefined, false, 11], ["C’est planifié.", J.fiche + 8]]]} />
    <Ligne de={J.trois + 2} a={J.logo - 3} cases={[[["On est toujours", J.trois + 2], ["Et personne", J.arrete + 3, undefined, false, 11]], [["lundi.", J.trois + 8, ORANGE], ["ne s’est arrêté.", J.arrete + 6, undefined, false, 14]]]} />
    {CURSEURS.map(([de, a, K, C], n) => { if (t < de || t > a) return null; const m = main(t, K), c = Math.max(0, ...C.map((k) => clic(t, k))); return <Curseur key={n} x={n === 2 ? lie(P.XT0, P.XT, P.cote(t)) + (m.x - 60) * KT : m.x} y={n === 2 ? YO + (m.y - 138) * KT : m.y} k={0.72 - 0.07 * c} />; })}
    {t > J.barre2 + 24 && t < OUVRE + 16 && (() => { const m = main(t, [[0, 0, 1600, 420], [J.barre2 + 25, PLONGE + 1, P.XR + 10, P.YR + 12]]), s = main(t, [[0, 0, XZ + 10 * ZR, YZ + 12 * ZR], [OUVRE, OUVRE + 15, 1010, 930]]), X = avant ? lie(m.x, XZ + (m.x - P.XR) * ZR, plonge) : s.x, Y = avant ? lie(m.y, YZ + (m.y - P.YR) * ZR, plonge) : s.y; return <Curseur x={X} y={Y} k={lie(0.72, 1, plonge) - 0.1 * clic(t, J.clic2)} />; })()}
  </div></PlanI>;
};
export const Demandez3: React.FC = () => { const pret = usePolice(); return <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />{pret && <Film />}</AbsoluteFill></Depart.Provider></Clair.Provider>; };
