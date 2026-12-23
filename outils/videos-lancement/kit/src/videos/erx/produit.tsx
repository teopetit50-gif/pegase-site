import React from "react";
import { BOITES, centre, Morceau, surScene } from "../../kit/omega";
import { Curseur } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, PlanI, Recul, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { clic, Deux, entre, fuit, glisse, main, monte, vient, voyage, Vue } from "../travail/base";
import { arrive, borne, Cadre, entreZones, F, Haut, Zone } from "./base";
import { Pose } from "./papier";

/* ── La même facture, dans Omega. La fenêtre est celle de la page d'accueil. Elle se referme sur ce qui compte, puis se rouvre. ── */
const b = BOITES["facture-0"], x = BOITES["dumas-extrait"], l4 = BOITES["dumas-l4"], l6 = BOITES["dumas-l6"];
const ENTIERE: Zone = [0, 0, b.l, b.h], EXTRAIT: Zone = [x.x, x.y, x.x + x.l, x.y + x.h], LIGNES: Zone = [l4.x, l4.y, l4.x + 300, l6.y + l6.h];
/** La vue qui pose le centre d'une zone en (X, Y). */
const vue = (z: Zone, s: number, X: number, Y: number): Vue => ({ s, x: X - ((z[0] + z[2]) / 2) * s, y: Y - ((z[1] + z[3]) / 2) * s });
const LARGE: Vue = { s: 1.09, x: 182, y: 130 }, PRES = vue(EXTRAIT, 1.74, 922, 360), BAS = vue(LIGNES, 2.05, 896, 360);
const A = F.meme, ENTRE = A + 58, LU = [A + 86, A + 93, A + 100], UNE = A + 110, DEUX = A + 150, VERS = A + 184, RETOUR = A + 246, C = A + 300, SUITE = A + 334, FAIT = [A + 362, A + 406, A + 450];
export const Facture: React.FC = () => {
  const t = useI(), Z = F.paie; if (t < A || t >= Z) return null;
  const p = glisse(t, ENTRE), but = surScene(LARGE, x.x + x.l / 2, x.y + x.h / 2), dans = borne((t - ENTRE - 15) / 4), vu = borne((t - ENTRE - 8) / 3.4);
  const g1 = glisse(t, VERS), g2 = glisse(t, RETOUR), g3 = glisse(t, SUITE), v = t < RETOUR ? voyage(g1, LARGE, PRES) : t < SUITE ? voyage(g2, PRES, LARGE) : voyage(g3, LARGE, BAS), z = t < RETOUR ? entreZones(g1, ENTIERE, EXTRAIT) : t < SUITE ? entreZones(g2, EXTRAIT, ENTIERE) : entreZones(g3, ENTIERE, LIGNES);
  const net = (d: number) => borne((t - d) / 1.2), coches: [number, string][] = [[UNE, "dumas-c1"], [DEUX, "dumas-c2"], [C + 3, "dumas-c3"], ...FAIT.map((d, k) => [d, `dumas-c${k + 4}`] as [number, string])];
  const bt = BOITES["facture-bouton"], c = centre("facture-bouton"), [bx, by] = surScene(LARGE, c[0] + 40, c[1] + 5), m = main(t, [[0, 0, 1150, 790], [RETOUR + 20, RETOUR + 48, bx, by], [C + 10, C + 34, 1190, 790]]);
  return <PlanI de={A} a={Z}><Recul s={1} dy={monte(t, Z)}>
    {vu > 0 && <div style={{ position: "absolute", inset: 0, opacity: vu, transformOrigin: `${but[0]}px ${but[1]}px`, transform: `scale(${1 + 0.34 * entre(t, ENTRE + 8)})` }}>
      <Cadre nom="dumas-0" v={v} z={z} etats={[["dumas-lit", dans], ["dumas-1", net(UNE)], ["facture-0", net(DEUX)], ["facture-1", net(C + 3)], ["facture-2", net(FAIT[0])], ["facture-3", net(FAIT[1])], ["facture-4", net(FAIT[2])]]}>
        {t < DEUX + 2 && LU.map((d, k) => <Morceau key={d} nom={`dumas-v${[1, 2, 4][k]}`} o={borne((t - d) / 2)} />)}
        <i style={{ position: "absolute", left: bt.x, top: bt.y, width: bt.l, height: bt.h, borderRadius: 6, background: "#000", opacity: 0.22 * clic(t, C) }} />
        {coches.map(([d, en]) => t > d && t < d + 14 ? <Morceau key={en} nom="facture-case" en={en} o={borne((t - d) / 2)} k={0.5 + 0.5 * arrive(t, d, 7)} ox="50% 54%" /> : null)}
      </Cadre></div>}
    <Pose p="dumas" x={640 + (but[0] - 640) * p} y={398 + (but[1] - 398) * p + 3 * vient(t, A + 1)} s={Math.pow(0.6, p)} o={1 - dans} />
    <Haut de={A + 4} a={ENTRE - 1} mots={[["La", 0], ["même", 2.6], ["facture", 6], ["arrive.", 10]]} /><Haut de={ENTRE + 18} a={A + 128} mots={[["Omega", 0], ["la", 4], ["lit.", 6.6]]} /><Haut de={A + 134} a={VERS - 1} mots={[["Il", 0], ["retrouve", 2.6], ["la", 7], ["commande.", 9.6]]} />
    <Deux de={VERS + 13} a={RETOUR - 1} x={84} y={296} t={57} un="Il compare" deux="les montants." />
    <Haut de={RETOUR + 16} a={SUITE - 1} mots={[["Vous", 0], ["validez", 3.6]]} cle="d’un clic." q={11} />
    <Deux de={SUITE + 13} a={A + 389} x={84} y={296} t={57} un="Il prépare" deux="l’écriture." /><Deux de={A + 393} a={A + 433} x={84} y={296} t={57} un="Il classe" deux="la pièce." /><Deux de={A + 437} a={Z + 20} x={84} y={296} t={57} un="Il planifie" deux="le paiement." />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, C)} />}
  </Recul></PlanI>;
};

