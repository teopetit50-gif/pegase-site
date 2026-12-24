import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/silence-v/boites.json";
import { Boite, surScene } from "../../kit/omega";
import { arrive, borne, Curseur } from "../extrait/base";
import { useI } from "../film/pieces";
import { clic, voyage } from "../travail/base";
import { Etiquette } from "./pieces";
import { BAS, ALLUME, CHOIX, CLIC, ECRIT, ENVOI, F, LA, lie, PHRASE, Rect, SORT, suite, va, VALIDE } from "./temps";

/** La fiche du client, vraie fenêtre de la page d'accueil, avec les textes de l'histoire posés dans la vraie page (outils/ecrans.cjs : silence, silenceGros). */
export const B = boites as Record<string, Boite>, src = (n: string) => staticFile(`ecrans/silence-v/silence-${n}.webp`), b = (n: string) => B[`silence-${n}`];
const Piece: React.FC<{ nom: string; o: number; dy?: number; rond?: number; fondu?: boolean }> = ({ nom, o, dy = 0, rond = 0, fondu }) => o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: b(nom).x, top: b(nom).y, width: b(nom).l, height: b(nom).h, opacity: o, mixBlendMode: fondu ? "multiply" : undefined, clipPath: rond ? `inset(.4px round ${rond}px)` : undefined, transform: dy ? `translateY(${dy}px)` : undefined }} />;
/** Un texte de la fenêtre qui s'écrit mot après mot : chaque mot garde sa vraie place. */
const Ecrit: React.FC<{ nom: string; cle: string; n: number; de: number; pas: number }> = ({ nom, cle, n, de, pas }) => { const t = useI(), q = b(nom); return <>{Array.from({ length: n }, (_, k) => { const m = B[`${cle}-m${k + 1}`], d = de + k * pas; return !m || t <= d ? null : <span key={k} style={{ position: "absolute", left: m.x - 1.3, top: m.y - 3, width: m.l + 2.6, height: m.h + 6, overflow: "hidden", opacity: borne((t - d) / 3) }}><Img src={src(nom)} style={{ position: "absolute", left: q.x - m.x + 1.3, top: q.y - m.y + 3, width: q.l, height: q.h, maxWidth: "none" }} /></span>; })}</>; };
const Lueur: React.FC<{ q: Boite; o: number; j: number; r: number; f: number; filet?: boolean; e?: number }> = ({ q, o, j, r, f, filet, e = 1 }) => o <= 0 ? null : <i style={{ position: "absolute", left: q.x - j, top: q.y - j, width: q.l + 2 * j, height: q.h + 2 * j, borderRadius: r, opacity: o, background: `rgba(247,115,50,${f})`, boxShadow: filet ? "inset 0 0 0 1.4px #f58a50" : undefined, clipPath: e < 1 ? `inset(0 ${(1 - e) * 100}% 0 0 round ${r}px)` : undefined }} />;

