import { Banknote, FileText, FolderOpen, Landmark, Package, ReceiptText, Truck, type LucideIcon } from "lucide-react";
import React from "react";
import { Boite, Curseur, ENCRE, FILET, GRIS, SARCELLE, Scene, T, VIF, arrive, balayage, borne, fondu, piste, useS } from "./base";

/* ——— 13,8 à 16,4 s · les étapes (image 15,5). Départ : 21st.dev 28391, « Chain of Thought ». ——— */
type Etape = { I: LucideIcon; y: number; mot: string; l1: string; l2?: string; tag: string; T: LucideIcon; lueur?: number; b: number };
/** y : ligne de base de la première ligne, relevée. L'étiquette suit le dernier mot. */
const ETAPES: Etape[] = [
  { I: Truck, y: 138, mot: "Retrouve", l1: " le bon de livraison BL-0871 de la commande", l2: "de Lemaire SAS :", tag: "Livraison", T: Truck, b: 0.62 },
  { I: Package, y: 250, mot: "Compare", l1: " le stock des deux dépôts :", tag: "Stock", T: Package, b: 1 },
  { I: ReceiptText, y: 330, mot: "Relit", l1: " la facture F-2054 et le devis D-0312", l2: "pour vérifier qu'ils concordent :", tag: "Ventes", T: FileText, lueur: 1, b: 0.7 },
  { I: Landmark, y: 432, mot: "Vérifie", l1: " en banque le paiement de cette facture,", l2: "attendu le 22 décembre :", tag: "Banque", T: Banknote, lueur: 1, b: 0.45 },
  { I: FolderOpen, y: 546, mot: "Rassemble", l1: " le tout dans un seul dossier, celui du client :", tag: "Clients", T: FolderOpen, b: 0.25 },
];
const Etiquette: React.FC<{ txt: string; I: LucideIcon; lueur?: number; o: number }> = ({ txt, I, lueur, o }) => (
  <span style={{ height: 27, marginLeft: 16, letterSpacing: 0, verticalAlign: 3, lineHeight: "24px", padding: "0 11px 0 9px", borderRadius: 14, display: "inline-flex", alignItems: "center", gap: 7, opacity: o, transform: `scale(${0.9 + 0.1 * o})`, transformOrigin: "0 50%", background: "#faf9f6", border: `1.2px solid ${lueur ? "#c5dfdc" : "#e6e2de"}`, boxShadow: lueur ? "0 0 9px rgba(47,176,168,.42), 0 0 2px rgba(47,176,168,.4)" : "0 0 7px rgba(47,176,168,.10)", fontSize: 15.5, color: "#8b8782" }}><I size={15} strokeWidth={1.8} color="#8b8782" />{txt}</span>
);
const Etapes: React.FC = () => {
  const s = useS(), monte = piste(s, [[16.12, 0], [16.5, -60], [16.8, -420]]);
  return <div style={{ position: "absolute", inset: 0, transform: `translateY(${monte}px)`, filter: monte < -8 ? "url(#file7)" : undefined }}>
    <T x={180} y={70} t={18.4} c="#5f5c57" e={0.006} style={{ opacity: fondu(s, 13.75, 0.15) }}>Recherche en cours</T>
    {ETAPES.map((e, i) => { const d = 13.85 + i * 0.28, a = fondu(s, d, 0.2), tag = <Etiquette txt={e.tag} I={e.T} lueur={e.lueur} o={arrive(s, d + 0.3, 0.3)} />; return <div key={i} style={{ opacity: a, transform: `translateY(${(1 - arrive(s, d, 0.35)) * 12}px)` }}>
      <e.I size={21} strokeWidth={1.9} color="#77736e" style={{ position: "absolute", left: 180.5, top: e.y - 19.5 }} />
      <T x={228} y={e.y} t={27.3} e={0.012}><span style={balayage(e.b, SARCELLE, ENCRE, VIF, 40)}>{e.mot}</span><span style={{ whiteSpace: "pre" }}>{e.l1}</span>{e.l2 ? null : tag}</T>
      {e.l2 ? <T x={228} y={e.y + 35} t={27.3} e={0.012}>{e.l2}{tag}</T> : null}
    </div>; })}
  </div>;
};

