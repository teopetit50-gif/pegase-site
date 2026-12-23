import React, { useContext } from "react";
import { A, Bascule, Boite, borne, Bouton, C, Case, Coche, E, Filet, Frappe, melange, mesure, mix, OMBRE, OMBRE_FEUILLE, Passe, POLICE, pr, RET, Roule, Souris, Symbole, Tx, useE, useT } from "../base";
import { Fenetre, FH, FW, MENU, Plan, Rang, Reel, Tete, useEuro, useL, W, X0, X1 } from "./cadre";

/* Tout est en pixels d'application : la fenêtre fait 930 × 530, le corps 710 de large (X0 → X1). */
const M = 0.42, G = C.gris, FORT = 500, CHOISI = "#f3f5ff";
/** La liste à gauche du détail : un nom, une ligne grise, une valeur. */
const GX = X0, GD = 404, DX = 452, DW = X1 - DX;
const Liste: React.FC<{ titre: string; l: [string, string, React.ReactNode?][]; ici?: number }> = ({ titre, l, ici = 0 }) => <>
  <Boite x={MENU + 260} y={62} w={1} h={FH - 62} r={0} fond={C.filet} /><Tx x={GX} y={86} t={12} c={G} ch={-0.01}>{titre}</Tx>
  <Boite x={GX - 14} y={106 + ici * 56} w={GD - GX + 24} h={50} r={8} fond={C.creux} />
  {l.map(([a, b, c], i) => <React.Fragment key={a}><Tx x={GX} y={122 + i * 56} t={13} g={i === ici ? FORT : 400} ch={-0.02}>{a}</Tx><Tx x={GX} y={140 + i * 56} t={11.5} c={G} ch={-0.01}>{b}</Tx>{c ? <Tx x={GD} y={122 + i * 56} t={12.5} a="d" ch={-0.02}>{c}</Tx> : null}</React.Fragment>)}</>;
/** Une feuille de papier : un titre, des lignes grises. */
const Feuille: React.FC<{ x: number; y: number; w?: number; h?: number; nom?: string; tour?: number; o?: number; k?: number }> = ({ x, y, w = 78, h = 98, nom, tour = 0, o = 1, k = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 6, background: "#fff", boxShadow: OMBRE_FEUILLE, opacity: o, transform: `rotate(${tour}deg) scale(${k})` }}>
    {nom ? <Tx x={9} y={16} t={10} g={FORT}>{nom}</Tx> : null}{[0.72, 0.9, 0.8, 0.9, 0.5].map((v, i) => <Boite key={i} x={9} y={(nom ? 30 : 14) + i * 11} w={(w - 18) * v} h={3} r={2} fond="#e6e6e1" />)}</div>
);
/** Ce qui arrive : une montée courte, puis plus rien ne bouge. */
const Monte: React.FC<{ u: number; d?: number; children: React.ReactNode }> = ({ u, d = 14, children }) => u <= 0 ? null : <div style={{ position: "absolute", left: 0, top: (1 - u) * d, opacity: borne(u * 1.5) }}>{children}</div>;

/* 1 · Votre première connexion : la carte d'entrée s'ouvre et devient Omega. */
const Connexion: React.FC = () => {
  const d = useL(), e = useE(), t = useT(), eu = useEuro(), o = e(2.75, 0.8, E.voyage), mdp = Math.round(8 * borne((t - 0.95) / 0.9) * (1 - pr(t, RET, RET + 0.2, E.lin))), n = 1 - borne(o * 3.2), p = borne((o - 0.55) / 0.45);
  const r = [mix(315, 0, o), mix(93, 0, o), mix(300, FW, o), mix(344, FH, o)];
  const haut: [string, string, string][] = [["3", d("Relances à valider", "Reminders to approve"), eu(5920)], ["6", d("Lignes à rapprocher", "Lines to match"), d("Relevé de décembre", "December statement")], ["1", d("Réponse prête à partir", "Reply ready to send"), "Garage du Lac"]];
  const prets: [string, string, string, string][] = [[d("Relance", "Reminder"), "Comptoir du Midi", "FAC-0412", eu(1840)], [d("Relance", "Reminder"), "Transports du Plateau", "FAC-0405", eu(3120)], [d("Relance", "Reminder"), "Menuiserie des Deux Rives", "FAC-0409", eu(960)], [d("Paiement", "Payment"), "Fournitures du Canal", "F-2291", eu(248.4)], [d("Devis", "Quote"), "Menuiserie des Deux Rives", "D-2026-0341", eu(1433.05)]];
  return <Plan>
    <Boite x={r[0]} y={r[1]} w={r[2]} h={r[3]} r={14} ombre={OMBRE} />
    {n > 0 ? <div style={{ opacity: n }}><Symbole x={465} y={134} t={28} /><Tx x={465} y={173} t={18} g={FORT} a="c" ch={-0.035}>{d("Bienvenue, Alice.", "Welcome, Alice.")}</Tx><Tx x={465} y={195} t={12} a="c" c={G}>Maison Laurent SAS</Tx>
      <Tx x={336} y={232} t={11.5} c={G}>{d("Votre nom", "Your name")}</Tx><Boite x={335} y={244} w={260} h={36} r={8} fond={C.creux} /><Tx x={348} y={262} t={13.5}>Alice Morel</Tx>
      <Tx x={336} y={302} t={11.5} c={G}>{d("Votre mot de passe", "Your password")}</Tx><Boite x={335} y={314} w={260} h={36} r={8} style={{ boxShadow: `inset 0 0 0 1.4px ${melange("#e2e3dd", C.bleu, pr(t, 0.7, 0.85) * (1 - pr(t, RET, RET + 0.3)))}` }} />
      {Array.from({ length: mdp }, (_, i) => <Boite key={i} x={349 + i * 11} y={329} w={6} h={6} r={3} fond={C.encre} />)}
      <Bouton x={335} y={393} h={36} l={260} de={d("Entrer dans Omega", "Enter Omega")} appui={2.6} /></div> : null}
    {p > 0 ? <div style={{ position: "absolute", left: r[0], top: r[1], width: r[2], height: r[3], borderRadius: 14, overflow: "hidden" }}><div style={{ position: "absolute", left: -r[0], top: -r[1], opacity: p }}><Fenetre ici={0} titre={d("Bonjour Alice.", "Hello Alice.")} />
      {haut.map(([a, b, c], i) => { const x = X0 + i * 240; return <Monte key={b} u={e(3.2 + i * 0.09, 0.55)}><Tx x={x - 2} y={108} t={34} ch={-0.05}>{a}</Tx><Tx x={x} y={140} t={13.5} g={FORT}>{b}</Tx><Tx x={x} y={160} t={12} c={G}>{c}</Tx>{i ? <Boite x={x - 24} y={92} w={1} h={78} r={0} fond={C.filet} /> : null}</Monte>; })}
      <Monte u={e(3.45, 0.5)}><Tx x={X0} y={216} t={13.5} g={FORT}>{d("Préparé pour vous", "Prepared for you")}</Tx><Filet x={X0} y={238} w={W} /></Monte>
      {prets.map(([a, b, c, m], i) => <Monte key={c} u={e(3.52 + i * 0.07, 0.5)}><Rang y={259 + i * 42} h={42} c={[[X0, a, "g", G], [X0 + 110, b, "g", C.encre, FORT], [X0 + 350, c, "g", G], [X0 + 566, m, "d"], [X1, d("À valider", "To approve"), "d", G]]} /></Monte>)}</div></div> : null}
    <Souris k={M} de={[690, 474]} cles={[[0.25, 0.7, 470, 336], [2.0, 2.5, 486, 397], [2.9, 3.6, 760, 496], [RET, RET + 0.45, 690, 474]]} clics={[0.72, 2.6]} />
  </Plan>;
};

