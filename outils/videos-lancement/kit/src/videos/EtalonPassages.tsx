import { loadFont } from "@remotion/fonts";
import { Check, FileText, Landmark, LucideIcon, MessageSquare, Send, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill, Freeze, Img, staticFile, useCurrentFrame } from "remotion";
import { Cam, disque, Eclat, FlouCamera, fonce, freine, Halo, lance, lie, Mots, recule } from "../kit/Elan";
import { COURBE, entre, Fleche, forme, Grain, Lumiere, useT, va } from "../kit/Passages";

/**
 * L'ÉTALON DES TRANSITIONS. Neuf plans, huit coupes, chacune reprise d'un passage précis des films validés par Teo ou de Bienvenue.
 * Contenu : « Le travail de la nuit » (omegaai.fr), ses plages horaires et ses 29 éléments.
 */
loadFont({ family: "Geist", url: staticFile("polices/Geist.woff2"), weight: "100 900" });
export const DUREE = 540;
/** Les coupes. En face : le passage de référence. */
export const C = {
  nuit: 47, //      Evey 1,40 → 1,70 s : tout fonce vers la caméra, noir, les mots suivants
  panneau: 93, //   Evey 7,00 → 7,35 s : la phrase file à gauche, le panneau arrive incliné de la droite
  plein: 176, //    Bienvenue 2,73 → 3,43 s : plongée dans la barre, coupe au plus fort du flou
  matin: 212, //    Bienvenue 5,07 → 5,60 s : la phrase est aspirée vers le haut, la carte monte du bas en perspective
  facture: 272, //  Evey 8,75 → 9,33 s : le panneau bascule et file vers le haut, le suivant se redresse
  bouton: 338, //   Commas 38,97 → 39,14 s et Evey 12,20 → 12,57 s : tout recule, coupe sur le bouton très grossi
  mur: 372, //      Bienvenue 11,40 → 12,30 s : un disque s'ouvre, le bouton devient une case du mur
  logo: 440, //     Spark 46,46 → 46,54 s : léger recul, coupe sur le logo très grossi qui recule
};
const COUPES = Object.values(C);
const VIFS: [number, number, number][] = [[37, 57, 16], [84, 106, 16], [120, 134, 16], [158, 182, 16], [204, 227, 16], [264, 286, 16], [302, 313, 12], [330, 347, 16], [373, 399, 16], [432, 450, 16], [453, 474, 12]];
const G = "'Geist', sans-serif", ENCRE = "#0b0b0c", GRIS = "#8d8884", ORANGE = "#ff3d12";
const TNUM = { fontFeatureSettings: "'tnum'" } as const, ligneDroite = (t: number) => t;

const X0 = 672, X1 = 1624, PAN = { x: 240, y: 204, l: 1440, h: 672 }, RY = [398, 524, 650, 776];
const NUIT: { I: LucideIcon; nom: string; court: string; fait: (n: number) => string; total: number; ex: string; mt?: string; plages: [number, number, number][] }[] = [
  { I: MessageSquare, nom: "Demandes clients", court: "Réponse rédigée", fait: (n) => `${n} réponse${n > 1 ? "s" : ""} rédigée${n > 1 ? "s" : ""}`, total: 3, ex: "Demande de devis, 40 prises", plages: [[0, 5, 1], [61, 5, 2]] },
  { I: Send, nom: "Relances", court: "Relance écrite", fait: (n) => `${n} relance${n > 1 ? "s" : ""} écrite${n > 1 ? "s" : ""}`, total: 6, ex: "F-2031 · Garage Lemaire", mt: "2 150,00 €", plages: [[37.5, 12.5, 6]] },
  { I: FileText, nom: "Factures fournisseurs", court: "Facture lue", fait: (n) => `${n} facture${n > 1 ? "s" : ""} lue${n > 1 ? "s" : ""}`, total: 12, ex: "Sté Électra · 8841", mt: "1 032,48 €", plages: [[56, 19, 12]] },
  { I: UserRoundCheck, nom: "Clients inactifs", court: "Message rédigé", fait: (n) => `${n} message${n > 1 ? "s" : ""} rédigé${n > 1 ? "s" : ""}`, total: 8, ex: "Menuiserie Roux", plages: [[78, 13, 8]] },
];
const nuitA = (f: number) => va(f, 101, 166, (t) => { const s = t * t * (3 - 2 * t); return s * 0.5 + t * 0.5; }) * 100;
const heure = (h: number) => { const m = Math.round((h / 100) * 8 * 60), t = (22 * 60 + m) % 1440; return `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}`; };
const compte = (r: (typeof NUIT)[number], h: number) => r.plages.reduce((s, [d, l, n]) => s + Math.floor(n * Math.max(0, Math.min(1, (h - d) / l)) + 0.001), 0);
const Icone: React.FC<{ I: LucideIcon; couleur?: string; taille?: number }> = ({ I, couleur = ENCRE, taille = 31 }) => <I size={taille} strokeWidth={1.6} color={couleur} style={{ flex: "none", display: "block" }} />;
const Montant: React.FC<{ v: string; taille: number; couleur?: string; graisse?: number }> = ({ v, taille, couleur = ENCRE, graisse = 500 }) => {
  const [a, b] = v.split(",");
  return <span style={{ fontSize: taille, fontWeight: graisse, color: couleur, letterSpacing: "-0.035em", whiteSpace: "nowrap", ...TNUM }}>{a}{b ? <span style={{ opacity: 0.45 }}>,{b}</span> : null}</span>;
};
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
const SOMBRE = { background: "linear-gradient(180deg,#1b1716,#110e0d)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.10), inset 0 1.5px 0 rgba(255,255,255,.12)", color: "#fff" };
const BLANCHE = { background: "linear-gradient(180deg,#fff,#fbf8f6)", boxShadow: "0 30px 80px rgba(0,0,0,.5)", color: ENCRE };
const VIVE = { background: "linear-gradient(180deg,#ff6a34,#fb3a0c)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.35), 0 20px 70px rgba(255,70,20,.35)", color: "#fff" };

