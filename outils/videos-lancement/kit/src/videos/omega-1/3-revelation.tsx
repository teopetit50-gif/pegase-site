import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { AppWindow, BarChart3, ChevronDown, FileText, House, MessageSquare, Moon, Plus, Search, Send, Settings, Users, X } from "lucide-react";
import { Tuile } from "../../kit/Objets";
import { CARTE, GEIST } from "../../kit/theme";
import { alpha, borne, Decor, E, entre, Entre, flou, flouH, flouV, lin, mesure, mix, Phrase, Pointeur, pr, puis, Reflet, Roule, sort, suit, useT, vitesse } from "./commun";
import { CarteVentes, VW } from "./cartes";

/* ---------- La forme : pilule, carte de verre, puis fenêtre ---------- */
/** Bords relevés de 11,3 à 14,3 s : gauche, droite, haut, bas, rayon. */
const CADRE = [[11.3, 832, 1024, 480, 595, 57], [11.4, 787, 1066, 474, 605, 56], [11.5, 742, 1136, 467, 610, 50], [11.6, 714, 1184, 467, 610, 38], [11.7, 701, 1206, 466, 611, 36], [11.8, 691, 1219, 466, 611, 36], [12.1, 682, 1232, 465, 614, 36], [12.4, 672, 1229, 467, 621, 38], [12.5, 633, 1229, 448, 653, 30], [12.6, 552, 1251, 408, 729, 20], [12.7, 489, 1359, 366, 792, 16], [12.8, 447, 1431, 333, 837, 14], [12.9, 420, 1479, 306, 870, 13], [13.0, 402, 1509, 288, 891, 12], [13.2, 384, 1539, 273, 912, 12], [14.18, 385, 1541, 270, 911, 12], [14.3, 368, 1544, 269, 920, 12]];
/** Le contenu grandit depuis le coin haut droit : échelle, décalage vers le haut. */
const CONTENU = [[12.4, 5.2, -35], [12.5, 4.4, -35], [12.6, 2.5, -35], [12.7, 1.74, -35], [12.8, 1.39, -31], [12.9, 1.22, -20], [13.0, 1.09, -11], [13.2, 1, 0], [14.18, 1, 0], [14.3, 1.018, 0]];
/** Caméra dès 14,3 s : où se trouve la tuile à l'écran, et l'échelle (en logarithme pour un zoom régulier). */
const CAM = ([[14.3, 1501, 312, 1.018], [14.4, 1500, 313, 1.048], [14.5, 1168, 503, 18.9], [14.6, 1120, 519, 20.6], [14.7, 1088, 532, 21.55], [14.8, 1072, 538, 22.3], [14.9, 1059, 548, 23], [15.1, 1027, 557, 24.4], [15.2, 1011, 564, 24.9], [15.3, 998, 570, 25], [15.4, 1085, 490, 19.4], [15.5, 1282, 389, 11.07], [15.6, 1382, 331, 6.75], [15.7, 1450, 296, 4], [15.8, 1478, 282, 2.66], [15.9, 1493, 276, 1.9], [16.0, 1504, 265, 1.42], [16.1, 1508, 264, 1.193], [16.2, 1511, 261, 1.086], [16.3, 1509, 259, 1.056], [16.75, 1505, 259, 1.05], [17.0, 1479, 267, 1.017], [17.1, 1463, 290, 0.986], [17.3, 1450, 302, 0.96]] as number[][]).map(([t, x, y, s]) => [t, x, y, Math.log(s)]);
export const W = 1155, H = 640, TX = W - 42.3, TY = 42, COTE = 13.5;
/** Fenêtre à l'instant t : bords, rayon, échelle du contenu et décalage. */
export const fenetre = (t: number) => {
  if (t < 14.3) { const [g, d, h, b, r] = suit(t, CADRE), [c, dy] = suit(t, CONTENU); return { g, d, h, b, r, c, dy }; }
  const [x, y, l] = suit(t, CAM), c = Math.exp(l), d = x + (W - TX) * c, h = y - TY * c; return { g: d - W * c, d, h, b: h + H * c, r: 12 * Math.min(c, 4), c, dy: 0 };
};

