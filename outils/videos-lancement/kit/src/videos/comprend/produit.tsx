import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/comprend/boites.json";
import { Boite, surScene } from "../../kit/omega";
import { arrive, borne, Curseur } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, PlanI, Recul, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { clic, entre, glisse, main, voyage } from "../travail/base";
import { APRES, AVANT, CLIC, F, LIT, OU, PAS, PLACE, PRES, REPOND, SUITE } from "./temps";

/** Les fenêtres de la page d'accueil, avec leurs textes posés dans la vraie page (outils/ecrans.cjs : resume, installation). */
const B = boites as Record<string, Boite>, src = (n: string) => staticFile(`ecrans/comprend/${n}.webp`);
/** Même pose que Fenetre (kit/omega.tsx), avec une seule grande image : deux l'une sur l'autre, et le navigateur en change la netteté en cours de route. */
const Fenetre: React.FC<{ nom: string; x: number; y: number; s: number; ombre?: number; children?: React.ReactNode }> = ({ nom, x, y, s, ombre = 1, children }) => { const b = B[nom]; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, borderRadius: 11, background: "#fff", transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})`, boxShadow: `0 0 0 1px rgba(20,18,16,${0.09 * ombre}), 0 2px 5px rgba(40,34,28,${0.05 * ombre}), 0 40px 80px -36px rgba(48,38,28,${0.3 * ombre})` }}>
    <Img src={src(nom)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, clipPath: "inset(.7px round 11px)" }} />{children}
  </div>); };
const Piece: React.FC<{ nom: string; o: number; rond?: number; vu?: number }> = ({ nom, o, rond = 0, vu = 1 }) => { const b = B[nom]; return o <= 0 || vu <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, opacity: o, clipPath: `inset(0 ${100 * (1 - vu)}% 0 0 round ${rond}px)` }} />; };
/** Un texte de la fenêtre qui s'écrit mot après mot : chaque mot garde sa vraie place. */
const Ecrit: React.FC<{ nom: string; quand: number[] }> = ({ nom, quand }) => { const t = useI(), b = B[`${nom}-texte`]; return <>{quand.map((d, k) => { const m = B[`${nom}-m${k + 1}`]; return t <= d ? null : <span key={k} style={{ position: "absolute", left: m.x - 1.3, top: m.y - 3, width: m.l + 2.6, height: m.h + 6, overflow: "hidden", opacity: borne((t - d) / 3) }}><Img src={src(`${nom}-texte`)} style={{ position: "absolute", left: b.x - m.x + 1.3, top: b.y - m.y + 3, width: b.l, height: b.h, maxWidth: "none" }} /></span>; })}</>; };
/** Ce que le logiciel lit, ou cite. */
const Lueur: React.FC<{ b: Boite; o: number; j: number; r: number; f: number; filet?: boolean }> = ({ b, o, j, r, f, filet }) => o <= 0 ? null : <i style={{ position: "absolute", left: b.x - j, top: b.y - j, width: b.l + 2 * j, height: b.h + 2 * j, borderRadius: r, opacity: o, background: `rgba(247,115,50,${f})`, boxShadow: filet ? "inset 0 0 0 1.5px #f58a50" : undefined }} />;
/** Le titre au-dessus d'une fenêtre, remplacé par le suivant. */
const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle: string; q: number }> = ({ de, a, mots, cle, q }) => { const t = useI(), s = borne((t - a) / 5); return t < de - 1 || t > a + 5 ? null : <div style={{ position: "absolute", left: 0, width: 1280, top: 44, height: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 46, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}><span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span><Cle de={de + q} t={46}>{cle}</Cle></div>; };

/* ── La fiche de la cliente : Omega lit tout ce qu'elle contient, puis on s'approche de son résumé ── */
const LOIN = { s: 0.72, x: 198.6, y: 126 }, GROS = { s: 1.86, x: -388, y: -66 };
const OU_MOTS = Array.from({ length: 19 }, (_, k) => OU + 6 + k * 2.3), SUITE_MOTS = Array.from({ length: 17 }, (_, k) => SUITE + 6 + k * 2.3);
export const Fiche: React.FC = () => {
  const t = useI(), A = F.fiche, Z = F.demande; if (t < A || t >= Z + APRES) return null;
  const q = glisse(t, PRES), v = voyage(q, LOIN, GROS), f = resumeFond(t), cite = [SUITE_MOTS[5], SUITE_MOTS[16]];
  return <PlanI de={A} a={Z + APRES} fond="transparent"><Recul s={1 + 0.4 * entre(t, A)} dy={-PAS * glisse(t, Z - AVANT)}>
    <Fenetre nom="resume-vide" {...v} ombre={1 - q}>
      {[0, 1, 2, 3, 4, 5].map((k) => <Lueur key={k} b={B[`resume-lu${k}`]} j={k ? 5 : 3} r={6} f={0.15} o={borne((t - LIT - k * 6) / 2) * (1 - borne((t - PRES + 6) / 5))} />)}
      <Piece nom="resume-cadre" o={f} rond={4} /><Ecrit nom="resume" quand={[...OU_MOTS, ...SUITE_MOTS]} />
      {cite.map((d, k) => <Lueur key={k} b={B[`resume-date${k + 1}`]} o={borne((t - d) / 2)} j={0} r={10} f={0.07} filet />)}
      {q > 0 && ([[0, 0, 224, 795], [882, 0, 344, 795], [0, 0, 1226, 121], [0, 364, 1226, 431]] as const).map(([x, y, l, h], k) => <i key={k} style={{ position: "absolute", left: x, top: y, width: l, height: h, background: "#fff", opacity: borne((q - 0.02) / 0.5) }} />)}
    </Fenetre>
    <Haut de={A + 4} a={PRES} mots={[["Omega", 0]]} cle="a tout lu." q={6} />
    <Haut de={OU - 6} a={SUITE - 8} mots={[["Il", 0], ["vous", 2], ["dit", 5]]} cle="où en est le projet." q={9} />
    <Haut de={SUITE} a={Z + 20} mots={[["Il", 0], ["sait", 2.4]]} cle="ce qui vient." q={7} />
  </Recul></PlanI>; };
const resumeFond = (t: number) => borne((t - OU) / 3);

/* ── La demande : l'installation se place dans l'agenda, la réponse s'écrit, un clic ── */
const DEMANDE = { s: 1.09, x: 182, y: 130 }, MOTS = Array.from({ length: 18 }, (_, k) => REPOND + 4 + k * 2);
export const Demande: React.FC = () => {
  const t = useI(), A = F.demande, Z = F.reponse; if (t < A - AVANT || t >= Z + APRES) return null;
  const b = B["installation-bouton"], [bx, by] = surScene(DEMANDE, b.x + b.l / 2 + 40, b.y + b.h / 2 + 5), m = main(t, [[0, 0, 1150, 800], [CLIC - 38, CLIC - 8, bx, by], [CLIC + 12, CLIC + 32, 1200, 800]]);
  return <PlanI de={A - AVANT} a={Z + APRES} fond="transparent"><Recul s={1} dy={PAS * (1 - glisse(t, A - AVANT) - glisse(t, Z - AVANT))}>
    <Fenetre nom="installation-vide" {...DEMANDE}>
      <Piece nom="installation-bloc" o={t >= PLACE ? 1 : 0} vu={arrive(t, PLACE, 12)} /><Piece nom="installation-cadre" o={borne((t - REPOND) / 3)} rond={4} /><Ecrit nom="installation" quand={MOTS} />
      {[1, 2].map((k) => <Piece key={k} nom={`installation-e${k}`} o={borne((t - MOTS[17] - 2 - k * 8) / 2)} />)}
      <Piece nom="installation-envoyee" o={borne((t - CLIC - 2.4) / 1.2)} rond={6} /><i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: 6, background: "#000", opacity: 0.22 * clic(t, CLIC) }} />
    </Fenetre>
    <Haut de={A + 3} a={PLACE - 2} mots={[["Elle", 0], ["demande", 3]]} cle="une date." q={9} />
    <Haut de={PLACE + 4} a={CLIC - 30} mots={[["L’agenda", 0], ["est", 4]]} cle="déjà vérifié." q={8} />
    <Haut de={CLIC - 24} a={Z + 20} mots={[["Vous", 0]]} cle="validez." q={5} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, CLIC)} />}</Recul></PlanI>; };
