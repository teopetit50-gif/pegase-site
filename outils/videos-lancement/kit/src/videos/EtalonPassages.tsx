import { loadFont } from "@remotion/fonts";
import { FileText, Landmark, LucideIcon, MessageSquare, Send, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Boite, COURBE, entre, Etape, Fleche, Flou, forme, Grain, Lumiere, Phrase, Rouleaux, useT, va } from "../kit/Passages";

/**
 * L'ÉTALON DU MOUVEMENT, dans la DA des six films validés par Teo le 22/12/2026.
 * UN objet orange traverse tout : le point de la phrase → l'heure → le 29 → tout l'écran → la pastille → le bouton → tout l'écran → le logo.
 * Contenu : l'écran « Le travail de la nuit » de omegaai.fr, avec ses vraies plages horaires et ses 29 éléments.
 */
loadFont({ family: "Geist", url: staticFile("polices/Geist.woff2"), weight: "100 900" });
export const DUREE = 660;
const G = "'Geist', sans-serif", ENCRE = "#0b0b0c", GRIS = "#8d8884", ORANGE = "#ff3d12";
const TNUM = { fontFeatureSettings: "'tnum'" } as const;

/* la grille de la nuit : 22 h à gauche, 6 h à droite */
const X0 = 672, X1 = 1624, PAN = { x: 240, y: 262, l: 1440, h: 672 }, RY = [456, 582, 708, 834];
const NUIT: { I: LucideIcon; nom: string; fait: (n: number) => string; total: number; ex: string; mt?: string; plages: [number, number, number][] }[] = [
  { I: MessageSquare, nom: "Demandes clients", fait: (n) => `${n} réponse${n > 1 ? "s" : ""} rédigée${n > 1 ? "s" : ""}`, total: 3, ex: "Demande de devis, 40 prises", plages: [[0, 5, 1], [61, 5, 2]] },
  { I: Send, nom: "Relances", fait: (n) => `${n} relance${n > 1 ? "s" : ""} écrite${n > 1 ? "s" : ""}`, total: 6, ex: "F-2031 · Garage Lemaire", mt: "2 150,00 €", plages: [[37.5, 12.5, 6]] },
  { I: FileText, nom: "Factures fournisseurs", fait: (n) => `${n} facture${n > 1 ? "s" : ""} lue${n > 1 ? "s" : ""}`, total: 12, ex: "Sté Électra · 8841", mt: "1 032,48 €", plages: [[56, 19, 12]] },
  { I: UserRoundCheck, nom: "Clients inactifs", fait: (n) => `${n} message${n > 1 ? "s" : ""} rédigé${n > 1 ? "s" : ""}`, total: 8, ex: "Menuiserie Roux", plages: [[78, 13, 8]] },
];
const nuitA = (f: number) => va(f, 66, 168, (t) => { const s = t * t * (3 - 2 * t); return s * 0.6 + t * 0.4; }) * 100;
const heure = (h: number) => { const m = Math.round((h / 100) * 8 * 60), t = (22 * 60 + m) % 1440; return `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}`; };
const compte = (r: (typeof NUIT)[number], h: number) => r.plages.reduce((s, [d, l, n]) => s + Math.floor(n * Math.max(0, Math.min(1, (h - d) / l)) + 0.001), 0);

