import { Calculator, Folder, Landmark, Moon, Package, ShieldAlert, ShoppingCart, Sun, TrendingUp } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Tuile } from "../kit/Objets";
import { Paysage } from "../kit/Scene";
import { Agent, Barre, BoutonGris, BoutonNoir, Carte, Ecran, Liste, Question, Roue, S, Secteur, Signe, texte } from "../kit/Sobre";
import { AvecCharte, Plan, useCharte } from "../kit/theme";
import { Blanc, Centre, ic, Omega, OMBRE_CIEL, Signature, Titre } from "./Etalon";

/**
 * LE FILM DE PRÉSENTATION. Le sujet est le produit, pas une employée (retour de Teo du 22/12 : « j'aime pas le sujet »).
 * Construction des films qu'il a validés (Commas, Spark) : une phrase sur ce qui existe, le nom, puis une capacité par plan.
 * Toutes les données sont déjà publiées sur omegaai.fr : six modules, Loca Pro et ses 2 140 € suspendus, 12 cartouches sur deux dépôts, BL-0871.
 */
const T = 80;
const m = { size: 34, strokeWidth: 2 };
const Un = () => (<><Paysage nom="nuages" flou={1.2} teinte={OMBRE_CIEL} /><Titre clair y={360} taille={104} m={["Votre logiciel enregistre le travail."]} /></>);

const FAIT = [["12 factures fournisseurs lues", "Achats", 0], ["9 lignes de banque rapprochées", "Banque", 0], ["Bon BL-0871 retrouvé", "Stock", 0], ["Commande de cartouches préparée", "Achats", 0], ["RIB modifié chez Loca Pro", "À décider", 1]] as const;
const Deux = () => { const a = useCharte().accent; return (<><Blanc /><Titre y={92} m={[{ el: <Omega />, poids: 4 }, "le fait."]} />
  <Centre y={290}><Ecran w={1500} h={800} ici={0} marque={<><Tuile taille={46} eclat={0} />Omega</>} titre="Ce matin" droite="8 h 00" menu={[{ icone: <Sun {...m} />, nom: "Aujourd’hui" }, { icone: <TrendingUp {...m} />, nom: "Ventes" }, { icone: <ShoppingCart {...m} />, nom: "Achats" }, { icone: <Package {...m} />, nom: "Stock" }, { icone: <Landmark {...m} />, nom: "Banque" }, { icone: <Calculator {...m} />, nom: "Comptabilité" }, { icone: <Folder {...m} />, nom: "Documents" }]}>
    {FAIT.map(([nom, ou, k], i) => <div key={nom} style={{ display: "flex", alignItems: "center", gap: 26, height: 118, borderTop: i ? `2px solid ${S.filet}` : undefined, fontSize: 38 }}>{k ? <ShieldAlert size={50} color={a} strokeWidth={1.8} /> : <Signe taille={50} debut={-60} fin={-20} />}<span style={{ flex: 1, fontWeight: 500 }}>{nom}</span><span style={{ fontSize: 34, color: k ? a : S.gris }}>{ou}</span></div>)}
  </Ecran></Centre></>); };

const MODULES: Secteur[] = [{ icone: ic(TrendingUp), nom: "Ventes", sous: "Devis et factures" }, { icone: ic(ShoppingCart), nom: "Achats", sous: "Commandes" }, { icone: ic(Package), nom: "Stock", sous: "Tous vos dépôts" }, { icone: ic(Landmark), nom: "Banque", sous: "Rapprochée" }, { icone: ic(Calculator), nom: "Compta", sous: "À jour" }, { icone: ic(Folder), nom: "Documents", sous: "Classés" }];
const Trois = () => (<><Blanc /><Titre y={62} m={["Toute votre entreprise, au même endroit."]} /><Centre y={236}><Roue R={350} secteurs={MODULES} choix={2} /></Centre></>);

