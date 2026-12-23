import { Building2, Check, Landmark, Layers, PenLine, ShoppingCart, Truck, Package, Table2, ReceiptText, Calculator, LucideIcon } from "lucide-react";
import React from "react";
import { MONO } from "../../kit/theme";
import { arrive, borne, Curseur, ENCRE, GRIS, O, Rond, T } from "../extrait/base";
import { Camera, TITRE } from "../extrait/Extrait";
import { B, Bord, BOUTON, Barre, Cadre, Case, CREME2, HF, Ic, LF, Menu, Societe, trace } from "../extrait/logiciel";
import { onde } from "../film/final";
import { M, PlanI, Recul, useI } from "../film/pieces";
import { Cle, FILET, Fond, Puce } from "../film/produit";
import { piste } from "../film/suit";
import { clic, Deux, entre, F, fuit, glisse, main, monte, vient } from "./base";

/* ── Un client signe son devis : la signature se trace, l'heure s'inscrit ── */
const SIGNATURE = "M6,58C20,30 34,8 42,12C52,17 28,56 24,66C22,72 34,54 46,44C54,37 58,42 53,51C49,59 56,60 66,48C74,38 80,38 77,47C74,56 82,57 90,45C97,34 104,20 108,22C113,25 98,54 100,58C103,63 116,40 124,41C130,42 122,56 130,55C142,53 156,40 184,30";
const DETAIL: [string, string, string][] = [["Chaise de réunion", "12", "1\u00a0080,00 €"], ["Lampe de bureau", "10", "650,00 €"], ["Classeurs, lot de 5", "16", "420,00 €"]];
const DevisClient: React.FC<{ trace: number; signe: number }> = ({ trace: p, signe }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 600, borderRadius: 18, background: "#fff", color: ENCRE, boxShadow: "0 0 0 1px rgba(40,30,20,.08), 0 40px 90px -40px rgba(70,40,18,.32)" }}>
    <Rond r={17} signe="#fff" style={{ position: "absolute", left: 34, top: 33 }} /><T x={80} y={43} t={15.6} g={600}>Maison Laurent SAS</T><T x={80} y={63} t={12.8} c={GRIS}>Mobilier et fournitures</T>
    <T x={486} y={43} t={15.6} g={600} a="d">Devis D-0312</T><T x={486} y={63} t={12.8} c={GRIS} a="d">Pour Lemaire SAS</T>
    <i style={{ position: "absolute", left: 34, top: 98, width: 452, height: 34, borderRadius: 7, background: "#f8f5f1" }} /><T x={48} y={115} t={12.6} c="#7d7a76" g={500}>Article</T><T x={336} y={115} t={12.6} c="#7d7a76" g={500} a="d">Quantité</T><T x={472} y={115} t={12.6} c="#7d7a76" g={500} a="d">Montant</T>
    {DETAIL.map(([a, q, m], k) => <React.Fragment key={a}><T x={48} y={158 + k * 47} t={15.4}>{a}</T><T x={336} y={158 + k * 47} t={15.4} c="#5d5f63" a="d">{q}</T><T x={472} y={158 + k * 47} t={15.4} g={500} a="d">{m}</T><i style={{ position: "absolute", left: 34, top: 181 + k * 47, width: 452, height: 1, background: "#f0ece7" }} /></React.Fragment>)}
    <T x={48} y={302} t={15.4} c="#5d5f63">38 articles</T><T x={472} y={302} t={25} g={600} e={-0.035} a="d">{"2\u00a0150,00 €"}</T>
    <div style={{ position: "absolute", left: 34, top: 346, width: 452, height: 218, borderRadius: 13, background: "#fdfaf7", boxShadow: `inset 0 0 0 ${1 + 0.6 * signe}px ${signe > 0.5 ? "#f3b48c" : "#ebe5de"}` }}>
      <T x={22} y={30} t={14.6} g={600}>Bon pour accord</T>
      <svg width={310} height={138} viewBox="0 0 190 84" style={{ position: "absolute", left: 72, top: 38, overflow: "visible" }}><path d={SIGNATURE} fill="none" stroke="#1c2a5e" strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0 ? 1 : 0} /></svg>
      <i style={{ position: "absolute", left: 22, top: 170, width: 408, height: 1, background: "#e6dfd7" }} /><T x={22} y={194} t={13} c={GRIS}>Lemaire SAS</T>
      <div style={{ position: "absolute", right: 20, top: 181, height: 26, display: "flex", alignItems: "center", gap: 7, fontSize: 13.4, fontWeight: 550, color: "#dc7434", opacity: borne(signe * 1.6), transform: `translateY(${(1 - signe) * 8}px)` }}><Check size={15} strokeWidth={2.4} />Signé à 9 h 04</div>
    </div>
  </div>
);

