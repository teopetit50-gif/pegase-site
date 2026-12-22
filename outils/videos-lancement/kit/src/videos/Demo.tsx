import React from "react";
import { AbsoluteFill } from "remotion";
import { Banknote, BookOpen, Boxes, FileText, Inbox, Landmark, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Mots } from "../kit/Mots";
import { Badge, Bulle, Curseur, Ecrin, Morph, Pilule, Rouleau, Tuile } from "../kit/Objets";
import { Grain, Papier, Paysage, Poussee, Tache, Touches } from "../kit/Scene";
import { ListeAgents, Reseau, TableauDeBord } from "../kit/Logiciel";
import { AvecCharte, C, E, INTER, mix, MONO, p, PIXEL, Plan, SERIF, useF } from "../kit/theme";

/** Planche de contrôle du kit : un plan par charte, 60 images (base 30) chacun. À regarder avant de commencer, à ne pas livrer. */
const centre: React.CSSProperties = { alignItems: "center", justifyContent: "center" };
const Collines = () => { const f = useF(); return <Paysage nom="collines" zoom={1 + f * 0.0012} trame={1} />; };
const Liste = () => { const f = useF(); return (<>
  <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}><Mots de={2} taille={92} morceaux={["La banque. Les mails. ", { t: "Les factures.", accent: true }]} /></AbsoluteFill>
  <Morph cles={[{ f: 0, x: 960, y: 560, w: 1240, h: 400, r: 40 }, { f: 12, x: 960, y: 600, w: 1120, h: 660, r: 40 }]}>{() => <ListeAgents w={1120} titre={<><Tuile taille={40} eclat={0} />Cette nuit</>} etiquette="LE TRAVAIL QUI REVIENT" etat="En cours" avancement={p(f, 4, 70, (x) => x)} taches={[{ icone: <Landmark size={28} />, nom: "Banque", detail: "9 lignes rapprochées", debut: 6, fin: 20 }, { icone: <Inbox size={28} />, nom: "Mails", detail: "3 réponses prêtes", debut: 22, fin: 36 }, { icone: <FileText size={28} />, nom: "Factures", detail: "12 lues", debut: 38, fin: 60 }, { icone: <Boxes size={28} />, nom: "Stock", detail: "1 commande prête", debut: 90, fin: 99 }]} />}</Morph>
  <Bulle de={26} x={1500} y={430} titre="Tout est prêt à valider." />
  <Curseur cles={[{ f: 16, x: 1700, y: 1000 }, { f: 38, x: 1380, y: 640 }]} clics={[42]} type="main" />
  <div style={{ position: "absolute", left: 290, top: mix(430, 670, p(f, 20, 34, E.recul)) }}><Tuile taille={84} /></div>
</>); };
const Ouverture = () => { const f = useF(); return (<><Paysage nom="calme" zoom={1 + f * 0.001} />
  <AbsoluteFill style={{ alignItems: "center", paddingTop: 300 }}><Mots de={0} taille={56} couleur="#fff" morceaux={["Vos équipes gèrent ", { el: <Pilule h={92} verre reflet={24} style={{ fontSize: 50 }}><Tuile taille={46} eclat={0} /><Rouleau police={MONO} graisse={700} taille={48} couleur="#fff" chiffres={2} valeur={(x) => mix(2, 10, p(x, 4, 34, E.doux))} /></Pilule> }, " logiciels."]} /></AbsoluteFill>
  <div style={{ position: "absolute", left: 62, bottom: 50, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: ".24em", color: "rgba(255,255,255,.85)" }}>OUTILS · EN DIRECT</div></>); };
