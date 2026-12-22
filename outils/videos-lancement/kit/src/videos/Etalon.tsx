import { FileText, Landmark, Mic, PackageCheck, PackageSearch, Pause, Phone, PhoneMissed, PhoneOff, ReceiptEuro, Search } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { base, Batonnets, Bouton, Etat, Feuille, Initiales, MENTION, Niveau, Puce, TITRE, Verre } from "../kit/Cartes";
import { ListeAgents } from "../kit/Logiciel";
import { Mots, Morceau } from "../kit/Mots";
import { Bulle, Curseur, Pilule, Tuile } from "../kit/Objets";
import { Papier, Paysage, Touches } from "../kit/Scene";
import { alpha, AvecCharte, C, INTER, Plan, useCharte, useF } from "../kit/theme";

/**
 * L'ÉTALON. Huit images posées, dans la DA des vidéos d'exemple, avec l'histoire du film 3.
 * Toute vidéo se compare à ces images avant d'être montrée. Règles relevées sur les exemples :
 * phrase centrée en haut (84 à 96 px, graisse 600, serrée), un mot dans une pastille, UNE carte de logiciel dessous,
 * fond en touches claires ou paysage flou, un curseur ou une bulle au plus. Jamais d'objet réel, jamais de texte à gauche.
 */
