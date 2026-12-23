import React from "react";
import { BOITES, Fenetre, Morceau, Vue } from "../../kit/omega";
import { arrive, borne } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, PlanI, Recul, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { clic, Deux, entre, fuit, glisse, monte, vient, voyage, type Vue as Cadrage } from "../travail/base";
import { F, Haut, Pointeur, surVieux, Tableur, Vieux, VIEUX } from "./pieces";

/* ── Il veut un code. Vous mettez un point. ── */
const V = { s: 1.06, x: 674, y: 60 };
export const Code: React.FC = () => {
  const t = useI(), A = F.code, Z = F.tableur; if (t < A || t >= Z) return null;
  const C1 = A + 44, C2 = A + 114, C3 = A + 142, etat = t < C1 + 2 ? 0 : t < C2 ? 1 : t < C2 + 12 ? 2 : t < C3 + 2 ? 3 : 4, b = surVieux(V, 446, 540), c = surVieux(V, 404, 349);
  return <PlanI de={A} a={Z}><Recul s={1 + 0.42 * entre(t, A)} dy={monte(t, Z)}>
    <div style={{ position: "absolute", left: 0, top: 0, width: VIEUX.l, height: VIEUX.h, transformOrigin: "0 0", transform: `translate(${V.x}px,${V.y}px) scale(${V.s})` }}><Vieux etat={etat} appui={clic(t, C1) + clic(t, C3)} /></div>
    <Deux de={A + 8} a={A + 88} x={84} y={292} t={57} un="Vous enregistrez," deux="il refuse." retard={C1 - A - 8} />
    <Deux de={A + 94} a={Z + 20} x={84} y={292} t={57} un="Il veut un code." deux="Vous mettez un point." retard={C2 - A - 94 + 6} />
    <Pointeur K={[[0, 0, 1190, 800], [A + 20, A + 44, ...b], [C1 + 14, C2 - 3, ...c], [C2 + 13, C3 - 2, ...b], [C3 + 6, C3 + 28, 1200, 800]]} clics={[C1, C2, C3]} />
  </Recul></PlanI>;
};

/* ── Vos vraies règles sont dans un tableur. ── */
export const Feuille: React.FC = () => {
  const t = useI(), A = F.tableur, Z = F.lui; if (t < A || t >= Z) return null; const s = 0.98;
  // On cherche la bonne ligne, comme on le fait vraiment : la sélection descend, puis remonte sur la règle.
  const choix = t < A + 52 ? 0 : t < A + 58 ? 1 : t < A + 63 ? 2 : t < A + 68 ? 3 : t < A + 80 ? 4 : t < A + 85 ? 3 : t < A + 90 ? 2 : 1;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${vient(t, A)}px)` }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1003, height: 571, transformOrigin: "0 0", transform: `translate(${(1280 - 1003 * s) / 2}px,128px) scale(${s})`, borderRadius: 14, boxShadow: "0 0 0 1px rgba(60,40,25,.12), 0 44px 90px -44px rgba(70,45,25,.34)" }}><Tableur choix={choix} /></div>
    <Haut de={A + 5} a={Z + 20} mots={[["Vos", 0], ["vraies", 3], ["règles", 7], ["sont", 11], ["dans", 14]]} cle="un tableur." q={19} />
  </div></Recul></PlanI>;
};

/* ── Et si c'était à lui de changer ? ── */
export const Lui: React.FC = () => { const t = useI(), A = F.lui; return <PlanI de={A} a={F.voici}><Recul s={(1 + 0.42 * entre(t, A)) * fuit(t, F.voici)}>
  <div style={{ position: "absolute", left: 0, width: 1280, top: 300, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontSize: 66, ...TITRE, color: "#111214" }}><span style={{ display: "flex", gap: 13 }}>{["Et", "si", "c’était", "à", "lui"].map((m, k) => <M key={m} de={A + 1 + k * 3.6} dy={26}>{m}</M>)}</span><Cle de={A + 22} t={66}>de changer ?</Cle></div></Recul></PlanI>; };

/**
 * Le gros plan : la fenêtre s'en va dans le blanc, seul le morceau qu'on regarde reste, à sa place exacte et sur la même image.
 * `z` = le morceau, dans la fenêtre. `q` = l'avancée du trajet. `etat` = l'image suivante, son opacité, et les seules cases qu'elle remplace : le reste ne bouge pas d'un niveau.
 */
type Case = { x: number; y: number; l: number; h: number };
type Zone = Case & { r: number };
const GrosPlan: React.FC<{ nom: string; etat: [string, number, Case[]]; v: Cadrage; z: Zone; q: number; children?: React.ReactNode }> = ({ nom, etat, v, z, q, children }) => { const b = BOITES[nom]; return q <= 0 ? null : <>
  <i style={{ position: "absolute", left: -640, top: -360, width: 2560, height: 1440, background: "#fff", opacity: borne((q - 0.02) / 0.6) }} />
  <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
    <i style={{ position: "absolute", left: z.x, top: z.y, width: z.l, height: z.h, borderRadius: z.r, boxShadow: `0 0 0 .7px rgba(20,18,16,${0.13 * q}), 0 26px 50px -26px rgba(48,38,28,${0.26 * q})` }} />
    <div style={{ position: "absolute", inset: 0, clipPath: `inset(${z.y}px ${b.l - z.x - z.l}px ${b.h - z.y - z.h}px ${z.x}px round ${z.r}px)` }}><Vue nom={nom} />{etat[2].map((c, k) => <Vue key={k} nom={etat[0]} o={etat[1]} style={{ clipPath: `inset(${c.y}px ${b.l - c.x - c.l}px ${b.h - c.y - c.h}px ${c.x}px)` }} />)}{children}</div>
  </div></>; };
/** La ligne qu'on regarde : un voile orange très clair. Toujours là, seule sa couleur change : ajouté en route, il ferait trembler le reste d'un niveau. */
const Repere: React.FC<{ x: number; y: number; l: number; h: number; o: number }> = ({ x, y, l, h, o }) => <i style={{ position: "absolute", left: x, top: y, width: l, height: h, borderRadius: 4, background: `rgba(247,115,50,${0.13 * o})` }} />;
const allume = (t: number, a: number, b: number) => borne((t - a) / 3) * (1 - borne((t - b) / 3));

/* ── Une facture arrive. Moins de 5 000 €, c'est pour Adam. ── */
const F_LOIN = { s: 1.09, x: 182, y: 130 }, CARTE: Zone = { x: 521.2, y: 92.2, l: 297.6, h: 327.4, r: 8.4 }, VALIDEUR: Case = { x: 700, y: 314, l: 96, h: 22 }, F_PRES = { s: 1.88, x: 648 - 520 * 1.88, y: 50 - 90 * 1.88 };
export const Facture: React.FC = () => {
  const t = useI(), A = F.facture, Z = F.groupe; if (t < A || t >= Z) return null;
  const q = glisse(t, A + 58), v = voyage(q, F_LOIN, F_PRES), D = A + 109, adam = borne((t - D) / 1.4), etat: [string, number, Case[]] = ["regle-facture-adam", adam, [VALIDEUR]];
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${vient(t, A)}px)` }}>
    <Fenetre nom="regle-facture" {...v} ombre={1 - q} />
    <GrosPlan nom="regle-facture" etat={etat} v={v} z={CARTE} q={q}><Repere x={541} y={261.5} l={258} h={24} o={allume(t, A + 84, D - 2)} /><Repere x={541} y={313} l={258} h={24} o={allume(t, D, Z + 9)} /></GrosPlan>
    <Haut de={A + 5} a={A + 56} mots={[["Une", 0], ["facture", 3.4]]} cle="arrive." q={9} />
    <Deux de={A + 80} a={Z + 20} x={72} y={292} t={57} un={"Moins de 5\u00a0000 €,"} deux="c’est pour Adam." retard={25} />
  </div></Recul></PlanI>;
};