/* 2 · Importer des fichiers : les feuilles tombent dans le cadre et deviennent un tableau. */
const Importer: React.FC = () => {
  const d = useL(), e = useE(), l = useEuro(), nb = (n: number) => l(n, 0).replace(/ ?€ ?/, "");
  const f: [string, string, number][] = [[d("clients.csv", "customers.csv"), d("Clients", "Customers"), 214], [d("fournisseurs.csv", "suppliers.csv"), d("Fournisseurs", "Suppliers"), 86], [d("articles.csv", "items.csv"), d("Articles", "Items"), 1240], [d("factures.csv", "invoices.csv"), d("Factures ouvertes", "Open invoices"), 37], [d("ecritures.csv", "entries.csv"), d("Écritures de 2026", "2026 entries"), 3512]];
  const g = e(0.75, 0.75, E.main), sur = e(1.2, 0.3) * (1 - e(1.75, 0.3)), z = e(1.75, 0.6, E.voyage), py = mix(436, 252, g), px = mix(770, 547, g), Y = (i: number) => 124 + i * 48;
  return <Plan><Fenetre ici={0} titre={d("Importer vos fichiers", "Import your files")} />
    <Boite x={X0} y={88} w={W} h={mix(330, 200, z)} r={12} fond={melange("#fafaf8", CHOISI, sur)} o={1 - borne(z * 1.8)} style={{ border: `1.3px dashed ${melange("#cdcfc8", C.bleu, sur)}`, boxSizing: "border-box" }} />
    <Tx x={547} y={246} t={14} a="c" g={FORT} o={1 - borne(g * 2.2)}>{d("Déposez vos fichiers ici.", "Drop your files here.")}</Tx><Tx x={547} y={267} t={12} a="c" c={G} o={1 - borne(g * 2.2)}>{d("Excel, CSV ou l'export de votre ancien logiciel", "Excel, CSV or an export from your old software")}</Tx>
    <Tete o={borne((z - 0.5) * 2)} c={[[X0, d("Fichier", "File")], [X0 + 220, d("Contenu", "Content")], [X0 + 500, d("Lignes", "Rows"), "d"], [X1, d("État", "Status"), "d"]]} />
    {f.map(([n, c, q], i) => { const m = e(1.8 + i * 0.07, 0.7, E.voyage), v = e(2.75 + i * 0.22, 0.4), k = i - 2, y = Y(i);
      return <React.Fragment key={n}>{m < 1 ? <Boite x={mix(px - 39 + k * 7, X0, m)} y={mix(py - 49 + k * 2, y - 24, m)} w={mix(78, W, m)} h={mix(98, 48, m)} r={mix(6, 8, m)} ombre={OMBRE_FEUILLE} style={{ transform: `rotate(${k * 4 * (1 - m)}deg)` }}>{m < 0.4 ? <div style={{ opacity: 1 - m * 2.5 }}>{[0.7, 0.9, 0.8, 0.9, 0.6].map((w, j) => <Boite key={j} x={9} y={16 + j * 12} w={60 * w} h={3} r={2} fond="#e6e6e1" />)}</div> : null}</Boite> : null}
        {m > 0.5 ? <Rang y={y} h={48} o={(m - 0.5) * 2} c={[[X0, n, "g", C.encre, FORT], [X0 + 220, c, "g", G], [X0 + 500, nb(q), "d"], [X1, <Passe key="p" a="d" u={v} de={d("Lecture…", "Reading…")} vers={d("Importé", "Imported")} ca={C.pale} />, "d", C.encre, FORT]]} /> : null}<Coche x={X1 - mesure(d("Importé", "Imported"), 13.5, 500, -0.015) - 13} y={y} t={14} u={v} /></React.Fragment>; })}
    <Souris k={M} de={[782, 446]} cles={[[0.75, 1.5, 559, 262], [1.95, 2.6, 740, 440], [RET, RET + 0.45, 782, 446]]} clics={[0.7, 1.7]} />
  </Plan>;
};

/* 3 · Inviter un collègue : la ligne qu'on écrit rejoint l'équipe. */
const Inviter: React.FC = () => {
  const d = useL(), e = useE(), m = e(3.35, 0.7, E.voyage), Y = (i: number) => 121 + i * 42, y = mix(462, Y(6), m), nom = "Rémi Lambert", role = d("Commercial", "Sales");
  const l: [string, string, string][] = [["Paul Girard", d("Dirigeant", "Owner"), d("Aujourd'hui", "Today")], ["Alice Morel", d("Comptable", "Bookkeeper"), d("Aujourd'hui", "Today")], ["Maya Martin", d("Achats", "Purchasing"), d("Aujourd'hui", "Today")], ["Gabriel Meyer", d("Technicien", "Technician"), d("Hier", "Yesterday")], ["Adam Benali", d("Atelier", "Workshop"), d("Hier", "Yesterday")], ["Fanny Estève", d("Accueil", "Front desk"), d("Hier", "Yesterday")]];
  return <Plan><Fenetre ici={6} titre={d("Votre équipe", "Your team")} />
    <Tete c={[[X0, d("Nom", "Name")], [X0 + 240, d("Rôle", "Role")], [X0 + 450, d("Dernière visite", "Last visit")], [X1, d("État", "Status"), "d"]]} />
    {l.map(([a, b, c], i) => <Rang key={a} y={Y(i)} h={42} c={[[X0, a, "g", C.encre, FORT], [X0 + 240, b, "g", G], [X0 + 450, c, "g", G], [X1, d("Actif", "Active"), "d"]]} />)}
    <Filet x={X0} y={Y(6) + 21} w={W * m} c="#eeeeea" />
    <Tx x={X0} y={426} t={12} c={G} o={1 - borne(m * 2)}>{d("Inviter un collègue", "Invite a colleague")}</Tx>
    <Boite x={X0} y={y - 21} w={W} h={42} r={9} o={1 - m} ombre={`inset 0 0 0 1.4px ${melange("#e2e3dd", C.bleu, e(0.85, 0.2) * (1 - e(3.2, 0.2)))}`} />
    <Tx x={mix(X0 + 13, X0, m)} y={y} t={13.5} g={FORT} ch={-0.015}><Frappe txt={nom} de={1.05} vit={0.06} trait={[0.85, 2.2]} /></Tx>
    <Tx x={X0 + 240} y={y} t={13.5} ch={-0.015} c={G} o={e(2.15, 0.4)}>{role}</Tx>
    {m < 0.5 ? <div style={{ opacity: 1 - m * 2 }}><Bouton x={X1 - 6} y={y} a="d" h={30} de={d("Inviter", "Invite")} appui={3.2} /></div> : <Tx x={X1} y={y} t={13.5} g={FORT} a="d" ch={-0.015} c={C.accent} o={(m - 0.5) * 2}>{d("Invité", "Invited")}</Tx>}
    <Souris k={M} de={[740, 498]} cles={[[0.3, 0.8, X0 + 120, 468], [2.5, 3.1, X1 - 34, 467], [3.6, 4.2, 720, 474], [RET, RET + 0.45, 740, 498]]} clics={[0.85, 3.2]} />
  </Plan>;
};

/* 4 · Valider un paiement : tout est vérifié, un clic, c'est vous qui décidez. */
const Paiement: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(3.3, 0.55), du = (j: string, m: string) => d(`Échéance le ${j}`, `Due ${m}`);
  return <Plan><Fenetre ici={4} titre={d("Paiements à valider", "Payments to approve")} />
    <Liste titre={d("Cinq factures fournisseurs", "Five supplier invoices")} l={[["Fournitures du Canal", du("31 décembre", "31 December"), eu(248.4)], ["Aciers du Plateau", du("31 décembre", "31 December"), eu(4120)], ["Papeteries Dumas", du("5 janvier", "5 January"), eu(312.6)], ["Imprimerie du Parc", du("8 janvier", "8 January"), eu(386)], ["Location du Port", du("10 janvier", "10 January"), eu(690)]]} />
    <Tx x={DX} y={90} t={13} c={G}>{d("Fournitures du Canal, facture F-2291", "Fournitures du Canal, invoice F-2291")}</Tx><Tx x={DX - 2} y={128} t={42} ch={-0.055}>{eu(248.4)}</Tx><Filet x={DX} y={164} w={DW} />
    {[[d("Commande CF-2291", "Order CF-2291"), d("Reçue", "Received")], [d("Montant de la commande", "Order amount"), d("Identique", "Same")], [d("Compte du fournisseur", "Supplier's account"), d("Inchangé", "Unchanged")], [d("Échéance", "Due date"), d("31 décembre", "31 December")]].map(([a, b], i) => { const y = 185 + i * 42; return <React.Fragment key={a}><Coche x={DX + 7} y={y} t={14} u={e(1.0 + i * 0.3, 0.4)} /><Rang y={y} h={42} x={DX} w={DW} c={[[DX + 24, a], [X1, b, "d", C.encre, FORT]]} /></React.Fragment>; })}
    <Bouton x={DX} y={380} h={36} de={d("Valider le paiement", "Approve the payment")} vers={d("Validé par vous", "Approved by you")} u={v} coche appui={3.25} />
    <Tx x={DX} y={420} t={12} c={G}><Passe u={v} de={d("Rien n'est payé sans votre accord.", "Nothing is paid without your approval.")} vers={d("Paul Girard, aujourd'hui à 09:14", "Paul Girard, today at 9:14 am")} /></Tx>
    <Souris k={M} de={[760, 470]} cles={[[2.45, 3.1, DX + 92, 385], [3.7, 4.3, 700, 420], [RET, RET + 0.45, 760, 470]]} clics={[3.25]} />
  </Plan>;
};

