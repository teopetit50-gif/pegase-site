import React from "react";
import { Ombre } from "../../kit/ombre";
import { borne } from "../extrait/base";
import { LOG } from "./base";

/**
 * LE LOGICIEL D'ALICE, dessiné : un logiciel de gestion de 2012, sans marque. Gris, dense, aligné, lisible.
 * Il ne change pas d'un point du début à la fin du film, à part la ligne ajoutée. Mesures en points de la scène (572 × 440).
 */
const POLICE: React.CSSProperties = { fontFamily: "'Liberation Sans', Arial, sans-serif", fontSize: 10.5, letterSpacing: 0, lineHeight: "17px", whiteSpace: "nowrap", color: "#2b2f34" };
const BORD = "#b9bec4", FILET = "#e2e5e8", DOUX = "#6a7178";
/** Les colonnes : titre, largeur, côté. */
const COL: [string, number, "g" | "d"][] = [["N° pièce", 54, "g"], ["Date", 60, "g"], ["Fournisseur", 156, "g"], ["Commande", 74, "g"], ["Échéance", 64, "g"], ["Montant TTC", 84, "d"], ["État", 64, "g"]];
const LIGNES = [["2416", "10/11/26", "ROUTE EXPRESS", "BC-0416", "10/12/26", "412,80", "À payer"], ["2415", "10/11/26", "CARTONS VIDAL", "BC-0415", "10/12/26", "638,40", "À payer"], ["2414", "09/11/26", "ATELIER BERTIN", "BC-0411", "09/12/26", "2 150,00", "À payer"], ["2413", "06/11/26", "NET SERVICE", "BC-0409", "06/12/26", "384,00", "À payer"], ["2412", "05/11/26", "LOCA PRO", "BC-0412", "05/12/26", "1 176,00", "À payer"], ["2411", "04/11/26", "PAPETERIES DUMAS", "BC-0402", "04/12/26", "296,40", "À payer"], ["2410", "03/11/26", "AXELIA", "BC-0398", "03/12/26", "845,00", "À payer"], ["2409", "02/11/26", "ROUTE EXPRESS", "BC-0405", "02/12/26", "397,20", "À payer"], ["2408", "30/10/26", "ATELIER BERTIN", "BC-0391", "30/11/26", "1 620,00", "À payer"], ["2407", "29/10/26", "CARTONS VIDAL", "BC-0394", "29/11/26", "512,40", "À payer"], ["2406", "28/10/26", "NET SERVICE", "BC-0388", "28/11/26", "384,00", "À payer"], ["2405", "27/10/26", "ÉTANCHÉITÉ MOREL", "BC-0379", "27/11/26", "3 480,00", "À payer"], ["2404", "26/10/26", "PAPETERIES DUMAS", "BC-0385", "26/11/26", "218,16", "À payer"]].map((l, k) => (k > 7 ? [...l.slice(0, 6), "Payée"] : l));
const NEUVE = ["2417", "12/11/26", "PAPETERIES DUMAS", "BC-0418", "12/12/26", "1 284,00", "À payer"];
const Y0 = 109, HL = 17, LARG = COL.reduce((s, c) => s + c[1], 0);
const Cases: React.FC<{ v: string[]; style?: React.CSSProperties }> = ({ v, style }) => <div style={{ position: "absolute", left: 0, top: 0, display: "flex", height: HL, width: LARG, ...style }}>{v.map((x, k) => <span key={k} style={{ width: COL[k][1], padding: "0 6px", boxSizing: "border-box", textAlign: COL[k][2] === "g" ? "left" : "right", fontVariantNumeric: "tabular-nums" }}>{x}</span>)}</div>;
const Champ: React.FC<{ x: number; y: number; nom: string; l: number; v: string; e: number }> = ({ x, y, nom, l, v, e }) => <><span style={{ position: "absolute", left: x, top: y, color: DOUX }}>{nom}</span><span style={{ position: "absolute", left: x + e, top: y, width: l, height: 17, boxSizing: "border-box", padding: "0 5px", lineHeight: "15px", background: "#fff", border: `1px solid ${BORD}`, boxShadow: "inset 0 1px 1px rgba(40,50,60,.09)" }}>{v}</span></>;
/** Les petites images de la barre d'outils : une feuille, une disquette, une imprimante, une loupe, deux flèches, une corbeille, une calculette. */
const ICO = ["M3 1.5h5.5L11 4v8.5H3zM8.5 1.5V4H11", "M2 2h8l2 2v8H2zM4.5 2v3.5h5V2M4 12V8h6v4", "M4 5V1.5h6V5M4 10H2V5h10v5h-2M4 8.5h6v4H4z", "M6 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM9 9l3.5 3.5", "M8.5 2.5 4 7l4.5 4.5", "M5.5 2.5 10 7l-4.5 4.5", "M3 4h8M4 4v8.5h6V4M5.5 4V2h3v2", "M3 1.5h8v11H3zM5 3.5h4v2H5zM5 8h.01M7 8h.01M9 8h.01M5 10.5h.01M7 10.5h.01M9 10.5h.01"];
const MENUS: [string, number][] = [["Fichier", 8], ["Édition", 54], ["Achats", 103], ["Ventes", 151], ["Stock", 198], ["Comptabilité", 239], ["Outils", 314], ["Aide", 359]];
export const MENU_ACHATS = { x: LOG.x + 121, y: LOG.y + 32 }, CHOIX = { x: LOG.x + 232, y: LOG.y + 41 + 4 + 19 + 11 };
const Menu: React.FC<{ vise: boolean }> = ({ vise }) => <div style={{ position: "absolute", left: 98, top: 41, width: 196, padding: "4px 0", background: "#fbfbfc", border: `1px solid ${BORD}`, boxShadow: "2px 4px 9px rgba(30,40,50,.2)", boxSizing: "border-box" }}>
  {[["Journal des achats", "F3"], ["Saisir une facture", "F4"], ["Rechercher une pièce", "F7"], null, ["Commandes", "F8"], ["Fournisseurs", "F9"], null, ["Imprimer le journal", "Ctrl+P"]].map((m, k) => m ? <div key={k} style={{ display: "flex", justifyContent: "space-between", height: 19, lineHeight: "19px", padding: "0 10px 0 16px", background: vise && k === 1 ? "#d9dfe6" : undefined }}><span>{m[0]}</span><span style={{ color: DOUX }}>{m[1]}</span></div> : <i key={k} style={{ display: "block", height: 1, margin: "4px 8px", background: FILET }} />)}</div>;

