import { FileText, Landmark, PackageCheck, Pause, Phone, PhoneMissed, PhoneOff, ReceiptText, Search } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Mots, Morceau } from "../kit/Mots";
import { Curseur, Tuile } from "../kit/Objets";
import { Paysage } from "../kit/Scene";
import { AppelEnCours, Barre, BoutonNoir, BoutonRond, Carte, Champ, Ligne, Liste, Rond, Roue, S, Secteur, texte } from "../kit/Sobre";
import { AvecCharte, INTER, Plan, useCharte } from "../kit/theme";

/**
 * L'ÉTALON, deuxième dessin. Neuf images posées sur l'histoire du film 3.
 * Le premier dessin (tuiles en dégradé, mini-graphiques, cases grises) a été refusé par Teo le 22/12 : « ça fait pas pro ».
 * Celui-ci reprend des composants 21st.dev (voir Sobre.tsx). Règles : fond blanc ou paysage, une phrase, une carte au filet fin,
 * un noir, deux gris, une seule couleur, posée à un seul endroit par image.
 */
const T = 80;
export const Titre: React.FC<{ m: Morceau[]; y?: number; taille?: number; clair?: boolean }> = ({ m, y = 84, taille = 96, clair }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", filter: clair ? "drop-shadow(0 3px 18px rgba(8,36,52,.28))" : undefined }}><Mots de={0} taille={taille} police={INTER} couleur={clair ? "#ffffff" : S.encre} morceaux={m} /></div>
);
export const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
export const Blanc = () => <AbsoluteFill style={{ background: "#fff" }} />;
/** Le ciel un peu plus dense derrière la phrase : le blanc reste lisible sur un nuage. */
export const OMBRE_CIEL = "linear-gradient(180deg, rgba(18,72,100,.16), rgba(18,72,100,.13) 52%, rgba(18,72,100,0) 72%)";
const trait = { size: 40, strokeWidth: 2, color: S.encre }, traitGris = { size: 42, strokeWidth: 2, color: S.gris };

/** 1. Le paysage net, une phrase, une personne. */
const Un = () => (<><Paysage nom="nuages" flou={1.2} teinte={OMBRE_CIEL} />
  <Titre clair y={300} taille={104} m={["Vous avez embauché", { el: <span style={{ ...texte, display: "inline-flex", alignItems: "center", gap: 18, marginLeft: 16, height: 120, borderRadius: 60, background: "#fff", padding: "0 42px 0 18px", fontSize: 92, fontWeight: 600, letterSpacing: "-0.045em" }}><Rond nom="Claire Morel" taille={86} />Claire</span>, poids: 4 }, "\npour parler à vos clients."]} /></>);

