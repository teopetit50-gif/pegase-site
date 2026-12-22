import React from "react";
import { ArrowUp, DraftingCompass, Store, Warehouse } from "lucide-react";
import { Puce } from "../../kit/Cartes";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, melange, mix, q, ROUGE, useT } from "./base5";
import { am } from "./Cartes";

/** La barre de demande : 1560 × 150, texte de 58. Elle est écrite, effacée, réécrite ; ses mots utiles deviennent des pilules. */
export const LB = 1560, HB = 150, TAILLE = 58, X0 = 150, PLUS = 98;
const W = { sommes: 356.7, gro: 244.3, avec: 144.5, dep: 296.6, point: 11.1, un: 71.8, cab: 493 };
export const FR = 0.043, D1 = 9.26;                                    // une lettre toutes les 43 ms
export const P1 = D1 + 22 * FR + 0.04, P2 = D1 + 40 * FR + 0.06;       // « grossistes » et « deux dépôts » deviennent des pilules
/** On efface « deux dépôts. » (E1), un temps, « , avec » et « grossistes » (E2), puis on retape (D2). */
export const EFF = 21.5, E2 = EFF + 0.48, D2 = 22.5, P3 = D2 + 24 * FR + 0.07;
/** Abscisse du curseur de saisie, dans la barre. */
export const curseur = (t: number) => {
  const pl = (d: number, a: number) => PLUS * am(t, d, 0.07) * (1 - q(t, a, 0.06, E.doux));
  if (t < EFF) { const n = (t - D1) / FR, seg = (a: number, l: number, w: number) => Math.min(1, Math.max(0, (n - a) / l)) * w; return X0 + seg(0, 12, W.sommes) + seg(12, 10, W.gro) + pl(P1, 99) + seg(22, 7, W.avec) + seg(29, 11, W.dep) + pl(P2, 99) + seg(40, 1, W.point); }
  const n = (t - D2) / FR, s = (a: number, l: number, w: number) => Math.min(1, Math.max(0, (n - a) / l)) * w, e = (a: number, d: number, w: number) => (1 - Math.min(1, Math.max(0, (t - a) / d))) * w;
  return X0 + W.sommes + e(E2 + 0.14, 0.2, W.gro) + PLUS * (1 - q(t, E2 + 0.1, 0.06, E.doux)) + e(E2, 0.1, W.avec) + e(EFF + 0.04, 0.2, W.dep) + PLUS * (1 - q(t, EFF + 0.02, 0.06, E.doux)) + s(0, 3, W.un) + s(3, 21, W.cab) + PLUS * am(t, P3, 0.07) + s(24, 1, W.point);
};
export const centrePilule = { gro: X0 + W.sommes + (W.gro + PLUS) / 2, dep: X0 + W.sommes + W.gro + PLUS + W.avec + (W.dep + PLUS) / 2, cab: X0 + W.sommes + W.un + (W.cab + PLUS) / 2 };

/** Lettres tapées : elles arrivent en rouge et se posent en noir. `a` : instant où l'effacement atteint ce morceau, `da` : sa durée. */
const Tape: React.FC<{ texte: string; de: number; a?: number; da?: number; couleur?: string }> = ({ texte, de, a, da = 0.1, couleur = C.encre }) => { const t = useT(), L = [...texte]; return <>{L.map((c, i) => { const d = de + i * FR; if (t < d) return null; if (a !== undefined && t >= a + ((L.length - 1 - i) / L.length) * da) return null; const k = q(t, d, 0.16); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: 0.25 + 0.75 * k, color: melange(ROUGE, couleur, q(t, d + 0.05, 0.42, E.doux)), filter: k < 0.9 ? `blur(${(1 - k) * 4}px)` : undefined, transform: k < 1 ? `translateY(${(1 - k) * 7}px)` : undefined }}>{c}</span>; })}</>; };
/** Le mot qui agit. `p` : il devient pilule ; `envoi` : l'impulsion part. */
const MotPilule: React.FC<{ I: typeof Store; p: number; a?: number; lueur: number; children: React.ReactNode }> = ({ I, p, a, lueur, children }) => { const t = useT(), k = am(t, p, 0.07) * (a === undefined ? 1 : 1 - q(t, a, 0.06, E.doux)), c = t < p ? 0 : 1 - q(t, p, 0.55, E.doux); return (
  <span style={{ position: "relative", display: "inline-flex", alignItems: "center", height: 88, borderRadius: 50, paddingLeft: 76 * k, paddingRight: 22 * k, background: `linear-gradient(180deg,${alpha(ROUGE, (0.05 + 0.1 * c + 0.05 * lueur) * k)},${alpha(ROUGE, (0.095 + 0.1 * c + 0.06 * lueur) * k)})`, boxShadow: `inset 0 0 0 ${2 * k}px ${alpha(ROUGE, 0.17 + 0.5 * lueur)}, inset 0 ${3.5 * k}px 0 rgba(255,255,255,${0.75 * k}), 0 0 0 ${8 * c * k}px ${alpha(ROUGE, 0.07 * c)}, 0 ${10 * k}px ${22 * k}px -10px ${alpha(ROUGE, (0.26 + 0.4 * lueur) * k)}`, verticalAlign: "middle", top: -3 }}>
    {k > 0.02 ? <span style={{ position: "absolute", left: 12, top: 16, transform: `scale(${k * Math.min(1, Math.max(0, (76 * k - 42) / 34))}) rotate(${(1 - k) * -40}deg)` }}><Puce taille={56} couleurs={["#ee3353", "#c00026"]} rond><I size={31} strokeWidth={2.1} /></Puce></span> : null}<span style={{ position: "relative", top: 1, whiteSpace: "pre" }}>{children}</span></span>); };