/* ── « Elle sera payée le 12 décembre. » : une ligne seule, puis la fenêtre s'ouvre et elle se range parmi les autres ── */
const e2 = BOITES["echeances-l2"], be = BOITES.echeances, LIGNE: Zone = [0, e2.y, 521, e2.y + e2.h - 0.5], TOUT: Zone = [0, 0, be.l, be.h], SEULE = vue(LIGNE, 2.1, 640, 420), OUVERTE: Vue = { s: 0.93, x: 640 - 420 * 0.93, y: 128 };
export const Paiement: React.FC = () => {
  const t = useI(), D = F.paie, Z = F.clic; if (t < D || t >= Z) return null;
  const O = D + 66, p = glisse(t, O), s = borne((t - O + 1) / 5);
  return <PlanI de={D} a={Z}><Recul s={fuit(t, Z)} dy={vient(t, D)}>
    <Cadre nom="echeances" v={voyage(p, SEULE, OUVERTE)} z={entreZones(p, LIGNE, TOUT)} />
    {s < 1 && <div style={{ position: "absolute", left: 0, width: 1280, top: 218, height: 90, display: "flex", alignItems: "center", justifyContent: "center", gap: 17, fontSize: 62, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-24 * s * s}px)` }}><span style={{ display: "flex", gap: 12.5 }}>{(["Elle", "sera", "payée"] as const).map((w, k) => <M key={w} de={D + 2 + k * 3.6} dy={26}>{w}</M>)}</span><Cle de={D + 15} t={62}>le 12 décembre.</Cle></div>}
    <Haut de={O + 14} a={Z + 20} mots={[["Toutes", 0], ["les", 3.6], ["autres", 6.4], ["aussi.", 10]]} />
  </Recul></PlanI>;
};
