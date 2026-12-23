import React, { useContext } from "react";
import { A, Bascule, Boite, borne, Bouton, C, Case, Coche, E, Filet, Frappe, melange, mesure, mix, OMBRE, OMBRE_FEUILLE, Passe, POLICE, pr, RET, Roule, Souris, Symbole, Tx, useE, useT } from "../base";
import { Fenetre, FW, FX, FY, H, L, Plan, PRES, Reel, useEuro, useL, X0, X1 } from "./cadre";

const W = X1 - X0;
/** Une feuille de papier : un titre, des lignes grises. */
const Feuille: React.FC<{ x: number; y: number; w?: number; h?: number; nom?: string; tour?: number; o?: number; k?: number }> = ({ x, y, w = 190, h = 236, nom, tour = 0, o = 1, k = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 14, background: "#fff", boxShadow: OMBRE_FEUILLE, opacity: o, transform: `rotate(${tour}deg) scale(${k})` }}>
    {nom ? <Tx x={20} y={34} t={24} g={500}>{nom}</Tx> : null}{[0.72, 0.9, 0.8, 0.9, 0.5].map((v, i) => <Boite key={i} x={20} y={(nom ? 66 : 30) + i * 26} w={(w - 40) * v} h={7} r={4} fond="#e6e6e1" />)}</div>
);

/* 1 · Votre première connexion : la carte d'entrée s'ouvre et devient Omega. */
const Connexion: React.FC = () => {
  const d = useL(), e = useE(), t = useT(), o = e(2.75, 0.8, E.voyage), mdp = Math.round(8 * borne((t - 0.95) / 0.9) * (1 - pr(t, RET, RET + 0.2, E.lin))), n = 1 - borne(o * 3.2), p = borne((o - 0.55) / 0.45);
  const r = [mix(480, FX, o), mix(96, FY, o), mix(640, FW, o), mix(708, H, o)];
  return <Plan zoom={[{ de: 0.35, a: 1.15, vers: [800, 488, 1300] }, { de: 2.6, a: 3.5, vers: [800, 450, 1600] }]}>
    <Boite x={r[0]} y={r[1]} w={r[2]} h={r[3]} r={34} ombre={OMBRE} />
    {n > 0 ? <div style={{ opacity: n }}><Symbole x={800} y={196} t={72} /><Tx x={800} y={286} t={44} g={500} a="c" ch={-0.04}>{d("Bienvenue, Alice.", "Welcome, Alice.")}</Tx><Tx x={800} y={336} t={28} a="c" c={C.gris}>Maison Laurent SAS</Tx>
      <Tx x={544} y={412} t={26} c={C.gris}>{d("Votre nom", "Your name")}</Tx><Boite x={540} y={436} w={520} h={80} r={20} fond={C.creux} /><Tx x={568} y={476} t={32}>Alice Morel</Tx>
      <Tx x={544} y={558} t={26} c={C.gris}>{d("Votre mot de passe", "Your password")}</Tx><Boite x={540} y={582} w={520} h={80} r={20} style={{ boxShadow: `inset 0 0 0 3px ${melange("#e8e8e3", C.bleu, pr(t, 0.7, 0.85) * (1 - pr(t, RET, RET + 0.3)))}` }} />
      {Array.from({ length: mdp }, (_, i) => <Boite key={i} x={572 + i * 26} y={614} w={15} h={15} r={8} fond={C.encre} />)}
      <Bouton x={540} y={736} h={84} de={d("Entrer dans Omega", "Enter Omega")} appui={2.6} /></div> : null}
    {p > 0 ? <div style={{ position: "absolute", left: r[0], top: r[1], width: r[2], height: r[3], borderRadius: 34, overflow: "hidden" }}><div style={{ position: "absolute", left: -r[0], top: -r[1], opacity: p }}><Fenetre ici={0} titre={d("Bonjour Alice.", "Hello Alice.")} />
      <Tx x={X0} y={196} t={30} c={C.gris}>{d("Votre journée tient en trois lignes.", "Your day fits in three lines.")}</Tx>
      {[[d("Relances à valider", "Reminders to approve"), "3"], [d("Paiements à rapprocher", "Payments to match"), "4"], [d("Réponse prête à partir", "Reply ready to send"), "1"]].map(([a, b], i) => { const u = e(3.25 + i * 0.12, 0.6); return <div key={a} style={{ position: "absolute", left: 0, top: (1 - u) * 60, opacity: borne(u * 1.5) }}><Filet x={X0} y={268 + i * 150} w={W} /><Tx x={X0} y={343 + i * 150} t={46} g={500}>{a}</Tx><Tx x={X1} y={343 + i * 150} t={84} g={400} a="d" ch={-0.05}>{b}</Tx></div>; })}</div></div> : null}
    <Souris de={[1250, 800]} cles={[[0.25, 0.7, 800, 640], [2.0, 2.5, 760, 742], [2.9, 3.6, 1240, 800], [RET, RET + 0.45, 1250, 800]]} clics={[0.72, 2.6]} />
  </Plan>;
};

/* 2 · Importer un fichier : trois feuilles tombent dans le cadre et deviennent trois lignes. */
const Importer: React.FC = () => {
  const d = useL(), e = useE(), noms = [d("Clients", "Customers"), d("Fournisseurs", "Suppliers"), d("Factures ouvertes", "Open invoices")], f = [d("clients.csv", "customers.csv"), d("fournisseurs.csv", "suppliers.csv"), d("factures.csv", "invoices.csv")];
  const g = e(0.75, 0.75, E.main), sur = e(1.2, 0.3) * (1 - e(1.75, 0.3)), l = e(1.75, 0.75, E.voyage), py = mix(720, 420, g), px = mix(1270, 934, g);
  return <Plan zoom={[{ de: 0.5, a: 1.4, vers: PRES }]}><Fenetre ici={0} titre={d("Importer vos fichiers", "Import your files")} />
    <Boite x={mix(X0, X0, l)} y={196} w={W} h={mix(420, 0, l)} r={28} fond={melange("#fafaf8", "#f1f4ff", sur)} o={1 - borne(l * 1.6)} style={{ border: `3px dashed ${melange("#d3d5cf", C.bleu, sur)}`, boxSizing: "border-box" }} />
    <Tx x={934} y={406} t={34} a="c" c={C.gris} o={1 - borne(g * 2.2)}>{d("Déposez vos fichiers ici.", "Drop your files here.")}</Tx>
    {noms.map((nom, i) => { const m = e(1.8 + i * 0.09, 0.75, E.voyage), q = e(2.75 + i * 0.32, 0.45), y = 262 + i * 156, k = i - 1;
      return <React.Fragment key={nom}>{m < 1 ? <Boite x={mix(px - 95 + k * (26 + 176 * 0), X0, m)} y={mix(py - 118 + k * 8, y - 62, m)} w={mix(190, W, m)} h={mix(236, 124, m)} r={mix(14, 20, m)} ombre={OMBRE_FEUILLE} style={{ transform: `rotate(${k * 6 * (1 - m)}deg)`, zIndex: 0 }}>{m < 0.4 ? <div style={{ opacity: 1 - m * 2.5 }}>{i === 2 ? <Tx x={18} y={34} t={24} g={500}>{d("Vos fichiers", "Your files")}</Tx> : null}{[0.7, 0.9, 0.8, 0.9].map((v, j) => <Boite key={j} x={18} y={68 + j * 30} w={150 * v} h={7} r={4} fond="#e6e6e1" />)}</div> : null}</Boite> : null}
        {m > 0.5 ? <div style={{ opacity: (m - 0.5) * 2 }}><Tx x={X0} y={y - 20} t={42} g={500}>{nom}</Tx><Tx x={X0} y={y + 28} t={26} c={C.gris}>{f[i]}</Tx><Tx x={X1} y={y} t={32} g={500} a="d"><Passe a="d" u={q} de={d("Lecture…", "Reading…")} vers={d("Importé", "Imported")} ca={C.pale} /></Tx><Coche x={X1 - mesure(d("Importé", "Imported"), 32) - 34} y={y} t={34} u={q} /><Filet x={X0} y={y + 78} w={W} /></div> : null}</React.Fragment>; })}
    <Souris de={[1290, 740]} cles={[[0.75, 1.5, 954, 440], [1.95, 2.6, 1200, 722], [RET, RET + 0.45, 1290, 740]]} clics={[0.7, 1.7]} />
  </Plan>;
};

