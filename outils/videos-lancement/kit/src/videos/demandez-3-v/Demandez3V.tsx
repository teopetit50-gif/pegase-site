import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Curseur, borne, Depart, arrive } from "../extrait/base";
import { PlanI, RETARD, useI } from "../film/pieces";
import { clic, main } from "../travail/base";
import * as P from "./apres";
import { BULLE, Crois, Envoi, GRANDE, JOUR, Releve, Repondeur, Tableur } from "./avant";
import { Carte, DEUX, forme, geo, HA, J, LA, lie, Ligne, mesure, MX, ORANGE, PERLE, UNE, usePolice, va, YO } from "./base";
import type { Geo } from "./base";

/** FILM 7 EN HAUTEUR (1080 × 1920) : le film large, `demandez-3/`, recomposé. Mêmes instants. */
export const IMAGES = J.fin;

/* ── La forme de la carte, du début à la fin ── */
/* à la fin, les trois réponses se rassemblent dans le symbole : celle du milieu devient le rond, les deux autres passent derrière elle */
const LOGO = geo(MX - P.RM, P.YM - P.RM, 2 * P.RM, 2 * P.RM, P.RM), POINT = geo(MX - 44, P.YM - 44, 88, 88, 44);
const GEOS: [number, Geo, number?][] = [[J.message - 3, JOUR, 0.9], [J.crois - 2, BULLE, 0.9], [J.retour - 2, GRANDE, 0.95], [J.oui - 3, P.MOT, 0.9], [J.calcul - 3, P.GT, 0.95], [J.loyers - 3, P.GT2, 0.85], [J.reserve - 1, P.GRES, 0.95], [J.barre2 - 3, P.GB2, 0.9]];
const GEOS2: [number, Geo, number?][] = [[P.ZOOM_A - 3, P.GZ, 0.95], [J.barre3 - 3, P.GB3, 0.9], [J.fiche - 3, P.GF, 0.95], [P.ZOOM_F - 3, P.GV, 0.95], [J.trois - 3, P.GL(2), 0.9], [J.logo - 2, POINT, 0.55]];
/** Le plongeon : la question s'efface, le symbole grossit au milieu de la barre, qui garde sa taille et ses bords ; on clique, et c'est lui qui s'ouvre en fenêtre. */
const PLONGE = J.clic2 - 9, OUVRE = J.clic2 + 4, ZR = 2.4, XZ = MX, YZ = P.GB2.y + P.GB2.h / 2, [X2, Y2] = P.boutonDe(P.GB2), [X3, Y3] = P.boutonDe(P.GB3), [X1, Y1] = P.boutonDe(GRANDE);

/** Les étiquettes de la trésorerie : leur taille. */
const CE = 20;
/* le troisième trajet suit les chemins : ses points sont ceux de la photo de la trésorerie */
const CURSEURS: [number, number, [number, number, number, number][], number[]][] = [
  [58, 105, [[0, 0, 690, 1340], [59, 79, 574, Y1 + 8], [84, 104, 700, 1340]], [81]],
  [J.retour + 44, J.oui + 19, [[0, 0, 700, 1340], [J.retour + 45, J.retour + 68, X1 + 7, Y1 + 8], [J.oui + 1, J.oui + 18, 720, 1340]], [J.oui - 5]],
  [J.calcul + 42, J.reserve + 6, [[0, 0, 300, 760], [J.calcul + 43, J.calcul + 66, 78, 350], [J.loyers + 6, J.loyers + 28, 330, 170], [J.salaires - 12, J.salaires + 3, 78, 190], [J.salaires + 6, J.salaires + 20, 338, 262], [J.salaires + 22, J.salaires + 32, 78, 300], [J.salaires + 34, J.salaires + 48, 338, 342], [J.salaires + 56, J.salaires + 78, 540, 420]], []],
  [J.barre3 + 18, J.fiche + 16, [[0, 0, 800, 700], [J.barre3 + 18, J.clic3 - 2, X3 + 7, Y3 + 8], [J.clic3 + 3, J.clic3 + 18, 800, 700]], [J.clic3]],
  [J.logo + 50, J.logo + 104, [[0, 0, 690, 1340], [J.logo + 51, P.CLIC_M - 2, P.XC, P.YB + 8], [P.CLIC_M + 6, P.CLIC_M + 28, 700, 1340]], [P.CLIC_M]],
];
type Pas = [number, number, number, number, number];

