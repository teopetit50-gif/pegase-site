import React from "react";
import { AbsoluteFill } from "remotion";
import { BOITES, Fenetre } from "../../kit/omega";
import { borne, Clair, Curseur, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { PlanI, Recul, RETARD, useI } from "../film/pieces";
import { clic, fuit, glisse, Horloge, main, monte, useT, vient } from "../travail/base";
import { BOUTON, Carte, CASE, CORPS, HC, LC, MARGE, PAS_POINT, Phrase, POINT, TAPE, X0, YP } from "./carte";

/**
 * FILM 10, « IL A VOTRE MOT DE PASSE ». Une horloge, `t`, en images à 30 i/s depuis le début.
 * La même phrase se tape deux fois. La nuit, ce n'est pas elle : on lui demande un code, il ne l'a pas. Le matin, c'est bien elle.
 * Le curseur est toujours le voleur ; jamais quelqu'un d'autre.
 */
export const P10 = { frappe: 3, points: 62, nuit: 96, dort: 152, quelquun: 228, bon: 300, clic: 320, code: 352, elle: 448, non: 552, acces: 642, previent: 736, coupe: 790, ouverts: 856, matin: 922, fenetre: 1084, logo: 1188, appel: 1282, fin: 1352 };
const F = P10, N = TAPE.length;
export const IMAGES = F.fin;
/** « Elle dort. » Et pourtant, trois touches : le mot de passe se finit tout seul, et le bouton s'allume. */
export const TOUCHES = [F.quelquun - 24, F.quelquun - 17, F.quelquun - 10];
/** La carte posée, et la carte vue de près. */
const POSEE = { s: 1.18, cx: 640, cy: 420 }, PRES = { s: 1.44, cx: 640, cy: 420 };
/** Au départ, la phrase est au centre de l'écran, en grand : c'est le champ, vu de tout près. */
const S0 = 60 / CORPS, LARGE = N * PAS_POINT, DEPART = { s: S0, cx: 640 - (X0 + LARGE / 2 - LC / 2) * S0, cy: 360 - (YP - HC / 2) * S0 };
type V = { s: number; cx: number; cy: number };
const vers = (p: number, a: V, b: V): V => { const s = a.s * Math.pow(b.s / a.s, p), q = (s - a.s) / (b.s - a.s); return { s, cx: a.cx + (b.cx - a.cx) * q, cy: a.cy + (b.cy - a.cy) * q }; };
const ecran = (v: V, x: number, y: number): [number, number] => [v.cx + (x - LC / 2) * v.s, v.cy + (y - HC / 2) * v.s];

/* ── La nuit ── */
const Nuit: React.FC = () => {
  const t = useI(); if (t >= F.matin - 4) return null;
  const recul = glisse(t, F.points + 5), pres = glisse(t, F.elle - 6) - glisse(t, F.non - 2), v = recul < 1 ? vers(recul, DEPART, POSEE) : pres > 0 ? vers(pres, POSEE, PRES) : POSEE;
  const quoi = t < F.clic + 3 ? "passe" : t < F.acces ? "code" : "acces", vif = t >= TOUCHES[2] + 2 && t < F.clic + 3;
  const [bx, by] = ecran(POSEE, BOUTON.x + BOUTON.l / 2 + 40, BOUTON.y + BOUTON.h / 2 + 10), [kx, ky] = ecran(POSEE, MARGE + CASE.l / 2 - 4, CASE.y + CASE.h / 2 + 2), [px, py] = ecran(PRES, MARGE + CASE.l / 2 - 4, CASE.y + CASE.h / 2 + 2);
  const m = main(t, [[0, 0, 1330, 800], [F.quelquun + 22, F.quelquun + 54, bx, by], [F.code + 34, F.code + 62, kx, ky]]), suit = pres > 0 && t < F.non + 30 ? pres : 0, part = main(t, [[0, 0, 0, 0], [F.non + 22, F.non + 48, 900 - kx + 480, 460]]);
  return <PlanI de={0} a={F.matin - 4}><Recul s={1} dy={monte(t, F.matin - 4)}>
    <Carte {...v} heure="3 h 12" quoi={quoi} corps={borne((recul - 0.03) / 0.3)} frappe={F.frappe} points={F.points} suite={TOUCHES} change={t < F.acces ? F.clic + 3 : F.acces} vif={vif} appui={clic(t, F.clic)} coupe={t >= F.coupe + 22} />
    <Phrase de={F.nuit} a={F.quelquun - 7} y={92} gris={F.dort - 1}>Il est 3 h du matin.</Phrase><Phrase de={F.dort} a={F.quelquun - 7} y={150} pas={5}>Elle dort.</Phrase>
    <Phrase de={F.quelquun} a={F.bon - 6}>Quelqu’un a son mot de passe.</Phrase><Phrase de={F.bon} a={F.code - 7}>C’est le bon.</Phrase>
    <Phrase de={F.code} a={F.elle - 6}>À chaque connexion, Omega demande un code.</Phrase><Phrase de={F.elle + 8} a={F.non - 6} y={104}>Ce code, c’est elle qui l’a.</Phrase>
    <Phrase de={F.non + 8} a={F.acces - 26}>Il n’entre pas.</Phrase>
    <Phrase de={F.acces + 10} a={F.previent - 6}>Et si on vole le téléphone de Hugo ?</Phrase><Phrase de={F.previent} a={F.coupe - 6}>Vous nous prévenez.</Phrase>
    <Phrase de={F.coupe} a={F.ouverts - 6}>Nous fermons son accès.</Phrase><Phrase de={F.ouverts} a={F.matin + 20}>Les autres restent ouverts.</Phrase>
    {m.y < 790 && m.y + part.y < 790 && <Curseur x={m.x + (px - kx) * suit + part.x} y={m.y + (py - ky) * suit + part.y} k={0.66 - 0.08 * clic(t, F.clic)} />}
  </Recul></PlanI>;
};

/* ── Le matin : les mêmes gestes, et cette fois le bouton s'allume deux fois ── */
const A = F.matin, TAPE2 = A + 10, POINTS2 = A + 58, RECUL2 = POINTS2 + 3, FIN2 = POINTS2 + N * POINT, SUITE2 = [FIN2 + 1, FIN2 + 4, FIN2 + 7], OK1 = FIN2 + 9, CLIC1 = OK1 + 5, CHIFFRES = CLIC1 + 15, PC = 4, CLIC2 = CHIFFRES + 5 * PC + 9;
export const MATIN = { TAPE2, POINTS2, SUITE2, OK1, CLIC1, CHIFFRES, PC, CLIC2 };
const Matin: React.FC = () => {
  const t = useI(); if (t < A - 4 || t >= F.logo) return null;
  const v = vers(glisse(t, RECUL2), DEPART, POSEE), code = t >= CLIC1 + 3, c = code ? Math.max(-1, Math.min(5, Math.floor((t - CHIFFRES) / PC))) : -1, b = BOITES["fiche-maya"], s = 0.7;
  return <PlanI de={A - 4} a={F.logo}>
    {t < F.fenetre && <Recul s={1} dy={monte(t, F.fenetre)}><Carte {...v} heure="8 h 30" quoi={code ? "code" : "passe"} corps={borne((glisse(t, RECUL2) - 0.24) / 0.26)} frappe={TAPE2} points={POINTS2} suite={SUITE2} change={CLIC1 + 3} vif={code ? c >= 5 && t >= CHIFFRES + 5 * PC + 1 : t >= OK1} appui={clic(t, CLIC1) + clic(t, CLIC2)} chiffres={c} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateY(${-164 * glisse(t, RECUL2 - 19)}px)` }}><Phrase de={A - 4} a={F.fenetre + 20} y={272} pas={2}>8 h 30.</Phrase></div></Recul>}
    {t >= F.fenetre && <Recul s={fuit(t, F.logo)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${vient(t, F.fenetre)}px)` }}><Fenetre nom="fiche-maya" x={640 - (b.l * s) / 2} y={134} s={s} /></div><Phrase de={F.fenetre + 6} a={F.logo + 20} y={72}>C’est bien elle.</Phrase></Recul>}
  </PlanI>;
};
const Corps: React.FC = () => { useT(); return <>
  <Nuit /><Matin />
  <Horloge i={(t) => t - F.logo + 1396}><Promesse lignes={[[["Un", 1416.6], ["mot", 1419], ["de", 1421.6], ["passe", 1424], ["volé", 1427]], [["ne", 1431], ["suffit", 1433.6], ["pas", 1437], ["pour", 1440], ["entrer.", 1443]]]} /><Appel /></Horloge>
</>; };
export const Passe: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}><Corps /></AbsoluteFill></Depart.Provider></Clair.Provider>;
