import React, { useContext } from "react";
import { A, Bascule, Boite, borne, Bouton, C, Case, Coche, E, Filet, Frappe, melange, mesure, mix, OMBRE_FEUILLE, Passe, POLICE, pr, RET, Roule, Souris, Symbole, Tx, useE, useT } from "../base";
import { BORD, Bande, CadreIA, Carte, CX, CY, Fenetre, FH, FW, GAU, HAU, HAUT, Ic, K0, K1, KW, larg, LARG, Pastille, Pilier, Plan, Rang, Reel, ligne, Tableau, TH, Tuile, TXT, useEuro, useL, X0, X1 } from "./cadre";

/* Les 18 gestes, dans le vrai tableau de bord d'Omega (voir cadre.tsx). Le contenu va de x = 180 à 914 et de y = 78 à 514. */
const M = 0.42, G = C.gris, FORT = 550, CHOISI = "#f3f6ff", VOILE = "rgba(10,85,255,.05)", HT = 78, PAS = 64;
type D = (fr: string, en: string) => string;
const liste = (d: D, fr: string, en: string) => d(fr, en).split("|");
const VENTES = (d: D) => liste(d, "Clients|Devis|Factures|Relances", "Customers|Quotes|Invoices|Reminders"), ACHATS = (d: D) => liste(d, "Commandes|Factures|Fournisseurs", "Orders|Invoices|Suppliers"), BANQUE = (d: D) => liste(d, "Compte|Rapprochement|Paiements", "Account|Matching|Payments"), COMPTA = (d: D) => liste(d, "Comptes|TVA|Écritures|Clôture|Export", "Accounts|VAT|Entries|Closing|Export"), REGLAGES = (d: D) => liste(d, "Équipe|Accès|Import", "Team|Access|Import"), VALIDER = (d: D) => liste(d, "Propositions|Messages", "Suggestions|Messages");
/** Le nom de quelqu'un, précédé de ses initiales. */
const Nom: React.FC<{ nom: string; x?: number; y: number; t?: number; c?: string; o?: number }> = ({ nom, x = X0, y, t = 21, c = TXT, o }) => <><Pastille nom={nom} x={x + t / 2} y={y} t={t} o={o} /><Tx x={x + t + 8} y={y} t={13} ch={-0.008} c={c} o={o}>{nom}</Tx></>;
/** La liste à gauche du détail : un nom, une ligne grise, une valeur. */
const LW = 288, DX = K0 + LW + 18, DW = K1 - DX;
const Liste: React.FC<{ titre: string; ic: string; l: [string, string, React.ReactNode?][]; ici?: number }> = ({ titre, ic, l, ici = 0 }) => <>
  <Carte x={K0} y={HT} w={LW} h={436} /><Ic n={ic} x={K0 + 20} y={HT + TH / 2} t={14} c={G} /><Tx x={K0 + 34} y={HT + TH / 2} t={12.5} g={500} c={G} ch={-0.005}>{titre}</Tx><Filet x={K0} y={HT + TH} w={LW} c={BORD} />
  <Boite x={K0 + 6} y={HT + TH + 6 + ici * PAS} w={LW - 12} h={56} r={6} fond="#f5f5f5" />
  {l.map(([a, b, c], i) => { const y = HT + TH + 34 + i * PAS; return <React.Fragment key={a}><Pastille nom={a} x={K0 + 28} y={y} t={26} /><Tx x={K0 + 49} y={y - 8.5} t={12.5} g={FORT} ch={-0.01} c={TXT}>{a}</Tx><Tx x={K0 + 49} y={y + 9} t={11.5} c={G} ch={0}>{b}</Tx>{c ? <Tx x={K0 + LW - 14} y={y - 8.5} t={12} a="d" ch={-0.01} c={TXT}>{c}</Tx> : null}</React.Fragment>; })}</>;
/** Une feuille de papier : un titre, des lignes grises. */
const Feuille: React.FC<{ x: number; y: number; w?: number; h?: number; nom?: string; tour?: number; o?: number; k?: number }> = ({ x, y, w = 78, h = 98, nom, tour = 0, o = 1, k = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 5, background: "#fff", boxShadow: OMBRE_FEUILLE, opacity: o, transform: `rotate(${tour}deg) scale(${k})` }}>
    {nom ? <Tx x={9} y={16} t={10} g={FORT}>{nom}</Tx> : null}{[0.72, 0.9, 0.8, 0.9, 0.5].map((v, i) => <Boite key={i} x={9} y={(nom ? 30 : 14) + i * 11} w={(w - 18) * v} h={2.4} r={2} fond={i === 4 ? "#f3a06a" : "#e3e3e3"} />)}</div>
);
/** Ce qui arrive : une montée courte, puis plus rien ne bouge. */
const Monte: React.FC<{ u: number; d?: number; children: React.ReactNode }> = ({ u, d = 14, children }) => u <= 0 ? null : <div style={{ position: "absolute", left: 0, top: (1 - u) * d, opacity: borne(u * 1.5) }}>{children}</div>;
/** Une bande d'IA dont l'étiquette et la phrase se mesurent seules. */
const Resume: React.FC<{ y: number; h?: number; titre: string; txt: string; u?: number; children?: React.ReactNode }> = ({ y, h = 88, titre, txt, u, children }) => <Bande y={y} h={h} titre={titre} txt={txt} lt={larg(titre, 13, 550)} ltxt={larg(txt, 12.5)} u={u}>{children}</Bande>;
/** Un grand chiffre d'Omega. */
const Chiffre: React.FC<{ x: number; y: number; t?: number; a?: "g" | "d"; o?: number; children: React.ReactNode }> = ({ x, y, t = 25, a, o, children }) => <Tx x={x} y={y} t={t} g={600} a={a} o={o} ch={-0.02} c="#171717" style={{ fontVariantNumeric: "tabular-nums" }}>{children}</Tx>;
/** Les barreaux du site : `part` à gauche dans une couleur, le reste dans l'autre. `k` 0 → 1 : la seconde couleur gagne depuis la droite. */
const Barreaux: React.FC<{ x: number; y: number; w: number; h?: number; part: number; k: number; ca: [string, string]; cb: string; n?: number; pic?: number }> = ({ x, y, w, h = 44, part, k, ca, cb, n = 96, pic = 0 }) => { const p = w / n, s = Math.round(n * part);
  return <>{Array.from({ length: n }, (_, i) => { const u = i < s ? 0 : borne((k * (n - s + 8) - (n - 1 - i)) / 8), haut = i === 0 || i === s ? pic * (i === 0 ? 1 : k) : 0; return <Boite key={i} x={x + i * p} y={y - haut} w={p * 0.6} h={h + haut} r={1.5} fond={melange(melange(ca[0], ca[1], borne((i - s * 0.42) / 2)), cb, u)} />; })}</>; };

/* 1 · Votre première connexion : la carte d'entrée s'ouvre et devient Omega. */
const Connexion: React.FC = () => {
  const d = useL(), e = useE(), t = useT(), eu = useEuro(), o = e(2.75, 0.8, E.voyage), mdp = Math.round(8 * borne((t - 0.95) / 0.9) * (1 - pr(t, RET, RET + 0.2, E.lin))), n = 1 - borne(o * 3.2), p = borne((o - 0.55) / 0.45), lx = CX - 130, ly = CY - 172;
  const r = [mix(CX - 150, GAU, o), mix(ly, HAU, o), mix(300, LARG, o), mix(344, HAUT, o)], cw = (KW - 24) / 3;
  const haut: [string, string, string][] = [["ohistoire", d("3 relances à valider", "3 reminders to approve"), eu(5920)], ["opaiement", d("6 lignes à rapprocher", "6 lines to match"), d("Relevé de décembre", "December statement")], ["omessage", d("1 réponse prête", "1 reply ready"), "Garage du Lac"]];
  const prets: [string, string, string, string][] = [[d("Relance", "Reminder"), "Comptoir du Midi", "FAC-0412", eu(1840)], [d("Relance", "Reminder"), "Transports du Plateau", "FAC-0405", eu(3120)], [d("Relance", "Reminder"), "Menuiserie des Deux Rives", "FAC-0409", eu(960)], [d("Paiement", "Payment"), "Fournitures du Canal", "F-2291", eu(248.4)], [d("Devis", "Quote"), "Menuiserie des Deux Rives", "D-2026-0341", eu(1433.05)]];
  return <Plan>
    <Boite x={r[0]} y={r[1]} w={r[2]} h={r[3]} r={11} style={{ boxShadow: "0 0 0 1px rgba(32,35,34,.05), 0 24px 60px -18px rgba(40,24,48,.32)" }} />
    {n > 0 ? <div style={{ opacity: n }}><Symbole x={CX} y={ly + 41} t={28} /><Tx x={CX} y={ly + 80} t={17} g={600} a="c" ch={-0.02}>{d("Bienvenue, Alice.", "Welcome, Alice.")}</Tx><Tx x={CX} y={ly + 102} t={12} a="c" ch={0} c={G}>Maison Laurent SAS</Tx>
      <Tx x={lx + 1} y={ly + 139} t={11.5} ch={0} c={G}>{d("Votre nom", "Your name")}</Tx><Boite x={lx} y={ly + 151} w={260} h={36} r={7} fond="#f5f5f5" /><Tx x={lx + 13} y={ly + 169} t={13} ch={-0.008}>Alice Morel</Tx>
      <Tx x={lx + 1} y={ly + 209} t={11.5} ch={0} c={G}>{d("Votre mot de passe", "Your password")}</Tx><Boite x={lx} y={ly + 221} w={260} h={36} r={7} style={{ boxShadow: `inset 0 0 0 1.3px ${melange(BORD, C.bleu, pr(t, 0.7, 0.85) * (1 - pr(t, RET, RET + 0.3)))}` }} />
      {Array.from({ length: mdp }, (_, i) => <Boite key={i} x={lx + 14 + i * 11} y={ly + 236} w={6} h={6} r={3} fond={C.encre} />)}
      <Bouton x={lx} y={ly + 300} h={36} l={260} de={d("Entrer dans Omega", "Enter Omega")} appui={2.6} /></div> : null}
    {p > 0 ? <div style={{ position: "absolute", left: r[0] - 6, top: r[1] - 6, width: r[2] + 12, height: r[3] + 12, borderRadius: 16, overflow: o >= 1 ? "visible" : "hidden" }}><div style={{ position: "absolute", left: 6 - r[0], top: 6 - r[1], opacity: p }}><Fenetre ici="accueil" nom="Alice Morel" titre={d("Bonjour Alice.", "Hello Alice.")} />
      <Resume y={HT} titre={d("Résumé de l'IA", "AI summary")} txt={d("Tout est prêt : trois relances, un paiement et un devis attendent votre accord.", "All set: three reminders, a payment and a quote await your approval.")} u={e(3.1, 0.7)} />
      {haut.map(([a, b, c], i) => { const x = K0 + i * (cw + 12); return <Monte key={b} u={e(3.3 + i * 0.09, 0.55)}><Carte x={x} y={180} w={cw} h={58} /><Tuile n={a} x={x + 28} y={209} /><Tx x={x + 53} y={200} t={12.5} g={FORT} ch={-0.01} c={TXT}>{b}</Tx><Tx x={x + 53} y={218} t={11.5} ch={0} c={G}>{c}</Tx></Monte>; })}
      <Monte u={e(3.55, 0.55)}><Tableau y={252} n={5} h={42} c={[[X0, d("Préparé pour vous", "Prepared for you"), "oliste"], [350, d("Pour", "For"), "hclient"], [562, d("Pièce", "Document"), "hpiece"], [778, d("Montant", "Amount"), "hmontant", "d", 662], [804, d("Statut", "Status"), "hstatut"]]} />
        {prets.map(([a, b, c, m], i) => <React.Fragment key={c}><Rang y={ligne(252, 42, i)} h={42} filet={i < 4 ? undefined : ""} c={[[X0, a, "g", TXT, 500], [562, c, "g"], [778, m, "d"], [804, d("À valider", "To approve"), "g", TXT, 500]]} /><Nom nom={b} x={350} y={ligne(252, 42, i)} /></React.Fragment>)}</Monte></div></div> : null}
    <Souris k={M} de={[CX + 225, CY + 233]} cles={[[0.25, 0.7, CX + 5, ly + 243], [2.0, 2.5, CX + 21, ly + 304], [2.9, 3.6, 700, 504], [RET, RET + 0.45, CX + 225, CY + 233]]} clics={[0.72, 2.6]} />
  </Plan>;
};

