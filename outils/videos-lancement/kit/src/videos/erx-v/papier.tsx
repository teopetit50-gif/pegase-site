import React from "react";
import { T } from "../extrait/base";
import { Ombre } from "../../kit/ombre";

/* LES FACTURES REÇUES : des papiers de fournisseurs, sans couleur. Douze, les mêmes et à la même place les deux nuits. */
type Piece = { nom: string; metier: string; no: string; pour: string; date: string; ech: string; cde: string; L: [string, string, string][]; ht: string; tva: string; ttc: string; signe: React.ReactNode };
const n = "\u00a0";
const euros = (c: number) => `${Math.floor(c / 100000) ? `${Math.floor(c / 100000)}${n}${String(Math.floor(c / 100) % 1000).padStart(3, "0")}` : Math.floor(c / 100)},${String(c % 100).padStart(2, "0")} €`;
/** Une facture dont les totaux se calculent : lignes en centimes, TVA à 20 %. */
const piece = (nom: string, metier: string, no: string, pour: string, j: string, cde: string, L: [string, string, number][], signe: React.ReactNode): Piece => { const ht = L.reduce((v, l) => v + l[2], 0), tva = Math.round(ht * 0.2); return { nom, metier, no, pour, date: `${j} nov. 2026`, ech: `${j} déc. 2026`, cde, L: L.map(([a, q, c]) => [a, q, euros(c)]), ht: euros(ht), tva: euros(tva), ttc: euros(ht + tva), signe }; };
export const PIECES = {
  dumas: { nom: "Papeteries Dumas", metier: "Fournitures de bureau", no: "8841", pour: "Maison Laurent SAS", date: "12 nov. 2026", ech: "12 déc. 2026", cde: "BC-0418", L: [["Ramette A4, carton de 5", "12", "378,00 €"], ["Classeur à levier", "48", "165,60 €"], ["Cartouche d’encre noire", "10", "316,80 €"]], ht: "860,40 €", tva: "172,08 €", ttc: `1${n}032,48 €`, signe: <><rect x={5} y={3} width={12} height={16} rx={1.6} /><path d="M9 21h10.4a1.6 1.6 0 0 0 1.6-1.6V7.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" /></> },
  vidal: { nom: "Cartons Vidal", metier: "Emballages", no: "2217", pour: "Alpes Distribution", date: "9 nov. 2026", ech: "9 déc. 2026", cde: "BC-0411", L: [["Carton double cannelure", "200", "236,00 €"], ["Film étirable", "12", "94,80 €"], ["Ruban adhésif", "36", "61,20 €"]], ht: "392,00 €", tva: "78,40 €", ttc: "470,40 €", signe: <><path d="M12 2 21 6.6 12 11.2 3 6.6z" /><path d="M3 9l8 4.1V22l-8-4.2z" /><path d="M21 9l-8 4.1V22l8-4.2z" /></> },
  morel: { nom: "Étanchéité Morel", metier: "Travaux de toiture", no: "0674", pour: "SCI des Quais", date: "15 nov. 2026", ech: "15 déc. 2026", cde: "BC-0420", L: [["Reprise d’étanchéité", "1", `2${n}150,00 €`], ["Évacuation pluviale", "2", "340,00 €"], ["Nettoyage du toit", "1", "210,00 €"]], ht: `2${n}700,00 €`, tva: "540,00 €", ttc: `3${n}240,00 €`, signe: <><path d="M12 3 22 12.4H2z" /><path d="M5 14h14v7H5z" /></> },
  route: { nom: "Route Express", metier: "Transport et livraison", no: "5530", pour: "Alpes Distribution", date: "18 nov. 2026", ech: "18 déc. 2026", cde: "BC-0424", L: [["Livraison, une palette", "3", "285,00 €"], ["Livraison express", "1", "96,00 €"], ["Enlèvement", "2", "64,00 €"]], ht: "445,00 €", tva: "89,00 €", ttc: "534,00 €", signe: <path d="M3 4h8l8 8-8 8H3l8-8z" /> },
  net: { nom: "Net Service", metier: "Entretien des locaux", no: "1190", pour: "Maison Laurent SAS", date: "22 nov. 2026", ech: "22 déc. 2026", cde: "BC-0431", L: [["Entretien, novembre", "1", "200,00 €"], ["Vitrerie", "1", "43,00 €"], ["Produits d’entretien", "1", "22,00 €"]], ht: "265,00 €", tva: "53,00 €", ttc: "318,00 €", signe: <path d="M12 2.4c4 5 6.6 8.3 6.6 12A6.6 6.6 0 0 1 12 21.2a6.6 6.6 0 0 1-6.6-6.8c0-3.7 2.6-7 6.6-12z" /> },
  carpentier: piece("Mobilier Carpentier", "Mobilier de bureau", "3306", "Maison Laurent SAS", "10", "BC-0413", [["Chaise de bureau", "6", 74400], ["Table de réunion", "1", 51000], ["Livraison et montage", "1", 9000]], <path d="M6 2.6h12v9H6zM4 13h16v3.4H4zM6 17.4h2.6V22H6zM15.4 17.4H18V22h-2.6z" />),
  colin: piece("Imprimerie Colin", "Impression", "5630", "Alpes Distribution", "13", "BC-0419", [["Étiquettes adhésives", "4 000", 38000], ["Catalogue, 24 pages", "150", 46500], ["Mise en page", "1", 12000]], <><path d="M6.4 2.6h11.2V7H6.4zM3 8.2h18v8.2h-3.4v-3H6.4v3H3z" /><path d="M7.8 14.8h8.4v6.6H7.8z" /></>),
  lebrun: piece("Fournitures Lebrun", "Éclairage et bureau", "0912", "SCI des Quais", "16", "BC-0421", [["Lampe de bureau", "12", 41880], ["Multiprise", "20", 23800], ["Rallonge, 5 mètres", "10", 11900]], <><circle cx={12} cy={9.4} r={6.8} /><path d="M9 17.4h6V22H9z" /></>),
  bonnet: piece("Éclairage Bonnet", "Matériel électrique", "4471", "Alpes Distribution", "17", "BC-0422", [["Ampoule, lot de 6", "24", 28560], ["Détecteur de présence", "4", 15600], ["Bloc de secours", "2", 13400]], <path d="M13.6 2 4.4 13.6h6L9.4 22l10-12.2h-6.6z" />),
  roche: piece("Emballages Roche", "Cartons et papiers", "7025", "Maison Laurent SAS", "19", "BC-0426", [["Carton double", "300", 34500], ["Rouleau adhésif", "40", 7600], ["Papier de calage", "8", 10400]], <path d="M3 4h18v5H3zM4.4 10.4h15.2V21H4.4z" />),
  girard: piece("Transports Girard", "Transport routier", "0954", "SCI des Quais", "20", "BC-0428", [["Transport, deux palettes", "2", 42000], ["Hayon", "2", 7000], ["Attente au quai", "1", 4500]], <><path d="M2 6h11.4v9.6H2zM14.6 9H19l3 3.4v3.2h-7.4z" /><circle cx={7} cy={17.8} r={2.6} /><circle cx={17.4} cy={17.8} r={2.6} /></>),
  perrin: piece("Garage Perrin", "Entretien de véhicules", "1185", "Alpes Distribution", "21", "BC-0430", [["Révision, utilitaire", "1", 28900], ["Plaquettes de frein", "2", 11800], ["Main-d’œuvre", "2", 13600]], <path d="M12 2l8.7 5v10L12 22l-8.7-5V7zM12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6z" fillRule="evenodd" />),
} satisfies Record<string, Piece>;
export const LP = 400, HP = 540;
const G = "#7f8184", E = "#17181a", trait = (y: number, c = "#ecebe9") => <i style={{ position: "absolute", left: 30, top: y, width: LP - 60, height: 1, background: c }} />;
export const Papier: React.FC<{ p: keyof typeof PIECES; ombre?: number }> = ({ p, ombre = 1 }) => { const f = PIECES[p]; return (<>
  <Ombre l={LP} h={HP} dy={36} flou={70} retrait={34} c="48,38,28" o={0.36 * ombre} />
  <div style={{ position: "absolute", left: 0, top: 0, width: LP, height: HP, borderRadius: 8, background: "#fff", color: E, boxShadow: "0 0 0 1px rgba(30,26,22,.1), 0 2px 5px rgba(40,34,28,.05)" }}>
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
  </div></>); };