/* 3 · Inviter un collègue : la ligne qu'on écrit rejoint l'équipe. */
const Inviter: React.FC = () => {
  const d = useL(), e = useE(), m = e(3.35, 0.7, E.voyage), y = mix(706, 526, m), nom = "Rémi Lambert", role = d("Commercial", "Sales");
  const ligne = (n: string, r: string, yy: number, etat: React.ReactNode) => <><Tx x={X0} y={yy} t={42} g={500}>{n}</Tx><Tx x={X0 + 440} y={yy} t={32} c={C.gris}>{r}</Tx><Tx x={X1} y={yy} t={32} g={500} a="d">{etat}</Tx></>;
  return <Plan zoom={[{ de: 0.4, a: 1.2, vers: PRES }]}><Fenetre ici={6} titre={d("Votre équipe", "Your team")} />
    <Filet x={X0} y={196} w={W} />{ligne("Paul Girard", d("Dirigeant", "Business owner"), 262, d("Actif", "Active"))}<Filet x={X0} y={328} w={W} />{ligne("Alice Morel", d("Comptable", "Bookkeeper"), 394, d("Actif", "Active"))}<Filet x={X0} y={460} w={W} />
    <Filet x={X0} y={592} w={W * m} />
    <Tx x={X0} y={628} t={28} c={C.gris} o={1 - m}>{d("Inviter un collègue", "Invite a colleague")}</Tx>
    <Boite x={X0 - 0} y={y - 52} w={W} h={104} r={24} o={1 - m} ombre={`inset 0 0 0 3px ${melange("#e8e8e3", C.bleu, e(0.85, 0.2) * (1 - e(3.2, 0.2)))}`} />
    <Tx x={mix(X0 + 32, X0, m)} y={y} t={mix(38, 42, m)} g={500}><Frappe txt={nom} de={1.05} vit={0.06} trait={[0.85, 2.2]} /></Tx>
    <Tx x={X0 + 440} y={y} t={mix(34, 32, m)} c={melange(C.encre, C.gris, m)} o={e(2.15, 0.4)}>{role}</Tx>
    {m < 0.5 ? <div style={{ opacity: 1 - m * 2 }}><Bouton x={X1 - 16} y={y} a="d" h={72} de={d("Inviter", "Invite")} appui={3.2} /></div> : <Tx x={X1} y={y} t={32} g={500} a="d" c={C.accent} o={(m - 0.5) * 2}>{d("Invité", "Invited")}</Tx>}
    <Souris de={[1380, 830]} cles={[[0.3, 0.8, X0 + 200, 716], [2.5, 3.1, X1 - 80, 714], [3.6, 4.2, 1240, 706], [RET, RET + 0.45, 1380, 830]]} clics={[0.85, 3.2]} />
  </Plan>;
};

/* 4 · Valider un paiement : tout est vérifié, un clic, c'est vous qui décidez. */
const Paiement: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(3.3, 0.55);
  return <Plan zoom={[{ de: 0.4, a: 1.25, vers: PRES }]}><Fenetre ici={4} titre={d("Paiement à valider", "Payment to approve")} />
    <Tx x={X0} y={206} t={32} c={C.gris}>{d("Fournitures du Canal · facture F-2291", "Fournitures du Canal · invoice F-2291")}</Tx>
    <Tx x={X0 - 5} y={306} t={136} g={400} ch={-0.06}>{eu(248.4)}</Tx>
    {[[d("Commande CF-2291", "Order CF-2291"), d("Reçue", "Received")], [d("Compte du fournisseur", "Supplier's account"), d("Inchangé", "Unchanged")], [d("Échéance", "Due date"), d("11 décembre", "11 December")]].map(([a, b], i) => { const y = 440 + i * 84, u = e(1.3 + i * 0.32, 0.4); return <React.Fragment key={a}><Filet x={X0} y={y - 42} w={W} /><Coche x={X0 + 16} y={y} t={34} u={u} /><Tx x={X0 + 52} y={y} t={34}>{a}</Tx><Tx x={X1} y={y} t={34} g={500} a="d">{b}</Tx></React.Fragment>; })}<Filet x={X0} y={650} w={W} />
    <Bouton x={X0} y={740} h={96} de={d("Valider le paiement", "Approve the payment")} vers={d("Validé par vous", "Approved by you")} u={v} coche appui={3.25} />
    <Souris de={[1240, 800]} cles={[[2.45, 3.1, X0 + 250, 752], [3.7, 4.3, X0 + 540, 738], [RET, RET + 0.45, 1240, 800]]} clics={[3.25]} />
  </Plan>;
};