/** `saisie` : la ligne de saisie est ouverte. `trait` : le trait qui attend. `plein` : 0 vide, 1 la facture est écrite. `menu` : 0 fermé, 1 ouvert, 2 le choix visé. */
export const Logiciel: React.FC<{ saisie?: boolean; trait?: boolean; plein?: number; chaud?: number; menu?: 0 | 1 | 2 }> = ({ saisie, trait, plein = 0, chaud = 0, menu = 0 }) => {
  let x = 0; const bords = COL.map((c) => (x += c[1])), front = plein * (LARG + 6) - 3;
  return <div style={{ position: "absolute", left: LOG.x, top: LOG.y, width: LOG.l, height: LOG.h, ...POLICE }}>
    <Ombre l={LOG.l} h={LOG.h} dy={26} flou={56} retrait={26} c="48,44,40" o={0.26} />
    <div style={{ position: "absolute", inset: 0, background: "#eef0f2", border: "1px solid #a9afb6", borderRadius: "5px 5px 3px 3px", overflow: "hidden", boxSizing: "border-box" }}><div style={{ position: "absolute", left: -1, top: -1, width: LOG.l, height: LOG.h }}>
      {/* le titre et le menu */}
      <div style={{ position: "absolute", left: 0, top: 0, width: LOG.l, height: 22, background: "#dde1e5", borderBottom: `1px solid ${BORD}`, boxSizing: "border-box" }}><i style={{ position: "absolute", left: 8, top: 6, width: 10, height: 10, boxSizing: "border-box", border: "1.5px solid #6d757d", background: "#fff" }} /><span style={{ position: "absolute", left: 25, top: 2.5, fontWeight: 700, color: "#3b4147" }}>Gestion - Achats</span>
        <svg style={{ position: "absolute", right: 8, top: 5 }} width={62} height={12} fill="none" stroke="#5e666e" strokeWidth={1.2}><path d="M2 8.5h8M25.6 2.6h7v7h-7zM50 2.5l7 7M57 2.5l-7 7" /></svg></div>
      <div style={{ position: "absolute", left: 0, top: 22, width: LOG.l, height: 19, background: "#f7f8f9" }}>{menu > 0 && <i style={{ position: "absolute", left: 98, top: 0, width: 46, height: 19, background: "#d9dfe6" }} />}{MENUS.map(([m, g]) => <span key={m} style={{ position: "absolute", left: g, top: 1 }}>{m}</span>)}</div>
      {/* la barre d'outils */}
      <div style={{ position: "absolute", left: 0, top: 41, width: LOG.l, height: 28, borderTop: `1px solid ${FILET}`, borderBottom: `1px solid ${BORD}`, boxSizing: "border-box", background: "#eceef0" }}>{ICO.map((d, k) => <svg key={k} style={{ position: "absolute", left: 10 + k * 25 + (k > 2 ? 9 : 0) + (k > 5 ? 9 : 0), top: 6 }} width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="#525a62" strokeWidth={1.15} strokeLinejoin="round" strokeLinecap="round"><path d={d} /></svg>)}
        {[84, 168].map((g) => <i key={g} style={{ position: "absolute", left: g, top: 5, width: 1, height: 16, background: "#c6cbd0" }} />)}<Champ x={356} y={5} nom="Rechercher" e={62} l={142} v="" /></div>
      {/* le journal */}
      <span style={{ position: "absolute", left: 9, top: 72.5, fontWeight: 700, color: "#3b4147" }}>Journal des achats</span><Champ x={228} y={72} nom="Société" e={44} l={66} v="01" /><Champ x={356} y={72} nom="Exercice" e={62} l={142} v="2026" />
      <div style={{ position: "absolute", left: 7, top: 92, width: 558, height: 257, background: "#fff", border: `1px solid ${BORD}`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 558, height: 16, background: "#e4e7ea", borderBottom: `1px solid ${BORD}`, color: "#454c53" }}><Cases v={COL.map((c) => c[0])} style={{ top: -0.5 }} /></div>
        {LIGNES.map((l, k) => <div key={k} style={{ position: "absolute", left: 0, top: Y0 - 93 + 1 + (k + 1) * HL, width: LARG, height: HL, background: k % 2 ? "#f5f6f8" : "#fff" }}><Cases v={l} /></div>)}
        {/* la ligne à saisir */}
        <div style={{ position: "absolute", left: 0, top: Y0 - 92, width: LARG, height: HL, background: "#f5f6f8" }}>
          {plein > 0 && <><i style={{ position: "absolute", left: 0, top: 0, width: Math.max(0, Math.min(LARG, front)), height: HL, background: `rgba(247,146,86,${0.2 * chaud})` }} /><Cases v={NEUVE} style={plein < 1 ? { clipPath: `inset(0 ${Math.max(0, LARG - front)}px 0 0)` } : undefined} />{plein < 1 && <i style={{ position: "absolute", left: front - 1, top: 0, width: 2, height: HL, background: "#f07a42" }} />}</>}
          {saisie && COL.map((c, k) => <i key={k} style={{ position: "absolute", left: bords[k] - c[1] + (k ? 0 : 1), top: 0, width: c[1] - (k ? 0 : 1), height: HL, boxSizing: "border-box", border: "1px solid #949ca5", borderLeftWidth: k ? 0 : 1, background: plein > 0 ? undefined : "#fff" }} />)}
          {trait && <i style={{ position: "absolute", left: 7, top: 3, width: 1.2, height: 11, background: "#111" }} />}</div>
        {bords.slice(0, 6).map((b) => <i key={b} style={{ position: "absolute", left: b - 1, top: 0, width: 1, height: 256, background: FILET }} />)}
      </div>
      {/* le détail de la pièce */}
      <div style={{ position: "absolute", left: 7, top: 354, width: 558, height: 62, border: `1px solid ${BORD}`, boxSizing: "border-box", background: "#f7f8f9" }}><Champ x={9} y={9} nom="Fournisseur" e={66} l={170} v="ROUTE EXPRESS" /><Champ x={9} y={33} nom="Règlement" e={66} l={170} v="Virement à 30 jours" /><Champ x={272} y={9} nom="Compte" e={52} l={74} v="401120" /><Champ x={272} y={33} nom="Journal" e={52} l={74} v="AC" /><Champ x={418} y={9} nom="HT" e={38} l={92} v="344,00" /><Champ x={418} y={33} nom="TVA" e={38} l={92} v="68,80" /></div>
      {/* l'état */}
      <div style={{ position: "absolute", left: 0, top: 421, width: LOG.l, height: 19, borderTop: `1px solid ${BORD}`, boxSizing: "border-box", background: "#e6e9ec", color: DOUX, lineHeight: "17px" }}><span style={{ position: "absolute", left: 9 }}>Utilisateur : ALICE</span><i style={{ position: "absolute", left: 122, top: 3, width: 1, height: 11, background: "#c6cbd0" }} /><span style={{ position: "absolute", left: 132 }}>Poste 3</span><span style={{ position: "absolute", right: 10 }}>Version 4.2 - 2012</span></div>
      {menu > 0 && <Menu vise={menu > 1} />}
    </div></div>
  </div>;
};