export const Demo: React.FC = () => (
  <AbsoluteFill>
    <AvecCharte charte="ref3">
      <Plan duree={60}><Collines /><Poussee duree={60}><AbsoluteFill style={{ alignItems: "center", paddingTop: 170 }}><Mots de={2} taille={66} couleur="#fff" morceaux={["Votre entreprise tourne sur"]} />
        <div style={{ display: "flex", color: "#fff", textShadow: "0 6px 30px rgba(20,40,60,.3)" }}><Rouleau police={SERIF} valeur={(x) => mix(2, 10, p(x, 4, 30, E.doux))} chiffres={2} taille={300} couleur="#fff" apres=" logiciels" /></div></AbsoluteFill></Poussee></Plan>
      <Plan de={60} duree={60}><Paysage nom="calme" flou={30} voile={0.62} couleurVoile="#eaf0f3" /><AbsoluteFill style={{ alignItems: "center", paddingTop: 80 }}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Badge taille={28}>NOUVEAU</Badge><Mots mode="tape" de={2} taille={76} morceaux={["Toute l’entreprise. Au même endroit."]} /></div></AbsoluteFill>
        <Reseau cx={960} cy={600} de={0} onde={44} noeuds={[{ nom: "Ventes", detail: "42 factures", x: 480, y: 380, de: 5, icone: <TrendingUp size={27} /> }, { nom: "Stock", detail: "2 dépôts", x: 1440, y: 380, de: 8, icone: <Boxes size={27} /> }, { nom: "Achats", detail: "9 factures reçues", x: 400, y: 610, de: 11, icone: <ShoppingCart size={27} /> }, { nom: "Banque", detail: "à jour ce matin", x: 1520, y: 610, de: 14, icone: <Landmark size={27} /> }, { nom: "Équipe", detail: "5 rôles", x: 480, y: 840, de: 17, icone: <Users size={27} /> }, { nom: "Comptabilité", detail: "novembre", x: 1440, y: 840, de: 20, icone: <BookOpen size={27} /> }]} /></Plan>
    </AvecCharte>
    <AvecCharte charte="ref1">
      <Plan de={120} duree={60}><Papier><Touches onde={2} ox={1500} oy={800} /></Papier><Liste /></Plan>
      <Plan de={180} duree={60}><Papier><Touches /></Papier><AbsoluteFill style={{ alignItems: "center", paddingTop: 46 }}><Mots de={0} taille={84} morceaux={["Le travail est fait.\n", { t: "Il vous reste à valider.", accent: true }]} />
        <div style={{ marginTop: 40 }}><TableauDeBord w={1600} titre="Ce matin" sous="Votre entreprise · 8 h 02" indicateurs={[{ icone: <TrendingUp size={30} />, nom: "Ventes", mention: "CE MOIS-CI", valeur: "128 400 €", points: [2, 3, 3.4, 4.6, 6, 7], de: 2 }, { icone: <Banknote size={30} />, nom: "Banque", mention: "SOLDE", valeur: "54 210 €", points: [3, 3.2, 4, 3.8, 5, 6], de: 6 }, { icone: <FileText size={30} />, nom: "À valider", mention: "CETTE NUIT", valeur: "29", points: [1, 2, 2.2, 3, 4, 6], de: 10 }]} /></div></AbsoluteFill></Plan>
    </AvecCharte>
    <AvecCharte charte="ref2">
      <Plan de={240} duree={60}><Ouverture /></Plan>
      <Plan de={300} duree={60}><Papier /><AbsoluteFill style={centre}><Mots de={0} taille={104} morceaux={["Un ERP range.\nUn ", { el: <Pilule h={126} reflet={30} style={{ fontSize: 78 }}><Tuile taille={80} eclat={0.2} />ERX</Pilule> }, " exécute."]} /></AbsoluteFill></Plan>
      <Plan de={360} duree={60}><Papier /><Tache de={4}><Paysage nom="calme" zoom={1.02} flou={12} /></Tache><AbsoluteFill style={{ ...centre, paddingBottom: 120 }}><Ecrin taille={280} /></AbsoluteFill></Plan>
    </AvecCharte>
    <AvecCharte charte="ref5">
      <Plan de={420} duree={60}><Papier><Touches cote={108} /></Papier><AbsoluteFill style={{ paddingLeft: 110, paddingTop: 160 }}><Mots mode="tape" de={0} taille={76} aligne="left" police={PIXEL} graisse={400} chasse={0} morceaux={["Vos réglages"]} bloc={false} /><Mots de={14} taille={76} aligne="left" police={INTER} morceaux={["en direct."]} /></AbsoluteFill></Plan>
    </AvecCharte>
    <Grain force={0.03} />
  </AbsoluteFill>
);