/* ── L'OBJET : toute sa vie, au même endroit ── */
const DEPART: Boite = { x: 1355, y: 583, l: 0, h: 0, r: 60 };
const VIE: Etape<Boite>[] = [
  { de: 13, a: 21, vers: { l: 21, h: 21, r: 11 }, ease: COURBE.arrivee },
  { de: 46, a: 64, vers: { x: X0, y: 332 } },
  { de: 57, a: 68, vers: { l: 118, h: 50, r: 25 }, ease: COURBE.arrivee },
  /* 66 → 168 : l'objet suit l'heure (calculé dans boite()) */
  { de: 180, a: 199, vers: { x: 960, y: 540, l: 2300, h: 1320, r: 200 } },
  { de: 231, a: 251, vers: { x: 1588, y: 322, l: 100, h: 58, r: 29 } },
  { de: 332, a: 354, vers: { x: 1610, y: 862, l: 228, h: 76, r: 38 } },
  { de: 434, a: 453, vers: { x: 960, y: 540, l: 2300, h: 1320, r: 200 } },
  { de: 521, a: 541, vers: { x: 960, y: 520, l: 330, h: 330, r: 76 } },
  { de: 556, a: 574, vers: { x: 700, y: 400, l: 148, h: 148, r: 34 } },
];
const boite = (f: number): Boite => {
  const b = forme(f, DEPART, VIE);
  if (f > 66 && f < 180) b.x = entre(X0, X1, nuitA(f) / 100);
  if (f >= 180 && f < 199) b.x = entre(X1, 960, va(f, 180, 199, COURBE.passage));
  return b;
};
/* ── LA CAMÉRA : elle dérive toujours ── */
type Cam = { x: number; y: number; z: number };
const camera = (f: number): Cam => {
  if (f < 199) {
    const c = forme(f, { x: 960, y: 540, z: 1 } as Cam, [
      { de: 0, a: 46, vers: { z: 1.035 }, ease: (t) => t },
      { de: 46, a: 68, vers: { x: 776, y: 492, z: 1.72 } },
      { de: 68, a: 112, vers: { x: 800 }, ease: (t) => t },
      { de: 112, a: 132, vers: { x: 960, y: 540, z: 1 } },
      { de: 132, a: 199, vers: { z: 1.03 }, ease: (t) => t },
    ]);
    return c;
  }
  if (f < 251) return { x: 960, y: 540, z: entre(1.045, 1, va(f, 231, 251, COURBE.passage)) };
  if (f < 453) return { x: 960, y: 540, z: entre(1, 1.03, va(f, 251, 453, (t) => t)) };
  return { x: 960, y: 540, z: 1 };
};

const Icone: React.FC<{ I: LucideIcon; couleur?: string; taille?: number }> = ({ I, couleur = ENCRE, taille = 31 }) => <I size={taille} strokeWidth={1.6} color={couleur} style={{ flex: "none", display: "block" }} />;
const Montant: React.FC<{ v: string; taille: number; couleur?: string; graisse?: number }> = ({ v, taille, couleur = ENCRE, graisse = 500 }) => {
  const [a, b] = v.split(",");
  return <span style={{ fontSize: taille, fontWeight: graisse, color: couleur, letterSpacing: "-0.035em", whiteSpace: "nowrap", ...TNUM }}>{a}{b ? <span style={{ opacity: 0.45 }}>,{b}</span> : null}</span>;
};

