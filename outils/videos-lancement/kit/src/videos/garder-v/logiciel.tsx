import React from "react";
import { Ombre } from "../../kit/ombre";
import { borne } from "../extrait/base";
import { L0, H0 } from "./base";

/**
 * LE LOGICIEL D'ALICE, dessiné : un logiciel de gestion de 2012, sans marque. Gris, dense, aligné, lisible ; aucun orange, aucun élément d'Omega.
 * Son dessin ne change pas d'un point du début à la fin du film : seul son contenu travaille. Mesures en points du logiciel (400 × 460).
 * En hauteur : la colonne « État » s'en va, les menus se resserrent et la fiche du bas passe de deux lignes à trois. Rien ne se coupe à 276 points, là où s'arrête le gros plan du menu.
 */
export const POLICE: React.CSSProperties = { fontFamily: "'Liberation Sans', Arial, sans-serif", fontSize: 10.5, letterSpacing: 0, lineHeight: "17px", whiteSpace: "nowrap", color: "#2b2f34" };
const BORD = "#b9bec4", FILET = "#e2e5e8", DOUX = "#6a7178", CHOISI = "#d3dae2";
/** Les colonnes : titre, largeur, côté. */
export const COL: [string, number, "g" | "d"][] = [["N°", 34, "g"], ["Date", 52, "g"], ["Fournisseur", 118, "g"], ["Commande", 65, "g"], ["Échéance", 57, "g"], ["Montant", 60, "d"]];
const LARG = COL.reduce((s, c) => s + c[1], 0), BORDS = COL.map((_, k) => COL.slice(0, k + 1).reduce((s, c) => s + c[1], 0));
/** Le bord gauche d'une colonne et le milieu de la ligne de saisie, en points du logiciel. */
export const colonne = (k: number) => 8 + (k ? BORDS[k - 1] : 0), LIGNE_Y = 118.5, HL = 17;
const VRAIES: Record<number, string[]> = Object.fromEntries([["2417", "12/11/26", "PAPETERIES DUMAS", "BC-0418", "12/12/26", "1 284,00"], ["2416", "10/11/26", "ROUTE EXPRESS", "BC-0416", "10/12/26", "412,80"], ["2415", "10/11/26", "CARTONS VIDAL", "BC-0415", "10/12/26", "638,40"], ["2414", "09/11/26", "ATELIER BERTIN", "BC-0411", "09/12/26", "2 150,00"], ["2413", "06/11/26", "NET SERVICE", "BC-0409", "06/12/26", "384,00"], ["2412", "05/11/26", "LOCA PRO", "BC-0412", "05/12/26", "1 176,00"], ["2411", "04/11/26", "PAPETERIES DUMAS", "BC-0402", "04/12/26", "296,40"], ["2410", "03/11/26", "AXELIA", "BC-0398", "03/12/26", "845,00"], ["2409", "02/11/26", "ROUTE EXPRESS", "BC-0405", "02/12/26", "397,20"], ["2408", "30/10/26", "ATELIER BERTIN", "BC-0391", "30/11/26", "1 620,00"], ["2407", "29/10/26", "CARTONS VIDAL", "BC-0394", "29/11/26", "512,40"], ["2406", "28/10/26", "NET SERVICE", "BC-0388", "28/11/26", "384,00"], ["2405", "27/10/26", "ÉTANCHÉITÉ MOREL", "BC-0379", "27/11/26", "3 480,00"], ["2404", "26/10/26", "PAPETERIES DUMAS", "BC-0385", "26/11/26", "218,16"]].map((l) => [Number(l[0]), l]));
const QUI = ["ROUTE EXPRESS", "PAPETERIES DUMAS", "NET SERVICE", "CARTONS VIDAL", "LOCA PRO", "ATELIER BERTIN", "AXELIA", "ROUTE EXPRESS", "ÉTANCHÉITÉ MOREL"], COMPTE: Record<string, string> = { "ROUTE EXPRESS": "401120", "CARTONS VIDAL": "401034", "ATELIER BERTIN": "401008", "NET SERVICE": "401087", "LOCA PRO": "401066", "PAPETERIES DUMAS": "401092", AXELIA: "401011", "ÉTANCHÉITÉ MOREL": "401041" };
export const euros = (c: number) => { const u = Math.floor(c / 100), s = String(u); return (u > 999 ? s.slice(0, -3) + " " + s.slice(-3) : s) + "," + String(c % 100).padStart(2, "0"); };
const deux = (n: number) => String(n).padStart(2, "0");
/** Les pièces d'une année : 300, du 12/11/26 au 12/11/27, jamais un samedi ni un dimanche. */
export const AN = 300, jourDe = (n: number) => { const d = new Date(Date.UTC(2026, 10, 12 + Math.round(((n - 2417) * 365) / AN))), j = d.getUTCDay(); if (j === 6 || j === 0) d.setUTCDate(d.getUTCDate() - (j === 6 ? 1 : 2)); return d; };
const court = (d: Date) => `${deux(d.getUTCDate())}/${deux(d.getUTCMonth() + 1)}/${String(d.getUTCFullYear()).slice(2)}`;
export const longue = (d: Date) => `${deux(d.getUTCDate())}/${deux(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
const ligne = (n: number): string[] => VRAIES[n] ?? (() => { const d = jourDe(n), e = new Date(d); e.setUTCDate(e.getUTCDate() + 30); return [String(n), court(d), QUI[(n * 5) % 9], "BC-" + String(418 + Math.round((n - 2417) * 1.1)).padStart(4, "0"), court(e), euros(12 * (1500 + ((n * 7919) % 17000)))]; })();
const centimes = (v: string) => Number(v.replace(/\D/g, ""));
/** La fiche du bas : ce que dit la ligne choisie. */
const fiche = (l: string[]) => { const c = centimes(l[5]), ht = Math.round(c / 1.2); return [l[2], COMPTE[l[2]], "Virement à 30 jours", euros(ht), euros(c - ht), "AC"]; };

const Cases: React.FC<{ v: string[]; style?: React.CSSProperties }> = ({ v, style }) => <div style={{ position: "absolute", left: 0, top: 0, display: "flex", height: HL, width: LARG, ...style }}>{v.map((x, k) => <span key={k} style={{ width: COL[k][1], padding: "0 5px", boxSizing: "border-box", textAlign: COL[k][2] === "g" ? "left" : "right", fontVariantNumeric: "tabular-nums" }}>{x}</span>)}</div>;
const Champ: React.FC<{ x: number; y: number; nom: string; l: number; v: string; e: number }> = ({ x, y, nom, l, v, e }) => <><span style={{ position: "absolute", left: x, top: y, color: DOUX }}>{nom}</span><span style={{ position: "absolute", left: x + e, top: y, width: l, height: 17, boxSizing: "border-box", padding: "0 5px", lineHeight: "15px", background: "#fff", border: `1px solid ${BORD}`, boxShadow: "inset 0 1px 1px rgba(40,50,60,.09)" }}>{v}</span></>;
/** Les petites images de la barre d'outils : une feuille, une disquette, une imprimante, une loupe, deux flèches, une corbeille, une calculette. */
const ICO = ["M3 1.5h5.5L11 4v8.5H3zM8.5 1.5V4H11", "M2 2h8l2 2v8H2zM4.5 2v3.5h5V2M4 12V8h6v4", "M4 5V1.5h6V5M4 10H2V5h10v5h-2M4 8.5h6v4H4z", "M6 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM9 9l3.5 3.5", "M8.5 2.5 4 7l4.5 4.5", "M5.5 2.5 10 7l-4.5 4.5", "M3 4h8M4 4v8.5h6V4M5.5 4V2h3v2", "M3 1.5h8v11H3zM5 3.5h4v2H5zM5 8h.01M7 8h.01M9 8h.01M5 10.5h.01M7 10.5h.01M9 10.5h.01"];
const MENUS: [string, number][] = [["Fichier", 8], ["Édition", 54], ["Achats", 103], ["Ventes", 151], ["Stock", 198], ["Outils", 239], ["Comptabilité", 284], ["Aide", 362]];
/** Où cliquer : le menu « Achats », puis « Saisir une facture ». */
export const MENU_ACHATS = [121, 32] as const, CHOIX = [211, 77] as const;
const Menu: React.FC<{ vise: number }> = ({ vise }) => <div style={{ position: "absolute", left: 98, top: 41, width: 170, padding: "4px 0", background: "#fbfbfc", border: `1px solid ${BORD}`, boxShadow: "2px 4px 9px rgba(30,40,50,.2)", boxSizing: "border-box" }}>
  {[["Journal des achats", "F3"], ["Saisir une facture", "F4"], ["Rechercher une pièce", "F7"], null, ["Commandes", "F8"], ["Fournisseurs", "F9"], null, ["Imprimer le journal", "Ctrl+P"]].map((m, k) => m ? <div key={k} style={{ display: "flex", justifyContent: "space-between", height: 19, lineHeight: "19px", padding: "0 10px 0 16px", background: vise === k + 1 ? CHOISI : undefined }}><span>{m[0]}</span><span style={{ color: DOUX }}>{m[1]}</span></div> : <i key={k} style={{ display: "block", height: 1, margin: "4px 8px", background: FILET }} />)}</div>;

/** La barre du bas. Elle sort du logiciel au début et à la fin du film : c'est elle qui dit l'âge. */
export const BARRE = { x: 158, y: 441, l: 242, h: 19 };
export const Barre: React.FC<{ date: string; note?: string; /** Le texte seul, sans le fond. */ nu?: boolean }> = ({ date, note, nu }) => <div style={{ position: "absolute", left: 0, top: 0, width: L0, height: BARRE.h, borderTop: `1px solid ${nu ? "transparent" : BORD}`, boxSizing: "border-box", background: nu ? undefined : "#e6e9ec", color: DOUX, lineHeight: "19.4px" }}><span style={{ position: "absolute", left: 9, color: note ? "#3b4147" : undefined }}>{note ?? "Utilisateur : ALICE"}</span>
  {[156, 260].map((g) => <i key={g} style={{ position: "absolute", left: g, top: 3, width: 1, height: 11, background: "#c6cbd0" }} />)}<span style={{ position: "absolute", left: 178, color: "#3b4147", fontVariantNumeric: "tabular-nums" }}>{date}</span><span style={{ position: "absolute", left: 288, color: "#3b4147" }}>Version 4.2 - 2012</span></div>;

export type Etat = {
  /** 0 fermé, 1 à 6 : ouvert, la ligne visée (0,5 : ouvert, rien de visé). */ menu?: number;
  /** La pièce écrite sur la première ligne ; sans elle, la première ligne est vide. */ haut?: number;
  /** La ligne choisie, 0 = la première. */ choisie?: number;
  /** La ligne de saisie : ce qui est écrit dans chaque case, la case active, le trait. */ saisie?: { v: string[]; active?: number; trait?: boolean };
  /** Combien de cases de la fiche du bas sont remplies (toutes, sinon). */ fiche?: number; date?: string; note?: string; sansBarre?: boolean;
};
export const Logiciel: React.FC<Etat> = ({ menu = 0, haut, choisie, saisie, fiche: rempli = 6, date = "12/11/2026", note, sansBarre }) => {
  const tete = haut === undefined ? 2416 : haut - 1, nCh = choisie === undefined ? 2416 : tete + 1 - choisie, f = fiche(ligne(nCh)).map((v, k) => (k < rempli ? v : ""));
  return <div style={{ position: "absolute", left: 0, top: 0, width: L0, height: H0, ...POLICE }}>
    <div style={{ position: "absolute", inset: 0, background: "#eef0f2", border: "1px solid #a9afb6", borderRadius: "5px 5px 3px 3px", overflow: "hidden", boxSizing: "border-box" }}><div style={{ position: "absolute", left: -1, top: -1, width: L0, height: H0 }}>
      {/* le titre et le menu */}
      <div style={{ position: "absolute", left: 0, top: 0, width: L0, height: 22, background: "#dde1e5", borderBottom: `1px solid ${BORD}`, boxSizing: "border-box" }}><i style={{ position: "absolute", left: 8, top: 6, width: 10, height: 10, boxSizing: "border-box", border: "1.5px solid #6d757d", background: "#fff" }} /><span style={{ position: "absolute", left: 25, top: 2.5, fontWeight: 700, color: "#3b4147" }}>Gestion - Achats</span>
        <svg style={{ position: "absolute", right: 8, top: 5 }} width={62} height={12} fill="none" stroke="#5e666e" strokeWidth={1.2}><path d="M2 8.5h8M25.6 2.6h7v7h-7zM50 2.5l7 7M57 2.5l-7 7" /></svg></div>
      <div style={{ position: "absolute", left: 0, top: 22, width: L0, height: 19, background: "#f7f8f9" }}>{menu > 0 && <i style={{ position: "absolute", left: 98, top: 0, width: 46, height: 19, background: CHOISI }} />}{MENUS.map(([m, g]) => <span key={m} style={{ position: "absolute", left: g, top: 1 }}>{m}</span>)}</div>
      {/* la barre d'outils */}
      <div style={{ position: "absolute", left: 0, top: 41, width: L0, height: 28, borderTop: `1px solid ${FILET}`, borderBottom: `1px solid ${BORD}`, boxSizing: "border-box", background: "#eceef0" }}>{ICO.map((d, k) => <svg key={k} style={{ position: "absolute", left: 10 + k * 25 + (k > 2 ? 9 : 0) + (k > 5 ? 9 : 0), top: 6 }} width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="#525a62" strokeWidth={1.15} strokeLinejoin="round" strokeLinecap="round"><path d={d} /></svg>)}
        {[84, 168].map((g) => <i key={g} style={{ position: "absolute", left: g, top: 5, width: 1, height: 16, background: "#c6cbd0" }} />)}<Champ x={284} y={5} nom="Chercher" e={51} l={57} v="" /></div>
      {/* le journal */}
      <span style={{ position: "absolute", left: 9, top: 72.5, fontWeight: 700, color: "#3b4147" }}>Journal des achats</span><Champ x={168} y={72} nom="Société" e={44} l={52} v="01" /><Champ x={284} y={72} nom="Exercice" e={51} l={57} v={date.slice(6)} />
      <div style={{ position: "absolute", left: 7, top: 92, width: 386, height: 257, background: "#fff", border: `1px solid ${BORD}`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 386, height: 16, background: "#e4e7ea", borderBottom: `1px solid ${BORD}`, color: "#454c53" }}><Cases v={COL.map((c) => c[0])} style={{ top: 1 }} /></div>
        {[...Array(13)].map((_, k) => <div key={k} style={{ position: "absolute", left: 0, top: 17 + (k + 1) * HL, width: LARG, height: HL, background: choisie === k + 1 ? CHOISI : (tete - k) % 2 ? "#f5f6f8" : "#fff" }}><Cases v={ligne(tete - k)} /></div>)}
        {/* la première ligne : vide, en saisie, ou écrite */}
        <div style={{ position: "absolute", left: 0, top: 17, width: LARG, height: HL, background: choisie === 0 ? CHOISI : haut === undefined || haut % 2 ? "#f5f6f8" : "#fff" }}>
          {haut !== undefined && <Cases v={ligne(haut)} />}
          {saisie && COL.map((c, k) => { const a = saisie.active === k; return <span key={k} style={{ position: "absolute", left: BORDS[k] - c[1] + (k ? -1 : 0), top: a ? -1 : 0, width: c[1] + (k ? 0 : -1), height: HL + (a ? 2 : 0), boxSizing: "border-box", border: a ? "1.5px solid #59626c" : "1px solid #a3aab2", background: "#fff", padding: "0 6px", lineHeight: a ? "16px" : "15px", textAlign: c[2] === "g" ? "left" : "right", fontVariantNumeric: "tabular-nums", zIndex: a ? 1 : 0 }}>{saisie.v[k]}{a && saisie.trait && <i style={{ display: "inline-block", width: 1.2, height: 11, marginLeft: 1, verticalAlign: -2, background: "#111" }} />}</span>; })}</div>
        {BORDS.slice(0, 5).map((b) => <i key={b} style={{ position: "absolute", left: b - 1, top: 0, width: 1, height: 256, background: FILET }} />)}
      </div>
      {/* la fiche de la pièce choisie */}
      <div style={{ position: "absolute", left: 7, top: 354, width: 386, height: 82, border: `1px solid ${BORD}`, boxSizing: "border-box", background: "#f7f8f9" }}><Champ x={8} y={7} nom="Fournisseur" e={62} l={137} v={f[0]} /><Champ x={8} y={31} nom="Règlement" e={62} l={137} v={f[2]} /><Champ x={8} y={55} nom="HT" e={62} l={137} v={f[3]} /><Champ x={222} y={7} nom="Compte" e={48} l={106} v={f[1]} /><Champ x={222} y={31} nom="Journal" e={48} l={106} v={f[5]} /><Champ x={222} y={55} nom="TVA" e={48} l={106} v={f[4]} /></div>
      <div style={{ position: "absolute", left: 0, top: BARRE.y }}><Barre date={date} note={note} />{sansBarre && <i style={{ position: "absolute", left: BARRE.x, top: 1, width: BARRE.l, height: BARRE.h - 1, background: "#e6e9ec" }} />}</div>
      {menu > 0 && <Menu vise={menu} />}
    </div></div>
  </div>;
};
/** L'ombre du logiciel, posée à part : elle garde la même largeur quand le logiciel grandit. */
export const OmbreL: React.FC<{ l: number; h: number; o?: number }> = ({ l, h, o = 1 }) => <Ombre l={l} h={h} dy={26} flou={56} retrait={26} c="48,44,40" o={0.26 * o} />;

/* ── La facture de papier ── 480 × 560 points, ses quatre valeurs sur deux colonnes ── */
export const PAPIER = { l: 480, h: 560 };
/** Ce qu'on y lit : la place de chaque valeur, dans l'ordre de l'extrait. */
export const LU = [{ x: 30, y: 24, l: 193, h: 30 }, { x: 30, y: 93, l: 103, h: 26 }, { x: 255, y: 93, l: 76, h: 26 }, { x: 30, y: 151, l: 103, h: 26 }, { x: 255, y: 151, l: 90, h: 26 }];
const ARTICLES = [["Papier A4, ramettes", "6", "312,00"], ["Enveloppes à fenêtre", "4", "168,00"], ["Classeurs à levier", "3", "246,00"], ["Cartouches d’encre", "2", "228,00"], ["Étiquettes de colis", "3", "116,00"]];
/** `n` : combien de parties sont déjà là (0 à 9). `vif` : l'éclat de chaque valeur, 0 à 1. */
export const Papier: React.FC<{ n?: number; vif?: number[]; ton?: string }> = ({ n = 9, vif = [], ton = "243,116,51" }) => <div style={{ position: "absolute", left: 0, top: 0, ...PAPIER, width: PAPIER.l, height: PAPIER.h, color: "#1d1f22", letterSpacing: "-.015em", whiteSpace: "nowrap", fontSize: 14 }}>
  {LU.map((b, k) => <i key={k} style={{ position: "absolute", left: b.x - 6, top: b.y, width: b.l + 8, height: b.h, borderRadius: 5, background: `rgba(${ton},${0.22 * (vif[k] ?? 0)})` }} />)}
  {n > 0 && <><div style={{ position: "absolute", left: 30, top: 25, fontSize: 22, fontWeight: 600, lineHeight: "28px" }}>Papeteries Dumas</div><div style={{ position: "absolute", right: 30, top: 28, fontSize: 15, color: "#7b7e82", lineHeight: "22px" }}>Facture F-2291</div></>}
  {[["Date", "12/11/2026"], ["Votre commande", "BC-0418"], ["Échéance", "12/12/2026"], ["Montant TTC", "1 284,00 €"]].map(([a, v], k) => n > 1 + k && <div key={a} style={{ position: "absolute", left: 30 + 225 * (k % 2), top: 73 + 58 * (k >> 1), lineHeight: "20px" }}><div style={{ fontSize: 13, color: "#7b7e82" }}>{a}</div><div style={{ fontSize: 17, fontWeight: 500, lineHeight: "26px", fontVariantNumeric: "tabular-nums" }}>{v}</div></div>)}
  {n > 5 && <div style={{ position: "absolute", left: 30, right: 30, top: 193, height: 30, borderBottom: "1px solid #d9dbde", color: "#7b7e82", fontSize: 13, lineHeight: "26px" }}><span>Article</span><span style={{ position: "absolute", left: 225 }}>Quantité</span><span style={{ position: "absolute", right: 0 }}>Montant HT</span></div>}
  {ARTICLES.map((l, k) => n > 6 + k * 0.4 && <div key={k} style={{ position: "absolute", left: 30, right: 30, top: 224 + k * 38, height: 37, borderBottom: "1px solid #eceded", lineHeight: "37px", fontVariantNumeric: "tabular-nums" }}><span>{l[0]}</span><span style={{ position: "absolute", left: 225 }}>{l[1]}</span><span style={{ position: "absolute", right: 0 }}>{l[2]}</span></div>)}
  {n > 8 && [["Total HT", "1 070,00"], ["TVA 20 %", "214,00"], ["Total TTC", "1 284,00 €"]].map(([a, v], k) => <div key={a} style={{ position: "absolute", left: 255, right: 30, top: 426 + k * 34, lineHeight: "34px", fontWeight: k > 1 ? 600 : 400, fontVariantNumeric: "tabular-nums" }}><span style={{ color: k > 1 ? undefined : "#7b7e82" }}>{a}</span><span style={{ position: "absolute", right: 0 }}>{v}</span></div>)}
</div>;

/** La commande, sortie du logiciel d'Alice : mêmes gris, mêmes lettres. 416 × 208 points, une ligne tous les 26 points comme dans l'extrait. */
export const COMMANDE = { l: 416, h: 208 };
export const Commande: React.FC = () => <div style={{ position: "absolute", left: 0, top: 0, width: COMMANDE.l, height: COMMANDE.h, ...POLICE, fontSize: 13, lineHeight: "18px" }}><div style={{ position: "absolute", left: 0, top: 0, width: COMMANDE.l, height: 32, lineHeight: "31px", background: "#dde1e5", borderBottom: `1px solid ${BORD}`, boxSizing: "border-box", padding: "0 16px", fontWeight: 700, color: "#3b4147" }}>Commande<span style={{ position: "absolute", right: 16, fontWeight: 400, color: DOUX, fontSize: 12.5 }}>Passée par Alice le 05/11/26</span></div><div style={{ position: "absolute", left: 16, top: 41, color: DOUX, lineHeight: "18px" }}>18 articles, tous reçus.</div><i style={{ position: "absolute", left: 16, right: 16, top: 66, height: 1, background: FILET }} />
  {([["Fournisseur", "PAPETERIES DUMAS"], ["Reçue le", "09/11/26"], ["Commande", "BC-0418"], ["Articles", "18"], ["Montant TTC", "1 284,00"]] as const).map(([n, v], k) => <div key={n} style={{ position: "absolute", left: 16, right: 16, top: 73 + k * 26, display: "flex", justifyContent: "space-between" }}><span style={{ color: DOUX }}>{n}</span><span style={{ fontWeight: k % 2 ? 400 : 700 }}>{v}</span></div>)}</div>;

/** Le courriel du fournisseur, avec sa facture jointe : 304 × 112 points. `charge` : la pièce jointe, de 0 à 1. */
export const COURRIEL = { l: 304, h: 112 }, JOINTE = { x: 15, y: 60, l: 274, h: 38 };
export const Courriel: React.FC<{ charge?: number }> = ({ charge = 1 }) => <div style={{ position: "absolute", left: 0, top: 0, width: COURRIEL.l, height: COURRIEL.h, letterSpacing: "-.02em" }}>
  <span style={{ position: "absolute", left: 15, top: 14, width: 30, height: 30, borderRadius: "50%", background: "#eceae7", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 600, color: "#4b4a48" }}>PD</span>
  <div style={{ position: "absolute", left: 55, top: 11.5, fontSize: 15, fontWeight: 600, color: "#17181a", lineHeight: "19px", whiteSpace: "nowrap" }}>Papeteries Dumas</div><div style={{ position: "absolute", left: 55, top: 30, fontSize: 12.5, color: "#76787b", lineHeight: "17px", whiteSpace: "nowrap" }}>Votre facture du 12 novembre</div>
  <span style={{ position: "absolute", right: 15, top: 13, fontSize: 11.5, color: "#9a9c9f", lineHeight: "17px" }}>9 h 12</span>
  <div style={{ position: "absolute", left: 15, right: 15, top: 60, height: 38, borderRadius: 8, border: "1px solid #e4e2df", boxSizing: "border-box", overflow: "hidden", background: "#fbfaf9", display: "flex", alignItems: "center", gap: 9, padding: "0 11px", fontSize: 12.5, fontWeight: 500, color: "#2b2c2e", whiteSpace: "nowrap" }}><svg width={15} height={18} viewBox="0 0 15 18" fill="none"><path d="M1 2.5A1.5 1.5 0 0 1 2.5 1H9.5L14 5.5V15.5A1.5 1.5 0 0 1 12.5 17H2.5A1.5 1.5 0 0 1 1 15.5Z" fill="#fff" stroke="#ef7f42" strokeWidth={1.4} strokeLinejoin="round" /><path d="M9.5 1V5.5H14M4 9h7M4 12h5" stroke="#ef7f42" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" /></svg>Facture Papeteries Dumas<span style={{ marginLeft: "auto", color: "#9a9c9f", fontWeight: 400 }}>1 page</span>{charge < 1 && charge > 0 && <i style={{ position: "absolute", left: 0, bottom: 0, height: 3, width: `${100 * charge}%`, background: "#ef7f42" }} />}</div></div>;