const Film: React.FC = () => {
  const t = useI(), O = J.oui, R = J.retour, plonge = va(t, PLONGE - 3, 0.72), avant = t < OUVRE, sortie = borne((t - OUVRE + 1) / 4), RZ = P.RB * ZR;
  const g = forme(t, GRANDE, GEOS), g2 = forme(t, forme(t, geo(XZ - RZ, YZ - RZ, 2 * RZ, 2 * RZ, RZ), [[OUVRE - 2, P.GA, 0.8]]), GEOS2);
  const arc = t < O + 60 ? borne((t - R - 6) / 8) * (1 - borne((t - J.calcul) / 8)) : borne((t - J.barre2 - 5) / 7), arc2 = borne((t - J.barre3 - 5) / 7) * (1 - borne((t - J.fiche) / 7)), om = 1 - borne((t - J.logo - 6) / 6), LE = mesure("Fournisseurs couverts", CE, 550, -0.035) + CE * 2.95;
  const gris = borne((t - J.crois - 2) / 6) * (1 - borne((t - R - 1) / 7)), rond2 = arrive(t, J.barre2 + 9, 11);
  /* la phrase tient à sa carte : elle monte et descend avec elle */
  const y1 = g.y - UNE, y2 = g2.y - UNE;
  const rq = arrive(t, R + 12, 11) * (1 - borne((t - O) / 5));
  /* le rond d'Omega : il guide d'un plan à l'autre, à cheval sur le bord gauche de la carte */
  const guide = (): [number, number, number] | null => {
    if (t < P.ZOOM_A + 6) return null; const Z = P.GZ, B = P.GV.x - 3, y = (k: number) => Z.y + (44 * (k - 0.5) + 44) * P.SG, K: Pas[] = [
      ...P.ATTEND.map(([k, d], n) => [d - 6, n ? 0.45 : 0.6, B, y(k), 17] as Pas), [J.barre3 - 1, 0.85, X3, Y3, P.RB], [J.fiche - 2, 0.65, ...P.ETINCELLE, 15], [P.ZOOM_F, 0.7, B, P.yLigne(1), 21], ...[2, 3].map((k) => [P.LIGNE_F(k) - 4, 0.4, B, P.yLigne(k), 21] as Pas), [P.LIGNE_F(4) - 1, 0.5, B, P.yLigne(4), 21], [J.trois - 2, 0.7, P.GL(2).x + 46, P.GL(2).y + 62, 0]];
    return K.reduce<[number, number, number]>((a, [de, d, x, yy, r]) => { const p = va(t, de, d); return [lie(a[0], x, p), lie(a[1], yy, p), lie(a[2], r, p)]; }, [B, y(1), 17 * arrive(t, P.ZOOM_A + 6, 9)]);
  }, G = guide(), logo = t >= J.logo + 6, xl = MX - (MX - P.XM) * va(t, J.logo + 8, 0.85), ol = borne((t - J.logo - 3) / 4);
  const etiquette = (k: number, de: number, texte: string) => { const [x, y] = P.surLegende(k); return <P.Etiquette key={k} t={t} de={de} a={J.reserve - 8} x={x} y={y} c={CE} l={LE} texte={texte} />; };
  return <PlanI de={0} a={J.fin}><div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA }}>{/* un fond qui ne change jamais de taille : sans lui, un objet qui entre hors cadre fait tressauter tous les textes */}<i style={{ position: "absolute", left: -400, top: -300, width: 1520, height: 1880, background: "rgba(255,255,255,.004)" }} />
    {(avant || sortie < 1) && t < J.barre3 && <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, opacity: 1 - sortie }}>
      <Repondeur t={t} />{t > J.barre2 && (() => { const s = forme(t, P.DEDANS(P.GB2), [[J.barre2 + 2, P.GR(0, P.GB2), 0.8]]); return <div style={{ opacity: 1 - borne((t - OUVRE + 5) / 4) }}><Carte g={s}><P.Demande t={t} k={0} g={s} de={J.barre2 + 14} /></Carte></div>; })()}<Carte g={g} arc={arc} teinte={[PERLE, gris]} ombre={1 - gris} coin={gris > 0 ? lie(g.r, 14, gris) : undefined}><Envoi t={t} /><Releve t={t} /><Tableur t={t} /><Crois t={t} /><P.Question t={t} /><P.Tresorerie t={t} /><P.Barre t={t} g={P.GB2} de={J.barre2} a={PLONGE} texte={P.QUESTION2} tape={J.barre2 + 15} duree={24} />{avant && <P.Bouton x={lie(X2, XZ, plonge)} y={lie(Y2, YZ, plonge)} r={P.RB * rond2 * lie(1, ZR, plonge)} t={t} k={J.clic2} />}</Carte>
      <P.Bouton x={X1} y={Y1} r={P.RB * rq} t={t} k={O - 5} /></div>}
    <P.Oui t={t} y={YO - UNE} />
    {P.COUVERTS.map((e) => etiquette(...e))}
    <P.Etiquette t={t} de={J.reserve + 22} a={J.barre2 - 4} x={MX - 92} y={P.GRES.y + 326} c={31} texte="Intacte" />
    {!avant && t < J.logo + 13 && <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, isolation: "isolate" }}>
      {t > J.barre3 && [0, 1].map((k) => { const D = P.DEDANS(P.GB3), s = forme(t, D, [[J.barre3 + 1 + k * 2, P.GR(k, P.GB3), 0.8], [J.fiche - 2, D, 0.6], [J.trois + 2 + (1 - k) * 2, P.GL(k), 0.85], [J.logo - 2, k ? LOGO : POINT, k ? 0.65 : 0.55]]); return t > J.fiche + 12 && t < J.trois ? null : <div key={k} style={{ position: "absolute", left: 0, top: 0, zIndex: k === 1 && t > J.logo - 3 ? 1 : undefined }}><Carte g={s} ombre={om}><P.Demande t={t} k={k} g={s} de={t > J.trois ? J.trois + 15 - 3 * k : J.barre3 + 11 + 3 * k} />{k === 1 && ol > 0 && <i style={{ position: "absolute", inset: 0, background: ORANGE, opacity: ol }} />}</Carte></div>; })}
      <Carte g={g2} arc={arc2} ombre={om} teinte={[ORANGE, 1 - borne((t - OUVRE - 2) / 5)]}><P.Accord t={t} /><P.Barre t={t} g={P.GB3} de={J.barre3} a={J.clic3} texte={P.QUESTION3} tape={J.barre3 + 16} duree={18} /><P.Fiche t={t} />{t > J.trois && !logo && <P.Demande t={t} k={2} g={g2} de={J.trois + 9} />}</Carte></div>}
    {!avant && t < OUVRE + 6 && <P.Bouton x={XZ} y={YZ} r={RZ} t={-9} k={0} o={1 - borne((t - OUVRE) / 5)} />}
    {G && G[2] > 0.5 && <P.Bouton x={G[0]} y={G[1]} r={G[2]} t={t} k={J.clic3} />}
    {t > J.logo + 15 && <Carte g={forme(t, geo(MX - 70, 640, 140, 30, 15), [[J.logo + 14, P.GM, 0.85]])} arc={1 - borne((t - P.CLIC_M) / 5)} bord={t > P.CLIC_M + 8 ? "transparent" : undefined}><P.Final t={t} /></Carte>}
    {t > J.logo + 8 && <P.Bouton x={xl} y={P.YM} r={P.RM} t={-9} k={0} />}<P.Marque t={t} /><P.Adresse t={t} />
    {t < J.oui + 14 && <Ligne y={y1} de={1} a={O - 2} cases={[[["Lundi,", 1], ["Mardi,", J.releve], ["Mercredi,", J.tableur], ["Jeudi,", J.crois + 3, undefined, false, 12], ["Mercredi,", R + 2, undefined, false, 9], ["Mardi,", R + 8], ["Lundi,", R + 14]], [["8 h 42.", 5], ["quelqu’un", J.message + 5, undefined, false, 11], ["il répond.", J.crois + 5, undefined, false, 14], ["", R + 2, undefined, false, 9], ["la même question", R + 15]], [["", 0], ["s’arrête.", J.message + 7, undefined, false, 9], ["cherche.", J.releve + 3, undefined, false, 9], ["additionne.", J.tableur + 3, undefined, false, 9], ["", J.crois + 3, undefined, false, 12], ["à Omega.", R + 19]]]} />}
    {t > J.calcul && <><Ligne y={t < J.reserve ? YO - UNE : y1} de={J.calcul + 8} a={J.barre2 - 7} cases={P.REPONSE} /><Ligne y={YO - DEUX[0]} de={J.loyers + 3} a={J.reserve - 10} cases={P.REPONSE_1} /><Ligne y={YO - DEUX[1]} de={J.loyers + 6} a={J.reserve - 9} cases={P.REPONSE_2} /></>}
    <Ligne y={y1} de={J.barre2 + 4} a={OUVRE - 7} cases={[[["Demandez encore.", J.barre2 + 4]]]} />
    <Ligne y={y2} de={OUVRE + 2} a={J.trois - 8} cases={[[["Trois.", OUVRE + 2], ["Et encore.", J.barre3 + 3, undefined, false, 11], ["Le 26.", J.fiche + 3, undefined, false, 10]], [["Les voici.", OUVRE + 8], ["", J.barre3 + 3, undefined, false, 11], ["C’est planifié.", J.fiche + 8]]]} />
    <Ligne y={YO - UNE} de={J.trois + 2} a={J.logo - 3} cases={[[["On est toujours", J.trois + 2], ["Et personne", J.arrete + 3, undefined, false, 11]], [["lundi.", J.trois + 8, ORANGE], ["ne s’est arrêté.", J.arrete + 6, undefined, false, 14]]]} />
    {CURSEURS.map(([de, a, K, C], n) => { if (t < de || t > a) return null; const m = main(t, K), v = P.vueT(t), c = Math.max(0, ...C.map((k) => clic(t, k))); return <Curseur key={n} x={n === 2 ? v.x + m.x * v.s : m.x} y={n === 2 ? v.y + m.y * v.s : m.y} k={0.72 - 0.07 * c} />; })}
    {t > J.barre2 + 24 && t < OUVRE + 16 && (() => { const m = main(t, [[0, 0, 800, 740], [J.barre2 + 25, PLONGE + 1, X2 + 7, Y2 + 8]]), s = main(t, [[0, 0, XZ + 7 * ZR, YZ + 8 * ZR], [OUVRE, OUVRE + 15, 700, 1340]]), X = avant ? lie(m.x, XZ + (m.x - X2) * ZR, plonge) : s.x, Y = avant ? lie(m.y, YZ + (m.y - Y2) * ZR, plonge) : s.y; return <Curseur x={X} y={Y} k={lie(0.72, 1, plonge) - 0.1 * clic(t, J.clic2)} />; })()}
  </div></PlanI>;
};
export const Demandez3V: React.FC = () => { const pret = usePolice(); return <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />{pret && <Film />}</AbsoluteFill></Depart.Provider></Clair.Provider>; };
