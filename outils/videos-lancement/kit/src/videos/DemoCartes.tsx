import { Banknote, Boxes, FileText, Inbox, Landmark, LayoutDashboard, ReceiptEuro, ShoppingCart, TrendingUp, Users } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Batonnets, Courbe, Feuille, Initiales, OMBRE, TITRE, Verre } from "../kit/Cartes";
import { CarteAValider, CarteBanque, CarteFactures, CarteStock, CarteVentes, FilNuit } from "../kit/CartesOmega";
import { Fenetre, ListeAgents, TableauDeBord } from "../kit/Logiciel";
import { Mots } from "../kit/Mots";
import { Bulle, Curseur, Pilule, Tuile } from "../kit/Objets";
import { Papier, Paysage, Touches } from "../kit/Scene";
import { Derive, MiseAuPoint } from "../kit/Transitions";
import { AvecCharte, C, E, mix, p, Plan, useF } from "../kit/theme";

/** PLANCHE DES CARTES : huit écrans de 75 images (base 30). À comparer aux cartes des références, en grand. À ne pas livrer. */
const T = 75;
const Titre: React.FC<{ y?: number; taille?: number; couleur?: string; morceaux: React.ComponentProps<typeof Mots>["morceaux"] }> = ({ y = 62, taille = 62, couleur, morceaux }) => <AbsoluteFill style={{ alignItems: "center", paddingTop: y }}><Mots de={0} taille={taille} couleur={couleur} morceaux={morceaux} /></AbsoluteFill>;
const Ventes = () => { const f = useF(), r = mix(0.4, 1, p(f, 38, 22, E.recul)); return (<><Paysage nom="nuages" flou={22} zoom={1.06 + f * 0.0006} /><Derive force={0.0007}>
  <Titre couleur="#fff" morceaux={["Vos ventes : ", { el: <Pilule h={84} style={{ fontSize: 50, gap: 16 }}><Courbe w={64} h={30} points={[1, 1.6, 1.5, 2.6, 3.4]} de={6} epais={4.5} />128 400 €</Pilule> }, " ce mois-ci."]} />
  <div style={{ position: "absolute", left: 420, top: 210 }}><MiseAuPoint de={0}><Verre w={934} h={694 + 34}><CarteVentes w={900} h={694} de={2} repere={f > 36 ? r : undefined} /></Verre></MiseAuPoint></div>
  <Bulle de={52} x={1392} y={500} titre="42 factures ce mois-ci." texte="+28,2 % sur octobre." />
  <Curseur cles={[{ f: 24, x: 1500, y: 960 }, { f: 38, x: 870, y: 640 }, { f: 60, x: 1296, y: 470 }]} clics={[62]} /></Derive></>); };
const Factures = () => { const f = useF(); return (<><Paysage nom="collines" flou={26} voile={0.55} couleurVoile="#eef2f1" zoom={1.05 + f * 0.0006} /><Derive force={0.0007}>
  <Titre morceaux={["Les relances sont prêtes. ", { t: "Vous validez.", accent: true }]} />
  <div style={{ position: "absolute", left: 333, top: 196 }}><MiseAuPoint de={0}><Verre w={1254}><CarteFactures de={2} coches={[34, 45]} survol={mix(4, 1, p(f, 18, 26, E.recul))} appui={p(f, 62, 4) * (1 - p(f, 66, 6))} /></Verre></MiseAuPoint></div>
  <Curseur type="main" cles={[{ f: 14, x: 1300, y: 1000 }, { f: 32, x: 406, y: 440 }, { f: 43, x: 406, y: 538 }, { f: 61, x: 1500, y: 286 }]} clics={[34, 45, 63]} /></Derive></>); };
const AValider = () => { const f = useF(); return (<><Paysage nom="nuages" flou={34} voile={0.6} couleurVoile="#eef3f4" zoom={1.05} /><Derive force={0.0007}>
  <Titre morceaux={["Ce matin, tout est prêt."]} />
  <div style={{ position: "absolute", left: 480, top: 270 }}><MiseAuPoint de={0}><Verre w={920}><CarteAValider de={2} choix={2} t={p(f, 38, 12)} /></Verre></MiseAuPoint></div>
  <Bulle de={44} x={1440} y={560} titre="6 relances à valider." />
  <Curseur cles={[{ f: 20, x: 1560, y: 980 }, { f: 37, x: 1150, y: 632 }]} clics={[40]} /></Derive></>); };
