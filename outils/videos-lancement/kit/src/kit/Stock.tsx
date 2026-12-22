import { ArrowDownLeft, ArrowUpRight, Check, ClipboardCheck, LucideIcon, Package, Phone, ReceiptText, Truck, Warehouse } from "lucide-react";
import React from "react";
import { Img, staticFile } from "remotion";
import { N, OUTFIT } from "./Plis";
import { INTER } from "./theme";

/** Les écrans du film « Un seul stock ». Données publiées sur le site (components/gestion/visuels.tsx) : article CE-N01, cinq mouvements, BC-0119, D-0314. */
export const K = { orange: "#ff6b35", rose: "#f2559b", violet: "#8b74ee", bleu: "#4c86f7", ciel: "#dbe7ff", nuit: "#15131c", vert: "#2f9e5b", vertPale: "#dff5e6" };
export const txt: React.CSSProperties = { fontFamily: INTER, color: N.encre, letterSpacing: "-0.02em", whiteSpace: "nowrap", fontFeatureSettings: '"tnum" 1, "lnum" 1', lineHeight: 1.25 };
const L = ({ g, d, k = 1, fort, filet = true }: { g: React.ReactNode; d: React.ReactNode; k?: number; fort?: boolean; filet?: boolean }) => <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: `${11 * k}px 0`, borderTop: filet ? `${Math.max(1, 1.5 * k)}px solid ${N.filet}` : undefined, fontSize: 21 * k, fontWeight: fort ? 600 : 450 }}><span>{g}</span><span>{d}</span></div>;

export type Mvt = { quand: string; quoi: string; ref: string; q: string; reste: string; icone: LucideIcon; c: string };
export const MOUVEMENTS: Mvt[] = [
  { quand: "20 nov.", quoi: "Vente", ref: "F-2053", q: "− 24", reste: "12", icone: ArrowUpRight, c: K.orange },
  { quand: "18 nov.", quoi: "Vente", ref: "F-2048", q: "− 30", reste: "36", icone: ArrowUpRight, c: K.orange },
  { quand: "13 nov.", quoi: "Réception", ref: "BC-0116", q: "+ 60", reste: "66", icone: ArrowDownLeft, c: K.bleu },
  { quand: "9 nov.", quoi: "Vente", ref: "F-2039", q: "− 18", reste: "6", icone: ArrowUpRight, c: K.orange },
  { quand: "2 nov.", quoi: "Inventaire", ref: "deux dépôts", q: "—", reste: "24", icone: ClipboardCheck, c: K.violet },
];

/** Un vrai code-barres (Code 128, jeu B). */
const M128 = "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112".split(" ");
export const CodeBarres: React.FC<{ texte: string; w: number; h: number; c?: string }> = ({ texte, w, h, c = N.encre }) => {
  const v = [...texte].map((x) => x.charCodeAt(0) - 32), somme = v.reduce((s, x, i) => s + x * (i + 1), 104) % 103, m = [104, ...v, somme, 106].map((i) => M128[i]).join(""), total = [...m].reduce((s, x) => s + +x, 0); let x = 0;
  return <svg width={w} height={h} viewBox={`0 0 ${total} 10`} preserveAspectRatio="none" style={{ display: "block" }}>{[...m].map((l, i) => { const r = i % 2 === 0 ? <rect key={i} x={x} y={0} width={+l} height={10} fill={c} /> : null; x += +l; return r; })}</svg>;
};

/** Jauge fine. */
const Trait = ({ v, k = 1, c = N.encre }: { v: number; k?: number; c?: string }) => <div style={{ height: 8 * k, borderRadius: 8, background: N.filet, overflow: "hidden" }}><div style={{ width: `${v}%`, height: "100%", borderRadius: 8, background: c }} /></div>;