/* 5 · Décider de ce qu'Omega propose : une pile de propositions, on tranche, elle avance. */
const Decider: React.FC = () => {
  const d = useL(), e = useE(), props = [[d("Relance", "Reminder"), "Comptoir du Midi", d("Je relance la facture FAC-0412 ?", "Shall I chase invoice FAC-0412?")], [d("Réponse", "Reply"), "Garage du Lac", d("Je confirme que sa pompe est là ?", "Shall I confirm the pump is in?")], [d("Devis", "Quote"), "Menuiserie des Deux Rives", d("J'envoie le devis de 1 433,05 € ?", "Shall I send the €1,433.05 quote?")]];
  const c = [1.6, 3.0], p = c.map((x) => e(x + 0.06, 0.75, E.voyage)), rang = p[0] + p[1];
  return <Plan zoom={[{ de: 0.35, a: 1.2, vers: PRES }]}><Fenetre ici={1} titre={d("Omega vous propose", "Omega suggests")} />
    <Tx x={X0} y={620} t={28} c={C.gris}>{d("Décidé par vous", "Decided by you")}</Tx><Filet x={X0} y={650} w={W} />
    {props.map(([a, b, q], i) => { const m = i < 2 ? p[i] : 0, r = i - rang, y0 = 178 + Math.max(0, r) * 24, k = 1 - Math.max(0, r) * 0.045; if (i === 2 && r > 2.01) return null;
      const w = mix(W, W / 2 - 18, m), x = mix(X0, X0 + i * (W / 2 + 18), m), y = mix(y0, 678, m), h = mix(384, 104, m);
      return <Boite key={a} x={x} y={y} w={w} h={h} r={mix(30, 22, m)} ombre={OMBRE_FEUILLE} style={{ zIndex: 10 - i, transform: `scale(${m > 0 ? 1 : k})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: mix(30, 22, m), opacity: 1 - borne((m - 0.08) * 3.4) }}><Tx x={44} y={62} t={28} c={C.gris}>{`${a} · ${b}`}</Tx><Tx x={42} y={160} t={56} g={500} ch={-0.045}>{q}</Tx>
          <Bouton x={44} y={302} h={88} de={d("Valider", "Approve")} appui={c[i] ?? -9} /><Bouton x={44 + 88 * 0.86 + mesure(d("Valider", "Approve"), 35.2) + 20} y={302} h={88} clair de={d("Modifier", "Edit")} /><Bouton x={44 + 2 * 88 * 0.86 + mesure(d("Valider", "Approve"), 35.2) + mesure(d("Modifier", "Edit"), 35.2) + 40} y={302} h={88} clair de={d("Refuser", "Refuse")} /></div>
        {m > 0.45 ? <div style={{ opacity: (m - 0.45) / 0.55 }}><Coche x={42} y={52} t={36} u={borne((m - 0.6) / 0.4)} /><Tx x={78} y={52} t={32} g={500}>{a}</Tx><Tx x={w - 28} y={52} t={28} a="d" c={C.gris}>{b}</Tx></div> : null}</Boite>; })}
    <div style={{ position: "absolute", zIndex: 30 }}><Souris de={[1300, 800]} cles={[[0.75, 1.45, X0 + 130, 492], [3.5, 4.2, 1300, 560], [RET, RET + 0.45, 1300, 800]]} clics={c} /></div>
  </Plan>;
};

/* 6 · Ouvrir ou couper notre accès : l'interrupteur est chez vous. */
const Acces: React.FC = () => {
  const d = useL(), e = useE(), u = e(2.0, 0.45);
  return <Plan zoom={[{ de: 0.4, a: 1.4, vers: [934, 400, 1186] }, { de: 2.9, a: 3.8, vers: PRES }]}><Fenetre ici={6} titre={d("Qui a accès à Omega", "Who can access Omega")} />
    <Filet x={X0} y={196} w={W} />
    <Tx x={X0} y={272} t={46} g={500}>{d("L'équipe Omega", "The Omega team")}</Tx><Tx x={X0} y={324} t={30} c={C.gris}><Passe u={u} de={d("Accès ouvert pour vous aider", "Access open, to help you")} vers={d("Accès coupé par vous", "Access cut by you")} cb={C.accent} /></Tx><Bascule x={X1 - 90} y={296} k={1.7} u={1 - u} />
    <Filet x={X0} y={396} w={W} />
    <Tx x={X0} y={466} t={38} g={500}>{d("L'expert-comptable", "The accountant")}</Tx><Bascule x={X1 - 58} y={466} k={1.05} u={1} /><Filet x={X0} y={536} w={W} />
    <Tx x={X0} y={606} t={38} g={500}>{d("Le comptable", "The bookkeeper")}</Tx><Bascule x={X1 - 58} y={606} k={1.05} u={1} /><Filet x={X0} y={676} w={W} />
    {(() => { const j = e(3.3, 0.6); return <div style={{ position: "absolute", top: (1 - j) * 40, opacity: borne(j * 1.4) }}><Tx x={X0} y={746} t={30} c={C.gris}>{d("Aujourd'hui, 14:06", "Today, 2:06 pm")}</Tx><Tx x={X1} y={746} t={30} g={500} a="d">{d("Paul Girard a coupé l'accès d'Omega.", "Paul Girard cut Omega's access.")}</Tx></div>; })()}
    <Souris de={[1220, 800]} cles={[[0.9, 1.8, X1 - 60, 312], [2.7, 3.5, 1180, 520], [RET, RET + 0.45, 1220, 800]]} clics={[1.95]} k={0.9} />
  </Plan>;
};

/* 7 · Coordonnées bancaires : l'ancien compte, le nouveau, un appel, puis vous confirmez. */
const Coordonnees: React.FC = () => {
  const d = useL(), e = useE(), a = e(1.7, 0.4), v = e(3.35, 0.55), m = e(3.5, 0.75, E.voyage), w = W / 2 - 18;
  return <Plan zoom={[{ de: 0.4, a: 1.25, vers: PRES }]}><Fenetre ici={3} titre="Aciers du Plateau" />
    <Tx x={X0} y={196} t={30} c={C.gris}>{d("Ce fournisseur demande à changer de compte bancaire.", "This supplier asks to change bank account.")}</Tx>
    <Boite x={X0} y={246} w={w} h={216} r={26} fond={C.creux} o={1 - m} /><Tx x={X0 + 36} y={300} t={28} c={C.gris} o={1 - m}>{d("Compte connu", "Known account")}</Tx><Tx x={X0 + 36} y={384} t={48} g={500} c={C.pale} o={1 - m} ch={-0.02}>FR76 •••• 4021</Tx>
    <Boite x={mix(X0 + w + 36, X0, m)} y={246} w={mix(w, W, m)} h={216} r={26} ombre={`inset 0 0 0 3px ${melange("#e8e8e3", C.encre, v)}, ${OMBRE_FEUILLE}`}>
      <Tx x={36} y={54} t={28} c={C.gris}><Passe u={v} de={d("Compte demandé", "Requested account")} vers={d("Nouveau compte", "New account")} /></Tx><Tx x={36} y={138} t={48} g={500} ch={-0.02}>FR76 •••• 7719</Tx></Boite>
    <Coche x={X1 - 60} y={354} t={56} u={m} />
    <Case x={X0 + 22} y={560} t={44} u={a} /><Tx x={X0 + 66} y={560} t={38} g={500}>{d("J'ai appelé le fournisseur pour vérifier.", "I called the supplier to check.")}</Tx>
    <Bouton x={X0} y={690} h={96} de={d("Confirmer le nouveau compte", "Confirm the new account")} vers={d("Confirmé par vous", "Confirmed by you")} u={v} coche actif={Math.max(a, v)} appui={3.3} />
    <Souris de={[1260, 800]} cles={[[0.95, 1.6, X0 + 24, 572], [2.45, 3.15, X0 + 300, 704], [3.7, 4.3, X0 + 700, 740], [RET, RET + 0.45, 1260, 800]]} clics={[1.68, 3.3]} />
  </Plan>;
};

/* 8 · Rapprocher la banque : chaque ligne du relevé retrouve sa pièce. */
const Banque: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), w = 484, wd = 420, xg = X0 + w, xd = X1 - wd, rang = [2, 0, 1];
  const g: [string, number][] = [["Serres du Vallon", 2090], ["Fournitures du Canal", -248.4], ["Atelier des Tilleuls", 720], [d("Paiement carte", "Card payment"), -86.2]], dr = ["F-2291", "FAC-0404", "FAC-0398"], de = ["Fournitures du Canal", "Atelier des Tilleuls", "Serres du Vallon"], Y = (i: number) => 306 + i * 128;
  const u = rang.map((_, i) => e(2.05 + i * 0.42, 0.6, E.milieu)), fin = e(3.7, 0.5);
  return <Plan zoom={[{ de: 0.4, a: 1.2, vers: PRES }]}><Fenetre ici={4} titre={d("Banque de décembre", "December bank")} />
    <Bouton x={X1} y={FY + 74} a="d" h={72} de={d("Rapprocher", "Match")} vers={d("3 rapprochées", "3 matched")} u={fin} coche appui={1.8} />
    <Tx x={X0} y={216} t={28} c={C.gris}>{d("Votre relevé", "Your statement")}</Tx><Tx x={xd} y={216} t={28} c={C.gris}>{d("Vos factures", "Your invoices")}</Tx>
    <svg width={L} height={H} style={{ position: "absolute", left: 0, top: 0 }}>{rang.map((k, i) => <path key={k} d={`M${xg} ${Y(i)} C${xg + 96} ${Y(i)} ${xd - 96} ${Y(k)} ${xd} ${Y(k)}`} fill="none" stroke={C.accent} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${u[i]} 2`} opacity={u[i] > 0 ? 1 : 0} />)}</svg>
    {g.map(([n, m], i) => { const q = i < 3 ? u[i] : 0; return <React.Fragment key={n}><Boite x={X0} y={Y(i) - 52} w={w} h={104} r={22} fond={i === 3 ? C.creux : "#fff"} ombre={i === 3 ? undefined : `inset 0 0 0 2px ${melange("#e8e8e3", C.encre, q * 0.85)}`} /><Tx x={X0 + 26} y={Y(i)} t={29} g={500} ch={-0.035}>{n}</Tx><Tx x={X0 + w - 24} y={Y(i)} t={29} a="d" ch={-0.035} c={C.gris}>{eu(m)}</Tx></React.Fragment>; })}
    {de.map((n, k) => { const q = u[rang.indexOf(k)]; return <React.Fragment key={n}><Boite x={xd} y={Y(k) - 52} w={wd} h={104} r={22} ombre={`inset 0 0 0 2px ${melange("#e8e8e3", C.encre, borne((q - 0.7) * 3) * 0.85)}`} /><Tx x={xd + 26} y={Y(k)} t={29} g={500} ch={-0.035}>{n}</Tx><Tx x={X1 - 24} y={Y(k)} t={29} a="d" c={C.gris}>{dr[k]}</Tx></React.Fragment>; })}
    <Tx x={X0 + w + 36} y={Y(3)} t={30} c={C.accent} o={fin}>{d("À vérifier avec vous", "To check with you")}</Tx>
    <Souris de={[1180, 800]} cles={[[0.95, 1.65, X1 - 110, FY + 88], [2.4, 3.2, 1230, 730], [RET, RET + 0.45, 1180, 800]]} clics={[1.8]} />
  </Plan>;
};

/* 9 · Facture fournisseur : la pièce à gauche, la comparaison à droite. */
const Fournisseur: React.FC = () => {
  const d = useL(), e = useE(), t = useT(), eu = useEuro(), v = e(3.5, 0.55), Y = (i: number) => 340 + i * 96, lignes: [string, string][] = [[d("Fournisseur", "Supplier"), "Fournitures du Canal"], [d("Commande", "Order"), "CF-2291"], [d("Montant", "Amount"), eu(248.4)]], xf = X0, wf = 400, xc = X0 + wf + 60;
  const lu = pr(t, 1.2, 2.5, E.milieu) * (1 - pr(t, RET, RET + 0.4));
  return <Plan zoom={[{ de: 0.4, a: 1.25, vers: PRES }]}><Fenetre ici={3} titre={d("Facture reçue", "Invoice received")} />
    <Boite x={xf} y={200} w={wf} h={640} r={16} ombre={OMBRE_FEUILLE} style={{ overflow: "hidden" }}><Tx x={36} y={54} t={32} g={500}>{d("Facture", "Invoice")}</Tx><Tx x={wf - 36} y={54} t={26} a="d" c={C.gris}>F-2291</Tx>
      {[["Fournitures du Canal", 128], ["CF-2291", 224], [eu(248.4), 430]].map(([x, y], i) => { const q = e(1.3 + i * 0.42, 0.35); return <React.Fragment key={i}><Boite x={24} y={(y as number) - 28} w={mix(0, wf - 48, q)} h={56} r={12} fond="#fdeee6" /><Tx x={36} y={y as number} t={i === 2 ? 38 : 28} g={500}>{x}</Tx></React.Fragment>; })}
      {[284, 316, 348].map((y, i) => <Boite key={y} x={36} y={y} w={[300, 260, 320][i]} h={9} r={5} fond="#e8e8e3" />)}<Tx x={36} y={388} t={22} c={C.gris}>{d("Total à payer", "Total due")}</Tx>{[500, 532].map((y, i) => <Boite key={y} x={36} y={y} w={[220, 280][i]} h={9} r={5} fond="#efefeb" />)}</Boite>
    <Tx x={xc} y={232} t={30} c={C.gris}>{d("Comparée à votre commande", "Compared with your order")}</Tx>
    {lignes.map(([a, b], i) => { const q = e(1.45 + i * 0.42, 0.45); return <React.Fragment key={a}><Filet x={xc} y={Y(i) - 48} w={X1 - xc} /><Tx x={xc} y={Y(i)} t={30} c={C.gris}>{a}</Tx><Tx x={X1 - 52} y={Y(i)} t={32} g={500} a="d">{b}</Tx><Coche x={X1 - 16} y={Y(i)} t={32} u={q} /></React.Fragment>; })}<Filet x={xc} y={Y(2) + 48} w={X1 - xc} />
    <Tx x={xc} y={640} t={44} g={500} o={borne((lu - 0.9) * 10)}>{d("Aucun écart.", "No difference.")}</Tx>
    <Bouton x={xc} y={738} h={92} de={d("Valider la facture", "Approve the invoice")} vers={d("Validée par vous", "Approved by you")} u={v} coche appui={3.45} />
    <Souris de={[1330, 840]} cles={[[2.75, 3.3, xc + 220, 752], [3.9, 4.4, xc + 470, 742], [RET, RET + 0.45, 1330, 840]]} clics={[3.45]} />
  </Plan>;
};

/* 10 · Les relances du jour : on coche, on envoie. */
export const RELANCES: [string, string, number][] = [["Comptoir du Midi", "FAC-0412", 1840], ["Transports du Plateau", "FAC-0405", 3120], ["Menuiserie des Deux Rives", "FAC-0409", 960]];
const Relances: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), { exo } = useContext(Reel), v = e(3.45, 0.5), Y = (i: number) => 290 + i * 134, c = [1.25, 1.75, 2.25];
  return <Plan zoom={[{ de: 0.35, a: 1.1, vers: PRES }]}><Fenetre ici={2} titre={d("Relances du jour", "Today's reminders")} />
    {RELANCES.map(([n, f, m], i) => { const u = e(c[i] + 0.03, 0.3), q = e(3.6 + i * 0.12, 0.5); return <React.Fragment key={n}><Filet x={X0} y={Y(i) - 67} w={W} /><Boite x={X0 - 20} y={Y(i) - 57} w={W + 40} h={114} r={20} fond={melange("#ffffff", "#f3f5ff", u * (1 - q))} /><Case x={X0 + 24} y={Y(i)} t={46} u={u} /><Tx x={X0 + 74} y={Y(i) - 18} t={38} g={500}>{n}</Tx><Tx x={X0 + 74} y={Y(i) + 26} t={26} c={C.gris}>{f}</Tx><Tx x={X0 + 740} y={Y(i)} t={38} a="d" ch={-0.035}>{eu(m)}</Tx><Tx x={X1} y={Y(i)} t={32} g={500} a="d"><Passe a="d" u={q} de={d("Prête", "Ready")} vers={exo ? d("En attente", "On hold") : d("Partie", "Sent")} ca={C.gris} cb={exo ? C.encre : C.accent} /></Tx></React.Fragment>; })}<Filet x={X0} y={Y(2) + 67} w={W} />
    <Bouton x={X0} y={728} h={96} de={d("Envoyer les relances", "Send the reminders")} vers={exo ? d("Exercice réussi", "Exercise passed") : d("3 relances parties", "3 reminders sent")} u={v} coche appui={3.4} actif={Math.max(e(1.28, 0.3), v)} />
    <Souris de={[1240, 800]} cles={[[0.6, 1.15, X0 + 26, Y(0) + 10], [1.36, 1.66, X0 + 26, Y(1) + 10], [1.86, 2.16, X0 + 26, Y(2) + 10], [2.6, 3.2, X0 + 270, 752], [3.9, 4.5, 1120, 730], [RET, RET + 0.45, 1240, 800]]} clics={[...c, 3.4]} />
  </Plan>;
};