/** La commande, sortie du logiciel d'Alice : mêmes gris, mêmes lettres. Ses lignes sont à la hauteur de celles de l'extrait. */
export const Commande: React.FC<{ x: number; y: number }> = ({ x, y }) => <div style={{ position: "absolute", left: x, top: y, width: 268, height: 190, ...POLICE, fontSize: 14.5, lineHeight: "20px" }}><Ombre l={268} h={190} dy={14} flou={30} retrait={12} c="48,44,40" o={0.24} />
  <div style={{ position: "absolute", inset: 0, background: "#fbfbfc", border: "1px solid #a9afb6", borderRadius: "5px 5px 3px 3px", boxSizing: "border-box", overflow: "hidden" }}><div style={{ height: 29, lineHeight: "28px", padding: "0 13px", background: "#dde1e5", borderBottom: `1px solid ${BORD}`, fontWeight: 700, color: "#3b4147" }}>Commande</div>
    {([["Fournisseur", "PAPETERIES DUMAS"], ["Reçue le", "09/11/26"], ["Commande", "BC-0418"], ["Articles", "18"], ["Montant TTC", "1 284,00"]] as const).map(([n, v], k) => <div key={n} style={{ position: "absolute", left: 13, right: 13, top: 38.5 + k * 28.34 - 1, display: "flex", justifyContent: "space-between" }}><span style={{ color: DOUX }}>{n}</span><span style={{ fontWeight: k === 2 || k === 4 ? 700 : 400 }}>{v}</span></div>)}</div></div>;

