import React from "react";
import { AbsoluteFill } from "remotion";
import { Equal, FileStack, Mail, ScanLine } from "lucide-react";
import { CARTE, E, GEIST, amorti, mix, ms, p, useF } from "../../kit/theme";
import { Fond } from "./Fond";
import { ARTICLES, Euros, MATIERE, Matiere, Pastille } from "./cartes4";
import { ACCENT, Titre } from "./pieces";

const L = 860, H = 1216;
const M: React.CSSProperties = { fontWeight: 500, color: "#867f76", letterSpacing: "-0.01em" };
/** La facture 8841, dessinée comme une vraie pièce. copie : la seconde, arrivée pliée par courrier, numérisée, un peu grise. Prix unitaires et totaux publiés sur le site ; aucune quantité affichée, le site n’en donne pas. */
const Feuille: React.FC<{ copie?: boolean }> = ({ copie }) => <div style={{ position: "absolute", left: -8, top: -8, padding: 8, width: L, height: H, willChange: "transform" }}><div style={{ position: "absolute", left: 8, top: 8, width: L, height: H, background: copie ? "linear-gradient(170deg,#f1eee8,#e6e2da)" : "linear-gradient(170deg,#fffefb,#faf7f1)", borderRadius: 7, overflow: "hidden", fontFamily: CARTE, fontFeatureSettings: '"tnum" 1, "lnum" 1', color: copie ? "#36322d" : "#1d1a17", boxShadow: `0 0 2.2px 0.4px ${copie ? "#e6e2da" : "#fbf8f2"}` }}>
  <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: `linear-gradient(90deg, ${MATIERE.eau[1]}, ${MATIERE.eau[0]})`, opacity: copie ? 0.8 : 1 }} />
  <div style={{ position: "absolute", left: 66, right: 66, top: 62, display: "flex", alignItems: "center", gap: 22 }}>
    <Pastille I={FileStack} m="eau" taille={84} style={copie ? { filter: "saturate(.55)" } : undefined} /><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 38, fontWeight: 600, letterSpacing: "-0.026em", lineHeight: 1.12 }}>Papeteries Dumas</b><span style={{ ...M, fontSize: 25 }}>Fournitures de bureau</span></span>
    <span style={{ textAlign: "right" }}><b style={{ display: "block", fontSize: 44, fontWeight: 600, letterSpacing: "-0.026em", lineHeight: 1.05 }}>Facture</b><span style={{ ...M, fontSize: 27 }}>N° <b style={{ fontWeight: 600, color: copie ? "#36322d" : "#1d1a17" }}>8841</b></span></span>
  </div>
  <div style={{ position: "absolute", left: 66, right: 66, top: 186, height: 118, borderRadius: 20, background: "rgba(47,82,86,.07)", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", alignItems: "center" }}>{[["Émise le", "12 nov. 2026"], ["Échéance", "12 déc. 2026"], ["Virement", "à 30 jours"]].map(([k, v], i) => <span key={k} style={{ padding: "0 0 0 28px", borderLeft: i ? "1.5px solid rgba(47,82,86,.14)" : undefined, whiteSpace: "nowrap" }}><span style={{ ...M, display: "block", fontSize: 24, lineHeight: 1.25 }}>{k}</span><b style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em" }}>{v}</b></span>)}</div>
  <div style={{ position: "absolute", left: 66, right: 66, top: 340 }}>
    <div style={{ ...M, display: "flex", justifyContent: "space-between", fontSize: 24, paddingBottom: 12, borderBottom: "2px solid rgba(40,34,28,.16)" }}><span>Désignation</span><span>Prix unitaire HT</span></div>
    {[ARTICLES[1], ARTICLES[2], ARTICLES[0]].map((l, i) => <div key={l.nom} style={{ display: "flex", alignItems: "center", gap: 22, height: 112, borderTop: i ? "1.5px solid rgba(40,34,28,.09)" : undefined }}><Pastille I={l.I} m={l.m} taille={64} style={copie ? { filter: "saturate(.6)" } : undefined} /><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 29, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.18 }}>{l.nom}</b><span style={{ ...M, fontSize: 24.5 }}>{l.sous === "Réf. CE-N01" ? "Impression" : l.sous}</span></span><Euros v={l.achat} taille={34} couleur={copie ? "#36322d" : "#1d1a17"} /></div>)}
  </div>
  <div style={{ position: "absolute", left: 66, right: 66, top: 722, borderTop: "2px solid rgba(40,34,28,.16)", paddingTop: 22, display: "flex", justifyContent: "space-between" }}>
    <span style={{ ...M, fontSize: 25, lineHeight: 1.42 }}>Livrée au dépôt nord<br />le 12 novembre 2026.</span>
    <span style={{ width: 330, display: "grid", gap: 10 }}>{[["Total HT", "860,40"], ["TVA 20 %", "172,08"]].map(([k, v]) => <span key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ ...M, fontSize: 27 }}>{k}</span><Euros v={v} taille={31} couleur={copie ? "#36322d" : "#1d1a17"} /></span>)}</span></div>
  {/* le talon : fournisseur et montant, ce que la macro compare */}
  <div style={{ position: "absolute", left: 0, right: 0, top: 930, borderTop: "2.5px dashed rgba(40,34,28,.24)" }} />
  <div style={{ position: "absolute", left: 66, right: 66, bottom: H - 1077, display: "flex", justifyContent: "space-between", alignItems: "flex-end", whiteSpace: "nowrap" }}>
    <span><span style={{ ...M, display: "block", fontSize: 25, marginBottom: 4 }}>À régler à</span><b style={{ display: "block", fontSize: 35, fontWeight: 600, letterSpacing: "-0.026em", lineHeight: 1.2 }}>Papeteries Dumas</b></span>
    <span style={{ textAlign: "right" }}><span style={{ ...M, display: "block", fontSize: 25, marginBottom: 1 }}>Net à payer</span><b style={{ display: "block", fontSize: 52, fontWeight: 600, letterSpacing: "-0.022em", lineHeight: 1.02 }}>1 032,48 €</b></span>
  </div>
  {/* les plis du courrier, les bords du scan */}
  {copie ? <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 32.6%, rgba(60,50,40,.13) 33.25%, rgba(255,255,255,.55) 33.4%, transparent 34.6%, transparent 65.9%, rgba(60,50,40,.13) 66.6%, rgba(255,255,255,.5) 66.75%, transparent 68%), linear-gradient(94deg, rgba(60,50,40,.10), transparent 5%, transparent 96%, rgba(60,50,40,.12))" }} /> : null}
