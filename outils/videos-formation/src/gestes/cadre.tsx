import React, { createContext, useContext } from "react";
import { A, Boite, C, camera, mix, Monde, OMBRE, pr, RET, Soir, Symbole, Trajet, Tx, useT, E, Vue } from "../base";

export type Langue = "fr" | "en";
const Lg = createContext<Langue>("fr");
export const AvecLangue: React.FC<{ l: Langue; children: React.ReactNode }> = ({ l, children }) => <Lg.Provider value={l}>{children}</Lg.Provider>;
/** L("texte français", "English text") */
export const useL = () => { const l = useContext(Lg); return (fr: string, en: string) => (l === "fr" ? fr : en); };
/** Un montant : « 1 840,00 € » ou « €1,840.00 ». */
export const useEuro = () => { const l = useContext(Lg); return (n: number, dec = 2) => { const [e, d] = Math.abs(n).toFixed(dec).split("."); return l === "fr" ? `${n < 0 ? "− " : ""}${e.replace(/\B(?=(\d{3})+$)/g, " ")}${d ? "," + d : ""} €` : `${n < 0 ? "− " : ""}€${e.replace(/\B(?=(\d{3})+$)/g, ",")}${d ? "." + d : ""}`; }; };

/** Dans le film, une vidéo peut devenir le logiciel : `u` efface le soir autour et referme la fenêtre en bas. `exo` : c'est un exercice. */
export const Reel = createContext<{ u: number; exo: boolean; fixe: boolean }>({ u: 0, exo: false, fixe: false });
/* Un extrait fait 1600 × 900. La fenêtre d'Omega descend sous le bord ; son contenu va de X0 à X1. */
export const L = 1600, H = 900, FX = 64, FY = 56, FW = 1472, MENU = 268, X0 = FX + MENU + 60, X1 = FX + FW - 60;
/** De près : le contenu entier, sans le menu, du titre au bouton. */
export const PRES: Vue = [985, 443, 1290];
export const Plan: React.FC<{ zoom?: Trajet[]; children: React.ReactNode }> = ({ zoom = [], children }) => {
  const t = useT(), { u, fixe } = useContext(Reel), vue: Vue = fixe ? [L / 2, H / 2, L] : camera(t, [L / 2, H / 2, L], [...zoom, { de: RET - 0.12, a: RET + 0.5, vers: [L / 2, H / 2, L] }]);
  return <div style={{ position: "absolute", inset: 0, width: L, height: H, overflow: u > 0 ? "visible" : "hidden", background: u > 0 ? "transparent" : "#e9c9c9" }}><Monde vue={vue} w={L} h={H}><div style={{ position: "absolute", left: -240, top: -135, width: 2080, height: 1170, opacity: 1 - u, clipPath: u > 0 ? "inset(135px 240px round 36px)" : undefined }}><Soir w={2080} h={1170} /></div>{children}</Monde></div>;
};
export const Fenetre: React.FC<{ ici: number; titre: string; droite?: React.ReactNode; o?: number; children?: React.ReactNode }> = ({ ici, titre, droite, o = 1, children }) => {
  const d = useL(), { u } = useContext(Reel), bas = u > 0 ? mix(844, 804, u) : 1200, coin = u > 0 ? `30px 30px ${30 * u}px ${30 * u}px` : 30, menu = [d("Accueil", "Home"), d("À valider", "To approve"), d("Ventes", "Sales"), d("Achats", "Purchases"), d("Banque", "Bank"), d("Comptabilité", "Accounting"), d("Équipe", "Team")];
  return <>
    <Boite x={FX} y={FY} w={FW} h={bas} ombre={OMBRE} style={{ borderRadius: coin }} />
    <div style={{ opacity: o }}>
      <Boite x={FX} y={FY} w={MENU} h={bas} fond="#fafaf8" r={0} style={{ borderRadius: `30px 0 0 ${30 * u}px`, boxShadow: `inset -2px 0 0 ${C.filet}` }} />
      <Symbole x={FX + 56} y={FY + 64} t={40} /><Tx x={FX + 88} y={FY + 64} t={34} g={500} ch={-0.04}>Omega</Tx>
      {ici >= 0 ? <><Boite x={FX + 20} y={FY + 128 + ici * 66} w={MENU - 40} h={58} r={16} fond="#ececE8" /><Boite x={FX + 20} y={FY + 145 + ici * 66} w={5} h={24} r={3} fond={C.bleu} /></> : null}
      {menu.map((m, i) => <Tx key={m} x={FX + 44} y={FY + 157 + i * 66} t={28} g={i === ici ? 500 : 400} c={i === ici ? C.encre : C.gris}>{m}</Tx>)}
      <Tx x={FX + 44} y={FY + 768} t={20} c={C.pale}>{d("Données d'exemple", "Sample data")}</Tx>
      <Tx x={X0} y={FY + 74} t={46} g={500} ch={-0.04}>{titre}</Tx>{droite}
    </div>{children}</>;
};
export { A, E, mix, pr };
