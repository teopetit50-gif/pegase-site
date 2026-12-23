import React from "react";
import { BOITES, Morceau } from "../../kit/omega";
import { arrive, borne, Curseur } from "../extrait/base";
import { Cache, Ombre, Posee } from "../equipes/base";
import { mele, PlanI, useI } from "../film/pieces";
import { clic, glisse, main, voyage } from "../travail/base";
import { B, BH, BL, F, HM, METIERS, Metier, NOIR, ORANGE, pose, VUE_BOUTON } from "./base";

/* ── 2. Le bouton d'un logiciel quelconque : gris, sans rien autour. La flèche arrive, s'arrête juste avant, repart. Une seule hésitation. ── */
export const Gris: React.FC = () => {
  const t = useI(), A = F.gris, m = main(t, [[0, 0, 1010, 780], [A + 6, A + 28, 716, 440], [A + 46, A + 68, 1010, 790]]);
  return <PlanI de={A} a={F.part}>
    <div style={{ position: "absolute", left: 640 - BL / 2, top: 360 - BH / 2, width: BL, height: BH, borderRadius: 10, background: "#e9eaec", boxShadow: "inset 0 0 0 2px #d3d5d8", display: "grid", placeItems: "center", fontSize: 40, fontWeight: 500, letterSpacing: "-.025em", color: "#6b6f75", ...pose(t, A) }}>Envoyer la réponse</div>
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.95} />}
  </PlanI>;
};