/* ── LES FEUILLES COUCHÉES : la facture ouverte et sa commande, l'une sous l'autre. 400 unités de large, agrandies 1,56 fois : tout s'y lit sur un téléphone.
      Les mêmes lignes et les mêmes montants que sur le papier debout ; la colonne des quantités est enlevée. ── */
/** La hauteur des trois lignes et du total : la même sur les deux feuilles. */
export const RANGS = [133, 153, 173, 200], LC = 400, HC = 228.2, R = 370;
const filet = (y: number, c = "#ecebe9") => <i style={{ position: "absolute", left: 30, top: y, width: LC - 60, height: 0.8, background: c }} />;
const Lignes: React.FC<{ p: keyof typeof PIECES; dit: string }> = ({ p, dit }) => { const f = PIECES[p]; return <>
  {f.L.map(([a, , m], k) => <React.Fragment key={a}>{k > 0 && filet(RANGS[k] - 10.4)}<T x={30} y={RANGS[k]} t={12.6}>{a}</T><T x={R} y={RANGS[k]} t={12.6} g={500} a="d">{m}</T></React.Fragment>)}
  <i style={{ position: "absolute", left: 150, top: RANGS[3] - 13, width: LC - 170, height: 26, borderRadius: 6, background: "#f5f4f2" }} /><T x={162} y={RANGS[3]} t={13} g={500}>{dit}</T><T x={R} y={RANGS[3]} t={17} g={600} e={-0.03} a="d">{f.ttc}</T></>; };
