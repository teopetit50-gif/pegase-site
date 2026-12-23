import React from "react";
import { Img, staticFile } from "remotion";
import boites from "../../../public/ecrans/silence/boites.json";
import { Boite, surScene } from "../../kit/omega";
import { arrive, borne, Curseur } from "../extrait/base";
import { useI } from "../film/pieces";
import { clic, voyage } from "../travail/base";
import { Etiquette } from "./pieces";
import { ALLUME, CHOIX, CLIC, ECRIT, ENVOI, F, lie, PHRASE, SORT, va, VALIDE } from "./temps";

/** La fiche du client, vraie fenêtre de la page d'accueil, avec les textes de l'histoire posés dans la vraie page (outils/ecrans.cjs : silence, silenceGros). */
const B = boites as Record<string, Boite>, src = (n: string) => staticFile(`ecrans/silence/silence-${n}.webp`), b = (n: string) => B[`silence-${n}`];
const Piece: React.FC<{ nom: string; o: number; dy?: number; rond?: number; fondu?: boolean }> = ({ nom, o, dy = 0, rond = 0, fondu }) => o <= 0 ? null : <Img src={src(nom)} style={{ position: "absolute", left: b(nom).x, top: b(nom).y, width: b(nom).l, height: b(nom).h, opacity: o, mixBlendMode: fondu ? "multiply" : undefined, clipPath: rond ? `inset(.4px round ${rond}px)` : undefined, transform: dy ? `translateY(${dy}px)` : undefined }} />;
/** Un texte de la fenêtre qui s'écrit mot après mot : chaque mot garde sa vraie place. */
const Ecrit: React.FC<{ nom: string; cle: string; n: number; de: number; pas: number }> = ({ nom, cle, n, de, pas }) => { const t = useI(), q = b(nom); return <>{Array.from({ length: n }, (_, k) => { const m = B[`${cle}-m${k + 1}`], d = de + k * pas; return !m || t <= d ? null : <span key={k} style={{ position: "absolute", left: m.x - 1.3, top: m.y - 3, width: m.l + 2.6, height: m.h + 6, overflow: "hidden", opacity: borne((t - d) / 3) }}><Img src={src(nom)} style={{ position: "absolute", left: q.x - m.x + 1.3, top: q.y - m.y + 3, width: q.l, height: q.h, maxWidth: "none" }} /></span>; })}</>; };
const Lueur: React.FC<{ q: Boite; o: number; j: number; r: number; f: number; filet?: boolean; e?: number }> = ({ q, o, j, r, f, filet, e = 1 }) => o <= 0 ? null : <i style={{ position: "absolute", left: q.x - j, top: q.y - j, width: q.l + 2 * j, height: q.h + 2 * j, borderRadius: r, opacity: o, background: `rgba(247,115,50,${f})`, boxShadow: filet ? "inset 0 0 0 1.4px #f58a50" : undefined, clipPath: e < 1 ? `inset(0 ${(1 - e) * 100}% 0 0 round ${r}px)` : undefined }} />;