/* ── 1. le soir : la phrase, et tout ce qui reste autour ── */
type Carte = { x: number; y: number; l: number; h: number; p: number; de: number; s: React.CSSProperties; I: LucideIcon; nom: string; sous: string; mt?: string };
const RESTE: Carte[] = [
  { x: 210, y: -34, l: 660, h: 176, p: 0.7, de: 1, s: SOMBRE, I: MessageSquare, nom: "Demande de devis", sous: "40 prises à poser" },
  { x: 1180, y: 44, l: 620, h: 164, p: 1.25, de: 4, s: BLANCHE, I: Send, nom: "Garage Lemaire", sous: "F-2031, à relancer", mt: "2 150,00 €" },
  { x: -150, y: 262, l: 470, h: 150, p: 1.5, de: 6, s: VIVE, I: UserRoundCheck, nom: "Menuiserie Roux", sous: "À recontacter" },
  { x: 1600, y: 282, l: 520, h: 150, p: 0.9, de: 3, s: SOMBRE, I: FileText, nom: "Papeteries Dumas", sous: "Facture à lire" },
  { x: 70, y: 760, l: 640, h: 172, p: 0.9, de: 7, s: SOMBRE, I: FileText, nom: "Sté Électra", sous: "Facture 8841, à lire", mt: "1 032,48 €" },
  { x: 800, y: 892, l: 560, h: 164, p: 0.6, de: 5, s: SOMBRE, I: MessageSquare, nom: "Demande client", sous: "À répondre" },
  { x: 1440, y: 716, l: 640, h: 176, p: 1.4, de: 9, s: BLANCHE, I: Landmark, nom: "PRLV STE ELECTRA", sous: "À rapprocher", mt: "− 1 032,48 €" },
];
const Soir: React.FC<{ f: number }> = ({ f }) => {
  const z = fonce(f, C.nuit, 15, 1.75) * (1 + f * 0.0011) * recule(f, 0, 1.14, 9);
  return <>
    {RESTE.map((c) => {
      const Z = Math.pow(z, 0.6 + c.p * 1.1), a = va(f, c.de - 7, c.de + 6), cx = c.x + c.l / 2, cy = c.y + c.h / 2, X = 960 + (cx - 960) * Z + (1 - a) * (cx - 960) * 0.35, Y = 540 + (cy - 540) * Z + (1 - a) * (cy - 540) * 0.35;
      return <div key={c.nom + c.x} style={{ position: "absolute", left: X - c.l / 2, top: Y - c.h / 2, width: c.l, height: c.h, borderRadius: 34, overflow: "hidden", ...c.s, opacity: a, transform: `scale(${Z * (0.86 + 0.14 * a)})`, filter: `blur(${Math.abs(c.p - 1) * 3.4 * (c.p > 1 ? 1.2 : 0.6)}px)`, fontFamily: G }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 26, padding: "0 38px" }}><Icone I={c.I} couleur={c.s.color as string} taille={40} /><div style={{ flex: 1 }}><div style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.04em", whiteSpace: "nowrap" }}>{c.nom}</div><div style={{ fontSize: 28, opacity: 0.62, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{c.sous}</div></div>{c.mt ? <Montant v={c.mt} taille={34} couleur={c.s.color as string} /> : null}</div>
        <Eclat de={c.de - 1} r={34} duree={18} />
      </div>;
    })}
    <Cam v={{ z }}><Centre y={470}><Mots m="Ce soir, il reste du travail." de={-3} taille={124} ecart={3.2} couleur="#fff" gris="#6d6764" /></Centre></Cam>
  </>;
};