/* ── Les six tâches de tout à l'heure se cochent toutes seules, à la même minute ── */
const SUITE: [LucideIcon, string, string, string, number][] = [
  [ShoppingCart, "Bon de commande", "38 articles, partis en préparation", "BC-0312", F.devis + 101], [Package, "Sortie de stock", "38 articles, dépôt nord", "−38", F.devis + 142], [Truck, "Bon de livraison", "Prévu le jeudi 26 novembre", "BL-0871", F.devis + 153],
  [Table2, "Fichier de suivi", "Lemaire SAS, devis signé", "à jour", F.devis + 164], [ReceiptText, "Facture client", "Lemaire SAS, prête à partir", "F-2054", F.devis + 187], [Calculator, "Écriture de vente", "Passée en comptabilité", "2\u00a0150,00 €", F.devis + 198]];
const HL = 65.5, YL = 178;
/** Place de la fenêtre pendant que les tâches se cochent : entière à l’écran, immobile. */
const WX = 420, WY = 109, WS = 0.82;
const PageSuite: React.FC = () => {
  const t = useI(), rang = SUITE.reduce((r, [, , , , d], k) => k ? r + arrive(t, d - 3, 9) : r, 0), bande = borne((t - F.devis - 95) / 4);
  return <Cadre><Menu actif={2} nom="Maison Laurent SAS" /><Fond /><Barre titre="Ventes" filtres={false} />
    <T x={218} y={119} t={31} g={700} e={-0.025}>Devis D-0312</T><span style={{ position: "absolute", left: 423, top: 107, opacity: borne((t - F.devis - 88) / 3), transform: `scale(${0.7 + 0.3 * arrive(t, F.devis + 88, 9)})` }}><Puce t={14.4} vif rond>Signé à 9 h 04</Puce></span><T x={218} y={151} t={16} c={GRIS}>{"Lemaire SAS, 38 articles, 2\u00a0150,00 €"}</T>
    <B x={218} y={YL} l={777} h={HL * 6} r={12} b="#e7e8e7" style={{ overflow: "hidden" }}>
      <i style={{ position: "absolute", left: 0, top: 0, width: 777, height: HL, background: "#fef6ef", opacity: bande, transform: `translateY(${rang * HL}px)` }} />
      {SUITE.map(([I, a, b, ref, d], k) => { const p = arrive(t, d, 8), o = borne((t - d) / 4), y = HL * (k + 0.5); return <React.Fragment key={a}>
        {k > 0 && <i style={{ position: "absolute", left: 0, top: HL * k - 1, width: 777, height: 1, background: "#efefed" }} />}
        <span style={{ position: "absolute", left: 24, top: y - 20, width: 40, height: 40, borderRadius: 20, boxSizing: "border-box", border: "1.4px solid #dcdcd9", background: "#fff", display: "grid", placeItems: "center" }}><I size={19} strokeWidth={1.8} color="#9b9d9f" /></span>
        <span style={{ position: "absolute", left: 24, top: y - 20, width: 40, height: 40, borderRadius: 20, background: O, opacity: o, transform: `scale(${0.55 + 0.45 * p})` }}><svg width={40} height={40} viewBox="0 0 36 36"><path d="M11,18.6L16,23.4L25.4,13.2" fill="none" stroke="#fff" strokeWidth={2.7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${borne((t - d - 1.5) / 5)} 2`} opacity={t > d + 1.5 ? 1 : 0} /></svg></span>
        <T x={84} y={y - 11} t={19.4} g={550} c={o > 0.5 ? ENCRE : "#a4a6a8"} e={-0.025}>{a}</T><T x={84} y={y + 13.5} t={15.4} c={o > 0.5 ? "#7b7d80" : "#bcbec0"}>{b}</T>
        <div style={{ opacity: o, transform: `translateY(${(1 - p) * 8}px)` }}><T x={751} y={y - 11} t={17.4} g={500} a="d">9 h 04</T><span style={{ position: "absolute", right: 24, top: y + 3.5, fontFamily: MONO, fontSize: 14.2, lineHeight: "20px", color: "#c2743d", whiteSpace: "nowrap" }}>{ref}</span></div>
      </React.Fragment>; })}
    </B></Cadre>;
};
export const Fil: React.FC = () => {
  const t = useI(), A = F.devis, Z = F.rien, p = glisse(t, A + 72), e = entre(t, A), s = Math.pow(0.055, p) * (1 + 0.3 * e), cx = 916 + (WX + 478 * WS - 916) * p, cy = 360 + (WY + 119 * WS - 360) * p, arr = entre(t, A + 81), vu = borne((t - A - 81) / 3.4);
  if (t < A || t >= Z) return null;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    {vu > 0 && <div style={{ opacity: vu, transformOrigin: `${WX + 330 * WS}px ${WY + 128 * WS}px`, position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `scale(${1 + 0.34 * arr})` }}><Camera s={WS} x={WX} y={WY}><PageSuite /></Camera></div>}
    {t < A + 93 && <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 600, transformOrigin: "260px 300px", transform: `translate(${cx - 260}px,${cy - 300 + 90 * e}px) scale(${s})`, opacity: borne((t - A + 0.6) / 2.6) * (1 - borne((t - A - 88) / 4)) }}><DevisClient trace={piste(t, [[A + 26, 0], [A + 28, 0.03], [A + 34, 0.2], [A + 42, 0.52], [A + 50, 0.84], [A + 54, 0.96], [A + 57, 1]])} signe={arrive(t, A + 59, 8)} /></div>}
    <Deux de={A + 4} a={A + 72} x={84} y={286} t={66} un="Un client signe" deux="son devis." retard={9} />
    <Deux de={A + 92} a={A + 132} x={64} y={300} t={53} un="La commande" deux="part." />
    <Deux de={A + 137} a={A + 178} x={64} y={300} t={53} un="Le stock" deux="se met à jour." />
    <Deux de={A + 183} a={Z + 20} x={64} y={300} t={53} un="La facture" deux="est prête." />
  </Recul></PlanI>;
};

/* ── Vous relisez. Vous validez. : un seul clic, le vôtre ── */
const TITRE_HAUT: React.CSSProperties = { position: "absolute", left: 0, width: 1280, top: 44, height: 64, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, ...TITRE, color: "#111214" };
const VX = 178.3, VY = 128, VS = 0.9;
const FILE: [LucideIcon, string, string, string][] = [[ShoppingCart, "Commande BC-0119", "Papeteries Dumas", "2\u00a0496,00 €"], [ReceiptText, "Facture F-2054", "Lemaire SAS", "2\u00a0150,00 €"], [ReceiptText, "Facture F-2053", "Roux Conseil", "1\u00a0920,00 €"], [PenLine, "Devis D-0314", "Bertin & Cie", "1\u00a0384,32 €"]];
const Commande: [string, string][] = [["Cartouche d’encre noire", "200"], ["Ramette A4", "10"], ["Classeur à levier", "150"]];
const PageValider: React.FC<{ presse: number; fait: number }> = ({ presse, fait }) => (
  <Cadre><Menu actif={1} nom="Maison Laurent SAS" /><Fond /><Barre titre="Automatisations" filtres={false} />
    <T x={218} y={119} t={28.4} g={700} e={-0.02}>À valider</T><T x={218} y={148} t={13} c={GRIS}>Omega a tout préparé cette nuit. Rien ne part sans votre accord.</T>
    {FILE.map(([I, a, b, m], k) => { const vif = !k; return <B key={a} x={218} y={176 + k * 103.3} l={326} h={86} r={12} f={vif ? "#fffaf5" : "#fff"} b={vif ? "#f3b890" : "#e7e8e7"}>
      <B x={16} y={22} l={40} h={40} r={10} f={vif ? "#fdece0" : "#f5f4f2"} /><Ic I={I} x={36} y={42} t={19} e={1.8} c={vif ? "#e8743a" : "#8f8e8b"} />
      <T x={70} y={32} t={14.6} g={600}>{a}</T><T x={70} y={54} t={13} c="#7b7d80">{b}</T><T x={308} y={32} t={14} g={500} a="d">{m}</T>
      <span style={{ position: "absolute", right: 15, top: 45 }}><span style={{ opacity: vif ? 1 - fait : 1 }}><Puce t={11.2}>À valider</Puce></span>{vif && fait > 0 && <span style={{ position: "absolute", right: 0, top: 0, opacity: fait }}><Puce t={11.2} vif>Validée</Puce></span>}</span></B>; })}
    <B x={562} y={176} l={433} h={396} r={12} b="#e7e8e7">
      <T x={24} y={34} t={18.6} g={650} e={-0.025}>Commande BC-0119</T><T x={24} y={59} t={13.4} c="#7b7d80">Papeteries Dumas, livraison le jeudi 26 novembre</T><i style={{ position: "absolute", left: 0, top: 84, width: 431, height: 1, background: FILET }} />
      {Commande.map(([a, q], k) => <React.Fragment key={a}><T x={24} y={109 + k * 40} t={14.6}>{a}</T><T x={407} y={109 + k * 40} t={14.6} g={500} a="d">{q}</T><i style={{ position: "absolute", left: 24, top: 129 + k * 40, width: 383, height: 1, background: "#f1f0ee" }} /></React.Fragment>)}
      <T x={24} y={233} t={14.6} c="#7b7d80">Total</T><T x={407} y={233} t={21} g={600} e={-0.03} a="d">{"2\u00a0496,00 €"}</T>
      <B x={24} y={258} l={383} h={50} r={10} f="#fdf6ef" /><T x={40} y={283} t={13.4} c="#8a5a36">Il reste 12 cartouches, pour un seuil de 40.</T>
      <B x={24} y={328} l={122} h={44} r={10} f="#fffefa" b="#e4e3e0"><T x={60} y={21} t={14.8} g={500} a="c">Modifier</T></B>
      <B x={158} y={328} l={249} h={44} r={10} f={BOUTON} style={{ transform: `scale(${1 - 0.04 * presse})` }}><div style={{ opacity: 1 - fait }}><T x={124.5} y={22} t={14.8} g={550} c={CREME2} a="c">Valider la commande</T></div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 249, height: 44, borderRadius: 10, background: "#fdeadb", opacity: fait, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, color: "#d8692c", fontSize: 14.8, fontWeight: 600 }}><Check size={17} strokeWidth={2.4} />Commande envoyée</div></B>
    </B></Cadre>
);
/** Un titre au centre, remplacé par le suivant. */
const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number }> = ({ de, a, mots, cle, q = 0 }) => { const t = useI(), s = borne((t - a) / 5); return t < de - 1 || t > a + 5 ? null : <div style={{ ...TITRE_HAUT, gap: 12, opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}><span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span>{cle && <Cle de={de + q} t={46}>{cle}</Cle>}</div>; };
export const Matin: React.FC = () => {
  const t = useI(), A = F.matin, Z = F.groupe; if (t < A || t >= Z) return null;
  const C = A + 100, y = vient(t, A), bx = VX + (562 + 158 + 196) * VS, by = VY + (176 + 328 + 27) * VS, m = main(t, [[0, 0, 1150, 790], [A + 62, A + 92, bx, by], [C + 12, C + 38, 1190, 790]]);
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${y}px)` }}>
    <Camera s={VS} x={VX} y={VY}><PageValider presse={clic(t, C)} fait={borne((t - C - 3) / 4)} /></Camera>
    <Haut de={A + 5} a={A + 80} mots={[["Vous", 0], ["relisez.", 4]]} /><Haut de={A + 86} a={Z + 20} mots={[["Vous", 0]]} cle="validez." q={5} /></div>
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, C)} />}</Recul></PlanI>;
};