/* 5 · Décider de ce qu'Omega propose : une pile de propositions, on tranche, elle devient une ligne. */
const Decider: React.FC = () => {
  const d = useL(), e = useE(), h = (x: string, y: string) => d(x, y);
  const props = [[d("Relance", "Reminder"), "Comptoir du Midi", d("Je relance la facture FAC-0412 ?", "Shall I chase invoice FAC-0412?"), d("1 840,00 €, en retard de 12 jours. Le message est prêt.", "€1,840.00, 12 days late. The message is ready."), h("09:14", "9:14 am")], [d("Réponse", "Reply"), "Garage du Lac", d("Je confirme que sa pompe est là ?", "Shall I confirm the pump is in?"), d("Elle est arrivée ce matin, au comptoir.", "It arrived this morning, at the counter."), h("09:15", "9:15 am")], [d("Devis", "Quote"), "Menuiserie des Deux Rives", d("J'envoie le devis de 1 433,05 € ?", "Shall I send the €1,433.05 quote?"), d("Quatre articles, valable 30 jours.", "Four items, valid for 30 days."), ""]];
  const c = [1.6, 3.0], p = c.map((x) => e(x + 0.06, 0.75, E.voyage)), rang = p[0] + p[1], Y = (i: number) => 331 + i * 40, bt = 32, lb = (s: string) => mesure(s, bt * 0.4) + bt * 0.86;
  return <Plan><Fenetre ici={1} titre={d("Omega vous propose", "Omega suggests")} />
    <Tx x={X0} y={290} t={12} c={G}>{d("Décidé par vous", "Decided by you")}</Tx><Filet x={X0} y={311} w={W} />
    {[[d("Facture", "Invoice"), "Papeteries Dumas", h("08:47", "8:47 am")], [d("Relance", "Reminder"), "Atelier des Tilleuls", h("08:52", "8:52 am")]].map(([a, b, x], i) => <React.Fragment key={x}><Coche x={X0 + 7} y={Y(i)} t={14} u={1} /><Rang y={Y(i)} c={[[X0 + 26, a, "g", C.encre, FORT], [X0 + 180, b, "g", G], [X1, x, "d", G]]} /></React.Fragment>)}
    {props.map(([a, b, q, s, x], i) => { const m = i < 2 ? p[i] : 0, r = i - rang, y0 = 86 + Math.max(0, r) * 9, k = 1 - Math.max(0, r) * 0.025; if (i === 2 && r > 2.01) return null;
      const y = mix(y0, Y(2 + i) - 19.500, m), hh = mix(158, 39, m), om = 1 - borne((m - 0.7) / 0.3);
      return <Boite key={a} x={X0} y={y} w={W} h={hh} r={mix(12, 4, m)} style={{ zIndex: 10 - i, transform: `scale(${m > 0 ? 1 : k})`, transformOrigin: "50% 100%", boxShadow: `0 0 0 1px rgba(30,24,40,${0.06 * om}), 0 12px 28px -14px rgba(40,24,48,${0.26 * om})` }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 12, opacity: 1 - borne((m - 0.08) * 3.4) }}><Tx x={22} y={27} t={12} c={G}>{`${a}, ${b}`}</Tx><Tx x={21} y={57} t={20} g={FORT} ch={-0.035}>{q}</Tx><Tx x={22} y={83} t={13} c={G}>{s}</Tx>
          <Bouton x={22} y={124} h={bt} de={d("Valider", "Approve")} appui={c[i] ?? -9} /><Bouton x={30 + lb(d("Valider", "Approve"))} y={124} h={bt} clair de={d("Modifier", "Edit")} /><Bouton x={38 + lb(d("Valider", "Approve")) + lb(d("Modifier", "Edit"))} y={124} h={bt} clair de={d("Refuser", "Refuse")} /></div>
        {m > 0.45 ? <div style={{ opacity: (m - 0.45) / 0.55 }}><Coche x={7} y={19.5} t={14} u={borne((m - 0.6) / 0.4)} /><Rang y={19.5} h={39} x={0} c={[[26, a, "g", C.encre, FORT], [180, b, "g", G], [W, x, "d", G]]} /></div> : null}</Boite>; })}
    <div style={{ position: "absolute", zIndex: 30 }}><Souris k={M} de={[720, 268]} cles={[[0.75, 1.45, X0 + 54, 216], [3.5, 4.2, 700, 262], [RET, RET + 0.45, 720, 268]]} clics={c} /></div>
  </Plan>;
};

/* 6 · Ouvrir ou couper notre accès : l'interrupteur est chez vous. */
const Acces: React.FC = () => {
  const d = useL(), e = useE(), u = e(2.0, 0.45), j = e(3.2, 0.6, E.milieu), Y = (i: number) => 123 + i * 44, J = (i: number) => 384 + i * 34;
  const l: [string, React.ReactNode, string][] = [[d("L'équipe Omega", "The Omega team"), <Passe key="o" u={u} de={d("Ouvert, pour vous aider", "Open, to help you")} vers={d("Coupé par vous", "Cut by you")} cb={C.accent} />, d("Aujourd'hui", "Today")], [d("L'expert-comptable", "The accountant"), d("Lecture seule", "Read only"), d("Hier", "Yesterday")], ["Alice Morel", d("Comptabilité et banque", "Accounting and bank"), d("Aujourd'hui", "Today")], ["Rémi Lambert", d("Ventes", "Sales"), d("Aujourd'hui", "Today")], ["Gabriel Meyer", d("Bons d'intervention", "Job sheets"), d("Hier", "Yesterday")]];
  return <Plan><Fenetre ici={6} titre={d("Qui a accès à Omega", "Who can access Omega")} />
    <Tete c={[[X0, d("Qui", "Who")], [X0 + 220, d("Accès", "Access")], [X0 + 450, d("Dernière visite", "Last visit")], [X1, d("Ouvert", "Open"), "d"]]} />
    <Boite x={X0 - 10} y={Y(0) - 20} w={W + 20} h={40} r={8} fond={CHOISI} o={e(1.7, 0.3) * (1 - e(3.0, 0.4))} />
    {l.map(([a, b, c], i) => <React.Fragment key={a}><Rang y={Y(i)} h={44} c={[[X0, a, "g", C.encre, FORT], [X0 + 220, b, "g", G], [X0 + 450, c, "g", G]]} /><Bascule x={X1 - 18} y={Y(i)} k={0.35} u={i ? 1 : 1 - u} /></React.Fragment>)}
    <Tx x={X0} y={350} t={12} c={G}>{d("Journal des accès", "Access log")}</Tx><Filet x={X0} y={367} w={W} />
    <Rang y={J(0)} h={34} o={borne((j - 0.35) * 1.6)} t={13} c={[[X0, d("Aujourd'hui, 14:06", "Today, 2:06 pm"), "g", G], [X0 + 220, d("Paul Girard a coupé l'accès de l'équipe Omega.", "Paul Girard cut the Omega team's access."), "g", C.encre, FORT]]} />
    {[[d("Hier, 17:20", "Yesterday, 5:20 pm"), d("Alice Morel a ouvert l'accès de l'expert-comptable.", "Alice Morel opened the accountant's access.")], [d("Lundi, 09:02", "Monday, 9:02 am"), d("Paul Girard a ouvert l'accès de l'équipe Omega.", "Paul Girard opened the Omega team's access.")], [d("Lundi, 08:55", "Monday, 8:55 am"), d("Paul Girard a invité Gabriel Meyer.", "Paul Girard invited Gabriel Meyer.")]].map(([a, b], i) => <Rang key={a} y={J(i + j)} h={34} t={13} c={[[X0, a, "g", G], [X0 + 220, b, "g", "#4d504a"]]} />)}
    <Souris k={M} de={[700, 500]} cles={[[0.9, 1.8, X1 - 14, Y(0) + 5], [2.6, 3.3, 800, 350], [RET, RET + 0.45, 700, 500]]} clics={[1.95]} />
  </Plan>;
};

