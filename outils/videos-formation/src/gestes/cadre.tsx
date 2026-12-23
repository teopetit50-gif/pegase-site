import React, { createContext, useContext } from "react";
import { A, Boite, C, E, Filet, mix, OMBRE, pr, Soir, Symbole, Tx } from "../base";

export type Langue = "fr" | "en";
const Lg = createContext<Langue>("fr");
export const AvecLangue: React.FC<{ l: Langue; children: React.ReactNode }> = ({ l, children }) => <Lg.Provider value={l}>{children}</Lg.Provider>;
/** L("texte français", "English text") */
export const useL = () => { const l = useContext(Lg); return (fr: string, en: string) => (l === "fr" ? fr : en); };
/** Un montant : « 1 840,00 € » ou « €1,840.00 ». */
export const useEuro = () => { const l = useContext(Lg); return (n: number, dec = 2) => { const [e, d] = Math.abs(n).toFixed(dec).split("."); return l === "fr" ? `${n < 0 ? "− " : ""}${e.replace(/\B(?=(\d{3})+$)/g, " ")}${d ? "," + d : ""} €` : `${n < 0 ? "− " : ""}€${e.replace(/\B(?=(\d{3})+$)/g, ",")}${d ? "." + d : ""}`; }; };

/** Dans le film, une vidéo peut devenir le logiciel : `u` efface le soir autour. `exo` : c'est un exercice. */
export const Reel = createContext<{ u: number; exo: boolean }>({ u: 0, exo: false });
/* Un extrait fait 1600 × 900. Dedans, on dessine Omega à ses vraies dimensions (une fenêtre de 930 × 530, du texte de 13 px,
   des lignes de 40 px, des filets de 1 px), puis on agrandit le tout de Z : la fenêtre fait 79 % du cadre et le texte 1,1 %,
   comme le tableau de bord de la page d'accueil. La caméra ne s'approche pas (Teo, 23/12 : « trop grossier et zoomé »). */
export const L = 1600, H = 900, Z = 1.36, FW = 930, FH = 530, MENU = 164, X0 = 192, X1 = 902, W = X1 - X0;
export const Plan: React.FC<{ z?: number; w?: number; h?: number; children: React.ReactNode }> = ({ z = Z, w = FW, h = FH, children }) => {
  const { u } = useContext(Reel);
  return <div style={{ position: "absolute", inset: 0, width: L, height: H, overflow: u > 0 ? "visible" : "hidden", background: u > 0 ? "transparent" : "#e9c9c9" }}>
    <div style={{ position: "absolute", inset: 0, opacity: 1 - u, borderRadius: u > 0 ? 34 : undefined, overflow: "hidden" }}><Soir w={L} h={H} /></div>
    <div style={{ position: "absolute", left: (L - w * z) / 2, top: (H - h * z) / 2, width: w, height: h, transform: `scale(${z})`, transformOrigin: "0 0" }}>{children}</div></div>;
};
/** La fenêtre d'Omega : le menu, le titre, un filet. `droite` remplace le nom de la société. */
export const Fenetre: React.FC<{ ici: number; titre: string; droite?: React.ReactNode; children?: React.ReactNode }> = ({ ici, titre, droite, children }) => {
  const d = useL(), menu = [d("Accueil", "Home"), d("À valider", "To approve"), d("Ventes", "Sales"), d("Achats", "Purchases"), d("Banque", "Bank"), d("Comptabilité", "Accounting"), d("Équipe", "Team")];
  return <>
    <Boite x={0} y={0} w={FW} h={FH} r={14} ombre={OMBRE} />
    <Boite x={0} y={0} w={MENU} h={FH} fond="#fafaf8" r={0} style={{ borderRadius: "14px 0 0 14px", boxShadow: `inset -1px 0 0 ${C.filet}` }} />
    <Symbole x={29} y={32} t={18} /><Tx x={44} y={32} t={15.5} g={500} ch={-0.035}>Omega</Tx>
    <Boite x={10} y={64 + ici * 32} w={MENU - 20} h={28} r={7} fond="#ededE9" /><Boite x={10} y={71 + ici * 32} w={2.5} h={14} r={2} fond={C.bleu} />
    {menu.map((m, i) => <Tx key={m} x={21} y={78 + i * 32} t={13} g={i === ici ? 500 : 400} ch={-0.015} c={i === ici ? C.encre : "#6d706a"}>{m}</Tx>)}
    <Tx x={21} y={506} t={10.5} ch={-0.01} c={C.pale}>{d("Données d'exemple", "Sample data")}</Tx>
    <Tx x={X0} y={32} t={16.5} g={500} ch={-0.03}>{titre}</Tx>{droite ?? <Tx x={X1} y={32} t={12} a="d" ch={-0.01} c={C.gris}>Maison Laurent SAS</Tx>}<Filet x={MENU} y={62} w={FW - MENU} />{children}</>;
};
/** Une cellule : [x, contenu, alignement, couleur, graisse]. */
export type Cel = [number, React.ReactNode, ("g" | "d")?, string?, number?];
/** Un rang de tableau : ses cellules et son filet dessous. */
export const Rang: React.FC<{ y: number; h?: number; c: Cel[]; t?: number; x?: number; w?: number; filet?: string; o?: number }> = ({ y, h = 40, c, t = 13.5, x = X0, w = W, filet = "#eeeeea", o = 1 }) => <div style={{ opacity: o }}>
  {c.map(([cx, txt, a, k, g], i) => <Tx key={i} x={cx} y={y} t={t} a={a} c={k} g={g} ch={-0.015}>{txt}</Tx>)}{filet ? <Filet x={x} y={y + h / 2} w={w} c={filet} /> : null}</div>;
export const Tete: React.FC<{ y?: number; c: Cel[]; x?: number; w?: number; o?: number }> = ({ y = 84, c, x, w, o }) => <Rang y={y} h={32} t={11.5} x={x} w={w} o={o} c={c.map(([a, b, e]) => [a, b, e, C.gris])} filet={C.filet} />;
export { A, E, mix, pr };