/** 2. Lundi. Le formulaire. */
const Deux = () => (<><Blanc /><Titre m={["Lundi, elle a ressaisi des factures."]} />
  <Centre y={262}><Carte w={1060} style={{ padding: "50px 54px 54px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 40, fontWeight: 600 }}>Nouvelle facture<span style={{ color: S.gris, fontWeight: 400, fontSize: 36 }}>4 sur 12</span></div>
    <div style={{ margin: "40px 0 36px" }}><Champ libelle="Fournisseur" valeur="Papeteries Dumas" /></div>
    <div style={{ display: "flex", gap: 32, marginBottom: 46 }}><Champ libelle="Échéance" valeur="31/12/2026" /><Champ libelle="Montant TTC" valeur="2 496,0" actif /></div>
    <BoutonNoir>Enregistrer</BoutonNoir>
  </Carte></Centre></>);

/** 3. Mardi. Trois numéros proches, jamais le bon. */
const Trois = () => (<><Blanc /><Titre m={["Mardi, elle a cherché un bon de livraison."]} />
  <Centre y={284}><Carte w={1160}>
    <div style={{ height: 134, display: "flex", alignItems: "center", gap: 28, padding: "0 50px", fontSize: 46, fontWeight: 500, borderBottom: `2px solid ${S.filet}` }}><Search size={44} color={S.gris} strokeWidth={2} /><span>BL-0871</span><span style={{ width: 3, height: 54, background: S.encre, marginLeft: -20 }} /><span style={{ marginLeft: "auto", fontSize: 34, fontWeight: 400, color: S.gris }}>Aucun résultat</span></div>
    <div style={{ padding: "12px 50px 18px" }}>{[["Atelier Bertin", "BL-0870", "27 nov."], ["Roux Conseil", "BL-0817", "12 nov."], ["Menuiserie Roux", "BL-0781", "4 nov."]].map(([nom, ref, quand], i) => <Ligne key={ref} icone={<FileText {...trait} />} nom={nom} sous={ref} droite={quand} filet={i > 0} />)}</div>
  </Carte></Centre></>);

/** 4. Mercredi. L'appel manqué. */
const Quatre = () => { const a = useCharte().accent; return (<><Blanc />
  <Titre y={250} m={["Mercredi, un client a appelé.\n", { t: "Claire n’a pas décroché.", couleur: S.clair }]} />
  <Centre y={590}><Carte w={1060} style={{ display: "flex", alignItems: "center", gap: 34, padding: "40px 54px 40px 44px" }}><Rond nom="Roux Conseil" taille={112} /><div style={{ flex: 1 }}><div style={{ fontSize: 44, fontWeight: 600 }}>Roux Conseil</div><div style={{ fontSize: 36, color: a, marginTop: 8 }}>Appel manqué</div></div><span style={{ fontSize: 36, color: S.gris }}>10 h 42</span><PhoneMissed size={48} color={a} strokeWidth={2} /></Carte></Centre></>); };

/** 5. Omega prend la liste. */
export const Omega = () => <span style={{ display: "inline-flex", alignItems: "center", gap: 20, transform: "translateY(-5px)" }}><Tuile taille={88} eclat={0} />Omega</span>;
const Cinq = () => (<><Blanc /><Titre m={[{ el: <Omega />, poids: 4 }, "s’occupe du reste."]} />
  <Centre y={276}><Liste w={1160} titre="La liste de Claire" taches={[
    { nom: "Saisir les factures", valeur: "12 lues", debut: -60, fin: -30 }, { nom: "Retrouver le bon de livraison", valeur: "BL-0871", debut: -50, fin: -20 },
    { nom: "Rapprocher la banque", valeur: "9 lignes sur 12", debut: 0, fin: 999, avancement: 0.75 }, { nom: "Préparer le devis", debut: 999, fin: 9999 }]} /></Centre></>);

/** 6. La même liste, vue de près. La roue tourne d'une tâche à l'autre et finit sur le client. */
export const ic = (I: typeof Phone) => (couleur: string, taille: number) => <I size={taille} color={couleur} strokeWidth={1.6} />;
const SECTEURS: Secteur[] = [{ icone: ic(ReceiptText), nom: "Factures", sous: "12 lues" }, { icone: ic(PackageCheck), nom: "Livraison", sous: "BL-0871 retrouvé" }, { icone: ic(Landmark), nom: "Banque", sous: "9 lignes sur 12" }, { icone: ic(FileText), nom: "Devis", sous: "Prêt à relire" }, { icone: ic(Phone), nom: "Client", sous: "Pour Claire" }];
const Six = () => (<><Blanc /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}><Roue R={410} secteurs={SECTEURS} choix={2} /></AbsoluteFill></>);

/** 7. Jeudi. Le même client, et Claire au bout du fil. */
const Sept = () => (<><Paysage nom="nuages" flou={26} teinte={OMBRE_CIEL} /><Titre clair y={132} m={["Jeudi, un client a appelé.\nClaire a décroché."]} />
  <Centre y={470}><AppelEnCours w={1020} titre="Roux Conseil" sous="en ligne avec Claire" duree="4:12" icone={<Phone size={42} strokeWidth={2} />} lignes={[{ icone: <PackageCheck {...traitGris} />, nom: "Bon BL-0871 retrouvé", valeur: "cette nuit" }, { icone: <FileText {...traitGris} />, nom: "Devis prêt à relire", valeur: "cette nuit" }]}
    boutons={<><BoutonRond icone={<Pause size={38} strokeWidth={2.2} />}>Attente</BoutonRond><BoutonRond accent icone={<PhoneOff size={38} strokeWidth={2.2} />}>Raccrocher</BoutonRond></>} /></Centre></>);

/** 8. La phrase qui referme la première. */
const Huit = () => (<><Paysage nom="nuages" flou={1.2} dx={-60} teinte={OMBRE_CIEL} /><Titre clair y={360} taille={104} m={["Vous l’aviez embauchée pour ça."]} /></>);

/** 9. La signature. */
export const Signature: React.FC<{ phrase: string }> = ({ phrase }) => (<><Blanc />
  <Centre y={262}><div style={{ ...texte, display: "flex", alignItems: "center", gap: 40, fontWeight: 600, fontSize: 196, letterSpacing: "-0.055em", lineHeight: 1 }}><Tuile taille={180} eclat={0} />Omega</div></Centre>
  <Titre y={506} taille={72} m={[phrase]} />
  <Centre y={680}><Barre w={900} gauche="omegaai.fr" bouton="Réserver un appel" /></Centre>
  <Centre y={846}><span style={{ ...texte, fontSize: 34, color: S.gris }}>30 minutes, offertes.</span></Centre>
  <Curseur type="main" taille={58} cles={[{ f: 0, x: 1290, y: 762 }]} /></>);

const Neuf = () => <Signature phrase="Le logiciel qui travaille pour vous." />;
const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf];
export const DUREE_ETALON = T * P.length;
export const Etalon: React.FC = () => <AbsoluteFill><AvecCharte charte="ref1">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
