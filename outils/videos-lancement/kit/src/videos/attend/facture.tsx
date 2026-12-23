import React from "react";
import { BOITES, Morceau, surScene, Vue } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { arrive, borne } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { TITRE } from "../extrait/Extrait";
import { clic, entre, fuit, glisse, main, monte, vient, Vue as Camera, voyage } from "../travail/base";
import { Adam, COCHE1, COCHE2, Couleur, EXTRAIT, F, GRISE, Ligne, REPRISE } from "./base";

/* La fenêtre est celle de la page d'accueil (outils/ecrans.cjs, « attend » et « facture »). Tous les états ont le même cadre : on passe de l'un à l'autre sur place. */
const VUE: Camera = { s: 1.06, x: 194.8, y: 142 }, L = 840, PLIE = BOITES["attend-0"].h, OUVERT = BOITES["facture-0"].h, HAUT = BOITES["attend-pli"].y, BAS = HAUT + BOITES["attend-pli"].h, Y_TITRE = 84, C_TITRE = 45;
/** La feuille blanche derrière la photo : filet et ombre de `Fenetre`, à hauteur variable. */
const Feuille: React.FC<{ h: number; o?: number }> = ({ h, o = 1 }) => <div style={{ opacity: o }}><Ombre l={L} h={h} dy={40} flou={80} retrait={36} c="48,38,28" o={0.3} /><svg width={L} height={OUVERT} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-0.5} y={-0.5} width={L + 1} height={h + 1} rx={11.5} fill="#fff" stroke="rgba(20,18,16,.09)" /></svg></div>;
const Pose: React.FC<{ v: Camera; children: React.ReactNode }> = ({ v, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: L, height: OUVERT, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>{children}</div>;
/** La coche qui se pose : elle grandit en sept images, puis la photo suivante la remplace. */
const Coche: React.FC<{ en: string; de: number }> = ({ en, de }) => { const t = useI(); return t > de && t < de + 12 ? <Morceau nom="facture-case" en={en} o={borne((t - de) / 2)} k={0.5 + 0.5 * arrive(t, de, 7)} /> : null; };

/* ── 1, 2, 3 : il lit, il retrouve, il compare. Même cadre du début à la fin ; l'étape 3 s'ouvre et l'extrait arrive ── */
export const Travaille: React.FC = () => {
  const t = useI(), Z = F.arrete; if (t >= Z) return null;
  const e = arrive(t, EXTRAIT, 13), d = (OUVERT - PLIE) * (1 - e), x = arrive(t, EXTRAIT + 5, 15);
  return <PlanI de={0} a={Z}><Recul s={fuit(t, Z)}><Recul s={1} dy={vient(t, 0)}><Pose v={VUE}>
    <Feuille h={OUVERT - (t < EXTRAIT ? OUVERT - PLIE : d)} />
    {t < EXTRAIT ? <><Vue nom={t >= COCHE2 + 2 ? "attend-2" : t >= COCHE1 + 2 ? "attend-1" : "attend-0"} style={{ clipPath: "none" }} /><Coche en="attend-c1" de={COCHE1} /><Coche en="attend-c2" de={COCHE2} /></> : <>
      <Vue nom="attend-2b" style={{ clipPath: `inset(0 0 ${OUVERT - BAS + d}px 0)` }} />
      <Vue nom="attend-2b" style={{ clipPath: `inset(${BAS}px 0 0 0)`, transform: `translateY(${-d}px)` }} />
      <Vue nom="attend-extrait" o={borne((t - EXTRAIT - 5) / 2)} style={{ clipPath: "none", transform: `translateY(${(1 - x) * 46}px)` }} /></>}
  </Pose></Recul>
    <Ligne y={Y_TITRE} c={C_TITRE} fin={F.retrouve} mots={[["Il", 3], ["lit", 6], ["la", 9], ["facture.", 11.5]]} />
    <Ligne y={Y_TITRE} c={C_TITRE} fin={F.compare} mots={[["Il", F.retrouve + 1], ["retrouve", F.retrouve + 3.5], ["la", F.retrouve + 7.5], ["commande.", F.retrouve + 9.5]]} />
    <Ligne y={Y_TITRE} c={C_TITRE} mots={[["Il", F.compare + 1], ["compare", F.compare + 3.5], ["les", F.compare + 7], ["montants.", F.compare + 9]]} />
  </Recul></PlanI>;
};

/* ── 5 : le bouton, seul. Quatre secondes. Seule l'heure change, d'un coup ── */
const BOUTON = BOITES["attend-bouton-0"], S_BOUTON = 3.1, GROS: Camera = { s: S_BOUTON, x: 640 - (BOUTON.x + BOUTON.l / 2) * S_BOUTON, y: 352 - (BOUTON.y + BOUTON.h / 2) * S_BOUTON };
const Heure: React.FC<{ v: string; o: number }> = ({ v, o }) => <div style={{ position: "absolute", left: 0, width: 1280, top: 462, textAlign: "center", fontSize: 30, ...TITRE, fontWeight: 450, letterSpacing: "-.03em", lineHeight: "40px", color: GRISE, opacity: o, fontVariantNumeric: "tabular-nums" }}>{v}</div>;
const HEURES = ["9 h 12", "11 h 40", "14 h 05"];
export const Attente: React.FC = () => {
  const t = useI(), A = F.bouton, Z = F.panne; if (t < A || t >= Z) return null; const o = borne((t - A + 0.5) / 4) * (1 - borne((t - Z + 4) / 4));
  return <PlanI de={A} a={Z}><Pose v={GROS}><Morceau nom="attend-bouton-0" o={o} /></Pose><Heure v={HEURES[Math.min(2, Math.max(0, Math.floor((t - A - 4) / 40)))]} o={o} /></PlanI>;
};

/* ── 8, 9, 10 : une seule prise. La fenêtre entière, l'extrait, le bouton, le clic, puis la fenêtre entière ── */
const RANG = (k: number) => BOITES["attend-l" + k], S_EXTRAIT = 1.86, LU: Camera = { s: S_EXTRAIT, x: 640 - 670 * S_EXTRAIT, y: 360 - 255 * S_EXTRAIT };
export const Accord: React.FC = () => {
  const t = useI(), A = F.lire, B = F.confirme, C = F.reprend, Z = F.compta; if (t < A || t >= Z) return null;
  const Z1 = A + 50, LIT = A + 71, PAS = 7, CLIC = B + 36, p1 = glisse(t, Z1), p2 = glisse(t, B), p3 = glisse(t, C - 2);
  const v = p3 > 0 ? voyage(p3, GROS, VUE) : p2 > 0 ? voyage(p2, LU, GROS) : voyage(p1, VUE, LU);
  const rang = Math.floor((t - LIT) / PAS) + 1, lu = t >= LIT && rang <= 5 && p2 <= 0 ? rang : 0, fait = t >= CLIC + 1.5;
  /* ce qu'on voit autour du bouton : la fenêtre entière, ou l'extrait seul, ou rien */
  const fenetre = p3 > 0 ? borne((p3 - 0.3) / 0.5) : 1 - borne((p1 - 0.08) / 0.5), extrait = p3 > 0 ? 0 : p1 > 0 ? 1 - borne((p2 - 0.05) / 0.5) : 0, bouton = p3 > 0 ? p3 < 1 : p2 > 0;
  const etat = t < REPRISE + 2 ? 1 : t < REPRISE + 10 ? 2 : t < REPRISE + 18 ? 3 : 4;
  const lig = (k: number): [number, number] => surScene(LU, RANG(k).x + 118, RANG(k).y + 6), arr = surScene(VUE, 640, 250), bt: [number, number] = [640 + 118, 352 + 34];
  const K: [number, number, number, number][] = [[0, 0, 1130, 770], [A + 24, A + 46, arr[0], arr[1]], [Z1 + 1, LIT - 1, ...lig(1)]];
  for (let k = 2; k <= 5; k++) K.push([LIT + PAS * (k - 1) - 3, LIT + PAS * (k - 1) + 2, ...lig(k)]);
  K.push([B + 1, B + 24, ...bt], [CLIC + 14, CLIC + 31, 1010, 790]);
  const m = main(t, K), presse = clic(t, CLIC);
  return <PlanI de={A} a={Z}><Recul s={p3 > 0 ? 1 : 1 + 0.34 * entre(t, A)} dy={monte(t, Z)}>
    <Pose v={v}>
      {extrait > 0 && <Vue nom={lu ? "attend-ligne-" + lu : "attend-extrait"} o={extrait} style={{ clipPath: "none" }} />}
      {fenetre > 0 && <div style={{ opacity: fenetre }}><Feuille h={OUVERT} /><Vue nom={p3 > 0 ? "facture-" + etat : "facture-0"} style={{ clipPath: "none" }} />{p3 > 0 && [4, 5, 6].map((k, i) => <Coche key={k} en={"facture-c" + k} de={REPRISE + 8 * i} />)}</div>}
      {bouton && <Morceau nom={fait ? "attend-bouton-1" : "attend-bouton-0"} k={1 - 0.035 * presse} o={p3 > 0 ? 1 - borne((p3 - 0.86) / 0.14) : borne(p2 / 0.02)} />}
    </Pose>
    <Ligne y={Y_TITRE} c={C_TITRE} fin={Z1} mots={[[<Couleur key="a">Adam</Couleur>, A + 1], ["lit", A + 4], ["d’abord.", A + 6.5]]} />
    <Ligne y={210} c={56} fin={C - 1} mots={[["Il", B + 15], ["confirme.", B + 18.5]]} />
    <Heure v="14 h 06" o={borne((t - B - 18) / 5) * (1 - borne((t - C + 6) / 5))} />
    <Ligne y={Y_TITRE} c={C_TITRE} mots={[["Omega", C + 14], ["reprend.", C + 17.5]]} />
  </Recul>{t > A + 22 && m.y < 785 && <Adam x={m.x} y={m.y} k={1 - 0.08 * presse} />}</PlanI>;
};