/** `n` : naissance (0 : la seule tuile ; 1 : la barre entière). `appui` : pression sur le bouton. `lueurs` : pilules allumées. */
export const Barre: React.FC<{ n: number; appui?: number; lueurs?: [number, number, number]; repli?: number }> = ({ n, appui = 0, lueurs = [0, 0, 0], repli = 0 }) => {
  const t = useT(), bo = 33 * (1 - n), w = mix(84, LB, n), clig = (t < D1 + 41 * FR || (t > EFF - 0.3 && t < D2 + 25 * FR)) || Math.floor(t * 2.2) % 2 === 0, second = t >= D2, o = 1 - q(repli, 0, 0.4, E.doux);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: bo + w, height: HB, fontFamily: "'Inter', sans-serif", fontSize: TAILLE, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1, color: C.encre }}>
      <div style={{ position: "absolute", left: bo, top: bo, width: w, height: HB - 2 * bo, borderRadius: mix(19, 44, n), background: "linear-gradient(180deg,#ffffff,#fdfdfe)", boxShadow: `0 0 0 1px rgba(24,24,32,${0.055 * n}), 0 3px 7px rgba(40,20,26,${0.06 * n}), 0 54px 90px -30px rgba(40,20,26,${0.34 * n}), 0 18px 40px -14px rgba(40,20,26,${0.12 * n}), inset 0 2px 0 #fff` }} />
      <div style={{ position: "absolute", left: 33, top: 33 }}><Tuile taille={84} eclat={0.35} /></div>
      <div style={{ position: "absolute", left: X0, right: 130 * n, top: 0, height: HB, overflow: "hidden", opacity: o }}><div style={{ display: "flex", alignItems: "center", height: HB, whiteSpace: "pre" }}>
        <Tape texte="Nous sommes " de={D1} />
        {t < E2 + 0.36 ? <><MotPilule I={Store} p={P1} a={E2 + 0.1} lueur={lueurs[0]}><Tape texte="grossistes" de={D1 + 12 * FR} a={E2 + 0.14} da={0.2} /></MotPilule><Tape texte=", avec " de={D1 + 22 * FR} a={E2} da={0.1} /><MotPilule I={Warehouse} p={P2} a={EFF + 0.02} lueur={lueurs[1]}><Tape texte="deux dépôts" de={D1 + 29 * FR} a={EFF + 0.04} da={0.2} /></MotPilule><Tape texte="." de={D1 + 40 * FR} a={EFF} da={0.02} /></> : null}
        {second ? <><Tape texte="un " de={D2} /><MotPilule I={DraftingCompass} p={P3} lueur={lueurs[2]}><Tape texte="cabinet d’architectes" de={D2 + 3 * FR} /></MotPilule><Tape texte="." de={D2 + 24 * FR} /></> : null}
        {t > D1 - 0.12 ? <span style={{ width: 4, height: 66, borderRadius: 3, background: ROUGE, marginLeft: 4, opacity: clig ? 1 : 0, flexShrink: 0 }} /> : null}
      </div></div>
      <div style={{ position: "absolute", right: 33, top: 33, width: 84, height: 84, borderRadius: 27, background: `linear-gradient(180deg,${melange("#f3f3f6", "#e5183f", q(t, P2, 0.3, E.doux))},${melange("#e9e9ed", "#bd0027", q(t, P2, 0.3, E.doux))})`, display: "grid", placeItems: "center", opacity: q(n, 0.7, 0.3, (x) => x) * o, transform: `scale(${1 - 0.12 * appui})`, boxShadow: `inset 0 2px 0 rgba(255,255,255,.34), 0 0 0 1px ${alpha(ROUGE, 0.5 * q(t, P2, 0.3, E.doux))}, 0 ${16 - 10 * appui}px ${30 - 16 * appui}px -9px ${alpha(ROUGE, 0.62 * q(t, P2, 0.3, E.doux))}` }}><ArrowUp size={42} strokeWidth={2.5} color={melange("#9b9896", "#ffffff", q(t, P2, 0.3, E.doux))} /></div>
    </div>);
};
