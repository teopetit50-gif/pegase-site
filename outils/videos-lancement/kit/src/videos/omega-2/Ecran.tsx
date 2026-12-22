import React from "react";
import { ArrowLeft, ArrowRight, Boxes, Check, EllipsisVertical, FileText, Landmark, Printer, RotateCw, Truck, X } from "lucide-react";
import { Img, staticFile } from "remotion";
import { CARTE, CHIFFRE, E, INTER, mix } from "../../kit/theme";
import { q, useT } from "./outils";

/** Le logiciel, dessiné à la taille de la fenêtre de la référence : 1242 × 794. Fond sombre, un document blanc, une touche citron, comme elle. */
export const LW = 1242, HW = 794;
const CITRON = "#d8ff62";
const Barre: React.FC<{ w: number | string; h?: number; c?: string; r?: number; style?: React.CSSProperties }> = ({ w, h = 6, c = "#3a3b42", r = 3, style }) => <div style={{ width: w, height: h, borderRadius: r, background: c, flexShrink: 0, ...style }} />;
const Lg: React.FC<{ a: React.ReactNode; b: React.ReactNode; c?: string }> = ({ a, b, c = "#4a4a50" }) => <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, color: c, padding: "5.5px 0", borderTop: "1px solid #ececef", alignItems: "center" }}><span>{a}</span><span style={{ fontFamily: CHIFFRE, fontWeight: 500 }}>{b}</span></div>;