/* 11 · La TVA : une barre dont on retire la part déjà payée. */
const Tva: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), k = e(1.3, 0.9, E.milieu), v = e(3.5, 0.5), part = 3180 / 8420;
  return <Plan zoom={[{ de: 0.4, a: 1.2, vers: PRES }]}><Fenetre ici={5} titre={d("TVA de novembre", "November VAT")} />
    <Tx x={X0} y={216} t={30} c={C.gris}>{d("TVA de vos ventes", "VAT on your sales")}</Tx><Tx x={X0 - 3} y={284} t={72} ch={-0.05}>{eu(8420, 0)}</Tx>
    <div style={{ opacity: borne(k * 1.6) }}><Tx x={X1} y={216} t={30} c={C.gris} a="d">{d("déjà payée à vos fournisseurs", "already paid to your suppliers")}</Tx><Tx x={X1} y={284} t={72} ch={-0.05} a="d">{eu(-3180, 0)}</Tx></div>
    <Boite x={X0} y={356} w={W} h={92} r={24} fond="#e9e9e4" /><Boite x={X0} y={356} w={mix(W, W * (1 - part) - 8, k)} h={92} r={24} fond={melange(C.encre, C.accent, e(2.3, 0.4))} />
    {(() => { const r = e(2.3, 0.6); return <div style={{ position: "absolute", top: (1 - r) * 40, opacity: borne(r * 1.5) }}><Tx x={X0} y={530} t={34} c={C.gris}>{d("Reste à payer", "Left to pay")}</Tx><Tx x={X0 - 5} y={620} t={128} ch={-0.06}>{eu(5240, 0)}</Tx></div>; })()}
    <Bouton x={X1} y={630} a="d" h={96} de={d("Préparer la déclaration", "Prepare the return")} vers={d("Prête à valider", "Ready to approve")} u={v} coche appui={3.45} />
    <Souris de={[1240, 800]} cles={[[2.7, 3.3, X1 - 200, 646], [3.9, 4.5, 980, 716], [RET, RET + 0.45, 1240, 800]]} clics={[3.45]} />
  </Plan>;
};