/* ── Une société ou dix, tout est là : les trois sociétés de tout à l'heure, dans un seul écran ── */
const LAURENT: Societe = { nom: "Maison Laurent SAS", valeurs: ["128\u00a0400 €", "42", "9", "38", "54\u00a0210 €"], courbe: [16, 22, 9, 14, 4, 17, 5, 33, 9, 13, 19, 6, 52, 26, 17, 30, 6, 86, 10, 29, 20, 48, 35, 66, 47, 45, 34, 45, 62, 82, 57, 48, 60, 86, 71, 80, 98, 77, 98, 84, 97, 102] };
const GROUPE: [string, string, string, string, string, string, number, number[]][] = [
  ["M", "Maison Laurent SAS", "Société principale", "128\u00a0400 €", "42", "54\u00a0210 €", 1, LAURENT.courbe.filter((_, k) => k % 2 === 0)], ["A", "Alpes Distribution", "Filiale", "46\u00a0820 €", "17", "18\u00a0940 €", 0.365, [12, 15, 11, 19, 33, 16, 18, 46, 58, 27, 26, 35, 44, 79, 42, 40, 61, 88, 58, 72, 84, 93]], ["S", "SCI des Quais", "Immobilier", "4\u00a0250 €", "2", "6\u00a0120 €", 0.034, [30, 30, 32, 32, 34, 34, 34, 58, 58, 58, 58, 60, 60, 60, 60, 62, 62, 62, 62, 62, 64, 64]]];
