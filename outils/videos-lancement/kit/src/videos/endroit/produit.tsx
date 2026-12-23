import React from "react";
import { BOITES, Fenetre, surScene, Vue } from "../../kit/omega";
import { borne, Curseur } from "../extrait/base";
import { onde } from "../film/final";
import { PlanI, Recul, useI } from "../film/pieces";
import { piste } from "../film/suit";
import { clic, Deux, entre, fuit, glisse, main, monte, vient, voyage } from "../travail/base";
import { F, Haut } from "./base";

/* ── La même fenêtre : une société, une autre, puis les trois ensemble ── */
const GROUPE = { s: 0.8, x: 208, y: 128 }, GAUCHE = 184;
export const Groupe: React.FC = () => {
  const t = useI(), A = F.groupe, Z = F.reponse; if (t < A || t >= Z) return null;
  const C1 = A + 58, C2 = A + 112, p = piste(t - C2 - 3, [[0, -36], [3, -20], [6, 0], [9, 20], [12, 38], [15, 55], [19, 75], [23, 94], [27, 112], [33, 138]]), g = BOITES["groupe-tous"], f = (k: number) => `linear-gradient(${k}deg,#000 ${p - 9}%,transparent ${p + 11}%)`;
  const cache = p > 116 ? undefined : `${f(226)} ${GAUCHE}px 44px/${g.l - GAUCHE}px ${g.h - 44}px no-repeat,${f(192)} 0 0/${GAUCHE}px ${g.h}px no-repeat,${f(226)} ${GAUCHE}px 0/${g.l - GAUCHE}px 44px no-repeat`;
  const N = (nom: string, d: number): [number, number] => surScene(GROUPE, BOITES[nom].x + d, BOITES[nom].y + BOITES[nom].h / 2 + 3), m = main(t, [[0, 0, 120, 800], [A + 30, A + 54, ...N("groupe-n-alpes", 128)], [C1 + 26, C2 - 5, ...N("groupe-n-holding", 128)], [C2 + 9, C2 + 32, 90, 800]]);
  return <PlanI de={A} a={Z}><Recul s={1 + 0.4 * entre(t, A)} dy={monte(t, Z)}>
    <Fenetre nom="groupe-laurent" {...GROUPE} etats={[["groupe-alpes", borne((t - C1 - 2) / 1.6)]]}>
      {p > -8 && <div style={{ position: "absolute", left: 0, top: 0, width: g.l, height: g.h, WebkitMask: cache }}><Vue nom="groupe-tous" /></div>}
      {p > -36 && p < 138 && <><i style={{ position: "absolute", left: GAUCHE, top: 1, width: g.l - GAUCHE - 1, height: g.h - 2, borderRadius: "0 11px 11px 0", background: onde(226, p) }} /><i style={{ position: "absolute", left: 1, top: 1, width: GAUCHE - 1, height: g.h - 2, borderRadius: "11px 0 0 11px", background: onde(192, p, 0.74) }} /></>}
    </Fenetre>
    <Haut de={A + 4} a={C1 - 2} mots={["Maison", "Laurent", "est"]} cle="ici." q={10} />
    <Haut de={C1 + 5} a={C2 - 2} mots={["Alpes", "Distribution"]} cle="aussi." q={7} />
    <Haut de={C2 + 8} a={Z + 20} mots={["Vos", "trois", "sociétés", "sont"]} cle="ensemble." q={13} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * (clic(t, C1) + clic(t, C2))} />}</Recul></PlanI>;
};

/* ── La même question qu'au début, et la réponse : 68 400 €, avec la part de chaque société. Deux repos : la fenêtre entière, puis la colonne du total ── */
const LOIN = { s: 1.26, x: 640 - 401 * 1.26, y: 128 }, PRES = { s: 1.8, x: 606, y: -95.4 }, BORD = 339.4;
export const Reponse: React.FC = () => {
  const t = useI(), A = F.reponse, Z = F.personne; if (t < A || t >= Z) return null;
  const C = A + 96, q = glisse(t, C), v = voyage(q, LOIN, PRES), x = v.x + BORD * v.s;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${vient(t, A)}px)` }}>
    <Fenetre nom="mois" {...v} ombre={1 - q} />
    {q > 0 && <><i style={{ position: "absolute", left: x, top: -400, width: 2400, height: 1520, background: "#fff", opacity: q }} /><i style={{ position: "absolute", left: -600, top: -400, width: 600 + v.x + 2, height: 1520, background: "#fff", opacity: q }} /></>}
    <Haut de={A + 5} a={C - 1} mots={["Combien", "doit-on", "payer"]} cle="ce mois-ci ?" q={12} /></div>
    <Deux de={C + 16} a={Z + 20} x={92} y={290} t={61} un="La réponse" deux="est déjà là." retard={6} />
  </Recul></PlanI>;
};
