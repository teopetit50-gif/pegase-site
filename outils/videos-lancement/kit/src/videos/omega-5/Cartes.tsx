import React from "react";
import { BookOpen, Building2, DraftingCompass, FileText, FolderKanban, Landmark, ListChecks, Receipt, ShoppingCart, Wallet, Warehouse } from "lucide-react";
import { amorti } from "../../kit/theme";
import { alpha, C, Compte, E, melange, mix, q, ROUGE, useT } from "./base5";
import { Coupe, Facade, PlanMaison } from "./Plans";

/** Toutes les cartes du logiciel, dessinées à la taille de la fenêtre (1640 × 980). Les données sont celles publiées sur omegaai.fr. */
export const MONO5 = "'Fira Mono', monospace";
const G1 = "#8b898a", G2 = "#5d5c60", FILET = "#f0eeed", CHAMP = "#f4f3f2";
export const am = (t: number, de: number, tau = 0.12) => amorti(t * 30, de * 30, tau * 30);
/** Ce qui se pose dans une carte : flou puis net, 12 px plus bas. */
const Pose: React.FC<{ d: number; dy?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ d, dy = 12, children, style }) => { const t = useT(), k = q(t, d, 0.42); return <div style={{ ...style, opacity: Math.min(1, k * 1.6), transform: k < 1 ? `translateY(${(1 - k) * dy}px)` : undefined, filter: k < 0.97 ? `blur(${(1 - k) * 6}px)` : undefined }}>{children}</div>; };
const Tete: React.FC<{ I: typeof BookOpen; titre: string; sous: React.ReactNode; droite?: React.ReactNode }> = ({ I, titre, sous, droite }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 13, height: 46 }}>
    <span style={{ width: 42, height: 42, borderRadius: 12, background: alpha(ROUGE, 0.085), display: "grid", placeItems: "center", flexShrink: 0 }}><I size={22} color={ROUGE} strokeWidth={2.2} /></span>
    <span style={{ flex: 1, minWidth: 0 }}><span style={{ display: "block", fontSize: 21, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: "25px" }}>{titre}</span><span style={{ display: "block", fontSize: 14.5, fontWeight: 450, letterSpacing: "-0.01em", color: G1, lineHeight: "18px", whiteSpace: "nowrap" }}>{sous}</span></span>{droite}
  </div>
);
const Tag: React.FC<{ children: React.ReactNode; fort?: boolean; rouge?: boolean }> = ({ children, fort, rouge }) => <span style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: "-0.01em", borderRadius: 20, padding: "4px 10px 4.500px", lineHeight: "16px", whiteSpace: "nowrap", color: fort ? "#fff" : rouge ? ROUGE : G2, background: fort ? C.encre : rouge ? alpha(ROUGE, 0.09) : CHAMP }}>{children}</span>;
const Capitales: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <span style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.07em", color: G1, lineHeight: "14px", ...style }}>{children}</span>;
const Euro: React.FC<{ v: number; de: number; taille?: number; n?: number }> = ({ v, de, taille = 42, n = 6 }) => { const t = useT(), g = (x: number) => v * q(x, de, 1.05, E.arrivee); return <span style={{ display: "inline-flex", alignItems: "baseline" }}><Compte v={g(t)} v0={g(t - 1 / 60)} n={n} taille={taille} police={MONO5} graisse={700} largeur={0.575} /><span style={{ fontFamily: MONO5, fontWeight: 700, fontSize: taille, marginLeft: taille * 0.2, lineHeight: `${taille * 1.12}px` }}>€</span></span>; };
const courbe = (p: readonly (readonly [number, number])[]) => p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = p[i - 1], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join("");