/* 2 · Importer des fichiers : les feuilles tombent dans le cadre et deviennent un tableau. */
const Importer: React.FC = () => {
  const d = useL(), e = useE(), l = useEuro(), nb = (n: number) => l(n, 0).replace(/ ?€ ?/, "");
  const f: [string, string, number][] = [[d("clients.csv", "customers.csv"), d("Clients", "Customers"), 214], [d("fournisseurs.csv", "suppliers.csv"), d("Fournisseurs", "Suppliers"), 86], [d("articles.csv", "items.csv"), d("Articles", "Items"), 1240], [d("factures.csv", "invoices.csv"), d("Factures ouvertes", "Open invoices"), 37], [d("ecritures.csv", "entries.csv"), d("Écritures de 2026", "2026 entries"), 3512]];
  const g = e(0.75, 0.75, E.main), sur = e(1.2, 0.3) * (1 - e(1.75, 0.3)), z = e(1.75, 0.6, E.voyage), py = mix(440, 236, g), px = mix(770, 547, g), h = 54, Y = (i: number) => ligne(HT, h, i), dep = 1 - borne(g * 2.2);
  return <Plan><Fenetre ici="reglages" onglets={REGLAGES(d)} actif={2} icone="odossier" titre={d("Importer vos fichiers", "Import your files")} />
    <Boite x={K0} y={HT} w={KW} h={mix(320, 200, z)} r={8} fond={melange("#fafafa", CHOISI, sur)} o={1 - borne(z * 1.8)} style={{ border: `1.2px dashed ${melange("#cfcfcf", C.bleu, sur)}`, boxSizing: "border-box" }} />
    <Tx x={547} y={228} t={14} a="c" g={FORT} ch={-0.01} o={dep}>{d("Déposez vos fichiers ici.", "Drop your files here.")}</Tx><Tx x={547} y={249} t={12} a="c" ch={0} c={G} o={dep}>{d("Excel, CSV ou l'export de votre ancien logiciel", "Excel, CSV or an export from your old software")}</Tx>
    <Tableau n={5} h={h} o={borne((z - 0.5) * 2)} c={[[X0, d("Fichier", "File"), "odoc"], [410, d("Contenu", "Content"), "oliste"], [726, d("Lignes", "Rows"), null, "d", 620], [764, d("Statut", "Status"), "hstatut"]]} />
    {f.map(([n, c, q], i) => { const m = e(1.8 + i * 0.07, 0.7, E.voyage), v = e(2.75 + i * 0.22, 0.4), k = i - 2, y = Y(i);
      return <React.Fragment key={n}>{m < 1 ? <Boite x={mix(px - 39 + k * 7, K0 + 1, m)} y={mix(py - 49 + k * 2, y - h / 2 + 1, m)} w={mix(78, KW - 2, m)} h={mix(98, h - 2, m)} r={mix(5, 2, m)} ombre={OMBRE_FEUILLE} o={1 - borne((m - 0.8) * 5)} style={{ transform: `rotate(${k * 4 * (1 - m)}deg)` }}>{m < 0.4 ? <div style={{ opacity: 1 - m * 2.5 }}>{[0.7, 0.9, 0.8, 0.9, 0.6].map((w, j) => <Boite key={j} x={9} y={16 + j * 12} w={60 * w} h={2.4} r={2} fond={j === 4 ? "#f3a06a" : "#e3e3e3"} />)}</div> : null}</Boite> : null}
        {m > 0.5 ? <Rang y={y} h={h} o={(m - 0.5) * 2} filet={i < 4 ? undefined : ""} c={[[X0, n, "g", TXT, 500], [410, c, "g"], [726, nb(q), "d"], [764 + 18 * v, <Passe key="p" u={v} de={d("Lecture…", "Reading…")} vers={d("Importé", "Imported")} ca={C.pale} />, "g", TXT, 500]]} /> : null}<Coche x={770} y={y} t={13} u={v} c="#171717" /></React.Fragment>; })}
    <Resume y={HT + TH + 5 * h + 16} titre={d("Résumé de l'IA", "AI summary")} txt={d("5 089 lignes reprises. Votre historique est dans Omega.", "5,089 rows brought over. Your history is in Omega.")} u={e(4.0, 0.7)} />
    <Souris k={M} de={[782, 450]} cles={[[0.75, 1.5, 559, 246], [1.95, 2.6, 820, 480], [RET, RET + 0.45, 782, 450]]} clics={[0.7, 1.7]} />
  </Plan>;
};

/* 3 · Inviter un collègue : la ligne qu'on écrit rejoint l'équipe. */
const Inviter: React.FC = () => {
  const d = useL(), e = useE(), t = useT(), h = 42, m = pr(t, 3.35, 4.05, E.voyage), rep = pr(t, RET, RET + 0.4, E.milieu), Y = (i: number) => ligne(HT, h, i), y = mix(470, Y(6), m), nom = "Rémi Lambert", role = d("Commercial", "Sales"), c2 = 424, c3 = 590, c4 = 780, tape = e(0.85, 0.15) * (1 - pr(t, 3.4, 3.7));
  const l: [string, string, string][] = [["Paul Girard", d("Dirigeant", "Owner"), d("Aujourd'hui", "Today")], ["Alice Morel", d("Comptable", "Bookkeeper"), d("Aujourd'hui", "Today")], ["Maya Martin", d("Achats", "Purchasing"), d("Aujourd'hui", "Today")], ["Gabriel Meyer", d("Technicien", "Technician"), d("Hier", "Yesterday")], ["Adam Benali", d("Atelier", "Workshop"), d("Hier", "Yesterday")], ["Fanny Estève", d("Accueil", "Front desk"), d("Hier", "Yesterday")]];
  return <Plan><Fenetre ici="reglages" onglets={REGLAGES(d)} actif={0} icone="oequipe" titre={d("Votre équipe", "Your team")} />
    <Tableau n={6 + m * (1 - rep)} h={h} c={[[X0, d("Nom", "Name"), "hclient"], [c2, d("Rôle", "Role"), "oacces"], [c3, d("Dernière visite", "Last visit"), "ohistoire"], [c4, d("Statut", "Status"), "hstatut"]]} />
    {l.map(([a, b, c], i) => <React.Fragment key={a}><Rang y={Y(i)} h={h} filet={i < 5 || (m > 0.02 && rep < 0.98) ? undefined : ""} c={[[c2, b], [c3, c], [c4, d("Actif", "Active"), "g", TXT, 500]]} /><Nom nom={a} y={Y(i)} /></React.Fragment>)}
    <Tx x={K0} y={432} t={12.5} g={500} ch={-0.005} c={G}>{d("Inviter un collègue", "Invite a colleague")}</Tx><Carte x={K0} y={448} w={KW} h={44} /><Tx x={X0} y={470} t={13} ch={-0.008} c={C.pale} o={1 - tape}>{d("Son nom", "Their name")}</Tx>
    {t > RET ? <div style={{ opacity: rep }}><Bouton x={K1 - 7} y={470} a="d" h={30} de={d("Inviter", "Invite")} /></div> : null}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: t > RET ? HT + TH + (7 - rep) * h - 1 : 900, overflow: "hidden" }}><Boite x={K0} y={y - 22} w={KW} h={44} r={8} o={(1 - borne((m - 0.6) * 2.5)) * e(0.7, 0.15)} style={{ boxShadow: `inset 0 0 0 1.2px ${melange(BORD, C.bleu, e(0.85, 0.2) * (1 - e(3.2, 0.2)))}` }} />
    <Pastille nom={nom} x={X0 + 10.5} y={y} t={21} o={e(1.85, 0.3)} /><Tx x={X0 + 29} y={y} t={13} ch={-0.008} c={TXT}><Frappe txt={nom} de={1.05} vit={0.06} trait={[0.85, 2.2]} /></Tx>
    <Tx x={c2} y={y} t={13} ch={-0.008} c={TXT} o={e(2.15, 0.4)}>{role}</Tx><Tx x={c3} y={y} t={13} ch={-0.008} c={C.pale} o={borne((m - 0.7) * 3.4)}>{d("Pas encore", "Not yet")}</Tx>
    {m < 0.5 ? <div style={{ opacity: 1 - m * 2 }}><Bouton x={K1 - 7} y={y} a="d" h={30} de={d("Inviter", "Invite")} appui={3.2} /></div> : <Tx x={c4} y={y} t={13} g={500} ch={-0.008} c={C.accent} o={(m - 0.5) * 2}>{d("Invité", "Invited")}</Tx>}</div>
    <Souris k={M} de={[740, 500]} cles={[[0.3, 0.8, X0 + 120, 476], [2.5, 3.1, K1 - 38, 475], [3.6, 4.2, 700, 430], [RET, RET + 0.45, 740, 500]]} clics={[0.85, 3.2]} />
  </Plan>;
};