/* 12 · Préparer un devis : les lignes s'écrivent, le total suit. */
const Devis: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), v = e(4.1, 0.5), b = e(2.05, 0.4), Y = (i: number) => 330 + i * 104;
  return <Plan zoom={[{ de: 0.35, a: 1.1, vers: PRES }]}><Fenetre ici={2} titre={d("Devis D-2026-0341", "Quote D-2026-0341")} />
    <Tx x={X0} y={196} t={30} c={C.gris}>Menuiserie des Deux Rives</Tx><Tx x={X0} y={252} t={26} c={C.pale}>{d("Article", "Item")}</Tx><Tx x={X0 + 600} y={252} t={26} c={C.pale}>{d("Quantité", "Quantity")}</Tx><Tx x={X1} y={252} t={26} c={C.pale} a="d">{d("Prix HT", "Price excl. VAT")}</Tx>
    <Filet x={X0} y={Y(0) - 52} w={W} /><Tx x={X0} y={Y(0)} t={40} g={500}>{d("Raccords laiton", "Brass fittings")}</Tx><Tx x={X0 + 600} y={Y(0)} t={36} c={C.gris}>40</Tx><Tx x={X1} y={Y(0)} t={40} a="d" ch={-0.035}>{eu(980)}</Tx><Filet x={X0} y={Y(1) - 52} w={W} />
    <Boite x={X0 - 22} y={Y(1) - 44} w={W + 44} h={88} r={18} ombre={`inset 0 0 0 3px ${C.bleu}`} o={e(0.95, 0.15) * (1 - e(2.75, 0.3))} />
    <Tx x={X0} y={Y(1)} t={40} g={500}><Frappe txt={d("Vannes", "Valves")} de={1.05} vit={0.075} trait={[0.95, 1.6]} /></Tx><Tx x={X0} y={Y(1)} t={40} c={C.pale} o={1 - e(1.0, 0.1)}>{d("Ajouter un article", "Add an item")}</Tx><Tx x={X0 + 600} y={Y(1)} t={36} c={C.gris}><Frappe txt="12" de={1.7} vit={0.1} trait={[1.62, 2.1]} /></Tx><Tx x={X1} y={Y(1)} t={40} a="d" ch={-0.035} o={b}>{eu(453.05)}</Tx><Filet x={X0} y={Y(2) - 52} w={W} />
    <Tx x={X0} y={612} t={34} c={C.gris}>{d("Total hors taxes", "Total excl. VAT")}</Tx><Tx x={X1} y={612} t={92} a="d" ch={-0.055}><Roule de={eu(980)} vers={eu(1433.05)} t0={2.3} /></Tx>
    <Bouton x={X1} y={736} a="d" h={92} de={d("Envoyer à votre client", "Send to your customer")} vers={d("Prêt à envoyer", "Ready to send")} u={v} coche appui={4.05} />
    <Souris de={[1240, 820]} cles={[[0.4, 0.85, X0 + 260, Y(1) + 12], [1.1, 1.6, X0 + 720, Y(1) + 80], [3.2, 3.85, X1 - 230, 750], [4.4, 4.9, X1 - 520, 730], [RET, RET + 0.45, 1240, 820]]} clics={[0.92, 4.05]} />
  </Plan>;
};