/** La fiche article, comme sur le site. k : échelle. n : lignes de mouvements. */
export const Fiche: React.FC<{ k?: number; n?: number; pied?: boolean; aere?: boolean }> = ({ k = 1, n = 5, pied = true, aere }) => (
  <div style={{ ...txt, display: "flex", flexDirection: "column", gap: (aere ? 27 : 20) * k }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><div><div style={{ fontSize: 30 * k, fontWeight: 650, letterSpacing: "-0.035em" }}>Cartouche d'encre noire</div><div style={{ fontSize: 19 * k, color: N.gris, marginTop: 4 * k }}>Réf. CE-N01 · 2 dépôts</div></div></div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 14 * k }}><span style={{ fontSize: 104 * k, fontWeight: 600, letterSpacing: "-0.06em", lineHeight: 0.95 }}>12</span><span style={{ fontSize: 26 * k, color: N.gris }}>en stock</span></div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 * k }}>{([["Dépôt nord", "8", 66], ["Dépôt sud", "4", 33]] as const).map(([a, b, v]) => <div key={a} style={{ display: "flex", flexDirection: "column", gap: 9 * k }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 21 * k }}><span>{a}</span><span style={{ fontWeight: 600 }}>{b}</span></div><Trait v={v} k={k} c={K.bleu} /></div>)}</div>
    {n ? <div>{MOUVEMENTS.slice(0, n).map((m) => <div key={m.quand} style={{ display: "grid", gridTemplateColumns: `${84 * k}px 1fr ${64 * k}px ${48 * k}px`, alignItems: "center", fontSize: 20 * k, padding: `${(aere ? 17 : 11) * k}px 0`, borderTop: `${Math.max(1, 1.5 * k)}px solid ${N.filet}` }}><span style={{ color: N.gris }}>{m.quand}</span><span>{m.quoi} · {m.ref}</span><span style={{ textAlign: "right", color: N.gris }}>{m.q}</span><span style={{ textAlign: "right", fontWeight: 600 }}>{m.reste}</span></div>)}</div> : null}
    {pied ? <div style={{ display: "flex", alignItems: "center", gap: 12 * k, background: "#f5f4f8", borderRadius: 14 * k, padding: `${14 * k}px ${16 * k}px`, fontSize: 19 * k }}><Truck size={24 * k} strokeWidth={1.8} style={{ flex: "none" }} />BC-0119 · 200 attendus le 26 nov.</div> : null}
  </div>
);

/** Le devis D-0314 : l'article qui manque se voit dès la vente. */
export const Devis: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <div style={{ ...txt }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 34 * k, fontWeight: 650, letterSpacing: "-0.035em" }}>Devis D-0314</span><span style={{ fontSize: 19 * k, color: N.gris, border: `1.5px solid ${N.filet}`, borderRadius: 30, padding: `${6 * k}px ${14 * k}px` }}>Brouillon</span></div>
    <div style={{ fontSize: 21 * k, color: N.gris, margin: `${6 * k}px 0 ${26 * k}px` }}>Bertin & Cie · 20 novembre</div>
    {([["Ramette A4, carton de 5", "6"], ["Cartouche d'encre noire", "24"], ["Classeur à levier", "120"], ["Enveloppes C4, boîte de 250", "4"]] as const).map(([a, b], i) => <L key={a} g={a} d={b} k={k} fort={i === 1} />)}
    <div style={{ marginTop: 18 * k, borderRadius: 26 * k, background: "#f6f5f9", padding: `${26 * k}px ${28 * k}px` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}><span style={{ display: "flex", alignItems: "baseline", gap: 12 * k }}><span style={{ fontSize: 124 * k, fontWeight: 600, letterSpacing: "-0.06em", lineHeight: 0.86 }}>12</span><span style={{ fontSize: 25 * k, color: N.gris }}>en stock</span></span><span style={{ background: N.encre, color: "#fff", borderRadius: 40, fontSize: 20 * k, fontWeight: 550, padding: `${10 * k}px ${18 * k}px` }}>À commander</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 * k, marginTop: 28 * k, fontSize: 21 * k }}><span style={{ display: "flex", justifyContent: "space-between" }}>Dépôt nord <b style={{ fontWeight: 600 }}>8</b></span><span style={{ display: "flex", justifyContent: "space-between" }}>Dépôt sud <b style={{ fontWeight: 600 }}>4</b></span></div>
    </div>
    <div style={{ marginTop: 22 * k }}><L g="Total HT" d="1 153,60 €" k={k * 1.05} filet={false} /><L g="Total TTC" d="1 384,32 €" k={k * 1.05} fort /></div>
  </div>
);