/* 4 · Valider un paiement : tout est vérifié, un clic, c'est vous qui décidez. */
const Paiement: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(3.3, 0.55), du = (j: string, m: string) => d(`Échéance le ${j}`, `Due ${m}`), cy = 158;
  const l: [string, string][] = [[d("Commande CF-2291", "Order CF-2291"), d("Reçue", "Received")], [d("Montant de la commande", "Order amount"), d("Identique", "Same")], [d("Compte du fournisseur", "Supplier's account"), d("Inchangé", "Unchanged")], [d("Échéance", "Due date"), d("31 décembre", "31 December")]];
  return <Plan><Fenetre ici="banque" qui="Paul Girard" onglets={BANQUE(d)} actif={2} icone="opaiement" titre={d("Paiements à venir", "Upcoming payments")} />
    <Liste titre={d("Cinq factures fournisseurs", "Five supplier invoices")} ic="ofacture" l={[["Fournitures du Canal", du("31 décembre", "31 December"), eu(248.4)], ["Aciers du Plateau", du("31 décembre", "31 December"), eu(4120)], ["Papeteries Dumas", du("5 janvier", "5 January"), eu(312.6)], ["Imprimerie du Parc", du("8 janvier", "8 January"), eu(386)], ["Location du Port", du("10 janvier", "10 January"), eu(690)]]} />
    <Tx x={DX} y={90} t={12.5} ch={-0.005} c={G}>{d("Fournitures du Canal · Facture F-2291", "Fournitures du Canal · Invoice F-2291")}</Tx><Chiffre x={DX - 1} y={122} t={30}>{eu(248.4)}</Chiffre>
    <CadreIA x={DX} y={cy} w={DW} h={240}><Ic n="eclat" x={22} y={24} t={17} /><Tx x={38} y={24} t={13.5} g={FORT} ch={-0.01} c={TXT}>{d("Contrôlé avec la commande", "Checked against the order")}</Tx><Filet x={14} y={46} w={DW - 28} c={BORD} />
      {l.map(([a, b], i) => { const y = 70 + i * 47; return <React.Fragment key={a}><Coche x={21} y={y} t={14} u={e(1.0 + i * 0.3, 0.4)} c="#171717" /><Tx x={38} y={y} t={12.5} ch={0} c={G}>{a}</Tx><Tx x={DW - 16} y={y} t={12.5} g={500} a="d" ch={0} c={TXT}>{b}</Tx>{i < 3 ? <Filet x={14} y={y + 23.5} w={DW - 28} c={LIGNE2} /> : null}</React.Fragment>; })}</CadreIA>
    <Bouton x={DX} y={434} h={36} de={d("Valider le paiement", "Approve the payment")} vers={d("Validé par vous", "Approved by you")} u={v} coche appui={3.25} />
    <Tx x={DX} y={474} t={12} ch={0} c={G}><Passe u={v} de={d("Rien n'est payé sans votre accord.", "Nothing is paid without your approval.")} vers={d("Paul Girard, aujourd'hui à 09:14", "Paul Girard, today at 9:14 am")} /></Tx>
    <Souris k={M} de={[780, 484]} cles={[[2.45, 3.1, DX + 92, 439], [3.7, 4.3, 740, 480], [RET, RET + 0.45, 780, 484]]} clics={[3.25]} />
  </Plan>;
};
const LIGNE2 = "#efefef";

/* 5 · Décider de ce qu'Omega propose : une pile de propositions, on tranche, elle devient une ligne. */
const Decider: React.FC = () => {
  const d = useL(), e = useE(), h = (x: string, y: string) => d(x, y), YT = 276, HL = 40;
  const props = [["ohistoire", d("Relance", "Reminder"), "Comptoir du Midi", d("Je relance la facture FAC-0412 ?", "Shall I chase invoice FAC-0412?"), d("1 840,00 €, en retard de 12 jours. Le message est prêt.", "€1,840.00, 12 days late. The message is ready."), h("09:14", "9:14 am")], ["omessage", d("Réponse", "Reply"), "Garage du Lac", d("Je confirme que sa pompe est là ?", "Shall I confirm the pump is in?"), d("Elle est arrivée ce matin, au comptoir.", "It arrived this morning, at the counter."), h("09:15", "9:15 am")], ["odoc", d("Devis", "Quote"), "Menuiserie des Deux Rives", d("J'envoie le devis de 1 433,05 € ?", "Shall I send the €1,433.05 quote?"), d("Quatre articles, valable 30 jours.", "Four items, valid for 30 days."), ""]];
  const c = [1.6, 3.0], p = c.map((x) => e(x + 0.06, 0.75, E.voyage)), rang = p[0] + p[1], Y = (i: number) => ligne(YT, HL, i), bt = 32, lb = (s: string) => mesure(s, bt * 0.385, 500, -0.012) + bt * 0.86, b1 = d("Valider", "Approve"), b2 = d("Modifier", "Edit"), c2 = 330, c3 = 780;
  return <Plan><Fenetre ici="valider" qui="Paul Girard" badge={3 - (p[0] > 0.5 ? 1 : 0) - (p[1] > 0.5 ? 1 : 0)} onglets={VALIDER(d)} actif={0} icone="oliste" titre={d("Omega vous propose", "Omega suggests")} />
    <Tableau y={YT} n={2 + rang} h={HL} c={[[X0, d("Décidé par vous", "Decided by you"), "oliste"], [c2, d("Pour", "For"), "hclient"], [c3, d("Heure", "Time"), "ohistoire"]]} />
    {[[d("Facture", "Invoice"), "Papeteries Dumas", h("08:47", "8:47 am")], [d("Relance", "Reminder"), "Atelier des Tilleuls", h("08:52", "8:52 am")]].map(([a, b, x], i) => <React.Fragment key={x}><Coche x={X0 + 7} y={Y(i)} t={13} u={1} c="#171717" /><Rang y={Y(i)} h={HL} filet={i < 1 || rang > 0.02 ? undefined : ""} c={[[X0 + 22, a, "g", TXT, 500], [c3, x]]} /><Nom nom={b} x={c2} y={Y(i)} /></React.Fragment>)}
    {props.map(([ic, a, b, q, s, x], i) => { const m = i < 2 ? p[i] : 0, r = i - rang, y0 = HT + 4 + Math.max(0, r) * 9, k = 1 - Math.max(0, r) * 0.025; if (i === 2 && r > 2.01) return null;
      const y = mix(y0, Y(2 + i) - HL / 2 + 1, m), hh = mix(160, HL - 2, m), om = 1 - borne((m - 0.7) / 0.3), voit = 1 - borne((m - 0.08) * 3.4);
      return <div key={a} style={{ position: "absolute", zIndex: 10 - i, left: K0 + m, top: y, width: KW - 2 * m, height: hh, borderRadius: mix(9, 3, m), transform: `scale(${m > 0 ? 1 : k})`, transformOrigin: "50% 100%", boxShadow: `0 12px 28px -14px rgba(40,24,48,${0.26 * om})` }}>
        <Boite x={0} y={0} w={KW - 2 * m} h={hh} r={mix(9, 3, m)} o={1 - borne((m - 0.93) * 16)} /><div style={{ position: "absolute", inset: 0, opacity: om }}><CadreIA x={0} y={0} w={KW - 2 * m} h={hh} r={mix(9, 3, m)} f={1 - borne(m * 1.6)} /></div>
        {voit > 0 ? <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 9, opacity: voit }}><Tuile n={ic} x={33} y={37} t={34} /><Tx x={62} y={28} t={12} ch={0} c={G}>{`${a} · ${b}`}</Tx><Tx x={61.5} y={49} t={17} g={600} ch={-0.02} c={TXT}>{q}</Tx><Tx x={62} y={75} t={12.5} ch={0} c={G}>{s}</Tx>
          <Bouton x={62} y={120} h={bt} de={b1} appui={c[i] ?? -9} /><Bouton x={70 + lb(b1)} y={120} h={bt} clair de={b2} /><Bouton x={78 + lb(b1) + lb(b2)} y={120} h={bt} clair de={d("Refuser", "Decline")} /></div> : null}
        {m > 0.45 ? <div style={{ position: "absolute", left: -K0 - m, top: 0, opacity: (m - 0.45) / 0.55 }}><Coche x={X0 + 7} y={HL / 2 - 1} t={13} u={borne((m - 0.6) / 0.4)} c="#171717" /><Rang y={HL / 2 - 1} h={HL} filet={i === 0 && p[1] > 0.02 ? undefined : ""} c={[[X0 + 22, a, "g", TXT, 500], [c3, x]]} /><Nom nom={b} x={c2} y={HL / 2 - 1} /></div> : null}</div>; })}
    <div style={{ position: "absolute", zIndex: 30 }}><Souris k={M} de={[720, 262]} cles={[[0.75, 1.45, K0 + 94, 207], [3.5, 4.2, 700, 258], [RET, RET + 0.45, 720, 262]]} clics={c} /></div>
  </Plan>;
};

/* 6 · Ouvrir ou couper notre accès : l'interrupteur est chez vous. */
const Acces: React.FC = () => {
  const d = useL(), e = useE(), u = e(2.0, 0.45), j = e(3.2, 0.6, E.milieu), h = 41, HJ = 35, YJ = HT + TH + 5 * h + 14, Y = (i: number) => ligne(HT, h, i), J = (i: number) => ligne(YJ, HJ, i), c2 = 420, c3 = 660, c4 = 830;
  const l: [string, React.ReactNode, string][] = [[d("L'équipe Omega", "The Omega team"), <Passe key="o" u={u} de={d("Ouvert, pour vous aider", "Open, to help you")} vers={d("Coupé par vous", "Cut by you")} cb={C.accent} />, d("Aujourd'hui", "Today")], [d("L'expert-comptable", "The accountant"), d("Lecture seule", "Read only"), d("Hier", "Yesterday")], ["Alice Morel", d("Comptabilité et banque", "Accounting and bank"), d("Aujourd'hui", "Today")], ["Rémi Lambert", d("Ventes", "Sales"), d("Aujourd'hui", "Today")], ["Gabriel Meyer", d("Bons d'intervention", "Job sheets"), d("Hier", "Yesterday")]];
  return <Plan><Fenetre ici="reglages" qui="Paul Girard" onglets={REGLAGES(d)} actif={1} icone="oacces" titre={d("Qui a accès à Omega", "Who can access Omega")} />
    <Tableau n={5} h={h} c={[[X0, d("Qui", "Who"), "hclient"], [c2, d("Accès", "Access"), "oacces"], [c3, d("Dernière visite", "Last visit"), "ohistoire"], [c4, d("Ouvert", "Open"), null]]} />
    <Boite x={K0 + 1} y={Y(0) - h / 2 + 1} w={KW - 2} h={h - 2} r={0} fond={VOILE} o={e(1.7, 0.3) * (1 - e(3.0, 0.4))} />
    {l.map(([a, b, c], i) => <React.Fragment key={a}><Rang y={Y(i)} h={h} filet={i < 4 ? undefined : ""} c={[...(i > 1 ? [] : [[X0 + 29, a, "g"] as [number, string, "g"]]), [c2, b], [c3, c]]} />{i > 1 ? <Nom nom={a} y={Y(i)} /> : i ? <Pastille nom="Expert Comptable" x={X0 + 10.5} y={Y(i)} t={21} /> : <><Boite x={X0} y={Y(0) - 10.5} w={21} h={21} r={11} fond="#171717" /><Symbole x={X0 + 10.5} y={Y(0)} t={12} c="#fff" /></>}<Bascule x={c4 + 18} y={Y(i)} k={0.34} u={i ? 1 : 1 - u} c="#262626" /></React.Fragment>)}
    <Tableau y={YJ} n={3 + j} h={HJ} c={[[X0, d("Journal des accès", "Access log"), "ohistoire"]]} />
    <Rang y={J(0)} h={HJ} o={borne((j - 0.35) * 1.6)} t={12.5} c={[[X0, d("Aujourd'hui, 14:06", "Today, 2:06 pm"), "g", G], [350, d("Paul Girard a coupé l'accès de l'équipe Omega.", "Paul Girard cut the Omega team's access."), "g", TXT, FORT]]} />
    {[[d("Hier, 17:20", "Yesterday, 5:20 pm"), d("Alice Morel a ouvert l'accès de l'expert-comptable.", "Alice Morel opened the accountant's access.")], [d("Lundi, 09:02", "Monday, 9:02 am"), d("Paul Girard a ouvert l'accès de l'équipe Omega.", "Paul Girard opened the Omega team's access.")], [d("Lundi, 08:55", "Monday, 8:55 am"), d("Paul Girard a invité Gabriel Meyer.", "Paul Girard invited Gabriel Meyer.")]].map(([a, b], i) => <Rang key={a} y={J(i + j)} h={HJ} t={12.5} filet={i < 2 ? undefined : ""} c={[[X0, a, "g", G], [350, b]]} />)}
    <Souris k={M} de={[760, 500]} cles={[[0.9, 1.8, c4 + 22, Y(0) + 5], [2.6, 3.3, 800, 345], [RET, RET + 0.45, 760, 500]]} clics={[1.95]} />
  </Plan>;
};

