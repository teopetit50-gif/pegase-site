import { ArrowLeft, Banknote, Building2, Calculator, FileCheck2, Package, ReceiptText, Truck, type LucideIcon } from "lucide-react";
import React from "react";
import { Bande, Boite, CANARD, CANARD2, CLAIR, CREME, ENCRE, GRIS, GRISE, Scene, T, TRAIT, arrive, borne, fondu, piste, useS } from "./base";

/**
 * 27,0 à 32,3 s · le document qui s'ouvre (images 27,75, 28,9, 30,5 et 31,75). Scène redessinée : c'est la fiche client d'Omega
 * (components/espace2/lin/FicheClient.tsx : retour, tuile, nom, onglets, lignes, volet « Détails »), dans la fenêtre claire de l'extrait
 * (extrait/logiciel.tsx) : bande aux trois points, filets, fond crème. Ni liste à gauche, ni pavé sombre.
 * La caméra est celle de l'exemple : elle entre ×1,51, glisse à droite, descend jusqu'à la ligne surlignée. Lignes : 21st.dev 29394 (icône, titre, valeur à droite, filet) et le produit.
 * Données : « Une saisie, à jour partout », publiées sur omegaai.fr/gestion.
 */
export const LIGNES_DOSSIER: [LucideIcon, string, string, string][] = [
  [FileCheck2, "Devis accepté", "D-0312", "Ventes"],
  [Truck, "Bon de livraison créé", "BL-0871", "Stock"],
  [Package, "Stock mis à jour", "2 dépôts", "Stock"],
  [ReceiptText, "Facture prête", "F-2054", "Ventes"],
  [Calculator, "Écriture passée en comptabilité", "F-2054", "Comptabilité"],
  [Banknote, "Règlement attendu le 22 décembre", "F-2054", "Banque"],
];
const DETAILS: [string, string][] = [["Client", "Lemaire SAS"], ["Devis", "Accepté"], ["Livraison", "Livrée"], ["Articles", "38"], ["Dépôts", "2"], ["Facture", "Prête"], ["Règlement", "Attendu"]];
export const L = 903, H = 519, VOLET = 622, L0 = 143, HL = 61, BANDE = 32;
/** La fiche, dans son repère à l'échelle 1 (903 × 519). */
export const Fiche: React.FC<{ surligne?: number }> = ({ surligne = 1 }) => <>
  <Boite x={0} y={0} l={L} h={H} f="#fff" /><Bande l={L} h={BANDE} k={0.88} />
  <ArrowLeft size={14} strokeWidth={2} color={GRIS} style={{ position: "absolute", left: 70, top: BANDE / 2 - 7 }} /><T x={90} y={BANDE / 2 + 5} t={14} c={GRIS} g={450}>Clients</T>
  <Boite x={26} y={47} l={36} h={36} r={9} f={GRISE} style={{ display: "grid", placeItems: "center" }}><Building2 size={19} strokeWidth={1.9} color="#55575b" /></Boite>
  <T x={74} y={74.5} t={26} g={600} e={-0.02}>Lemaire SAS</T>
  <div style={{ position: "absolute", left: 18, top: 97, display: "flex", gap: 2 }}>{["Commande", "Factures", "Règlements", "Pièces"].map((t, i) => <span key={t} style={{ height: 31, padding: "0 11px", borderRadius: 8, display: "flex", alignItems: "center", fontSize: 15.2, fontWeight: i ? 400 : 520, background: i ? "transparent" : GRISE, color: i ? GRIS : ENCRE }}>{t}</span>)}</div>
  <Boite x={0} y={L0 - 6} l={VOLET} h={1} f={TRAIT} />
  {LIGNES_DOSSIER.map(([I, t, num, ou], i) => { const y = L0 + i * HL, der = i === 5; return <React.Fragment key={t}>
    {der ? <Boite x={12} y={y + 1} l={VOLET - 24} h={HL - 5} r={10} f={CLAIR} style={{ opacity: surligne }} /> : i ? <Boite x={27} y={y - 1.5} l={VOLET - 54} h={1} f={TRAIT} /> : null}
    <I size={19} strokeWidth={1.9} color={der ? CANARD : "#8b8d90"} style={{ position: "absolute", left: 28, top: y + 19.5 }} />
    <T x={62} y={y + 34.5} t={15.6} c={der ? CANARD2 : GRIS}>{num}</T>
    <T x={190} y={y + 34.5} t={16.5} g={der ? 540 : 400} c={der ? CANARD2 : "#3b3934"}>{t}</T>
    <T x={VOLET - 28} y={y + 34.5} t={15.6} a="d" c={der ? CANARD2 : GRIS}>{ou}</T>
  </React.Fragment>; })}
  <Boite x={VOLET} y={BANDE} l={L - VOLET} h={H - BANDE} f={CREME} style={{ boxShadow: `inset 1px 0 0 ${TRAIT}` }} />
  <T x={VOLET + 24} y={71} t={17} g={600}>Détails</T>
  {DETAILS.map(([a, b], i) => <React.Fragment key={a}><T x={VOLET + 24} y={L0 + 34.5 + (i - 1) * HL} t={15.2} c={GRIS}>{a}</T><T x={VOLET + 124} y={L0 + 34.5 + (i - 1) * HL} t={15.2} g={i === 0 ? 540 : 400}>{b}</T></React.Fragment>)}
</>;

const Ouvre: React.FC = () => {
  const s = useS(), e = arrive(s, 27.02, 0.55), sort = fondu(s, 31.98, 0.26);
  const k = piste(s, [[27.02, 0.9], [27.4, 0.992], [27.7, 1], [28.05, 1.01], [28.33, 1.3], [28.6, 1.49], [28.8, 1.51], [31.9, 1.51], [32.25, 1.2]]);
  const x = piste(s, [[27.02, 232], [27.4, 190.5], [27.7, 187], [28.05, 187.5], [28.6, 214], [28.8, 217], [29.45, 217], [29.8, -60], [30.1, -240], [30.3, -254.6]]), y = piste(s, [[27.02, 150], [27.4, 68], [27.7, 61], [28.05, 62], [28.6, 122], [28.8, 128], [31.05, 128], [31.4, -110], [31.75, -239], [31.95, -246]]);
  return <div style={{ position: "absolute", left: 0, top: 0, width: L, height: H, transform: `translate(${x}px,${y}px) scale(${k})`, transformOrigin: "0 0", opacity: borne(e * 1.4) * (1 - sort) }}>
    <Boite x={-10} y={-11} l={L + 22} h={H + 41} r={20} f="rgba(70,70,68,.042)" style={{ boxShadow: "0 0 26px rgba(70,70,68,.03)" }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: 11, overflow: "hidden", boxShadow: "0 0 0 1px rgba(90,80,70,.06)" }}><Fiche /></div>
  </div>;
};
export const Dossier: React.FC = () => <Scene de={27.02} a={32.26}><Ouvre /></Scene>;