const Quatre = () => (<><Blanc /><Titre m={["Une commande arrive. Tout suit."]} />
  <Centre y={276}><Liste w={1160} titre="Commande de Roux Conseil" taches={[{ nom: "Réserver le stock", valeur: "Dépôt nord", debut: -60, fin: -30 }, { nom: "Préparer le bon de livraison", valeur: "BL-0871", debut: -50, fin: -20 }, { nom: "Préparer la facture", valeur: "En cours", debut: 0, fin: 999, avancement: 0.6 }, { nom: "Passer l’écriture comptable", debut: 999, fin: 9999 }]} /></Centre></>);

const Cinq = () => (<><Blanc /><Titre m={["Ses agents font le travail qui revient."]} />
  <Centre y={276}><div style={{ width: 1160, display: "flex", flexDirection: "column", gap: 18 }}>
    <Agent nom="Factures fournisseurs" ou="Achats" etat="12 lues" debut={-60} fin={-20} /><Agent nom="Demandes clients" ou="Ventes" etat="Réponses prêtes" debut={-60} fin={-10} /><Agent nom="Rapprochement" ou="Banque" etat="9 lignes sur 12" debut={0} fin={999} avancement={0.75} /><Agent nom="Clients inactifs" ou="Ventes" etat="Ensuite" debut={999} fin={9999} />
  </div></Centre></>);

const Six = () => (<><Blanc /><Titre y={190} m={["Même la nuit."]} />
  <Centre y={376}><span style={{ ...texte, fontSize: 340, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1, fontFeatureSettings: '"tnum" 0' }}>02:18</span></Centre>
  <Centre y={792}><span style={{ ...texte, display: "flex", alignItems: "center", gap: 22, fontSize: 42, color: S.gris }}><Moon size={42} strokeWidth={2} />Les agents travaillent</span></Centre></>);

const Sept = () => { const a = useCharte().accent; return (<><Blanc /><Titre m={["Rien ne part sans votre accord."]} />
  <Centre y={284}><Carte w={1060} style={{ padding: "52px 56px 56px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 38, fontWeight: 500, color: a }}><ShieldAlert size={46} strokeWidth={1.9} />RIB modifié chez Loca Pro</div>
    <div style={{ fontSize: 132, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1, margin: "44px 0 22px" }}>2 140 €<span style={{ fontSize: 44, fontWeight: 400, letterSpacing: "-0.02em", color: S.gris, marginLeft: 24 }}>suspendus</span></div>
    <div style={{ fontSize: 38, color: S.gris, lineHeight: 1.4, marginBottom: 50 }}>En douze mois, aucun paiement vers ce compte.</div>
    <div style={{ display: "flex", gap: 22 }}><BoutonGris style={{ flex: 1 }}>Voir le détail</BoutonGris><BoutonNoir style={{ flex: 1 }}>Vérifier le RIB</BoutonNoir></div>
  </Carte></Centre></>); };

const Huit = () => (<><Blanc /><Titre m={["Posez-lui une question."]} />
  <Centre y={300}><div style={{ width: 1160, display: "flex", flexDirection: "column", gap: 56 }}><Question>Combien de cartouches noires en stock ?</Question>
    <div style={{ ...texte, display: "flex", gap: 28, fontSize: 42, lineHeight: 1.4 }}><Tuile taille={64} eclat={0} /><div><div style={{ fontSize: 112, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 0.8, marginBottom: 34 }}>12</div>Huit au dépôt nord, quatre au dépôt sud.</div></div>
    <Barre w={1160} gauche="Écrire à Omega" bouton="Envoyer" /></div></Centre></>);

const Neuf = () => (<><Paysage nom="nuages" flou={1.2} dx={-60} teinte={OMBRE_CIEL} /><Titre clair y={360} taille={104} m={["Vos équipes retrouvent leur métier."]} /></>);
const Dix = () => <Signature phrase="Le logiciel qui fait le travail." />;

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf, Dix];
export const DUREE_PRESENTATION = T * P.length;
export const Presentation: React.FC = () => <AbsoluteFill><AvecCharte charte="ref1">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