/* 7 · Coordonnées bancaires : l'ancien compte, le nouveau, un appel, puis vous confirmez. */
const Coordonnees: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), a = e(1.7, 0.4), v = e(3.35, 0.55), m = e(3.5, 0.75, E.voyage), w = KW / 2 - 7, y1 = 180, YT = 312, h = 38;
  return <Plan><Fenetre ici="achats" onglets={ACHATS(d)} actif={2} nom="Aciers du Plateau" titre="Aciers du Plateau" />
    <Resume y={HT} titre={d("RIB modifié détecté", "Bank details changed")} txt={d("Ce fournisseur demande à changer de compte bancaire. Appelez-le avant de confirmer.", "This supplier asks to change bank account. Call them before you confirm.")} />
    <Carte x={K0} y={y1} w={w} h={68} fond="#fafafa" o={1 - m} /><Tx x={K0 + 16} y={y1 + 22} t={12} ch={0} c={G} o={1 - m}>{d("Compte connu", "Known account")}</Tx><Tx x={K0 + 16} y={y1 + 45} t={16} g={600} c="#a3a3a3" o={1 - m} ch={0}>FR76 •••• 4021</Tx>
    <Carte x={mix(K0 + w + 14, K0, m)} y={y1} w={mix(w, KW, m)} h={68} bord={melange("#d4d4d4", "#262626", v)}><Tx x={16} y={22} t={12} ch={0} c={G}><Passe u={v} de={d("Compte demandé", "Requested account")} vers={d("Nouveau compte", "New account")} /></Tx><Tx x={16} y={45} t={16} g={600} ch={0} c={TXT}>FR76 •••• 7719</Tx></Carte>
    <Coche x={K1 - 28} y={y1 + 34} t={19} u={m} c="#171717" />
    <Case x={K0 + 10} y={280} t={18} u={a} /><Tx x={K0 + 29} y={280} t={13} ch={-0.008} c={TXT}>{d("J'ai appelé le fournisseur pour vérifier.", "I called the supplier to check.")}</Tx>
    <Bouton x={K1} y={280} a="d" h={36} de={d("Confirmer le nouveau compte", "Confirm the new account")} vers={d("Confirmé par vous", "Confirmed by you")} u={v} coche actif={Math.max(a, v)} appui={3.3} />
    <Tableau y={YT} n={4} h={h} c={[[X0, d("Règlement", "Payment"), "odate"], [340, d("Facture", "Invoice"), "hpiece"], [484, d("Compte", "Account"), "ocarte"], [752, d("Montant", "Amount"), "hmontant", "d", 640], [784, d("Statut", "Status"), "hstatut"]]} />
    {[["28/11", "F-2207", 3860], ["31/10", "F-2142", 4015], ["30/09", "F-2088", 2940], ["29/08", "F-2031", 3375]].map(([x, f, n], i) => <Rang key={f} y={ligne(YT, h, i)} h={h} filet={i < 3 ? undefined : ""} c={[[X0, x], [340, f], [484, "FR76 •••• 4021"], [752, eu(n as number), "d"], [784, d("Payé", "Paid"), "g", TXT, 500]]} />)}
    <Souris k={M} de={[720, 440]} cles={[[0.95, 1.6, K0 + 12, 285], [2.45, 3.15, K1 - 90, 286], [3.7, 4.3, K1 - 250, 292], [RET, RET + 0.45, 720, 440]]} clics={[1.68, 3.3]} />
  </Plan>;
};

/* 8 · Rapprocher la banque : chaque ligne du relevé retrouve sa pièce. */
const Banque: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), w = 318, xg = K0 + w, xd = K1 - w, rang = [2, 0, 1, 4, 3], h = 50, Y = (i: number) => HT + 26 + 22 + i * h;
  const g: [string, string, number][] = [["12/12", "Serres du Vallon", 2090], ["11/12", "Fournitures du Canal", -248.4], ["11/12", "Atelier des Tilleuls", 720], ["10/12", "Garage du Lac", 312], ["09/12", "Papeteries Dumas", -312.6], ["08/12", d("Paiement carte", "Card payment"), -86.2]];
  const r: [string, string, number][] = [["F-2291", "Fournitures du Canal", 248.4], ["FAC-0404", "Atelier des Tilleuls", 720], ["FAC-0398", "Serres du Vallon", 2090], ["F-2304", "Papeteries Dumas", 312.6], ["FAC-0401", "Garage du Lac", 312]];
  const u = rang.map((_, i) => e(2.05 + i * 0.27, 0.55, E.milieu)), fin = e(3.75, 0.5);
  return <Plan><Fenetre ici="banque" onglets={BANQUE(d)} actif={1} icone="otransfert" titre={d("Banque de décembre", "December bank")} droite={<Bouton x={K1} y={29} a="d" h={34} de={d("Rapprocher", "Match")} vers={d("5 lignes rapprochées", "5 lines matched")} u={fin} coche appui={1.8} />} />
    <Ic n="ofacture" x={K0 + 8} y={HT + 9} t={14} c={G} /><Tx x={K0 + 21} y={HT + 9} t={12.5} g={500} ch={-0.005} c={G}>{d("Votre relevé", "Your statement")}</Tx><Ic n="odoc" x={xd + 8} y={HT + 9} t={14} c={G} /><Tx x={xd + 21} y={HT + 9} t={12.5} g={500} ch={-0.005} c={G}>{d("Vos factures", "Your invoices")}</Tx>
    <svg width={FW} height={FH} style={{ position: "absolute", left: 0, top: 0 }}>{rang.map((k, i) => <path key={k} d={`M${xg} ${Y(i)} C${xg + 46} ${Y(i)} ${xd - 46} ${Y(k)} ${xd} ${Y(k)}`} fill="none" stroke={C.accent} strokeWidth={1.4} strokeLinecap="round" pathLength={1} strokeDasharray={`${u[i]} 2`} opacity={u[i] > 0 ? 1 : 0} />)}</svg>
    {g.map(([j, n, m], i) => { const q = i < 5 ? u[i] : 0; return <React.Fragment key={n}><Carte x={K0} y={Y(i) - 20} w={w} h={40} r={7} fond={i === 5 ? "#fafafa" : "#fff"} bord={melange(BORD, "#262626", q * 0.75)} /><Tx x={K0 + 13} y={Y(i)} t={12} ch={0} c={G}>{j}</Tx>{i < 5 ? <Pastille nom={n} x={K0 + 66} y={Y(i)} t={20} /> : <Boite x={K0 + 56} y={Y(i) - 10} w={20} h={20} r={10} fond="#ececec"><Ic n="ocarte" x={10} y={10} t={11} c="#737373" /></Boite>}<Tx x={K0 + 84} y={Y(i)} t={12.5} ch={-0.008} c={TXT}>{n}</Tx><Tx x={xg - 13} y={Y(i)} t={12.5} g={500} a="d" ch={-0.008} c={TXT}>{eu(m)}</Tx></React.Fragment>; })}
    {r.map(([f, n, m], k) => { const q = u[rang.indexOf(k)]; return <React.Fragment key={f}><Carte x={xd} y={Y(k) - 20} w={w} h={40} r={7} bord={melange(BORD, "#262626", borne((q - 0.7) * 3) * 0.75)} /><Tx x={xd + 13} y={Y(k)} t={12} ch={0} c={G}>{f}</Tx><Pastille nom={n} x={xd + 88} y={Y(k)} t={20} /><Tx x={xd + 106} y={Y(k)} t={12.5} ch={-0.008} c={TXT}>{n}</Tx><Tx x={K1 - 13} y={Y(k)} t={12.5} g={500} a="d" ch={-0.008} c={TXT}>{eu(m)}</Tx></React.Fragment>; })}
    <Resume y={426} titre={d("Résumé de l'IA", "AI summary")} txt={d("5 lignes sur 6 ont leur facture. Un paiement carte est à vérifier avec vous.", "5 of 6 lines have their invoice. One card payment is to check with you.")} u={fin} />
    <Souris k={M} de={[780, 400]} cles={[[0.95, 1.65, K1 - 50, 35], [2.3, 3.1, 780, 400], [RET, RET + 0.45, 780, 400]]} clics={[1.8]} />
  </Plan>;
};