/** Les quatre cadrages : la fenêtre entière, le résumé, le bouton qui remplit l'écran, le message. */
export const LOIN = { s: 0.72, x: 198.6, y: 122 };
const GROS = { s: 1.78, x: -344, y: -83.6 }, BOUTON = { s: 6.2, x: -1320.4, y: -1080.3 }, SUITE = { s: 1.4, x: -255.8, y: -35.5 };
const vue = (t: number) => { const a = va(t, F.dit, 14), elan = va(t, F.oui - 2, 4) * (1 - va(t, F.oui + 2, 5)), p = va(t, F.oui + 2, 11), z = va(t, SORT, 14); const v = z > 0 ? voyage(z, BOUTON, SUITE) : p > 0 ? voyage(p, GROS, BOUTON) : voyage(a, LOIN, GROS), k = 1 - 0.045 * elan; return { s: v.s * k, x: 640 + (v.x - 640) * k, y: 330 + (v.y - 330) * k }; };
export const Fiche: React.FC = () => {
  const t = useI(); if (t < F.fiche + 2 || t > F.plie + 6) return null; const v = vue(t), w = b("vide"), fait = t >= CLIC + 2.5, gros = v.s > 2.85 && t >= F.oui, msg = arrive(t, SORT + 6, 12);
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, background: "#fff", opacity: borne((t - F.fiche - 2) / 4) * (1 - borne((t - F.plie) / 5)) }}><div style={{ position: "absolute", left: 0, top: 0, width: w.l, height: w.h, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
    <Img src={src("vide")} style={{ position: "absolute", left: 0, top: 0, width: w.l, height: w.h, clipPath: t > CLIC + 2 ? `inset(0 0 ${w.h - b("venir").y + 5}px 0)` : undefined }} />
    {[4, 5, 6].map((k, i) => <Lueur key={k} q={b(`lu${k}`)} j={5} r={6} f={0.17} e={arrive(t, ALLUME + i * 7, 9)} o={t >= ALLUME + i * 7 ? 1 : 0} />)}
    <Piece nom="boite" o={borne((t - PHRASE + 5) / 3)} rond={4} /><Ecrit nom="texte" cle="silence" n={14} de={PHRASE} pas={2.5} />
    <Piece nom="oui" o={borne((t - CHOIX) / 2.4)} dy={(1 - arrive(t, CHOIX, 9)) * 9} rond={5} /><Piece nom="non" o={borne((t - CHOIX - 4) / 2.4)} dy={(1 - arrive(t, CHOIX + 4, 9)) * 9} rond={5} /><Piece nom="prepare" o={fait ? 1 : 0} rond={5} />
    {gros && <Img src={src(fait ? "gros-prepare" : "gros")} style={{ position: "absolute", left: b("gros").x, top: b("gros").y, width: b("gros").l, height: b("gros").h }} />}
    {t > CLIC && t < SORT + 3 && <Onde t={t} q={b("oui")} de={CLIC} />}
    <Piece nom="message" o={borne((t - SORT - 6) / 3)} dy={(1 - msg) * 40} /><Ecrit nom="corps" cle="silence-msg" n={14} de={ECRIT} pas={2.6} />
    <Piece nom="valider" o={borne((t - ENVOI) / 2.4)} dy={(1 - arrive(t, ENVOI, 9)) * 9} />{t > VALIDE && <Onde t={t} q={{ ...b("valider"), l: 140 }} de={VALIDE} />}<Lueur q={b("attend")} j={5} r={6} f={0.13} filet o={borne((t - ENVOI - 8) / 2)} /><Piece nom="attend" o={borne((t - ENVOI - 8) / 2)} fondu />
  </div></div>; };
/** L'onde du clic, dans le bouton. */
const Onde: React.FC<{ t: number; q: Boite; de: number }> = ({ t, q, de }) => { const e = arrive(t, de, 12); return <div style={{ position: "absolute", left: q.x, top: q.y, width: q.l, height: q.h, borderRadius: 5, overflow: "hidden" }}><i style={{ position: "absolute", left: q.l * 0.66 - 90, top: q.h * 0.7 - 90, width: 180, height: 180, borderRadius: 90, background: "#fff", opacity: 0.24 * (1 - borne((t - de - 3) / 8)), transform: `scale(${e})` }} /></div>; };

/** Les trois étiquettes, à droite du message, et le curseur : il choisit, il valide. */
export const Dessus: React.FC = () => {
  const t = useI(); if (t < CHOIX || t > F.plie + 12) return null; const v = vue(t), o = b("oui"), va1 = b("valider"), P = [o.x + o.l * 0.66, o.y + o.h * 0.7] as const, [vx, vy] = surScene(SUITE, va1.x + 112, va1.y + va1.h * 0.68), [ox, oy] = surScene(v, ...P), [sx, sy] = surScene(SUITE, ...P);
  const a = va(t, CHOIX + 4, 17), q = va(t, SORT + 12, 16), r = va(t, F.valide - 4, 20), s = va(t, VALIDE + 5, 12), x = lie(lie(lie(1190, ox, a), 1090, q), vx, r), y = lie(lie(lie(790, oy, a), 790, q), vy, r) + s * 260; void sx; void sy;
  const k = lie(0.66, 1.25, va(t, F.oui + 2, 11) * (1 - va(t, SORT, 12))) - 0.1 * clic(t, CLIC) - 0.09 * clic(t, VALIDE), L = SORT + 8;
  return <>{t > L && <><Etiquette x={994} y={455} de={ECRIT + 8} a={F.plie - 3} mots="Depuis votre adresse" /><Etiquette x={994} y={534} de={ECRIT + 27} a={F.plie - 2} mots="Sa commande habituelle" /><Etiquette x={994} y={598} de={ENVOI + 12} a={F.plie - 1} mots="Rien ne part sans vous" /></>}{y < 785 && <Curseur x={x} y={y} k={k} />}</>; };
