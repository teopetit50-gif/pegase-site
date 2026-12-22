import React from "react";
import { ArrowUp, DraftingCompass, Store, Warehouse } from "lucide-react";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, melange, mix, q, ROUGE, useT } from "./base5";
import { am } from "./Cartes";

/** La barre de demande : 1560 × 150, texte de 58. Elle est écrite, effacée, réécrite ; ses mots utiles deviennent des pilules. */
export const LB = 1560, HB = 150, TAILLE = 58, X0 = 150, PLUS = 98;
const W = { sommes: 356.7, gro: 244.3, avec: 144.5, dep: 296.6, point: 11.1, un: 71.8, cab: 493 };
export const FR = 0.04, D1 = 9.42;                                     // une lettre toutes les 40 ms
export const P1 = D1 + 22 * FR + 0.04, P2 = D1 + 40 * FR + 0.06;       // « grossistes » et « deux dépôts » deviennent des pilules
export const EFF = 21.5, D2 = 22.36, P3 = D2 + 24 * FR + 0.08;         // on efface, on retape
/** Abscisse du curseur de saisie, dans la barre. */
export const curseur = (t: number) => {
  const pl = (d: number, a: number) => PLUS * am(t, d, 0.07) * (1 - q(t, a, 0.06, E.doux));
  if (t < EFF) { const n = (t - D1) / FR, seg = (a: number, l: number, w: number) => Math.min(1, Math.max(0, (n - a) / l)) * w; return X0 + seg(0, 12, W.sommes) + seg(12, 10, W.gro) + pl(P1, 99) + seg(22, 7, W.avec) + seg(29, 11, W.dep) + pl(P2, 99) + seg(40, 1, W.point); }
  const n = (t - D2) / FR, s = (a: number, l: number, w: number) => Math.min(1, Math.max(0, (n - a) / l)) * w, e = (a: number, d: number, w: number) => (1 - Math.min(1, Math.max(0, (t - a) / d))) * w;
  return X0 + W.sommes + e(EFF + 0.34, 0.16, W.gro) + PLUS * (1 - q(t, EFF + 0.3, 0.06, E.doux)) + e(EFF + 0.24, 0.08, W.avec) + e(EFF + 0.04, 0.18, W.dep) + PLUS * (1 - q(t, EFF + 0.02, 0.06, E.doux)) + s(0, 3, W.un) + s(3, 21, W.cab) + PLUS * am(t, P3, 0.07) + s(24, 1, W.point);
};
export const centrePilule = { gro: X0 + W.sommes + (W.gro + PLUS) / 2, dep: X0 + W.sommes + W.gro + PLUS + W.avec + (W.dep + PLUS) / 2, cab: X0 + W.sommes + W.un + (W.cab + PLUS) / 2 };

/** Lettres tapées : elles arrivent en rouge et se posent en noir. `a` : instant où l'effacement atteint ce morceau, `da` : sa durée. */
const Tape: React.FC<{ texte: string; de: number; a?: number; da?: number; couleur?: string }> = ({ texte, de, a, da = 0.1, couleur = C.encre }) => { const t = useT(), L = [...texte]; return <>{L.map((c, i) => { const d = de + i * FR; if (t < d) return null; if (a !== undefined && t >= a + ((L.length - 1 - i) / L.length) * da) return null; const k = q(t, d, 0.16); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: 0.25 + 0.75 * k, color: melange(ROUGE, couleur, q(t, d + 0.05, 0.42, E.doux)), filter: k < 0.9 ? `blur(${(1 - k) * 4}px)` : undefined, transform: k < 1 ? `translateY(${(1 - k) * 7}px)` : undefined }}>{c}</span>; })}</>; };
/** Le mot qui agit. `p` : il devient pilule ; `envoi` : l'impulsion part. */
const MotPilule: React.FC<{ I: typeof Store; p: number; a?: number; lueur: number; children: React.ReactNode }> = ({ I, p, a, lueur, children }) => { const t = useT(), k = am(t, p, 0.07) * (a === undefined ? 1 : 1 - q(t, a, 0.06, E.doux)), c = t < p ? 0 : 1 - q(t, p, 0.55, E.doux); return (
  <span style={{ position: "relative", display: "inline-flex", alignItems: "center", height: 88, borderRadius: 50, paddingLeft: 76 * k, paddingRight: 22 * k, background: alpha(ROUGE, (0.075 + 0.1 * c + 0.05 * lueur) * k), boxShadow: `inset 0 0 0 ${2.2 * k}px ${alpha(ROUGE, 0.2 + 0.5 * lueur)}, 0 0 0 ${16 * c * k}px ${alpha(ROUGE, 0.1 * c)}, 0 8px 34px ${alpha(ROUGE, 0.3 * lueur)}`, verticalAlign: "middle", top: -3 }}>
    {k > 0.02 ? <span style={{ position: "absolute", left: 13, top: 18, width: 52, height: 52, borderRadius: 40, background: ROUGE, display: "grid", placeItems: "center", transform: `scale(${k})` }}><I size={29} color="#fff" strokeWidth={2.2} /></span> : null}<span style={{ position: "relative", top: 1, whiteSpace: "pre" }}>{children}</span></span>); };