/** La commande BC-0119. */
export const Commande: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <div style={{ ...txt }}>
    <div style={{ fontSize: 31 * k, fontWeight: 650, letterSpacing: "-0.035em" }}>Commande BC-0119</div><div style={{ fontSize: 20 * k, color: N.gris, margin: `${5 * k}px 0 ${22 * k}px` }}>Papeteries Dumas · dépôt nord</div>
    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 * k }}>{["Commandée", "Confirmée", "Reçue"].map((e, i) => <React.Fragment key={e}>{i ? <span style={{ flex: 1, height: 2, background: i < 2 ? N.encre : N.filet, margin: `0 ${10 * k}px` }} /> : null}<span style={{ display: "flex", alignItems: "center", gap: 8 * k, fontSize: 18 * k, color: i < 2 ? N.encre : N.gris }}><span style={{ width: 24 * k, height: 24 * k, borderRadius: 20, display: "grid", placeItems: "center", background: i < 2 ? N.encre : "#fff", border: i < 2 ? undefined : `2px solid ${N.clair}` }}>{i < 2 ? <Check size={15 * k} color="#fff" strokeWidth={3} /> : null}</span>{e}</span></React.Fragment>)}</div>
    {([["Cartouche d'encre noire", "200"], ["Ramette A4, carton de 5", "10"], ["Classeur à levier", "150"]] as const).map(([a, b], i) => <L key={a} g={a} d={b} k={k} fort={i === 0} />)}
    <L g="Total TTC" d="2 496,00 €" k={k} />
  </div>
);