export const Revelation: React.FC = () => {
  const t = useT(), f = fenetre(t), sort2 = suit(t, [[23.85, 0], [24.0, 0.1], [24.1, 0.2], [24.2, 0.4], [24.3, 0.65], [24.4, 0.85], [24.5, 0.95], [24.6, 1]])[0], plein = t > 14.47 && t < 15.36;
  const ouv = pr(t, 11.31, 11.6, (x) => x ** 0.62), nette = 1 - pr(t, 12.7, 12.96, lin), zoom = 1 + 0.012 * Math.max(0, t - 12) * (t < 24 ? 1 : 1);
  /* tache douce, un peu irrégulière : le noir cède la place au papier en plusieurs paliers pour ne jamais montrer de bord */
  const tache = (x: number, y: number, rx: number, ry: number) => `radial-gradient(ellipse ${rx * mix(0.3, 1.5, ouv)}% ${ry * mix(0.3, 1.5, ouv)}% at ${x}% ${y}%,#000 ${mix(18, 58, ouv)}%,rgba(0,0,0,.72) ${mix(42, 74, ouv)}%,rgba(0,0,0,.3) ${mix(68, 87, ouv)}%,transparent 100%)`;
  const taches = [tache(43, 46, 66, 68), tache(20, 60, 44, 54), tache(66, 34, 40, 50)].join(",");
  const fond = (net: number) => <Decor nom="film" flou={(1 - net) * 2} trame={net > 0 ? 1 : 0} zoom={zoom} dy={suit(t, [[11.3, 8], [13, 0], [24, -10]])[0]} />;
  const verre = 1 - suit(t, [[11.42, 0], [11.55, 0.1], [11.7, 0.5], [11.85, 0.72], [12.4, 0.72], [12.5, 0.6], [12.6, 0.26], [12.7, 0]])[0];
  const fl = suit(t, [[16.7, 0], [16.8, 3], [16.9, 7.5], [17.0, 13], [17.2, 22]])[0], of = suit(t, [[16.9, 1], [17.0, 0.9], [17.1, 0.55], [17.2, 0.16], [17.28, 0]])[0];
  return (<AbsoluteFill>
    {ouv > 0 && !plein ? <AbsoluteFill style={{ opacity: 1 - sort2, maskImage: ouv < 1 ? taches : undefined, filter: flou(0) }}>{fond(nette)}</AbsoluteFill> : null}
    <Entre de={11.3} a={17.3}><AbsoluteFill style={{ filter: flou(fl), opacity: of }}>
      <div style={{ position: "absolute", left: f.g, top: f.h, width: f.d - f.g, height: f.b - f.h, borderRadius: Math.min(f.r, (f.b - f.h) / 2), overflow: "hidden", boxShadow: t < 12.5 ? "0 16px 40px rgba(20,35,45,.18)" : "0 30px 80px rgba(10,25,30,.26), 0 6px 18px rgba(10,25,30,.12)", background: verre >= 1 ? "#fff" : undefined }}>
        {verre < 1 ? <><div style={{ position: "absolute", left: -f.g, top: -f.h, width: 1920, height: 1080 }}><Decor nom="film" flou={1.15} zoom={zoom} /></div><div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg,rgba(255,255,255,${verre}),rgba(255,255,255,${verre * 0.92}))`, boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,.22)`, borderRadius: Math.min(f.r, 57) }} /></> : null}
        {t < 12.9 ? <Reflet de={11.98} d={0.62} force={0.4} /> : null}
        {t > 12.52 ? <div style={{ position: "absolute", right: 0, top: f.dy * f.c, width: W, height: H, transform: `scale(${f.c})`, transformOrigin: "100% 0", opacity: pr(t, 12.53, 12.7, lin) }}><Page grand={f.c > 5.5} t={t} /></div> : null}
      </div>
      {t > 14.42 && t < 15.75 ? <AbsoluteFill style={{ background: "radial-gradient(ellipse 62% 66% at 55% 52%,transparent 40%,rgba(40,42,60,.05) 100%)", opacity: pr(t, 14.42, 14.5, lin) * (1 - pr(t, 15.5, 15.75, lin)), clipPath: `inset(${Math.max(0, f.h)}px ${Math.max(0, 1920 - f.d)}px 0 0)` }} /> : null}
      <Marque f={f} />
      <Entre de={15.31} a={17.3}><Panneau /></Entre>
    </AbsoluteFill></Entre>
    <Titre9 />
    <Entre de={13.58} a={14.36}><Pointeur taille={96} cles={[[13.6, 1842, 828], [13.7, 1740, 639], [13.8, 1662, 516], [13.9, 1608, 438], [14.0, 1572, 384], [14.15, 1530, 344], [14.3, 1518, 324], [14.36, 1512, 322]]} /></Entre>
  </AbsoluteFill>);
};
/** Pointeur du zoom et cercle du clic : au-dessus du titre. */
export const PointeurMacro: React.FC = () => { const t = useT(), u = pr(t, 15.22, 15.36), f = fenetre(t), x = f.d - (W - TX) * f.c, y = f.h + TY * f.c; return (<>
  {t > 15.2 && t < 15.56 ? <div style={{ position: "absolute", left: x - 500, top: y - 500 + pr(t, 15.3, 15.5) * 60, width: 1000, height: 1000, borderRadius: 999, border: `${mix(3, 14, pr(t, 15.32, 15.5, lin))}px solid ${alpha("#d8294a", mix(0.9, 0.05, pr(t, 15.3, 15.42, lin)))}`, transform: `scale(${mix(0.62, 1, u)})`, opacity: 1 - pr(t, 15.38, 15.5, lin), boxSizing: "border-box" }} /> : null}
  <Entre de={14.4} a={15.9}><Pointeur de={14.3} a={15.63} clics={[]} cles={[[14.3, 1512, 322], [14.38, 1522, 340], [14.42, 1500, 392], [14.47, 1330, 640], [14.5, 1300, 643], [14.6, 1229, 643], [14.7, 1190, 646], [14.8, 1174, 646], [14.9, 1158, 666], [15.2, 1098, 662], [15.3, 1088, 662], [15.4, 1187, 570], [15.5, 1347, 451], [15.6, 1469, 435], [15.7, 1539, 426], [15.9, 1580, 420]]} tailles={[[14.3, 107], [14.4, 112], [14.5, 200], [15.2, 204], [15.27, 184], [15.34, 190], [15.4, 153], [15.5, 148], [15.6, 120], [15.8, 104]]} /></Entre></>); };