export const Ecran: React.FC<{ signe: number }> = ({ signe }) => (
  <div style={{ position: "absolute", inset: 0, borderRadius: 13, overflow: "hidden", fontFamily: INTER, letterSpacing: "-.02em", color: "#f3f3f5" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 80, bottom: 0, background: "#0f1013" }} />
    <div style={{ position: "relative" }}>
    {/* onglets */}
    <div style={{ height: 40, background: "#dee1e6", display: "flex", alignItems: "flex-end", paddingLeft: 18, position: "relative" }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => <div key={c} style={{ position: "absolute", left: 18 + i * 18, top: 15, width: 11, height: 11, borderRadius: 9, background: c }} />)}
      <div style={{ marginLeft: 74, height: 31, width: 236, background: "#fff", borderRadius: "10px 10px 0 0", display: "flex", alignItems: "center", gap: 8, padding: "0 12px", fontSize: 12.5, color: "#2a2b30", fontWeight: 500 }}><div style={{ width: 16, height: 16, borderRadius: 4, background: "#ec1100", display: "grid", placeItems: "center" }}><Img src={staticFile("logo/omega-blanc.png")} style={{ width: 11 }} /></div>Omega, votre entreprise</div>
    </div>
    {/* barre d'outils */}
    <div style={{ height: 40, background: "#fff", display: "flex", alignItems: "center", color: "#5b5d64", position: "relative", padding: "0 16px", gap: 13 }}>
      <ArrowLeft size={15} /><ArrowRight size={15} /><RotateCw size={14} />
      <div style={{ position: "absolute", left: 104, right: 176, top: 6, height: 28, borderRadius: 14, background: "#eff1f4", display: "flex", alignItems: "center", padding: "0 14px", fontSize: 12, color: "#3b3c42", fontWeight: 450 }}>Ventes&nbsp; ›&nbsp; Devis&nbsp; ›&nbsp; Lemaire</div>
      <Printer size={16} strokeWidth={2} style={{ position: "absolute", right: 146, top: 12 }} />
      <div style={{ position: "absolute", right: 34, top: 7.5, width: 101, height: 25, borderRadius: 7, overflow: "hidden", background: "#ec1100", boxShadow: "0 1px 3px rgba(190,20,0,.3)", fontSize: 11, fontWeight: 600, color: "#fff" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", }}>Marquer signé</div>
        <div style={{ position: "absolute", inset: 0, background: "#1f8a4c", display: "flex", alignItems: "center", justifyContent: "center", gap: 5, visibility: signe > 0 ? "visible" : "hidden", clipPath: `circle(${signe * 112}% at 66% 62%)` }}><Check size={13} strokeWidth={3} />Signé</div>
      </div>
      <EllipsisVertical size={17} strokeWidth={2.6} style={{ position: "absolute", right: 9, top: 11.5 }} />
    </div>
    {/* modules */}
    <div style={{ height: 43, display: "flex", alignItems: "center", gap: 21, padding: "0 16px", fontSize: 12, color: "#9fa0a8", fontWeight: 500 }}>
      <div style={{ width: 24, height: 24, borderRadius: 7, background: "#fff", display: "grid", placeItems: "center" }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: 17 }} /></div>
      <span style={{ color: CITRON }}>Ventes</span>{["Achats", "Stock", "Banque", "Comptabilité", "Documents", "Clients", "Dépôts"].map((x) => <span key={x}>{x}</span>)}
      <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}><div style={{ height: 27, padding: "0 13px", borderRadius: 8, background: "#23242a", color: "#e6e6ea", display: "flex", alignItems: "center" }}>2 dépôts</div><div style={{ height: 27, padding: "0 13px", borderRadius: 8, background: CITRON, color: "#14150c", display: "flex", alignItems: "center", fontWeight: 600 }}>Nouveau devis</div></div>
    </div>
    {/* rangée 1 : trois grandes vignettes */}
    <div style={{ display: "flex", gap: 11, padding: "0 8px" }}>
      <div style={{ width: 434, height: 241, borderRadius: 9, background: "linear-gradient(150deg,#2c3140,#1b1e27)", padding: 20, boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
        <div style={{ fontSize: 12, color: "#a7abbb" }}>Ventes du mois</div><div style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-.04em", marginTop: 4 }}>128 400 €</div>
        <svg viewBox="0 0 434 130" style={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%" }}><defs><linearGradient id="ev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f8cff" stopOpacity=".5" /><stop offset="1" stopColor="#6f8cff" stopOpacity="0" /></linearGradient></defs><path d="M0 96 C50 88 78 74 120 80 S190 96 236 62 S318 50 352 34 S410 22 434 14 V130 H0Z" fill="url(#ev)" /><path d="M0 96 C50 88 78 74 120 80 S190 96 236 62 S318 50 352 34 S410 22 434 14" fill="none" stroke="#8da4ff" strokeWidth="3.4" /></svg>
      </div>
      <div style={{ width: 427, height: 241, borderRadius: 9, background: "#fff", color: "#17171a", padding: "16px 22px", boxSizing: "border-box", position: "relative", fontFamily: CARTE, letterSpacing: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><div><div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-.02em" }}>Devis Lemaire</div><div style={{ fontSize: 11, color: "#8a8a91", marginTop: 2 }}>D-0312 · dépôt nord</div></div>
          <div style={{ position: "relative", height: 24, minWidth: 74 }}><div style={{ position: "absolute", right: 0, padding: "5px 11px", borderRadius: 12, fontSize: 11, fontWeight: 600, background: "#f1f1f4", color: "#66666d", opacity: 1 - signe }}>Envoyé</div><div style={{ position: "absolute", right: 0, padding: "5px 11px", borderRadius: 12, fontSize: 11, fontWeight: 600, background: "#e6f4ea", color: "#1f8a4c", opacity: signe }}>Signé</div></div></div>
        <div style={{ marginTop: 10 }}><Lg a="Câble 2,5 mm², couronne 100 m" b={<Barre w={44} c="#c9c9cf" />} /><Lg a="Disjoncteur 16 A" b={<Barre w={36} c="#c9c9cf" />} /><Lg a="Gaine ICTA 20, couronne 100 m" b={<Barre w={40} c="#c9c9cf" />} /></div>
        <div style={{ position: "absolute", right: 22, bottom: 14, textAlign: "right" }}><div style={{ fontSize: 10.5, color: "#8a8a91" }}>Total hors taxes</div><div style={{ fontFamily: CHIFFRE, fontWeight: 700, fontSize: 25, letterSpacing: "-.05em", color: "#dc1230" }}>2 150,00 €</div></div>
        <div style={{ position: "absolute", left: 22, bottom: 20, display: "flex", flexDirection: "column", gap: 6 }}><Barre w={124} c="#e4e4e8" /><Barre w={84} c="#e4e4e8" /></div>
      </div>
      <div style={{ width: 380, height: 241, borderRadius: 9, background: "linear-gradient(160deg,#f3f0ea,#e4ded4)", color: "#17171a", padding: 20, boxSizing: "border-box", overflow: "hidden", position: "relative" }}>
        <div style={{ fontSize: 12, color: "#6f6a60" }}>Livraisons de la semaine</div><div style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-.04em", marginTop: 4 }}>Jeudi 26 novembre</div>
        <div style={{ display: "flex", gap: 8, position: "absolute", left: 20, bottom: 20 }}>{[74, 118, 92, 138, 60].map((h, i) => <div key={i} style={{ width: 46, height: h, alignSelf: "flex-end", borderRadius: 7, background: i === 3 ? CITRON : "#cfc7b8" }} />)}</div>
      </div>
    </div>
    <div style={{ display: "flex", gap: 11, padding: "10px 10px 0" }}>{[["VENTES", "Le mois en cours, d'un seul regard."], ["DEVIS", "Prêt à signer, prêt à livrer."], ["LIVRAISONS", "Le bon dépôt, le bon jour."]].map(([a, b], i) => <div key={a} style={{ width: [434, 427, 370][i] }}><div style={{ fontSize: 11.5, fontWeight: 700, color: i === 1 ? CITRON : "#fff" }}>{a}</div><div style={{ fontSize: 11, color: "#85868e", marginTop: 4 }}>{b}</div></div>)}</div>
    {/* rangée 2 */}
    <div style={{ display: "flex", gap: 11, padding: "22px 10px 0" }}>
      <div style={{ width: 512, height: 224, borderRadius: 10, background: "linear-gradient(120deg,#22252b 20%,#3b4236)", padding: "20px 22px", boxSizing: "border-box" }}><div style={{ fontSize: 27, fontWeight: 600, letterSpacing: "-.04em", lineHeight: 1.12 }}>TROIS DEVIS<br /><span style={{ color: CITRON }}>ATTENDENT VOTRE ACCORD</span></div>{["Préparés cette nuit", "Relus avant envoi", "Reliés au stock"].map((x) => <div key={x} style={{ fontSize: 11, color: "#b3b5ba", marginTop: 8 }}>✓&nbsp; {x}</div>)}<div style={{ display: "inline-flex", marginTop: 14, height: 31, padding: "0 17px", borderRadius: 8, background: CITRON, color: "#14150c", fontWeight: 600, fontSize: 12, alignItems: "center" }}>Relire les devis</div></div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 11 }}>{[["En banque", "54 210 €", Landmark], ["À encaisser", "14 870 €", FileText], ["À payer", "39 293 €", FileText], ["Dépôt nord", "Seuil atteint", Boxes], ["Commande", "Confirmée", Truck], ["Factures lues", "12", FileText]].map(([a, b, I], i) => { const Ic = I as typeof FileText; return <div key={i} style={{ height: 106, borderRadius: 10, background: i === 3 ? "linear-gradient(140deg,#1d2a22,#1f6b3b)" : "#1f2025", padding: 14, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Ic size={16} color="#c7c8ce" /><div><div style={{ fontSize: 13, fontWeight: 600 }}>{b as string}</div><div style={{ fontSize: 10.5, color: "#85868e", marginTop: 3 }}>{a as string}</div></div></div>; })}</div>
    </div>
    <div style={{ margin: "14px 8px 0", height: 130, borderRadius: "16px 16px 0 0", background: "#000", position: "relative", overflow: "hidden" }}>
      {["#1fb7ad", "#ffffff", CITRON, "#2b6fd6"].map((c, i) => <React.Fragment key={c}><div style={{ position: "absolute", left: 10 + i * 88, top: 26 + i * 8, width: 112, height: 130, background: `linear-gradient(160deg,${c},#0b0c0e 88%)`, transform: `skewX(${26 - i * 3}deg)`, borderRadius: 6, borderLeft: "2px solid #000" }} /><div style={{ position: "absolute", right: 10 + i * 88, top: 26 + i * 8, width: 112, height: 130, background: `linear-gradient(200deg,${["#e0483a", "#f0f0ee", "#7a4be0", "#1d8a5c"][i]},#0b0c0e 88%)`, transform: `skewX(${-26 + i * 3}deg)`, borderRadius: 6, borderRight: "2px solid #000" }} /></React.Fragment>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 16, display: "flex", justifyContent: "center", alignItems: "center", gap: 7, fontSize: 14, fontWeight: 600 }}><Img src={staticFile("logo/omega-blanc.png")} style={{ width: 19 }} />Omega</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 42, textAlign: "center", fontSize: 50, fontWeight: 800, letterSpacing: "-.045em", whiteSpace: "pre" }}>UNE SEULE SAISIE</div>
    </div>
    </div>
  </div>);

/** Le panneau qui se déploie sous le bouton : « Une saisie, à jour partout ». 296 × 648 dans la fenêtre. */
export const PW = 296, PH = 648;
const LIGNES = [["Stock", "Réservé au dépôt nord", Boxes], ["Fournisseur", "Commande préparée", Truck], ["Comptabilité", "Écriture à valider", FileText]] as const;
export const Panneau: React.FC<{ coche: number[]; survol: number }> = ({ coche, survol }) => {
  const t = useT();
  return (<div style={{ position: "absolute", inset: 0, borderRadius: 10, overflow: "hidden", background: "radial-gradient(84% 44% at 94% 16%,#86091a 0%,#37050d 32%,#0c0406 62%,#050405 100%)", fontFamily: INTER, color: "#fff", letterSpacing: "-.02em", boxShadow: "0 26px 60px rgba(0,0,0,.5)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "13px 14px 0" }}><Img src={staticFile("logo/omega-blanc.png")} style={{ width: 20 }} /><span style={{ fontSize: 13.5, fontWeight: 600 }}>Omega</span><X size={13} style={{ marginLeft: "auto" }} color="#c9c4c6" /></div>
    <div style={{ padding: "15px 15px 0", fontSize: 12.5, fontWeight: 600 }}>Devis Lemaire<div style={{ fontSize: 10.5, color: "#b9aeb1", fontWeight: 450, marginTop: 4 }}>Signé ce matin</div></div>
    <div style={{ position: "absolute", right: 17, top: 45, width: 46, height: 46, borderRadius: 12, background: "linear-gradient(160deg,#2a2224,#0c090a)", border: "1.5px solid #6b1520", display: "grid", placeItems: "center", transform: "rotate(8deg)" }}><Check size={24} strokeWidth={3} color="#fff" /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 117, display: "flex", justifyContent: "center" }}><div style={{ padding: "7px 14px", borderRadius: 14, background: "rgba(255,255,255,.1)", fontSize: 10.5, fontWeight: 500 }}>Tout est relié</div></div>
    <div style={{ position: "absolute", left: 7, right: 7, top: 148, bottom: -20, borderRadius: 13, background: "#f1f1f3", color: "#17171a", padding: 9, fontFamily: CARTE, letterSpacing: 0 }}>
      <div style={{ borderRadius: 10, background: "#fff", padding: "13px 13px 8px", boxShadow: survol > 0 ? `0 0 0 ${1.8 * survol}px #dc1230, 0 0 ${18 * survol}px rgba(220,18,48,.35)` : "0 1px 3px rgba(0,0,0,.06)", height: 190, boxSizing: "border-box" }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Une saisie, à jour partout</div>
        {LIGNES.map(([a, b, Ic], i) => { const v = coche[i]; return <div key={a} style={{ display: "flex", alignItems: "center", gap: 9, padding: "8.5px 0", borderTop: i ? "1px solid #f0f0f2" : undefined, marginTop: i ? 0 : 4 }}><div style={{ width: 26, height: 26, borderRadius: 8, background: "#fdecef", display: "grid", placeItems: "center" }}><Ic size={14} color="#c2123a" /></div><div style={{ flex: 1 }}><div style={{ fontSize: 11.5, fontWeight: 600 }}>{a}</div><div style={{ fontSize: 9.8, color: "#8a8a91", marginTop: 1 }}>{b}</div></div><div style={{ width: 19, height: 19, borderRadius: 10, background: v > 0.02 ? "#1f9d57" : "#fff", border: v > 0.02 ? "none" : "1.6px solid #d9d9de", boxSizing: "border-box", display: "grid", placeItems: "center", transform: `scale(${v > 0.02 ? mix(1.5, 1, v) : 1})` }}>{v > 0.02 ? <Check size={12} strokeWidth={3.4} color="#fff" /> : null}</div></div>; })}
      </div>
      <div style={{ borderRadius: 10, background: "#fff", padding: 13, marginTop: 9, height: 196, boxSizing: "border-box", boxShadow: "0 1px 3px rgba(0,0,0,.06)", position: "relative" }}><div style={{ fontSize: 14, fontWeight: 600 }}>Où va la commande</div><svg viewBox="0 0 250 140" style={{ width: "100%", marginTop: 8 }}><rect x="4" y="60" width="76" height="62" rx="8" fill="#ececf0" /><rect x="170" y="14" width="76" height="62" rx="8" fill="#ececf0" /><path d="M80 92 C130 92 116 44 170 44" fill="none" stroke="#dc1230" strokeWidth="3" strokeDasharray="7 7" strokeDashoffset={-t * 40} /><circle cx="80" cy="92" r="6" fill="#dc1230" /><circle cx="170" cy="44" r="6" fill="#dc1230" /></svg></div>
      <div style={{ borderRadius: 10, background: "#fff", padding: 13, marginTop: 9, height: 120, boxSizing: "border-box" }}><div style={{ fontSize: 14, fontWeight: 600 }}>Trésorerie</div></div>
    </div>
  </div>);
};
void q; void E;
