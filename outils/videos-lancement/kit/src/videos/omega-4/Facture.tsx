import React from "react";
import { AbsoluteFill } from "remotion";
import { FileStack, Mail, ScanLine } from "lucide-react";
import { CARTE, CHIFFRE, E, GEIST, mix, p, useF } from "../../kit/theme";
import { Fond } from "./Fond";
import { ACCENT, Titre, verre } from "./pieces";

const L = 860, H = 1216;
// prix unitaires et total publiés sur le site ; aucune quantité affichée, le site n’en donne pas
const LIGNES: [string, string, string][] = [["Ramette A4, carton de 5", "Papier", "48,00"], ["Classeur à levier", "Rangement", "2,40"], ["Cartouche d’encre noire", "Impression", "6,20"]];
/** La facture 8841, dessinée comme une vraie pièce. copie : la seconde, numérisée, un peu grise. */
const Feuille: React.FC<{ copie?: boolean }> = ({ copie }) => <div style={{ position: "absolute", left: -8, top: -8, padding: 8, width: L, height: H, willChange: "transform" }}><div style={{ position: "absolute", left: 8, top: 8, width: L, height: H, background: copie ? "linear-gradient(170deg,#f1eee8,#e6e2da)" : "linear-gradient(170deg,#fffefb,#faf7f1)", borderRadius: 5, fontFamily: CARTE, color: copie ? "#38342f" : "#1d1a17", boxShadow: `0 0 2.2px 0.4px ${copie ? "#e6e2da" : "#fbf8f2"}` }}>
  <div style={{ position: "absolute", left: 66, right: 66, top: 62, display: "flex", justifyContent: "space-between" }}>
    <div><div style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 50, height: 50, borderRadius: 12, background: copie ? "#5b6664" : "#2f4643", display: "grid", placeItems: "center" }}><FileStack size={26} color="#f4efe6" /></span><b style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.01em" }}>Papeteries Dumas</b></div><p style={{ margin: "20px 0 0", fontSize: 18, lineHeight: 1.5, color: "#847d74" }}>Fournitures de bureau<br />Service facturation</p></div>
    <div style={{ textAlign: "right" }}><b style={{ fontSize: 40, fontWeight: 600, letterSpacing: "0.01em" }}>Facture</b><p style={{ margin: "8px 0 0", fontSize: 19, lineHeight: 1.55, color: "#847d74" }}>N° <span style={{ fontFamily: CHIFFRE, color: copie ? "#38342f" : "#1d1a17" }}>8841</span><br />12 novembre 2026<br />Échéance : 12 décembre 2026</p></div>
  </div>
  <div style={{ position: "absolute", left: 66, right: 66, top: 292, display: "flex", gap: 60, fontSize: 18, color: "#847d74", lineHeight: 1.5 }}><span>Facturé à<br /><b style={{ color: copie ? "#38342f" : "#1d1a17", fontWeight: 600, fontSize: 20 }}>Votre entreprise</b></span><span>Livré à<br /><b style={{ color: copie ? "#38342f" : "#1d1a17", fontWeight: 600, fontSize: 20 }}>Dépôt nord</b></span><span>Règlement<br /><b style={{ color: copie ? "#38342f" : "#1d1a17", fontWeight: 600, fontSize: 20 }}>Virement à 30 jours</b></span></div>
  <div style={{ position: "absolute", left: 66, right: 66, top: 408 }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 190px 150px", fontSize: 17, color: "#847d74", padding: "0 0 13px", borderBottom: "2px solid rgba(40,34,28,.75)" }}><span>Désignation</span><span>Famille</span><span style={{ textAlign: "right" }}>Prix unitaire HT</span></div>
    {LIGNES.map((l) => <div key={l[0]} style={{ display: "grid", gridTemplateColumns: "1fr 190px 150px", alignItems: "center", fontSize: 22, padding: "18px 0", borderBottom: "1.5px solid rgba(40,34,28,.10)" }}><span>{l[0]}</span><span style={{ fontSize: 19, color: "#847d74" }}>{l[1]}</span><span style={{ textAlign: "right", fontFamily: CHIFFRE, fontSize: 20.5 }}>{l[2]} €</span></div>)}
  </div>
  <div style={{ position: "absolute", right: 66, top: 700, width: 340, fontSize: 20, lineHeight: 1.95 }}>{[["Total HT", "860,40 €"], ["TVA 20 %", "172,08 €"]].map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", color: "#847d74" }}><span>{a}</span><span style={{ fontFamily: CHIFFRE }}>{b}</span></div>)}</div>
  <div style={{ position: "absolute", left: 66, top: 716, fontSize: 16.5, lineHeight: 1.55, color: "#9a938a" }}>Marchandise livrée le 12 novembre.<br />Merci d’indiquer le numéro de la facture<br />dans le libellé du virement.</div>
  {/* le talon : fournisseur et montant, ce que la macro compare */}
  <div style={{ position: "absolute", left: 0, right: 0, top: 960, borderTop: "2px dashed rgba(40,34,28,.22)" }} />
  <div style={{ position: "absolute", left: 66, right: 66, top: 1004, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
    <span><span style={{ display: "block", fontSize: 18, color: "#847d74", marginBottom: 7 }}>À régler à</span><b style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.01em" }}>Papeteries Dumas</b></span>
    <span style={{ textAlign: "right" }}><span style={{ display: "block", fontSize: 18, color: "#847d74", marginBottom: 7 }}>Net à payer</span><b style={{ fontSize: 40, fontWeight: 700, fontFamily: CHIFFRE, letterSpacing: "-0.03em" }}>1 032,48 €</b></span>
  </div>
  {copie ? <div style={{ position: "absolute", inset: 0, borderRadius: 5, background: "linear-gradient(94deg, rgba(60,50,40,.10), transparent 5%, transparent 96%, rgba(60,50,40,.12))" }} /> : null}
</div></div>;
const Puce: React.FC<{ I: typeof Mail; t: string; s: string; o: number }> = ({ I, t, s, o }) => <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "11px 24px 11px 12px", borderRadius: 40, color: "#fff", fontFamily: GEIST, whiteSpace: "nowrap", opacity: o, transform: `translateY(${(1 - o) * 22}px)`, ...verre(0.3, 16) }}><span style={{ width: 50, height: 50, borderRadius: 25, background: "rgba(255,255,255,.95)", display: "grid", placeItems: "center" }}><I size={24} color="#1d1a17" /></span><span><b style={{ display: "block", fontSize: 23, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{t}</b><span style={{ fontSize: 19, opacity: 0.85 }}>{s}</span></span></div>;

/** partie : le fond seul, ou les feuilles seules, pour glisser la fiche client entre les deux pendant le passage. */
export const Facture: React.FC<{ partie: "fond" | "feuilles" }> = ({ partie }) => {
  const f = useF();
  const a = p(f, 567, 24, E.arrivee), b = p(f, 593, 24, E.arrivee), mac = p(f, 634, 24, E.recul), part = p(f, 680, 16, E.sortie), fin = p(f, 692, 12, E.doux), lent = Math.max(0, f - 594) * 0.00045;
  // caméra : (ox, oy) = point de la feuille placé au centre de l'écran
  const s = mix(0.86, 2.02, mac) * (1 + lent) * (1 + 0.05 * fin), ox = mix(700, 452, mac), oy = mix(620, 1150, mac);
  const tr = (dx: number, dy: number, rz: number, plat: number) => `translate(960px,540px) scale(${s}) translate(${-ox + dx}px,${-oy + dy}px) perspective(2600px) translateZ(0.01px) rotateY(${mix(13, 0, plat)}deg) rotateX(${mix(7, 0, plat)}deg) rotateZ(${rz}deg)`;
  const vit = (t: number, v: number) => (1 - t) * v; const pan = -6 * (1 - p(f, 570, 34, E.arrivee)) + (f - 640) * 0.01;
  const lien = (k: number) => p(f, 652 + k * 9, 13, E.recul), tenir = 1 - p(f, 676, 8, E.doux);
  const bx = mix(1700, mix(176, 46, mac), b), by = mix(150, 214, mac) + part * 700;
  if (partie === "fond") return <AbsoluteFill style={{ opacity: p(f, 566, 11, E.doux) }}><Fond nuit={0.5} pan={pan} graine="d" h={500} flou={26 + 8 * mac} /></AbsoluteFill>;
  return <AbsoluteFill style={{ overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: 1 - fin, filter: fin > 0.02 && f < 706 ? `blur(${fin * 22}px)` : undefined }}>
      {/* la copie, glissée dessous */}
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: tr(bx, by, mix(9, mix(4.6, 0, mac), b), mac), filter: vit(b, 1) > 0.03 || part > 0.02 ? `blur(${vit(b, 18) + part * 10}px)` : undefined, opacity: b > 0 ? 1 - part : 0 }}>
        <div style={{ position: "absolute", left: 20, top: 34, width: L - 40, height: H - 30, boxShadow: `0 60px 110px 12px rgba(16,10,6,${0.5 * (1 - mac * 0.3)})` }} /><Feuille copie />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: tr(mix(1800, 0, a), 0, mix(-10, mix(-2.2, 0, mac), a), mac), filter: vit(a, 1) > 0.03 ? `blur(${vit(a, 20)}px)` : undefined }}>
        <div style={{ position: "absolute", left: 24, top: 34, width: L - 48, height: H - 34, boxShadow: `0 34px 70px 6px rgba(16,10,6,.42), 0 6px 18px rgba(16,10,6,.30)` }} /><Feuille />
      </div>
      {/* d'où elles viennent */}
      <div style={{ position: "absolute", left: 58, top: 128, opacity: 1 - mac * 3 }}><Puce I={Mail} t="Reçue par mail" s="12 novembre" o={p(f, 584, 13)} /></div>
      <div style={{ position: "absolute", left: 1228, top: 742, opacity: 1 - mac * 3 }}><Puce I={ScanLine} t="Reçue par courrier" s="24 novembre" o={p(f, 606, 13)} /></div>
      <Titre lignes={[["Cette facture"], ["est arrivée"], ["deux fois."]]} de={[579, 587, 603]} a={625} taille={99} style={{ left: 1226, top: 330 }} ombre="0 2px 40px rgba(20,12,6,.4)" />
    </AbsoluteFill>
    {/* macro : ce qui est identique se relie, en orange */}
    {f > 650 && f < 704 ? (() => { const X = (x: number) => 960 + s * (x - ox), Y = (y: number) => 540 + s * (y - oy), cote = (k: number, x0: number, x1: number, x2: number, x3: number, xl: number, txt: string) => { const t = lien(k), y1 = 1082, y2 = 1082 + 214 - 2, yv = 1082 + 214 - 82, o = k === 1 ? (f < 688 ? 1 : 0) : tenir; const g = mix(0, 1, Math.min(1, t * 2)), v = Math.max(0, t * 2 - 1);
        return <g key={k} opacity={o}><path d={`M${X(x0)} ${Y(y1)} H${mix(X(x0), X(x1), g)}`} stroke={ACCENT} strokeWidth={7} strokeLinecap="round" opacity={t > 0 ? 1 : 0} /><g opacity={tenir}><path d={`M${X(x2)} ${Y(y2)} H${mix(X(x2), X(x3), g)}`} stroke={ACCENT} strokeWidth={7} strokeLinecap="round" opacity={t > 0 ? 1 : 0} /><path d={`M${X(xl)} ${Y(y1)} V${mix(Y(y1) + 14, Y(yv), v)}`} stroke={ACCENT} strokeWidth={4} strokeDasharray="2 13" strokeLinecap="round" opacity={v > 0 ? 1 : 0} /></g></g>; };
      const etq = (k: number, x: number, txt: string) => { const t = p(f, 662 + k * 9, 12); return <div key={txt} style={{ position: "absolute", left: X(x), top: Y(1150), transform: `translate(-50%,-50%) scale(${mix(0.7, 1, t)})`, opacity: Math.min(1, t * 2) * tenir, background: ACCENT, color: "#fff", fontFamily: GEIST, fontWeight: 600, fontSize: 33, letterSpacing: "-0.02em", padding: "13px 26px", borderRadius: 40, boxShadow: "0 12px 30px rgba(120,50,14,.35)", whiteSpace: "nowrap" }}>{txt}</div>; };
      return <><svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>{cote(0, 66, 336, 112, 382, 220, "")}{cote(1, 566, 794, 612, 840, 704, "")}</svg>{etq(0, 220, "Même fournisseur")}{etq(1, 704, "Même montant")}</>; })() : null}
  </AbsoluteFill>;
};
/** Où se trouve, à l'image f, le trait orange sous le montant : il devient l'horizon du plan suivant. */
export const traitFacture = (f: number) => { const mac = 1, lent = Math.max(0, f - 594) * 0.00045, fin = p(f, 692, 12, E.doux), s = 2.02 * mac * (1 + lent) * (1 + 0.05 * fin); return { x0: 960 + s * (566 - 452), x1: 960 + s * (794 - 452), y: 540 + s * (1082 - 1150) }; };