/** Les quatre cadrages : la fenêtre entière, le résumé et ses deux cartes, le résumé seul, le message. Le gros plan se fait dans la carte : elle garde sa largeur, son contenu grossit de 1,4 à 1,785. */
/** La fenêtre dans sa version téléphone (outils/ecrans-v4.cjs) : 416 de large. */
const WF = 416, HF = b('vide').h, sg = 747 / HF; export const LOIN = { s: sg, x: 360 - (WF * sg) / 2, y: 286 };
const SB = 624 / 372, GROS = { s: 1.5, x: 48, y: 286 - 114 * 1.5 }, BOUTON = { s: SB, x: 48 - 22 * SB, y: 420 - 133 * SB }, SUITE = GROS;
const vue = (t: number) => { const a = va(t, F.dit, 14), elan = va(t, F.oui - 2, 4) * (1 - va(t, F.oui + 2, 5)), p = va(t, F.oui + 2, 11), z = va(t, SORT, 14); const v = z > 0 ? voyage(z, BOUTON, SUITE) : p > 0 ? voyage(p, GROS, BOUTON) : voyage(a, LOIN, GROS), k = 1 - 0.045 * elan; return { s: v.s * k, x: 360 + (v.x - 360) * k, y: 552 + (v.y - 552) * k }; };
/** Ce qu'on voit de la fenêtre à chaque cadrage, dans ses propres unités : les bords passent toujours entre deux blocs, jamais dans un texte. */
const morceau = (x: number, y: number, x1: number, y1: number, r: number): Rect => ({ x, y, l: x1 - x, h: y1 - y, r });
const ENTIERE = morceau(0, 0, WF, HF, 18), VU: [number, number, Rect][] = [[F.dit, 14, morceau(0, 114, WF, HF, 24)], [F.oui + 2, 11, morceau(22, 133, 394, 290, 26)], [SORT, 14, morceau(0, 114, WF, 505, 24)]];
/** La feuille autour de ce morceau, à l'écran. */
export const feuille = (t: number): Rect => { const v = vue(t), m = suite(t, ENTIERE, VU); return { x: v.x + m.x * v.s, y: v.y + m.y * v.s, l: m.l * v.s, h: m.h * v.s, r: m.r }; };
export const Fiche: React.FC = () => {
  const t = useI(); if (t < F.fiche + 2.5 || t > F.plie + 6) return null; const v = vue(t), w = b("vide"), fait = t >= CLIC + 2.5, msg = arrive(t, SORT + 6, 12);
  return <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: BAS, background: "#fff", opacity: borne((t - F.fiche - 2.5) / 4) * (1 - borne((t - F.plie) / 5)) }}><div style={{ position: "absolute", left: 0, top: 0, width: w.l, height: w.h, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
    <Img src={src("vide")} style={{ position: "absolute", left: 0, top: 0, width: w.l, height: w.h, clipPath: t > CLIC + 2 ? `inset(0 0 ${w.h - b("venir").y + 5}px 0)` : undefined }} />
    {t <= CLIC + 2 && [2, 3, 4].map((k, i) => <Lueur key={k} q={b(`lu${k}`)} j={5} r={6} f={0.17} e={arrive(t, ALLUME + i * 7, 9)} o={t >= ALLUME + i * 7 ? 1 : 0} />)}
    <Piece nom="boite" o={borne((t - PHRASE + 5) / 3)} rond={4} /><Ecrit nom="texte" cle="silence" n={14} de={PHRASE} pas={2.5} />
    <Piece nom="oui" o={borne((t - CHOIX) / 2.4)} dy={(1 - arrive(t, CHOIX, 9)) * 9} rond={5} /><Piece nom="non" o={borne((t - CHOIX - 4) / 2.4)} dy={(1 - arrive(t, CHOIX + 4, 9)) * 9} rond={5} /><Piece nom="prepare" o={fait ? 1 : 0} rond={5} />
    {t > CLIC && t < SORT + 3 && <Onde t={t} q={b("oui")} de={CLIC} />}
    <Piece nom="message" o={borne((t - SORT - 6) / 3)} dy={(1 - msg) * 40} /><Ecrit nom="corps" cle="silence-msg" n={14} de={ECRIT} pas={2.6} />
    <Piece nom="valider" o={borne((t - ENVOI) / 2.4)} dy={(1 - arrive(t, ENVOI, 9)) * 9} />{t > VALIDE && <Onde t={t} q={{ ...b("valider"), l: 140 }} de={VALIDE} />}<Lueur q={b("attend")} j={5} r={6} f={0.13} filet o={borne((t - ENVOI - 8) / 2)} /><Piece nom="attend" o={borne((t - ENVOI - 8) / 2)} fondu />
  </div></div>; };
/** L'onde du clic, dans le bouton. */
const Onde: React.FC<{ t: number; q: Boite; de: number }> = ({ t, q, de }) => { const e = arrive(t, de, 12); return <div style={{ position: "absolute", left: q.x, top: q.y, width: q.l, height: q.h, borderRadius: 5, overflow: "hidden" }}><i style={{ position: "absolute", left: q.l * 0.66 - 90, top: q.h * 0.7 - 90, width: 180, height: 180, borderRadius: 90, background: "#fff", opacity: 0.24 * (1 - borne((t - de - 3) / 8)), transform: `scale(${e})` }} /></div>; };

/** Les trois étiquettes, à droite du message, et le curseur : il choisit, il valide. */
export const Dessus: React.FC = () => {
  const t = useI(); if (t < CHOIX || t > F.plie + 12) return null; const v = vue(t), o = b("oui"), va1 = b("valider"), P = [o.x + o.l * 0.66, o.y + o.h * 0.7] as const, [vx, vy] = surScene(SUITE, va1.x + 112, va1.y + va1.h * 0.68), [ox, oy] = surScene(v, ...P), [sx, sy] = surScene(SUITE, ...P);
  const a = va(t, CHOIX + 4, 17), q = va(t, SORT + 12, 16), r = va(t, F.valide - 4, 20), s = va(t, VALIDE + 5, 12), x = lie(lie(lie(700, ox, a), 640, q), vx, r), y = lie(lie(lie(1340, oy, a), 1340, q), vy, r) + s * 700; void sx; void sy;
  const k = lie(0.66, 0.8, va(t, F.oui + 2, 11) * (1 - va(t, SORT, 12))) - 0.1 * clic(t, CLIC) - 0.09 * clic(t, VALIDE), L = SORT + 8;
  return <>{t > L && <><Etiquette x={230} y={911} de={ECRIT + 8} a={F.plie - 9} mots="Depuis votre adresse" /><Etiquette x={230} y={960} de={ECRIT + 27} a={F.plie - 8} mots="Sa commande habituelle" /><Etiquette x={230} y={1009} de={ENVOI + 12} a={F.plie - 7} mots="Rien ne part sans vous" /></>}{y < 1330 && <Curseur x={x} y={y} k={k} />}</>; };