/* ───────── le négoce ───────── */
const SECTEURS = ["Services", "Artisanat", "Négoce", "Industrie"];
const AVANT = [["706000", "Prestations de services", "Ventes"], ["604000", "Achats d’études", "Achats"], ["411000", "Clients", "Ventes"], ["445710", "TVA collectée", "TVA"]];
const APRES = [["607000", "Achats de marchandises", "Achats"], ["707000", "Ventes de marchandises", "Ventes"], ["445660", "TVA déductible", "TVA"], ["445710", "TVA collectée", "TVA"]];
/** Plan comptable : `d` est l'instant où l'impulsion arrive. Le sélecteur passe à « Négoce », les lignes basculent, le compte monte à 42. */
export const Comptes: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(), k = am(t, d + 0.05, 0.1), L = 618 / 4, eclat = q(t, d, 0.12, E.doux) * (1 - q(t, d + 0.35, 0.5, E.doux)), n = (x: number) => 42 * q(x, d + 0.12, 1.15, E.arrivee);
  return (<>
    <Tete I={BookOpen} titre="Plan comptable" sous={<span style={{ position: "relative" }}>Comptabilité · <span style={{ color: k > 0.5 ? G2 : G1 }}>{k > 0.5 ? "réglée pour un négoce" : "à régler"}</span></span>} droite={<span style={{ display: "flex", alignItems: "baseline", gap: 9 }}><Compte v={n(t)} v0={n(t - 1 / 60)} n={2} taille={50} graisse={650} largeur={0.6} couleur={melange("#b9b6b5", C.encre, k)} /><span style={{ fontSize: 17, fontWeight: 500, color: G1, letterSpacing: "-0.02em", position: "relative", top: -8 }}>comptes</span></span>} />
    <div style={{ position: "relative", height: 44, borderRadius: 13, background: CHAMP, marginTop: 14, display: "flex" }}>
      <div style={{ position: "absolute", top: 4, bottom: 4, left: 4 + mix(0, 2, k) * L, width: L - 8, borderRadius: 10, background: melange("#ffffff", ROUGE, k), boxShadow: `0 2px 7px rgba(40,20,20,.13), 0 0 0 ${7 * eclat}px ${alpha(ROUGE, 0.16 * eclat)}` }} />
      {SECTEURS.map((s, i) => <span key={s} style={{ position: "relative", width: L, textAlign: "center", fontSize: 16.5, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: "44px", color: i === 2 ? melange(G1, "#ffffff", k) : i === 0 ? melange(C.encre, G1, k) : G1 }}>{s}</span>)}
    </div>
    <div style={{ marginTop: 9 }}>{APRES.map((l, i) => { const u = i === 3 ? 1 : q(t, d + 0.16 + i * 0.075, 0.4, E.recul), v = Math.sin(u * Math.PI), face = u < 0.5 ? AVANT[i] : l; return (
      <div key={i} style={{ height: 44, borderTop: i ? `1px solid ${FILET}` : undefined, overflow: "hidden", position: "relative" }}><div style={{ height: 44, display: "flex", alignItems: "center", gap: 16, fontSize: 16.5, letterSpacing: "-0.02em", transform: `translateY(${(u < 0.5 ? -u : 1 - u) * 52}px)`, filter: v > 0.05 && u < 1 ? `blur(${v * 3.5}px)` : undefined, opacity: 1 - 0.65 * (u < 1 ? v : 0) }}>
        <span style={{ fontFamily: MONO5, fontWeight: 500, fontSize: 15.5, color: G1, width: 66, letterSpacing: "-0.03em" }}>{face[0]}</span><span style={{ flex: 1, fontWeight: 500 }}>{face[1]}</span><Tag rouge={u > 0.5 && i < 2}>{face[2]}</Tag></div></div>); })}</div>
  </>);
};