/* 13 · Situation de chantier : on tire l'avancement, la facture du mois suit. */
const Situation: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), q = e(1.5, 1.0, E.milieu), v = e(4.0, 0.5), Y = (i: number) => 252 + i * 98, xb = X0 + 260, wb = W - 390;
  const lots: [string, number, number][] = [[d("Dépose", "Removal"), 1, 1], [d("Réseaux", "Pipework"), 0.85, 0.85], [d("Pose", "Fitting"), 0.4, 0.62], [d("Finitions", "Finishing"), 0.1, 0.1]], pose = mix(0.4, 0.62, q);
  return <Plan zoom={[{ de: 0.35, a: 1.15, vers: PRES }]}><Fenetre ici={2} titre={d("Situation n° 3", "Progress bill no. 3")} />
    {lots.map(([n, a, b], i) => { const x = mix(a, b, i === 2 ? q : 0), ici = i === 2; return <React.Fragment key={n}><Tx x={X0} y={Y(i)} t={36} g={ici ? 500 : 400} c={ici ? C.encre : C.gris}>{n}</Tx><Boite x={xb} y={Y(i) - 13} w={wb} h={26} r={13} fond="#ecece8" /><Boite x={xb} y={Y(i) - 13} w={wb * x} h={26} r={13} fond={ici ? C.accent : "#c3c5bf"} />{ici ? <Boite x={xb + wb * x - 26} y={Y(i) - 26} w={52} h={52} r={26} ombre="0 0 0 2px rgba(30,24,40,.06), 0 8px 18px -6px rgba(40,24,48,.4)" /> : null}<Tx x={X1} y={Y(i)} t={36} g={ici ? 500 : 400} c={ici ? C.encre : C.gris} a="d" style={{ fontVariantNumeric: "tabular-nums" }}>{`${Math.round(x * 100)}${d(" %", "%")}`}</Tx></React.Fragment>; })}
    <Filet x={X0} y={614} w={W} /><Tx x={X0} y={668} t={32} c={C.gris}>{d("À facturer ce mois-ci", "To bill this month")}</Tx><Tx x={X0 - 3} y={734} t={88} ch={-0.055}>{eu(Math.round((8640 + (pose - 0.4) / 0.22 * 3960) / 10) * 10, 0)}</Tx>
    <Bouton x={X1} y={718} a="d" h={92} de={d("Établir la situation", "Issue the bill")} vers={d("Situation établie", "Bill issued")} u={v} coche appui={3.95} />
    <Souris de={[1240, 830]} cles={[[0.6, 1.35, xb + wb * 0.4 + 4, Y(2) + 8], [1.5, 2.5, xb + wb * 0.62 + 4, Y(2) + 8], [3.1, 3.75, X1 - 220, 732], [4.3, 4.8, X1 - 470, 700], [RET, RET + 0.45, 1240, 830]]} clics={[1.45, 3.95]} />
  </Plan>;
};

/* 14 · Répondre à un mail préparé : la réponse est là, vous ajoutez votre phrase. */
const Mail: React.FC = () => {
  const d = useL(), e = useE(), m = e(4.0, 0.7, E.voyage), y = mix(470, 412, m);
  return <Plan zoom={[{ de: 0.35, a: 1.1, vers: PRES }]}><Fenetre ici={1} titre="Garage du Lac" />
    <Boite x={X0} y={196} w={620} h={120} r={30} fond={C.creux} style={{ borderBottomLeftRadius: 8 }} /><Tx x={X0 + 38} y={256} t={42} g={500}>{d("Ma pompe est-elle arrivée ?", "Has my pump arrived?")}</Tx>
    <Tx x={mix(X0, X1, 0)} y={384} t={28} c={C.gris} o={1 - m}>{d("Réponse préparée par Omega", "Reply prepared by Omega")}</Tx>
    <Boite x={mix(X0, X1 - 760, m)} y={y - 52 + 0} w={mix(W, 760, m)} h={mix(230, 208, m)} r={30} fond={melange("#ffffff", "#121212", m)} ombre={`inset 0 0 0 3px ${melange(melange("#e8e8e3", C.bleu, 0).replace("rgb", "rgb") && "#e8e8e3", "#121212", m)}`} style={{ borderBottomRightRadius: mix(30, 8, m) }} />
    <Boite x={X0} y={y - 52} w={W} h={230} r={30} fond="transparent" ombre={`inset 0 0 0 3px ${C.bleu}`} o={e(1.5, 0.2) * (1 - e(3.9, 0.2))} />
    <Tx x={mix(X0 + 38, X1 - 722, m)} y={y + 14} t={42} g={500} c={melange(C.encre, "#ffffff", m)}>{d("Oui, elle est au comptoir.", "Yes, it is at the counter.")}</Tx>
    <Tx x={mix(X0 + 38, X1 - 722, m)} y={y + 84} t={42} g={500} c={melange(C.encre, "#ffffff", m)}><Frappe txt={d("Nous fermons à 18 h ce soir.", "We close at 6 pm tonight.")} de={1.75} vit={0.05} trait={[1.55, 3.7]} /></Tx>
    <div style={{ opacity: 1 - borne(m * 2.4) }}><Bouton x={X0} y={742} h={92} de={d("Envoyer la réponse", "Send the reply")} appui={3.85} /></div>
    {(() => { const q = e(4.5, 0.45); return <Tx x={X1} y={614} t={30} c={C.gris} a="d" o={q}>{d("Envoyée par vous", "Sent by you")}</Tx>; })()}<Coche x={X1 - mesure(d("Envoyée par vous", "Sent by you"), 30, 400) - 32} y={614} t={32} u={e(4.6, 0.4)} />
    <Souris de={[1240, 800]} cles={[[0.85, 1.4, X0 + 560, 566], [3.0, 3.6, X0 + 240, 756], [4.2, 4.8, X0 + 300, 700], [RET, RET + 0.45, 1240, 800]]} clics={[1.5, 3.85]} />
  </Plan>;
};

