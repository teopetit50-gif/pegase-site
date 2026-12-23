import React from "react";
import { Img, staticFile } from "remotion";
import { BOITES, centre, surScene } from "../../kit/omega";
import { Curseur } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { clic, entre, glisse, main, monte, vient, voyage, Vue } from "../travail/base";
import { borne, Cadre, Coche, entreZones, Zone } from "./base";
import { Gauche, H, Heure, Ligne, ligne, trajet } from "./heure";
import { Pose } from "./papier";
import { case_, EP } from "./pile";
import { F } from "./temps";

/* ── LE TRAVAIL D'UNE FACTURE. La fenêtre est celle de la page d'accueil. Elle se referme sur ce qui compte. ── */
const b = BOITES["facture-0"], x = BOITES["dumas-extrait"], l4 = BOITES["dumas-l4"], l6 = BOITES["dumas-l6"];
const ENTIERE: Zone = [0, 0, b.l, b.h], EXTRAIT: Zone = [x.x + 1.7, x.y + 2.3, x.x + x.l - 1.7, x.y + x.h - 1.7], LIGNES: Zone = [l4.x, l4.y, l4.x + 300, l6.y + l6.h];
/** Les champs lus sur la facture : numéro, place et largeur, à la taille exacte des photos. */
const VALEURS = [[1, 695, 212, 98], [2, 727, 238, 66], [4, 725, 290, 68]] as const;
/** La vue qui pose le centre d'une zone en (X, Y). */
const vue = (z: Zone, s: number, X: number, Y: number): Vue => ({ s, x: X - ((z[0] + z[2]) / 2) * s, y: Y - ((z[1] + z[3]) / 2) * s });
export const PRES_C = [922, 360] as const, PRES_S = (x.h * 1.74) / 540;
const LARGE: Vue = { s: 1.09, x: 182, y: 130 }, PRES = vue(EXTRAIT, 1.74, ...PRES_C), BAS = vue(LIGNES, 2.05, 896, 360);
/** Un papier entre dans la fenêtre, ses champs s'écrivent, deux étapes se cochent, puis l'extrait seul s'approche et retourne à sa place dans la pile. */
export const A = F.lit, ENTRE = A + 26, LU = [A + 53, A + 59, A + 65], UNE = A + 73, DEUX = F.trouve + 30;
export const Lecture: React.FC = () => {
  const t = useI(), VERS = F.compare, S = F.suivante; if (t < A || t > S + 10) return null;
  const p = glisse(t, ENTRE), zoom = 1 + 0.3 * entre(t, ENTRE + 8), but0 = surScene(LARGE, x.x + x.l / 2, x.y + x.h / 2), but = [but0[0], LARGE.y + (but0[1] - LARGE.y) * zoom], dans = t >= ENTRE + 15.5, vu = borne((t - ENTRE - 8) / 3.4), g = glisse(t, VERS), r = glisse(t, S), s = 1.74 * Math.pow((EP * 540) / (x.h * 1.74), r);
  const v = r > 0 ? vue(EXTRAIT, s, PRES_C[0] + (case_(0)[0] - PRES_C[0]) * r, PRES_C[1] + (case_(0)[1] - PRES_C[1]) * r) : voyage(g, LARGE, PRES), z = entreZones(borne(g * 1.04), ENTIERE, EXTRAIT);
  return <>
    {vu > 0 && <div style={{ position: "absolute", inset: 0, opacity: vu, transformOrigin: `${but0[0]}px ${LARGE.y}px`, transform: `scale(${zoom})` }}>
      <Cadre nom="dumas-0" v={v} z={z} etats={[["dumas-lit", dans], ["dumas-1", t > UNE], ["facture-0", t > DEUX]]}>
        {t <= DEUX && LU.map((d, k) => { const [n, vx, vy, l] = VALEURS[k]; return t > d ? <Img key={d} src={staticFile(`ecrans/dumas-v${n}.webp`)} style={{ position: "absolute", left: vx, top: vy, width: l, height: 19, opacity: borne((t - d) / 2) }} /> : null; })}
        <Coche de={UNE} x={33} y={73} /><Coche de={DEUX} x={33} y={124} />
      </Cadre></div>}
    <Pose p="dumas" x={640 + (but[0] - 640) * p} y={398 + (but[1] - 398) * p + 3 * vient(t, A + 1)} s={Math.pow(0.68, p)} o={dans ? 0 : 1} />
    <Gauche de={VERS + 12} a={S - 3} un={["Il", "compare"]} deux={["les", "montants."]} />
  </>;
};

