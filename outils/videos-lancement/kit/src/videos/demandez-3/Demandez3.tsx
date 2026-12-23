import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Curseur, borne, Depart, arrive } from "../extrait/base";
import { PlanI, RETARD, useI } from "../film/pieces";
import { clic, main } from "../travail/base";
import * as P from "./apres";
import { Crois, Envoi, Releve, Repondeur, Tableur } from "./avant";
import { Carte, forme, geo, J, lie, Ligne, ORANGE, PERLE, usePolice, va } from "./base";
import type { Geo } from "./base";

/** FILM 7, troisième version : une seule carte, trois demandes. */
export const IMAGES = J.fin;

/* ── La forme de la carte, du début à la fin ── */
const GRANDE = geo(90, 150, 1100, 398, 38), DISCUTE = geo(170, 146, 940, 530, 26), FEUILLE = geo(170, 146, 940, 526, 26), CALC = geo(170, 146, 940, 538, 26), BULLE = geo(408, 277, 562, 176, 68), MOT = geo(478, 274, 324, 170, 85), DEHORS = geo(-70, -70, 1420, 860, 20), LOGO = geo(640 - P.RM, P.YM - P.RM, 2 * P.RM, 2 * P.RM, P.RM), DEDANS = geo(220, 330, 840, 110, 32);
const GEOS: [number, Geo, number?][] = [[J.message - 3, DISCUTE, 0.9], [J.releve - 3, FEUILLE, 0.9], [J.tableur - 3, CALC, 0.9], [J.crois - 2, BULLE, 0.9], [J.retour - 2, GRANDE, 0.95], [J.oui - 3, MOT, 0.9], [J.calcul - 3, P.GT, 0.95], [J.loyers - 3, P.GT2, 0.85], [J.reserve - 3, DEHORS, 0.95], [J.barre2 - 3, P.GB, 0.9]];
const GEOS2: [number, Geo, number?][] = [[P.ZOOM_A - 3, P.GZ, 0.95], [J.barre3 - 3, P.GB, 0.9], [J.fiche - 3, P.GF, 0.95], [P.ZOOM_F - 3, P.GV, 0.95], [J.trois - 3, P.GL(2), 0.9], [J.logo - 2, LOGO, 0.8]];
/** Le plongeon : on s'approche du bouton, on clique, et c'est lui qui s'ouvre en fenêtre. */
const PLONGE = J.clic2 - 9, OUVRE = J.clic2 + 4, ZR = 4.7, XZ = 640, YZ = 372;

const CURSEURS: [number, number, [number, number, number, number][], number[]][] = [
  [58, J.message + 8, [[0, 0, 1230, 760], [60, 79, 1086, 511], [84, 104, 1180, 780]], [81]],
  [J.retour + 44, J.oui + 12, [[0, 0, 1240, 760], [J.retour + 46, J.retour + 68, 1122, 504], [J.oui + 1, J.oui + 18, 1250, 780]], [J.oui - 5]],
  [J.calcul + 42, J.reserve + 6, [[0, 0, 760, 780], [J.calcul + 44, J.calcul + 66, 484, 604], [J.loyers + 6, J.loyers + 28, 752, 238], [J.salaires - 12, J.salaires + 3, 500, 250], [J.salaires + 6, J.salaires + 20, 744, 452], [J.salaires + 22, J.salaires + 32, 500, 500], [J.salaires + 34, J.salaires + 48, 744, 620], [J.salaires + 56, J.salaires + 78, 900, 800]], []],
  [J.barre3 + 20, J.fiche + 12, [[0, 0, 1240, 760], [J.barre3 + 20, J.clic3 - 2, 1122, 380], [J.clic3 + 3, J.clic3 + 18, 1240, 780]], [J.clic3]],
  [J.logo + 50, J.logo + 104, [[0, 0, 1100, 780], [J.logo + 52, P.CLIC_M - 2, 930, 450], [P.CLIC_M + 6, P.CLIC_M + 28, 1120, 800]], [P.CLIC_M]],
];