/* ── 2. la réponse ── */
const Reponse: React.FC<{ f: number }> = ({ f }) => <Cam v={{ z: recule(f, C.nuit, 1.5, 7) * (1 - (f - C.nuit) * 0.0009), x: lance(f, C.panneau, 11, -1150, 3) }}>
  <Centre y={462}><Mots m="Omega le fait cette nuit." de={C.nuit + 1} taille={148} ecart={3.8} couleur="#fff" gris="#6d6764" vif={3} couleurVive="#ff7038" lueur="0 0 22px rgba(255,96,36,.75), 0 0 90px rgba(255,80,24,.6)" /></Centre>
</Cam>;

/* ── 3. la nuit ── */
const Nuit: React.FC<{ f: number }> = ({ f }) => {
  const h = nuitA(f), xh = entre(X0, X1, h / 100), total = NUIT.reduce((s, r) => s + compte(r, h), 0), o = C.panneau;
  /* la caméra : arrive inclinée, s'approche de l'heure, la suit, puis plonge dans la barre des factures */
  const suivi = va(f, 117, 137, COURBE.passage), but = { x: entre(X0, X1, 0.675), y: RY[2] }, plonge = lance(f, C.plein, 22, 1, 2.5);
  const ox = entre(entre(960, entre(1010, xh, 0.55), suivi), but.x, va(f, 146, 172, COURBE.passage)), oy = entre(entre(540, 520, suivi), but.y, va(f, 146, 172, COURBE.passage));
  const vue = { ox, oy, z: recule(f, o, 1.12, 7) * entre(1, 1.42, suivi) * Math.exp(Math.log(9) * plonge), x: freine(f, o, 1150, 4.6) + (960 - ox), y: freine(f, o, 150, 6) + (540 - oy), ry: freine(f, o, -34, 6.5) - 7 * (1 - plonge) * entre(1, 0.55, suivi), rx: freine(f, o, 12, 6.5) + 4 * (1 - plonge), rz: freine(f, o, 5, 6) + 0.6 * (1 - plonge), flou: 30 * Math.pow(plonge, 1.5) };
  return <Cam v={vue}><div style={{ fontFamily: G, color: "#fff" }}>
    <div style={{ position: "absolute", left: PAN.x, top: PAN.y, width: PAN.l, height: PAN.h, borderRadius: 36, background: "linear-gradient(165deg,#1d1817 0%,#110e0d 46%,#0c0909 100%)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.12), inset 0 2px 0 rgba(255,255,255,.2), inset 0 -2px 0 rgba(255,120,60,.55), 0 70px 160px rgba(0,0,0,.65), 0 0 120px rgba(255,80,24,.10)" }} />
    <div style={{ position: "absolute", left: PAN.x + 36, top: 240, fontSize: 36, fontWeight: 600, letterSpacing: "-0.035em" }}>Cette nuit</div>
    <div style={{ position: "absolute", left: PAN.x + 36, top: 285, fontSize: 25, color: "rgba(255,255,255,.55)", letterSpacing: "-0.015em", opacity: va(f, o + 4, o + 12), ...TNUM }}>{total} élément{total > 1 ? "s" : ""} prêt{total > 1 ? "s" : ""}</div>
    {["22 h", "0 h", "2 h", "4 h", "6 h"].map((t, i) => { const x = entre(X0, X1, i / 4), pres = Math.max(0, Math.min(1, (116 - Math.abs(x - xh)) / 26)), a = va(f, o + 4 + i * 1.5, o + 14 + i * 1.5); return <React.Fragment key={t}>
      <div style={{ position: "absolute", left: x - 40, width: 80, top: 259, textAlign: "center", fontSize: 24, color: "rgba(255,255,255,.45)", opacity: (1 - pres) * a, ...TNUM }}>{t}</div>
      <div style={{ position: "absolute", left: x, top: 326, width: 1.5, height: 520 * a, background: "rgba(255,255,255,.075)" }} />
    </React.Fragment>; })}
    {NUIT.map((r, i) => {
      const n = compte(r, h), actif = r.plages.some(([d, l]) => h > d && h < d + l + 3), fini = n >= r.total, a = va(f, o + 5 + i * 2.6, o + 19 + i * 2.6);
      return <div key={r.nom} style={{ position: "absolute", left: 0, top: 0, opacity: a, transform: `translateY(${(1 - a) * 54}px)` }}>
        <div style={{ position: "absolute", left: PAN.x + 36, top: RY[i] - 36, display: "flex", gap: 22, alignItems: "center" }}><Icone I={r.I} couleur={`rgba(255,255,255,${n ? 0.95 : 0.5})`} />
          <div><div style={{ fontSize: 31, whiteSpace: "nowrap", fontWeight: 550, letterSpacing: "-0.035em", color: `rgba(255,255,255,${n ? 1 : 0.68})` }}>{r.nom}</div>
            <div style={{ fontSize: 24, letterSpacing: "-0.018em", marginTop: 1, whiteSpace: "nowrap", color: actif && !fini ? "#ff8a56" : "rgba(255,255,255,.5)", ...TNUM }}>{n ? r.fait(n) : actif ? "En cours" : `Prévu à ${heure(Math.round(r.plages[0][0] / 3.125) * 3.125)}`}</div></div></div>
        <div style={{ position: "absolute", left: X0, width: X1 - X0, top: RY[i] - 27, height: 54, borderRadius: 14, background: "rgba(255,255,255,.035)" }} />
        {r.plages.map(([d, l], k) => { const q = Math.max(0, Math.min(1, (h - d) / l)), front = q > 0 && q < 1; return <div key={k} style={{ position: "absolute", left: entre(X0, X1, d / 100), top: RY[i] - 27, width: ((X1 - X0) * l) / 100, height: 54, borderRadius: 14, background: "rgba(255,255,255,.055)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.07)" }}>
          {q > 0 ? <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${q * 100}%`, minWidth: 14, borderRadius: 14, background: `linear-gradient(90deg, #e02f07, #ff4a1a ${front ? 70 : 100}%, ${front ? "#ffb184" : "#ff6a34"})`, boxShadow: `0 0 ${front ? 70 : 36}px rgba(255,76,24,${front ? 0.8 : 0.32}), inset 0 1.5px 0 rgba(255,255,255,.3)` }} /> : null}</div>; })}
      </div>;
    })}
    {/* l'heure */}
    <div style={{ opacity: va(f, o + 7, o + 14) * (1 - va(f, 164, 170)) }}><div style={{ position: "absolute", left: xh - 2, top: 292, width: 4, height: 552, borderRadius: 2, background: "linear-gradient(180deg,#ff4a1a,#ff7a40 70%,rgba(255,122,64,0))", boxShadow: "0 0 34px 4px rgba(255,80,28,.6)" }} />
      <div style={{ position: "absolute", left: xh - 60, top: 248, width: 120, height: 52, borderRadius: 26, ...VIVE, display: "grid", placeItems: "center", fontSize: 27, fontWeight: 600, letterSpacing: "-0.025em", ...TNUM }}>{heure(h)}</div></div>
  </div></Cam>;
};

/* ── 4. plein écran ── */
const Plein: React.FC<{ f: number }> = ({ f }) => <Cam v={{ z: recule(f, C.plein, 1.24, 8), y: lance(f, C.matin, 10, -900, 3), flou: lie(f, C.matin, C.plein) }}>
  <Centre y={450}><Mots m="29 éléments sont prêts." de={C.plein} taille={150} ecart={3.2} glisse={1.7} couleur="#fff" gris="#ffc3a6" /></Centre>
</Cam>;

/* ── 5. le matin ── */
const LigneMatin: React.FC<{ i: number; survol: number }> = ({ i, survol }) => { const r = NUIT[i]; return <>
  <div style={{ position: "absolute", left: 32, top: 40 }}><Icone I={r.I} /></div>
  <div style={{ position: "absolute", left: 92, top: 19 }}><div style={{ fontSize: 34, lineHeight: "40px", fontWeight: 550, letterSpacing: "-0.036em", whiteSpace: "nowrap" }}>{r.nom}</div><div style={{ fontSize: 25, lineHeight: "32px", color: GRIS, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{r.fait(r.total)}</div></div>
  <div style={{ position: "absolute", left: 566, top: 38, fontSize: 30, lineHeight: "36px", color: "#4b4642", letterSpacing: "-0.022em", whiteSpace: "nowrap" }}>{r.ex}</div>
  {r.mt ? <div style={{ position: "absolute", right: 186, top: 38, lineHeight: "36px" }}><Montant v={r.mt} taille={32} /></div> : null}
  <div style={{ position: "absolute", right: 20, top: 29, width: 126, height: 54, borderRadius: 27, display: "grid", placeItems: "center", fontSize: 26, fontWeight: 550, letterSpacing: "-0.02em", color: survol > 0.5 ? "#fff" : ENCRE, background: survol > 0.5 ? ENCRE : "transparent", boxShadow: survol > 0.5 ? "none" : "inset 0 0 0 1.5px rgba(40,20,10,.12)" }}>Relire</div>
</>; };
const RYM = [452, 578, 704, 830], CLIC1 = 260;
const Matin: React.FC<{ f: number }> = ({ f }) => {
  const c = C.matin, q = C.facture, survol = va(f, 249, 254, COURBE.doux), appui = va(f, CLIC1, CLIC1 + 2) * (1 - va(f, CLIC1 + 3, CLIC1 + 7)), pousse = va(f, 238, 260, COURBE.passage);
  const cur = forme(f, { x: 2010, y: 1180 }, [{ de: 232, a: 255, vers: { x: 1580, y: 716 }, ease: COURBE.passage }]);
  return <Cam v={{ z: recule(f, c, 1.16, 7) * entre(1, 1.1, pousse), ox: 1180, oy: 560, flou: lie(f, q, c), y: freine(f, c, 660, 4.8) + lance(f, q, 10, -1000, 2.8) + 14 * va(f, q - 12, q - 7, COURBE.doux), rx: freine(f, c, -44, 6) + lance(f, q, 10, 46, 2.2) }}>
    <Centre y={104}><Mots m="Il vous reste à relire." de={c + 5} taille={112} /></Centre>
    <div style={{ position: "absolute", left: PAN.x, top: 262, width: PAN.l, height: 660, borderRadius: 36, background: "#fff", boxShadow: "0 0 0 2px #ece7e3, 0 60px 120px -30px rgba(150,60,20,.22), 0 10px 30px rgba(120,48,18,.05)", fontFamily: G, color: ENCRE }} />
    <div style={{ position: "absolute", left: PAN.x + 38, top: 298, fontFamily: G, fontSize: 38, fontWeight: 600, letterSpacing: "-0.035em", color: ENCRE }}>À valider ce matin</div>
    {NUIT.map((r, i) => { const d = c + 4 + i * 3.2, a = va(f, d, d + 14); return <div key={r.nom} style={{ position: "absolute", left: PAN.x + 18, top: RYM[i] - 56, width: PAN.l - 36, height: 112, borderRadius: 22, fontFamily: G, opacity: a, transform: `translateY(${(1 - a) * 90}px)` }}>
      <div style={{ position: "absolute", left: 20, right: 20, top: -7, height: 1.5, background: "rgba(40,20,10,.08)" }} />
      {i === 2 ? <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: `rgba(40,20,10,${0.05 * survol})` }} /> : null}
      <LigneMatin i={i} survol={i === 2 ? survol : 0} /><Eclat de={d + 1} r={22} duree={17} />
    </div>; })}
    {f > 232 ? <Fleche x={cur.x} y={cur.y} appui={appui} /> : null}
  </Cam>;
};

/* ── 6. la facture ── */
const DOC = { x: 976, y: 116, l: 820, h: 848 };
const Facture: React.FC<{ f: number }> = ({ f }) => {
  const c = C.facture, vers = (d: number) => { const a = va(f, c + d, c + d + 15); return { opacity: a, transform: `translateY(${(1 - a) * 46}px)` }; };
  const trait = va(f, 306, 320, COURBE.passage), trouve = va(f, 317, 325), P = 48, pres = va(f, 298, 317, COURBE.passage);
  return <Cam v={{ z: recule(f, c, 1.2, 7) * entre(1, 1.1, pres) * Math.exp(lance(f, C.bouton, 10, Math.log(0.66), 2.6)), ox: 1000, oy: 640, flou: lie(f, C.bouton, c), y: freine(f, c, 740, 4.8) - 24 * pres, rx: freine(f, c, -48, 6), ry: freine(f, c, 10, 8) - 5 * (1 - pres), o: 1 - 0.2 * lance(f, C.bouton, 6, 1, 1) }}>
    <div style={{ position: "absolute", left: 188, top: 428 }}><Mots m="Le paiement" de={c + 5} taille={92} glisse={0.5} /><Mots m="est déjà retrouvé." de={c + 11} taille={92} glisse={0.5} vif={2} /></div>
    <div style={{ position: "absolute", left: DOC.x, top: DOC.y, width: DOC.l, height: DOC.h, borderRadius: 38, background: "#fff", fontFamily: G, color: ENCRE, boxShadow: "0 0 0 2px #ece7e3, 0 70px 140px -30px rgba(150,60,20,.26), 0 10px 30px rgba(120,48,18,.05)" }}>
      <div style={{ position: "absolute", left: P, top: 60 }}><Icone I={FileText} taille={42} /></div>
      <div style={{ position: "absolute", left: 116, top: 38, fontSize: 42, lineHeight: "48px", fontWeight: 600, letterSpacing: "-0.038em" }}>Sté Électra</div>
      <div style={{ position: "absolute", left: 116, right: P, top: 86, display: "flex", justifyContent: "space-between", fontSize: 26, color: GRIS, letterSpacing: "-0.018em", ...vers(2) }}><span>Facture fournisseur · 8841</span><span>Lue cette nuit</span></div>
      {[["Hors taxes", "860,40 €"], ["TVA 20 %", "172,08 €"]].map(([g, d], i) => <div key={g} style={{ position: "absolute", left: P, right: P, top: 170 + i * 60, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 30, letterSpacing: "-0.025em", color: "#4b4642", ...vers(5 + i * 2.5) }}><span>{g}</span><Montant v={d} taille={31} couleur="#4b4642" /></div>)}
      <div style={{ position: "absolute", left: P, right: P, top: 304, height: 1.5, background: "rgba(40,20,10,.1)", transformOrigin: "left", transform: `scaleX(${va(f, c + 8, c + 24)})` }} />
      <div style={{ position: "absolute", left: P, right: P, top: 316, height: 120, display: "flex", justifyContent: "space-between", alignItems: "center", ...vers(10) }}><span style={{ fontSize: 34, fontWeight: 550, letterSpacing: "-0.035em" }}>Total</span><Montant v="1 032,48 €" taille={104} /></div>
      <div style={{ position: "absolute", left: P, right: P, top: 516, height: 116, borderRadius: 24, background: `rgba(255,86,30,${0.06 * trouve})`, boxShadow: `inset 0 0 0 ${entre(1.5, 3, trouve)}px rgba(${entre(40, 255, trouve)},${entre(20, 61, trouve)},${entre(10, 18, trouve)},${entre(0.12, 0.95, trouve)})`, ...vers(14) }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 24, padding: "0 30px" }}><Icone I={Landmark} /><div style={{ flex: 1 }}><div style={{ fontSize: 30, fontWeight: 550, letterSpacing: "-0.035em" }}>PRLV STE ELECTRA</div><div style={{ fontSize: 25, color: GRIS, letterSpacing: "-0.02em" }}>Compte courant</div></div><Montant v="− 1 032,48 €" taille={40} /></div>
        <Eclat de={c + 16} r={24} duree={16} /></div>
      <svg width={DOC.l} height={DOC.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M736 446 L736 472 Q736 481 727 481 L645 481 Q636 481 636 490 L636 516" fill="none" stroke={ORANGE} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - trait} opacity={trait > 0 ? 1 : 0} /><circle cx={736} cy={446} r={8 * va(f, 303, 309)} fill={ORANGE} /><circle cx={636} cy={516} r={8 * va(f, 317, 323)} fill={ORANGE} /></svg>
      <div style={{ position: "absolute", left: P, top: 462, height: 40, color: "#e8370d", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 600, letterSpacing: "-0.025em", opacity: trouve, transform: `translateY(${(1 - trouve) * 20}px)` }}>Même montant</div>
      <div style={{ position: "absolute", right: P, top: 700, width: 228, height: 82, borderRadius: 41, ...VIVE, display: "grid", placeItems: "center", fontSize: 32, fontWeight: 600, letterSpacing: "-0.03em", ...vers(18) }}>Valider</div>
      <div style={{ position: "absolute", left: P, top: 700, height: 82, padding: "0 36px", borderRadius: 41, boxShadow: "inset 0 0 0 1.5px rgba(40,20,10,.14)", display: "grid", placeItems: "center", fontSize: 32, fontWeight: 500, letterSpacing: "-0.03em", ...vers(17) }}>Corriger</div>
    </div>
  </Cam>;
};

/* ── 7 et 8. le bouton, qui devient une case du mur ── */
const PIL = { l: 640, h: 176 }, CLIC2 = 368;
const MUR = (() => { const t = NUIT.flatMap((r, i) => Array.from({ length: r.total }, () => i)), o: { x: number; y: number; i: number }[] = [], L = [5, 6, 7, 6, 5]; let k = 0;
  L.forEach((n, j) => { for (let c = 0; c < n; c++) o.push({ x: (c - (n - 1) / 2) * (PIL.l + 44), y: (j - 2) * (PIL.h + 44), i: t[(k++ * 7) % 29] }); }); return o; })();
const Bouton: React.FC<{ f: number }> = ({ f }) => {
  const c = C.bouton, m = C.mur, appui = va(f, CLIC2, CLIC2 + 2) * (1 - va(f, CLIC2 + 3, CLIC2 + 8)), mur = f >= m, R = disque(f, m), lettres = "Valider".slice(0, Math.max(0, Math.round((f - c - 3) / 1.3)));
  const cur = forme(f, { x: 1700, y: 1240 }, [{ de: 346, a: 364, vers: { x: 1128, y: 598 }, ease: COURBE.passage }]);
  const ouv = va(f, m + 2, m + 34, COURBE.passage), d = Math.max(0, f - m), part = lance(f, C.logo, 11, 1, 2.6), voile = va(f, m + 24, m + 36, COURBE.doux);
  const z = mur ? entre(1.3 * (1 + 0.0012 * (m - c)), 0.53, ouv) * Math.exp(-0.0016 * d) * Math.exp(-0.5 * part) : 1.3 * recule(f, c, 2.7, 5) * (1 + 0.0012 * (f - c));
  const pilule = (x: number, y: number, i: number, centre: boolean, k: number) => {
    const r = NUIT[i], dist = Math.hypot(x, y * 2.2), t = va(f, m + 8 + dist / 120, m + 20 + dist / 120, COURBE.doux), nait = centre ? 1 : va(f, m + 1 + dist / 260, m + 13 + dist / 260), fait = centre ? va(f, m + 4, m + 11) : t;
    return <div key={k} style={{ position: "absolute", left: 960 + x - PIL.l / 2, top: 540 + y - PIL.h / 2, width: PIL.l, height: PIL.h, borderRadius: PIL.h / 2, overflow: "hidden", opacity: nait, transform: `scale(${(centre ? 1 - 0.07 * appui : 0.8 + 0.2 * nait)})`, fontFamily: G, ...(centre ? VIVE : SOMBRE) }}>
      {centre ? null : <div style={{ position: "absolute", inset: 0, opacity: t * (1 - va(f, m + 20 + dist / 120, m + 40 + dist / 120, COURBE.doux) * 0.6), background: "linear-gradient(180deg,#ff6a34,#fb3a0c)" }} />}
      {centre ? <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 78, fontWeight: 600, letterSpacing: "-0.045em", opacity: 1 - va(f, m, m + 4), transform: `translateY(${-46 * va(f, m, m + 5, COURBE.depart)}px)` }}><span>{lettres}</span></div> : null}
      {!mur ? null : <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 30, padding: "0 44px", opacity: centre ? fait : 1, transform: centre ? `translateY(${46 * (1 - fait)}px)` : undefined }}><Icone I={r.I} couleur="#fff" taille={56} /><span style={{ flex: 1, fontSize: 48, fontWeight: 550, letterSpacing: "-0.04em", whiteSpace: "nowrap" }}>{r.court}</span><span style={{ width: 66, height: 66, borderRadius: 33, background: "#fff", display: "grid", placeItems: "center", transform: `scale(${fait})` }}><Check size={42} strokeWidth={3} color="#fb3a0c" /></span></div>}
    </div>;
  };
  return <>
    {R < 1300 ? <Cam v={{ z: mur ? 1.3 * (1 + 0.0012 * (m - c)) : z }}><Halo x={960} y={540} r={620} tour={f * 5 - 60} force={0.55 * va(f, c, c + 10)} vide={0.3} />{[150, 74].map((e, i) => { const s = va(f, c + 1 + i * 2, c + 16 + i * 2), D = e * s; return <div key={e} style={{ position: "absolute", left: 960 - PIL.l / 2 - D, top: 540 - PIL.h / 2 - D, width: PIL.l + 2 * D, height: PIL.h + 2 * D, borderRadius: 400, background: `rgba(255,120,64,${i ? 0.2 : 0.11})`, boxShadow: "inset 0 0 0 2px rgba(255,255,255,.55)" }} />; })}</Cam> : null}
    {mur ? <div style={{ position: "absolute", left: 960 - R, top: 540 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", background: "#060505" }} /> : null}
    {mur ? <div style={{ position: "absolute", inset: 0, clipPath: R < 1300 ? `circle(${R}px at 960px 540px)` : undefined }}><Cam v={{ z, rx: 34 * ouv * (1 - 0.3 * part), rz: -12 * ouv - 0.05 * d - 10 * part, x: 90 * ouv, y: -40 * ouv }}>{MUR.map((p, k) => (k === 14 ? null : pilule(p.x, p.y, p.i, false, k)))}</Cam></div> : null}
    <Cam v={{ z, rx: 34 * ouv * (1 - 0.3 * part), rz: -12 * ouv - 0.05 * d - 10 * part, x: 90 * ouv, y: -40 * ouv }}>{pilule(0, 0, 2, true, 14)}</Cam>
    {mur ? <><AbsoluteFill style={{ opacity: voile * (1 - part), background: "radial-gradient(66% 34% at 50% 48%, rgba(6,5,5,.96) 0%, rgba(6,5,5,.9) 52%, rgba(6,5,5,.12) 100%)" }} /><Cam v={{ z: Math.exp(-0.42 * part) * (1 + 0.0009 * Math.max(0, f - m - 24)), o: 1 - Math.pow(part, 3) }}><Centre y={470}><Mots m="Vos 29 éléments sont validés." de={m + 26} taille={128} ecart={3} couleur="#fff" gris="#6d6764" /></Centre></Cam></>
      : <Fleche x={cur.x} y={cur.y} appui={appui} />}
  </>;
};

/* ── 9. la signature ── */
const Fin: React.FC<{ f: number }> = ({ f }) => {
  const c = C.logo, s = va(f, c + 13, c + 31, COURBE.passage), taille = entre(360, 168, s), x = entre(960, 662, s), y = entre(500, 392, s), b = va(f, c + 50, c + 66), u = va(f, c + 54, c + 70);
  return <Cam v={{ z: recule(f, c, 3.1, 5) * (1 + 0.00035 * (f - c)) }}>
    <Halo x={x} y={y} r={entre(560, 420, s)} tour={(f - c) * 7 + freine(f, c, -220, 9)} force={(1 - va(f, c + 22, c + 40, COURBE.doux)) * 0.9} vide={0.46} />
    <div style={{ position: "absolute", left: x - taille / 2, top: y - taille / 2, width: taille, height: taille, borderRadius: taille * 0.235, ...VIVE, boxShadow: "inset 0 2px 0 rgba(255,255,255,.4), 0 40px 90px -16px rgba(240,64,16,.45)" }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", inset: "14%", width: "72%", height: "72%" }} /></div>
    <div style={{ position: "absolute", left: 776, top: 292, fontFamily: G, fontSize: 178, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: "200px", color: ENCRE, whiteSpace: "nowrap" }}>{"Omega".split("").map((l, i) => { const d = c + 25 + i * 1.8, a = va(f, d, d + 13); return <span key={i} style={{ display: "inline-block", opacity: Math.min(1, a * 1.8), transform: `translateY(${(1 - a) * (i % 2 ? 130 : -130)}px) rotate(${(1 - a) * (i % 2 ? 14 : -14)}deg)`, filter: a < 0.98 ? `blur(${(1 - a) * 12}px)` : undefined }}>{l}</span>; })}</div>
    <Centre y={566}><Mots m="Le logiciel qui travaille pour vous." de={c + 36} taille={70} ecart={2.4} graisse={500} /></Centre>
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, display: "flex", justifyContent: "center", alignItems: "center", gap: 36, fontFamily: G, fontSize: 34, letterSpacing: "-0.03em", color: ENCRE }}>
      <div style={{ position: "relative", height: 88, padding: "0 44px", borderRadius: 44, background: ENCRE, color: "#fff", display: "grid", placeItems: "center", fontWeight: 550, opacity: b, transform: `translateY(${(1 - b) * 46}px)`, boxShadow: "0 26px 50px -14px rgba(40,14,6,.45), inset 0 1.5px 0 rgba(255,255,255,.18)" }}>Réserver un appel</div>
      <div style={{ fontWeight: 550, opacity: u, transform: `translateY(${(1 - u) * 46}px)` }}>omegaai.fr</div></div>
  </Cam>;
};

/* ── les fonds : une lumière par moment ── */
const Fond: React.FC<{ f: number }> = ({ f }) => {
  if (f < C.plein) { const n = f < C.nuit ? 0.06 + f * 0.0012 : f < C.panneau ? 0.05 + 0.36 * va(f, C.nuit + 3, C.panneau, COURBE.doux) + lance(f, C.panneau, 11, 0.2) : 0.42 - 0.05 * Math.sin(f / 14);
    return <><Lumiere rampe="nuit" niveau={n} graine={f < C.panneau ? 1 : 4} vitesse={1.8} /><div style={{ position: "absolute", inset: 0, opacity: va(f, C.plein - 6, C.plein, ligneDroite) }}><Lumiere rampe="braise" graine={3} vitesse={1.7} /></div></>; }
  if (f < C.matin) return <Lumiere rampe="braise" graine={3} vitesse={1.7} />;
  if (f < C.logo) return <Lumiere rampe="jour" niveau={0.3 + 0.05 * Math.sin(f / 20) + freine(f, C.matin, 0.34, 11) + (f >= C.facture ? freine(f, C.facture, 0.24, 11) : lance(f, C.facture, 10, 0.24)) + (f >= C.bouton ? 0.06 : 0)} graine={5} vitesse={1.6} />;
  return <Lumiere rampe="jour" niveau={0.22 + 0.2 * va(f, C.logo + 20, C.logo + 70, COURBE.doux) + freine(f, C.logo, 0.3, 9)} graine={6} vitesse={1.5} />;
};
/** Pendant un flou, le fond garde l'image courante : il est calculé une fois, pas seize. */
const FondVu: React.FC = () => <Fond f={useT()} />;
const FondFixe: React.FC = () => <Freeze frame={Math.ceil(useCurrentFrame() - 0.001)}><FondVu /></Freeze>;
/** Fin de la plongée : la barre gonfle et remplit l'écran, toujours pleine, jamais en fondu. */
const Gonfle: React.FC<{ t: number }> = ({ t }) => { const q = Math.pow(t, 2.4), a = entre(560, 3300, q), b = entre(210, 2500, q); return <AbsoluteFill style={{ opacity: Math.min(1, t * 2.2), background: `radial-gradient(${a}px ${b}px at 50% 50%, #ff4d1d 0%, #ff4417 38%, rgba(255,64,20,.72) 52%, rgba(255,60,16,.2) 78%, rgba(255,60,16,0) 100%)` }} />; };
const Scene: React.FC = () => { const f = useT(), jour = f >= C.matin; return <AbsoluteFill style={{ background: jour ? "#fff" : "#050506", overflow: "hidden" }}>
  <FondFixe />
  {f < C.nuit ? <Soir f={f} /> : f < C.panneau ? <Reponse f={f} /> : f < C.plein ? <Nuit f={f} /> : f < C.matin ? <Plein f={f} /> : f < C.facture ? <Matin f={f} /> : f < C.bouton ? <Facture f={f} /> : f < C.logo ? <Bouton f={f} /> : <Fin f={f} />}
  {f > C.plein - 9 && f < C.plein ? <Gonfle t={(f - C.plein + 9) / 9} /> : null}
</AbsoluteFill>; };
export const EtalonPassages: React.FC = () => { const f = useT(), jour = f >= C.matin && !(f >= C.mur && f < C.logo); return <AbsoluteFill style={{ background: jour ? "#fff" : "#050506", overflow: "hidden" }}>
  <FlouCamera coupes={COUPES} vifs={VIFS}><Scene /></FlouCamera><Grain force={jour ? 0.022 : 0.04} />
</AbsoluteFill>; };