const Titre9: React.FC = () => { const t = useT(); return t > 12.8 && t < 14.8 ? <Phrase txt="Voici votre entreprise, ce matin." x={960} ancre="c" y={138} taille={57} graisse={650} chasse={-0.053} ombre="0 3px 16px rgba(20,40,55,.22)" anim={puis(entre(t, 12.86, { cad: 0.0095, d: 0.34 }), sort(t, 14.27, { cad: 0.002, d: 0.12, dy: 0.5 }))} /> : null; };

/* ---------- Tuile et nom, de la pilule à la barre de la fenêtre ---------- */
type F = ReturnType<typeof fenetre>;
const TUILE = [[10.99, 963, -40, 64], [11.1, 963, 57, 66], [11.2, 960, 252, 70], [11.3, 960, 538, 77], [11.4, 890, 535, 102], [11.5, 826, 538, 98], [11.6, 794, 538, 95], [11.7, 774, 538, 93], [11.8, 768, 538, 92], [12.1, 758, 538, 91], [12.4, 766, 535, 90], [12.5, 912, 490, 66]];
const Marque: React.FC<{ f: F }> = ({ f }) => { const t = useT(), nom = t < 12.62; if (!nom) return null;
  const c = pr(t, 12.44, 12.6, lin), [x0, y0, s0] = suit(t, TUILE), x = mix(x0, f.d - (W - TX) * f.c, c), y = mix(y0, f.h + (TY + f.dy) * f.c, c), s = mix(s0, COTE * f.c, c), xn = 832 + suit(t, [[11.5, 24], [11.8, 6], [12.1, 0], [12.35, 2], [12.5, -22]])[0], ico = suit(t, [[11.3, 880, 538, 38], [11.4, 973, 496, 40], [11.5, 1069, 538, 48], [11.7, 1139, 540, 50], [12.1, 1162, 540, 52], [12.4, 1162, 538, 52], [12.5, 1122, 494, 40]]), part = pr(t, 12.4, 12.54, lin);
  return (<>
    {t > 11.46 ? <Phrase txt="Omega" x={xn} y={541 - part * 48} taille={84} graisse={600} chasse={-0.045} ombre="0 2px 10px rgba(20,40,55,.18)" anim={(i) => { const u = pr(t, 11.54 + i * 0.045, 11.78 + i * 0.045); return { o: u * (1 - pr(t, 12.39 + i * 0.025, 12.46 + i * 0.025, lin)), flou: (1 - u) * 0.12 + part * 0.06, x: (1 - u) * 0.14 }; }} /> : null}
    <div style={{ position: "absolute", left: ico[0] - ico[2] / 2, top: ico[1] - ico[2] / 2, opacity: mix(1, 0.86, pr(t, 11.6, 11.8)) * (1 - part), color: t < 11.5 ? "#6d6d72" : "#fff", mixBlendMode: "normal" }}><AppWindow size={ico[2]} strokeWidth={2} color={`rgb(${[109, 109, 114].map((v) => Math.round(mix(v, 255, pr(t, 11.55, 11.75, lin)))).join(",")})`} /></div>
    <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2 }}><Tuile taille={s} /></div></>); };
