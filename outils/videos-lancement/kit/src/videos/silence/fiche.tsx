import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/silence/boites.json";
import { Ombre } from "../../kit/ombre";
import { Boite, surScene } from "../../kit/omega";
import { arrive, borne, Curseur } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { clic, glisse, main, monte, voyage } from "../travail/base";
import { Ligne } from "./pieces";
import { ATTEND, AVANT, CHOIX, CLIC, DIT, ECRIT, F, LIT, PAS, PRES } from "./temps";

/** La fiche du client, vraie fenêtre de la page d'accueil, avec les textes de l'histoire posés dans la vraie page (outils/ecrans.cjs : silence). */
const B = boites as Record<string, Boite>, src = (n: string) => staticFile(`ecrans/silence/silence-${n}.webp`), b = (n: string) => B[`silence-${n}`];
const Piece: React.FC<{ nom: string; o: number; dy?: number; rond?: number }> = ({ nom, o, dy = 0, rond = 0 }) => o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: b(nom).x, top: b(nom).y, width: b(nom).l, height: b(nom).h, opacity: o, clipPath: rond ? `inset(.4px round ${rond}px)` : undefined, transform: dy ? `translateY(${dy}px)` : undefined }} />;
/** Un texte de la fenêtre qui s'écrit mot après mot : chaque mot garde sa vraie place. */
const Mots: React.FC<{ nom: string; cle: string; n: number; de: number; pas: number }> = ({ nom, cle, n, de, pas }) => { const t = useI(), q = b(nom); return <>{Array.from({ length: n }, (_, k) => { const m = B[`${cle}-m${k + 1}`], d = de + k * pas; return !m || t <= d ? null : <span key={k} style={{ position: "absolute", left: m.x - 1.3, top: m.y - 3, width: m.l + 2.6, height: m.h + 6, overflow: "hidden", opacity: borne((t - d) / 3) }}><Img src={src(nom)} style={{ position: "absolute", left: q.x - m.x + 1.3, top: q.y - m.y + 3, width: q.l, height: q.h, maxWidth: "none" }} /></span>; })}</>; };
const Lueur: React.FC<{ q: Boite; o: number; j: number; r: number; f: number; filet?: boolean }> = ({ q, o, j, r, f, filet }) => o <= 0 ? null : <i style={{ position: "absolute", left: q.x - j, top: q.y - j, width: q.l + 2 * j, height: q.h + 2 * j, borderRadius: r, opacity: o, background: `rgba(247,115,50,${f})`, boxShadow: filet ? "inset 0 0 0 1.4px #f58a50" : undefined }} />;

const LOIN = { s: 0.7, x: 211, y: 130 }, GROS = { s: 1.9, x: -410, y: -84 }, SUITE = { s: 1.58, x: -233, y: -76 };
export const Fiche: React.FC = () => {
  const t = useI(), A = F.fiche, Z = F.retour; if (t < A - AVANT || t >= Z) return null;
  const q = glisse(t, PRES), z = glisse(t, CLIC + 1), v = z > 0 ? voyage(z, GROS, SUITE) : voyage(q, LOIN, GROS), w = b("vide"), blanc = borne((q - 0.02) / 0.5), oui = b("oui"), val = b("valider"), [bx, by] = surScene(GROS, oui.x + oui.l * 0.62, oui.y + oui.h * 0.62), [vx, vy] = surScene(SUITE, val.x + 112, val.y + val.h * 0.66), m = main(t, [[0, 0, 1180, 810], [CLIC - 34, CLIC - 7, bx, by], [CLIC + 5, CLIC + 25, 716, 606], [ATTEND - 8, ATTEND + 12, vx, vy]]), fait = borne((t - CLIC - 2.4) / 1.2), msg = arrive(t, CLIC + 5, 12);
  return <PlanI de={A - AVANT} a={Z} fond="transparent"><Recul s={1} dy={PAS * (1 - glisse(t, A - AVANT)) + monte(t, Z)}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w.l, height: w.h, borderRadius: 11, background: "#fff", transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, boxShadow: `0 0 0 1px rgba(20,18,16,${0.09 * (1 - q)}), 0 2px 5px rgba(40,34,28,${0.05 * (1 - q)})` }}>
      <Ombre l={w.l} h={w.h} dy={40} flou={80} retrait={36} c="48,38,28" o={0.3 * (1 - q)} />
      <Img src={src("vide")} style={{ position: "absolute", left: 0, top: 0, width: w.l, height: w.h, clipPath: "inset(.7px round 11px)" }} />
      {[4, 5, 6].map((k, i) => <Lueur key={k} q={b(`lu${k}`)} j={5} r={6} f={0.16} o={borne((t - LIT - i * 8) / 2) * (1 - borne((t - PRES + 2) / 5))} />)}
      <Piece nom="boite" o={borne((t - DIT) / 3)} rond={4} /><Mots nom="texte" cle="silence" n={14} de={DIT + 4} pas={2.7} />
      <Piece nom="oui" o={borne((t - CHOIX) / 2.4)} dy={(1 - arrive(t, CHOIX, 9)) * 9} rond={5} /><Piece nom="non" o={borne((t - CHOIX - 3) / 2.4)} dy={(1 - arrive(t, CHOIX + 3, 9)) * 9} rond={5} /><Piece nom="prepare" o={fait} rond={5} /><i style={{ position: "absolute", left: oui.x, top: oui.y, width: oui.l, height: oui.h, borderRadius: 5, background: "#fff", opacity: 0.2 * clic(t, CLIC) }} />
      {q > 0 && ([[0, 0, 224, 812], [882, 0, 344, 812], [0, 0, 1226, 121], [0, 384, 1226, 428]] as const).map(([x, y, l, h], k) => <i key={k} style={{ position: "absolute", left: x, top: y, width: l, height: h, background: "#fff", opacity: blanc }} />)}
      {t > CLIC + 2 && <i style={{ position: "absolute", left: 224, top: b("venir").y - 3, width: 658, height: 100, background: "#fff", opacity: borne((t - CLIC - 2) / 2.5) }} />}
      <Piece nom="message" o={borne((t - CLIC - 5) / 3)} dy={(1 - msg) * 26} /><Mots nom="corps" cle="silence-msg" n={14} de={ECRIT} pas={2.2} />
      <Piece nom="valider" o={borne((t - ATTEND) / 2.4)} dy={(1 - arrive(t, ATTEND, 9)) * 9} /><Lueur q={b("attend")} j={5} r={6} f={0.13} filet o={borne((t - ATTEND - 8) / 2)} /><Piece nom="attend" o={borne((t - ATTEND - 8) / 2)} />
    </div>
    <Ligne de={A + 3} a={PRES} y={76} t={46} mots="Trois mois" cle="sans commande." /><Ligne de={PRES + 12} a={F.message - 3} y={76} t={46} mots="Il vous" cle="le dit." />
    <Ligne de={F.message} a={CLIC + 8} y={76} t={46} mots="Vous répondez" cle="oui." /><Ligne de={CLIC + 13} a={Z + 20} y={76} t={46} mots="Le message" cle="est prêt." />
    {t > F.message - 6 && m.y < 790 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, CLIC)} />}</Recul></PlanI>; };