export const Couchee: React.FC<{ p: keyof typeof PIECES }> = ({ p }) => { const f = PIECES[p]; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: HC, background: "#fff", color: E }}>
    <span style={{ position: "absolute", left: 30, top: 16, width: 30, height: 30, borderRadius: 7, background: "#2a2c2f", display: "grid", placeItems: "center", color: "#fff" }}><svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>{f.signe}</svg></span>
    <T x={70} y={24} t={15.6} g={600} e={-0.02}>{f.nom}</T><T x={70} y={41} t={11} c={G}>{f.metier}</T>
    <T x={R} y={24} t={15.6} g={600} a="d" e={-0.02}>Facture</T><T x={R} y={41} t={11} c={G} a="d">{`n° ${f.no}`}</T>{filet(58)}
    <T x={30} y={74} t={11} c={G}>Adressée à</T><T x={30} y={92} t={13.4} g={500}>{f.pour}</T>
    {([["Date", f.date], ["Échéance", f.ech], ["Commande", f.cde]] as const).map(([a, b], k) => <React.Fragment key={a}><T x={214} y={73 + k * 16} t={11.6} c={G}>{a}</T><T x={R} y={73 + k * 16} t={11.6} g={500} a="d">{b}</T></React.Fragment>)}{filet(118)}
    <Lignes p={p} dit="À payer" />
  </div>); };
/** La commande qui correspond à une facture : les mêmes lignes, aux mêmes hauteurs, sur la feuille de celui qui a commandé. */
export const Bon: React.FC<{ p: keyof typeof PIECES }> = ({ p }) => { const f = PIECES[p]; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: HC, background: "#fff", color: E }}>
    <i style={{ position: "absolute", left: 0, top: 0, width: LC, height: 58, background: "#f1f1ef" }} />
    <T x={30} y={24} t={15.6} g={600} e={-0.02}>{f.pour}</T><T x={30} y={41} t={11} c={G}>Service des achats</T><T x={R} y={32} t={15.6} g={600} a="d" e={-0.02}>Commande</T>
    <T x={30} y={74} t={11} c={G}>Passée à</T><T x={30} y={92} t={13.4} g={500}>{f.nom}</T><T x={214} y={105} t={11.6} c={G}>Numéro</T><T x={R} y={105} t={13.4} g={600} a="d">{f.cde}</T>{filet(118)}
    <Lignes p={p} dit="Total" />
  </div>); };
/** Un papier posé : (x, y) = son centre, s = son échelle, a = son angle. `h` : sa hauteur, s'il se replie. `q` : 0 debout dans la liste, 1 couché, ouvert sur toute la largeur ; `vide` : 1 quand il n'y a plus rien d'écrit dessus. */
export const Pose: React.FC<{ p: keyof typeof PIECES; x: number; y: number; s?: number; a?: number; o?: number; ombre?: number; h?: number; q?: number; vide?: number; children?: React.ReactNode }> = ({ p, x, y, s = 1, a = 0, o = 1, ombre = 1, h, q = 0, vide = 0, children }) => {
  if (o <= 0) return null;
  if (h === undefined) return <div style={{ position: "absolute", left: 0, top: 0, width: LP, height: HP, transformOrigin: "50% 50%", transform: `translate(${x - LP / 2}px,${y - HP / 2}px) rotate(${a}deg) scale(${s})`, opacity: o }}><Papier p={p} ombre={ombre} /></div>;
  // Son cadre change de forme : ce qui est écrit s'efface, puis la feuille couchée paraît. Jamais deux textes l'un sur l'autre.
  const l = LP * s, k = l / LC, d = Math.max(0, 1 - Math.max(0, q - 0.18) / 0.22) * (1 - vide), c = Math.min(1, Math.max(0, (q - 0.4) / 0.24)), r = 8 * Math.min(1, s + 0.2);
  return <div style={{ position: "absolute", left: 0, top: 0, width: l, height: h, transformOrigin: "50% 50%", transform: `translate(${x - l / 2}px,${y - h / 2}px) rotate(${a}deg)`, opacity: o }}><Ombre l={l} h={h} dy={36 * Math.min(1, s)} flou={70 * Math.min(1, s)} retrait={34 * Math.min(1, s)} c="48,38,28" o={0.36 * ombre} />
    <div style={{ position: "absolute", inset: 0, borderRadius: r, overflow: "hidden", background: "#fff" }}>
      {d > 0 && <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${s})`, opacity: d }}><Papier p={p} ombre={0} /></div>}
      {c > 0 && <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${k})`, opacity: c }}><Couchee p={p} /></div>}{children}</div>
    <i style={{ position: "absolute", inset: 0, borderRadius: r, boxShadow: "0 0 0 1px rgba(30,26,22,.1), 0 2px 5px rgba(40,34,28,.05)" }} /></div>;
};