/** Un téléphone sans marque, en volume (couches empilées). L'écran fait 480 × 1000. */
export const Telephone: React.FC<{ children: React.ReactNode; transform?: string; style?: React.CSSProperties; ombre?: string }> = ({ children, transform, style, ombre }) => (
  <div style={{ position: "absolute", width: 516, height: 1036, transformStyle: "preserve-3d", transform, ...style }}>
    {ombre ? <div style={{ position: "absolute", inset: 0, borderRadius: 92, boxShadow: ombre, transform: "translateZ(-34px)" }} /> : null}
    {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", inset: i < 2 || i > 9 ? 2 : 0, borderRadius: 90, background: i > 8 ? "linear-gradient(100deg,#8d8a96,#e9e7ee 8%,#6d6a76 22%,#4a4752 60%,#d8d5df 92%,#77747f)" : "linear-gradient(100deg,#4b4854,#8f8c98 10%,#3b3843 50%,#a5a2ad 92%,#54515c)", transform: `translateZ(${-34 + i * 3}px)` }} />)}
    <div style={{ position: "absolute", inset: 5, borderRadius: 86, background: "#0b0a0f", transform: "translateZ(0.5px)" }} />
    <div style={{ position: "absolute", inset: 18, borderRadius: 74, background: "#fff", overflow: "hidden", transform: "translateZ(1px)" }}>{children}<div style={{ position: "absolute", left: "50%", top: 22, width: 22, height: 22, marginLeft: -11, borderRadius: 20, background: "#0b0a0f" }} /></div>
  </div>
);
export const EcranMobile: React.FC = () => (
  <div style={{ ...txt, position: "absolute", inset: 0, padding: "24px 32px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 600, marginBottom: 40, padding: "0 10px" }}><span>8:30</span><span style={{ width: 40, height: 18, borderRadius: 6, border: `2px solid ${N.encre}`, padding: 2, display: "block" }}><span style={{ display: "block", width: "78%", height: "100%", background: N.encre, borderRadius: 2 }} /></span></div>
    <Fiche k={1.04} n={5} aere />
    <div style={{ position: "absolute", left: 32, right: 32, bottom: 78, height: 84, borderRadius: 40, background: N.encre, color: "#fff", display: "grid", placeItems: "center", fontSize: 24, fontWeight: 550 }}>Réceptionner BC-0119</div>
  </div>
);

/* ─────────── les mêmes articles, vus par chaque outil : une plaque de couleur, un objet d'interface, un chiffre ─────────── */
const plaque = (fond: string, enfants: React.ReactNode): React.ReactNode => <div style={{ position: "absolute", inset: 0, background: fond, overflow: "hidden" }}>{enfants}</div>;
const O = "0 12px 30px rgba(30,16,60,.16)";
export type Outil = "tableur" | "site" | "caisse" | "message" | "rayon" | "devis" | "appel" | "etiquette";
/** Dessiné dans un carré de 300 ; s'étire proprement en hauteur. */
export const Vue: React.FC<{ o: Outil; n: string }> = ({ o, n }) => {
  const g = (t: number): React.CSSProperties => ({ fontFamily: OUTFIT, fontWeight: 600, fontSize: t, letterSpacing: "-0.05em", lineHeight: 1 });
  switch (o) {
    case "tableur": return plaque("linear-gradient(160deg,#e9fbef,#bfeccd)", <div style={{ ...txt, position: "absolute", left: 34, top: 40, right: -60, bottom: -30, background: "#fff", borderRadius: "18px 0 0 0", boxShadow: O, overflow: "hidden" }}>{[["", "A", "B"], ["1", "Article", "Qté"], ["2", "Encre noire", n], ["3", "Ramette", "10"], ["4", "Classeur", "150"], ["5", "Enveloppe", "4"], ["6", "", ""]].map((l, j) => <div key={j} style={{ display: "grid", gridTemplateColumns: "42px 130px 130px", height: 44, borderBottom: "1.5px solid #e6ebe7", fontSize: 19, background: j === 0 ? "#f2f6f3" : undefined }}>{l.map((c, i) => <span key={i} style={{ borderRight: "1.5px solid #e6ebe7", display: "flex", alignItems: "center", paddingLeft: 12, color: i === 0 || j === 0 ? "#8b9a90" : N.encre, fontWeight: j === 2 && i ? 650 : 450, outline: j === 2 && i === 2 ? "3.5px solid #1f9d57" : undefined, outlineOffset: -2 }}>{c}</span>)}</div>)}</div>);
    case "site": return plaque("linear-gradient(170deg,#6fa5ff,#3568ee)", <div style={{ ...txt, position: "absolute", left: 32, right: 32, top: 36, bottom: -40, background: "#fff", borderRadius: "22px 22px 0 0", boxShadow: O, padding: 20 }}><div style={{ height: 76, borderRadius: 14, background: "linear-gradient(150deg,#eef3ff,#d5e2ff)", display: "grid", placeItems: "center" }}><Package size={44} strokeWidth={1.6} color="#3568ee" /></div><div style={{ fontSize: 19, fontWeight: 600, marginTop: 16 }}>Encre noire CE-N01</div><div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 21, marginTop: 8, color: "#1f8a4c", fontWeight: 600 }}><span style={{ width: 11, height: 11, borderRadius: 9, background: "#2fb566" }} />{n} en stock</div><div style={{ marginTop: 16, height: 50, borderRadius: 30, background: N.encre, color: "#fff", display: "grid", placeItems: "center", fontSize: 19, fontWeight: 550 }}>Ajouter au panier</div></div>);
    case "caisse": return plaque("linear-gradient(165deg,#ff9b52,#ff5a2c)", <div style={{ ...txt, position: "absolute", left: 36, right: 36, top: 34, bottom: 34, minHeight: 232 }}><div style={{ background: "rgba(255,255,255,.22)", borderRadius: 18, padding: "12px 18px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 18, lineHeight: 1.2 }}>CE-N01<br />Reste</span><span style={g(52)}>{n}</span></div><div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 9, marginTop: 13 }}>{["7", "8", "9", "+", "4", "5", "6", "−", "1", "2", "3", "="].map((c) => <span key={c} style={{ height: 40, borderRadius: 12, background: "+−=".includes(c) ? "#fff" : "rgba(255,255,255,.3)", color: "+−=".includes(c) ? "#f0561f" : "#fff", display: "grid", placeItems: "center", fontSize: 21, fontWeight: 600 }}>{c}</span>)}</div></div>);
    case "message": return plaque("linear-gradient(165deg,#ff8fbe,#ee3f8d)", <div style={{ ...txt, position: "absolute", left: 28, right: 28, top: 48, display: "flex", flexDirection: "column", gap: 14, fontSize: 20 }}><span style={{ alignSelf: "flex-start", background: "rgba(255,255,255,.28)", color: "#fff", borderRadius: "22px 22px 22px 6px", padding: "13px 18px" }}>Il en reste combien ?</span><span style={{ alignSelf: "flex-end", background: "#fff", borderRadius: "22px 22px 6px 22px", padding: "12px 20px", display: "flex", alignItems: "baseline", gap: 9, boxShadow: O }}><span style={g(62)}>{n}</span>encres noires</span><span style={{ alignSelf: "flex-start", background: "rgba(255,255,255,.28)", color: "#fff", borderRadius: "22px 22px 22px 6px", padding: "13px 18px" }}>C'est noté.</span></div>);
    case "rayon": return plaque("linear-gradient(165deg,#a998ff,#6f57e6)", <div style={{ position: "absolute", left: 34, right: 34, top: 34, bottom: 34 }}><div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }}>{Array.from({ length: 15 }, (_, i) => <span key={i} style={{ aspectRatio: "1", borderRadius: 10, background: i === 7 ? "#fff" : "rgba(255,255,255,.2)", display: "grid", placeItems: "center" }}>{i === 7 ? <Package size={22} strokeWidth={2} color="#6f57e6" /> : null}</span>)}</div><div style={{ ...txt, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 18 }}><span style={{ fontSize: 19, lineHeight: 1.25, opacity: 0.92 }}>En<br />rayon</span><span style={g(66)}>{n}</span></div></div>);
    case "devis": return plaque("linear-gradient(170deg,#fff3e6,#ffd9b8)", <div style={{ ...txt, position: "absolute", left: 38, right: 38, top: 38, bottom: -40, background: "#fff", borderRadius: 14, boxShadow: O, padding: "18px 20px" }}><div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 20, fontWeight: 650 }}><ReceiptText size={24} strokeWidth={1.9} color={K.orange} />Devis D-0314</div><div style={{ display: "flex", alignItems: "baseline", gap: 9, margin: "16px 0 12px" }}><span style={g(66)}>{n}</span><span style={{ fontSize: 18, color: N.gris }}>disponibles</span></div>{["Encre noire × 24", "Classeur × 120", "Ramette A4 × 6"].map((t) => <div key={t} style={{ fontSize: 17, padding: "9px 0", borderTop: `1.5px solid ${N.filet}` }}>{t}</div>)}</div>);
    case "appel": return plaque("linear-gradient(170deg,#2a2536,#100e17)", <div style={{ ...txt, position: "absolute", inset: 0, color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 34 }}><span style={{ width: 62, height: 62, borderRadius: 40, background: "linear-gradient(160deg,#8cf0ac,#2fb566)", display: "grid", placeItems: "center" }}><Phone size={28} strokeWidth={2} /></span><span style={{ fontSize: 21, fontWeight: 600, marginTop: 14 }}>Comptoir</span><div style={{ display: "flex", alignItems: "center", gap: 5, height: 44, margin: "8px 0" }}>{[12, 26, 38, 20, 34, 44, 24, 14, 30, 40, 22, 12, 26, 16].map((h, i) => <span key={i} style={{ width: 5, height: h, borderRadius: 5, background: i < 8 ? "#fff" : "rgba(255,255,255,.35)" }} />)}</div><span style={{ fontSize: 21, opacity: 0.9 }}>« Il en reste {n}. »</span></div>);
    case "etiquette": return plaque("linear-gradient(170deg,#eef2ff,#cddcff)", <div style={{ ...txt, position: "absolute", left: 34, right: 34, top: 44, background: "#fff", borderRadius: 18, boxShadow: O, padding: "20px 22px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}><span style={{ fontSize: 18, lineHeight: 1.3 }}>Encre<br />noire</span><span style={g(74)}>{n}</span></div><div style={{ marginTop: 16 }}><CodeBarres texte="CE-N01" w={188} h={62} /></div><div style={{ fontSize: 16, letterSpacing: ".22em", marginTop: 9, textAlign: "center" }}>CE-N01</div></div>);
  }
};

/* ─────────── le mur : une affiche par mouvement ─────────── */
const Grand = ({ children, t = 176, c = "#fff" }: { children: React.ReactNode; t?: number; c?: string }) => <span style={{ fontFamily: OUTFIT, fontWeight: 600, fontSize: t, letterSpacing: "-0.065em", lineHeight: 0.8, color: c }}>{children}</span>;
const Affiche: React.FC<{ fond: string; haut?: string; bas?: string; c?: string; children: React.ReactNode }> = ({ fond, haut, bas, c = "#fff", children }) => <div style={{ ...txt, position: "absolute", inset: 0, background: fond, color: c, padding: 28, overflow: "hidden" }}>{haut ? <div style={{ position: "absolute", left: 28, top: 24, fontSize: 25, fontWeight: 600 }}>{haut}</div> : null}{children}{bas ? <div style={{ position: "absolute", left: 28, bottom: 24, fontSize: 25, fontWeight: 600 }}>{bas}</div> : null}</div>;
const auCentre: React.CSSProperties = { position: "absolute", inset: 0, display: "grid", placeItems: "center" };
const Vert = ({ i, children }: { i: string; children: React.ReactNode }) => <div style={{ position: "absolute", inset: 0 }}><Img src={staticFile(`decor/${i}.webp`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />{children}</div>;
const Bulle = ({ children, icone: I }: { children: React.ReactNode; icone: LucideIcon }) => <span style={{ ...txt, background: "#fff", borderRadius: 40, padding: "14px 24px 14px 18px", fontSize: 25, fontWeight: 600, display: "flex", alignItems: "center", gap: 10, boxShadow: O }}><I size={27} strokeWidth={1.9} />{children}</span>;
export const AFFICHES: React.ReactNode[] = [
  <Affiche fond="linear-gradient(165deg,#ff9a4e,#ff5426)" haut="Vente F-2053" bas="Roux Conseil"><div style={auCentre}><Grand>−24</Grand></div></Affiche>,
  <Vert i="vallee-plein"><div style={auCentre}><Bulle icone={Warehouse}>Dépôt nord · 8</Bulle></div></Vert>,
  <Affiche fond="linear-gradient(170deg,#f6f5f9,#e6e4ec)" c={N.encre}><div style={{ position: "absolute", left: 40, right: 40, top: 62 }}><CodeBarres texte="CE-N01" w={260} h={150} /><div style={{ textAlign: "center", fontSize: 28, letterSpacing: ".24em", marginTop: 22, fontWeight: 500 }}>CE-N01</div></div></Affiche>,
  <Affiche fond="linear-gradient(165deg,#ff8fc0,#ec3787)" haut="Réception" bas="BC-0116"><div style={auCentre}><Grand>+60</Grand></div></Affiche>,
  <Affiche fond="linear-gradient(170deg,#76a9ff,#2f62ea)"><div style={{ position: "absolute", inset: 30, display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 11, alignContent: "center" }}>{Array.from({ length: 25 }, (_, i) => <span key={i} style={{ aspectRatio: "1", borderRadius: 11, background: i === 12 ? "#fff" : [3, 6, 15, 18, 21].includes(i) ? "rgba(255,255,255,.42)" : "rgba(255,255,255,.17)", display: "grid", placeItems: "center" }}>{i === 12 ? <Package size={28} color="#2f62ea" /> : null}</span>)}</div></Affiche>,
  <Affiche fond="linear-gradient(170deg,#d9fbe3,#a5eebb)" c="#14552f" haut="Livraison BL-0871"><div style={auCentre}><span style={{ width: 138, height: 138, borderRadius: 90, background: "#1f9d57", display: "grid", placeItems: "center" }}><Check size={84} color="#fff" strokeWidth={2.6} /></span></div></Affiche>,
  <Affiche fond="linear-gradient(165deg,#b3a3ff,#6a50e2)" haut="Novembre"><div style={{ position: "absolute", left: 30, right: 30, bottom: 30, display: "flex", alignItems: "flex-end", gap: 13 }}>{[24, 6, 66, 36, 12].map((v, i) => <span key={i} style={{ flex: 1, height: 22 + v * 2.9, borderRadius: 13, background: i === 4 ? "#fff" : "rgba(255,255,255,.34)" }} />)}</div></Affiche>,
  <Affiche fond="linear-gradient(170deg,#2b2538,#0e0c14)" haut="En stock"><div style={{ position: "absolute", left: 14, bottom: -34 }}><Grand t={330}>12</Grand></div></Affiche>,
  <Vert i="nuages-ciel"><div style={auCentre}><Bulle icone={Truck}>200 attendus</Bulle></div></Vert>,
  <Affiche fond="linear-gradient(170deg,#ffe9c9,#ffc887)" c="#6b3208" haut="Seuil"><div style={auCentre}><Grand c="#6b3208" t={190}>40</Grand></div></Affiche>,
  <Affiche fond="linear-gradient(160deg,#ff7a5c,#f1336b)"><div style={{ position: "absolute", left: -34, top: 28 }}><Truck size={340} strokeWidth={1.25} color="#fff" /></div></Affiche>,
  <Affiche fond="linear-gradient(170deg,#eaf1ff,#c4d7ff)" c="#1d3f9e" haut="Inventaire" bas="2 novembre"><div style={auCentre}><Grand c="#1d3f9e">24</Grand></div></Affiche>,
  <Vert i="collines-ciel"><Img src={staticFile("decor/collines-sol.webp")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} /><div style={auCentre}><Bulle icone={Warehouse}>Dépôt sud · 4</Bulle></div></Vert>,
  <Affiche fond="linear-gradient(165deg,#9b7cf5,#e0529f)" haut="Vente F-2048" bas="Bertin & Cie"><div style={auCentre}><Grand>−30</Grand></div></Affiche>,
];
