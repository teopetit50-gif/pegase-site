import React from "react";
import { Morceau, Vue } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, Curseur, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, PlanI, useI } from "../film/pieces";
import { clic, glisse, main, voyage } from "../travail/base";
import type { Vue as Cadre } from "../travail/base";
import { Heure, J, LETTRES, NOIR, ORANGE, Phrase, Question } from "./base";

/* ── 6 · « La même question, à Omega. » ── */
export const Meme: React.FC = () => { const A = J.meme; return <PlanI de={A} a={J.encore}><Phrase de={A} a={J.encore} mots={[["La", A + 1], ["même", A + 3], ["question,", A + 6], ["à", A + 11], [<Rond key="r" r={27} signe="#fff" style={{ display: "inline-grid", verticalAlign: "-4px", transform: "translateY(-5px)", margin: "0 2px 0 4px" }} />, A + 13], ["Omega.", A + 15]]} /></PlanI>; };

/* ── 7 · La question du plan 1, à la même place. On l'envoie. ── */
export const Encore: React.FC = () => {
  const t = useI(), A = J.encore, k = A + 33, o = borne((t - A + 0.4) / 3) * (1 - borne((t - k - 5) / 4)), m = main(t, [[0, 0, 905, 765], [A + 6, A + 30, 655, 548]]);
  return <PlanI de={A} a={J.oui}><div style={{ position: "absolute", inset: 0, opacity: o }}><Heure>Lundi, 8 h 42</Heure><Question n={LETTRES} />
    <span style={{ position: "absolute", left: 640 - 33, top: 530 - 33, transform: `scale(${1 - 0.13 * clic(t, k)})` }}><Rond r={33} signe="#fff" /></span><Curseur x={m.x} y={m.y} k={0.78 - 0.07 * clic(t, k)} /></div></PlanI>;
};

/* ── 8 · « Oui. » : rien d'autre, un silence avant, un silence après ── */
export const Oui: React.FC = () => { const t = useI(), A = J.oui + 13, Z = J.calcul - 9; return <PlanI de={J.oui} a={J.calcul}>{t >= A - 1 && t < Z && <div style={{ position: "absolute", left: 0, width: 1280, top: 240, height: 240, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 212, ...TITRE, color: NOIR, opacity: 1 - borne((t - Z + 5) / 4) }}><M de={A} dy={26}>Oui.</M></div>}</PlanI>; };