const Film: React.FC = () => {
  const t = useI(), O = J.oui, R = J.retour, plonge = va(t, PLONGE - 3, 0.72), z = lie(1, ZR, plonge), avant = t < OUVRE, sortie = borne((t - OUVRE) / 6);
  const g = forme(t, GRANDE, GEOS), disque = geo(XZ - P.RB * ZR, YZ - P.RB * ZR, 2 * P.RB * ZR, 2 * P.RB * ZR, P.RB * ZR), g2 = forme(t, forme(t, disque, [[OUVRE - 2, P.GA, 0.8]]), GEOS2);
  const arc = t < O + 60 ? borne((t - R - 6) / 8) * (1 - borne((t - J.calcul) / 8)) : borne((t - J.barre2 - 5) / 7), arc2 = borne((t - J.barre3 - 5) / 7) * (1 - borne((t - J.fiche) / 7)), om = 1 - borne((t - J.logo - 6) / 6);
  const gris = borne((t - J.crois - 2) / 6) * (1 - borne((t - R - 1) / 7)), rond2 = arrive(t, J.barre2 + 9, 11);
  /* le rond d'Omega : il guide d'un plan à l'autre */
  const rq = arrive(t, R + 12, 11) * (1 - borne((t - O) / 5));
  const guide = (): [number, number, number] | null => {
    if (t < P.ZOOM_A + 6) return null; const Z = P.GZ, y = (k: number) => Z.y + (44 * (k - 0.5) + 44) * 1.33, K: [number, number, number, number, number][] = [
      ...P.ATTEND.map(([k, d], n) => [d - 6, n ? 0.45 : 0.6, Z.x, y(k), 21] as [number, number, number, number, number]), [J.barre3 - 2, 0.85, P.XR, P.YR, P.RB], [J.fiche - 1, 0.85, P.GF.x + 236 * 0.7, P.GF.y + 157 * 0.7, 14], [P.ZOOM_F - 2, 0.85, P.GV.x, P.yLigne(0), 24], ...[1, 2].map((k) => [P.LIGNE_F(k) - 4, 0.45, P.GV.x, P.yLigne(k), 24] as [number, number, number, number, number]), [P.LIGNE_F(4) + 5, 0.5, P.GV.x, P.yLigne(4) - P.defile(1e5), 24], [J.trois - 2, 0.7, P.GL(2).x + 48, P.GL(2).y + 65, 0]];
    return K.reduce<[number, number, number]>((a, [de, d, x, yy, r]) => { const p = va(t, de, d); return [lie(a[0], x, p), lie(a[1], yy, p), lie(a[2], r, p)]; }, [Z.x, y(1), 21 * arrive(t, P.ZOOM_A + 6, 9)]);
  }, G = guide(), logo = t >= J.logo + 6, xl = 640 - (640 - P.XM) * va(t, J.logo + 10, 0.85), ol = borne((t - J.logo - 6) / 4);
  return <PlanI de={0} a={J.fin}>
    {(avant || sortie < 1) && t < J.barre3 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${lie(0, XZ - P.XR * ZR, plonge)}px,${lie(0, YZ - P.YR * ZR, plonge)}px) scale(${z})`, opacity: 1 - sortie }}>
      <Ligne de={J.barre2 + 6} a={1e4} cases={[[["Demandez encore.", J.barre2 + 6]]]} /><Repondeur t={t} />{t > J.barre2 && (() => { const s = forme(t, DEDANS, [[J.barre2 + 2, P.GR(0), 0.8]]); return <Carte g={s}><P.Demande t={t} k={0} g={s} de={J.barre2 + 9} /></Carte>; })()}<Carte g={g} arc={arc} teinte={[PERLE, gris]} ombre={1 - gris} coin={gris > 0 ? lie(g.r, 16, gris) : undefined}><Envoi t={t} /><Releve t={t} /><Tableur t={t} /><Crois t={t} /><P.Question t={t} /><P.Tresorerie t={t} /><P.Barre t={t} de={J.barre2} a={OUVRE} texte={P.QUESTION2} tape={J.barre2 + 17} duree={25} /></Carte>
      <P.Bouton x={1112} y={494} r={36 * rq} t={t} k={O - 5} />{avant && <P.Bouton x={P.XR} y={P.YR} r={P.RB * rond2} t={t} k={J.clic2} />}</div>}
    <P.Oui t={t} />
    <P.Etiquette t={t} de={J.loyers + 24} a={J.reserve - 3} x={972} y={252} texte="Loyers couverts" /><P.Etiquette t={t} de={J.salaires + 41} a={J.reserve - 2} x={972} y={500} texte="Salaires couverts" /><P.Etiquette t={t} de={J.salaires + 51} a={J.reserve - 4} x={972} y={312} texte="Fournisseurs couverts" />
    <P.Etiquette t={t} de={J.reserve + 22} a={J.barre2 - 1} x={556} y={512} c={32} texte="Intacte" />
    {!avant && t < J.logo + 13 && <>
      {t > J.barre3 && [0, 1].map((k) => { const s = forme(t, DEDANS, [[J.barre3 + 1 + k * 2, P.GR(k), 0.8], [J.fiche - 2, DEDANS, 0.6], [J.trois + 2 + (1 - k) * 2, P.GL(k), 0.85], [J.logo - 2, LOGO, 0.8]]); return t > J.fiche + 12 && t < J.trois ? null : <Carte key={k} g={s} ombre={om}><P.Demande t={t} k={k} g={s} de={k ? J.barre3 + 9 : 0} />{ol > 0 && <i style={{ position: "absolute", inset: 0, background: ORANGE, opacity: ol }} />}</Carte>; })}
      <Carte g={g2} arc={arc2} ombre={om} teinte={[ORANGE, Math.max(1 - borne((t - OUVRE - 2) / 5), ol)]}><P.Accord t={t} /><P.Barre t={t} de={J.barre3} a={J.clic3 + 3} texte={P.QUESTION3} tape={J.barre3 + 16} duree={18} /><P.Fiche t={t} />{t > J.trois && !logo && <P.Demande t={t} k={2} g={g2} de={J.trois + 7} />}</Carte></>}
    {!avant && t < OUVRE + 6 && <P.Bouton x={XZ} y={YZ} r={P.RB * ZR} t={-9} k={0} o={1 - borne((t - OUVRE) / 5)} />}
    {G && G[2] > 0.5 && <P.Bouton x={G[0]} y={G[1]} r={G[2]} t={t} k={J.clic3} />}
    {t > J.logo + 19 && <Carte g={forme(t, geo(560, 440, 160, 30, 15), [[J.logo + 18, P.GM, 0.85]])} arc={1 - borne((t - P.CLIC_M) / 5)} bord={t > P.CLIC_M + 8 ? "transparent" : undefined}><P.Final t={t} /></Carte>}
    {t > J.logo + 10 && <P.Bouton x={xl} y={P.YM} r={P.RM} t={-9} k={0} />}<P.Marque t={t} /><P.Adresse t={t} />
    {t < J.oui + 14 && <Ligne de={1} a={O - 2} cases={[[["Lundi,", 1], ["Mardi,", J.releve], ["Mercredi,", J.tableur], ["Jeudi,", J.crois], ["Mercredi,", R], ["Mardi,", R + 6], ["Lundi,", R + 12]], [["8 h 42.", 5], ["quelqu’un", J.message + 2], ["il répond.", J.crois + 3], ["", R], ["la même question", R + 13]], [["", 0], ["s’arrête.", J.message + 6], ["cherche.", J.releve + 5], ["additionne.", J.tableur + 5], ["", J.crois + 1], ["à Omega.", R + 17]]]} />}
    {t > J.calcul && <Ligne de={J.calcul + 8} a={J.barre2 - 4} cases={P.REPONSE} />}
    <Ligne de={OUVRE + 2} a={J.trois - 3} cases={[[["Trois.", OUVRE + 2], ["Et encore.", J.barre3 + 1], ["Le 26.", J.fiche + 1]], [["Les voici.", OUVRE + 8], ["", J.barre3], ["C’est planifié.", J.fiche + 6]]]} />
    <Ligne de={J.trois + 1} a={J.logo - 3} cases={[[["On est toujours", J.trois + 1], ["Et personne", J.arrete]], [["lundi.", J.trois + 8, ORANGE], ["ne s’est arrêté.", J.arrete + 4]]]} />
    {CURSEURS.map(([de, a, K, C], n) => { if (t < de || t > a) return null; const m = main(t, K), c = Math.max(0, ...C.map((k) => clic(t, k))); return <Curseur key={n} x={m.x + (n === 2 ? lie(P.XT0, P.XT, P.cote(t)) - 60 : 0)} y={m.y} k={0.72 - 0.07 * c} />; })}
    {t > J.barre2 + 26 && t < OUVRE + 16 && (() => { const m = main(t, [[0, 0, 1240, 760], [J.barre2 + 28, PLONGE + 1, P.XR + 10, P.YR + 12]]), s = main(t, [[0, 0, XZ + 10 * ZR, YZ + 12 * ZR], [OUVRE, OUVRE + 15, 900, 830]]), X = avant ? lie(m.x, XZ + (m.x - P.XR) * ZR, plonge) : s.x, Y = avant ? lie(m.y, YZ + (m.y - P.YR) * ZR, plonge) : s.y; return <Curseur x={X} y={Y} k={lie(0.72, 1.4, plonge) - 0.1 * clic(t, J.clic2)} />; })()}
  </PlanI>;
};
export const Demandez3: React.FC = () => { const pret = usePolice(); return <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>{pret && <Film />}</AbsoluteFill></Depart.Provider></Clair.Provider>; };