/* ── 1. la nuit ── */
const Nuit: React.FC<{ f: number }> = ({ f }) => {
  const h = nuitA(f), o = va(f, 54, 72, COURBE.doux), sort = va(f, 182, 196, COURBE.depart), xh = entre(X0, X1, h / 100);
  const total = NUIT.reduce((s, r) => s + compte(r, h), 0);
  return <div style={{ position: "absolute", inset: 0, opacity: o * (1 - sort), transform: `scale(${1 + sort * 0.22})`, transformOrigin: `${X1 - 60}px 420px`, fontFamily: G, color: "#fff" }}>
    <div style={{ position: "absolute", left: PAN.x, top: PAN.y, width: PAN.l, height: PAN.h, borderRadius: 32, background: "linear-gradient(180deg, rgba(17,14,14,.95), rgba(12,9,9,.9))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.08), inset 0 1.5px 0 rgba(255,255,255,.10), 0 50px 120px rgba(0,0,0,.5)" }} />
    <div style={{ position: "absolute", left: PAN.x + 36, top: 300, fontSize: 34, fontWeight: 600, letterSpacing: "-0.03em" }}>Cette nuit</div>
    <div style={{ position: "absolute", left: PAN.x + 36, top: 343, fontSize: 25, color: "rgba(255,255,255,.5)", letterSpacing: "-0.015em", ...TNUM }}>{total} élément{total > 1 ? "s" : ""} prêt{total > 1 ? "s" : ""}</div>
    {["22 h", "0 h", "2 h", "4 h", "6 h"].map((t, i) => { const x = entre(X0, X1, i / 4), pres = Math.max(0, Math.min(1, (116 - Math.abs(x - xh)) / 26)); return <React.Fragment key={t}>
      <div style={{ position: "absolute", left: x - 40, width: 80, top: 317, textAlign: "center", fontSize: 24, color: "rgba(255,255,255,.42)", opacity: 1 - pres, ...TNUM }}>{t}</div>
      <div style={{ position: "absolute", left: x, top: 384, width: 1.5, height: 520, background: "rgba(255,255,255,.07)" }} />
    </React.Fragment>; })}
    {NUIT.map((r, i) => {
      const n = compte(r, h), actif = r.plages.some(([d, l]) => h > d && h < d + l + 3) ? 1 : 0, fini = n >= r.total, vif = n ? 1 : 0;
      return <React.Fragment key={r.nom}>
        <div style={{ position: "absolute", left: PAN.x + 36, top: RY[i] - 36, display: "flex", gap: 22, alignItems: "center" }}>
          <Icone I={r.I} couleur={`rgba(255,255,255,${vif ? 0.95 : 0.45})`} />
          <div><div style={{ fontSize: 31, whiteSpace: "nowrap", fontWeight: 500, letterSpacing: "-0.03em", color: `rgba(255,255,255,${vif ? 1 : 0.62})` }}>{r.nom}</div>
            <div style={{ fontSize: 24, letterSpacing: "-0.018em", marginTop: 1, whiteSpace: "nowrap", color: actif && !fini ? "#ff8a56" : "rgba(255,255,255,.46)", ...TNUM }}>{n ? r.fait(n) : actif ? "En cours" : `Prévu à ${heure(Math.round(r.plages[0][0] / 3.125) * 3.125)}`}</div></div>
        </div>
        <div style={{ position: "absolute", left: X0, width: X1 - X0, top: RY[i] - 27, height: 54, borderRadius: 14, background: "rgba(255,255,255,.035)" }} />
        {r.plages.map(([d, l], k) => {
          const q = Math.max(0, Math.min(1, (h - d) / l)), x = entre(X0, X1, d / 100), L = ((X1 - X0) * l) / 100, front = q > 0 && q < 1;
          return <div key={k} style={{ position: "absolute", left: x, top: RY[i] - 27, width: L, height: 54, borderRadius: 14, background: "rgba(255,255,255,.055)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.06)" }}>
            {q > 0 ? <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${q * 100}%`, minWidth: 14, borderRadius: 14, background: `linear-gradient(90deg, #d92c06, #ff4a1a ${front ? 70 : 100}%, ${front ? "#ffb184" : "#ff5a26"})`, boxShadow: `0 0 ${front ? 70 : 34}px rgba(255,76,24,${front ? 0.75 : 0.28}), inset 0 1.5px 0 rgba(255,255,255,.28)` }} /> : null}
          </div>;
        })}
      </React.Fragment>;
    })}
  </div>;
};

/* ── 2. le matin ── */
const LIGNE = { ico: 32, nom: 92, ex: 566, montant: 1218 };
const LigneMatin: React.FC<{ i: number; survol?: number; nue?: boolean }> = ({ i, survol = 0, nue }) => { const r = NUIT[i]; return <div style={{ position: "absolute", inset: 0 }}>
  {nue ? null : <div style={{ position: "absolute", left: LIGNE.ico, top: 40 }}><Icone I={r.I} /></div>}
  <div style={{ position: "absolute", left: LIGNE.nom, top: 19 }}><div style={{ fontSize: 34, lineHeight: "40px", fontWeight: 550, letterSpacing: "-0.036em", whiteSpace: "nowrap" }}>{r.nom}</div><div style={{ fontSize: 25, lineHeight: "32px", color: GRIS, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{r.fait(r.total)}</div></div>
  {nue ? null : <div style={{ position: "absolute", left: LIGNE.ex, top: 38, fontSize: 30, lineHeight: "36px", color: "#4b4642", letterSpacing: "-0.022em", whiteSpace: "nowrap" }}>{r.ex}</div>}
  {r.mt && !nue ? <div style={{ position: "absolute", right: RANG.l - LIGNE.montant, top: 38, lineHeight: "36px" }}><Montant v={r.mt} taille={32} /></div> : null}
  <div style={{ position: "absolute", right: 20, top: 29, width: 126, height: 54, borderRadius: 27, display: "grid", placeItems: "center", fontSize: 26, fontWeight: 500, letterSpacing: "-0.02em", color: survol > 0.5 ? "#fff" : ENCRE, background: survol > 0.5 ? ENCRE : "transparent", boxShadow: survol > 0.5 ? "none" : "inset 0 0 0 1.5px rgba(40,20,10,.12)" }}>Relire</div>
</div>; };
const RANG = { x: PAN.x + 18, l: PAN.l - 36, h: 112 }, DOC = { x: 948, y: 116, l: 820, h: 848 };
const Matin: React.FC<{ f: number }> = ({ f }) => {
  const part = va(f, 330, 348, COURBE.depart), survol = va(f, 304, 311, COURBE.doux), ent = va(f, 231, 256, COURBE.passage);
  const v = Math.max(0, (part - va(f - 0.5, 330, 348, COURBE.depart)) * 300);
  return part >= 1 ? null : <Flou id="fm" x={v} style={{ position: "absolute", inset: 0, transform: `translateX(${-part * 620}px) translateY(${(1 - ent) * 46}px) scale(${1 - (1 - ent) * 0.03})`, opacity: 1 - part, fontFamily: G, color: ENCRE }}>
    <div style={{ position: "absolute", left: PAN.x, top: PAN.y, width: PAN.l, height: PAN.h, borderRadius: 32, background: "#fff", boxShadow: "0 0 0 2px #ebe7e4, 0 30px 70px -40px rgba(120,48,18,.12)" }} />
    <div style={{ position: "absolute", left: PAN.x + 38, top: 290, fontSize: 36, fontWeight: 600, letterSpacing: "-0.03em" }}>À valider ce matin</div>
    <div style={{ position: "absolute", left: PAN.x + 38, top: 336, fontSize: 25, color: GRIS, letterSpacing: "-0.02em" }}>Tout attend votre validation</div>
    {NUIT.map((r, i) => {
      const a = va(f, 232 + i * 3, 254 + i * 3);
      return <div key={r.nom} style={{ position: "absolute", left: RANG.x, top: RY[i] - RANG.h / 2, width: RANG.l, height: RANG.h, opacity: a, transform: `translateY(${(1 - a) * 44}px)` }}>
        <div style={{ position: "absolute", left: 20, right: 20, top: -7, height: 1.5, background: "rgba(40,20,10,.07)" }} />
        {i === 2 ? <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: `rgba(255,86,30,${0.075 * survol * (1 - va(f, 322, 330))})` }} /> : null}
        {i === 2 && f >= 322 ? null : <LigneMatin i={i} survol={i === 2 ? survol : 0} />}
      </div>;
    })}
  </Flou>;
};

/* ── 3. la facture : la ligne elle-même, dépliée ── */
const Facture: React.FC<{ f: number }> = ({ f }) => {
  if (f < 322 || f >= 456) return null;
  const leve = va(f, 322, 330, COURBE.doux), t = va(f, 328, 352, COURBE.passage), y = RY[2] - RANG.h / 2;
  const b = { x: entre(RANG.x, DOC.x, t), y: entre(y - leve * 6, DOC.y, t), l: entre(RANG.l, DOC.l, t), h: entre(RANG.h, DOC.h, t) };
  const vers = (d: number) => { const a = va(f, d, d + 20); return { opacity: a, transform: `translateY(${(1 - a) * 26}px)` }; };
  const trait = va(f, 372, 394, COURBE.passage), trouve = va(f, 391, 401), P = 48;
  return <div style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: entre(22, 36, t), background: "#fff", overflow: "hidden", fontFamily: G, color: ENCRE, transform: `scale(${1 + leve * 0.012 * (1 - t)})`, boxShadow: `0 0 0 2px #ebe7e4, 0 ${10 + 30 * leve}px ${30 + 50 * leve}px -30px rgba(150,54,18,${0.2 * leve})` }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: RANG.l, height: RANG.h, opacity: 1 - va(f, 326, 334, COURBE.doux) }}><LigneMatin i={2} survol={1} nue /></div>
    {/* trois éléments ne quittent jamais l'écran : l'icône, le nom, le montant */}
    <div style={{ position: "absolute", left: entre(LIGNE.ico, 48, t), top: entre(40, 60, t) }}><Icone I={FileText} taille={entre(31, 42, t)} /></div>
    <div style={{ position: "absolute", left: entre(LIGNE.ex, 116, t), top: entre(38, 38, t), fontSize: entre(30, 42, t), lineHeight: `${entre(36, 48, t)}px`, fontWeight: entre(400, 600, t), letterSpacing: `${entre(-0.022, -0.038, t)}em`, whiteSpace: "nowrap" }}>Sté Électra<span style={{ opacity: 1 - va(f, 326, 334) }}> · 8841</span></div>
    <div style={{ position: "absolute", right: b.l - entre(LIGNE.montant, DOC.l - 48, t), top: entre(38, 316, t), lineHeight: `${entre(36, 120, t)}px` }}><Montant v="1 032,48 €" taille={entre(32, 104, t)} /></div>
    <div style={{ position: "absolute", left: 0, top: 0, width: DOC.l, height: DOC.h }}>
      <div style={{ position: "absolute", left: 116, right: P, top: 86, display: "flex", justifyContent: "space-between", fontSize: 26, color: GRIS, letterSpacing: "-0.018em", ...vers(342) }}><span>Facture fournisseur · 8841</span><span>Lue cette nuit</span></div>
      {[["Hors taxes", "860,40 €"], ["TVA 20 %", "172,08 €"]].map(([g, d], i) => <div key={g} style={{ position: "absolute", left: P, right: P, top: 170 + i * 60, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 30, letterSpacing: "-0.025em", color: "#4b4642", ...vers(342 + i * 3) }}><span>{g}</span><Montant v={d} taille={31} couleur="#4b4642" /></div>)}
      <div style={{ position: "absolute", left: P, right: P, top: 304, height: 1.5, background: "rgba(40,20,10,.09)", transformOrigin: "left", transform: `scaleX(${va(f, 346, 366)})` }} />
      <div style={{ position: "absolute", left: P, right: P, top: 356, display: "flex", justifyContent: "space-between", alignItems: "baseline", ...vers(350) }}><span style={{ fontSize: 34, fontWeight: 550, letterSpacing: "-0.035em" }}>Total</span></div>
      <div style={{ position: "absolute", left: P, right: P, top: 516, height: 116, borderRadius: 24, boxShadow: `inset 0 0 0 ${entre(1.5, 2.5, trouve)}px rgba(${entre(40, 255, trouve)},${entre(20, 61, trouve)},${entre(10, 18, trouve)},${entre(0.12, 0.9, trouve)})`, ...vers(356) }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 24, padding: "0 30px 0 30px" }}><Icone I={Landmark} />
          <div style={{ flex: 1 }}><div style={{ fontSize: 30, fontWeight: 550, letterSpacing: "-0.035em" }}>PRLV STE ELECTRA</div><div style={{ fontSize: 25, color: GRIS, letterSpacing: "-0.02em", marginTop: 1 }}>Compte courant</div></div>
          <Montant v="− 1 032,48 €" taille={40} /></div></div>
      {/* le fil : du total à la ligne de banque */}
      <svg width={DOC.l} height={DOC.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M736 446 L736 472 Q736 481 727 481 L645 481 Q636 481 636 490 L636 516" fill="none" stroke={ORANGE} strokeWidth={3.5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - trait} opacity={trait > 0 ? 1 : 0} />
        <circle cx={736} cy={446} r={7 * va(f, 369, 377)} fill={ORANGE} /><circle cx={636} cy={516} r={7 * va(f, 389, 397)} fill={ORANGE} />
      </svg>
      <div style={{ position: "absolute", left: P, top: 464, height: 36, color: "#e8370d", display: "grid", placeItems: "center", fontSize: 28, fontWeight: 550, letterSpacing: "-0.02em", opacity: trouve, transform: `translateX(${(1 - trouve) * -18}px)` }}>Même montant</div>
      <div style={{ position: "absolute", left: P, top: 708, height: 76, padding: "0 34px", borderRadius: 38, boxShadow: "inset 0 0 0 1.5px rgba(40,20,10,.13)", display: "grid", placeItems: "center", fontSize: 31, fontWeight: 500, letterSpacing: "-0.03em", ...vers(360) }}>Corriger</div>
    </div>
  </div>;
};