/** La tuile qui tombe du haut, avant l'atterrissage. */
export const Chute: React.FC = () => { const t = useT(), [x, y, s] = suit(t, TUILE), v = vitesse(t, TUILE); return t < 11.3 ? <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2, filter: flouV(Math.min(26, Math.abs(v[1]) * 0.2)) }}>{t > 11.27 ? <Tuile taille={s} eclat={0.2} /> : <div style={{ width: s, height: s, borderRadius: s * 0.225, background: "linear-gradient(180deg,#ff5530,#ff2c06 34%,#f42300)" }} />}</div> : null; };

/* ---------- La fenêtre : barre, page d'accueil du matin ---------- */
const P: React.CSSProperties = { position: "absolute", whiteSpace: "nowrap", fontFamily: GEIST };
const CHIF: [string, number, string][] = [["Ventes du mois", 128400, "42 factures"], ["À encaisser", 39293, "14 factures"], ["À payer", 14870, "9 factures reçues"], ["En banque", 54210, "aujourd’hui"]];
const mille = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, " ");
const VENTES: [string, number, number][] = [["Juin", 64, 39], ["Juil.", 69, 42], ["Août", 47, 27], ["Sept.", 75, 46], ["Oct.", 81, 49], ["Nov.", 86, 51]];
const Page: React.FC<{ grand: boolean; t: number }> = ({ grand, t }) => {
  const appui = pr(t, 15.2, 15.28, lin), survol = pr(t, 14.86, 15.04, lin), rose = pr(t, 15.21, 15.27, lin), hov = COTE * 1.62 * mix(0.9, 1, survol), vis = t > 12.56 && t < 15.315, retour = t > 15.55;
  return (<div style={{ position: "absolute", inset: 0, background: "#fdfcfa" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 28, background: "#dfe0e6" }}>
      {!grand ? <>{["#ff5f57", "#febc2e", "#28c840"].map((c, i) => <div key={c} style={{ position: "absolute", left: 11 + i * 12, top: 10, width: 7.5, height: 7.5, borderRadius: 9, background: c }} />)}
        <div style={{ position: "absolute", left: 54, top: 5, width: 136, height: 23, borderRadius: "8px 8px 0 0", background: "#fff", display: "flex", alignItems: "center", gap: 6, paddingLeft: 10, boxSizing: "border-box", fontFamily: GEIST, fontSize: 10, fontWeight: 500 }}><Tuile taille={11} eclat={0} />Omega · Gestion</div></> : null}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 28, height: 28, background: "#fff", boxShadow: "inset 0 -0.3px 0 #d6d7e1" }}>
      <div style={{ position: "absolute", left: 54, width: TX - 18.8 - 54, top: 3.35, height: 21.3, borderRadius: 20, background: "linear-gradient(90deg,#e9eaee,#f0f1f3)", transform: grand ? undefined : "scaleY(.9)" }} />
      {!grand ? <div style={{ ...P, left: 70, top: 7, fontSize: 10, color: "#7c7d85", display: "flex", gap: 6, alignItems: "center" }}><Search size={10} />Rechercher un client, une pièce…</div> : null}
      <div style={{ position: "absolute", left: TX - 29.2 - 4.6, top: 14 - 4.6, color: "#606168", transform: grand ? undefined : "scale(.8)" }}><Moon size={9.2} strokeWidth={2.2} style={{ display: "block" }} /></div>
      <svg width="4" height="16" style={{ position: "absolute", left: TX + 26 - 2, top: 6 }}>{[-1, 0, 1].map((k) => <circle key={k} cx="2" cy={8 + k * 3.57} r="0.56" fill="#5f6068" />)}</svg>
      {survol > 0 && t < 15.5 ? <div style={{ position: "absolute", left: TX - hov / 2, top: 14 - hov / 2, width: hov, height: hov, borderRadius: hov * 0.27, background: rose > 0 ? `rgba(255,228,226,${1})` : "#ebebee", boxShadow: rose > 0 ? `inset 0 0 0 ${0.75 * rose}px #f5958d` : undefined, opacity: survol * (1 - pr(t, 15.3, 15.4, lin)) }} /> : null}
      {vis || retour ? <div style={{ position: "absolute", left: TX - COTE / 2, top: 14 - COTE / 2, transform: `scale(${mix(1, 0.81, appui)})` }}>{retour || (t > 13.3 && t < 14.4) ? <div style={{ position: "absolute", inset: -2.4, borderRadius: 5.5, background: "#ffd9d5", boxShadow: "inset 0 0 0 .9px #f5958d", opacity: retour ? pr(t, 15.6, 15.8) : 0.8 * Math.max(0, Math.sin((t - 13.3) * 5.4)) }} /> : null}
        <div style={{ width: COTE, height: COTE, transform: "translateZ(0)", position: "relative" }}><GrandeTuile t={t} /></div>
        {t < 15.3 ? <div style={{ position: "absolute", right: -3.1, top: -3.1, width: 9, height: 6.8, opacity: pr(t, 13.9, 14.1), transform: `scale(${pr(t, 13.9, 14.2)})` }}><div style={{ width: 180, height: 136, transform: "scale(.05)", transformOrigin: "0 0", borderRadius: 80, background: "#111113", color: "#fff", boxShadow: "0 0 0 14px #fff", fontFamily: GEIST, fontWeight: 600, fontSize: 88, lineHeight: "134px", textAlign: "center", letterSpacing: "-.03em" }}>29</div></div> : null}</div> : null}
    </div>
    {grand ? null : <Accueil t={t} />}
  </div>); };