/* 9 · Contrôler une facture fournisseur : Omega lit la pièce et la compare à la commande. */
const Fournisseur: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(3.5, 0.55), xf = K0, wf = 276, xc = xf + wf + 22, wc = K1 - xc, vu = (i: number) => e(1.0 + i * 0.27, 0.35), lu = e(2.6, 0.45);
  const z: [number, number, string, string, number?][] = [[64, 13, "Fournitures du Canal", "g", 550], [104, 12, d("Commande CF-2291", "Order CF-2291"), "g"], [262, 12, eu(207), "d"], [286, 12, eu(41.4), "d"], [314, 14.5, eu(248.4), "d", 600]];
  const l: [string, string][] = [[d("Fournisseur", "Supplier"), "Fournitures du Canal"], [d("Commande", "Order"), "CF-2291"], [d("Montant hors taxes", "Amount excl. VAT"), eu(207)], [d("TVA", "VAT"), eu(41.4)], [d("Total à payer", "Total due"), eu(248.4)]];
  return <Plan><Fenetre ici="achats" onglets={ACHATS(d)} actif={1} nom="Fournitures du Canal" titre={d("Facture Fournitures du Canal", "Fournitures du Canal invoice")} />
    <Boite x={xf} y={HT} w={wf} h={432} r={6} ombre={OMBRE_FEUILLE}><Tx x={18} y={29} t={15} g={600} ch={-0.015}>{d("Facture", "Invoice")}</Tx><Tx x={wf - 18} y={29} t={12} a="d" ch={0} c={G}>F-2291</Tx>
      {z.map(([y, , ,], i) => <Boite key={y} x={11} y={y - 12} w={(wf - 22) * vu(i)} h={24} r={4} fond="#fdece2" />)}
      <Tx x={18} y={82} t={11} ch={0} c={G}>12 rue du Canal</Tx><Filet x={18} y={132} w={wf - 36} c={BORD} />
      {[[d("Papier A4, 20 ramettes", "A4 paper, 20 reams"), 118.4], [d("Classeurs, 24 pièces", "Binders, 24 units"), 62.4], [d("Étiquettes, 6 boîtes", "Labels, 6 boxes"), 26.2]].map(([n, m], i) => <React.Fragment key={i}><Tx x={18} y={154 + i * 26} t={11.5} ch={0}>{n}</Tx><Tx x={wf - 18} y={154 + i * 26} t={11.5} ch={0} a="d">{eu(m as number)}</Tx></React.Fragment>)}<Filet x={18} y={236} w={wf - 36} c={BORD} />
      <Tx x={18} y={262} t={12} ch={0} c={G}>{d("Total hors taxes", "Total excl. VAT")}</Tx><Tx x={18} y={286} t={12} ch={0} c={G}>{d("TVA 20 %", "VAT 20%")}</Tx><Tx x={18} y={314} t={12} g={FORT} ch={0}>{d("Total à payer", "Total due")}</Tx>
      {z.map(([y, t, x, a, g]) => <Tx key={y} x={a === "g" ? 18 : wf - 18} y={y} t={t} ch={-0.005} a={a as "g" | "d"} g={g}>{x}</Tx>)}
      <Tx x={18} y={404} t={10.5} ch={0} c={C.pale}>{d("À régler avant le 31 décembre 2026", "Due by 31 December 2026")}</Tx></Boite>
    <CadreIA x={xc} y={HT} w={wc} h={318}><Ic n="eclat" x={23} y={25} t={18} /><Tx x={40} y={25} t={14} g={FORT} ch={-0.01} c={TXT}>{d("Extrait de la facture", "Read from the invoice")}</Tx><Tx x={16} y={50} t={12.5} ch={0} c={G}><Passe u={lu} de={d("Omega compare la pièce à votre commande.", "Omega compares it with your order.")} vers={d("Contrôlé avec la commande. Aucun écart.", "Checked against the order. No difference.")} cb={TXT} /></Tx><Filet x={16} y={70} w={wc - 32} c={BORD} />
      {l.map(([a, b], i) => { const y = 95 + i * 48; return <React.Fragment key={a}><Tx x={16} y={y} t={12.5} ch={0} c={G}>{a}</Tx><Tx x={wc - 40} y={y} t={12.5} g={500} a="d" ch={0} c={TXT}>{b}</Tx><Coche x={wc - 23} y={y} t={14} u={e(1.15 + i * 0.27, 0.4)} c="#171717" />{i < 4 ? <Filet x={16} y={y + 24} w={wc - 32} c={LIGNE2} /> : null}</React.Fragment>; })}</CadreIA>
    <Bouton ia x={xc} y={432} h={38} de={d("Valider la facture", "Approve the invoice")} vers={d("Validée par vous", "Approved by you")} u={v} coche appui={3.45} />
    <Tx x={xc} y={474} t={12.5} ch={0} c={G}>{d("L'écriture est prête, elle attend votre accord.", "The entry is ready and awaits your approval.")}</Tx>
    <Souris k={M} de={[820, 494]} cles={[[2.75, 3.3, xc + 86, 438], [3.9, 4.4, xc + 300, 484], [RET, RET + 0.45, 820, 494]]} clics={[3.45]} />
  </Plan>;
};

/* 10 · Les relances du jour : on coche, on envoie. */
export const RELANCES: [string, string, number][] = [["Comptoir du Midi", "FAC-0412", 1840], ["Transports du Plateau", "FAC-0405", 3120], ["Menuiserie des Deux Rives", "FAC-0409", 960]];
const HR = 36;
export const RELANCES_Y = (i: number) => ligne(HT, HR, i);
const Relances: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), { exo } = useContext(Reel), v = e(3.45, 0.5), Y = RELANCES_Y, c = [1.25, 1.75, 2.25], j = (n: number) => d(`${n} jours`, `${n} days`), n = [0.03, 0.03, 0.03].map((x, i) => e(c[i] + x, 0.3)), xn = 226, x2 = 442, x3 = 552, x4 = 746, x5 = 774, pl = Math.max(...n);
  const retard = [12, 21, 15], reste: [string, string, string, number, string][] = [["Atelier des Tilleuls", "FAC-0404", j(8), 720, d("Paiement en cours", "Payment coming")], ["Serres du Vallon", "FAC-0416", j(6), 1275, d("Promise le 28/12", "Promised 28/12")], ["Garage du Lac", "FAC-0418", j(4), 486, d("Relancé hier", "Sent yesterday")], ["Imprimerie du Parc", "FAC-0420", j(2), 2310, d("Attendre lundi", "Wait till Monday")]];
  return <Plan><Fenetre ici="ventes" onglets={VENTES(d)} actif={3} icone="ohistoire" titre={d("Relances de décembre", "December reminders")} />
    <Tableau n={7} h={HR} c={[[xn, d("Client", "Customer"), "hclient"], [x2, d("Facture", "Invoice"), "hpiece"], [x3, d("Retard", "Late by"), "ohistoire"], [x4, d("Reste dû", "Amount due"), "hdu", "d", 639], [x5, d("Statut", "Status"), "hstatut"]]} />
    <Case x={K0 + 22} y={HT + TH / 2} t={17} u={0} /><Boite x={K0 + 13.5} y={HT + TH / 2 - 8.5} w={17} h={17} r={5.1} fond="#262626" o={pl} /><Boite x={K0 + 18} y={HT + TH / 2 - 0.8} w={8} h={1.6} r={1} o={pl} />
    {RELANCES.map(([a, f, m], i) => { const u = n[i], q = e(3.6 + i * 0.1, 0.45); return <React.Fragment key={a}><Boite x={K0 + 1} y={Y(i) - HR / 2 + 1} w={KW - 2} h={HR - 1.5} r={0} fond={VOILE} o={u * (1 - q)} /><Case x={K0 + 22} y={Y(i)} t={17} u={u} /><Rang y={Y(i)} h={HR} c={[[x2, f], [x3, j(retard[i])], [x4, eu(m), "d"], [x5, <Passe key="p" u={q} de={d("Prête", "Ready")} vers={exo ? d("En attente", "On hold") : d("Partie", "Sent")} cb={exo ? TXT : C.accent} />, "g", TXT, FORT]]} /><Nom nom={a} x={xn} y={Y(i)} /></React.Fragment>; })}
    {reste.map(([a, f, r, m, s], i) => <React.Fragment key={f}><Case x={K0 + 22} y={Y(3 + i)} t={17} u={0} /><Rang y={Y(3 + i)} h={HR} filet={i < 3 ? undefined : ""} c={[[x2, f], [x3, r], [x4, eu(m), "d"], [x5, s, "g", G]]} /><Nom nom={a} x={xn} y={Y(3 + i)} /></React.Fragment>)}
    <Resume y={380} h={134} titre={d("Résumé de l'IA", "AI summary")} txt={d(`Trois relances sont prêtes, pour ${eu(5920)}. Quatre clients peuvent attendre.`, `Three reminders are ready, for ${eu(5920)}. Four customers can wait.`)}>
      <Bouton x={14} y={102} h={34} clair de={d("Voir les messages", "See the messages")} /><Bouton x={KW - 14} y={102} a="d" h={34} fond="#341b26" de={d("Envoyer les relances", "Send the reminders")} vers={exo ? d("Exercice réussi", "Exercise passed") : d("3 relances parties", "3 reminders sent")} u={v} coche appui={3.4} /></Resume>
    <Souris k={M} de={[720, 440]} cles={[[0.6, 1.15, K0 + 24, Y(0) + 5], [1.36, 1.66, K0 + 24, Y(1) + 5], [1.86, 2.16, K0 + 24, Y(2) + 5], [2.6, 3.2, K1 - 80, 488], [3.9, 4.5, 660, 452], [RET, RET + 0.45, 720, 440]]} clics={[...c, 3.4]} />
  </Plan>;
};

/* 11 · La TVA : des barreaux dont on retire la part déjà payée. */
const Tva: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), k = e(1.3, 1.0, E.milieu), v = e(3.5, 0.5), part = 3180 / 8420, q = e(2.3, 0.5), h = 38, y1 = HT + TH + 3 * h + 14, xs = K0 + 16, ws = KW - 32, s = Math.round(96 * (1 - part)), xv = xs + (ws / 96) * s;
  const l: [string, number, number][] = [[d("Ventes à 20 %", "Sales at 20%"), 38600, 7720], [d("Ventes à 10 %", "Sales at 10%"), 7000, 700], [d("Achats et frais à 20 %", "Purchases and costs at 20%"), 15900, -3180]];
  return <Plan><Fenetre ici="compta" onglets={COMPTA(d)} actif={1} icone="odoc" titre={d("TVA de novembre", "November VAT")} />
    <Tableau n={3} h={h} c={[[X0, d("Opérations", "Transactions"), "oliste"], [690, d("Hors taxes", "Excl. VAT"), "hmontant", "d", 560], [X1, d("TVA", "VAT"), "hdu", "d", 730]]} />
    {l.map(([a, b, c], i) => <Rang key={a} y={ligne(HT, h, i)} h={h} filet={i < 2 ? undefined : ""} c={[[X0, a, "g", TXT, 500], [690, eu(b, 0), "d"], [X1, eu(c, 0), "d"]]} />)}
    <Carte x={K0} y={y1} w={KW} h={132} /><Tx x={xs} y={y1 + 24} t={12.5} ch={0} c={G}>{d("TVA de vos ventes", "VAT on your sales")}</Tx><Tx x={xs + larg(d("TVA de vos ventes", "VAT on your sales"), 12.5) + 8} y={y1 + 24} t={12.5} g={600} ch={0} c={TXT}>{eu(8420, 0)}</Tx>
    <Barreaux x={xs} y={y1 + 72} w={ws} part={1 - part} k={k} ca={[melange("#c98cf6", "#b765f3", q), melange("#c98cf6", "#a03bef", q)]} cb="#8ed5a7" pic={26} />
    <Tx x={xs + 10} y={y1 + 52} t={11} ch={0} c={G} o={q}>{d("Reste à payer  62 %", "Left to pay  62%")}</Tx><Tx x={xv + 10} y={y1 + 52} t={11} ch={0} c={G} o={borne((k - 0.8) * 5)}>{d(`Déjà payée à vos fournisseurs  ${eu(3180, 0)}`, `Already paid to your suppliers  ${eu(3180, 0)}`)}</Tx>
    <Carte x={K0} y={y1 + 146} w={KW} h={106} /><Tx x={xs} y={y1 + 166} t={12.5} ch={0} c={G}>{d("Reste à payer", "Left to pay")}</Tx><Chiffre x={xs - 1} y={y1 + 201} t={30}><Roule g={600} ch={-0.02} de={eu(8420, 0)} vers={eu(5240, 0)} t0={2.0} /></Chiffre><Tx x={xs} y={y1 + 233} t={12} ch={0} c={G}>{d("Avant le 24 décembre", "By 24 December")}</Tx>
    <Bouton x={K1 - 16} y={y1 + 199} a="d" h={36} de={d("Préparer la déclaration", "Prepare the return")} vers={d("Prête à valider", "Ready to approve")} u={v} coche appui={3.45} />
    <Souris k={M} de={[640, 450]} cles={[[2.7, 3.3, K1 - 100, y1 + 204], [3.9, 4.5, 660, 456], [RET, RET + 0.45, 640, 450]]} clics={[3.45]} />
  </Plan>;
};