/* ── le contenu de l'objet, selon sa forme ── */
const Objet: React.FC<{ f: number }> = ({ f }) => {
  const b = boite(f), plein = Math.max(0, Math.min(1, (b.l - 300) / 900)), appui = va(f, 424, 428) * (1 - va(f, 429, 434));
  const h = nuitA(f), fil = va(f, 60, 74, COURBE.passage) * (1 - va(f, 169, 179, COURBE.passage));
  const dansHeure = va(f, 62, 69, COURBE.doux) * (1 - va(f, 170, 175)), dans29 = va(f, 173, 180) * (1 - va(f, 334, 341, COURBE.doux));
  const pulse = va(f, 172, 176) * (1 - va(f, 176, 182));
  /* le 29 grandit avec l'objet, puis repart avec lui */
  const g1 = va(f, 180, 199, COURBE.passage) * (1 - va(f, 231, 251, COURBE.passage)), T = entre(31, 560, g1);
  const v = 29 * (1 - va(f, 455, 506, (t) => 1 - Math.pow(1 - t, 2.6) * (1 - t * 0.2))), vit = Math.abs(v - 29 * (1 - va(f + 0.5, 455, 506, (t) => 1 - Math.pow(1 - t, 2.6) * (1 - t * 0.2)))) * 2;
  const g2 = va(f, 434, 453, COURBE.passage), compteur = va(f, 435, 439, COURBE.doux) * (1 - va(f, 517, 522));
  /* le « 0 » de la police n'est pas centré dans sa case : l'anneau naît exactement dessus, puis rejoint le centre */
  const dx = 14.5 * (1 - va(f, 519, 531, COURBE.doux));
  const anneau = va(f, 516, 521), devient = va(f, 521, 541, COURBE.passage), logo = va(f, 532, 537, COURBE.doux), sansAnneau = va(f, 535, 540, COURBE.doux);
  const cote = Math.min(b.l, b.h), k = entre(1, cote / 330, devient);
  return <>
    {fil > 0 ? <div style={{ position: "absolute", left: b.x - 2, top: b.y + 20, width: 4, height: 562 * fil, borderRadius: 2, background: "linear-gradient(180deg, #ff4a1a, #ff7a40 70%, rgba(255,122,64,0))", boxShadow: "0 0 34px 4px rgba(255,80,28,.55)" }} /> : null}
    <div style={{ position: "absolute", left: b.x - b.l / 2, top: b.y - b.h / 2, width: b.l, height: b.h, borderRadius: Math.min(b.r, b.h / 2), overflow: "hidden", transform: `scale(${1 - appui * 0.06 + pulse * 0.1})`, background: "linear-gradient(180deg, #ff5426, #fb3309)", boxShadow: plein > 0.9 ? "none" : `0 0 ${f < 200 ? 46 : 0}px rgba(255,74,24,.6), 0 ${f > 230 ? 14 : 0}px ${f > 230 ? 34 : 0}px -8px rgba(230,60,16,.5), inset 0 1.5px 0 rgba(255,255,255,.32)` }}>
      {plein > 0 ? <div style={{ position: "absolute", left: b.l / 2 - 960, top: b.h / 2 - 540, width: 1920, height: 1080, opacity: Math.max(plein, 0) }}><Lumiere rampe="braise" graine={f < 300 ? 3 : 8} vitesse={1.5} /></div> : null}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: G, color: "#fff", whiteSpace: "nowrap" }}>
        {dansHeure > 0 && f < 180 ? <div style={{ gridArea: "1/1", fontSize: 26, fontWeight: 600, letterSpacing: "-0.025em", opacity: dansHeure, ...TNUM }}>{heure(h)}</div> : null}
        {dans29 > 0 && f < 345 ? <div style={{ gridArea: "1/1", fontSize: T, lineHeight: 1, fontWeight: entre(600, 500, g1), letterSpacing: `${entre(-0.02, -0.06, g1)}em`, opacity: dans29, transform: `translateY(${-g1 * 60}px) scale(${1 + g1 * va(f, 199, 231, (t) => t) * 0.035})`, ...TNUM }}>29</div> : null}
        {f > 334 && f < 446 ? <div style={{ gridArea: "1/1", fontSize: 31, fontWeight: 600, letterSpacing: "-0.03em", opacity: va(f, 342, 350, COURBE.doux) * (1 - va(f, 432, 436)) }}>Valider</div> : null}
        {compteur > 0 ? <div style={{ gridArea: "1/1", opacity: compteur, transform: `translateY(${-60 * g2}px) scale(${entre(0.05, 1, g2) * entre(1, 1.035, va(f, 453, 516, (t) => t))})` }}><Rouleaux id="fr" valeur={v} vitesse={vit} taille={560} /></div> : null}
      </div>
      {/* le zéro devient l'anneau, l'anneau devient le symbole */}
      {anneau > 0 && sansAnneau < 1 ? <svg width={b.l} height={b.h} style={{ position: "absolute", inset: 0, opacity: anneau * (1 - sansAnneau) }}>
        {[1, -1].map((s) => <ellipse key={s} cx={b.l / 2 + dx} cy={b.h / 2 - 60 * (1 - devient)} rx={entre(123.5, 66, devient) * k} ry={entre(183, 124, devient) * k} fill="none" stroke="#fff" strokeWidth={entre(62, 25, devient)} transform={`rotate(${s * devient * 45} ${b.l / 2 + dx} ${b.h / 2 - 60 * (1 - devient)})`} opacity={s === 1 ? 1 : devient} />)}
      </svg> : null}
      {logo > 0 ? <Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: b.l / 2 - cote * 0.36, top: b.h / 2 - cote * 0.36, width: cote * 0.72, opacity: logo }} /> : null}
    </div>
  </>;
};

