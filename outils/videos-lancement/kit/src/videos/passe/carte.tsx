import React from "react";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, ENCRE, O, Rond, T } from "../extrait/base";
import { mele, useI } from "../film/pieces";

/**
 * LA CARTE DE CONNEXION : un seul objet du début à la fin, toujours au centre. C'est son contenu qui change.
 * D'abord le mot de passe, puis le code, puis la liste des accès. Le fil du film est son bouton : il s'allume, ou il reste gris.
 */
export const LC = 620, HC = 318, MARGE = 36, CHAMP = { y: 104, h: 92 }, BOUTON = { x: LC - MARGE - 164, y: 226, l: 164, h: 58 }, CASE = { y: 128, h: 74, l: 78, e: 16 };
/** La phrase tapée, et la place de chacune de ses lettres (mesurée dans la police, pour 1 px de corps). */
export const TAPE = "Votre comptable se connecte.";
const XL = [0, 0.589, 1.093, 1.453, 1.752, 2.273, 2.461, 2.959, 3.482, 4.294, 4.818, 5.164, 5.666, 6.214, 6.434, 6.955, 7.143, 7.615, 8.136, 8.324, 8.822, 9.345, 9.863, 10.387, 10.898, 11.377, 11.717, 12.238, 12.396];
/** Dans la carte, la phrase a la largeur des points qui la remplacent : la lettre devient un point presque sans bouger. */
export const CORPS = 34.5, PAS_POINT = 15.6, X0 = MARGE + 26, YP = CHAMP.y + 60;
/** La liste des accès a cinq lignes : la carte grandit pour elle. */
export const HA = 376;
const GRIS = "#85807a", FILET = "#dcd7d1";

export type Contenu = "passe" | "code" | "acces";
type Props = {
  cx: number; cy: number; s: number; heure: string; quoi: Contenu; corps?: number; dy?: number; o?: number;
  /** la frappe de la phrase, puis le moment où la première lettre devient un point */ frappe?: number; points?: number; pas?: number;
  /** les trois derniers points du mot de passe, tapés un à un */ suite?: number[]; /** instant où la carte a changé de contenu */ change?: number;
  vif: boolean; appui?: number; chiffres?: number; coupe?: boolean; bouton?: number;
};
const Avatar: React.FC<{ x: number; y: number; r: number; i: string; pale?: boolean }> = ({ x, y, r, i, pale }) => <><i style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: pale ? "#f6e9df" : "#efece8" }} /><T x={x} y={y} t={r * 0.86} g={600} c={pale ? "#c08a66" : "#5d5852"} a="c" e={-0.02}>{i}</T></>;
export const POINT = 1.05;
const CODE = "482057", EQUIPE: [string, string][] = [["Maya", "M"], ["Hugo", "H"], ["Adam", "A"], ["Paul", "P"], ["Rémi", "R"]];