/* 12 · Préparer un devis : les lignes s'écrivent, le total suit. */
const Devis: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(4.1, 0.5), b = e(2.05, 0.4), h = 43, Y = (i: number) => ligne(HT, h, i), y = Y(3), n = 1 - e(1.0, 0.1), cw = KW / 2 - 7, y1 = HT + TH + 4 * h + 16, xr = K0 + cw + 14, q = 560, p = 730;
  const l: [string, string, number, number][] = [[d("Raccords laiton", "Brass fittings"), "40", 14.2, 568], [d("Tube cuivre", "Copper pipe"), "25", 12.6, 315], [d("Joints", "Seals"), "55", 2.91, 160.05]];
  return <Plan><Fenetre ici="ventes" qui="Rémi Lambert" onglets={VENTES(d)} actif={1} nom="Menuiserie des Deux Rives" titre={d("Devis D-2026-0341", "Quote D-2026-0341")} sous={d("Menuiserie des Deux Rives · Données d'exemple", "Menuiserie des Deux Rives · Sample data")} />
    <Tableau n={4} h={h} c={[[X0, d("Article", "Item"), "oliste"], [q, d("Quantité", "Quantity"), null, "d", 462], [p, d("Prix unitaire", "Unit price"), "hmontant", "d", 586], [X1, d("Prix HT", "Price excl. VAT"), "hdu", "d", 756]]} />
    {l.map(([a, k, u, m], i) => <Rang key={a} y={Y(i)} h={h} c={[[X0, a, "g", TXT, 500], [q, k, "d"], [p, eu(u), "d"], [X1, eu(m), "d"]]} />)}
    <Boite x={K0 + 1} y={y - h / 2 + 1} w={KW - 2} h={h - 2} r={6} style={{ boxShadow: `inset 0 0 0 1.3px ${C.bleu}` }} o={e(0.95, 0.15) * (1 - e(2.75, 0.3))} fond="transparent" />
    <Tx x={X0} y={y} t={13} g={500} ch={-0.008} c={TXT}><Frappe txt={d("Vannes", "Valves")} de={1.05} vit={0.075} trait={[0.95, 1.6]} /></Tx><Tx x={X0} y={y} t={13} ch={-0.008} c={C.pale} o={n * borne((n - 0.8) * 5)}>{d("Ajouter un article", "Add an item")}</Tx><Tx x={q} y={y} t={13} c={TXT} a="d" ch={-0.008}><Frappe txt="12" de={1.7} vit={0.1} trait={[1.62, 2.1]} /></Tx><Tx x={p} y={y} t={13} c={TXT} a="d" ch={-0.008} o={b}>{eu(32.5)}</Tx><Tx x={X1} y={y} t={13} c={TXT} a="d" ch={-0.008} o={b}>{eu(390)}</Tx>
    <Carte x={K0} y={y1} w={cw} h={184} /><Ic n="odoc" x={K0 + 22} y={y1 + 23} t={15} c={G} /><Tx x={K0 + 37} y={y1 + 23} t={12.5} g={500} ch={-0.005} c={G}>{d("Conditions", "Terms")}</Tx>
    {[[d("Acompte", "Deposit"), d("30 %", "30%")], [d("Paiement", "Payment"), d("À 30 jours", "30 days")], [d("Validité", "Valid for"), d("30 jours", "30 days")], [d("Livraison", "Delivery"), d("Sous 8 jours", "Within 8 days")]].map(([a, z], i) => <React.Fragment key={a}><Tx x={K0 + 15} y={y1 + 60 + i * 31} t={12.5} ch={0} c={G}>{a}</Tx><Tx x={K0 + cw - 15} y={y1 + 60 + i * 31} t={12.5} g={500} a="d" ch={0} c={TXT}>{z}</Tx></React.Fragment>)}
    <Carte x={xr} y={y1} w={cw} h={184} /><Tx x={xr + 16} y={y1 + 24} t={12.5} ch={0} c={G}>{d("Total hors taxes", "Total excl. VAT")}</Tx><Chiffre x={xr + 15} y={y1 + 55} t={30}><Roule g={600} ch={-0.02} de={eu(1043.05)} vers={eu(1433.05)} t0={2.3} /></Chiffre><Filet x={xr + 16} y={y1 + 96} w={cw - 32} c={BORD} />
    <Bouton x={xr + 16} y={y1 + 140} h={36} de={d("Envoyer à votre client", "Send to your customer")} vers={d("Prêt à envoyer", "Ready to send")} u={v} coche appui={4.05} />
    <Souris k={M} de={[700, 420]} cles={[[0.4, 0.85, X0 + 118, y + 5], [1.1, 1.6, X0 + 300, y + 34], [3.2, 3.85, xr + 100, y1 + 146], [4.4, 4.9, xr + 260, y1 + 152], [RET, RET + 0.45, 700, 420]]} clics={[0.92, 4.05]} />
  </Plan>;
};

/* 13 · Situation de chantier : on tire l'avancement, la facture du mois suit. */
const Situation: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), q = e(1.5, 1.0, E.milieu), v = e(4.0, 0.5), h = 40, Y = (i: number) => ligne(HT, h, i), xb = 508, wb = 330, y1 = HT + TH + 5 * h + 14, xs = K0 + 16;
  const lots: [string, number, number, number][] = [[d("Dépose", "Removal"), 6400, 1, 1], [d("Réseaux", "Pipework"), 14200, 0.85, 0.85], [d("Pose", "Fitting"), 18000, 0.4, 0.62], [d("Finitions", "Finishing"), 9600, 0.1, 0.1], [d("Mise en service", "Commissioning"), 3200, 0, 0]], pose = mix(0.4, 0.62, q), fait = (6400 + 14200 * 0.85 + 18000 * pose + 960) / 51400;
  return <Plan><Fenetre ici="ventes" qui="Paul Girard" onglets={VENTES(d)} actif={2} icone="ocible" titre={d("Situation n° 3", "Progress bill no. 3")} />
    <Tableau n={5} h={h} c={[[X0, d("Lot", "Work package"), "oliste"], [464, d("Marché", "Contract"), "hmontant", "d", 356], [xb, d("Avancement", "Progress"), "ocible", "g", 486]]} />
    <Boite x={K0 + 1} y={Y(2) - h / 2 + 1} w={KW - 2} h={h - 2} r={0} fond={VOILE} o={e(1.3, 0.3) * (1 - e(2.9, 0.4))} />
    {lots.map(([n, m, a, b], i) => { const x = mix(a, b, i === 2 ? q : 0), ici = i === 2; return <React.Fragment key={n}><Rang y={Y(i)} h={h} filet={i < 4 ? undefined : ""} c={[[X0, n, "g", TXT, 500], [464, eu(m, 0), "d"]]} /><Boite x={xb} y={Y(i) - 2.5} w={wb} h={5} r={3} fond="#e9e9e9" /><Boite x={xb} y={Y(i) - 2.5} w={wb * x} h={5} r={3} fond={ici ? C.accent : "#262626"} />{ici ? <Boite x={xb + wb * x - 8} y={Y(i) - 8} w={16} h={16} r={8} ombre="0 0 0 1px rgba(30,24,40,.1), 0 3px 7px -2px rgba(40,24,48,.35)" /> : null}<Tx x={X1} y={Y(i)} t={13} g={500} c={TXT} a="d" ch={-0.008} style={{ fontVariantNumeric: "tabular-nums" }}>{`${Math.round(x * 100)}${d(" %", "%")}`}</Tx></React.Fragment>; })}
    <Carte x={K0} y={y1} w={KW} h={172} /><Tx x={xs} y={y1 + 23} t={12.5} ch={0} c={G}>{d("Montant du marché", "Contract amount")}</Tx><Chiffre x={xs - 1} y={y1 + 48}>{eu(51400, 0)}</Chiffre><Tx x={xs + 230} y={y1 + 23} t={12.5} ch={0} c={G}>{d("À facturer ce mois-ci", "To bill this month")}</Tx><Chiffre x={xs + 229} y={y1 + 48}>{eu(Math.round((8640 + (pose - 0.4) / 0.22 * 3960) / 10) * 10, 0)}</Chiffre>
    <Bouton x={K1 - 16} y={y1 + 38} a="d" h={36} de={d("Établir la situation", "Issue the bill")} vers={d("Situation établie", "Bill issued")} u={v} coche appui={3.95} /><Filet x={xs} y={y1 + 74} w={KW - 32} c={BORD} />
    <Tx x={xs + 10} y={y1 + 94} t={11} ch={0} c={G}>{d("Travaux faits", "Work done")}</Tx><Tx x={xs + 18 + larg(d("Travaux faits", "Work done"), 11)} y={y1 + 94} t={11} g={600} ch={0} c={TXT}>{`${Math.round(fait * 100)}${d(" %", "%")}`}</Tx>
    {Array.from({ length: 96 }, (_, i) => { const p = (KW - 32) / 96, u = borne(fait * 96 - i), tt = i === 0 ? 24 : 0; return <Boite key={i} x={xs + i * p} y={y1 + 112 - tt} w={p * 0.6} h={42 + tt} r={1.5} fond={melange("#ececec", i > 49 ? "#f58233" : "#f9b083", u)} />; })}
    <Souris k={M} de={[700, 400]} cles={[[0.6, 1.35, xb + wb * 0.4 + 3, Y(2) + 5], [1.5, 2.5, xb + wb * 0.62 + 3, Y(2) + 5], [3.1, 3.75, K1 - 90, y1 + 43], [4.3, 4.8, K1 - 230, y1 + 60], [RET, RET + 0.45, 700, 400]]} clics={[1.45, 3.95]} />
  </Plan>;
};