/* 7 · Coordonnées bancaires : l'ancien compte, le nouveau, un appel, puis vous confirmez. */
const Coordonnees: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), a = e(1.7, 0.4), v = e(3.35, 0.55), m = e(3.5, 0.75, E.voyage), w = W / 2 - 8;
  return <Plan><Fenetre ici={3} titre="Aciers du Plateau" />
    <Tx x={X0} y={88} t={13} c={G}>{d("Ce fournisseur demande à changer de compte bancaire.", "This supplier asks to change bank account.")}</Tx>
    <Boite x={X0} y={110} w={w} h={76} r={10} fond={C.creux} o={1 - m} /><Tx x={X0 + 16} y={132} t={12} c={G} o={1 - m}>{d("Compte connu", "Known account")}</Tx><Tx x={X0 + 16} y={161} t={17} g={FORT} c="#a5a7a1" o={1 - m} ch={-0.01}>FR76 •••• 4021</Tx>
    <Boite x={mix(X0 + w + 16, X0, m)} y={110} w={mix(w, W, m)} h={76} r={10} style={{ boxShadow: `inset 0 0 0 1.2px ${melange("#dfe0da", C.encre, v)}` }}><Tx x={16} y={22} t={12} c={G}><Passe u={v} de={d("Compte demandé", "Requested account")} vers={d("Nouveau compte", "New account")} /></Tx><Tx x={16} y={51} t={17} g={FORT} ch={-0.01}>FR76 •••• 7719</Tx></Boite>
    <Coche x={X1 - 26} y={148} t={20} u={m} />
    <Case x={X0 + 9} y={218} t={17} u={a} /><Tx x={X0 + 28} y={218} t={13.5}>{d("J'ai appelé le fournisseur pour vérifier.", "I called the supplier to check.")}</Tx>
    <Bouton x={X0} y={260} h={36} de={d("Confirmer le nouveau compte", "Confirm the new account")} vers={d("Confirmé par vous", "Confirmed by you")} u={v} coche actif={Math.max(a, v)} appui={3.3} />
    <Tx x={X0} y={318} t={12} c={G}>{d("Derniers règlements", "Latest payments")}</Tx><Filet x={X0} y={336} w={W} />
    {[["28/11", "F-2207", 3860], ["31/10", "F-2142", 4015], ["30/09", "F-2088", 2940], ["29/08", "F-2031", 3375]].map(([x, f, n], i) => <Rang key={f} y={356 + i * 40} c={[[X0, x, "g", G], [X0 + 110, f, "g", C.encre, FORT], [X0 + 260, "FR76 •••• 4021", "g", G], [X0 + 566, eu(n as number), "d"], [X1, d("Payé", "Paid"), "d", G]]} />)}
    <Souris k={M} de={[760, 300]} cles={[[0.95, 1.6, X0 + 11, 223], [2.45, 3.15, X0 + 150, 266], [3.7, 4.3, X0 + 420, 272], [RET, RET + 0.45, 760, 300]]} clics={[1.68, 3.3]} />
  </Plan>;
};