const T = 80;
const Titre: React.FC<{ m: Morceau[]; y?: number; taille?: number; clair?: boolean; de?: number }> = ({ m, y = 62, taille = 96, clair, de = 0 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", filter: clair ? "drop-shadow(0 3px 18px rgba(8,36,52,.28))" : undefined }}><Mots de={de} taille={taille} couleur={clair ? "#ffffff" : C.encre} morceaux={m} /></div>
);
const Centre: React.FC<{ y: number; children: React.ReactNode; dx?: number }> = ({ y, children, dx = 0 }) => <div style={{ position: "absolute", left: dx, right: -dx, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const Nom: React.FC<{ nom: string; initiales: string; k?: number; h?: number }> = ({ nom, initiales, k = 2, h = 112 }) => <Pilule h={h} halo={0.5} style={{ fontSize: h * 0.75, padding: `0 ${h * 0.34}px 0 ${h * 0.17}px` }}><Initiales nom={initiales} taille={h * 0.68} k={k} />{nom}</Pilule>;
const Filet: React.FC<{ m?: string }> = ({ m = "0" }) => <div style={{ height: 1.5, background: "#ececef", margin: m }} />;
const Champ: React.FC<{ libelle: string; actif?: boolean; h?: number; children: React.ReactNode; w?: number | string }> = ({ libelle, actif, h = 104, children, w }) => {
  const a = useCharte().accent;
  return <div style={{ width: w, flex: w ? undefined : 1 }}><div style={{ fontSize: 21, ...MENTION, marginBottom: 12 }}>{libelle}</div><div style={{ height: h, borderRadius: 20, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 20, padding: "0 26px", background: actif ? "#fff" : "#f5f4f1", boxShadow: actif ? `inset 0 0 0 3px ${a}, 0 0 0 7px ${alpha(a, 0.1)}` : undefined }}>{children}</div></div>;
};
const Trait: React.FC<{ h?: number }> = ({ h = 56 }) => <span style={{ width: 4, height: h, borderRadius: 3, background: C.encre, marginLeft: -12 }} />;

/** Le fond de travail : touches en relief, creux #e9e8e5, comme dans l'exemple 1. */
const Clavier = () => <Papier fond="#efeeea"><AbsoluteFill style={{ background: "#efeeea" }} /><Touches cote={250} /></Papier>;
const inter: React.CSSProperties = { fontFamily: INTER, letterSpacing: "-0.02em" };

/** Le ciel un peu plus dense derrière la phrase : le blanc reste lisible sur un nuage. */
const OMBRE_CIEL = "linear-gradient(180deg, rgba(18,72,100,.16), rgba(18,72,100,.13) 52%, rgba(18,72,100,0) 72%)";

/** 1. Le paysage net, une phrase, une personne. */
const Un = () => (<><Paysage nom="nuages" flou={1.2} teinte={OMBRE_CIEL} />
  <Titre clair y={300} taille={104} m={["Vous avez embauché", { el: <span style={{ display: "inline-flex", marginLeft: 16 }}><Nom nom="Claire" initiales="Claire Morel" h={122} /></span>, poids: 4 }, "\npour parler à vos clients."]} /></>);

/** 2. Lundi. Le formulaire que personne ne veut remplir. */
const Deux = () => (<><Clavier />
  <Titre m={["Lundi, elle a ressaisi des factures."]} />
  <Centre y={232}><Feuille w={1160} style={{ ...inter, padding: "44px 54px 46px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 36 }}><Puce taille={74} ton="bleu"><ReceiptEuro size={40} strokeWidth={2.2} /></Puce><div style={{ flex: 1 }}><div style={{ fontSize: 40, ...TITRE }}>Nouvelle facture fournisseur</div><div style={{ fontSize: 26, color: C.gris, marginTop: 6 }}>Saisie manuelle</div></div><Etat ton="gris" taille={26}>4 sur 12</Etat></div>
    <Champ libelle="Fournisseur"><Initiales nom="Papeteries Dumas" taille={62} k={1} /><span style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.025em" }}>Papeteries Dumas</span></Champ>
    <div style={{ display: "flex", gap: 26, margin: "30px 0 40px" }}><Champ libelle="Échéance" w={390}><span style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.02em", fontFeatureSettings: '"tnum" 1' }}>31/12/2026</span></Champ><Champ libelle="Montant TTC" actif><span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.03em" }}>2 496,0</span><Trait /></Champ></div>
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 20 }}><Bouton h={76} style={{ background: "#f0efec", boxShadow: "none", borderRadius: 40, color: C.gris2, padding: "0 40px" }}>Annuler</Bouton><Bouton h={76} principal style={{ borderRadius: 40, padding: "0 46px" }}>Enregistrer</Bouton></div>
  </Feuille></Centre></>);

/** 3. Mardi. Elle cherche, et trouve tout sauf ce qu'elle cherche. */
const LIGNES = [["BL-0817", "Roux Conseil", "12 nov.", 3], ["BL-0781", "Menuiserie Roux", "4 nov.", 4], ["BL-0870", "Atelier Bertin", "27 nov.", 1]] as const;
const Trois = () => (<><Clavier />
  <Titre m={["Mardi, elle a cherché un bon de livraison."]} />
  <Centre y={232}><Feuille w={1160} style={{ ...inter, padding: "40px 44px 34px" }}>
    <div style={{ height: 112, borderRadius: 24, background: "#f5f4f1", display: "flex", alignItems: "center", gap: 24, padding: "0 32px" }}><Search size={46} color={C.gris2} strokeWidth={2.4} /><span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.02em" }}>BL-0871</span><Trait h={58} /><span style={{ marginLeft: "auto", fontSize: 28, color: C.gris }}>Aucun résultat exact</span></div>
    <div style={{ fontSize: 21, ...MENTION, margin: "36px 8px 14px" }}>Bons de livraison proches</div>
    {LIGNES.map(([ref, client, quand, k], i) => <React.Fragment key={ref}>{i ? <Filet /> : null}<div style={{ display: "flex", alignItems: "center", gap: 24, height: 116, padding: "0 8px" }}><Initiales nom={client} taille={66} k={k} /><div style={{ flex: 1 }}><div style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.022em" }}>{client}</div><div style={{ fontSize: 26, color: C.gris, marginTop: 4 }}>{quand}</div></div><span style={{ fontSize: 34, fontWeight: 600, color: C.gris2, fontFeatureSettings: '"tnum" 1' }}>{ref}</span></div></React.Fragment>)}
  </Feuille></Centre></>);

/** 4. Mercredi. L'appel manqué. */
const Appel: React.FC<{ children: React.ReactNode; w?: number }> = ({ children, w = 1060 }) => <div style={{ ...base, ...inter, width: w, display: "flex", alignItems: "center", gap: 32, padding: "38px 44px", boxSizing: "border-box" }}>{children}</div>;
const Quatre = () => (<><Clavier />
  <Titre y={226} m={["Mercredi, un client a appelé.\n", { t: "Claire n’a pas décroché.", couleur: "#a3a2a8" }]} />
  <Centre y={572}><Feuille w={1060} r={44}><Appel><Initiales nom="Roux Conseil" taille={112} k={3} rond /><div style={{ flex: 1 }}><div style={{ fontSize: 46, ...TITRE }}>Roux Conseil</div><div style={{ fontSize: 30, color: "#c8102e", marginTop: 9, fontWeight: 500 }}>Appel manqué · 10 h 42</div></div><Puce taille={96} rond ton="rouge"><PhoneMissed size={46} strokeWidth={2.3} /></Puce></Appel></Feuille></Centre></>);

/** 5. Omega prend le travail. */
const Omega: React.FC<{ h?: number }> = ({ h = 112 }) => <Pilule h={h} halo={0.5} style={{ fontSize: h * 0.75, padding: `0 ${h * 0.34}px 0 ${h * 0.17}px` }}><Tuile taille={h * 0.68} />Omega</Pilule>;
const Cinq = () => { const g = { size: 34, strokeWidth: 2.3 }, t = (gras: string, doux: string) => <span>{gras} <span style={{ color: C.gris, fontWeight: 500 }}>{doux}</span></span>; return (<><Clavier />
  <Titre m={[{ el: <Omega h={120} />, poids: 4 }, "s’occupe du reste."]} />
  <Centre y={232}><Feuille w={1160}><ListeAgents w={1160} police={INTER} titre={<><Initiales nom="Claire Morel" taille={50} k={2} />La liste de Claire</>} etiquette="Cette nuit" etat="En cours" avancement={0.7} taches={[
    { icone: <ReceiptEuro {...g} />, nom: "Factures", ton: "bleu", vignette: <Batonnets h={38} valeurs={[3, 4, 5, 7, 8, 10, 11, 12]} />, detail: t("12", "lues"), debut: -60, fin: -30 },
    { icone: <PackageSearch {...g} />, nom: "Bon de livraison", ton: "ambre", vignette: <div style={{ display: "flex" }}>{["Roux Conseil", "Menuiserie Roux", "Atelier Bertin", "Lemaire SAS"].map((n, i) => <div key={n} style={{ marginLeft: i ? -4 : 0, borderRadius: 99, boxShadow: "0 0 0 3px #f5f4f2" }}><Initiales nom={n} taille={44} k={[3, 4, 1, 0][i]} rond /></div>)}</div>, detail: t("BL-0871", "retrouvé"), debut: -50, fin: -20 },
    { icone: <Landmark {...g} />, nom: "Banque", ton: "vert", vignette: <Niveau w={210} h={13} v={0.75} de={-20} couleurs={["#35a877", "#187650"]} />, detail: t("9", "lignes sur 12"), debut: -10, fin: 999 },
    { icone: <FileText {...g} />, nom: "Devis", ton: "violet", detail: "", debut: 999, fin: 9999 }]} /></Feuille></Centre>
  <div style={{ position: "absolute", left: 268, top: 640 }}><Tuile taille={92} eclat={0.8} /></div></>); };

/** 6. Jeudi. Le même appel, et Claire au bout du fil. */
const Six = () => { const f = useF(); return (<><Paysage nom="nuages" flou={26} />
  <Titre clair y={150} m={["Jeudi, un client a appelé.\nClaire a décroché."]} />
  <Centre y={470}><Verre w={1000} bord={20} r={34}><div style={{ padding: "40px 46px 38px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}><Initiales nom="Roux Conseil" taille={108} k={3} rond /><div style={{ flex: 1 }}><div style={{ fontSize: 46, ...TITRE }}>Roux Conseil</div><div style={{ fontSize: 29, color: C.gris, marginTop: 8 }}>En ligne avec Claire</div></div><Etat taille={30}>4 min 12</Etat></div>
    <div style={{ display: "flex", alignItems: "center", gap: 8, height: 108, margin: "32px 0 34px", padding: "0 30px", borderRadius: 24, background: "#f5f5f4" }}>{Array.from({ length: 52 }, (_, i) => <span key={i} style={{ flex: 1, height: 10 + 62 * Math.abs(Math.sin(i * 0.83 + f / 9) * Math.sin(i * 0.31 + 0.6)), borderRadius: 9, background: i < 36 ? "#22996a" : "#d3d2d8" }} />)}</div>
    <div style={{ display: "flex", justifyContent: "center", gap: 34 }}>{[<Mic size={38} key="m" />, <Pause size={38} key="p" />].map((x, i) => <div key={i} style={{ width: 88, height: 88, borderRadius: 99, background: "#f0f0f2", display: "grid", placeItems: "center", color: C.gris2 }}>{x}</div>)}<Puce taille={88} rond ton="rouge"><PhoneOff size={40} strokeWidth={2.3} /></Puce></div>
  </div></Verre></Centre></>); };

/** 7. La phrase qui referme la première. */
const Sept = () => (<><Paysage nom="nuages" flou={1.2} dx={-60} teinte={OMBRE_CIEL} /><Titre clair y={360} taille={104} m={["Vous l’aviez embauchée pour ça."]} /></>);

/** 8. La signature. */
const Huit = () => { const a = useCharte(); return (<><Papier />
  <Centre y={268}><div style={{ display: "flex", alignItems: "center", gap: 44, fontFamily: a.titre, fontWeight: 600, fontSize: 208, letterSpacing: "-0.055em", lineHeight: 1 }}><Tuile taille={196} />Omega</div></Centre>
  <Titre y={518} taille={72} m={["Le logiciel qui travaille pour vous."]} />
  <Centre y={676}><Pilule h={112} halo={0.7} style={{ fontSize: 46, gap: 24, padding: "0 46px 0 26px" }}><Tuile taille={66} eclat={0.2} />Réserver un appel<span style={{ width: 2, height: 44, background: "#dedde1" }} /><span style={{ color: a.accent }}>Offert</span></Pilule></Centre>
  <Centre y={826}><span style={{ fontFamily: a.titre, fontSize: 32, color: C.gris, letterSpacing: "-0.02em" }}>omegaai.fr</span></Centre>
  <Curseur type="main" taille={58} cles={[{ f: 0, x: 1310, y: 756 }]} /></>); };

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit];
export const DUREE_ETALON = T * P.length;
export const Etalon: React.FC = () => <AbsoluteFill><AvecCharte charte="ref1">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
