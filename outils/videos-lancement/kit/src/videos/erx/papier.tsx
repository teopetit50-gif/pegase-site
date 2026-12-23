import React from "react";
import { T } from "../extrait/base";

/* LES FACTURES REÇUES : des papiers de fournisseurs, sans couleur. Cinq, les mêmes d'un bout à l'autre du film. */
type Piece = { nom: string; metier: string; no: string; pour: string; date: string; ech: string; cde: string; L: [string, string, string][]; ht: string; tva: string; ttc: string; signe: React.ReactNode };
const n = "\u00a0";
export const PIECES: Record<"dumas" | "vidal" | "morel" | "route" | "net", Piece> = {
  dumas: { nom: "Papeteries Dumas", metier: "Fournitures de bureau", no: "8841", pour: "Maison Laurent SAS", date: "12 nov. 2026", ech: "12 déc. 2026", cde: "BC-0418", L: [["Ramette A4, carton de 5", "12", "378,00 €"], ["Classeur à levier", "48", "165,60 €"], ["Cartouche d’encre noire", "10", "316,80 €"]], ht: "860,40 €", tva: "172,08 €", ttc: `1${n}032,48 €`, signe: <><rect x={5} y={3} width={12} height={16} rx={1.6} /><path d="M9 21h10.4a1.6 1.6 0 0 0 1.6-1.6V7.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" /></> },
  vidal: { nom: "Cartons Vidal", metier: "Emballages", no: "2217", pour: "Alpes Distribution", date: "9 nov. 2026", ech: "9 déc. 2026", cde: "BC-0411", L: [["Carton double cannelure", "200", "236,00 €"], ["Film étirable", "12", "94,80 €"], ["Ruban adhésif", "36", "61,20 €"]], ht: "392,00 €", tva: "78,40 €", ttc: "470,40 €", signe: <><path d="M12 2 21 6.6 12 11.2 3 6.6z" /><path d="M3 9l8 4.1V22l-8-4.2z" /><path d="M21 9l-8 4.1V22l8-4.2z" /></> },
  morel: { nom: "Étanchéité Morel", metier: "Travaux de toiture", no: "0674", pour: "SCI des Quais", date: "15 nov. 2026", ech: "15 déc. 2026", cde: "BC-0420", L: [["Reprise d’étanchéité", "1", `2${n}150,00 €`], ["Évacuation pluviale", "2", "340,00 €"], ["Nettoyage du toit", "1", "210,00 €"]], ht: `2${n}700,00 €`, tva: "540,00 €", ttc: `3${n}240,00 €`, signe: <><path d="M12 3 22 12.4H2z" /><path d="M5 14h14v7H5z" /></> },
  route: { nom: "Route Express", metier: "Transport et livraison", no: "5530", pour: "Alpes Distribution", date: "18 nov. 2026", ech: "18 déc. 2026", cde: "BC-0424", L: [["Livraison, une palette", "3", "285,00 €"], ["Livraison express", "1", "96,00 €"], ["Enlèvement", "2", "64,00 €"]], ht: "445,00 €", tva: "89,00 €", ttc: "534,00 €", signe: <path d="M3 4h8l8 8-8 8H3l8-8z" /> },
  net: { nom: "Net Service", metier: "Entretien des locaux", no: "1190", pour: "Maison Laurent SAS", date: "22 nov. 2026", ech: "22 déc. 2026", cde: "BC-0431", L: [["Entretien, novembre", "1", "200,00 €"], ["Vitrerie", "1", "43,00 €"], ["Produits d’entretien", "1", "22,00 €"]], ht: "265,00 €", tva: "53,00 €", ttc: "318,00 €", signe: <path d="M12 2.4c4 5 6.6 8.3 6.6 12A6.6 6.6 0 0 1 12 21.2a6.6 6.6 0 0 1-6.6-6.8c0-3.7 2.6-7 6.6-12z" /> },
};
export const LP = 400, HP = 540;
const G = "#7f8184", E = "#17181a", trait = (y: number, c = "#ecebe9") => <i style={{ position: "absolute", left: 30, top: y, width: LP - 60, height: 1, background: c }} />;
export const Papier: React.FC<{ p: keyof typeof PIECES }> = ({ p }) => { const f = PIECES[p]; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: LP, height: HP, borderRadius: 8, background: "#fff", color: E, boxShadow: "0 0 0 1px rgba(30,26,22,.1), 0 2px 5px rgba(40,34,28,.05), 0 36px 70px -34px rgba(48,38,28,.36)" }}>
    <span style={{ position: "absolute", left: 30, top: 32, width: 36, height: 36, borderRadius: 8, background: "#2a2c2f", display: "grid", placeItems: "center", color: "#fff" }}><svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>{f.signe}</svg></span>
    <T x={78} y={41} t={17} g={600} e={-0.02}>{f.nom}</T><T x={78} y={60} t={12} c={G}>{f.metier}</T>
    <T x={LP - 30} y={41} t={17} g={600} a="d" e={-0.02}>Facture</T><T x={LP - 30} y={60} t={12} c={G} a="d">{`n° ${f.no}`}</T>
    {trait(92)}
    <T x={30} y={116} t={11.6} c={G}>Adressée à</T><T x={30} y={135} t={14.4} g={500}>{f.pour}</T>
    {([["Date", f.date], ["Échéance", f.ech], ["Commande", f.cde]] as const).map(([a, b], k) => <React.Fragment key={a}><T x={222} y={116 + k * 20} t={12} c={G}>{a}</T><T x={LP - 30} y={116 + k * 20} t={12} g={500} a="d">{b}</T></React.Fragment>)}
    <i style={{ position: "absolute", left: 30, top: 184, width: LP - 60, height: 28, borderRadius: 5, background: "#f5f4f2" }} /><T x={42} y={198} t={11.4} g={500} c="#6d6f72">Article</T><T x={268} y={198} t={11.4} g={500} c="#6d6f72" a="d">Quantité</T><T x={LP - 42} y={198} t={11.4} g={500} c="#6d6f72" a="d">Montant</T>
    {f.L.map(([a, q, m], k) => <React.Fragment key={a}><T x={42} y={235 + k * 40} t={13.4}>{a}</T><T x={268} y={235 + k * 40} t={13.4} c="#55575a" a="d">{q}</T><T x={LP - 42} y={235 + k * 40} t={13.4} a="d">{m}</T>{trait(255 + k * 40)}</React.Fragment>)}
    <T x={172} y={362} t={12.6} c={G}>Total hors taxes</T><T x={LP - 42} y={362} t={12.6} a="d">{f.ht}</T><T x={172} y={384} t={12.6} c={G}>TVA</T><T x={LP - 42} y={384} t={12.6} a="d">{f.tva}</T>
    <i style={{ position: "absolute", left: 156, top: 402, width: LP - 186, height: 48, borderRadius: 7, background: "#f5f4f2" }} /><T x={172} y={426} t={14} g={500}>À payer</T><T x={LP - 42} y={426} t={19} g={600} e={-0.03} a="d">{f.ttc}</T>
    {trait(484)}<T x={30} y={505} t={11} c="#a0a2a5">{`${f.nom}, règlement par virement à 30 jours.`}</T>
  </div>); };
/** Un papier posé : (x, y) = son centre, s = son échelle, a = son angle. */
export const Pose: React.FC<{ p: keyof typeof PIECES; x: number; y: number; s?: number; a?: number; o?: number }> = ({ p, x, y, s = 1, a = 0, o = 1 }) => o <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, width: LP, height: HP, transformOrigin: "50% 50%", transform: `translate(${x - LP / 2}px,${y - HP / 2}px) rotate(${a}deg) scale(${s})`, opacity: o }}><Papier p={p} /></div>;