/* 8 · Rapprocher la banque : chaque ligne du relevé retrouve sa pièce. */
const Banque: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), w = 304, wd = 304, xg = X0 + w, xd = X1 - wd, rang = [2, 0, 1, 4, 3], Y = (i: number) => 128 + i * 56;
  const g: [string, string, number][] = [["12/12", "Serres du Vallon", 2090], ["11/12", "Fournitures du Canal", -248.4], ["11/12", "Atelier des Tilleuls", 720], ["10/12", "Garage du Lac", 312], ["09/12", "Papeteries Dumas", -312.6], ["08/12", d("Paiement carte", "Card payment"), -86.2]];
  const r: [string, string, number][] = [["F-2291", "Fournitures du Canal", 248.4], ["FAC-0404", "Atelier des Tilleuls", 720], ["FAC-0398", "Serres du Vallon", 2090], ["F-2304", "Papeteries Dumas", 312.6], ["FAC-0401", "Garage du Lac", 312]];
  const u = rang.map((_, i) => e(2.05 + i * 0.27, 0.55, E.milieu)), fin = e(3.75, 0.5);
  return <Plan><Fenetre ici={4} titre={d("Banque de décembre", "December bank")} droite={<Bouton x={X1} y={32} a="d" h={32} de={d("Rapprocher", "Match")} vers={d("5 lignes rapprochées", "5 lines matched")} u={fin} coche appui={1.8} />} />
    <Tx x={X0} y={86} t={12} c={G}>{d("Votre relevé", "Your statement")}</Tx><Tx x={xd} y={86} t={12} c={G}>{d("Vos factures", "Your invoices")}</Tx>
    <svg width={FW} height={FH} style={{ position: "absolute", left: 0, top: 0 }}>{rang.map((k, i) => <path key={k} d={`M${xg} ${Y(i)} C${xg + 46} ${Y(i)} ${xd - 46} ${Y(k)} ${xd} ${Y(k)}`} fill="none" stroke={C.accent} strokeWidth={1.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${u[i]} 2`} opacity={u[i] > 0 ? 1 : 0} />)}</svg>
    {g.map(([j, n, m], i) => { const q = i < 5 ? u[i] : 0; return <React.Fragment key={n}><Boite x={X0} y={Y(i) - 21} w={w} h={42} r={9} fond={i === 5 ? C.creux : "#fff"} style={{ boxShadow: i === 5 ? undefined : `inset 0 0 0 1px ${melange("#e4e5df", C.encre, q * 0.8)}` }} /><Tx x={X0 + 13} y={Y(i)} t={12} c={G}>{j}</Tx><Tx x={X0 + 56} y={Y(i)} t={13} g={FORT} ch={-0.02}>{n}</Tx><Tx x={xg - 13} y={Y(i)} t={13} a="d" ch={-0.02}>{eu(m)}</Tx></React.Fragment>; })}
    {r.map(([f, n, m], k) => { const q = u[rang.indexOf(k)]; return <React.Fragment key={f}><Boite x={xd} y={Y(k) - 21} w={wd} h={42} r={9} style={{ boxShadow: `inset 0 0 0 1px ${melange("#e4e5df", C.encre, borne((q - 0.7) * 3) * 0.8)}` }} /><Tx x={xd + 13} y={Y(k)} t={12} c={G}>{f}</Tx><Tx x={xd + 80} y={Y(k)} t={13} g={FORT} ch={-0.02}>{n}</Tx><Tx x={X1 - 13} y={Y(k)} t={13} a="d" ch={-0.02}>{eu(m)}</Tx></React.Fragment>; })}
    <Tx x={xg + 16} y={Y(5)} t={13} c={C.accent} o={fin}>{d("À vérifier avec vous", "To check with you")}</Tx>
    <Souris k={M} de={[740, 470]} cles={[[0.95, 1.65, X1 - 46, 38], [2.3, 3.1, 760, 466], [RET, RET + 0.45, 740, 470]]} clics={[1.8]} />
  </Plan>;
};

/* 9 · Contrôler une facture fournisseur : Omega lit la pièce et la compare à la commande. */
const Fournisseur: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(3.5, 0.55), xf = X0, wf = 262, xc = X0 + wf + 34, wc = X1 - xc, Y = (i: number) => 126 + i * 42, vu = (i: number) => e(1.0 + i * 0.27, 0.35);
  const z: [number, number, string, string, number?][] = [[64, 13, "Fournitures du Canal", "g", 500], [104, 12, d("Commande CF-2291", "Order CF-2291"), "g"], [262, 12, eu(207), "d"], [286, 12, eu(41.4), "d"], [314, 15, eu(248.4), "d", 500]];
  const l: [string, string][] = [[d("Fournisseur", "Supplier"), "Fournitures du Canal"], [d("Commande", "Order"), "CF-2291"], [d("Montant hors taxes", "Amount excl. VAT"), eu(207)], [d("TVA", "VAT"), eu(41.4)], [d("Total à payer", "Total due"), eu(248.4)]];
  return <Plan><Fenetre ici={3} titre={d("Facture reçue", "Invoice received")} />
    <Boite x={xf} y={86} w={wf} h={414} r={6} ombre={OMBRE_FEUILLE}><Tx x={18} y={29} t={15} g={FORT}>{d("Facture", "Invoice")}</Tx><Tx x={wf - 18} y={29} t={12} a="d" c={G}>F-2291</Tx>
      {z.map(([y, , ,], i) => <Boite key={y} x={11} y={y - 12} w={(wf - 22) * vu(i)} h={24} r={5} fond="#fdeee6" />)}
      <Tx x={18} y={82} t={11} c={G}>{d("12 rue du Canal", "12 rue du Canal")}</Tx><Filet x={18} y={132} w={wf - 36} />
      {[[d("Papier A4, 20 ramettes", "A4 paper, 20 reams"), 118.4], [d("Classeurs, 24 pièces", "Binders, 24 units"), 62.4], [d("Étiquettes, 6 boîtes", "Labels, 6 boxes"), 26.2]].map(([n, m], i) => <React.Fragment key={i}><Tx x={18} y={154 + i * 26} t={11.5}>{n}</Tx><Tx x={wf - 18} y={154 + i * 26} t={11.5} a="d">{eu(m as number)}</Tx></React.Fragment>)}<Filet x={18} y={236} w={wf - 36} />
      <Tx x={18} y={262} t={12} c={G}>{d("Total hors taxes", "Total excl. VAT")}</Tx><Tx x={18} y={286} t={12} c={G}>{d("TVA 20 %", "VAT 20%")}</Tx><Tx x={18} y={314} t={12} g={FORT}>{d("Total à payer", "Total due")}</Tx>
      {z.map(([y, t, x, a, g]) => <Tx key={y} x={a === "g" ? 18 : wf - 18} y={y} t={t} a={a as "g" | "d"} g={g}>{x}</Tx>)}
      <Tx x={18} y={386} t={10.5} c={C.pale}>{d("À régler avant le 31 décembre 2026", "Due by 31 December 2026")}</Tx></Boite>
    <Tx x={xc} y={88} t={12} c={G}>{d("Comparée à votre commande", "Compared with your order")}</Tx><Filet x={xc} y={105} w={wc} />
    {l.map(([a, b], i) => <React.Fragment key={a}><Rang y={Y(i)} h={42} x={xc} w={wc} c={[[xc, a, "g", G], [X1 - 24, b, "d", C.encre, FORT]]} /><Coche x={X1 - 7} y={Y(i)} t={14} u={e(1.15 + i * 0.27, 0.4)} /></React.Fragment>)}
    <Monte u={e(2.6, 0.5)}><Tx x={xc} y={352} t={18} g={FORT} ch={-0.03}>{d("Aucun écart.", "No difference.")}</Tx><Tx x={xc} y={376} t={12.5} c={G}>{d("L'écriture est prête, elle attend votre accord.", "The entry is ready and awaits your approval.")}</Tx></Monte>
    <Bouton x={xc} y={420} h={36} de={d("Valider la facture", "Approve the invoice")} vers={d("Validée par vous", "Approved by you")} u={v} coche appui={3.45} />
    <Souris k={M} de={[790, 486]} cles={[[2.75, 3.3, xc + 86, 426], [3.9, 4.4, xc + 250, 440], [RET, RET + 0.45, 790, 486]]} clics={[3.45]} />
  </Plan>;
};

/* 10 · Les relances du jour : on coche, on envoie. */
export const RELANCES: [string, string, number][] = [["Comptoir du Midi", "FAC-0412", 1840], ["Transports du Plateau", "FAC-0405", 3120], ["Menuiserie des Deux Rives", "FAC-0409", 960]];
export const RELANCES_Y = (i: number) => 122 + i * 42;
const Relances: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), { exo } = useContext(Reel), v = e(3.45, 0.5), Y = RELANCES_Y, c = [1.25, 1.75, 2.25], j = (n: number) => d(`${n} jours`, `${n} days`), n = [0.03, 0.03, 0.03].map((x, i) => e(c[i] + x, 0.3));
  const retard = [12, 21, 15], reste: [string, string, string, number, string][] = [["Atelier des Tilleuls", "FAC-0404", j(8), 720, d("Paiement en cours", "Payment on its way")], ["Serres du Vallon", "FAC-0416", j(6), 1275, d("Promise le 28/12", "Promised for 28/12")], ["Garage du Lac", "FAC-0418", j(4), 486, d("Relancé hier", "Reminded yesterday")], ["Imprimerie du Parc", "FAC-0420", j(2), 2310, d("Attendre lundi", "Wait until Monday")]];
  return <Plan><Fenetre ici={2} titre={d("Relances du jour", "Today's reminders")} />
    <Tete c={[[X0 + 30, d("Client", "Customer")], [X0 + 236, d("Facture", "Invoice")], [X0 + 340, d("Retard", "Late by")], [X0 + 530, d("Montant", "Amount"), "d"], [X1, d("État", "Status"), "d"]]} />
    {RELANCES.map(([a, f, m], i) => { const u = n[i], q = e(3.6 + i * 0.1, 0.45); return <React.Fragment key={a}><Boite x={X0 - 10} y={Y(i) - 19.5} w={W + 20} h={39} r={8} fond={CHOISI} o={u * (1 - q)} /><Case x={X0 + 9} y={Y(i)} t={16} u={u} /><Rang y={Y(i)} h={42} c={[[X0 + 30, a, "g", C.encre, FORT], [X0 + 236, f, "g", G], [X0 + 340, j(retard[i]), "g", G], [X0 + 530, eu(m), "d"], [X1, <Passe key="p" a="d" u={q} de={d("Prête", "Ready")} vers={exo ? d("En attente", "On hold") : d("Partie", "Sent")} cb={exo ? C.encre : C.accent} />, "d", C.encre, FORT]]} /></React.Fragment>; })}
    {reste.map(([a, f, r, m, s], i) => <React.Fragment key={f}><Case x={X0 + 9} y={Y(3 + i)} t={16} u={0} /><Rang y={Y(3 + i)} h={42} c={[[X0 + 30, a, "g", "#5c5f59"], [X0 + 236, f, "g", G], [X0 + 340, r, "g", G], [X0 + 530, eu(m), "d", "#5c5f59"], [X1, s, "d", G]]} /></React.Fragment>)}
    <Bouton x={X0} y={440} h={36} de={d("Envoyer les relances", "Send the reminders")} vers={exo ? d("Exercice réussi", "Exercise passed") : d("3 relances parties", "3 reminders sent")} u={v} coche appui={3.4} actif={Math.max(n[0], v)} />
    <Tx x={X1} y={440} t={12.5} a="d" c={G} o={n[2]}>{d(`3 clients, ${eu(5920)}`, `3 customers, ${eu(5920)}`)}</Tx>
    <Souris k={M} de={[720, 480]} cles={[[0.6, 1.15, X0 + 11, Y(0) + 5], [1.36, 1.66, X0 + 11, Y(1) + 5], [1.86, 2.16, X0 + 11, Y(2) + 5], [2.6, 3.2, X0 + 112, 446], [3.9, 4.5, 560, 456], [RET, RET + 0.45, 720, 480]]} clics={[...c, 3.4]} />
  </Plan>;
};

/* 11 · La TVA : une barre dont on retire la part déjà payée. */
const Tva: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), k = e(1.3, 0.9, E.milieu), v = e(3.5, 0.5), part = 3180 / 8420, q = e(2.3, 0.4);
  const l: [string, number, number][] = [[d("Ventes à 20 %", "Sales at 20%"), 38600, 7720], [d("Ventes à 10 %", "Sales at 10%"), 7000, 700], [d("Achats et frais à 20 %", "Purchases and costs at 20%"), 15900, -3180]];
  return <Plan><Fenetre ici={5} titre={d("TVA de novembre", "November VAT")} />
    <Tete c={[[X0, d("Opérations", "Transactions")], [X0 + 440, d("Hors taxes", "Excl. VAT"), "d"], [X1, d("TVA", "VAT"), "d"]]} />
    {l.map(([a, b, c], i) => <Rang key={a} y={121 + i * 42} h={42} c={[[X0, a, "g", C.encre, FORT], [X0 + 440, eu(b, 0), "d", G], [X1, eu(c, 0), "d"]]} />)}
    <Tx x={X0} y={270} t={13}>{d("TVA de vos ventes", "VAT on your sales")}</Tx><Tx x={X0 + mesure(d("TVA de vos ventes", "VAT on your sales"), 13, 400) + 8} y={270} t={13} g={FORT}>{eu(8420, 0)}</Tx>
    <Tx x={X1} y={270} t={13} a="d" o={borne(k * 1.6)}>{d(`déjà payée à vos fournisseurs  ${eu(-3180, 0)}`, `already paid to your suppliers  ${eu(-3180, 0)}`)}</Tx>
    <Boite x={X0} y={288} w={W} h={26} r={7} fond="#e9e9e4" /><Boite x={X0} y={288} w={mix(W, W * (1 - part) - 3, k)} h={26} r={7} fond={melange(C.encre, C.accent, q)} />
    <Monte u={e(2.3, 0.6)}><Tx x={X0} y={366} t={13} c={G}>{d("Reste à payer", "Left to pay")}</Tx><Tx x={X0 - 2} y={403} t={44} ch={-0.055}>{eu(5240, 0)}</Tx><Tx x={X0} y={440} t={12} c={G}>{d("Avant le 24 décembre", "By 24 December")}</Tx></Monte>
    <Bouton x={X1} y={403} a="d" h={36} de={d("Préparer la déclaration", "Prepare the return")} vers={d("Prête à valider", "Ready to approve")} u={v} coche appui={3.45} />
    <Souris k={M} de={[720, 486]} cles={[[2.7, 3.3, X1 - 90, 409], [3.9, 4.5, 660, 450], [RET, RET + 0.45, 720, 486]]} clics={[3.45]} />
  </Plan>;
};

/* 12 · Préparer un devis : les lignes s'écrivent, le total suit. */
const Devis: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(4.1, 0.5), b = e(2.05, 0.4), Y = (i: number) => 154 + i * 42, y = Y(3), n = 1 - e(1.0, 0.1);
  const l: [string, string, number, number][] = [[d("Raccords laiton", "Brass fittings"), "40", 14.2, 568], [d("Tube cuivre", "Copper pipe"), "25", 12.6, 315], [d("Joints", "Seals"), "55", 2.91, 160.05]];
  return <Plan><Fenetre ici={2} titre={d("Devis D-2026-0341", "Quote D-2026-0341")} />
    <Tx x={X0} y={88} t={13} c={G}>{d("Menuiserie des Deux Rives, valable 30 jours", "Menuiserie des Deux Rives, valid for 30 days")}</Tx>
    <Tete y={117} c={[[X0, d("Article", "Item")], [X0 + 380, d("Quantité", "Quantity"), "d"], [X0 + 540, d("Prix unitaire", "Unit price"), "d"], [X1, d("Prix HT", "Price excl. VAT"), "d"]]} />
    {l.map(([a, q, p, m], i) => <Rang key={a} y={Y(i)} h={42} c={[[X0, a, "g", C.encre, FORT], [X0 + 380, q, "d", G], [X0 + 540, eu(p), "d", G], [X1, eu(m), "d"]]} />)}
    <Boite x={X0 - 10} y={y - 20} w={W + 20} h={40} r={8} style={{ boxShadow: `inset 0 0 0 1.4px ${C.bleu}` }} o={e(0.95, 0.15) * (1 - e(2.75, 0.3))} />
    <Tx x={X0} y={y} t={13.5} g={FORT} ch={-0.015}><Frappe txt={d("Vannes", "Valves")} de={1.05} vit={0.075} trait={[0.95, 1.6]} /></Tx><Tx x={X0} y={y} t={13.5} c={C.pale} o={n}>{d("Ajouter un article", "Add an item")}</Tx><Tx x={X0 + 380} y={y} t={13.5} c={G} a="d" ch={-0.015}><Frappe txt="12" de={1.7} vit={0.1} trait={[1.62, 2.1]} /></Tx><Tx x={X0 + 540} y={y} t={13.5} c={G} a="d" ch={-0.015} o={b}>{eu(32.5)}</Tx><Tx x={X1} y={y} t={13.5} a="d" ch={-0.015} o={b}>{eu(390)}</Tx><Filet x={X0} y={y + 21} w={W} c="#eeeeea" o={1 - e(0.95, 0.15) * (1 - e(2.75, 0.3))} />
    <Tx x={X0} y={356} t={13} c={G}>{d("Total hors taxes", "Total excl. VAT")}</Tx><Tx x={X1} y={354} t={34} a="d" ch={-0.055}><Roule de={eu(1043.05)} vers={eu(1433.05)} t0={2.3} /></Tx><Filet x={X0} y={388} w={W} />
    <Bouton x={X1} y={426} a="d" h={36} de={d("Envoyer à votre client", "Send to your customer")} vers={d("Prêt à envoyer", "Ready to send")} u={v} coche appui={4.05} />
    <Souris k={M} de={[700, 480]} cles={[[0.4, 0.85, X0 + 118, y + 5], [1.1, 1.6, X0 + 300, 334], [3.2, 3.85, X1 - 84, 432], [4.4, 4.9, X1 - 230, 440], [RET, RET + 0.45, 700, 480]]} clics={[0.92, 4.05]} />
  </Plan>;
};

/* 13 · Situation de chantier : on tire l'avancement, la facture du mois suit. */
const Situation: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), q = e(1.5, 1.0, E.milieu), v = e(4.0, 0.5), Y = (i: number) => 123 + i * 44, xb = X0 + 270, wb = 350;
  const lots: [string, number, number, number][] = [[d("Dépose", "Removal"), 6400, 1, 1], [d("Réseaux", "Pipework"), 14200, 0.85, 0.85], [d("Pose", "Fitting"), 18000, 0.4, 0.62], [d("Finitions", "Finishing"), 9600, 0.1, 0.1], [d("Mise en service", "Commissioning"), 3200, 0, 0]], pose = mix(0.4, 0.62, q);
  return <Plan><Fenetre ici={2} titre={d("Situation n° 3", "Progress bill no. 3")} />
    <Tete c={[[X0, d("Lot", "Work package")], [X0 + 226, d("Marché", "Contract"), "d"], [xb, d("Avancement", "Progress")]]} />
    <Boite x={X0 - 10} y={Y(2) - 20} w={W + 20} h={40} r={8} fond={CHOISI} o={e(1.3, 0.3) * (1 - e(2.9, 0.4))} />
    {lots.map(([n, m, a, b], i) => { const x = mix(a, b, i === 2 ? q : 0), ici = i === 2; return <React.Fragment key={n}><Rang y={Y(i)} h={44} c={[[X0, n, "g", C.encre, FORT], [X0 + 226, eu(m, 0), "d", G]]} /><Boite x={xb} y={Y(i) - 3} w={wb} h={6} r={3} fond="#e6e6e1" /><Boite x={xb} y={Y(i) - 3} w={wb * x} h={6} r={3} fond={ici ? C.accent : "#a9aba5"} />{ici ? <Boite x={xb + wb * x - 8} y={Y(i) - 8} w={16} h={16} r={8} ombre="0 0 0 1px rgba(30,24,40,.1), 0 3px 7px -2px rgba(40,24,48,.35)" /> : null}<Tx x={X1} y={Y(i)} t={13.5} g={ici ? FORT : 400} c={ici ? C.encre : G} a="d" ch={-0.015} style={{ fontVariantNumeric: "tabular-nums" }}>{`${Math.round(x * 100)}${d(" %", "%")}`}</Tx></React.Fragment>; })}
    <Tx x={X0} y={372} t={13} c={G}>{d("À facturer ce mois-ci", "To bill this month")}</Tx><Tx x={X0 - 2} y={407} t={40} ch={-0.055}>{eu(Math.round((8640 + (pose - 0.4) / 0.22 * 3960) / 10) * 10, 0)}</Tx>
    <Bouton x={X1} y={404} a="d" h={36} de={d("Établir la situation", "Issue the bill")} vers={d("Situation établie", "Bill issued")} u={v} coche appui={3.95} />
    <Souris k={M} de={[700, 486]} cles={[[0.6, 1.35, xb + wb * 0.4 + 3, Y(2) + 5], [1.5, 2.5, xb + wb * 0.62 + 3, Y(2) + 5], [3.1, 3.75, X1 - 80, 410], [4.3, 4.8, X1 - 210, 440], [RET, RET + 0.45, 700, 486]]} clics={[1.45, 3.95]} />
  </Plan>;
};

/* 14 · Répondre à un mail préparé : la réponse est là, vous ajoutez votre phrase. */
const Mail: React.FC = () => {
  const d = useL(), e = useE(), m = e(4.0, 0.7, E.voyage), y = mix(198, 172, m), wr = 232, tx = mix(DX + 16, X1 - wr + 16, m), cx = melange(C.encre, "#ffffff", m);
  return <Plan><Fenetre ici={1} titre={d("Messages", "Messages")} />
    <Liste titre={d("Cinq messages", "Five messages")} l={[["Garage du Lac", d("Ma pompe est-elle arrivée ?", "Has my pump arrived?"), d("09:02", "9:02 am")], ["Atelier des Tilleuls", d("La facture de novembre", "The November invoice"), d("08:41", "8:41 am")], ["Menuiserie des Deux Rives", d("Votre devis de lundi", "Your quote from Monday"), d("08:15", "8:15 am")], ["Serres du Vallon", d("Un rendez-vous jeudi ?", "A meeting on Thursday?"), d("Hier", "Yesterday")], ["Transports du Plateau", d("Une adresse à changer", "An address to change"), d("Hier", "Yesterday")]]} />
    <Boite x={DX} y={88} w={mesure(d("Ma pompe est-elle arrivée ?", "Has my pump arrived?"), 13.5, 400) + 32} h={40} r={12} fond={C.creux} style={{ borderBottomLeftRadius: 4 }} /><Tx x={DX + 16} y={108} t={13.5}>{d("Ma pompe est-elle arrivée ?", "Has my pump arrived?")}</Tx>
    <Tx x={DX} y={172} t={12} c={G} o={1 - borne(m * 2)}>{d("Réponse préparée par Omega", "Reply prepared by Omega")}</Tx>
    <Boite x={mix(DX, X1 - wr, m)} y={y - 10} w={mix(DW, wr, m)} h={mix(104, 66, m)} r={mix(10, 12, m)} fond={melange("#ffffff", "#121212", m)} style={{ boxShadow: `inset 0 0 0 1px ${melange("#dfe0da", "#121212", m)}`, borderBottomRightRadius: mix(10, 4, m) }} />
    <Boite x={DX} y={y - 10} w={DW} h={104} r={10} fond="transparent" style={{ boxShadow: `inset 0 0 0 1.4px ${C.bleu}` }} o={e(1.5, 0.2) * (1 - e(3.9, 0.2))} />
    <Tx x={tx} y={y + 12} t={13.5} c={cx}>{d("Oui, elle est au comptoir.", "Yes, it is at the counter.")}</Tx><Tx x={tx} y={y + 34} t={13.5} c={cx}><Frappe txt={d("Nous fermons à 18 h ce soir.", "We close at 6 pm tonight.")} de={1.75} vit={0.05} trait={[1.55, 3.7]} /></Tx>
    <div style={{ opacity: 1 - borne(m * 2.4) }}><Bouton x={DX} y={326} h={34} de={d("Envoyer la réponse", "Send the reply")} appui={3.85} /></div>
    <Tx x={X1} y={246} t={12} c={G} a="d" o={e(4.5, 0.45)}>{d("Envoyée par vous", "Sent by you")}</Tx><Coche x={X1 - mesure(d("Envoyée par vous", "Sent by you"), 12, 400) - 12} y={246} t={13} u={e(4.6, 0.4)} />
    <Souris k={M} de={[740, 460]} cles={[[0.85, 1.4, DX + 230, 236], [3.0, 3.6, DX + 84, 332], [4.2, 4.8, DX + 180, 372], [RET, RET + 0.45, 740, 460]]} clics={[1.5, 3.85]} />
  </Plan>;
};

/* 15 · Lire les comptes : on se promène de mois en mois. */
const Comptes: React.FC = () => {
  const d = useL(), t = useT(), eu = useEuro(), v = [19.8, 22.9, 18.4, 25.3, 27.4, 22.2, 15.3, 13, 26.5, 31, 33.2, 35.512], noms = d("Jan Fév Mar Avr Mai Juin Juil Août Sep Oct Nov Déc", "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec").split(" "), longs = d("Mai Octobre Décembre", "May October December").split(" "), choix = [4, 9, 11], inst = [1.15, 2.35, 3.45], x0 = X0 + 46, pas = (X1 - x0) / 12, lb = 28, base = 464, ech = 6.6;
  const k = inst.map((a, i) => pr(t, a, a + 0.45) * (1 - (inst[i + 1] ? pr(t, inst[i + 1], inst[i + 1] + 0.4) : 0)) * (1 - pr(t, RET, RET + 0.4, E.milieu))), H2 = 58, x = (i: number) => x0 + (i + 0.5) * pas;
  return <Plan><Fenetre ici={5} titre={d("Comptes de 2026", "2026 accounts")} />
    <div style={{ opacity: 1 - k[0] - k[1] - k[2] }}><Tx x={X0} y={96} t={12.5} c={G}>{d("Chiffre d'affaires de l'année", "Revenue for the year")}</Tx><Tx x={X0 - 1} y={126} t={32} ch={-0.05}>{eu(290512, 0)}</Tx></div>
    {choix.map((c, i) => k[i] > 0 ? <div key={c} style={{ position: "absolute", left: X0 - 4, top: 86, height: H2, width: 400, overflow: "hidden" }}><div style={{ position: "absolute", top: (pr(t, inst[i], inst[i] + 0.45) - 1) * -H2 - (inst[i + 1] ? pr(t, inst[i + 1], inst[i + 1] + 0.4) * H2 : 0), opacity: t > RET ? k[i] : 1 }}><Tx x={4} y={10} t={12.5} c={G}>{d(`Chiffre d'affaires, ${longs[i].toLowerCase()}`, `Revenue, ${longs[i]}`)}</Tx><Tx x={3} y={40} t={32} ch={-0.05}>{eu(v[c] * 1000, 0)}</Tx></div></div> : null)}
    {[10, 20, 30, 40].map((g) => <React.Fragment key={g}><Filet x={x0} y={base - g * ech} w={X1 - x0} c="#f0f0ec" /><Tx x={X0} y={base - g * ech} t={11} c={C.pale}>{d(`${g} k€`, `€${g}k`)}</Tx></React.Fragment>)}<Filet x={x0} y={base} w={X1 - x0} c="#dcddd7" />
    {v.map((n, i) => { const j = choix.indexOf(i), q = j >= 0 ? k[j] : 0, h = n * ech; return <React.Fragment key={i}><Boite x={x(i) - lb / 2} y={base - h} w={lb} h={h} r={0} fond={melange("#dfe0da", C.accent, q)} style={{ borderRadius: "5px 5px 0 0" }} /><Tx x={x(i)} y={482} t={11.5} a="c" c={melange("#8e908a", C.encre, q)} g={q > 0.5 ? 500 : 400}>{noms[i]}</Tx></React.Fragment>; })}
    <Souris k={M} de={[x(1) + 16, 300]} cles={[[0.6, 1.2, x(4) + 2, base - 92], [1.8, 2.4, x(9) + 2, base - 110], [2.95, 3.5, x(11) + 2, base - 128], [RET, RET + 0.45, x(1) + 16, 300]]} clics={[]} />
  </Plan>;
};

/* 16 · Les écritures d'inventaire : trois écritures, chacune au débit et au crédit, un équilibre. */
const Inventaire: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), Y = (i: number) => 119 + i * 38, v = e(3.5, 0.5), c1 = X0 + 546, tot = e(2.75, 0.5);
  const l: [string, string, number, boolean][] = [["681", d("Dotations aux amortissements", "Depreciation expense"), 1250, true], ["281", d("Amortissements du matériel", "Accumulated depreciation"), 1250, false], ["486", d("Charges constatées d'avance", "Prepaid expenses"), 640, true], ["616", d("Assurances", "Insurance"), 640, false], ["607", d("Achats de marchandises", "Goods purchased"), 980, true], ["408", d("Factures à recevoir", "Accrued invoices"), 980, false]];
  return <Plan><Fenetre ici={5} titre={d("Clôture de 2026", "2026 year-end")} />
    <Tete c={[[X0, d("Compte", "Account")], [X0 + 90, d("Écriture", "Entry")], [c1, d("Débit", "Debit"), "d"], [X1, d("Crédit", "Credit"), "d"]]} />
    {l.map(([a, n, m, deb], i) => <Rang key={a} y={Y(i)} h={38} filet={i === 5 ? C.encre : i % 2 ? "#e2e3dd" : "#f3f3f0"} c={[[X0, a, "g", G], [X0 + 90, n, "g", C.encre, FORT], [deb ? c1 : X1, <Passe key="p" a="d" u={e(1.1 + i * 0.26, 0.45)} de="—" vers={eu(m)} ca={C.pale} />, "d"]]} />)}
    <Rang y={Y(6)} h={38} filet="" t={14} c={[[X0 + 90, <Passe key="t" u={tot} de={d("Total", "Total")} vers={d("Total, à l'équilibre", "Total, balanced")} />, "g", C.encre, FORT]]} /><Rang y={Y(6)} h={38} filet="" t={14} o={tot} c={[[c1, eu(2870), "d", C.encre, FORT], [X1, eu(2870), "d", C.encre, FORT]]} />
    <Bouton x={X0} y={428} h={36} de={d("Passer les écritures", "Post the entries")} vers={d("Écritures passées", "Entries posted")} u={v} coche appui={3.45} /><Tx x={X1} y={428} t={12.5} a="d" c={G}>{d("À relire avec votre expert-comptable", "To review with your accountant")}</Tx>
    <Souris k={M} de={[700, 480]} cles={[[2.6, 3.25, X0 + 104, 434], [3.9, 4.5, 480, 458], [RET, RET + 0.45, 700, 480]]} clics={[3.45]} />
  </Plan>;
};

