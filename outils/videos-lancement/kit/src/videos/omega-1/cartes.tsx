import React from "react";
import { ArrowRight, Bell, BookOpen, Check, FileText, Files, Inbox, Landmark, Mail, MessageSquare, Package, PenLine, Receipt, Users, Warehouse } from "lucide-react";
import { CARTE, CHIFFRE } from "../../kit/theme";
import { borne, Cascade, E, flou, lin, mix, pr, Roule, suit, useT } from "./commun";

/* Le contenu des cartes de démonstration. Chaque carte est dessinée à sa taille finale, puis mise à l'échelle avec son cadre. */
export const ROUGE_CARTE = "#c81e3e", GRIS = "#6d6d73", VERT = "#0f8a5a";
const N: React.CSSProperties = { position: "absolute", whiteSpace: "nowrap", fontFamily: CARTE };
export const Txt: React.FC<{ x: number; y: number; t: number; g?: number; c?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, t, g = 400, c = "#17171a", children, style }) => <div style={{ ...N, left: x, top: y - t * 0.7, fontSize: t, lineHeight: `${t * 1.4}px`, fontWeight: g, color: c, ...style }}>{children}</div>;

/* ---------- Ventes (860 × 562) ---------- */
export const VW = 860, VH = 562;
/** Six derniers mois publiés dans la démonstration, en milliers d'euros. */
const MOIS: [string, number][] = [["Juin", 96], ["Juil.", 103.5], ["Août", 70.5], ["Sept.", 112.5], ["Oct.", 121.5], ["Nov.", 128.4]];
const GX = (k: number) => 126 + (k * 666) / 5, GY = (v: number) => 236 + ((140 - v) * 236) / 80;
const COURBE = MOIS.map(([, v], k) => [GX(k), GY(v)]);
/** Ordonnée de la courbe des ventes à l'abscisse x (repère de la carte). */
export const surCourbe = (x: number) => suit(x, COURBE)[0];
export const POINT_FIN = COURBE[5];
const trace = (fin: number) => { const p: string[] = []; for (let x = GX(0); x <= fin; x += 6) p.push(`${x.toFixed(1)} ${surCourbe(x).toFixed(1)}`); p.push(`${fin.toFixed(1)} ${surCourbe(fin).toFixed(1)}`); return p; };
/** u : 0 → 1, le compteur et la courbe se déroulent. */
export const CarteVentes: React.FC<{ v: (t: number) => number; fin?: number; children?: React.ReactNode; o?: number }> = ({ v, fin = 1, children, o = 1 }) => { const t = useT(), x = mix(GX(0), GX(5), fin), p = trace(x);
  return (<div style={{ position: "absolute", left: 0, top: 0, width: VW, height: VH, background: "#fff", opacity: o }}>
    <Txt x={39} y={56} t={50} g={600}>Ventes du mois</Txt>
    <div style={{ ...N, left: 41, top: 127, display: "flex", alignItems: "center", fontFamily: CHIFFRE, fontWeight: 700, fontSize: 53, height: 70, color: "#17171a", letterSpacing: "-0.02em" }}>
      <Roule v={(k) => Math.floor(v(k) / 1000)} n={3} taille={53} police={CHIFFRE} graisse={700} pas={0.585} /><span style={{ width: 14 }} /><Roule v={(k) => Math.floor(v(k)) % 1000} n={3} zeros taille={53} police={CHIFFRE} graisse={700} pas={0.585} /><span style={{ marginLeft: 14 }}>€</span></div>
    <div style={{ ...N, left: 298, top: 146, display: "flex", gap: 6, alignItems: "center", fontSize: 26, fontWeight: 600, color: VERT, lineHeight: "36px" }}><FileText size={23} strokeWidth={2.4} />42 factures</div>
    <div style={{ position: "absolute", left: 476, top: 128, width: 345, height: 68, borderRadius: 40, background: "#ededf0", display: "flex", alignItems: "center", fontFamily: CARTE, fontSize: 27, fontWeight: 500, color: "#66666c" }}>{["1 mois", "6 mois", "1 an"].map((m, i) => <span key={m} style={{ flex: i === 2 ? 0.86 : 1, margin: i === 1 ? 0 : undefined, height: 56, lineHeight: "56px", borderRadius: 30, textAlign: "center", background: i === 1 ? "#fff" : undefined, color: i === 1 ? "#17171a" : undefined, fontWeight: i === 1 ? 600 : 500, boxShadow: i === 1 ? "0 2px 7px rgba(0,0,0,.10)" : undefined }}>{m}</span>)}</div>
    {[140, 120, 100, 80, 60].map((k) => <Txt key={k} x={30} y={GY(k)} t={21} c={GRIS} style={{ width: 80, textAlign: "right" }}>{k} k€</Txt>)}
    <svg width={VW} height={VH} style={{ position: "absolute", left: 0, top: 0 }}><defs><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0476a" stopOpacity=".34" /><stop offset="1" stopColor="#f0476a" stopOpacity=".02" /></linearGradient></defs>
      <line x1={GX(0)} x2={GX(5) + 4} y1={GY(60)} y2={GY(60)} stroke="#e1e1e5" strokeWidth="2.5" />
      <path d={`M${GX(0)} ${GY(60)} L${p.join(" L")} L${x} ${GY(60)} Z`} fill="url(#gv)" /><path d={`M${p.join(" L")}`} fill="none" stroke={ROUGE_CARTE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>
    {MOIS.map(([m], k) => <Txt key={m} x={GX(k) - 50 - (k === 5 ? 14 : k === 0 ? -14 : 0)} y={516} t={21} c={GRIS} style={{ width: 100, textAlign: "center" }}>{m}</Txt>)}
    {t >= 0 ? children : null}
  </div>); };

/* ---------- Stock (739 × 800, repère du liseré) ---------- */
const Carre: React.FC<{ x: number; y: number; children: React.ReactNode; c?: string; f?: string }> = ({ x, y, children, c = "#55555b", f = "#f3f3f5" }) => <div style={{ position: "absolute", left: x, top: y - 21, width: 43, height: 43, borderRadius: 11, background: f, boxShadow: "inset 0 0 0 1.5px #e4e4e8", display: "grid", placeItems: "center", color: c }}>{children}</div>;
const Art: React.FC<{ x: number; y: number; ico: React.ReactNode; nom: string; val?: string; de: number; k: number; w?: number }> = ({ x, y, ico, nom, val, de, k, w }) => (<Cascade de={de} k={k}><Carre x={x} y={y}>{ico}</Carre><Txt x={x + 58} y={y} t={29} g={500}>{nom}</Txt>{val ? <Txt x={x + (w ?? 262)} y={y} t={29} g={600} style={{ fontFamily: CHIFFRE, fontSize: 27 }}>{val}</Txt> : null}</Cascade>);
const Sect: React.FC<{ y: number; de: number; k: number; children: React.ReactNode }> = ({ y, de, k, children }) => <Cascade de={de} k={k}><Txt x={51} y={y} t={22} g={600} c="#6b6b70" style={{ letterSpacing: "0.01em" }}>{children}</Txt></Cascade>;
export const SW = 739;
export const CarteStock: React.FC<{ de: number; marque: number[] | null }> = ({ de, marque }) => { const i = 24, s = { size: i, strokeWidth: 2 }; return (<>
  {marque ? <div style={{ position: "absolute", left: 36, top: marque[0] - 34, width: marque[2], height: 68, borderRadius: 15, background: "#fdecee", boxShadow: "inset 0 0 0 1.5px #f8c5cb", opacity: marque[1] }} /> : null}
  <Cascade de={de} k={0}><Txt x={51} y={66} t={41} g={600}>Stock</Txt></Cascade>
  <Sect y={136} de={de} k={1.4}>CARTOUCHE D’ENCRE NOIRE</Sect>
  <Art x={51} y={211} ico={<Warehouse {...s} />} nom="Dépôt nord" val="8" de={de} k={3} w={226} /><Art x={383} y={211} ico={<Warehouse {...s} />} nom="Dépôt sud" val="4" de={de} k={3.6} w={218} />
  <Art x={51} y={288} ico={<Package {...s} />} nom="En stock" val="12" de={de} k={4.4} w={192} />
  <Sect y={394} de={de} k={5.4}>SEUIL</Sect>
  <Art x={51} y={464} ico={<Bell {...s} />} nom="Alerte sous 40 cartouches" de={de} k={6.2} />
  <Sect y={571} de={de} k={7.2}>COMMANDE PRÉPARÉE</Sect>
  <Art x={51} y={645} ico={<Package {...s} />} nom="Cartouches" val="200" de={de} k={8} w={223} /><Art x={383} y={645} ico={<FileText {...s} />} nom="Ramettes" val="10" de={de} k={8.6} w={201} />
  <Art x={51} y={722} ico={<BookOpen {...s} />} nom="Classeurs" val="150" de={de} k={9.4} w={201} />
</>); };

/* ---------- Onglets communs aux trois cartes suivantes ---------- */
const Onglets: React.FC<{ x: number; y: number; pas: number; ico: React.ReactNode[]; actif: number; yl: number }> = ({ x, y, pas, ico, actif, yl }) => (<>
  {ico.map((n, k) => <div key={k} style={{ position: "absolute", left: x + k * pas, width: pas, top: y - 25, height: 50, display: "grid", placeItems: "center", color: Math.abs(actif - k) < 0.5 ? "#17171a" : "#a6a7af" }}>{n}</div>)}
  <div style={{ position: "absolute", left: x, width: pas * ico.length, top: yl, height: 2, background: "#e3e3e7" }} /><div style={{ position: "absolute", left: x + actif * pas, width: pas, top: yl - 2, height: 5, borderRadius: 3, background: ROUGE_CARTE }} /></>);
const Bouton: React.FC<{ x: number; y: number; w: number; h: number; t: number; children: React.ReactNode }> = ({ x, y, w, h, t, children }) => <div style={{ position: "absolute", left: x, top: y - h / 2, width: w, height: h, borderRadius: h, background: "#fafafb", boxShadow: "inset 0 0 0 1.5px #e2e2e6, 0 2px 5px rgba(0,0,0,.04)", display: "flex", alignItems: "center", justifyContent: "center", gap: t * 0.28, fontFamily: CARTE, fontWeight: 500, fontSize: t, color: "#2a2a2e", whiteSpace: "nowrap" }}>{children}<ArrowRight size={t * 0.86} strokeWidth={2.2} /></div>;

/* ---------- Banque (730 × 666) ---------- */
const RELEVE: [string, string, string, number][] = [["VIR BERTIN ET CIE", "+ 1 240,00 €", "Facture F-2048", 1], ["VIR ROUX CONSEIL", "+ 3 860,40 €", "Facture F-2049", 1], ["VIR LEMAIRE SAS", "+ 684,00 €", "Facture F-2044", 0]];
export const BW = 730;
export const CarteBanque: React.FC<{ de: number }> = ({ de }) => { const t = useT(); return (<>
  <Cascade de={de} k={0}><Txt x={51} y={62} t={41} g={600}>Banque</Txt></Cascade>
  <Cascade de={de} k={1.2}><Onglets x={43} y={153} pas={214} yl={205} actif={0} ico={[<Landmark key={0} size={36} />, <Receipt key={1} size={36} />, <Files key={2} size={36} />]} /></Cascade>
  <Cascade de={de} k={2.6}><Txt x={51} y={262} t={28} g={600}>Relevé de novembre</Txt><Bouton x={527} y={262} w={150} h={54} t={24}>Tout voir</Bouton></Cascade>
  {RELEVE.map(([n, m, p, ok], k) => { const y = 356 + k * 104, u = pr(t, de + 0.42 + k * 0.13, de + 0.62 + k * 0.13, lin), c = pr(t, de + 0.5 + k * 0.13, de + 0.8 + k * 0.13, E.arrivee); return (<Cascade key={n} de={de} k={4 + k * 1.2} dy={22}>
    <div style={{ position: "absolute", left: 51, top: y - 33, width: 66, height: 66, borderRadius: 40, background: ok ? "#e6f4ec" : "#fdecee", display: "grid", placeItems: "center", color: ok ? VERT : ROUGE_CARTE, transform: `scale(${mix(0.75, 1, c)})`, opacity: mix(0.35, 1, c) }}>{ok ? <Check size={34} strokeWidth={3} /> : <PenLine size={29} strokeWidth={2.2} />}</div>
    <Txt x={138} y={y - 17} t={29} g={600} style={{ opacity: mix(0.4, 1, u) }}>{n}</Txt><Txt x={138} y={y + 20} t={25} c={GRIS} style={{ opacity: mix(0.5, 1, u) }}>{p}</Txt>
    <Txt x={430} y={y - 17} t={26} g={500} style={{ width: 247, textAlign: "right", opacity: mix(0.4, 1, u) }}>{m}</Txt><Txt x={430} y={y + 20} t={23} g={500} c={ok ? VERT : ROUGE_CARTE} style={{ width: 247, textAlign: "right", opacity: c }}>{ok ? "Rapprochée" : "À confirmer"}</Txt>
    {k < 2 ? <div style={{ position: "absolute", left: 138, right: 53, top: y + 51, height: 2, background: "#ededf0" }} /> : null}</Cascade>); })}
</>); };

/* ---------- Mails (575 × 807) et documents (575 × 821) ---------- */
const Compteur: React.FC<{ x: number; v: (t: number) => number; n: number; l: [string, string] }> = ({ x, v, n, l }) => (<div style={{ position: "absolute", left: x, top: 196, width: 160, height: 134, borderRadius: 18, background: "linear-gradient(160deg,#fbfbfc,#f1f1f6)", boxShadow: "inset 0 0 0 1.5px #e8e8ee" }}><div style={{ position: "absolute", left: 20, top: 16 }}><Roule v={v} n={n} taille={36} police={CHIFFRE} graisse={700} pas={0.6} /></div><Txt x={20} y={76} t={22} c="#4d4d53">{l[0]}</Txt><Txt x={20} y={102} t={22} c="#4d4d53">{l[1]}</Txt></div>);
export const MW = 575;
export const CarteMails: React.FC<{ de: number; onglet: number }> = ({ de, onglet }) => { const m = (a: number, k: number) => (t: number) => a * pr(t, de + 0.15 + k * 0.08, de + 0.65 + k * 0.08, E.arrivee); return (<>
  <Txt x={43} y={51} t={34} g={600}>Mails et demandes</Txt>
  <Onglets x={36} y={124} pas={168} yl={163} actif={onglet} ico={[<Files key={0} size={30} />, <MessageSquare key={1} size={30} />, <Mail key={2} size={30} />]} />
  <Cascade de={de} k={0}><Compteur x={36} v={m(3, 0)} n={1} l={["Demandes", "reçues"]} /><Compteur x={208} v={m(3, 1)} n={1} l={["Réponses", "rédigées"]} /><Compteur x={379} v={m(12, 2)} n={2} l={["Factures", "lues"]} /></Cascade>
  <Cascade de={de} k={2.4}><Txt x={43} y={381} t={26} g={600}>Réponse prête</Txt><Bouton x={420} y={381} w={119} h={43} t={21}>Relire</Bouton></Cascade>
  <Cascade de={de} k={4} dy={30}><div style={{ position: "absolute", left: 36, top: 426, width: 422, height: 420, borderRadius: 20, boxShadow: "inset 0 0 0 1.5px #e6e6ea" }} /><Txt x={59} y={460} t={22} c="#55555b">Demande de devis · hier, 21 h 04</Txt>
    {["Bonjour, voici notre", "proposition pour vos", "40 prises."].map((l, k) => <Txt key={l} x={59} y={496 + k * 33} t={27} g={600}>{l}</Txt>)}
    {["Les prises sont disponibles", "au dépôt nord. Le devis est", "joint à ce message."].map((l, k) => <Txt key={l} x={59} y={604 + k * 30} t={22} c={GRIS}>{l}</Txt>)}
    <div style={{ position: "absolute", left: 59, top: 706, width: 168, height: 46, borderRadius: 12, background: "#f3f3f6", display: "flex", alignItems: "center", gap: 9, paddingLeft: 13, boxSizing: "border-box", fontFamily: CARTE, fontSize: 21, fontWeight: 500, color: "#2a2a2e" }}><FileText size={22} />Devis joint</div></Cascade>
  <Cascade de={de} k={5} dy={30}><div style={{ position: "absolute", left: 478, top: 426, width: 422, height: 420, borderRadius: 20, boxShadow: "inset 0 0 0 1.5px #e6e6ea" }} /><Txt x={501} y={460} t={22} c="#55555b">Livraison</Txt><Txt x={501} y={496} t={27} g={600}>Votre</Txt><Txt x={501} y={529} t={27} g={600}>commande</Txt></Cascade>
</>); };
export const CarteDocs: React.FC<{ de: number }> = ({ de }) => (<>
  <Txt x={43} y={51} t={34} g={600}>Documents</Txt>
  <Onglets x={36} y={124} pas={168} yl={163} actif={1} ico={[<Inbox key={0} size={30} />, <Files key={1} size={30} />, <Users key={2} size={30} />]} />
  <Cascade de={de} k={1}><Txt x={43} y={215} t={26} g={600}>Factures lues</Txt><Bouton x={420} y={215} w={119} h={43} t={21}>Voir</Bouton></Cascade>
  {[["Facture 8841", "Papeteries Dumas", "Classée."], ["Facture", "Fournisseur", "Classée."]].map(([a, b, c], k) => (<Cascade key={k} de={de} k={2 + k} dy={26}><div style={{ position: "absolute", left: 36 + k * 392, top: 262, width: 374, height: 520, borderRadius: 20, boxShadow: "inset 0 0 0 1.5px #e6e6ea", overflow: "hidden", background: "#fff" }}><div style={{ height: 250, background: "linear-gradient(155deg,#ffe3e7,#f4eef4 55%,#e9eaf2)", position: "relative" }}><div style={{ position: "absolute", left: 92, top: 34, width: 190, height: 240, borderRadius: 8, background: "#fff", boxShadow: "0 10px 26px rgba(60,30,50,.14)", padding: 20, boxSizing: "border-box" }}>{[70, 120, 100, 132, 88, 120].map((w, i) => <div key={i} style={{ width: w, height: i ? 7 : 15, borderRadius: 5, background: i ? "#dcdde4" : ROUGE_CARTE, opacity: i ? 1 : 0.75, marginBottom: i ? 14 : 22 }} />)}</div></div>
    <Txt x={24} y={296} t={27} g={600}>{a}</Txt><Txt x={24} y={332} t={23} c={GRIS}>{b}</Txt><Txt x={24} y={366} t={23} c={VERT} g={500}>{c}</Txt></div></Cascade>))}
</>);
export { borne, flou };