/** `n` : naissance (0 : la seule tuile ; 1 : la barre entière). `appui` : pression sur le bouton. `lueurs` : pilules allumées. */
export const Barre: React.FC<{ n: number; appui?: number; lueurs?: [number, number, number]; repli?: number }> = ({ n, appui = 0, lueurs = [0, 0, 0], repli = 0 }) => {
  const t = useT(), bo = 33 * (1 - n), w = mix(84, LB, n), clig = (t < D1 + 41 * FR || (t > EFF - 0.3 && t < D2 + 25 * FR)) || Math.floor(t * 2.2) % 2 === 0, second = t >= D2, o = 1 - q(repli, 0, 0.4, E.doux);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: bo + w, height: HB, fontFamily: "'Inter', sans-serif", fontSize: TAILLE, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1, color: C.encre }}>
      <div style={{ position: "absolute", left: bo, top: bo, width: w, height: HB - 2 * bo, borderRadius: mix(19, 44, n), background: "#fff", boxShadow: `0 34px 84px rgba(60,24,26,${0.17 * n}), 0 6px 18px rgba(60,24,26,${0.08 * n}), 0 0 0 1px rgba(60,40,40,${0.05 * n})` }} />
      <div style={{ position: "absolute", left: 33, top: 33 }}><Tuile taille={84} eclat={0.35} /></div>
      <div style={{ position: "absolute", left: X0, right: 130 * n, top: 0, height: HB, overflow: "hidden", opacity: o }}><div style={{ display: "flex", alignItems: "center", height: HB, whiteSpace: "pre" }}>
        <Tape texte="Nous sommes " de={D1} />
        {t < EFF + 0.52 ? <><MotPilule I={Store} p={P1} a={EFF + 0.3} lueur={lueurs[0]}><Tape texte="grossistes" de={D1 + 12 * FR} a={EFF + 0.34} da={0.16} /></MotPilule><Tape texte=", avec " de={D1 + 22 * FR} a={EFF + 0.24} da={0.08} /><MotPilule I={Warehouse} p={P2} a={EFF + 0.02} lueur={lueurs[1]}><Tape texte="deux dépôts" de={D1 + 29 * FR} a={EFF + 0.04} da={0.18} /></MotPilule><Tape texte="." de={D1 + 40 * FR} a={EFF} da={0.02} /></> : null}
        {second ? <><Tape texte="un " de={D2} /><MotPilule I={DraftingCompass} p={P3} lueur={lueurs[2]}><Tape texte="cabinet d’architectes" de={D2 + 3 * FR} /></MotPilule><Tape texte="." de={D2 + 24 * FR} /></> : null}
        {t > D1 - 0.12 ? <span style={{ width: 4, height: 66, borderRadius: 3, background: ROUGE, marginLeft: 4, opacity: clig ? 1 : 0, flexShrink: 0 }} /> : null}
      </div></div>
      <div style={{ position: "absolute", right: 33, top: 33, width: 84, height: 84, borderRadius: 50, background: melange("#eceae8", ROUGE, q(t, P2, 0.3, E.doux)), display: "grid", placeItems: "center", opacity: q(n, 0.7, 0.3, (x) => x) * o, transform: `scale(${1 - 0.12 * appui})`, boxShadow: `0 10px 28px ${alpha(ROUGE, 0.32 * q(t, P2, 0.3, E.doux))}` }}><ArrowUp size={42} strokeWidth={2.5} color={melange("#9b9896", "#ffffff", q(t, P2, 0.3, E.doux))} /></div>
    </div>);
};
