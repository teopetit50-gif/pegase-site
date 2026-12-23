import React from "react";
import { Ombre } from "../../kit/ombre";
import { Curseur, T } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { piste } from "../film/suit";
import { clic, entre, main } from "../travail/base";
import { arrive, borne, F, part, Phrase, VIF } from "./base";

/* ── La petite fenêtre des personnes. D'après `projet`, 10,1 à 13,4 s : rayon 12, filet chaud, champ gris sans bord, bouton rond qui passe du gris au noir.
      Un objet, pas un tableau de bord : pas de menu, pas de colonnes, pas de visages. ── */
const L = 540, X = 370, Y = 164, LISTE = 166, RANG = 47, H0 = LISTE + 4 * RANG + 28;
const TEXTE = "#2b2927", DOUX = "#85827d", FILET = "#e9e7e3";
const EQUIPE: [string, string, string][] = [["AM", "Alice", "Administration"], ["AB", "Adam", "Achats"], ["PG", "Paul", "Livraisons"], ["RL", "Rémi", "Entretien"]];
const Rang: React.FC<{ k: number; i: string; nom: string; role: string; vif?: boolean }> = ({ k, i, nom, role, vif }) => (
  <div style={{ position: "absolute", left: 26, top: LISTE + k * RANG, width: L - 52, height: RANG }}>
    {k > 0 && <i style={{ position: "absolute", left: 14, top: 0, width: L - 80, height: 1, background: "#f0eeeb" }} />}
    <span style={{ position: "absolute", left: 14, top: 9.5, width: 28, height: 28, borderRadius: 14, background: vif ? VIF : "#efedea" }}><T x={14} y={13.6} t={11.2} g={600} a="c" c={vif ? "#fff" : "#6b6863"} e={0.01}>{i}</T></span>
    <span style={{ position: "absolute", left: 54, top: 0, height: RANG, display: "flex", alignItems: "center", gap: 9, fontSize: 16.8, letterSpacing: "-.012em", whiteSpace: "nowrap", color: TEXTE, fontWeight: 480 }}>{nom}<span style={{ color: DOUX, fontWeight: 400, fontSize: 15.6 }}>{role}</span></span>
  </div>
);
/** `lettres` : ce qui est tapé dans le champ. `plus` : 0 puis 1, la ligne de Maya s'ouvre. */
const Fenetre: React.FC<{ lettres?: string; barre?: boolean; pret?: boolean; appui?: number; plus?: number; maya?: number; dy?: number }> = ({ lettres = "", barre, pret, appui = 0, plus = 0, maya = 0, dy = 0 }) => {
  const h = H0 + RANG * plus;
  return <div style={{ position: "absolute", left: X, top: Y, width: L, height: h }}>
    <Ombre l={L} h={h} dy={26} flou={56} retrait={22} c="58,46,34" o={0.2} /><Ombre l={L} h={h} dy={4} flou={14} retrait={3} c="58,46,34" o={0.07} />
    <svg width={L} height={H0 + RANG} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={0.5} y={0.5} width={L - 1} height={h - 1} rx={12} fill="#fff" stroke="#e6e3de" /><rect x={26.5} y={LISTE - 0.5} width={L - 53} height={RANG * (4 + plus) + 1} rx={9} fill="#fff" stroke={FILET} /></svg>
    <T x={26} y={33} t={17.8} g={550} c={TEXTE} e={-0.015}>Ajouter une personne</T><T x={L - 26} y={33.4} t={15} c={DOUX} a="d" e={-0.01}>Maison Laurent SAS</T>
    <span style={{ position: "absolute", left: 26, top: 62, width: 376, height: 44, borderRadius: 8, background: "#f6f5f3" }}>{lettres ? null : <T x={15} y={22} t={16.8} c="#aeaba6" e={-0.01}>Prénom et nom</T>}
      <span style={{ position: "absolute", left: 15, top: 0, height: 44, display: "flex", alignItems: "center", fontSize: 16.8, letterSpacing: "-.01em", whiteSpace: "pre", color: TEXTE }}>{lettres}{barre && <i style={{ width: 1.6, height: 21, marginLeft: 1.5, background: TEXTE }} />}</span></span>
    <span style={{ position: "absolute", left: 414, top: 62, width: 100, height: 44, borderRadius: 22, background: pret ? "#1f1d1b" : "#b9b6b1", transform: `scale(${1 - 0.05 * appui})` }}><T x={50} y={22} t={16.2} g={550} c="#fff" a="c" e={-0.01}>Ajouter</T></span>
    <T x={26} y={134} t={15} c={DOUX} e={-0.008}>Son compte est ouvert le jour même.</T>
    {EQUIPE.map(([i, n, r], k) => <Rang key={n} k={k} i={i} nom={n} role={r} />)}
    {maya > 0 && <div style={{ position: "absolute", inset: 0, opacity: maya, transform: `translateY(${dy}px)` }}><Rang k={4} i="MM" nom="Maya" role="Comptabilité" vif /></div>}
  </div>;
};

