import { Bell, Check, PackageCheck, ReceiptEuro, Send, Truck, Warehouse } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Bouton, Etat, Initiales, MENTION, Puce, TITRE, Verre } from "../kit/Cartes";
import { Mots, Morceau } from "../kit/Mots";
import { Curseur, Pilule, Tuile } from "../kit/Objets";
import { Papier } from "../kit/Scene";
import { alpha, AvecCharte, C, Plan, useCharte } from "../kit/theme";

/**
 * FILM 4, « Le client qui ne dit rien » : dix images posées, une par ligne de HISTOIRES.md, plus la signature.
 * DA de l'étalon (videos/Etalon.tsx), univers `collines` de la référence 3 : paysage sombre tant que le client s'éloigne,
 * voile clair dès qu'Omega le remarque, paysage de jour à la fin. Cartes de verre, donc Fira Sans dedans.
 */
const T = 80;
const Titre: React.FC<{ m: Morceau[]; y?: number; taille?: number; couleur?: string }> = ({ m, y = 62, taille = 96, couleur = C.encre }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", filter: couleur === "#ffffff" ? "drop-shadow(0 3px 18px rgba(20,32,48,.3))" : undefined }}><Mots de={-60} taille={taille} couleur={couleur} morceaux={m} /></div>
);
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;

/* ---------- Les trois lumières ---------- */
/** Paysage tramé seul : le calque net du kit dépasserait sous les cases, le long des crêtes. */
const Collines: React.FC<{ nom: "soir" | "jour"; flou?: number; children?: React.ReactNode }> = ({ nom, flou = 0, children }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: "#8299ae" }}><AbsoluteFill style={{ filter: flou ? `blur(${flou}px)` : undefined }}>{["ciel", "sol"].map((c) => <Img key={c} src={staticFile(`decor/collines4-${nom}-${c}-trame.webp`)} style={{ position: "absolute", inset: "-6%", width: "112%", height: "112%" }} />)}</AbsoluteFill>{children}</AbsoluteFill>
);
const Soir: React.FC<{ net?: boolean }> = ({ net }) => <Collines nom="soir" flou={net ? 0 : 18} />;
const Clair = () => <Collines nom="jour" flou={62}><AbsoluteFill style={{ background: "linear-gradient(180deg, #e9eef2 0%, #edf1f2 50%, rgba(238,242,238,.8) 70%, rgba(236,241,230,.6) 100%)" }} /></Collines>;
const Jour = () => <Collines nom="jour" />;