/* 15 · Lire les comptes : on se promène de mois en mois. */
const Comptes: React.FC = () => {
  const d = useL(), t = useT(), eu = useEuro(), v = [19.8, 22.9, 18.4, 25.3, 27.4, 22.2, 15.3, 13, 26.5, 31, 33.2, 35.512], noms = d("Jan Fév Mar Avr Mai Juin Juil Août Sep Oct Nov Déc", "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec").split(" "), longs = d("Mai Octobre Décembre", "May October December").split(" "), choix = [4, 9, 11], inst = [1.15, 2.35, 3.45], pas = W / 12, lb = pas - 22, base = 736;
  const k = inst.map((a, i) => pr(t, a, a + 0.45) * (1 - (inst[i + 1] ? pr(t, inst[i + 1], inst[i + 1] + 0.4) : 0)) * (1 - pr(t, RET, RET + 0.4, E.milieu)));
  return <Plan zoom={[{ de: 0.35, a: 1.1, vers: PRES }]}><Fenetre ici={5} titre={d("Comptes de 2026", "2026 accounts")} />
    <Tx x={X0} y={212} t={30} c={C.gris} o={1 - k[0] - k[1] - k[2]}>{d("Chiffre d'affaires, mois par mois", "Revenue, month by month")}</Tx>
    {choix.map((c, i) => k[i] > 0 ? <div key={c} style={{ position: "absolute", top: 0 }}><div style={{ position: "absolute", left: X0 - 4, top: 176, height: 136, width: 900, overflow: "hidden" }}><div style={{ position: "absolute", top: (pr(t, inst[i], inst[i] + 0.45) - 1) * -136 - (inst[i + 1] ? pr(t, inst[i + 1], inst[i + 1] + 0.4) * 136 : 0) + (t > RET ? 0 : 0), opacity: t > RET ? k[i] : 1 }}><Tx x={4} y={36} t={30} c={C.gris}>{longs[i]}</Tx><Tx x={0} y={94} t={78} ch={-0.05}>{eu(v[c] * 1000, 0)}</Tx></div></div></div> : null)}
    <Filet x={X0} y={base} w={W} />
    {v.map((x, i) => { const j = choix.indexOf(i), q = j >= 0 ? k[j] : 0, h = x * 10.2; return <React.Fragment key={i}><Boite x={X0 + i * pas + 11} y={base - h} w={lb} h={h} r={0} fond={melange("#e3e4df", C.accent, q)} style={{ borderRadius: "14px 14px 0 0" }} /><Tx x={X0 + i * pas + pas / 2} y={774} t={25} a="c" c={melange("#9a9c96", C.encre, q)} g={q > 0.5 ? 500 : 400}>{noms[i]}</Tx></React.Fragment>; })}
    <Souris de={[X0 + 160, 560]} cles={[[0.6, 1.2, X0 + 4.5 * pas, base - 180], [1.8, 2.4, X0 + 9.5 * pas, base - 230], [2.95, 3.5, X0 + 11.5 * pas, base - 270], [RET, RET + 0.45, X0 + 160, 560]]} clics={[]} />
  </Plan>;
};

/* 16 · Les écritures d'inventaire : trois écritures, un équilibre. */
const Inventaire: React.FC = () => {
  const d = useL(), e = useE(), eu = useEuro(), Y = (i: number) => 308 + i * 106, v = e(3.5, 0.5), lignes: [string, number][] = [[d("Amortissements", "Depreciation"), 1250], [d("Charges constatées d'avance", "Prepaid expenses"), 640], [d("Factures à recevoir", "Accrued invoices"), 980]], c1 = X0 + 800, tot = e(2.75, 0.5);
  return <Plan zoom={[{ de: 0.35, a: 1.1, vers: PRES }]}><Fenetre ici={5} titre={d("Clôture de 2026", "2026 year-end")} />
    <Tx x={X0} y={222} t={28} c={C.gris}>{d("Écriture", "Entry")}</Tx><Tx x={c1} y={222} t={28} c={C.gris} a="d">{d("Débit", "Debit")}</Tx><Tx x={X1} y={222} t={28} c={C.gris} a="d">{d("Crédit", "Credit")}</Tx>
    {lignes.map(([n, m], i) => { const u = e(1.15 + i * 0.5, 0.5), w = e(1.35 + i * 0.5, 0.5); return <React.Fragment key={n}><Filet x={X0} y={Y(i) - 55} w={W} /><Tx x={X0} y={Y(i)} t={37} g={500} ch={-0.035}>{n}</Tx><Tx x={c1} y={Y(i)} t={36} a="d" ch={-0.035}><Passe a="d" u={u} de="—" vers={eu(m)} ca={C.pale} /></Tx><Tx x={X1} y={Y(i)} t={36} a="d" ch={-0.035}><Passe a="d" u={w} de="—" vers={eu(m)} ca={C.pale} /></Tx></React.Fragment>; })}
    <Filet x={X0} y={Y(3) - 55} w={W} c={C.encre} />
    <Tx x={X0} y={Y(3)} t={37} g={500} ch={-0.035}><Passe u={tot} de={d("Total", "Total")} vers={d("Total, à l'équilibre", "Total, balanced")} /></Tx><Tx x={c1} y={Y(3)} t={42} g={500} a="d" ch={-0.04} o={tot}>{eu(2870)}</Tx><Tx x={X1} y={Y(3)} t={42} g={500} a="d" ch={-0.04} o={tot}>{eu(2870)}</Tx>
    <Bouton x={X0} y={744} h={92} de={d("Passer les écritures", "Post the entries")} vers={d("Écritures passées", "Entries posted")} u={v} coche appui={3.45} />
    <Souris de={[1240, 810]} cles={[[2.6, 3.25, X0 + 260, 758], [3.9, 4.5, 1080, 750], [RET, RET + 0.45, 1240, 810]]} clics={[3.45]} />
  </Plan>;
};