export const Carte: React.FC<Props> = ({ cx, cy, s, heure, quoi, corps = 1, dy = 0, o = 1, frappe = -1e4, points = -1e4, pas = 1.25, vif, appui = 0, chiffres = -1, coupe, bouton = 1, suite = [], change = -1e4 }) => {
  const t = useI(), n = TAPE.length, tapees = Math.floor((t - frappe) / pas), caret = tapees >= 0 && t < frappe + n * pas + 7, plus = suite.filter((d) => t >= d).length, caret2 = plus > 0 && t < suite[suite.length - 1] + 5;
  const HC0 = HC, h = quoi === "acces" ? HC0 + (HA - HC0) * arrive(t, change, 10) : HC0;
  /** Un morceau du nouveau contenu : il se pose en montant de quelques pixels, l'un après l'autre. */
  const pose = (k: number): React.CSSProperties => { const d = change + k * 1.3; return t > d + 12 ? {} : { opacity: borne((t - d + 0.4) / 3), transform: `translateY(${(1 - arrive(t, d, 8)) * 10}px)` }; };
  return o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: h, transformOrigin: "0 0", transform: `translate(${cx - (LC * s) / 2}px,${cy - (h * s) / 2 + dy}px) scale(${s})`, opacity: o }}>
    <div style={{ position: "absolute", inset: 0, opacity: corps }}><Ombre l={LC} h={h} dy={36} flou={84} retrait={40} c="70,45,25" o={0.34} /><i style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#fff", boxShadow: "0 0 0 1.1px rgba(60,40,25,.1), 0 2px 6px rgba(70,45,25,.05)" }} />
      {quoi === "acces" ? <>
        <T x={MARGE} y={40} t={16.5} c={GRIS} e={-0.012}>Les accès de votre entreprise</T>
        {EQUIPE.map(([nom, i], k) => { const y = 96 + k * 58, non = coupe && k === 1; return <div key={k} style={{ position: "absolute", left: 0, top: 0, width: LC, height: 0, ...pose(1 + k * 1.4) }}>
          {k > 0 && !(coupe && (k === 1 || k === 2)) && <i style={{ position: "absolute", left: MARGE, top: y - 29, width: LC - 2 * MARGE, height: 1, background: "#eee9e3" }} />}
          {non && <i style={{ position: "absolute", left: 14, top: y - 27, width: LC - 28, height: 54, borderRadius: 14, background: "#fff1e7" }} />}
          <Avatar x={MARGE + 17} y={y} r={17} i={i} pale={non} /><T x={MARGE + 48} y={y} t={21} g={500} c={non ? "#b98363" : ENCRE} e={-0.025}>{nom}</T><T x={LC - MARGE} y={y} t={19} g={non ? 600 : 400} c={non ? "#e0682a" : GRIS} a="d" e={-0.015}>{non ? "Coupé" : "Ouvert"}</T></div>; })}
      </> : <>
        <Avatar x={MARGE + 22} y={52} r={22} i="M" /><T x={MARGE + 58} y={41} t={21} g={600} e={-0.03}>Maya</T><T x={MARGE + 58} y={64.5} t={15.5} c={GRIS} e={-0.01}>Comptable</T><T x={LC - MARGE} y={52} t={21} g={500} a="d" e={-0.02} style={{ fontVariantNumeric: "tabular-nums" }}>{heure}</T>
        {quoi === "passe" ? <><i style={{ position: "absolute", left: MARGE, top: CHAMP.y, width: LC - 2 * MARGE, height: CHAMP.h, borderRadius: 22, boxShadow: `inset 0 0 0 2.2px ${ENCRE}` }} /><T x={X0} y={CHAMP.y + 29} t={15.5} c={GRIS} e={-0.01}>Mot de passe</T></>
          : <><T x={MARGE + 2} y={109} t={15.5} c={GRIS} e={-0.01}>Votre code</T>{[...CODE].map((c, k) => <div key={k} style={{ position: "absolute", left: 0, top: 0, width: LC, height: 0, ...pose(1 + k) }}><i style={{ position: "absolute", left: MARGE + k * (CASE.l + CASE.e), top: CASE.y, width: CASE.l, height: CASE.h, borderRadius: 18, boxShadow: `inset 0 0 0 ${k === Math.min(5, chiffres + 1) ? `2.2px ${ENCRE}` : `1.4px ${FILET}`}` }} />{k <= chiffres && <T x={MARGE + k * (CASE.l + CASE.e) + CASE.l / 2} y={CASE.y + CASE.h / 2} t={34} g={500} a="c" e={-0.02}>{c}</T>}</div>)}</>}
        <div style={{ position: "absolute", left: MARGE, top: BOUTON.y + 16, display: "flex", alignItems: "center", gap: 9, height: 26, fontSize: 18.5, fontWeight: 600, letterSpacing: "-.035em" }}><Rond r={13} signe="#fff" />Omega</div>
        <div style={{ position: "absolute", left: BOUTON.x, top: BOUTON.y, width: BOUTON.l, height: BOUTON.h, borderRadius: 29, background: vif ? O : "#edeae6", display: "grid", placeItems: "center", fontSize: 20, fontWeight: 600, letterSpacing: "-.03em", color: vif ? "#fffaf5" : "#bbb5ae", opacity: bouton, transform: `scale(${1 - 0.05 * appui})` }}>Continuer</div>
      </>}
    </div>
    {quoi === "passe" && [...TAPE].map((l, k) => {
      if (tapees < k) return null; const d = points + k * POINT, but = X0 + (k + 0.5) * PAS_POINT, ici = X0 + ((XL[k] + XL[k + 1]) / 2 + 0.027) * CORPS, x = ici + (but - ici) * arrive(t, d, 8), pt = t >= d;
      return pt ? <i key={k} style={{ position: "absolute", left: -4.6, top: -4.6, width: 9.2, height: 9.2, borderRadius: "50%", background: ENCRE, transform: `translate(${x}px,${YP}px)` }} />
        : <span key={k} style={{ position: "absolute", left: 0, top: 0, fontSize: CORPS, fontWeight: 500, lineHeight: 1, letterSpacing: "-.055em", whiteSpace: "pre", transform: `translate(${X0 + XL[k] * CORPS}px,${YP - CORPS * 0.5 + CORPS * 0.02}px)` }}>{l}</span>; })}
    {quoi === "passe" && suite.slice(0, plus).map((_, k) => <i key={k} style={{ position: "absolute", left: -4.6, top: -4.6, width: 9.2, height: 9.2, borderRadius: "50%", background: ENCRE, transform: `translate(${X0 + (n + k + 0.5) * PAS_POINT}px,${YP}px)` }} />)}
    {quoi === "passe" && caret2 && <i style={{ position: "absolute", left: 0, top: 0, width: 2, height: 27, borderRadius: 1, background: O, transform: `translate(${X0 + (n + plus) * PAS_POINT + 3}px,${YP - 13.5}px)` }} />}
    {caret && <i style={{ position: "absolute", left: 0, top: 0, width: 2, height: CORPS * 1.06, borderRadius: 1, background: O, transform: `translate(${X0 + XL[Math.min(n, tapees + 1)] * CORPS + 2.5}px,${YP - CORPS * 0.53}px)` }} />}
  </div>;
};
/** Une phrase au-dessus de la carte. Chaque mot arrive en orange, puis devient noir ; posée, elle ne bouge plus. */
export const Phrase: React.FC<{ de: number; a: number; y?: number; t?: number; pas?: number; gris?: number; children: string }> = ({ de, a, y = 116, t: c = 46, pas = 2.7, gris = 1e4, children }) => {
  const t = useI(), s = borne((t - a) / 5); if (t < de - 1 || s >= 1) return null;
  return <div style={{ position: "absolute", left: 0, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.2, fontSize: c, fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.1, whiteSpace: "nowrap", opacity: 1 - s, transform: `translateY(${-c * 0.4 * s * s}px)` }}>
    {children.split(" ").map((m, k) => { const d = de + k * pas; return <span key={k} style={{ display: "inline-block", color: t < d + 9 ? mele(O, ENCRE, (t - d - 4) / 5) : mele(ENCRE, "#b4aea7", (t - gris) / 4), opacity: borne((t - d + 0.6) / 3.5), transform: `translateY(${(1 - arrive(t, d, 9)) * c * 0.42}px)` }}>{m}</span>; })}</div>;
};