const Bord = () => (<><Papier><Touches /></Papier><Derive force={0.0007}>
  <Titre y={48} taille={74} morceaux={["Toute l’entreprise. ", { t: "Au même endroit.", accent: true }]} />
  <div style={{ position: "absolute", left: 140, top: 214 }}><TableauDeBord w={1640} hCarte={476} titre="Ce matin" sous="Votre entreprise · 8 h 02" indicateurs={[
    { icone: <TrendingUp size={28} />, ton: "rouge", nom: "Ventes", mention: "Ce mois-ci", valeur: "128 400 €", variation: "+28 %", points: [38, 45, 58, 66, 78, 100], pied: ["Facturé", "42 factures"], de: 4 },
    { icone: <Landmark size={27} />, ton: "vert", nom: "Banque", mention: "Solde", valeur: "54 210 €", compte: "à jour", points: [3, 3.3, 4.2, 4.5, 6], pied: ["Rapproché", "9 lignes sur 12"], de: 7 },
    { icone: <ReceiptEuro size={27} />, ton: "ambre", nom: "Clients", mention: "À encaisser", valeur: "14 870 €", compte: "6 factures", points: [6, 5.5, 4.3, 3.9, 2.4], pied: ["En retard", "2 relances prêtes"], de: 10 },
    { icone: <ShoppingCart size={27} />, ton: "bleu", nom: "Achats", mention: "À payer", valeur: "39 293 €", compte: "14 factures", points: [2, 3.1, 3.6, 4.8, 5.3], pied: ["À valider", "12 factures lues"], de: 13 }]} /></div></Derive></>);
const Agents = () => { const f = useF(); return (<><Papier><Touches onde={2} ox={400} oy={800} /></Papier><Derive force={0.0007}>
  <Titre y={64} taille={84} morceaux={["La banque. Les mails. ", { t: "Les factures.", accent: true }]} />
  <div style={{ position: "absolute", left: 380, top: 230 }}><MiseAuPoint de={0} bascule={0}><Feuille w={1160}><ListeAgents w={1160} titre={<><Tuile taille={46} eclat={0.2} />Cette nuit</>} etiquette="Le travail qui revient" etat={f < 66 ? "En cours" : "Terminé"} avancement={p(f, 6, 60, (x) => x)} taches={[
    { icone: <Landmark size={33} />, ton: "vert", nom: "Banque", detail: <>9 lignes <span style={{ color: C.gris, fontWeight: 500 }}>rapprochées</span></>, vignette: <Batonnets h={42} valeurs={[2, 3, 3, 4, 5, 6, 7, 9]} de={10} />, debut: 6, fin: 24 },
    { icone: <Inbox size={33} />, ton: "bleu", nom: "Mails", detail: <>3 réponses <span style={{ color: C.gris, fontWeight: 500 }}>rédigées</span></>, vignette: <span style={{ display: "flex" }}>{["Garage Lemaire", "Atelier Bertin", "Menuiserie Roux"].map((n, i) => <span key={n} style={{ marginLeft: i ? -7 : 0, borderRadius: 50, boxShadow: "0 0 0 3.5px #fff", transform: `scale(${p(f, 24 + i * 2, 9)})` }}><Initiales nom={n} k={i + 1} taille={48} rond /></span>)}</span>, debut: 20, fin: 40 },
    { icone: <FileText size={33} />, ton: "noir", nom: "Factures", detail: <>12 <span style={{ color: C.gris, fontWeight: 500 }}>lues</span></>, vignette: <Courbe w={290} h={44} points={[1, 1.4, 1.300, 2.2, 2.6, 2.500, 3.700, 4.2]} de={38} epais={3.6} />, debut: 34, fin: 54 },
    { icone: <Boxes size={33} />, ton: "ambre", nom: "Stock", detail: <>1 commande <span style={{ color: C.gris, fontWeight: 500 }}>prête</span></>, vignette: <Batonnets h={42} valeurs={[8, 7, 6, 6, 5, 4, 3, 2]} de={52} couleur="#e68a1e" />, debut: 48, fin: 66 }]} /></Feuille></MiseAuPoint></div>
  <div style={{ position: "absolute", left: 272, top: mix(452, 806, p(f, 14, 40, E.recul)) }}><Tuile taille={80} /></div></Derive></>); };