</div></div>;
const Venue: React.FC<{ I: typeof Mail; m: Matiere; t: string; s: string; o: number }> = ({ I, m, t, s, o }) => <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "15px 30px 15px 16px", borderRadius: 28, background: "#fff", boxShadow: "0 0 0 1px rgba(40,26,14,.05), 0 3px 8px rgba(30,18,10,.14), 0 30px 50px -18px rgba(20,12,6,.6)", fontFamily: GEIST, whiteSpace: "nowrap", opacity: Math.min(1, o * 2), transform: `translateY(${(1 - o) * 30}px) scale(${mix(0.88, 1, o)})`, filter: o < 0.9 ? `blur(${(1 - o) * 7}px)` : undefined }}><Pastille I={I} m={m} taille={66} /><span><b style={{ display: "block", fontSize: 30, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.14, color: "#17140f" }}>{t}</b><span style={{ fontSize: 24.5, fontWeight: 450, letterSpacing: "-0.02em", color: "#8d877f" }}>{s}</span></span></div>;

/** partie : le fond seul, ou les feuilles seules, pour glisser la fiche client entre les deux pendant le passage. */
export const Facture: React.FC<{ partie: "fond" | "feuilles" }> = ({ partie }) => {
  const f = useF();
  const a = amorti(f, 575.5, ms(140)), b = p(f, 593, 24, E.arrivee), mac = p(f, 634, 24, E.recul), part = p(f, 683, 10, E.chute), lent = Math.max(0, f - 594) * 0.0007;
  // caméra : (ox, oy) = point de la feuille placé au centre de l'écran
  const s = mix(0.86, 2.02, mac) * (1 + lent), ox = mix(700, 452, mac), oy = mix(620, 1150, mac);
  const tr = (dx: number, dy: number, rz: number, plat: number) => `translate(960px,540px) scale(${s}) translate(${-ox + dx}px,${-oy + dy}px) perspective(2600px) translateZ(0.01px) rotateY(${mix(13, 0, plat)}deg) rotateX(${mix(7, 0, plat)}deg) rotateZ(${rz}deg)`;
  const vit = (t: number, v: number) => (1 - t) * v; const pan = 5 * (1 - amorti(f, 575.5, ms(160))) + (f - 640) * 0.01;
  const lien = (k: number) => p(f, 652 + k * 9, 13, E.recul), tenir = 1 - p(f, 676, 8, E.doux);
  const bx = mix(300, mix(176, 46, mac), b), by = mix(1320, mix(150, 236, mac), b) + part * 700;
  if (partie === "fond") return <AbsoluteFill><Fond nuit={0.5} pan={pan} graine="d" h={500} flou={26 + 8 * mac} /></AbsoluteFill>;
  return <AbsoluteFill style={{ overflow: "hidden" }}>
    <AbsoluteFill>
      {/* la copie, glissée dessous */}
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: tr(bx, by, mix(9, mix(4.6, 0, mac), b), mac), filter: vit(b, 1) > 0.03 || part > 0.02 ? `blur(${vit(b, 18) + part * 10}px)` : undefined, opacity: b > 0 ? 1 - part : 0 }}>
        <div style={{ position: "absolute", left: 20, top: 34, width: L - 40, height: H - 30, boxShadow: `0 60px 110px 12px rgba(16,10,6,${0.5 * (1 - mac * 0.3)})` }} /><Feuille copie />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: tr(mix(300, 0, a), 0, mix(-10, mix(-2.2, 0, mac), a), mac), filter: vit(a, 1) > 0.03 ? `blur(${vit(a, 20)}px)` : undefined }}>
        <div style={{ position: "absolute", left: 24, top: 34, width: L - 48, height: H - 34, boxShadow: `0 34px 70px 6px rgba(16,10,6,.42), 0 6px 18px rgba(16,10,6,.30)` }} /><Feuille />
      </div>
      {/* d'où elles viennent */}
      <div style={{ position: "absolute", left: 76, top: 118, opacity: 1 - mac * 3 }}><Venue I={Mail} m="eau" t="Reçue par mail" s="Le 12 novembre" o={p(f, 584, 13)} /></div>
      <div style={{ position: "absolute", left: 1226, top: 744, opacity: 1 - mac * 3 }}><Venue I={ScanLine} m="couchant" t="Reçue par courrier" s="Le 24 novembre" o={p(f, 606, 13)} /></div>
      <Titre lignes={[["Cette facture"], ["est arrivée"], ["deux fois."]]} de={[584, 590, 603]} a={625} taille={99} style={{ left: 1226, top: 330 }} ombre="0 2px 40px rgba(20,12,6,.4)" />
    </AbsoluteFill>
    {/* macro : ce qui est identique se relie, en orange */}
    {f > 650 && f < 704 ? (() => { const X = (x: number) => 960 + s * (x - ox), Y = (y: number) => 540 + s * (y - oy), cote = (k: number, x0: number, x1: number, x2: number, x3: number, xl: number, txt: string) => { const t = lien(k), y1 = 1082, y2 = 1082 + 236 - 2, yv = 1212, o = k === 1 ? (f < 688 ? 1 : 0) : tenir; const g = mix(0, 1, Math.min(1, t * 2)), v = Math.max(0, t * 2 - 1);
        return <g key={k} opacity={o}><path d={`M${X(x0)} ${Y(y1)} H${mix(X(x0), X(x1), g)}`} stroke={ACCENT} strokeWidth={7} strokeLinecap="round" opacity={t > 0 ? 1 : 0} /><g opacity={tenir}><path d={`M${X(x2)} ${Y(y2)} H${mix(X(x2), X(x3), g)}`} stroke={ACCENT} strokeWidth={7} strokeLinecap="round" opacity={t > 0 ? 1 : 0} /><path d={`M${X(xl)} ${Y(y1)} V${mix(Y(y1) + 14, Y(yv), v)}`} stroke={ACCENT} strokeWidth={4} strokeDasharray="2 13" strokeLinecap="round" opacity={v > 0 ? 1 - p(f, 673, 4) : 0} /></g></g>; };
      const etq = (k: number, x: number, txt: string) => { const t = p(f, 662 + k * 9, 12); return <div key={txt} style={{ position: "absolute", left: X(x), top: Y(1150), transform: `translate(-50%,-50%) scale(${mix(0.7, 1, t)})`, opacity: Math.min(1, t * 2) * tenir, background: ACCENT, color: "#fff", fontFamily: GEIST, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em", padding: "12px 30px 12px 13px", borderRadius: 40, backgroundImage: "linear-gradient(180deg,#ff8a48,#ec6420)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.4), 0 3px 8px rgba(120,50,14,.3), 0 22px 36px -14px rgba(120,50,14,.7)", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 48, height: 48, borderRadius: 24, background: "#fff", display: "grid", placeItems: "center" }}><Equal size={30} strokeWidth={3.2} color="#e85f1b" /></span>{txt}</div>; };
      return <><svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>{cote(0, 66, 336, 112, 382, 220, "")}{cote(1, 566, 794, 612, 840, 704, "")}</svg>{etq(0, 220, "Même fournisseur")}{etq(1, 704, "Même montant")}</>; })() : null}
  </AbsoluteFill>;
};
/** Où se trouve, à l'image f, le trait orange sous le montant : il devient l'horizon du plan suivant. */
export const traitFacture = (f: number) => { const lent = Math.max(0, f - 594) * 0.0007, s = 2.02 * (1 + lent); return { x0: 960 + s * (566 - 452), x1: 960 + s * (794 - 452), y: 540 + s * (1082 - 1150) }; };