/* ── « Il lui faut un compte. » ── */
const NOM = "Maya Martin", TITRE_Y = 102, TITRE_T = 44;
export const Compte: React.FC = () => {
  const t = useI(), A = F.compte, Z = F.combien, FR = A + 54, PAS = 2.7, FINI = FR + NOM.length * PAS, CLIC = A + 104; if (t < A || t >= Z) return null;
  const n = Math.max(0, Math.min(NOM.length, Math.floor((t - FR) / PAS) + 1)), e = entre(t, A + 12), p = part(t, Z, "recule"), m = main(t, [[0, 0, 1010, 770], [A + 72, A + 97, X + 497, Y + 91], [CLIC + 60, CLIC + 61, X + 497, Y + 91]]);
  return <PlanI de={A} a={Z}><div style={{ position: "absolute", inset: 0, opacity: p.o }}><Recul s={p.s}>
    <Phrase mots="Il lui faut un compte." de={A + 2} pas={2.8} y={TITRE_Y} t={TITRE_T} />
    {t > A + 12 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: borne((t - A - 12) / 3.5), transformOrigin: `640px ${Y + H0 / 2}px`, transform: `translateY(${70 * e}px) scale(${1 - 0.2 * e})` }}><Fenetre lettres={NOM.slice(0, n)} barre={t > FR - 7 && t < FINI + 4} pret={t >= FINI} appui={clic(t, CLIC)} /></div>}
    {m.y < 765 && <Curseur x={m.x} y={m.y} k={0.5 - 0.05 * clic(t, CLIC)} />}
  </Recul></div></PlanI>;
};
/* ── « Le forfait ne compte pas les personnes. » : la même fenêtre revient, une ligne de plus ── */
const OUVRE: [number, number][] = [[-2, 0], [0, 0], [2, 0.05], [4, 0.24], [5, 0.42], [6, 0.6], [7, 0.74], [8, 0.84], [10, 0.945], [12, 0.985], [14, 1], [18, 1]];
export const Personnes: React.FC = () => {
  const t = useI(), A = F.personnes, Z = F.alpes, R = A + 30; if (t < A || t >= Z) return null;
  const p = part(t, Z, "monte");
  return <PlanI de={A} a={Z}><div style={{ position: "absolute", inset: 0, opacity: p.o }}><Recul s={1} dy={p.y}>
    <Phrase mots="Le forfait ne compte pas les personnes." de={A + 2} pas={2.6} y={TITRE_Y} t={TITRE_T} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: borne((t - A) / 4), transformOrigin: `640px ${Y + H0 / 2}px`, transform: `scale(${1 - 0.14 * entre(t, A)})` }}><Fenetre plus={piste(t - R, OUVRE)} maya={borne((t - R - 4) / 5)} dy={(1 - arrive(t, R + 4, 10)) * 9} /></div>
    <T x={640} y={642} t={21} a="c" c="#7b7873" e={-0.018} style={{ opacity: borne((t - A - 44) / 6) }}>Un forfait par société, utilisateurs illimités</T>
  </Recul></div></PlanI>;
};