/* 14 · Répondre à un mail préparé : la réponse est là, vous ajoutez votre phrase. */
const Mail: React.FC = () => {
  const d = useL(), e = useE(), t = useT(), m = e(4.0, 0.7, E.voyage), ph = d("Ma pompe est-elle arrivée ?", "Has my pump arrived?"), r1 = d("Oui, elle est au comptoir.", "Yes, it is at the counter."), r2 = d("Nous fermons à 18 h ce soir.", "We close at 6 pm tonight."), wr = Math.max(larg(r1, 13), larg(r2, 13)) + 30, q = borne((m - 0.2) / 0.55), fin = 1 - pr(t, RET, RET + 0.1), dit = (c: string) => <><Tx x={15} y={mix(70, 21, m)} t={13} ch={0} c={c}>{r1}</Tx><Tx x={15} y={mix(92, 41, m)} t={13} ch={0} c={c}><Frappe txt={r2} de={1.75} vit={0.05} trait={[1.55, 3.7]} /></Tx></>, y0 = mix(204, 186, m), h0 = mix(142, 62, m), x0 = mix(DX, K1 - 34 - wr, m), w0 = mix(DW, wr, m), env = d("Envoyée par vous", "Sent by you");
  return <Plan><Fenetre ici="valider" onglets={VALIDER(d)} actif={1} nom="Garage du Lac" titre="Garage du Lac" />
    <Liste titre={d("Cinq messages", "Five messages")} ic="omessage" l={[["Garage du Lac", ph, d("09:02", "9:02 am")], ["Atelier des Tilleuls", d("La facture de novembre", "The November invoice"), d("08:41", "8:41 am")], ["Menuiserie des Deux Rives", d("Votre devis de lundi", "Your quote from Monday"), d("08:15", "8:15 am")], ["Serres du Vallon", d("Un rendez-vous jeudi ?", "A meeting on Thursday?"), d("Hier", "Yesterday")], ["Transports du Plateau", d("Une adresse à changer", "An address to change"), d("Hier", "Yesterday")]]} />
    <Pastille nom="Garage du Lac" x={DX + 13} y={HT + 46} t={26} /><Tx x={DX + 36} y={HT + 9} t={12} ch={0} c={G}>{d("Garage du Lac · 09:02", "Garage du Lac · 9:02 am")}</Tx><Boite x={DX + 34} y={HT + 26} w={larg(ph, 13) + 30} h={40} r={11} fond="#f4f4f4" style={{ borderTopLeftRadius: 4 }} /><Tx x={DX + 49} y={HT + 46} t={13} ch={0} c={TXT}>{ph}</Tx>
    <CadreIA x={x0} y={y0} w={w0} h={h0} r={mix(9, 12, m)} f={1 - borne(m * 2)}>
      {m < 0.4 ? <div style={{ opacity: 1 - m * 2.5 }}><Ic n="eclat" x={22} y={24} t={17} /><Tx x={38} y={24} t={13.5} g={FORT} ch={-0.01} c={TXT}>{d("Réponse préparée", "Reply prepared")}</Tx><Filet x={15} y={45} w={DW - 30} c={BORD} /></div> : null}
      {dit(TXT)}{q > 0 ? <div style={{ position: "absolute", inset: 0, background: "#171717", borderRadius: mix(9, 12, m), clipPath: `inset(0 0 0 ${(1 - q) * 100}%)` }}>{dit("#ffffff")}</div> : null}</CadreIA>
    <Pastille nom="Alice Morel" x={K1 - 13} y={y0 + h0 - 14} t={26} o={borne((m - 0.5) * 2)} />
    <div style={{ opacity: 1 - borne(m * 2.4) }}><Bouton x={DX} y={376} h={36} de={d("Envoyer la réponse", "Send the reply")} appui={3.85} /><Bouton x={DX + mesure(d("Envoyer la réponse", "Send the reply"), 36 * 0.385, 500, -0.012) + 40} y={376} h={36} clair de={d("Modifier", "Edit")} /></div>
    <Tx x={K1 - 34} y={266} t={12} ch={0} c={G} a="d" o={e(4.5, 0.45) * fin}>{env}</Tx><Coche x={K1 - 34 - larg(env, 12) - 12} y={266} t={13} u={e(4.6, 0.4) * fin} c="#171717" />
    <Souris k={M} de={[760, 460]} cles={[[0.85, 1.4, DX + 220, 305], [3.0, 3.6, DX + 84, 382], [4.2, 4.8, DX + 200, 404], [RET, RET + 0.45, 760, 460]]} clics={[1.5, 3.85]} />
  </Plan>;
};

/* 15 · Lire les comptes : on se promène de mois en mois. */
const Comptes: React.FC = () => {
  const d = useL(), t = useT(), eu = useEuro(), v = [19.8, 22.9, 18.4, 25.3, 27.4, 22.2, 15.3, 13, 26.5, 31, 33.2, 35.512], noms = d("Jan Fév Mar Avr Mai Juin Juil Août Sep Oct Nov Déc", "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec").split(" "), longs = d("Mai Octobre Décembre", "May October December").split(" "), choix = [4, 9, 11], inst = [1.15, 2.35, 3.45], x0 = K0 + 14, pas = (KW - 28) / 12, lb = 30, base = 466, ech = 6.4;
  const k = inst.map((a, i) => pr(t, a, a + 0.45) * (1 - (inst[i + 1] ? pr(t, inst[i + 1], inst[i + 1] + 0.4) : 0)) * (1 - pr(t, RET, RET + 0.4, E.milieu))), x = (i: number) => x0 + (i + 0.5) * pas, H2 = 34, fin = pr(t, RET, RET + 0.4, E.milieu), sel = Math.max(...k), xp = inst.reduce((s, a, i) => (i ? mix(s, x(choix[i]), pr(t, a, a + 0.45)) : s), x(choix[0])), court = (n: number) => { const s = n.toFixed(1); return d(`${s.replace(".", ",")} k€`, `€${s}k`); };
  return <Plan><Fenetre ici="compta" onglets={COMPTA(d)} actif={0} icone="ocible" titre={d("Comptes de 2026", "2026 accounts")} />
    <Carte x={K0} y={HT} w={KW} h={436} /><Tuile n="opaiement" x={K0 + 33} y={HT + 33} t={34} /><Tx x={K0 + 62} y={HT + 24} t={14.5} g={600} ch={-0.015} c={TXT}>{d("Chiffre d'affaires", "Revenue")}</Tx><Tx x={K0 + 62} y={HT + 44} t={12} ch={0} c={G}>{d("De janvier à décembre", "January to December")}</Tx><Carte x={K1 - 44} y={HT + 19} w={28} h={28} r={14} /><Ic n="points" x={K1 - 30} y={HT + 33} t={15} c={G} />
    <div style={{ position: "absolute", left: K0 + 14, top: HT + 68, width: 460, height: 56, overflow: "hidden" }}>{t < inst[0] + 0.45 || t > RET ? <div style={{ position: "absolute", top: -(H2 + 24) * (t > RET ? 1 - fin : pr(t, inst[0], inst[0] + 0.45)) }}><Tx x={2} y={9} t={12.5} ch={0} c={G}>{d("Année 2026", "Year 2026")}</Tx><Chiffre x={1} y={37} t={28}>{eu(290512, 0)}</Chiffre></div> : null}
      {choix.map((c, i) => k[i] > 0 ? <div key={c} style={{ position: "absolute", left: 0, top: (pr(t, inst[i], inst[i] + 0.45) - 1) * -(H2 + 24) - (inst[i + 1] ? pr(t, inst[i + 1], inst[i + 1] + 0.4) * (H2 + 24) : 0) + fin * (H2 + 24) }}><Tx x={2} y={9} t={12.5} ch={0} c={G}>{longs[i]}</Tx><Chiffre x={1} y={37} t={28}>{eu(v[c] * 1000, 0)}</Chiffre></div> : null)}</div>
    {v.map((n, i) => { const j = choix.indexOf(i), q = j >= 0 ? k[j] : 0, h = n * ech; return <React.Fragment key={i}><Pilier x={x(i)} base={base} w={lb} h={h} q={q} /><Tx x={x(i)} y={base - h - 16} t={11} a="c" g={500} ch={0} c={melange("#a3a3a3", "#ee6a1c", q)}>{court(n)}</Tx></React.Fragment>; })}
    <Boite x={xp - 21} y={base + 14} w={42} h={20} r={5} fond="#171717" o={sel} />{noms.map((n, i) => { const q = borne(1 - Math.abs(xp - x(i)) / 20) * sel; return <Tx key={n} x={x(i)} y={base + 24} t={11.5} a="c" ch={0} g={500} c={melange("#8c8c8c", "#ffffff", q)}>{n}</Tx>; })}
    <Souris k={M} de={[x(2) + 16, 250]} cles={[[0.6, 1.2, x(4) + 2, base - 92], [1.8, 2.4, x(9) + 2, base - 110], [2.95, 3.5, x(11) + 2, base - 128], [RET, RET + 0.45, x(2) + 16, 250]]} clics={[]} />
  </Plan>;
};

/* 16 · Les écritures d'inventaire : trois écritures, chacune au débit et au crédit, un équilibre. */
const Inventaire: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), h = 36, Y = (i: number) => ligne(HT, h, i), v = e(3.5, 0.5), c1 = 720, tot = e(2.75, 0.5), xc = 290;
  const l: [string, string, number, boolean][] = [["681", d("Dotations aux amortissements", "Depreciation expense"), 1250, true], ["281", d("Amortissements du matériel", "Accumulated depreciation"), 1250, false], ["486", d("Charges constatées d'avance", "Prepaid expenses"), 640, true], ["616", d("Assurances", "Insurance"), 640, false], ["607", d("Achats de marchandises", "Goods purchased"), 980, true], ["408", d("Factures à recevoir", "Accrued invoices"), 980, false]];
  return <Plan><Fenetre ici="compta" onglets={COMPTA(d)} actif={3} icone="oliste" titre={d("Clôture de 2026", "2026 year-end")} />
    <Tableau n={7} h={h} c={[[X0, d("Compte", "Account"), "hpiece"], [xc, d("Écriture", "Entry"), "odoc"], [c1, d("Débit", "Debit"), "hmontant", "d", 582], [X1, d("Crédit", "Credit"), "hmontant", "d", 748]]} />
    <Boite x={K0 + 1} y={Y(6) - h / 2} w={KW - 2} h={h - 1} r={0} fond="#fafafa" style={{ borderRadius: "0 0 7px 7px" }} />
    {l.map(([a, n, m, deb], i) => <Rang key={a} y={Y(i)} h={h} filet={i === 5 ? "#262626" : i % 2 ? BORD : LIGNE2} c={[[X0, a], [xc, n, "g", TXT, 500], [deb ? c1 : X1, <Passe key="p" a="d" u={e(1.1 + i * 0.26, 0.45)} de="–" vers={eu(m)} ca={C.pale} />, "d"]]} />)}
    <Rang y={Y(6)} h={h} filet="" c={[[xc, <Passe key="t" u={tot} de={d("Total", "Total")} vers={d("Total, à l'équilibre", "Total, balanced")} />, "g", TXT, 600]]} /><Rang y={Y(6)} h={h} filet="" o={tot} c={[[c1, eu(2870), "d", TXT, 600], [X1, eu(2870), "d", TXT, 600]]} />
    <Resume y={380} h={134} titre={d("Résumé de l'IA", "AI summary")} txt={d("Trois écritures d'inventaire sont prêtes, à relire avec votre expert-comptable.", "Three year-end entries are ready, to review with your accountant.")}>
      <Bouton x={14} y={102} h={34} clair de={d("Voir le détail", "See the detail")} /><Bouton x={KW - 14} y={102} a="d" h={34} fond="#341b26" de={d("Passer les écritures", "Post the entries")} vers={d("Écritures passées", "Entries posted")} u={v} coche appui={3.45} /></Resume>
    <Souris k={M} de={[700, 440]} cles={[[2.6, 3.25, K1 - 80, 488], [3.9, 4.5, 640, 452], [RET, RET + 0.45, 700, 440]]} clics={[3.45]} />
  </Plan>;
};