/* ── 9 à 12 · La pièce s'ouvre : la vraie fenêtre de l'accueil, puis un chemin à la fois, puis la réserve ── */
type Zone = { x: number; y: number; l: number; h: number };
const PIECE: Zone = { x: 4, y: 3, l: 362, h: 46 }, TOUTE: Zone = { x: 0, y: 0, l: 802, h: 449 };
const vue = (s: number, cx: number, cy: number, X: number, Y: number): Cadre => ({ s, x: X - cx * s, y: Y - cy * s });
const VP = vue(1.72, 185, 26, 640, 482), VT = vue(1.21, 401, 0, 640, 134), VR = vue(5.8, 95, 176, 640, 126);
/** Un seul chemin en couleur à la fois, sur le mot qui le dit : une photo entière par état, la suivante se pose sur la précédente en quatre images. */
const ETATS: [string, number][] = [["tous", 0], ["loyers", J.loyers], ["acomptes", J.salaires + 2], ["factures", J.salaires + 27], ["salaires", J.salaires + 50], ["tous", J.reserve - 2]];
const Chemins: React.FC<{ t: number }> = ({ t }) => { const k = ETATS.reduce((r, [, de], n) => (t >= de ? n : r), 0), o = k ? borne((t - ETATS[k][1]) / 4) : 1; return <>{o < 1 && <Vue nom={`chemin-${ETATS[k - 1][0]}`} />}<Vue nom={`chemin-${ETATS[k][0]}`} o={o} /></>; };
export const Calcul: React.FC = () => {
  const t = useI(), A = J.calcul, B = J.ouvre, S = J.salaires, r = J.reserve, k = B - 5; if (t < A || t >= J.lundi) return null;
  const p = glisse(t, B), z = glisse(t, r + 1), v = z > 0 ? voyage(z, VT, VR) : voyage(p, VP, VT), m = (n: keyof Zone) => PIECE[n] + (TOUTE[n] - PIECE[n]) * p, R: Zone = { x: m("x"), y: m("y"), l: m("l"), h: m("h") };
  /* de tout près, la fenêtre n'a plus de bord : il reste son blanc et le montant */
  const bord = 1 - borne(z * 1.6), vient = arrive(t, A + 52, 10), o = borne((t - A - 52 + 0.4) / 4) * (1 - borne((t - J.lundi + 5) / 4)), c = main(t, [[0, 0, 1040, 765], [A + 56, A + 80, 932, 502]]), oc = borne((t - A - 56) / 4) * (1 - borne((t - k - 5) / 4));
  return <PlanI de={A} a={J.lundi}>
    <Phrase de={A} a={B + 2} y={236} c={t < A + 36 ? NOIR : `rgb(${[17, 18, 20].map((v) => Math.round(v + (150 - v) * borne((t - A - 36) / 5))).join(",")})`} mots={[["Plus", A + 1], ["de", A + 4], ["« je crois ».", A + 7]]} /><Phrase de={A + 36} a={B + 2} y={316} mots={[["Voici", A + 38], ["le", A + 41], ["calcul.", A + 44]]} />
    {o > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 802, height: 449, opacity: o, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y + (1 - vient) * 16}px) scale(${v.s})` }}>
      <div style={{ position: "absolute", left: R.x, top: R.y, width: R.l, height: R.h, borderRadius: 11, background: "#fff", boxShadow: `0 0 0 1px rgba(20,18,16,${0.09 * bord}), 0 2px 5px rgba(40,34,28,${0.05 * bord})` }}><Ombre l={R.l} h={R.h} dy={10 + 26 * p} flou={22 + 54 * p} retrait={8 + 26 * p} c="48,38,28" o={(0.16 + 0.12 * p) * bord} /><i style={{ position: "absolute", inset: 0, borderRadius: 11, background: "#fff" }} /></div>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(${R.y}px ${802 - R.x - R.l}px ${449 - R.y - R.h}px ${R.x}px round 11px)` }}><Chemins t={t} />{z > 0 && <Morceau nom="tresorerie-m2" />}</div>
    </div>}
    {oc > 0 && <div style={{ position: "absolute", inset: 0, opacity: oc }}><Curseur x={c.x} y={c.y} k={0.78 - 0.07 * clic(t, k)} /></div>}
    <Phrase de={J.loyers - 2} a={S} y={72} t={46} mots={[["Les", J.loyers - 1], ["abonnements", J.loyers + 1], ["paient", J.loyers + 7], ["les", J.loyers + 11], ["loyers.", J.loyers + 13]]} />
    <Phrase de={S} a={r} y={72} t={46} mots={[["Les", S + 1], ["acomptes", S + 3], ["et", S + 26], ["les", S + 28], ["factures", S + 30], ["paient", S + 48], ["les", S + 51], ["salaires.", S + 53]]} />
    <Phrase de={r + 20} a={J.lundi} y={546} t={62} mots={[["La", r + 21], ["réserve", r + 23], ["ne", r + 27], ["bouge", r + 29], ["pas.", r + 33]]} />
  </PlanI>;
};

/* ── 13 et 14 · « On est toujours lundi. Et personne ne s'est arrêté. » ── */
export const Lundi: React.FC = () => { const t = useI(), A = J.lundi, B = J.arrete; return <PlanI de={A} a={J.logo}>
  <Heure o={borne((t - A + 0.4) / 3) * (1 - borne((t - B + 5) / 4))}>8 h 42</Heure><Phrase de={A} a={B} mots={[["On", A + 2], ["est", A + 5], ["toujours", A + 8], ["lundi.", A + 14, ORANGE]]} />
  <Phrase de={B} a={J.logo} mots={[["Et", B + 1], ["personne", B + 3], ["ne", B + 8], ["s’est", B + 10], ["arrêté.", B + 13]]} /></PlanI>; };

/* ── 15 · Le symbole, le nom, puis le mot ── */
export const Marque: React.FC = () => {
  const t = useI(), A = J.logo, g = glisse(t, A + 10), e = arrive(t, A + 1, 12), n = "Omega";
  return <PlanI de={A} a={J.appel}><div style={{ position: "absolute", inset: 0, opacity: 1 - borne((t - J.appel + 5) / 4) }}>
    <span style={{ position: "absolute", left: 640 - 48, top: 312 - 48, opacity: borne((t - A - 0.6) / 2), transform: `translateX(${-140 * g}px) scale(${0.72 + 0.28 * e})` }}><Rond r={48} signe="#fff" /></span>
    <div style={{ position: "absolute", left: 572, top: 312, fontSize: 88, fontWeight: 560, letterSpacing: "-.045em", lineHeight: 1, transform: "translateY(calc(-50% + 3px))", color: NOIR, whiteSpace: "nowrap" }}>{[...n].map((l, k) => <M key={k} de={A + 24 + k * 1.8} dy={18}>{l}</M>)}</div>
    <Phrase de={A + 45} a={J.appel} y={446} t={64} c={ORANGE} mots={[["Demandez.", A + 46]]} />
  </div></PlanI>;
};