const PageGroupe: React.FC = () => (
  <Cadre><Menu actif={0} nom="Toutes les sociétés" /><Fond />
    <T x={218} y={118} t={28.4} g={700} e={-0.02}>Tableau de bord du groupe</T><T x={218} y={146} t={13} c={GRIS}>L’activité de vos 3 sociétés, à jour maintenant</T>
    {([[218, 245, "179\u00a0470 €", "Ventes du mois"], [475, 124, "61", "Factures"], [611, 124, "20", "Factures reçues"], [747, 248, "79\u00a0270 €", "En banque"]] as const).map(([x, l, v, nom]) => <Case key={nom} x={x} l={l} v={v} nom={nom} />)}
    <B x={218} y={299} l={777} h={269} r={12} b="#e7e8e7" style={{ overflow: "hidden" }}>
      {([["Société", 22, "g"], ["Ventes par jour", 262, "g"], ["Ventes du mois", 520, "d"], ["Factures", 612, "d"], ["En banque", 750, "d"]] as const).map(([t, x, a]) => <T key={t} x={x} y={24} t={12.4} c="#7b7d80" g={500} a={a === "d" ? "d" : undefined}>{t}</T>)}
      {GROUPE.map(([i, nom, type, v, f, b, , c], k) => <div key={nom} style={{ position: "absolute", left: 0, top: 46 + k * 74, width: 777, height: 74 }}><i style={{ position: "absolute", left: 0, top: 0, width: 777, height: 1, background: FILET }} />
        <span style={{ position: "absolute", left: 22, top: 18, width: 38, height: 38, borderRadius: 10, background: k ? "#f6f3ef" : "#fdece0", color: k ? "#7a6e64" : "#e8743a", fontSize: 16, fontWeight: 600, display: "grid", placeItems: "center" }}>{i}</span>
        <T x={74} y={27} t={14.6} g={600} e={-0.015}>{nom}</T><T x={74} y={48} t={12.6} c="#808285">{type}</T>
        <svg width={138} height={34} style={{ position: "absolute", left: 262, top: 20, overflow: "visible" }}><path d={trace(c, 138, 34, 110)} fill="none" stroke="#ec9455" strokeWidth={1.7} strokeLinejoin="round" strokeLinecap="round" /></svg>
        <T x={520} y={37} t={15.4} g={600} a="d">{v}</T><T x={612} y={37} t={15.4} c="#5d6064" a="d">{f}</T><T x={750} y={37} t={15.4} g={500} a="d">{b}</T></div>)}
    </B><Barre titre="Toutes les sociétés" filtres={false} /></Cadre>
);
const CHOIX: [LucideIcon, string][] = [[Layers, "Toutes les sociétés"], [Building2, "Maison Laurent SAS"], [Building2, "Alpes Distribution"], [Landmark, "SCI des Quais"]];
export const Groupe: React.FC = () => {
  const t = useI(), A = F.groupe, Z = F.sien; if (t < A || t >= Z) return null;
  const C1 = A + 32, C2 = A + 54, ouvre = arrive(t, C1 + 1.5, 9), ferme = borne((t - C2 - 3) / 3), survol = arrive(t, C2 - 9, 6), p = piste(t - C2 - 3, [[0, -36], [3, -20], [6, 0], [9, 20], [12, 38], [15, 55], [19, 75], [23, 94], [27, 112], [33, 138]]);
  const cache = p > 116 ? undefined : `linear-gradient(226deg,#000 ${p - 9}%,transparent ${p + 11}%) 193px 38px/833px 574px no-repeat,linear-gradient(192deg,#000 ${p - 9}%,transparent ${p + 11}%) 0 0/193px 612px no-repeat`;
  const E = (x: number, y: number): [number, number] => [VX + x * VS, VY + y * VS], m = main(t, [[0, 0, 760, 800], [A + 6, A + 28, ...E(140, 78)], [C1 + 6, C2 - 3, ...E(196, 129)], [C2 + 8, C2 + 30, 130, 800]]);
  return <PlanI de={A} a={Z}><Recul s={1 + 0.4 * entre(t, A)} dy={monte(t, Z)}>
    <Camera s={VS} x={VX} y={VY}><Bord m={300} trait={1} soc={LAURENT} />
      {p > -8 && <div style={{ position: "absolute", left: 0, top: 0, width: LF, height: HF, WebkitMask: cache }}><PageGroupe /></div>}
      {t > C1 + 1 && ferme < 1 && <div style={{ position: "absolute", left: 13, top: 103, width: 236, height: 162, borderRadius: 11, background: "#fffefc", boxShadow: "0 0 0 1px #e8e5e0, 0 22px 44px -18px rgba(60,38,22,.28)", opacity: borne((t - C1 - 1) / 2.4) * (1 - ferme), transformOrigin: "30% 0", transform: `scale(${0.94 + 0.06 * ouvre})` }}>
        <i style={{ position: "absolute", left: 7, top: 7, width: 222, height: 34, borderRadius: 7, background: "#fdeee0", transform: `translateY(${(1 - survol) * 38}px)` }} />
        {CHOIX.map(([I, n], k) => <React.Fragment key={n}><Ic I={I} x={27} y={24 + k * 38} t={15} e={1.8} c={k ? "#7b7d80" : "#e8743a"} /><T x={44} y={24 + k * 38} t={13.2} g={500}>{n}</T></React.Fragment>)}</div>}
      {p > -36 && p < 138 && <><i style={{ position: "absolute", left: 193, top: 38, width: 832, height: 573, borderRadius: "0 0 20px 0", background: onde(226, p) }} /><i style={{ position: "absolute", left: 1, top: 38, width: 191, height: 573, borderRadius: "0 0 0 20px", background: onde(192, p, 0.74) }} /></>}
    </Camera><Haut de={A + 3} a={Z + 20} mots={[["Une", 0], ["société", 3], ["ou", 6.5], ["dix,", 9.5]]} cle="tout est là." q={16} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * (clic(t, C1) + clic(t, C2))} />}</Recul></PlanI>;
};