/* 17 · Exporter vers son logiciel : la période, un clic, le fichier part. */
const Exporter: React.FC = () => {
  const d = useL(), e = useE(), mois = d("Septembre Octobre Novembre Décembre", "September October November December").split(" "), s = mix(1, 2, e(1.2, 0.5)), pas = (KW - 8) / 4, s1 = e(2.65, 0.6), s2 = e(3.3, 0.9, E.voyage), ar = e(4.05, 0.4), wg = 420, xb = K0 + wg + 16, wb = KW - wg - 16, YT = 128, h = 50, HD = TH + 5 * h, xf = mix(K0 + wg / 2, xb + wb / 2, s2), n = e(1.2, 0.5), Y = (i: number) => ligne(YT, h, i), xe = K0 + wg - 16;
  const j: [string, number, number][] = [[d("Ventes", "Sales"), 118, 124], [d("Achats", "Purchases"), 79, 86], [d("Banque", "Bank"), 151, 143], [d("Opérations diverses", "Other entries"), 9, 12]];
  return <Plan><Fenetre ici="compta" onglets={COMPTA(d)} actif={4} icone="opasseport" titre={d("Exporter les écritures", "Export the entries")} />
    <Boite x={K0} y={HT} w={KW} h={36} r={8} fond="#f4f4f4" /><Boite x={K0 + 4 + s * pas} y={HT + 4} w={pas} h={28} r={6} ombre={OMBRE_FEUILLE} />
    {mois.map((m, i) => <Tx key={m} x={K0 + 4 + (i + 0.5) * pas} y={HT + 18} t={12.5} a="c" g={500} ch={0} c={melange("#8c8c8c", "#171717", 1 - Math.min(1, Math.abs(s - i)))}>{m}</Tx>)}
    <Tableau y={YT} n={5} h={h} w={wg} c={[[X0, d("Journal", "Journal"), "odoc"], [xe, d("Écritures", "Entries"), "oliste", "d", 448]]} />
    {j.map(([a, p, q], i) => <Rang key={a} y={Y(i)} h={h} w={wg} c={[[X0, a, "g", TXT, 500], [xe, <Passe key="p" a="d" u={n} de={String(p)} vers={String(q)} />, "d"]]} />)}
    <Rang y={Y(4)} h={h} w={wg} filet="" c={[[X0, d("Total", "Total"), "g", TXT, 600], [xe, <Passe key="t" a="d" u={n} de="357" vers="365" />, "d", TXT, 600]]} />
    <Boite x={xb} y={YT} w={wb} h={HD} r={8} fond={melange("#fafafa", "#fff8f3", ar)} style={{ border: `1.2px dashed ${melange("#cfcfcf", C.accent, ar)}`, boxSizing: "border-box" }} /><Tx x={xb + wb / 2} y={YT + HD - 24} t={12} a="c" ch={0} c={G}>{d("Le logiciel de l'expert-comptable", "The accountant's software")}</Tx>
    <Bouton x={K0} y={YT + HD + 36} h={36} de={d("Exporter les écritures", "Export the entries")} vers={d("Écritures exportées", "Entries exported")} u={ar} coche appui={2.6} /><Tx x={K1} y={YT + HD + 36} t={12} a="d" ch={0} c={G}>{d("Au format de votre expert-comptable", "In your accountant's format")}</Tx>
    {s1 > 0 ? <Feuille x={xf} y={mix(272, 246, s2) - Math.sin(Math.PI * s2) * 46} w={92} h={114} nom={d("Novembre", "November")} o={borne(s1 * 2)} k={mix(0.7, 1, s1)} tour={-5 * Math.sin(Math.PI * s2)} /> : null}
    <Coche x={xb + wb / 2} y={284} t={20} u={ar} />
    <Souris k={M} de={[690, 460]} cles={[[0.6, 1.05, K0 + 4 + 2.5 * pas + 10, HT + 23], [1.8, 2.45, K0 + 100, YT + HD + 42], [2.85, 3.4, 460, 460], [RET, RET + 0.45, 690, 460]]} clics={[1.15, 2.6]} />
  </Plan>;
};

/* 18 · Le bon d'intervention, sur le téléphone du site : on coche, le client signe. Le téléphone fait 340 × 700. */
const Bon: React.FC = () => {
  const d = useL(), e = useE(), l = [d("Pompe remplacée", "Pump replaced"), d("Joints changés", "Seals changed"), d("Essai fait", "Test done"), d("Photo ajoutée", "Photo added")], c = [0.9, 1.3, 1.7, 2.1], s = e(2.75, 1.15, E.milieu), v = e(4.35, 0.5), h = 40, y1 = 196, Y = (i: number) => y1 + 20 + i * h, x = 20, w = 300, ys = y1 + 4 * h + 34;
  return <Plan z={1.12} w={340} h={700} ox={0} oy={0}>
    <Boite x={-9} y={-9} w={358} h={718} r={56} fond="#262626" ombre="0 30px 70px -18px rgba(30,16,40,.45)" style={{ boxShadow: "inset 0 0 0 1.5px #3d3d3d, 0 30px 70px -18px rgba(30,16,40,.5)" }} /><Boite x={0} y={0} w={340} h={700} r={47} fond="#fafaf9" /><Boite x={122} y={12} w={96} h={27} r={14} fond="#0b0b0b" /><Boite x={112} y={684} w={116} h={4.5} r={3} fond="#171717" />
    <Tx x={48} y={26} t={14.5} g={600} ch={-0.01}>9:41</Tx>{[4.5, 6.5, 8.5, 10.5].map((z, i) => <Boite key={z} x={252 + i * 5} y={31 - z} w={3.2} h={z} r={1} fond="#171717" />)}<Boite x={280} y={20} w={24} h={12} r={4} style={{ boxShadow: "inset 0 0 0 1.2px #171717" }} /><Boite x={282.4} y={22.4} w={16} h={7.2} r={2} fond="#171717" /><Boite x={305} y={24} w={1.6} h={4.5} r={1} fond="#171717" />
    <Carte x={x} y={56} w={30} h={30} r={7}><Tx x={15} y={15} t={14} g={700} a="c">M</Tx></Carte><Tx x={x + 41} y={71} t={15.5} g={600} ch={-0.015} c={TXT}>Maison Laurent</Tx><Pastille nom="Gabriel Meyer" x={x + w - 16} y={71} t={32} />
    <Tx x={x} y={113} t={12.5} ch={0} c={C.pale}>{d("Bon d'intervention BI-0187 · 14:00", "Job sheet BI-0187 · 2:00 pm")}</Tx><Tx x={x - 0.5} y={138} t={22} g={600} ch={-0.025} c="#171717">Garage du Lac</Tx>
    <Tx x={x} y={179} t={12.5} g={500} ch={0} c={G}>{d("Travail fait", "Work done")}</Tx><Carte x={x} y={y1} w={w} h={4 * h} r={11} />
    {l.map((n, i) => <React.Fragment key={n}><Case x={x + 23} y={Y(i)} t={19} u={e(c[i], 0.3)} /><Tx x={x + 43} y={Y(i)} t={14} ch={-0.008} c={TXT}>{n}</Tx>{i < 3 ? <Filet x={x + 1} y={Y(i) + h / 2} w={w - 2} c={LIGNE2} /> : null}</React.Fragment>)}
    <Tx x={x} y={ys - 14} t={12.5} g={500} ch={0} c={G}>{d("Signature du client", "Customer's signature")}</Tx><Carte x={x} y={ys + 3} w={w} h={120} r={11} />
    <svg viewBox="0 0 400 150" style={{ position: "absolute", left: x + 24, top: ys + 14, width: 252, height: 95, overflow: "visible" }}><path d="M58 96 C70 40 96 30 98 58 C100 92 70 108 66 88 C62 66 112 52 124 74 C130 88 118 98 126 98 C138 98 142 66 152 68 C160 70 146 98 158 98 C172 98 176 40 190 38 C200 38 176 98 192 98 C208 98 210 70 222 70 C232 70 220 98 234 98 C252 98 258 62 276 64 C290 66 272 98 292 96 C316 94 326 78 346 70" fill="none" stroke="#171717" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${s} 2`} opacity={s > 0 ? 1 : 0} /></svg>
    <Bouton x={170} y={ys + 153} a="c" l={w} h={42} fond="#171717" de={d("Terminer l'intervention", "Finish the job")} vers={d("Bon envoyé au bureau", "Sheet sent to the office")} u={v} coche appui={4.3} />
    <Tx x={170} y={ys + 193} t={12} a="c" ch={0} c={G}><Passe a="c" u={v} de={d("Le bureau le reçoit aussitôt.", "The office receives it right away.")} vers={d("La facture peut partir.", "The invoice can go out.")} /></Tx>
    <Filet x={0} y={622} w={340} c="#ececec" />{([["oaccueil", d("Accueil", "Home"), 0], ["oliste", d("Bons", "Jobs"), 1], ["odate", d("Agenda", "Schedule"), 0], ["opersonne", d("Moi", "Me"), 0]] as const).map(([i, n, on], k) => <React.Fragment key={n}><Ic n={i} x={52 + k * 79} y={643} t={20} c={on ? "#171717" : "#a3a3a3"} /><Tx x={52 + k * 79} y={663} t={11} g={on ? 600 : 400} a="c" ch={0} c={on ? "#171717" : "#a3a3a3"}>{n}</Tx></React.Fragment>)}
    {[...c, 4.3].map((k, i) => { const q = i < 4 ? [x + 23, Y(i)] : [210, ys + 155]; return <Doigt key={k} t0={k} x={q[0]} y={q[1]} />; })}
  </Plan>;
};
/** Le doigt : un rond clair qui se pose et s'efface. */
const Doigt: React.FC<{ t0: number; x: number; y: number }> = ({ t0, x, y }) => { const t = useT(), a = pr(t, t0 - 0.2, t0), b = pr(t, t0 + 0.05, t0 + 0.4); return a <= 0 || b >= 1 ? null : <Boite x={x - 17} y={y - 17} w={34} h={34} r={17} fond="rgba(30,24,40,.16)" o={a * (1 - b)} style={{ transform: `scale(${mix(1.3, 0.9, a) + b * 0.3})` }} />; };

export const GESTES: Record<string, React.FC> = { connexion: Connexion, importer: Importer, inviter: Inviter, paiement: Paiement, decider: Decider, acces: Acces, coordonnees: Coordonnees, banque: Banque, fournisseur: Fournisseur, relances: Relances, tva: Tva, devis: Devis, situation: Situation, mail: Mail, comptes: Comptes, inventaire: Inventaire, exporter: Exporter, bon: Bon };
export { A, POLICE };