/* 17 · Exporter vers son logiciel : la période, un clic, le fichier part. */
const Exporter: React.FC = () => {
  const d = useL(), e = useE(), mois = d("Septembre Octobre Novembre Décembre", "September October November December").split(" "), s = mix(1, 2, e(1.2, 0.5)), pas = W / 4, s1 = e(2.65, 0.6), s2 = e(3.3, 0.9, E.voyage), xf = mix(X0 + 210, X1 - 210, s2), ar = e(4.05, 0.4);
  return <Plan zoom={[{ de: 0.35, a: 1.1, vers: PRES }]}><Fenetre ici={5} titre={d("Exporter les écritures", "Export the entries")} />
    <Boite x={X0} y={196} w={W} h={92} r={26} fond={C.creux} /><Boite x={X0 + 8 + s * (pas - 0) * (W - 16) / W} y={204} w={(W - 16) / 4} h={76} r={20} ombre={OMBRE_FEUILLE} />
    {mois.map((m, i) => <Tx key={m} x={X0 + 8 + (i + 0.5) * ((W - 16) / 4)} y={242} t={33} a="c" g={500} c={melange("#8b8e88", C.encre, 1 - Math.min(1, Math.abs(s - i)))}>{m}</Tx>)}
    <Filet x={X0} y={350} w={W} />
    <Boite x={X0} y={400} w={420} h={330} r={30} fond={C.creux} /><Tx x={X0 + 210} y={774} t={30} a="c" c={C.gris}>Omega</Tx><Symbole x={X0 + 210} y={565} t={110} c="#d4d6d0" />
    <Boite x={X1 - 420} y={400} w={420} h={330} r={30} fond="#fff" style={{ border: `3px dashed ${melange("#d3d5cf", C.accent, ar)}`, boxSizing: "border-box" }} /><Tx x={X1 - 210} y={774} t={30} a="c" c={C.gris}>{d("Le logiciel de l'expert-comptable", "The accountant's software")}</Tx>
    <Bouton x={934} y={565} a="c" h={84} de={d("Exporter", "Export")} vers={d("Exporté", "Exported")} u={ar} appui={2.6} />
    {s1 > 0 ? <Feuille x={xf} y={565 - Math.sin(Math.PI * s2) * 190} w={204} h={252} nom={d("Novembre", "November")} o={borne(s1 * 2)} k={mix(0.7, 1, s1)} tour={-6 * Math.sin(Math.PI * s2)} /> : null}
    <Coche x={X1 - 210} y={650} t={54} u={ar} />
    <Souris de={[1180, 330]} cles={[[0.6, 1.05, X0 + 8 + 2.5 * ((W - 16) / 4), 256], [1.8, 2.45, 950, 580], [2.85, 3.4, 960, 720], [RET, RET + 0.45, 1180, 330]]} clics={[1.15, 2.6]} />
  </Plan>;
};

/* 18 · Le bon d'intervention, sur le téléphone : on coche, le client signe. */
const Bon: React.FC = () => {
  const d = useL(), e = useE(), x = 560, w = 480, y = 58, l = [d("Pompe remplacée", "Pump replaced"), d("Essai fait", "Test done"), d("Photo ajoutée", "Photo added")], c = [1.15, 1.6, 2.05], s = e(2.75, 1.15, E.milieu), v = e(4.35, 0.5);
  return <Plan zoom={[{ de: 0.4, a: 1.2, vers: [800, 360, 960] }, { de: 2.25, a: 2.95, vers: [800, 660, 900] }]}>
    <Boite x={x - 12} y={y - 12} w={w + 24} h={1000} r={74} fond="#17151a" ombre="0 40px 90px -20px rgba(30,16,40,.5)" /><Boite x={x} y={y} w={w} h={980} r={62} /><Boite x={x + w / 2 - 62} y={y + 18} w={124} h={34} r={17} fond="#17151a" />
    <Tx x={x + 40} y={y + 104} t={26} c={C.gris}>{d("Bon d'intervention", "Job sheet")}</Tx><Tx x={x + 38} y={y + 154} t={46} g={500} ch={-0.04}>Garage du Lac</Tx>
    {l.map((n, i) => <React.Fragment key={n}><Filet x={x + 40} y={y + 206 + i * 86} w={w - 80} /><Case x={x + 62} y={y + 249 + i * 86} t={42} u={e(c[i], 0.3)} /><Tx x={x + 102} y={y + 249 + i * 86} t={33} g={500}>{n}</Tx></React.Fragment>)}
    <Filet x={x + 40} y={y + 464} w={w - 80} /><Tx x={x + 40} y={y + 504} t={26} c={C.gris}>{d("Signature du client", "Customer's signature")}</Tx><Boite x={x + 40} y={y + 534} w={w - 80} h={150} r={22} fond={C.creux} />
    <svg viewBox="0 0 400 150" style={{ position: "absolute", left: x + 40, top: y + 534, width: 400, height: 150, overflow: "visible" }}><path d="M58 96 C70 40 96 30 98 58 C100 92 70 108 66 88 C62 66 112 52 124 74 C130 88 118 98 126 98 C138 98 142 66 152 68 C160 70 146 98 158 98 C172 98 176 40 190 38 C200 38 176 98 192 98 C208 98 210 70 222 70 C232 70 220 98 234 98 C252 98 258 62 276 64 C290 66 272 98 292 96 C316 94 326 78 346 70" fill="none" stroke={C.encre} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${s} 2`} opacity={s > 0 ? 1 : 0} /></svg>
    <Bouton x={800} y={y + 750} a="c" h={78} de={d("Terminer l'intervention", "Finish the job")} vers={d("Bon envoyé au bureau", "Sheet sent to the office")} u={v} coche appui={4.3} />
    {[...c, 4.3].map((k, i) => { const q = i < 3 ? [x + 62, y + 249 + i * 86] : [860, y + 752]; return <Doigt key={k} t0={k} x={q[0]} y={q[1]} />; })}
  </Plan>;
};
/** Le doigt : un rond clair qui se pose et s'efface. */
const Doigt: React.FC<{ t0: number; x: number; y: number }> = ({ t0, x, y }) => { const t = useT(), a = pr(t, t0 - 0.2, t0), b = pr(t, t0 + 0.05, t0 + 0.4); return a <= 0 || b >= 1 ? null : <Boite x={x - 34} y={y - 34} w={68} h={68} r={34} fond="rgba(30,24,40,.16)" o={a * (1 - b)} style={{ transform: `scale(${mix(1.3, 0.9, a) + b * 0.3})` }} />; };

export { Feuille };
export const GESTES: Record<string, React.FC> = { connexion: Connexion, importer: Importer, inviter: Inviter, paiement: Paiement, decider: Decider, acces: Acces, coordonnees: Coordonnees, banque: Banque, fournisseur: Fournisseur, relances: Relances, tva: Tva, devis: Devis, situation: Situation, mail: Mail, comptes: Comptes, inventaire: Inventaire, exporter: Exporter, bon: Bon };
export { A, POLICE };