const Banque = () => { const f = useF(); return (<><Paysage nom="calme" flou={18} zoom={1.05 + f * 0.0006} /><Derive force={0.0007}>
  <Titre couleur="#fff" morceaux={["Chaque virement retrouve sa facture."]} />
  <div style={{ position: "absolute", left: 563, top: 190 }}><MiseAuPoint de={0}><Verre w={794}><CarteBanque de={2} liens={[28, 36, 44]} /></Verre></MiseAuPoint></div>
  <Bulle de={52} x={1396} y={560} titre="9 lignes rapprochées." texte="Le reste vous attend." /></Derive></>); };
const Stock = () => { const f = useF(); return (<><Paysage nom="collines" flou={30} voile={0.5} couleurVoile="#f1f3ee" zoom={1.06} /><Derive force={0.0007}>
  <Titre morceaux={["Le stock baisse. La commande est prête."]} />
  <div style={{ position: "absolute", left: 503, top: 240 }}><MiseAuPoint de={0}><Verre w={914}><CarteStock de={2} appui={p(f, 40, 4) * (1 - p(f, 44, 6))} commande={46} /></Verre></MiseAuPoint></div>
  <Curseur type="main" cles={[{ f: 18, x: 1600, y: 980 }, { f: 39, x: 1285, y: 560 }]} clics={[41]} a={58} /></Derive></>); };
const Fen = () => (<><Papier><Touches cote={108} /></Papier><Derive force={0.0007}>
  <div style={{ position: "absolute", left: 130, top: 80 }}><Fenetre w={1660} h={920} actif={0} titre="Bonjour." sous="29 éléments préparés cette nuit" menu={[{ icone: <LayoutDashboard size={22} />, nom: "Ce matin", n: 29 }, { icone: <TrendingUp size={22} />, nom: "Ventes" }, { icone: <ShoppingCart size={22} />, nom: "Achats", n: 12 }, { icone: <Boxes size={22} />, nom: "Stock" }, { icone: <Landmark size={22} />, nom: "Banque" }, { icone: <Banknote size={22} />, nom: "Comptabilité" }, { icone: <Users size={22} />, nom: "Équipe" }]}>
    <div style={{ display: "flex", gap: 22 }}><div style={{ width: 600, height: 740, borderRadius: 26, background: "#fff", boxShadow: OMBRE.case, position: "relative", overflow: "hidden" }}><div style={{ transform: "scale(.667)", transformOrigin: "0 0", width: 900 }}><CarteVentes w={900} h={1110} de={4} /></div></div>
      <div style={{ width: 630, height: 740, borderRadius: 26, background: "#fff", boxShadow: OMBRE.case, padding: "26px 28px", boxSizing: "border-box" }}><div style={{ fontSize: 30, ...TITRE, marginBottom: 12 }}>Cette nuit</div><FilNuit w={574} h={672} de={8} /></div></div>
  </Fenetre></div></Derive></>);
const P: [React.FC, "ref1" | "ref2" | "ref3" | "ref5"][] = [[Ventes, "ref2"], [Factures, "ref3"], [AValider, "ref3"], [Bord, "ref1"], [Agents, "ref1"], [Banque, "ref2"], [Stock, "ref3"], [Fen, "ref5"]];
export const DUREE_CARTES = T * P.length;
export const DemoCartes: React.FC = () => <AbsoluteFill>{P.map(([X, c], i) => <AvecCharte key={i} charte={c}><Plan de={i * T} duree={T}><X /></Plan></AvecCharte>)}</AbsoluteFill>;