/* 17 · Exporter vers son logiciel : la période, un clic, le fichier part. */
const Exporter: React.FC = () => {
  const d = useL(), e = useE(), mois = d("Septembre Octobre Novembre Décembre", "September October November December").split(" "), s = mix(1, 2, e(1.2, 0.5)), pas = (W - 8) / 4, s1 = e(2.65, 0.6), s2 = e(3.3, 0.9, E.voyage), ar = e(4.05, 0.4), wg = 380, xb = X1 - 270, xf = mix(X0 + wg / 2, xb + 135, s2), n = e(1.2, 0.5), Y = (i: number) => 188 + i * 40;
  const j: [string, number, number][] = [[d("Ventes", "Sales"), 118, 124], [d("Achats", "Purchases"), 79, 86], [d("Banque", "Bank"), 151, 143], [d("Opérations diverses", "Other entries"), 9, 12]];
  return <Plan><Fenetre ici={5} titre={d("Exporter les écritures", "Export the entries")} />
    <Boite x={X0} y={84} w={W} h={36} r={9} fond={C.creux} /><Boite x={X0 + 4 + s * pas} y={88} w={pas} h={28} r={7} ombre={OMBRE_FEUILLE} />
    {mois.map((m, i) => <Tx key={m} x={X0 + 4 + (i + 0.5) * pas} y={102} t={13} a="c" g={FORT} c={melange("#8b8e88", C.encre, 1 - Math.min(1, Math.abs(s - i)))}>{m}</Tx>)}
    <Tete y={151} w={wg} c={[[X0, d("Journal", "Journal")], [X0 + wg, d("Écritures", "Entries"), "d"]]} />
    {j.map(([a, p, q], i) => <Rang key={a} y={Y(i)} w={wg} c={[[X0, a, "g", C.encre, FORT], [X0 + wg, <Passe key="p" a="d" u={n} de={String(p)} vers={String(q)} />, "d"]]} />)}
    <Rang y={Y(4)} w={wg} filet="" c={[[X0, d("Total", "Total"), "g", G], [X0 + wg, <Passe key="t" a="d" u={n} de="357" vers="365" />, "d", C.encre, FORT]]} />
    <Boite x={xb} y={152} w={270} h={218} r={12} style={{ border: `1.3px dashed ${melange("#cdcfc8", C.accent, ar)}`, boxSizing: "border-box" }} /><Tx x={xb + 135} y={390} t={12} a="c" c={G}>{d("Le logiciel de l'expert-comptable", "The accountant's software")}</Tx>
    <Bouton x={X0} y={428} h={36} de={d("Exporter les écritures", "Export the entries")} vers={d("Écritures exportées", "Entries exported")} u={ar} coche appui={2.6} />
    {s1 > 0 ? <Feuille x={xf} y={mix(268, 256, s2) - Math.sin(Math.PI * s2) * 50} w={92} h={116} nom={d("Novembre", "November")} o={borne(s1 * 2)} k={mix(0.7, 1, s1)} tour={-5 * Math.sin(Math.PI * s2)} /> : null}
    <Coche x={xb + 135} y={292} t={20} u={ar} />
    <Souris k={M} de={[690, 450]} cles={[[0.6, 1.05, X0 + 4 + 2.5 * pas + 10, 107], [1.8, 2.45, X0 + 100, 434], [2.85, 3.4, 460, 460], [RET, RET + 0.45, 690, 450]]} clics={[1.15, 2.6]} />
  </Plan>;
};