/* ── Chaque société garde ses règles. En décembre, Adam remplace Paul. ── */
const G_LOIN = { s: 0.8, x: 208, y: 128 }, COLONNES: Zone = { x: 549, y: 110, l: 345, h: 352, r: 7 }, G_PRES = { s: 1.78, x: 632 - 549 * 1.78, y: 47 - 110 * 1.78 };
const LIGNE = (k: number) => ({ x: 744, y: 155 + (k - 1) * 44, l: 150, h: 43 });
export const Groupe: React.FC = () => {
  const t = useI(), A = F.groupe, Z = F.sien; if (t < A || t >= Z) return null;
  const q = glisse(t, A + 94), v = voyage(q, G_LOIN, G_PRES), D = A + 148, nom = (k: number) => A + 24 + k * 5, tous = t >= A + 95, etat: [string, number, Case[]] = ["regle-groupe-adam", borne((t - D) / 1.4), [LIGNE(3), LIGNE(7)]];
  return <PlanI de={A} a={Z}><Recul s={1 + 0.4 * entre(t, A)} dy={monte(t, Z)}>
    <Fenetre nom={tous ? "groupe-tous" : "regle-groupe"} {...v} ombre={1 - q}>{!tous && Array.from({ length: 7 }, (_, k) => <React.Fragment key={k}><Morceau nom={`regle-v${k + 1}`} o={borne((t - nom(k)) / 4)} dy={(1 - arrive(t, nom(k), 9)) * 8} /><Morceau nom={`regle-s${k + 1}`} o={borne((t - nom(k) - 3) / 4)} dy={(1 - arrive(t, nom(k) + 3, 9)) * 8} /></React.Fragment>)}</Fenetre>
    <GrosPlan nom="groupe-tous" etat={etat} v={v} z={COLONNES} q={q}>{[3, 7].map((k) => <Repere key={k} {...LIGNE(k)} o={allume(t, D, Z + 9)} />)}</GrosPlan>
    <Haut de={A + 4} a={A + 92} mots={[["Chaque", 0], ["société", 4], ["garde", 9]]} cle="ses règles." q={15} />
    <Deux de={A + 114} a={A + 176} x={72} y={292} t={57} un="En décembre," deux="Adam remplace Paul." retard={9} />
    <Deux de={A + 182} a={Z + 20} x={72} y={292} t={57} un="Vous l’avez dit," deux="c’est fait." retard={9} />
  </Recul></PlanI>;
};