/* ---------- La fiche : une barre par mois ---------- */
const MOIS = ["nov.", "déc.", "janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const HAUT = [0.8, 0.86, 0.77, 0.83, 0.9, 0.81, 0.87, 0.79, 0.84, 0.78, 0.88, 0.82];
/** `debut` : premier mois affiché (0 = nov. 2025). Une place sans commande reste dessinée, vide. `allume` 0→1. */
const Commandes: React.FC<{ debut: number; h?: number; allume?: number }> = ({ debut, h = 260, allume = 0 }) => {
  const a = useCharte().accent;
  return <div style={{ display: "flex", justifyContent: "space-between" }}>{MOIS.slice(debut, debut + 12).map((m, i) => { const v = HAUT[debut + i], vide = v === undefined; return (
    <div key={i} style={{ width: 60, textAlign: "center" }}>
      <div style={{ height: h, display: "flex", alignItems: "flex-end" }}>{vide
        ? <svg width={60} height={h * 0.83} style={{ overflow: "visible", filter: allume ? `drop-shadow(0 0 ${20 * allume}px ${alpha(a, 0.5 * allume)})` : undefined }}><rect x={1.75} y={1.75} width={56.5} height={h * 0.83 - 3.5} rx={13} fill={allume ? alpha(a, 0.1 * allume) : "#fafafb"} stroke={allume ? a : "#c6c5cd"} strokeWidth={3.5} strokeDasharray="9 8.2" strokeLinecap="round" /></svg>
        : <div style={{ width: 60, height: h * v, borderRadius: 13, background: "linear-gradient(180deg,#3db183,#1f8a5c)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.35)" }} />}</div>
      <div style={{ marginTop: 14, fontSize: 25, fontWeight: vide ? 600 : 500, color: vide ? (allume ? a : C.encre) : C.gris }}>{m}</div>
    </div>); })}</div>;
};
const Fiche: React.FC<{ debut: number; allume?: number }> = ({ debut, allume }) => (
  <Verre w={1160} bord={20} r={34}><div style={{ padding: "38px 46px 38px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}><Initiales nom="Atelier Bertin" taille={84} k={1} /><div style={{ flex: 1 }}><div style={{ fontSize: 44, ...TITRE }}>Atelier Bertin</div><div style={{ fontSize: 27, color: C.gris, marginTop: 6 }}>Client depuis 2019</div></div><Etat taille={27}>Client actif</Etat></div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "34px 0 4px" }}><span style={{ fontSize: 21, ...MENTION }}>Commandes par mois</span></div>
    <Commandes debut={debut} allume={allume} />
    <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 30, height: 92, padding: "0 24px 0 16px", borderRadius: 22, background: "#f5f5f6" }}><Puce taille={60} ton="ambre"><PackageCheck size={33} strokeWidth={2.2} /></Puce><span style={{ fontSize: 31, fontWeight: 600, letterSpacing: "-0.02em" }}>Panneaux de chêne</span><span style={{ marginLeft: "auto", fontSize: 29, color: C.gris }}>Dernière commande</span><span style={{ fontSize: 31, fontWeight: 600 }}>14 oct.</span></div>
  </div></Verre>);

const BLANC = "#ffffff", DOUX = "rgba(255,255,255,.66)";
/** 1. Le paysage, le soir. */
const Un = () => (<><Soir net /><Titre couleur={BLANC} y={196} taille={104} m={["Un ", { el: <Pilule h={122} halo={0} style={{ fontSize: 92, padding: "0 42px 0 21px" }}><Initiales nom="Atelier Bertin" taille={83} k={1} />client</Pilule>, poids: 4 }, " qui part\nne prévient pas."]} /></>);
/** 2. Douze mois, douze commandes. */
const Deux = () => (<><Soir /><Titre couleur={BLANC} taille={88} m={["L’Atelier Bertin commandait tous les mois."]} /><Centre y={222}><Fiche debut={0} /></Centre></>);
/** 3. La même fiche deux mois plus tard. Le logiciel la dit toujours « active ». */
const Trois = () => (<><Soir /><Titre couleur={BLANC} m={["Depuis deux mois, rien."]} /><Centre y={222}><Fiche debut={2} /></Centre></>);
/** 4. Le logiciel surveille ce qui arrive. Rien n'est arrivé. */
const ALERTES = [["Factures en retard", "Aucune", "bleu", ReceiptEuro], ["Livraisons bloquées", "Aucune", "violet", Truck], ["Stocks trop bas", "Aucun", "vert", Warehouse]] as const;
const Quatre = () => (<><Soir />
  <Titre couleur={BLANC} y={92} m={["Personne ne l’a vu.\n", { t: "Il ne s’est rien passé.", couleur: DOUX }]} />
  <Centre y={388}><Verre w={1060} bord={20} r={34}><div style={{ padding: "36px 38px 34px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "0 6px 28px" }}><Puce taille={74} ton="noir"><Bell size={39} strokeWidth={2.2} /></Puce><div style={{ flex: 1 }}><div style={{ fontSize: 41, ...TITRE }}>Alertes du jour</div><div style={{ fontSize: 26, color: C.gris, marginTop: 5 }}>Mardi 22 décembre</div></div><Etat ton="gris" taille={27}>0 alerte</Etat></div>
    {ALERTES.map(([nom, rien, ton, I], i) => <div key={nom} style={{ display: "flex", alignItems: "center", gap: 22, height: 96, padding: "0 24px 0 18px", marginTop: i ? 12 : 0, borderRadius: 22, background: "#f5f5f6" }}><Puce taille={60} ton={ton}><I size={33} strokeWidth={2.2} /></Puce><span style={{ flex: 1, fontSize: 33, fontWeight: 600, letterSpacing: "-0.02em" }}>{nom}</span><span style={{ fontSize: 31, color: C.gris }}>{rien}</span><span style={{ width: 42, height: 42, borderRadius: 99, background: C.encre, color: "#fff", display: "grid", placeItems: "center" }}><Check size={25} strokeWidth={3.2} /></span></div>)}
  </div></Verre></Centre></>);
/** 5. Sans texte. Les places vides s'allument. */
const Cinq = () => (<><Soir /><Centre y={176}><Fiche debut={2} allume={1} /></Centre><Curseur taille={56} cles={[{ f: -60, x: 1640, y: 838 }]} /></>);
/** 6. La fiche remonte en tête de liste. */
const Omega: React.FC<{ h?: number }> = ({ h = 112 }) => <Pilule h={h} halo={0.5} style={{ fontSize: h * 0.75, padding: `0 ${h * 0.34}px 0 ${h * 0.17}px` }}><Tuile taille={h * 0.68} />Omega</Pilule>;
const CLIENTS = [["Atelier Bertin", 1, [1, 1, 1, 1, 0, 0], "Rien depuis deux mois"], ["Roux Conseil", 3, [1, 1, 1, 1, 1, 1], "Commande hier"], ["Menuiserie Roux", 4, [1, 1, 1, 1, 1, 1], "Commande le 18 déc."], ["Garage Morin", 0, [1, 1, 1, 1, 1, 1], "Commande le 15 déc."]] as const;
const Mini: React.FC<{ v: readonly number[]; n: number }> = ({ v, n }) => { const a = useCharte().accent; return <div style={{ display: "flex", alignItems: "flex-end", gap: 7, height: 44 }}>{v.map((x, i) => x ? <span key={i} style={{ width: 15, height: 44 * HAUT[(i * 3 + n * 5) % 12], borderRadius: 5, background: "linear-gradient(180deg,#3db183,#1f8a5c)" }} /> : <span key={i} style={{ width: 15, height: 37, boxSizing: "border-box", borderRadius: 5, border: `2.5px dashed ${a}`, background: alpha(a, 0.08) }} />)}</div>; };
const Six = () => { const a = useCharte().accent; return (<><Clair />
  <Titre m={[{ el: <Omega h={120} />, poids: 4 }, "remarque ce qui manque."]} />
  <Centre y={236}><Verre w={1160} bord={20} r={34}><div style={{ padding: "34px 34px 30px" }}>
    <div style={{ display: "flex", alignItems: "center", padding: "0 12px 26px" }}><span style={{ flex: 1, fontSize: 42, ...TITRE }}>Vos clients</span><Etat ton="rouge" taille={27}>1 à recontacter</Etat></div>
    {CLIENTS.map(([nom, k, v, quand], i) => <div key={nom} style={{ display: "flex", alignItems: "center", gap: 24, height: i ? 100 : 124, padding: "0 26px 0 20px", marginTop: i ? 12 : 0, borderRadius: 24, position: "relative", ...(i ? { background: "#f5f5f6" } : { background: "#fff", margin: "0 -8px 0", boxShadow: `inset 0 0 0 2.5px ${alpha(a, 0.75)}, 0 0 0 7px ${alpha(a, 0.09)}, 0 22px 40px -18px ${alpha(a, 0.4)}` }) }}>
      <Initiales nom={nom} taille={i ? 60 : 74} k={k} /><span style={{ width: i ? 340 : 334, fontSize: i ? 33 : 38, fontWeight: 600, letterSpacing: "-0.022em", color: i ? C.gris2 : C.encre }}>{nom}</span><Mini v={v} n={i} /><span style={{ marginLeft: "auto", fontSize: i ? 28 : 31, fontWeight: i ? 500 : 600, color: i ? C.gris : a, letterSpacing: "-0.015em" }}>{quand}</span></div>)}
  </div></Verre></Centre>
  <div style={{ position: "absolute", left: 296, top: 390 }}><Tuile taille={92} eclat={0.8} /></div></>); };
/** 7. Omega parle, le message est prêt. */
const Sept = () => (<><Clair />
  <Titre y={66} taille={76} m={["« L’Atelier Bertin n’a rien commandé depuis deux mois.\nJe vous ai préparé un message. »"]} />
  <Centre y={326}><Verre w={1100} bord={20} r={34}><div style={{ padding: "36px 44px 38px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}><Initiales nom="Atelier Bertin" taille={78} k={1} /><div style={{ flex: 1 }}><div style={{ fontSize: 41, ...TITRE }}>Atelier Bertin</div><div style={{ fontSize: 26, color: C.gris, marginTop: 5 }}>Dernière commande le 14 oct.</div></div><Etat taille={27}>Message prêt</Etat></div>
    <div style={{ height: 1.5, background: "#ececef", margin: "30px 0 30px" }} />
    <div style={{ fontSize: 36, lineHeight: 1.45, letterSpacing: "-0.017em", color: "#2b2b30" }}>Bonjour,<br />votre dernière commande de panneaux de chêne remonte au 14 octobre. Est-ce que tout va bien à l’atelier ?<br />Dites-moi ce qu’il vous faut.</div>
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 18, marginTop: 34 }}><Bouton h={76} style={{ background: "#f0f0f2", boxShadow: "none", borderRadius: 40, color: C.gris2, padding: "0 40px" }}>Modifier</Bouton><Bouton h={76} principal style={{ borderRadius: 40, padding: "0 44px" }}>Envoyer</Bouton></div>
  </div></Verre></Centre><div style={{ position: "absolute", left: 326, top: 364 }}><Tuile taille={92} eclat={0.8} /></div></>);
/** 8. Le clic. */
const Huit = () => { const a = useCharte().accent; return (<><Clair />
  <Titre y={250} m={["Vous relisez. Vous envoyez."]} />
  <Centre y={470}><div style={{ width: 1320, padding: "20px 20px 0", boxSizing: "border-box", borderRadius: 56, background: "linear-gradient(180deg,rgba(255,255,255,.66),rgba(255,255,255,.42))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.7), 0 50px 90px -30px rgba(12,34,44,.36), 0 10px 30px -8px rgba(12,34,44,.12)", fontFamily: "'Fira Sans', sans-serif" }}>
    <div style={{ height: 172, borderRadius: 40, background: "#fff", boxShadow: "0 0 0 1px rgba(30,40,60,.06), 0 2px 5px rgba(30,40,60,.07)", display: "flex", alignItems: "center", gap: 28, padding: "0 30px 0 34px" }}><Initiales nom="Atelier Bertin" taille={96} k={1} /><span style={{ flex: 1, fontSize: 37, lineHeight: 1.34, letterSpacing: "-0.02em" }}>Est-ce que tout va bien à l’atelier ?<br />Dites-moi ce qu’il vous faut.</span><Bouton h={104} principal appui={0.6} style={{ borderRadius: 60, padding: "0 50px 0 44px", gap: 20 }}><Send size={42} strokeWidth={2.2} />Envoyer</Bouton></div>
    <div style={{ height: 82, display: "flex", alignItems: "center", gap: 14, padding: "0 40px", fontSize: 29, color: C.gris2, fontWeight: 500 }}><span style={{ width: 34, height: 34, borderRadius: 99, background: "#1f8a5c", color: "#fff", display: "grid", placeItems: "center" }}><Check size={21} strokeWidth={3.4} /></span>Relu par vous<span style={{ marginLeft: "auto" }}>Atelier Bertin</span></div>
  </div></Centre>
  {[34, 58].map((r, i) => <div key={r} style={{ position: "absolute", left: 1554 - r, top: 606 - r, width: 2 * r, height: 2 * r, borderRadius: 999, background: i ? undefined : alpha(a, 0.14), border: `2.5px solid ${alpha(a, i ? 0.28 : 0.5)}`, boxSizing: "border-box" }} />)}
  <Curseur type="main" taille={74} cles={[{ f: -60, x: 1544, y: 602 }]} /></>); };
/** 9. Le même paysage, de jour. */
const VERT = "#1d3a22";
const Neuf = () => (<><Jour /><Titre couleur={VERT} y={176} taille={104} m={["Il n’était pas encore parti."]} />
  <Centre y={346}><Pilule h={116} halo={0} style={{ fontSize: 48, gap: 24, padding: "0 46px 0 20px", letterSpacing: "-0.035em" }}><Initiales nom="Atelier Bertin" taille={78} k={1} />Atelier Bertin a répondu</Pilule></Centre></>);
/** 10. La signature, identique dans les sept films. */
const Dix = () => { const a = useCharte(); return (<><Papier />
  <Centre y={268}><div style={{ display: "flex", alignItems: "center", gap: 44, fontFamily: a.titre, fontWeight: 600, fontSize: 208, letterSpacing: "-0.055em", lineHeight: 1 }}><Tuile taille={196} />Omega</div></Centre>
  <Titre y={518} taille={72} m={["Le logiciel qui travaille pour vous."]} />
  <Centre y={676}><Pilule h={112} halo={0.7} style={{ fontSize: 46, gap: 24, padding: "0 46px 0 26px" }}><Tuile taille={66} eclat={0.2} />Réserver un appel<span style={{ width: 2, height: 44, background: "#dedde1" }} /><span style={{ color: a.accent }}>Offert</span></Pilule></Centre>
  <Centre y={826}><span style={{ fontFamily: a.titre, fontSize: 32, color: C.gris, letterSpacing: "-0.02em" }}>omegaai.fr</span></Centre>
  <Curseur type="main" taille={58} cles={[{ f: -60, x: 1310, y: 756 }]} /></>); };

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf, Dix];
export const DUREE_CADRES4 = T * P.length;
export const Omega4Cadres: React.FC = () => <AbsoluteFill><AvecCharte charte="ref3">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