/* ── LE MATIN : la fenêtre s'est arrêtée au contrôle. Elle attend, vous dites oui, le reste se fait. ── */
const M1 = [H, "Rien", "n’est", "parti."], M2 = [H, "Tout", "attend", "votre", "accord."], M3 = [H, "Vous", "dites", "oui."];
export const CLIC = F.oui + 36, FAIT = [F.suit + 27, F.suit + 46, F.suit + 65];
export const Matin: React.FC = () => {
  const t = useI(), D = F.parti, Z = F.soir; if (t < D || t >= Z) return null;
  const g = glisse(t, F.suit), v = voyage(g, LARGE, BAS), z = entreZones(borne(g * 1.04), ENTIERE, LIGNES), arr = 2.75 * vient(t, F.accord + 1);
  const bt = BOITES["facture-bouton"], c = centre("facture-bouton"), [bx, by] = surScene(LARGE, c[0] + 40, c[1] + 5), m = main(t, [[0, 0, 1150, 790], [F.oui + 6, CLIC - 6, bx, by], [CLIC + 9, CLIC + 30, 1190, 790]]);
  const h = trajet(t, [[0, ligne(M1, 66, 360).heure], [F.accord - 7, ligne(M2, 46, 76).heure], [F.oui - 3, ligne(M3, 46, 76).heure], [F.suit, { x: 84 + 50, y: 256, k: 46 / 66 }]]), pas = (de: number) => glisse(de + (t - de) * 2, de);
  return <PlanI de={D} a={Z}><Recul s={1} dy={0.6 * vient(t, D) + monte(t, Z)}>
    {t > F.accord && <div style={{ position: "absolute", inset: 0, transform: `translateY(${arr}px)` }}><Cadre nom="facture-0" v={v} z={z} etats={[["facture-1", t > CLIC + 3], ["facture-2", t > FAIT[0]], ["facture-3", t > FAIT[1]], ["facture-4", t > FAIT[2]]]}>
      <Coche de={CLIC + 3} x={50} y={175} />{FAIT.map((d, k) => <Coche key={d} de={d} x={33} y={357 + 51 * k} />)}
      <i style={{ position: "absolute", left: bt.x, top: bt.y, width: bt.l, height: bt.h, borderRadius: 6, background: "#000", opacity: 0.22 * clic(t, CLIC) }} />
    </Cadre></div>}
    <Ligne de={D + 2} a={F.accord - 10} mots={M1} c={66} y={360} /><Ligne de={F.accord + 7} a={F.oui - 6} mots={M2} /><Ligne de={F.oui + 7} a={F.suit - 3} mots={M3} /><Gauche de={F.suit + 12} a={Z + 20} un={["Le", "reste"]} deux={["suit."]} />
    <Heure v={h} q={30 + pas(F.oui - 1) + pas(F.oui + 8)} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, CLIC)} />}
  </Recul></PlanI>;
};

/* ── « Ce soir, à 22 h, il recommence. » : la même heure qu'au premier plan, et le même passage de 21 h à 22 h ── */
const S1 = ["Ce", "soir,", "à", H, ",", "il", "recommence."];
export const Soir: React.FC = () => {
  const t = useI(), D = F.soir, Z = F.erp; if (t < D || t >= Z) return null;
  return <PlanI de={D} a={Z}><Recul s={1} dy={0.6 * vient(t, D) + monte(t, Z)}><Ligne de={D + 1} a={Z + 20} mots={S1} c={66} y={360} /><Heure v={ligne(S1, 66, 360).heure} q={21 + glisse(D + 24 + (t - D - 24) * 2, D + 24)} de={D + 7} /></Recul></PlanI>;
};