/** Le courriel du fournisseur, avec sa facture jointe. Points de la scène, vue large. */
export const COURRIEL = { x: 926, y: 258, l: 304, h: 112 };
export const Courriel: React.FC<{ o?: number }> = ({ o = 1 }) => <div style={{ position: "absolute", inset: 0, opacity: o, letterSpacing: "-.02em" }}>
  <span style={{ position: "absolute", left: 15, top: 14, width: 30, height: 30, borderRadius: "50%", background: "#eceae7", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 600, color: "#4b4a48" }}>PD</span>
  <div style={{ position: "absolute", left: 55, top: 11.5, fontSize: 15, fontWeight: 600, color: "#17181a", lineHeight: "19px", whiteSpace: "nowrap" }}>Papeteries Dumas</div><div style={{ position: "absolute", left: 55, top: 30, fontSize: 12.5, color: "#76787b", lineHeight: "17px", whiteSpace: "nowrap" }}>Votre facture du 12 novembre</div>
  <span style={{ position: "absolute", right: 15, top: 13, fontSize: 11.5, color: "#9a9c9f", lineHeight: "17px" }}>9 h 12</span>
  <div style={{ position: "absolute", left: 15, right: 15, top: 60, height: 38, borderRadius: 8, border: "1px solid #e4e2df", boxSizing: "border-box", background: "#fbfaf9", display: "flex", alignItems: "center", gap: 9, padding: "0 11px", fontSize: 12.5, fontWeight: 500, color: "#2b2c2e", whiteSpace: "nowrap" }}><svg width={15} height={18} viewBox="0 0 15 18" fill="none"><path d="M1 2.5A1.5 1.5 0 0 1 2.5 1H9.5L14 5.5V15.5A1.5 1.5 0 0 1 12.5 17H2.5A1.5 1.5 0 0 1 1 15.5Z" fill="#fff" stroke="#ef7f42" strokeWidth={1.4} strokeLinejoin="round" /><path d="M9.5 1V5.5H14M4 9h7M4 12h5" stroke="#ef7f42" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" /></svg>Facture Papeteries Dumas<span style={{ marginLeft: "auto", color: "#9a9c9f", fontWeight: 400 }}>1 page</span></div></div>;
/** Entre deux valeurs, sans dépasser. */
export const va = (t: number, de: number, a: number) => { const p = borne((t - de) / (a - de)); return p * p * (3 - 2 * p); };