/* 18 · Le bon d'intervention, sur le téléphone : on coche, le client signe. Le téléphone fait 340 × 700. */
const Bon: React.FC = () => {
  const d = useL(), e = useE(), l = [d("Pompe remplacée", "Pump replaced"), d("Joints changés", "Seals changed"), d("Essai fait", "Test done"), d("Photo ajoutée", "Photo added")], c = [0.9, 1.3, 1.7, 2.1], s = e(2.75, 1.15, E.milieu), v = e(4.35, 0.5), Y = (i: number) => 212 + i * 46, x = 26, w = 288;
  return <Plan z={1.08} w={340} h={700}>
    <Boite x={-7} y={-7} w={354} h={714} r={54} fond="#17151a" ombre="0 30px 70px -18px rgba(30,16,40,.45)" /><Boite x={0} y={0} w={340} h={700} r={47} /><Boite x={126} y={13} w={88} h={25} r={13} fond="#17151a" /><Boite x={112} y={684} w={116} h={4.5} r={3} fond="#17151a" />
    <Tx x={x} y={76} t={13} c={G}>{d("Bon d'intervention BI-0187", "Job sheet BI-0187")}</Tx><Tx x={x - 1} y={106} t={23} g={FORT} ch={-0.035}>Garage du Lac</Tx><Tx x={x} y={134} t={13} c={G}>{d("Aujourd'hui, 14:00", "Today, 2:00 pm")}</Tx><Tx x={x + w} y={134} t={13} c={G} a="d">Gabriel Meyer</Tx>
    <Tx x={x} y={172} t={12.5} c={G}>{d("Travail fait", "Work done")}</Tx><Filet x={x} y={189} w={w} />
    {l.map((n, i) => <React.Fragment key={n}><Case x={x + 10} y={Y(i)} t={20} u={e(c[i], 0.3)} /><Tx x={x + 33} y={Y(i)} t={15}>{n}</Tx><Filet x={x} y={Y(i) + 23} w={w} c="#eeeeea" /></React.Fragment>)}
    <Tx x={x} y={398} t={12.5} c={G}>{d("Signature du client", "Customer's signature")}</Tx><Boite x={x} y={414} w={w} h={126} r={12} fond={C.creux} />
    <svg viewBox="0 0 400 150" style={{ position: "absolute", left: x + 16, top: 428, width: 256, height: 96, overflow: "visible" }}><path d="M58 96 C70 40 96 30 98 58 C100 92 70 108 66 88 C62 66 112 52 124 74 C130 88 118 98 126 98 C138 98 142 66 152 68 C160 70 146 98 158 98 C172 98 176 40 190 38 C200 38 176 98 192 98 C208 98 210 70 222 70 C232 70 220 98 234 98 C252 98 258 62 276 64 C290 66 272 98 292 96 C316 94 326 78 346 70" fill="none" stroke={C.encre} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${s} 2`} opacity={s > 0 ? 1 : 0} /></svg>
    <Bouton x={170} y={584} a="c" l={w} h={44} de={d("Terminer l'intervention", "Finish the job")} vers={d("Bon envoyé au bureau", "Sheet sent to the office")} u={v} coche appui={4.3} />
    <Tx x={170} y={630} t={12} a="c" c={G}><Passe a="c" u={v} de={d("Le bureau le reçoit aussitôt.", "The office receives it right away.")} vers={d("La facture peut partir.", "The invoice can go out.")} /></Tx>
    {[...c, 4.3].map((k, i) => { const q = i < 4 ? [x + 10, Y(i)] : [210, 586]; return <Doigt key={k} t0={k} x={q[0]} y={q[1]} />; })}
  </Plan>;
};
/** Le doigt : un rond clair qui se pose et s'efface. */
const Doigt: React.FC<{ t0: number; x: number; y: number }> = ({ t0, x, y }) => { const t = useT(), a = pr(t, t0 - 0.2, t0), b = pr(t, t0 + 0.05, t0 + 0.4); return a <= 0 || b >= 1 ? null : <Boite x={x - 17} y={y - 17} w={34} h={34} r={17} fond="rgba(30,24,40,.16)" o={a * (1 - b)} style={{ transform: `scale(${mix(1.3, 0.9, a) + b * 0.3})` }} />; };

export const GESTES: Record<string, React.FC> = { connexion: Connexion, importer: Importer, inviter: Inviter, paiement: Paiement, decider: Decider, acces: Acces, coordonnees: Coordonnees, banque: Banque, fournisseur: Fournisseur, relances: Relances, tva: Tva, devis: Devis, situation: Situation, mail: Mail, comptes: Comptes, inventaire: Inventaire, exporter: Exporter, bon: Bon };
export { A, POLICE };