/* ——— 16,4 à 18,5 s · le défilement flou (image 17,25) ——— */
const HAUT = ["Lecture du bon de livraison BL-0871", "38 articles sortis du stock", "Dépôt nord et dépôt sud à jour"], BAS = ["Devis D-0312 accepté", "Bon de livraison BL-0871 créé", "Stock mis à jour dans les deux dépôts", "Facture F-2054 prête", "Écriture passée en comptabilité", "Règlement attendu le 22 décembre"];
const Defile: React.FC = () => {
  const s = useS(), y = piste(s, [[16.45, 900], [17.25, 0], [17.6, -345], [18.1, -700], [18.5, -720]]), v = Math.abs(piste(s + 0.02, [[16.45, 900], [17.25, 0], [17.6, -345], [18.1, -700], [18.5, -720]]) - y);
  const ligne = (txt: string, yy: number) => <React.Fragment key={yy}><FileText size={19} strokeWidth={2} color="#6d6964" style={{ position: "absolute", left: 240, top: yy - 10 }} /><T x={287} y={yy + 8} t={25} c="#4a4843">{txt}</T></React.Fragment>;
  return <div style={{ position: "absolute", inset: 0, transform: `translateY(${y}px)`, filter: v > 3 ? "url(#file7)" : undefined }}>
    <Boite x={195.5} y={-40} l={1.3} h={220} f="#d3cfca" /><Boite x={195.5} y={280} l={1.3} h={365} f="#d3cfca" />
    {HAUT.map((t, i) => ligne(t, 9 + i * 50.5))}
    <T x={246} y={176} t={19} c="#6d6964">1 étape de plus</T>
    <FolderOpen size={20} strokeWidth={2} color="#6d6964" style={{ position: "absolute", left: 189, top: 240 }} /><T x={233} y={258} t={25} c="#4a4843">Dossier de Lemaire SAS</T>
    {BAS.map((t, i) => ligne(t, 313 + i * 54.6))}
    <T x={190} y={692} t={36} serif>Tout concorde. La réponse est prête.</T>
  </div>;
};

/* ——— 18,6 à 24,5 s · la phrase mot à mot, puis le tableau (images 19,5 et 22,5). Départ du tableau : 21st.dev 7469. ——— */
const PHRASE = "La commande de Lemaire SAS est livrée, sa facture est prête.".split(" ");
const COL = [183, 400, 633, 881, 1114], HAUTEUR = 82.3;
const TABLE = [["Livraison", "BL-0871", "38 articles", "Livrée"], ["Facture", "F-2054", "Devis D-0312", "Prête"], ["Règlement", "F-2054", "22 décembre", "Attendu"]];
const Reponse: React.FC = () => {
  const s = useS(), y = piste(s, [[20.55, 0], [20.9, -90], [21.2, -230], [21.9, -309], [22.9, -309], [23.2, -420], [23.6, -760], [24.2, -1180]]);
  return <div style={{ position: "absolute", inset: 0, WebkitMaskImage: "linear-gradient(180deg,rgba(0,0,0,.12) 0,rgba(0,0,0,.5) 34px,#000 84px)" }}><div style={{ position: "absolute", inset: 0, transform: `translateY(${y}px)` }}>
    <T x={200} y={345} t={36} serif>{PHRASE.map((m, i) => { const d = 18.68 + i * 0.11, p = fondu(s, d, 0.24); return <span key={i} style={{ opacity: p > 0 ? 0.24 + 0.76 * p : 0 }}>{m}{" "}</span>; })}</T>
    <T x={184} y={424} t={32.8} g={620} c={NOIRTEXTE} serif style={{ opacity: fondu(s, 20.7, 0.3) }}>Où en est chaque étape ?</T>
    <div style={{ position: "absolute", left: 183, top: 521, width: 931, height: 299, borderRadius: 8, overflow: "hidden", boxShadow: "inset 0 0 0 1.2px #d9d6d1", opacity: fondu(s, 20.9, 0.3) }}>
      <Boite x={0} y={0} l={931} h={52} f="#ededec" />
      {COL.slice(1, 4).map((x) => <Boite key={x} x={x - 183} y={0} l={1.2} h={299} f={FILET} />)}
      {[0, 1, 2].map((i) => <Boite key={i} x={0} y={52 + i * HAUTEUR} l={931} h={1.2} f={FILET} />)}
      {["Étape", "Pièce", "Détail", "État"].map((t, i) => <T key={t} x={COL[i] - 183 + 23} y={34} t={21.5} c="#55524d">{t}</T>)}
      {TABLE.map((l, i) => { const a = fondu(s, 21.2 + i * 0.16, 0.25); return l.map((t, j) => <T key={`${i}${j}`} x={COL[j] - 183 + 23} y={52 + HAUTEUR * (i + 0.5) + 8} t={23} g={i === 2 && j === 3 ? 520 : j === 0 ? 450 : 400} c={i === 2 && j === 3 ? "#17837d" : j === 0 ? ENCRE : "#4b4843"} style={{ opacity: a }}>{t}</T>); })}
    </div>
    <div style={{ opacity: fondu(s, 21.7, 0.3) }}><T x={187} y={938} t={33.5} serif>Tout est à jour, du stock à la comptabilité.</T><T x={187} y={980} t={33.5} serif>Il ne reste que le règlement, attendu le 22 décembre.</T></div>
  </div></div>;
};
const NOIRTEXTE = "#0b0b09";

