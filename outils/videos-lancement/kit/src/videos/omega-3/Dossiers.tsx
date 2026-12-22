import { Check, CornerDownLeft, Landmark, Mail, MessageSquareReply, Pencil, ReceiptEuro, Send, ShoppingCart } from "lucide-react";
import React from "react";
import { base, Bouton, Coche, Etat, Feuille, Initiales, OMBRE, Puce, TITRE, Ton } from "../../kit/Cartes";
import { Rouleau, Tuile } from "../../kit/Objets";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { alpha, amorti, C, CARTE, E, melange, mix, ms, p, useCharte, useF } from "../../kit/theme";
import { Piece, Reponse, Vignette } from "./Pieces";

const doux = "#8d8c93";

/** ─────────── LES DOSSIERS : rabat, papiers qui dépassent, face avant en papier épais. Les pièces y glissent une à une. ─────────── */
export const DOSSIER = { w: 540, h: 408 };
const D: { nom: string; sous: string; n: number; ton: Ton; ic: React.ReactNode; teintes: [string, string, string] }[] = [
  { nom: "Achats", sous: "factures lues", n: 12, ton: "rouge", ic: <ShoppingCart size={34} strokeWidth={2.3} />, teintes: ["#f4c9c4", "#fbe6e2", "#f6d2cd"] },
  { nom: "Banque", sous: "paiements rapprochés", n: 9, ton: "vert", ic: <Landmark size={34} strokeWidth={2.2} />, teintes: ["#bfe0cf", "#e3f3ea", "#cbe7d8"] },
  { nom: "Clients", sous: "réponses rédigées", n: 3, ton: "bleu", ic: <MessageSquareReply size={34} strokeWidth={2.2} />, teintes: ["#c3d6f7", "#e5eefd", "#cfdff9"] },
  { nom: "Courrier", sous: "messages triés", n: 8, ton: "ambre", ic: <Mail size={34} strokeWidth={2.2} />, teintes: ["#f6dcae", "#fdf1da", "#f8e3bf"] },
];
/** `arrivees` : images où une pièce tombe dans ce dossier ; le compteur gagne un à chacune et finit sur le chiffre publié. */
export const Dossier: React.FC<{ i: number; de: number; arrivees: readonly number[] }> = ({ i, de, arrivees }) => {
  const f = useF(), d = D[i], [ar, av0, av1] = d.teintes, t = amorti(f, de, ms(130)), n = (x: number) => d.n - arrivees.length + arrivees.reduce((s, a) => s + p(x, a, ms(230), E.jet), 0), appui = arrivees.reduce((s, a) => s + (f > a ? Math.exp(-(f - a) / 3) * Math.min(1, (f - a) / 1.2) : 0), 0), W = DOSSIER.w, H = DOSSIER.h;
  return (
    <div style={{ ...base, position: "relative", width: W, height: H, opacity: Math.min(1, t * 2), transform: `translateY(${(1 - t) * 60}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 226, height: 70, borderRadius: "28px 34px 0 0", background: ar }} /><div style={{ position: "absolute", left: 0, right: 0, top: 36, bottom: 0, borderRadius: "10px 34px 36px 36px", background: `linear-gradient(180deg,${ar},${melange(ar.slice(0, 7), "#ffffff", 0.18)})`, boxShadow: "0 0 0 1px rgba(24,24,32,.05), 0 44px 76px -28px rgba(24,24,32,.3)" }} />
      {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 34 + k * 12, right: 34 + (2 - k) * 14, top: 56 + k * 13 - appui * (6 - k * 2), height: 160, borderRadius: "14px 14px 0 0", background: "linear-gradient(180deg,#fff,#f6f6f8)", boxShadow: "0 0 0 1px rgba(24,24,32,.06), 0 -4px 10px -4px rgba(24,24,32,.12)" }}><div style={{ margin: "12px 24px", display: "flex", justifyContent: "space-between" }}><span style={{ width: 150 - k * 22, height: 9, borderRadius: 9, background: "#d9d9de" }} /><span style={{ width: 62, height: 9, borderRadius: 9, background: "#c4c3ca" }} /></div></div>)}
      {arrivees.map((a, k) => { const du = ms(520), z = p(f, a - du, du, E.milieu); if (z <= 0 || f > a + 3) return null; const x = (q: number) => mix([-560, -320, -700, -430][(i + k) % 4], W / 2 - 75, p(q, a - du, du, E.milieu)), y = (q: number) => { const u = p(q, a - du, du, E.milieu); return mix([-160, -330, 40, -420][(i + k) % 4], 74, u) - Math.sin(u * Math.PI) * 120; }; return <FlouMouvement key={k} vx={vitesse(x, f)} vy={vitesse(y, f)} style={{ position: "absolute", left: x(f), top: y(f), opacity: Math.min(1, z * 6), transform: `rotate(${mix(-16 + k * 9, 0, z)}deg) scale(${mix(1.15, 0.94, z)})`, clipPath: `inset(-60% -60% ${z > 0.9 ? 12 : -60}% -60%)` }}><Vignette genre={i + k} /></FlouMouvement>; })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 136, bottom: 0, borderRadius: "26px 26px 36px 36px", background: `linear-gradient(180deg,${av0},${av1})`, boxShadow: "inset 0 2px 0 rgba(255,255,255,.75), 0 -10px 24px -12px rgba(24,24,32,.2)", transformOrigin: "50% 100%", transform: `perspective(1400px) rotateX(${-3 - appui * 9}deg)` }}>
        <div style={{ position: "absolute", left: 34, top: 38 }}><Puce taille={70} ton={d.ton}>{d.ic}</Puce></div>
        <div style={{ position: "absolute", left: 34, bottom: 32 }}><div style={{ ...TITRE, fontSize: 45 }}>{d.nom}</div><div style={{ fontSize: 26, fontWeight: 500, color: "rgba(24,20,24,.56)", marginTop: 4 }}>{d.sous}</div></div>
        <div style={{ position: "absolute", right: 36, bottom: 24 }}><Rouleau valeur={n} chiffres={2} taille={92} police={CARTE} graisse={600} largeur={0.55} /></div>
      </div>
    </div>
  );
};

/** ─────────── LE TABLEAU DU MATIN, clair. Chaque case dessine ce qu'elle compte, une par une. `t[i]` : arrivée de la case i. ─────────── */
export const TABLEAU = { w: 1080, h: 868 }, CASES = [[40, 150], [550, 150], [40, 458], [550, 458]] as const, CASE = { w: 490, h: 288 };
const I: { v: number; nom: string; ton: Ton; c: string; ic: React.ReactNode }[] = [
  { v: 12, nom: "factures lues", ton: "rouge", c: "#d5132a", ic: <ReceiptEuro size={32} strokeWidth={2.2} /> }, { v: 9, nom: "paiements rapprochés", ton: "vert", c: "#22996a", ic: <Landmark size={32} strokeWidth={2.2} /> },
  { v: 3, nom: "réponses rédigées", ton: "bleu", c: "#3f82f0", ic: <Pencil size={30} strokeWidth={2.3} /> }, { v: 8, nom: "messages", ton: "ambre", c: "#ec9326", ic: <Mail size={32} strokeWidth={2.2} /> },
];
export const Indicateur: React.FC<{ i: number; de: number; w?: number; h?: number }> = ({ i, de, w = CASE.w, h = CASE.h }) => {
  const f = useF(), d = I[i], v = p(f, de, ms(620), E.jet);
  return (
    <div style={{ ...base, position: "relative", width: w, height: h, boxSizing: "border-box", padding: "28px 30px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><Puce taille={62} ton={d.ton}>{d.ic}</Puce>
        {i === 0 ? <div style={{ display: "grid", gridTemplateColumns: "repeat(6,30px)", gap: 8 }}>{Array.from({ length: 12 }, (_, k) => { const t = p(f, de + 3 + k * 1.3, 8); return <span key={k} style={{ width: 30, height: 38, borderRadius: 7, background: "#fff", boxShadow: `inset 0 0 0 2px ${alpha(d.c, 0.15 + 0.35 * t)}`, display: "grid", placeItems: "center", transform: `scale(${mix(0.6, 1, t)})`, opacity: t }}><Check size={18} strokeWidth={4} color={d.c} /></span>; })}</div> : null}
        {i === 1 ? <div style={{ display: "grid", gridTemplateColumns: "repeat(3,58px)", gap: "10px 12px" }}>{Array.from({ length: 9 }, (_, k) => { const t = p(f, de + 3 + k * 1.6, 9); return <span key={k} style={{ position: "relative", height: 18, opacity: Math.min(1, t * 2) }}><span style={{ position: "absolute", left: -8 * (1 - t), top: 0, width: 28, height: 18, borderRadius: "9px 3px 3px 9px", background: d.c }} /><span style={{ position: "absolute", right: -8 * (1 - t), top: 0, width: 28, height: 18, borderRadius: "3px 9px 9px 3px", background: alpha(d.c, 0.45) }} /></span>; })}</div> : null}
        {i === 2 ? <div style={{ display: "flex" }}>{["Atelier Bertin", "Garage Lemaire", "Plomberie Garnier"].map((m, k) => { const t = p(f, de + 4 + k * 2.6, 9); return <span key={m} style={{ marginLeft: k ? -14 : 0, borderRadius: 99, boxShadow: "0 0 0 5px #fbfbfd", opacity: t, transform: `translateX(${(1 - t) * 26}px)` }}><Initiales nom={m} k={k} taille={66} rond /></span>; })}</div> : null}
        {i === 3 ? <div style={{ display: "flex", alignItems: "flex-end", gap: 9, height: 76 }}>{[30, 46, 38, 60, 44, 70, 54, 76].map((x, k) => <span key={k} style={{ width: 17, height: x * p(f, de + 3 + k * 1.4, 10), borderRadius: 7, background: alpha(d.c, k === 7 ? 1 : 0.32 + k * 0.05) }} />)}</div> : null}
      </div>
      <div style={{ position: "absolute", left: 30, bottom: 24, display: "flex", alignItems: "baseline", gap: 18 }}><Rouleau valeur={(x) => d.v * p(x, de, ms(620), E.jet)} chiffres={d.v > 9 ? 2 : 1} taille={124} police={CARTE} graisse={600} largeur={0.55} /></div>
      <div style={{ position: "absolute", right: 30, bottom: 46, fontSize: 29, fontWeight: 500, letterSpacing: "-0.02em", color: "#55545b", opacity: v }}>{d.nom}</div>
    </div>
  );
};
export const Tableau: React.FC<{ de: number; caches?: readonly number[]; compte: readonly number[] }> = ({ de, caches = [], compte }) => {
  const f = useF(), t = p(f, de, 14), b = p(f, compte[3] + 8, 12);
  return (
    <Feuille w={TABLEAU.w} h={TABLEAU.h} r={44} style={{ background: "linear-gradient(180deg,#ffffff,#fcfcfd)" }}>
      <div style={{ position: "absolute", left: 40, right: 40, top: 40, height: 72, display: "flex", alignItems: "center", gap: 22, opacity: t }}><Tuile taille={68} eclat={0.4} /><span style={{ ...TITRE, fontSize: 48, flex: 1 }}>Ce matin</span><span style={{ fontSize: 27, fontWeight: 500, color: doux }}>8 h 00</span><Etat ton="vert" taille={25}>Tout est prêt</Etat></div>
      {CASES.map(([x, y], i) => (caches.includes(i) ? null : <div key={i} style={{ position: "absolute", left: x, top: y, width: CASE.w, height: CASE.h, borderRadius: 32, background: "linear-gradient(160deg,#ffffff 10%,#f6f6fa)", boxShadow: OMBRE.case }}><Indicateur i={i} de={compte[i]} /></div>))}
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 34, height: 62, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: b, transform: `translateY(${(1 - b) * 20}px)` }}><span style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 500, color: "#55545b", letterSpacing: "-0.018em" }}><Coche t={p(f, compte[3] + 12, 10)} taille={36} rond />Vous validez, puis tout part.</span><Bouton h={62}>Tout voir</Bouton></div>
    </Feuille>
  );
};

/** ─────────── L'ACCORD : la réponse à relire. Le curseur sélectionne un mot, le remplace, puis valide. ─────────── */
export const ACCORD = { w: 1010, h: 900 };
export const Accord: React.FC<{ de: number; choisi: number; tape: number; clic: number }> = ({ de, choisi, tape, clic }) => {
  const f = useF(), a = useCharte().accent, t = (k: number) => p(f, de + k * 2, 11), sel = p(f, choisi, ms(240), E.doux), neuf = Math.max(0, Math.min(5, Math.floor((f - tape) / 2.1) + 1)), fait = p(f, clic + 3, 9), appui = Math.max(0, p(f, clic - 3, 3) - p(f, clic + 2, 6)), part = p(f, clic + 5, 12);
  const mot = f >= tape ? <span style={{ position: "relative", color: a, fontWeight: 600 }}>{"jeudi".slice(0, neuf)}{f < clic - 14 ? <span style={{ display: "inline-block", width: 4, height: "1.02em", margin: "0 1px -0.16em 3px", borderRadius: 3, background: a, opacity: f % 16 < 11 ? 1 : 0 }} /> : null}<span style={{ position: "absolute", left: 0, right: 0, bottom: -5, height: 4, borderRadius: 4, background: alpha(a, 0.45), transformOrigin: "0 50%", transform: `scaleX(${p(f, tape + 10, 8)})` }} /></span>
    : <span style={{ position: "relative" }}>{sel > 0 ? <span style={{ position: "absolute", left: -4, right: -4, top: 1, bottom: 1, borderRadius: 7, background: alpha(a, 0.2), transformOrigin: "100% 50%", transform: `scaleX(${sel})` }} /> : null}<span style={{ position: "relative" }}>mardi</span></span>;
  return (
    <div style={{ ...base, position: "relative", width: ACCORD.w, height: ACCORD.h }}>
      <div style={{ position: "absolute", left: 48, right: 48, top: 42, display: "flex", alignItems: "center", gap: 20, opacity: t(0) }}><Puce taille={68} ton="bleu"><Pencil size={32} strokeWidth={2.3} /></Puce><span style={{ flex: 1 }}><span style={{ ...TITRE, display: "block", fontSize: 44 }}>Réponse à relire</span></span><Etat ton={fait > 0.5 ? "vert" : "ambre"} taille={25}>{fait > 0.5 ? "Validée" : "1 sur 3"}</Etat></div>
      <div style={{ position: "absolute", left: 48, right: 48, top: 146, opacity: t(1) }}>
        {([["À", <span key="a" style={{ display: "inline-flex", alignItems: "center", gap: 12, height: 52, padding: "0 22px 0 9px", borderRadius: 26, background: "#eef3fe", color: "#2456b8", fontWeight: 600 }}><Initiales nom="Atelier Bertin" taille={36} rond />Atelier Bertin</span>], ["Objet", <span key="o" style={{ fontWeight: 600 }}>Votre devis pour 40 prises</span>]] as const).map(([g, v]) => <div key={g} style={{ display: "flex", alignItems: "center", height: 78, gap: 22, fontSize: 30, letterSpacing: "-0.018em", boxShadow: "inset 0 -1.5px 0 #ececef" }}><span style={{ width: 88, color: doux }}>{g}</span>{v}</div>)}
      </div>
      <div style={{ position: "absolute", left: 48, right: 40, top: 338, opacity: t(2) }}><Reponse ecrit={999} jour={mot} taille={40} /></div>
      <div style={{ position: "absolute", left: 48, bottom: 164, opacity: t(3) }}><Piece nom="Devis D-0314" taille={30} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 132, background: melange("#f8f8f9", "#e8f6ee", fait), boxShadow: "inset 0 1.5px 0 #ececef", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", opacity: t(4) }}>
        <span style={{ position: "relative", fontSize: 28, fontWeight: 500, height: 40, width: 420, letterSpacing: "-0.018em" }}><span style={{ position: "absolute", left: 0, top: 3, opacity: 1 - fait, display: "flex", alignItems: "center", gap: 12, color: doux }}><CornerDownLeft size={26} />Elle attend votre accord.</span><span style={{ position: "absolute", left: 0, top: 0, opacity: fait, display: "flex", alignItems: "center", gap: 14, color: "#177a4b", whiteSpace: "nowrap" }}><Coche t={p(f, clic + 5, 10)} taille={38} couleur="#1f8a57" rond />Elle part avec votre correction.</span></span>
        <span style={{ display: "flex", gap: 16 }}><span style={{ opacity: 1 - fait }}><Bouton h={76}>Corriger</Bouton></span><Bouton h={76} principal appui={appui} style={fait > 0 ? { background: `linear-gradient(180deg,#36a271,#1f8a57)`, boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.32), 0 14px 28px -8px rgba(31,138,87,.55)" } : undefined}><span style={{ display: "inline-flex", transform: `translate(${part * 9 * (1 - part) * 4}px,0)` }}>{fait > 0.4 ? <Check size={34} strokeWidth={3.2} /> : <Send size={31} strokeWidth={2.3} />}</span>{fait > 0.4 ? "Validée" : "Valider"}</Bouton></span>
      </div>
    </div>
  );
};