/* ── 4. la signature ── */
const Fin: React.FC<{ f: number }> = ({ f }) => {
  if (f < 553) return null;
  const s = va(f, 558, 580, COURBE.passage), b = boite(f), c = va(f, 598, 616), u = va(f, 604, 622);
  return <div style={{ position: "absolute", inset: 0, fontFamily: G, color: ENCRE }}>
    <div style={{ position: "absolute", left: b.x + b.l / 2, top: 300, width: 640, height: 200, overflow: "hidden" }}><div style={{ fontSize: 152, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: "200px", paddingLeft: 30, transform: `translateX(${(s - 1) * 560}px)` }}>Omega</div></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center" }}><Phrase mots="Le logiciel qui travaille pour vous." de={574} taille={64} ecart={2.6} /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", justifyContent: "center", alignItems: "center", gap: 34 }}>
      <div style={{ height: 84, padding: "0 42px", borderRadius: 42, background: ENCRE, color: "#fff", display: "grid", placeItems: "center", fontSize: 33, fontWeight: 500, letterSpacing: "-0.03em", opacity: c, transform: `translateY(${(1 - c) * 24}px)`, boxShadow: "0 22px 44px -14px rgba(40,14,6,.45), inset 0 1.5px 0 rgba(255,255,255,.16)" }}>Réserver un appel</div>
      <div style={{ fontSize: 33, fontWeight: 500, letterSpacing: "-0.03em", opacity: u, transform: `translateY(${(1 - u) * 24}px)` }}>omegaai.fr</div></div>
  </div>;
};