/* ——— 24,5 à 32,3 s · la phrase et la pièce, puis leur flou derrière le dossier (image 26,25) ——— */
export const Piece: React.FC = () => {
  const s = useS(), mots = "Voici le dossier de Lemaire SAS, avec ce qu'il reste à recevoir :".split(" ");
  const flou = piste(s, [[26.62, 0], [26.95, 6.5], [31.9, 6.5], [32.25, 0]]), a = arrive(s, 25.85, 0.4), sort = fondu(s, 32.12, 0.22), clic = borne(1 - Math.abs(s - 26.55) / 0.1);
  return <div style={{ position: "absolute", inset: 0, filter: flou > 0.1 ? `blur(${flou}px)` : undefined, opacity: 1 - sort }}>
    <T x={184} y={264} t={37.6} e={0.014} serif>{mots.map((m, i) => { const p = fondu(s, 24.55 + i * 0.1, 0.24); return <span key={i} style={{ opacity: p > 0 ? 0.24 + 0.76 * p : 0 }}>{m}{" "}</span>; })}</T>
    <div style={{ opacity: a, transform: `translateY(${(1 - a) * 16}px) scale(${1 - 0.015 * clic})`, transformOrigin: "416px 369px" }}>
      <Boite x={182} y={320} l={469} h={98} r={19} f="linear-gradient(180deg,#f9f8f5,#f7f6f3)" style={{ boxShadow: "0 0 0 1.2px rgba(255,255,255,.9), 0 0 0 2px rgba(80,70,60,.035), 0 10px 26px rgba(80,70,60,.075)" }} />
      <FileText size={34} strokeWidth={2.1} color="#1c1c1a" style={{ position: "absolute", left: 214, top: 351.5 }} /><T x={258} y={376.5} t={22.5} c={GRIS} e={0.004}>Dossier client Lemaire SAS</T>
    </div>
    {s > 25.7 && s < 26.95 ? <Curseur x={piste(s, [[25.7, 800], [26.2, 594], [26.6, 588]])} y={piste(s, [[25.7, 520], [26.2, 368], [26.6, 366]])} k={0.47} appui={clic} /> : null}
  </div>;
};
export const Suite: React.FC = () => <>
  <svg width={0} height={0} style={{ position: "absolute" }}><filter id="file7" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur stdDeviation="0 4.5" /></filter></svg>
  <Scene de={13.75} a={16.8}><Etapes /></Scene>
  <Scene de={16.45} a={18.55}><Defile /></Scene>
  <Scene de={18.6} a={24.4}><Reponse /></Scene>
  <Scene de={24.5} a={32.4}><Piece /></Scene>
</>;