const Carton: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => (<g transform={`translate(${x},${y})`} opacity={o}><rect width={58} height={39} rx={4} fill="#f0dcd4" /><rect width={58} height={39} rx={4} fill="url(#carton)" /><rect x={24} width={10} height={39} fill="#dfbfb4" /><rect x={7} y={26} width={12} height={7} rx={1.5} fill="#fff" opacity={0.9} /><rect x={0.5} y={0.5} width={57} height={38} rx={3.5} fill="none" stroke="#c9a295" strokeOpacity={0.55} /></g>);
export const Interrupteur: React.FC<{ k: number; e?: number }> = ({ k, e = 0 }) => <span style={{ width: 62, height: 36, borderRadius: 20, background: melange("#dcd9d7", ROUGE, k), position: "relative", flexShrink: 0, boxShadow: `inset 0 1.5px 3px rgba(60,20,20,${0.16 * (1 - k)}), 0 0 0 ${9 * e}px ${alpha(ROUGE, 0.15 * e)}, 0 5px 16px ${alpha(ROUGE, 0.3 * k)}` }}><span style={{ position: "absolute", top: 3.500, left: mix(3.5, 29.5, k) - 3 * Math.sin(k * Math.PI), width: 29 + 6 * Math.sin(k * Math.PI), height: 29, borderRadius: 20, background: "#fff", boxShadow: "0 2px 5px rgba(50,20,20,.24), 0 0 1px rgba(50,20,20,.2)" }} /></span>;
/** Stock : `d` est l'instant où l'interrupteur bascule. Un rayonnage de douze cartons se coupe en deux : huit au nord, quatre au sud. */
export const Stock: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(), k = am(t, d, 0.055), e = q(t, d, 0.1, E.doux) * (1 - q(t, d + 0.28, 0.4, E.doux)), g = q(t, d + 0.55, 0.62, E.recul), s = q(t, d + 1.15, 0.7, E.recul), s0 = q(t - 1 / 60, d + 1.15, 0.7, E.recul), P = 80, ec = 72 * g, X = mix(68, 32, g), nom = q(t, d + 0.95, 0.35);
  const montant = (x: number) => <rect x={x} y={0} width={5} height={124} rx={1.5} fill="#5f6266" />;
  const rayon = (x: number, n: number, i0: number) => <g transform={`translate(${x},0)`}>{[52, 110].map((y) => <rect key={y} x={0} y={y} width={n * P + 5} height={6} rx={1.5} fill="#7b7e82" />)}{Array.from({ length: n * 2 }, (_, i) => { const c = i % n, r = Math.floor(i / n); return <Carton key={i} x={11 + c * P + (i0 ? 0 : 0)} y={13 + r * 58} />; })}</g>;
  return (<>
    <Tete I={Warehouse} titre="Stock" sous="Cartouche d’encre noire · CE-N01" droite={<span style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ fontSize: 17, fontWeight: 550, letterSpacing: "-0.025em", color: melange(G2, C.encre, k) }}>Un stock par dépôt</span><Interrupteur k={k} e={e} /></span>} />
    <svg width={616} height={128} viewBox="0 0 616 128" style={{ display: "block", marginTop: 18, overflow: "visible" }}>
      <defs><linearGradient id="carton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#b98877" stopOpacity=".22" /></linearGradient></defs>
      {rayon(X, 4, 0)}{montant(X)}{montant(X + 2 * P)}{montant(X + 4 * P)}{rayon(X + 4 * P + ec, 2, 1)}{ec > 1 ? montant(X + 4 * P + ec) : null}{montant(X + 6 * P + ec)}
    </svg>
    <div style={{ position: "relative", height: 38, marginTop: 8, fontSize: 17, fontWeight: 600, letterSpacing: "-0.025em" }}>
      <span style={{ position: "absolute", left: X, width: 6 * P, textAlign: "center", color: G1, opacity: 1 - q(t, d + 0.5, 0.18, E.doux), fontWeight: 500 }}>Un seul stock, 12 cartouches</span>
      {([["Dépôt nord", 8, X, 4 * P], ["Dépôt sud", 4, X + 4 * P + ec, 2 * P]] as const).map(([n, v, x, w]) => <span key={n} style={{ position: "absolute", left: x + 1, width: w + 4, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: nom, transform: `translateY(${(1 - nom) * 10}px)`, whiteSpace: "nowrap" }}><span>{n}</span><span style={{ fontFamily: MONO5, fontWeight: 700, fontSize: 21, color: ROUGE }}>{v}</span></span>)}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 18, height: 44, marginTop: 9, borderTop: `1px solid ${FILET}`, paddingTop: 8 }}>
      <span style={{ fontSize: 16.5, fontWeight: 500, color: G2, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>Prévenir en dessous de</span>
      <span style={{ flex: 1, height: 6, borderRadius: 6, background: "#eceae8", position: "relative" }}><span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${s * 62}%`, background: ROUGE, borderRadius: 6 }} /><span style={{ position: "absolute", left: `calc(${s * 62}% - 11px)`, top: -8, width: 22, height: 22, borderRadius: 20, background: "#fff", boxShadow: "0 2px 7px rgba(50,20,20,.26), 0 0 0 1px rgba(50,20,20,.05)" }} /></span>
      <Compte v={40 * s} v0={40 * s0} n={2} taille={24} police={MONO5} graisse={700} largeur={0.6} />
    </div>
  </>);
};

const MOIS: [string, number][] = [["Juin", 64], ["Juil.", 69], ["Août", 47], ["Sept.", 75], ["Oct.", 81], ["Nov.", 86]];
export const Ventes: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(), u = q(t, d + 0.2, 0.9, E.recul), pt = MOIS.map(([, v], i) => [i * 78 + 3, 66 - ((v - 40) / 48) * 58] as const), l = courbe(pt), der = pt[5];
  return (<><Tete I={Receipt} titre="Ventes" sous="Novembre 2026 · 42 factures" />
    <div style={{ marginTop: 11 }}><Euro v={128400} de={d} /></div>
    <svg width={396} height={98} style={{ position: "absolute", left: 22, bottom: 13, overflow: "visible" }}><defs><linearGradient id="v5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ROUGE} stopOpacity=".2" /><stop offset="1" stopColor={ROUGE} stopOpacity="0" /></linearGradient></defs>
      <g style={{ clipPath: `inset(-20px ${(1 - u) * 100}% -10px -10px)` }}><path d={`${l}L${der[0]} 78L3 78Z`} fill="url(#v5)" /><path d={l} fill="none" stroke={ROUGE} strokeWidth={3} strokeLinecap="round" /></g>
      {u > 0.97 ? <><circle cx={der[0]} cy={der[1]} r={10 + 2 * Math.sin(t * 5)} fill={alpha(ROUGE, 0.16)} /><circle cx={der[0]} cy={der[1]} r={5} fill={ROUGE} /></> : null}
      {MOIS.map(([m], i) => <text key={m} x={i * 78 + 3} y={95} textAnchor={i ? (i === 5 ? "end" : "middle") : "start"} fontSize={12.5} fontWeight={500} fill={G1}>{m}</text>)}</svg></>);
};
const RELEVE = [["VIR BERTIN ET CIE", "+ 1 240,00", "F-2048"], ["VIR ROUX CONSEIL", "+ 3 860,40", "F-2049"]];
export const Banque: React.FC<{ d: number; large?: number }> = ({ d, large = 0 }) => { const t = useT(); return (<>
  <Tete I={Landmark} titre="Banque" sous="Compte courant · aujourd’hui" droite={large > 0.5 ? <span style={{ opacity: large }}><Euro v={54210} de={d - 9} n={5} taille={34} /></span> : undefined} />
  {large > 0.5 ? null : <div style={{ marginTop: 11, opacity: 1 - 2 * large }}><Euro v={54210} de={d} n={5} /></div>}
  <div style={{ position: "absolute", left: 22, right: 22, bottom: 19 }}>
    <div style={{ display: "flex", gap: 4 }}>{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ flex: 1, height: 7, borderRadius: 4, background: i < 9 ? melange("#e6e3e1", C.encre, q(t, d + 0.3 + i * 0.05, 0.12, E.doux)) : "#e6e3e1" }} />)}</div>
    <div style={{ fontSize: 14, color: G2, fontWeight: 500, margin: "7px 0 4px", letterSpacing: "-0.01em" }}>9 lignes sur 12 rapprochées</div>
    {RELEVE.slice(0, large > 0.5 ? 2 : 1).map(([a, b, c]) => <div key={a} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13.5, fontWeight: 500, borderTop: `1px solid ${FILET}`, paddingTop: 6, marginTop: 5 }}><span style={{ flex: 1, letterSpacing: "0", whiteSpace: "nowrap" }}>{a}</span><span style={{ fontFamily: MONO5, letterSpacing: "-0.04em" }}>{b} €</span><Tag>{c}</Tag></div>)}
  </div></>); };
const AFAIRE: [string, number][] = [["Factures fournisseurs", 12], ["Clients inactifs", 8], ["Relances", 6], ["Demandes clients", 3]];
export const AValider: React.FC<{ d: number }> = ({ d }) => { const t = useT(), g = (x: number) => 29 * q(x, d, 0.9); return (<>
  <Tete I={ListChecks} titre="À valider" sous="Préparé par vos agents" droite={<Compte v={g(t)} v0={g(t - 1 / 60)} n={2} taille={46} graisse={650} largeur={0.6} />} />
  <div style={{ marginTop: 12 }}>{AFAIRE.map(([n, v], i) => { const k = q(t, d + 0.15 + i * 0.07, 0.4); return <div key={n} style={{ display: "flex", alignItems: "center", height: 34, gap: 12, fontSize: 15.5, fontWeight: 500, letterSpacing: "-0.02em", borderTop: i ? `1px solid ${FILET}` : undefined, opacity: k }}><span style={{ width: 178 }}>{n}</span><span style={{ flex: 1, height: 7, borderRadius: 5, background: "#efedeb" }}><span style={{ display: "block", height: 7, borderRadius: 5, width: `${(v / 12) * 100 * k}%`, background: i ? C.encre : ROUGE }} /></span><span style={{ fontFamily: MONO5, fontWeight: 700, width: 22, textAlign: "right" }}>{v}</span></div>; })}</div></>); };
const PIECES = [["D-0314", "Devis", "Bertin & Cie", "Ventes", "1 384,32 €", "Brouillon"], ["F-2053", "Facture", "Roux Conseil", "Ventes", "1 920,00 €", "Envoyée"], ["BC-0119", "Commande", "Papeteries Dumas", "Achats", "2 496,00 €", "Envoyée"]];
export const Pieces: React.FC<{ d: number }> = ({ d }) => (<>
  <Tete I={ShoppingCart} titre="Dernières pièces" sous="Ventes, achats et stock" />
  <div style={{ marginTop: 8 }}>{PIECES.map((l, i) => <Pose key={l[0]} d={d + 0.1 + i * 0.07} style={{ display: "flex", alignItems: "center", height: 36, fontSize: 15.5, fontWeight: 500, letterSpacing: "-0.02em", borderTop: `1px solid ${FILET}` }}><span style={{ width: 92, fontFamily: MONO5, fontSize: 14.5, color: G2, letterSpacing: "-0.03em" }}>{l[0]}</span><span style={{ width: 120 }}>{l[1]}</span><span style={{ flex: 1, color: G2 }}>{l[2]}</span><span style={{ width: 96 }}><Tag>{l[3]}</Tag></span><span style={{ width: 130, textAlign: "right", fontFamily: MONO5, letterSpacing: "-0.04em", paddingRight: 20 }}>{l[4]}</span><span style={{ width: 88, textAlign: "right" }}><Tag fort={i === 0}>{l[5]}</Tag></span></Pose>)}</div></>);

/* ───────── les documents : même carte, deux métiers ───────── */
const DOCS: [string[], string[]] = [["Devis", "Facture", "Bon de livraison"], ["CCTP lot 05", "DPGF lot 03", "Plan de masse"]];
export const Documents: React.FC<{ d: number; bascule: number; w: number; h: number }> = ({ d, bascule, w, h }) => { const t = useT(), L = (w - 44 - 28) / 3, H = h - 46 - 22 - 14 - 46; return (<>
  <Tete I={FileText} titre="Documents" sous="À votre en-tête" />
  <div style={{ display: "flex", gap: 14, marginTop: 14 }}>{[0, 1, 2].map((i) => { const k = q(t, d + 0.1 + i * 0.08, 0.45), u = q(t, bascule + i * 0.07, 0.4, E.recul), v = u < 1 ? Math.sin(u * Math.PI) : 0, b = u > 0.5; return <div key={i} style={{ width: L, opacity: k, transform: `translateY(${(1 - k) * 16}px)` }}><div style={{ height: H, borderRadius: 9, background: "#fbfaf9", border: "1px solid #ebe8e6", boxSizing: "border-box", padding: "10px 11px", overflow: "hidden", transform: `perspective(600px) rotateY(${(u < 0.5 ? u : u - 1) * 180}deg)`, opacity: 1 - 0.3 * v }}>
    <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ width: 14, height: 14, borderRadius: 4, background: ROUGE }} /><span style={{ width: 26, height: 5, borderRadius: 3, background: "#d9d6d4" }} /></div>
    {b && i === 2 ? <svg viewBox="0 0 100 60" style={{ width: "100%", marginTop: 6 }}><path d="M8 50L22 10L92 16L84 54Z" fill="none" stroke="#8f8f96" strokeWidth={1.4} strokeDasharray="4 2" /><path d="M36 24H64V38H52V46H36Z" fill={alpha(ROUGE, 0.14)} stroke={ROUGE} strokeWidth={1.6} /></svg>
      : [0.62, 0.9, 0.74, 0.86, 0.5].map((x, j) => <span key={j} style={{ display: "flex", justifyContent: "space-between", marginTop: j ? 6 : 12 }}><span style={{ width: `${x * (b ? 88 : 62)}%`, height: 4, borderRadius: 3, background: j ? "#e2dfdd" : "#bdb9b7" }} />{b ? null : <span style={{ width: "17%", height: 4, borderRadius: 3, background: "#d3d0ce" }} />}</span>)}</div>
    <div style={{ fontSize: 14, fontWeight: 500, letterSpacing: "-0.02em", marginTop: 7, color: G2, whiteSpace: "nowrap", opacity: 1 - v }}>{DOCS[b ? 1 : 0][i]}</div></div>; })}</div></>); };

/* ───────── le cabinet d'architectes ───────── */
export const Planches: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(), k = q(t, d + 0.12, 2.3, (x) => x), n = (x: number) => 42 * q(x, d + 0.1, 1.1);
  const Vig: React.FC<{ nom: string; k: number; children: React.ReactNode }> = ({ nom, k: o, children }) => <div style={{ opacity: Math.min(1, o * 3) }}><div style={{ height: 112, borderRadius: 11, background: "#fbfaf9", border: "1px solid #ebe8e6", padding: "8px 10px", boxSizing: "border-box" }}>{children}</div><div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 500, color: G2, margin: "6px 2px 0", letterSpacing: "-0.02em" }}><span>{nom}</span><span style={{ color: G1 }}>ind. C</span></div></div>;
  return (<><Tete I={DraftingCompass} titre="Planches" sous="Maison Lemoine · indice C" droite={<span style={{ display: "flex", alignItems: "baseline", gap: 8 }}><Compte v={n(t)} v0={n(t - 1 / 60)} n={2} taille={46} graisse={650} largeur={0.6} /><span style={{ fontSize: 16.5, fontWeight: 500, color: G1, letterSpacing: "-0.02em", position: "relative", top: -7 }}>planches</span></span>} />
    <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
      <div style={{ width: 530, height: 364, borderRadius: 13, background: "#fdfcfb", border: "1px solid #ebe8e6", boxSizing: "border-box", padding: 12, position: "relative", backgroundImage: "linear-gradient(#f5f2f0 1px,transparent 1px),linear-gradient(90deg,#f5f2f0 1px,transparent 1px)", backgroundSize: "26px 26px", backgroundPosition: "-1px -1px" }}><PlanMaison k={k} coupe={q(t, d + 1.2, 1.1, (x) => x)} /></div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 13 }}><Vig nom="Coupe AA" k={q(t, d + 0.5, 0.4)}><Coupe k={q(t, d + 0.55, 1.5, (x) => x)} /></Vig><Vig nom="Façade sud" k={q(t, d + 0.7, 0.4)}><Facade k={q(t, d + 0.75, 1.5, (x) => x)} /></Vig><Pose d={d + 1.2} style={{ height: 64, borderRadius: 11, background: CHAMP, padding: "11px 14px", boxSizing: "border-box" }}><Capitales>PIÈCE DU PERMIS</Capitales><div style={{ fontSize: 15.5, fontWeight: 600, letterSpacing: "-0.025em", marginTop: 5, whiteSpace: "nowrap" }}>PC2, plan de masse</div></Pose></div>
    </div></>);
};
const HONO = [["PE", "Pôle enfance", "APD validée", "12 400 €"], ["ML", "Maison Lemoine", "Permis déposé", "6 800 €"], ["VB", "Villa Bellevue", "APS validée", "4 200 €"], ["LA", "Les Alizés", "Esquisse validée", "3 900 €"], ["ER", "Extension Rolland", "APS validée", "2 700 €"]];
const TEINTES = ["#d0002c", "#17171a", "#8f5a4a", "#6f7276", "#b4475c"];
export const Honoraires: React.FC<{ d: number }> = ({ d }) => (<>
  <Tete I={Wallet} titre="Honoraires" sous="Factures prêtes · décembre 2026" />
  <div style={{ marginTop: 9 }}>{HONO.map((l, i) => <Pose key={l[0]} d={d + 0.12 + i * 0.07} style={{ display: "flex", alignItems: "center", height: 43, gap: 12, fontSize: 15.5, fontWeight: 500, letterSpacing: "-0.02em", borderTop: `1px solid ${FILET}` }}><span style={{ width: 29, height: 29, borderRadius: 9, background: TEINTES[i], color: "#fff", fontSize: 11.5, fontWeight: 700, letterSpacing: 0, display: "grid", placeItems: "center" }}>{l[0]}</span><span style={{ flex: 1, fontWeight: 600 }}>{l[1]}</span><Tag>{l[2]}</Tag><span style={{ width: 98, textAlign: "right", fontFamily: MONO5, fontWeight: 700, letterSpacing: "-0.05em" }}>{l[3]}</span></Pose>)}</div></>);
const PHASES = ["ESQ", "APS", "APD", "PC", "PRO", "DCE"];
const DOSSIERS: [string, string, number][] = [["Pôle enfance", "Équipement", 3], ["Maison Lemoine", "Maison", 4], ["Groupe scolaire", "Équipement", 5.5], ["Villa Bellevue", "Maison", 2], ["Immeuble Les Alizés", "Logements", 1]];
export const Dossiers: React.FC<{ d: number }> = ({ d }) => { const t = useT(); return (<>
  <Tete I={FolderKanban} titre="Dossiers" sous="Chaque projet, de l’esquisse au chantier" droite={<span style={{ display: "flex", width: 372 }}>{PHASES.map((p) => <Capitales key={p} style={{ width: 62, textAlign: "center" }}>{p}</Capitales>)}</span>} />
  <div style={{ marginTop: 8 }}>{DOSSIERS.map(([n, g, v], i) => { const k = q(t, d + 0.25 + i * 0.08, 0.75, E.recul) * v; return <Pose key={n} d={d + 0.1 + i * 0.07} style={{ display: "flex", alignItems: "center", height: 46, fontSize: 16, fontWeight: 500, letterSpacing: "-0.02em", borderTop: `1px solid ${FILET}` }}><Building2 size={18} color={G1} strokeWidth={2} /><span style={{ marginLeft: 11, fontWeight: 600, width: 190 }}>{n}</span><span style={{ flex: 1, color: G1 }}>{g}</span><span style={{ display: "flex", width: 372 }}>{PHASES.map((p, j) => <span key={p} style={{ width: 62, padding: "0 3px", boxSizing: "border-box" }}><span style={{ display: "block", height: 9, borderRadius: 5, background: "#ebe8e6", overflow: "hidden" }}><span style={{ display: "block", height: 9, borderRadius: 5, width: `${Math.min(1, Math.max(0, k - j)) * 100}%`, background: j === Math.ceil(v) - 1 ? ROUGE : C.encre }} /></span></span>)}</span></Pose>; })}</div></>); };
export { alpha, Pose, Tag };