export const EtalonPassages: React.FC = () => {
  const f = useT(), c = camera(f), jour = f >= 199;
  const lueur = jour ? 0.3 + 0.08 * Math.sin(f / 40) + va(f, 556, 600, COURBE.doux) * 0.07 : 0.05 + va(f, 60, 180, (t) => t * t) * 0.34;
  const cur = forme(f, { x: 1990, y: 1130 }, [{ de: 276, a: 306, vers: { x: 1566, y: 726 }, ease: COURBE.doux }, { de: 326, a: 352, vers: { x: 1840, y: 1010 }, ease: COURBE.doux }, { de: 396, a: 420, vers: { x: 1640, y: 874 }, ease: COURBE.doux }]);
  const appui = Math.max(va(f, 314, 317) * (1 - va(f, 318, 324)), va(f, 423, 427) * (1 - va(f, 429, 434)));
  return <AbsoluteFill style={{ background: jour ? "#fff" : "#050506", overflow: "hidden" }}>
    {jour ? <Lumiere rampe="jour" niveau={lueur} graine={5} vitesse={1.2} /> : <Lumiere rampe="nuit" niveau={lueur} graine={1} vitesse={1.3} />}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: `translate(960px,540px) scale(${c.z}) translate(${-c.x}px,${-c.y}px)` }}>
      {f < 66 ? <div style={{ position: "absolute", right: 1920 - 1338, top: 462, opacity: 1 - va(f, 46, 56, COURBE.doux) }}><Phrase mots="Vous dormez" de={3} taille={142} couleur="#ffffff" gris="#5c5654" ecart={5} /></div> : null}
      {f > 52 && f < 199 ? <Nuit f={f} /> : null}
      {f >= 199 && f < 350 ? <Matin f={f} /> : null}
      <Facture f={f} />
      <Objet f={f} />
      {f > 274 && f < 440 ? <Fleche x={cur.x} y={cur.y} appui={appui} opacite={1 - va(f, 434, 440)} /> : null}
    </div>
    {/* les phrases, dans leur propre calque : jamais recouvertes, jamais agrandies avec l'écran */}
    {f > 118 && f < 200 ? <div style={{ position: "absolute", left: 0, right: 0, top: 104, display: "flex", justifyContent: "center", opacity: 1 - va(f, 180, 188), transform: `translateY(${-va(f, 180, 192, COURBE.depart) * 90}px)` }}><Phrase mots="Omega travaille." de={122} taille={100} couleur="#ffffff" gris="#6b6461" /></div> : null}
    {f > 199 && f < 236 ? <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center" }}><Phrase mots="éléments prêts." de={201} part={228} taille={84} couleur="#ffffff" gris="#ffb79c" /></div> : null}
    {f > 240 && f < 345 ? <div style={{ position: "absolute", left: 0, right: 0, top: 104, display: "flex", justifyContent: "center" }}><Phrase mots="Ce matin, rien n’est parti." de={246} part={328} taille={100} /></div> : null}
    {f > 340 && f < 446 ? <div style={{ position: "absolute", left: 152, top: 410 }}><Phrase mots="Vous gardez" de={346} part={431} taille={118} /><Phrase mots="la main." de={353} part={432} taille={118} /></div> : null}
    {f > 446 && f < 524 ? <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center" }}><Phrase mots="à valider." de={450} part={510} taille={84} couleur="#ffffff" gris="#ffb79c" /></div> : null}
    <Fin f={f} />
    <Grain force={jour ? 0.022 : 0.035} />
  </AbsoluteFill>;
};