const GrandeTuile: React.FC<{ t: number }> = ({ t }) => { const d = suit(t, [[14.5, 0.0, 0.0], [14.75, 0.55, 0.3], [15.0, 0.5, 0.35], [15.2, 0, 0], [15.3, 0, 0]]); return (<div style={{ position: "absolute", inset: 0, borderRadius: COTE * 0.225, overflow: "hidden", background: "linear-gradient(180deg,#ff5530 0%,#ff2c06 34%,#f42300 100%)", boxShadow: "0 .5px 1.4px rgba(255,60,20,.32)" }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: "17%", top: "17%", width: "66%", height: "66%", transform: `translate(${d[0]}px,${d[1]}px)` }} />{t > 14.6 && t < 15.3 ? <Reflet de={14.78} d={0.42} force={0.38} /> : null}</div>); };
const Accueil: React.FC<{ t: number }> = ({ t }) => { const v = fenetreVitesse(t); return (<div style={{ position: "absolute", left: 0, right: 0, top: 56, bottom: 0, overflow: "hidden", fontFamily: GEIST, color: "#111113" }}>
  {/* la lumière du matin, comme sur la page de la référence */}
  <div style={{ position: "absolute", left: -80, right: -80, top: 150, bottom: -60, filter: "blur(26px)" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(120,150,250,0) 0,rgba(112,140,250,.85) 26%,#6b8af6 40%,#7f93f5 56%,#ef84d3 72%,#ee6fb6 86%,#f04c78 100%)" }} />
    <div style={{ position: "absolute", left: "30%", width: "40%", top: -60, height: 230, borderRadius: 999, background: "#fdfcfa" }} /><div style={{ position: "absolute", left: "38%", width: "24%", top: 250, height: 130, borderRadius: 999, background: "#7f97f8" }} /></div>
  <div style={{ position: "absolute", inset: 0, filter: flou(v * 0.75) }}>
    <div style={{ ...P, left: 126, top: 20, display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 18, letterSpacing: "-.04em" }}><Tuile taille={19} eclat={0} />Omega</div>
    {["Ventes", "Achats", "Stock", "Banque", "Comptabilité"].map((m, i) => <div key={m} style={{ ...P, left: [262, 330, 398, 456, 526][i], top: 24, fontSize: 12.5, fontWeight: 500, color: "#3c3c42", display: "flex", alignItems: "center", gap: 3 }}>{m}{i < 2 ? <ChevronDown size={10} /> : null}</div>)}
    <div style={{ ...P, right: 278, top: 18, height: 26, lineHeight: "26px", padding: "0 10px", borderRadius: 7, background: "#fff", boxShadow: "inset 0 0 0 1px #e6e5e2", fontSize: 12.5, fontWeight: 500 }}>Novembre</div>
    <div style={{ ...P, right: 142, top: 18, height: 26, padding: "0 11px", borderRadius: 7, background: "#121214", color: "#fff", fontSize: 12.5, fontWeight: 500, display: "flex", alignItems: "center", gap: 5 }}><Plus size={12} />Nouveau devis</div>
    <div style={{ ...P, left: 0, right: 0, textAlign: "center", top: 100, fontSize: 40, fontWeight: 600, letterSpacing: "-.045em" }}>Bonjour.</div>
    <div style={{ ...P, left: 0, right: 0, textAlign: "center", top: 150, fontSize: 14.5, color: "#66666d" }}>Voici où en est votre entreprise, dans vos deux dépôts.</div>
    {CHIF.map(([l, n, s], i) => { const u = pr(t, 13.0 + i * 0.05, 13.7 + i * 0.05, E.arrivee); return <div key={l} style={{ position: "absolute", left: 126 + i * 230, top: 196, width: 213, height: 104, borderRadius: 15, background: "rgba(255,255,255,.96)", boxShadow: "0 8px 26px rgba(40,50,110,.13)" }}><div style={{ ...P, left: 17, top: 14, fontSize: 13.5, color: "#66666d", fontWeight: 500 }}>{l}</div><div style={{ ...P, left: 17, top: 34, fontSize: 28, fontWeight: 600, letterSpacing: "-.045em" }}>{mille(n * u)} €</div><div style={{ ...P, left: 17, top: 74, fontSize: 12.5, color: "#8a8a91" }}>{s}</div></div>; })}
    <div style={{ position: "absolute", left: 126, top: 318, width: 558, height: 246, borderRadius: 15, background: "rgba(255,255,255,.96)", boxShadow: "0 8px 26px rgba(40,50,110,.13)" }}><div style={{ ...P, left: 17, top: 14, fontSize: 15, fontWeight: 600, letterSpacing: "-.03em" }}>Ventes et achats</div><div style={{ ...P, right: 17, top: 16, fontSize: 12, color: "#8a8a91" }}>6 derniers mois</div>
      {VENTES.map(([m, a, b], i) => { const u = pr(t, 13.0 + i * 0.04, 13.6 + i * 0.04); return <React.Fragment key={m}><div style={{ position: "absolute", left: 34 + i * 88, bottom: 36, width: 26, height: a * 1.75 * u, borderRadius: "5px 5px 0 0", background: i === 5 ? "#ee3d33" : "#f3a49d" }} /><div style={{ position: "absolute", left: 63 + i * 88, bottom: 36, width: 26, height: b * 1.75 * u, borderRadius: "5px 5px 0 0", background: "#e3e4ea" }} /><div style={{ ...P, left: 34 + i * 88, width: 55, textAlign: "center", bottom: 12, fontSize: 12, color: "#8a8a91" }}>{m}</div></React.Fragment>; })}</div>
    <div style={{ position: "absolute", left: 702, top: 318, width: 327, height: 246, borderRadius: 15, background: "rgba(255,255,255,.96)", boxShadow: "0 8px 26px rgba(40,50,110,.13)" }}><div style={{ ...P, left: 17, top: 14, fontSize: 15, fontWeight: 600, letterSpacing: "-.03em" }}>À faire aujourd’hui</div>{["3 devis à envoyer", "2 commandes à recevoir", "1 article à commander", "3 lignes à rapprocher", "29 éléments à valider"].map((l, i) => <div key={l} style={{ position: "absolute", left: 17, right: 17, top: 46 + i * 38, height: 38, borderTop: "1px solid #eeedf0", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13.5, fontWeight: i === 4 ? 600 : 400 }}>{l}<div style={{ width: 8, height: 8, borderRadius: 8, background: i === 4 ? "#ee3d33" : "#d9dae0" }} /></div>)}</div>
  </div></div>); };
const fenetreVitesse = (t: number) => { const a = fenetre(t - 1 / 60), b = fenetre(t + 1 / 60); return (t > 12.5 && t < 14.2) || (t > 15.5 && t < 16.5) ? Math.min(8, Math.abs((b.d - b.g - (a.d - a.g)) * 0.022)) / Math.max(1, b.c) : 0; };

/* ---------- Le panneau « travail de la nuit » (275 × 597) ---------- */
const PANNEAU = [[15.28, 862, 1134, 434, 706], [15.33, 880, 1150, 420, 706], [15.4, 944, 1226, 394, 801], [15.5, 1053, 1357, 333, 897], [15.6, 1123, 1430, 298, 932], [15.7, 1171, 1475, 279, 929], [15.8, 1207, 1503, 277, 916], [15.9, 1239, 1524, 280, 902], [16.0, 1260, 1536, 286, 890], [16.1, 1270, 1545, 286, 884], [16.4, 1265, 1540, 285, 882], [16.75, 1264, 1539, 285, 882], [17.0, 1248, 1514, 290, 865], [17.1, 1246, 1499, 292, 850], [17.3, 1240, 1486, 300, 836]];
/** Place de la petite carte des ventes dans le panneau (repère 275 × 597). */
export const PETITE = { x: 8, y: 116, w: 259, h: 169 };
export const panneau = (t: number) => { const [g, d, h, b] = suit(t, PANNEAU); return { g, d, h, b, k: (d - g) / 275 }; };
const LIGNES: [React.FC<{ size: number }>, number, string][] = [[FileText, 12, "factures lues"], [Users, 8, "messages rédigés"], [Send, 6, "relances écrites"], [MessageSquare, 3, "réponses rédigées"]];
export const MONTE = (t: number) => 128400 * pr(t, 15.62, 16.28, (x) => 1 - (1 - x) ** 2.4);
const Panneau: React.FC = () => { const t = useT(), p = panneau(t), k = p.k, h = (p.b - p.h) / k, rouge = suit(t, [[15.42, 1], [15.5, 0.47], [15.6, 0.21], [15.7, 0]])[0], or = 1 - pr(t, 15.56, 15.7, lin), r = suit(t, [[15.3, 60], [15.4, 42], [15.5, 30], [15.7, 18]])[0], sig = (p.d - p.g) * suit(t, [[15.31, 0.64], [15.4, 0.56], [15.5, 0.4], [15.6, 0.26]])[0], v = Math.min(8, Math.abs(vitesse(t, PANNEAU)[0]) * 0.05);
  return (<div style={{ position: "absolute", left: p.g, top: p.h, width: p.d - p.g, height: p.b - p.h, borderRadius: r, overflow: "hidden", background: "#050406", boxShadow: "0 24px 60px rgba(20,10,20,.34), 0 4px 14px rgba(20,10,20,.2)", filter: flouH(v) }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 275, height: Math.max(597, h), transform: `scale(${k})`, transformOrigin: "0 0", fontFamily: CARTE }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 116, background: "radial-gradient(circle at 88% 58%,rgba(255,40,50,.75),rgba(200,10,30,.34) 22%,rgba(60,0,10,.16) 44%,transparent 64%),#060507" }}>
        <Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: 13, top: 10, width: 17, height: 17 }} /><div style={{ ...P, left: 36, top: 9, color: "#fff", fontSize: 14, fontWeight: 600, letterSpacing: "-.03em" }}>Omega</div><X size={11} color="#a7a4ab" style={{ position: "absolute", right: 14, top: 13 }} />
        <div style={{ position: "absolute", left: 13, top: 48, color: "#fff", fontSize: 15, fontWeight: 600 }}>Cette nuit</div><div style={{ position: "absolute", left: 13, top: 69, color: "#b9b5bd", fontSize: 11.5 }}>De 22 h à 6 h, sans personne.</div>
        <div style={{ position: "absolute", right: 24, top: 45, transform: "rotate(9deg)", boxShadow: "0 0 22px 5px rgba(255,50,50,.55), inset 0 0 0 1px #ff8a80", borderRadius: 11, background: "#16080b", width: 45, height: 45, display: "grid", placeItems: "center" }}><Moon size={23} color="#ff6157" strokeWidth={2.1} /></div></div>
      <div style={{ position: "absolute", left: 3, right: 3, top: 112, bottom: 36, background: "#f1f1f4", borderRadius: 7 }} />
      <div style={{ position: "absolute", left: PETITE.x, top: PETITE.y, width: PETITE.w, height: PETITE.h, borderRadius: 7, overflow: "hidden", background: "#fff", opacity: t < 16.76 ? 1 : 0 }}><div style={{ transform: `scale(${PETITE.w / VW})`, transformOrigin: "0 0" }}><CarteVentes v={MONTE} fin={pr(t, 15.78, 16.24, E.doux)} /></div></div>
      <div style={{ position: "absolute", left: PETITE.x, top: 293, width: PETITE.w, height: 260, borderRadius: 7, background: "#fff" }}><div style={{ position: "absolute", left: 13, top: 11, fontSize: 15.5, fontWeight: 600, color: "#17171a" }}>Le travail de la nuit</div>
        {LIGNES.map(([I, n, l], i) => <div key={l} style={{ position: "absolute", left: 13, right: 13, top: 44 + i * 40, height: 40, borderTop: "1px solid #eeeef1", display: "flex", alignItems: "center", gap: 9, fontSize: 14, color: "#2a2a2f", whiteSpace: "nowrap" }}><div style={{ width: 25, height: 25, borderRadius: 7, background: "#fdecee", color: "#d5243f", display: "grid", placeItems: "center" }}><I size={14} /></div><span style={{ flex: 1 }}>{l.charAt(0).toUpperCase() + l.slice(1)}</span><Roule v={(q) => n * pr(q, 15.75 + i * 0.05, 16.3 + i * 0.05)} n={String(n).length} taille={15.5} police={CARTE} graisse={600} couleur="#c81e3e" /></div>)}
        <div style={{ position: "absolute", left: 13, right: 13, top: 212, height: 35, borderRadius: 9, background: "#121214", color: "#fff", fontSize: 13.5, fontWeight: 600, display: "grid", placeItems: "center" }}>29 éléments à valider</div></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 33, background: "#060507", display: "flex", alignItems: "center", justifyContent: "space-around", color: "#a5a2a9", padding: "0 8px" }}><div style={{ width: 36, height: 23, borderRadius: 7, background: "rgba(255,45,60,.28)", boxShadow: "inset 0 0 0 1px rgba(255,80,90,.5)", display: "grid", placeItems: "center", color: "#ff8d8d" }}><House size={13} /></div><BarChart3 size={13} /><MessageSquare size={13} /><Settings size={13} /></div>
    </div>
    {or > 0 ? <div style={{ position: "absolute", inset: 0, opacity: or, background: `linear-gradient(180deg,#ff4a22 0,#ff2a04 ${Math.min(14, rouge * 30)}%,#fb2600 ${rouge * 100 - 3}%,rgba(255,60,30,${rouge >= 1 ? 1 : 0}) ${rouge * 100 + 1}%)`, }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: (p.d - p.g) / 2 - sig / 2, top: suit(t, [[15.31, 48], [15.4, 74], [15.5, 30], [15.6, 14]])[0], width: sig, height: sig }} /></div> : null}
  </div>); };
export { borne, mesure };