/* ── 5. Cinq métiers ; un seul se remplit, et sa vidéo arrive. La carte est celle de /formation. ── */
const V = { x: 292, y: 142, l: 696, h: 392 }, S = 0.6, FX = (V.l - 840 * S) / 2, FY = (V.h - 509 * S) / 2;
export const Videos: React.FC = () => {
  const t = useI(), A = F.metiers, Z = F.dossiers, R = A + 22, D = A + 32; if (t < A || t >= Z) return null;
  const plein = arrive(t, R, 6), q = glisse(t, D - 4), sort = 1 - borne((t - D) / 4), ec = arrive(t, D + 9, 12), L = D + 25, c = L + 20, joue = borne((t - L) / 66);
  const m = main(t, [[0, 0, FX + 640 * S, FY + 560 * S], [L, L + 16, FX + 752 * S, FY + 481 * S]]), [, cx, cy, cl] = METIERS[2];
  return <PlanI de={A} a={Z}>
    {METIERS.map(([nom, x, y, l], k) => k === 2 ? null : <div key={nom} style={{ position: "absolute", left: x, top: y, ...(sort < 1 ? { opacity: sort } : pose(t, A + [0, 2, 0, 3, 1][k])) }}><Metier nom={nom} l={l} plein={0} /></div>)}
    {t > D + 8 && <div style={{ position: "absolute", left: V.x, top: V.y, width: V.l, height: V.h, opacity: borne((t - D - 9) / 4), transform: `translateY(${(1 - ec) * 46}px)` }}>
      <Ombre l={V.l} h={V.h} /><div style={{ position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden", background: "linear-gradient(162deg,#fdebe0 0%,#fbd3bb 48%,#f6a878 100%)" }}>
        <Posee nom="essai" x={FX} y={FY} s={S} ombre={0.8}>{t >= c + 2 && <Morceau nom="essai-validee" />}<i style={{ position: "absolute", left: B.x, top: B.y, width: B.l, height: B.h, borderRadius: 5, background: "#fff", opacity: 0.25 * clic(t, c) }} /></Posee>
        {t > L && <Curseur x={m.x} y={m.y} k={0.4 - 0.05 * clic(t, c)} />}
        <i style={{ position: "absolute", left: 0, bottom: 0, width: V.l, height: 6, background: "rgba(255,255,255,.55)", opacity: borne((t - L) / 3) }} /><i style={{ position: "absolute", left: 0, bottom: 0, width: V.l, height: 6, background: ORANGE, transformOrigin: "0 50%", transform: `scaleX(${joue * 0.62})` }} />
      </div>
      <span style={{ position: "absolute", right: 22, bottom: 24, width: 52, height: 52, borderRadius: 26, background: "#fff", boxShadow: "0 1px 3px rgba(40,34,28,.16)", display: "grid", placeItems: "center", transform: `scale(${1 - 0.1 * clic(t, L - 2)})` }}><svg width={22} height={22} viewBox="0 0 22 22" fill={NOIR}>{t < L ? <path d="M6 3.4v15.2a1 1 0 0 0 1.5.86l12-7.6a1 1 0 0 0 0-1.72l-12-7.6A1 1 0 0 0 6 3.4z" /> : <><rect x={5} y={4} width={4} height={14} rx={1.2} /><rect x={13} y={4} width={4} height={14} rx={1.2} /></>}</svg></span>
    </div>}
    {t > D + 11 && <div style={{ position: "absolute", left: 0, width: 1280, top: 566, textAlign: "center", fontSize: 38, fontWeight: 600, letterSpacing: "-.04em", color: NOIR, opacity: borne((t - D - 12) / 4), transform: `translateY(${(1 - arrive(t, D + 12, 12)) * 46}px)` }}>Répondre à un mail préparé</div>}
    <div style={{ position: "absolute", left: cx, top: cy, ...(t < D - 4 ? pose(t, A + 1) : { transformOrigin: `${cl / 2}px ${HM / 2}px`, transform: `translate(${(640 - cx - cl / 2) * q}px,${(98 - cy - HM / 2) * q}px) scale(${1 - 0.42 * q})` }) }}><Metier nom="Commercial" l={cl} plein={plein} /></div>
  </PlanI>;
};

/* ── 6. Les vrais dossiers : la fenêtre « Demande client » de l'accueil, entière ; puis son bouton, seul, au cadrage du plan 2. ── */
const PETIT = { s: S, x: 640 - 420 * S, y: 360 - 254.5 * S }, LOIN = { s: 1.24, x: 640 - 420 * 1.24, y: 360 - 254.5 * 1.24 };
export const Fenetre: React.FC = () => {
  const t = useI(), A = F.fenetre, Z = F.clique; if (t < A || t >= Z) return null;
  const q = glisse(t, A + 54), v = voyage(q, voyage(glisse(t, A - 8), PETIT, LOIN), VUE_BOUTON), seul = borne(q * 1.7);
  return <PlanI de={A} a={Z}><div style={{ opacity: borne((t - A + 0.6) / 3) }}><Posee nom="essai" {...v} ombre={1 - seul}><Cache x={-1} y={-1} l={842} h={511} o={seul} /><Morceau nom="essai-bouton" /></Posee></div></PlanI>;
};

/* ── 7, 8, 12, 13. Le même bouton, au même endroit. ── */
const Reel: React.FC<{ etat: string; v?: typeof VUE_BOUTON; appui?: number; children?: React.ReactNode }> = ({ etat, v = VUE_BOUTON, appui = 0, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 840, height: 509, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}><Morceau nom={etat} k={1 - 0.025 * appui} />{children}</div>
);
export const Clique: React.FC = () => {
  const t = useI(), A = F.bouton, C = A + 27, m = main(t, [[0, 0, 1010, 780], [A + 3, A + 24, 730, 384], [C + 9, C + 29, 1010, 790]]);
  return <PlanI de={A} a={F.rien}><Reel etat={t >= C + 2 ? "essai-validee" : "essai-bouton"} appui={clic(t, C)} />{m.y < 775 && <Curseur x={m.x} y={m.y} k={0.95 - 0.09 * clic(t, C)} />}</PlanI>;
};
const M = BOITES["essai-mention"], MILIEU = (M.x + B.x + B.l) / 2, VUE_MENTION = { s: 2.9, x: 640 - MILIEU * 2.9, y: 360 - (B.y + B.h / 2) * 2.9 };
export const Fermes: React.FC = () => { const t = useI(), A = F.fermes, q = glisse(t, A - 3); return <PlanI de={A} a={F.droit}><Reel etat="essai-validee" v={voyage(q, VUE_BOUTON, VUE_MENTION)}><div style={{ opacity: borne((q - 0.35) / 0.5) }}><Morceau nom="essai-mention" /></div></Reel></PlanI>; };
export const Dernier: React.FC = () => {
  const t = useI(), A = F.dernier, C = A + 19, m = main(t, [[0, 0, 1010, 780], [A, A + 16, 730, 384], [C + 8, C + 26, 1010, 790]]);
  return <PlanI de={A} a={F.cette}><Reel etat={t >= C + 2 ? "essai-envoyee" : "essai-bouton"} appui={clic(t, C)} />{m.y < 775 && <Curseur x={m.x} y={m.y} k={0.95 - 0.09 * clic(t, C)} />}</PlanI>;
};

/* ── 11. Le réglage « Envois », dessiné comme sur /formation. ── */
export const Envois: React.FC = () => {
  const t = useI(), A = F.envois, q = glisse(t, A + 16), on = q > 0.5;
  return <PlanI de={A} a={F.encore}><div style={{ position: "absolute", left: 320, top: 296, width: 640, height: 128, borderRadius: 22, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.09), 0 2px 5px rgba(40,34,28,.05), 0 18px 36px -16px rgba(48,38,28,.2)", ...pose(t, A) }}>
    <span style={{ position: "absolute", left: 30, top: 32, width: 64, height: 64, borderRadius: 15, boxShadow: "inset 0 0 0 1.5px #e6e6e0", display: "grid", placeItems: "center" }}><svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="#3b3e42" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" /></svg></span>
    <span style={{ position: "absolute", left: 118, top: 0, height: 128, display: "flex", alignItems: "center", fontSize: 38, fontWeight: 600, letterSpacing: "-.035em", color: NOIR }}>Envois</span>
    <span style={{ position: "absolute", right: 144, top: 0, height: 128, display: "flex", alignItems: "center", fontSize: 32, fontWeight: 500, letterSpacing: "-.03em", color: on ? NOIR : "#84878b" }}>{on ? "Ouverts" : "Fermés"}</span>
    <span style={{ position: "absolute", right: 32, top: 38, width: 90, height: 52, borderRadius: 26, background: mele("#d6d8db", ORANGE, q) }}><i style={{ position: "absolute", left: 5, top: 5, width: 42, height: 42, borderRadius: 21, background: "#fff", boxShadow: "0 1px 3px rgba(20,18,16,.25)", transform: `translateX(${38 * q}px)` }} /></span>
  </div></PlanI>;
};

/* ── 14. Les cinq métiers, remplis d'un même mouvement. ── */
export const Tous: React.FC = () => { const t = useI(), A = F.tous, plein = arrive(t, A + 17, 6); return <PlanI de={A} a={F.logo}>{METIERS.map(([nom, x, y, l], k) => <div key={nom} style={{ position: "absolute", left: x, top: y, ...pose(t, A + [0, 2, 1, 3, 1][k]) }}><Metier nom={nom} l={l} plein={plein} /></div>)}</PlanI>; };
