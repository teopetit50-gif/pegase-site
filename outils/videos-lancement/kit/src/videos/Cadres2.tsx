import { ArrowUp, Check, LucideIcon, Moon, Search, Sun } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { borne, Boule, courbe, decale, doux, Forme, N, OUTFIT, Peinture, pli, Titre } from "../kit/Plis";
import { Accueil, AFaire, AFFICHES, Barre, CarteDevis, CarteFacture, Courbe, COMPTES, Curseur, Eparses, FenetreDevis, FenetrePieces, K, MenuNouveau, Tableau, Telephone, Toile, txt } from "../kit/Ensemble";
import { AvecCharte, Plan } from "../kit/theme";

/**
 * FILM 2, « TOUT AU MÊME ENDROIT » : on suit un devis, de l'éparpillement au tableau de bord. Une image posée par plan.
 * Holo reste la colonne : ordre, rythme, lumière. Cinq plans viennent d'ailleurs (lovable, notion, northline). Le modèle et son instant sont écrits devant chaque plan.
 * La couleur n'est pas celle de Holo : un seul bleu, du noir, deux gris (demande de Teo, 22/12).
 * Changé partout : les mots, les données (publiées, devis D-0312 de Lemaire SAS), les objets.
 */
const T = 80;
const img = (n: string) => staticFile(`volumes/${n}.webp`);
const Objet: React.FC<{ n: string; x: number; y: number; t: number; r?: number; flou?: number; o?: number }> = ({ n, x, y, t, r = 0, flou = 0, o = 1 }) => <Img src={img(n)} style={{ position: "absolute", left: x - t / 2, top: y - t / 2, width: t, height: t, opacity: o, transform: `rotate(${r}deg)`, filter: `${n.startsWith("symbole") ? "grayscale(1) " : ""}${flou ? `blur(${flou}px) ` : ""}brightness(1.16) drop-shadow(0 ${t * 0.05}px ${t * 0.07}px rgba(20,40,90,.22))` }} />;
const Carre: React.FC<{ x: number; y: number; w: number; h?: number; r?: number; ombre?: boolean; children: React.ReactNode; k?: number }> = ({ x, y, w, h = w, r = 38, ombre, children, k = 1 }) => <div style={{ position: "absolute", left: x, top: y, width: w / k, height: h / k, borderRadius: r / k, overflow: "hidden", transform: `scale(${k})`, transformOrigin: "0 0", boxShadow: ombre ? "0 24px 60px rgba(20,40,90,.14)" : undefined }}>{children}</div>;
const Blanc: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#fff" }}>{children}</AbsoluteFill>;
const police = (c: CanvasRenderingContext2D, t: number, g = 600, chasse = -0.02) => { c.font = `${g} ${t}px Outfit`; c.letterSpacing = `${chasse * t}px`; c.textAlign = "center"; c.textBaseline = "alphabetic"; };

/** L'éclat plissé : une tache de lumière derrière la phrase. Bords de plis, décalages et chute de la lumière mesurés à 1,05 s. */
const CHUTE: [number, number][] = [[0, 0.98], [0.2, 0.95], [0.38, 0.88], [0.6, 0.74], [0.82, 0.55], [0.92, 0.44], [1.02, 0.29], [1.14, 0.12], [1.28, 0]];
const eclat = (x: number, y: number) => { const q = pli(x, 245, 1, 853), X = Math.abs(x - 967) / 660, Y = Math.abs(y - 540 - [0, 0, -12, -5, 42, 88, 60][borne(q.k + 3, 0, 6)] - decale(q, 58)) / 385; return courbe(CHUTE, Math.pow(X ** 2.2 + Y ** 2.2, 1 / 2.2)); };
/** La pastille de lumière du plan 3 et ses plis. */
const goutte = (w: number, h: number) => (x: number, y: number) => { const q = pli(x, 216, 1, w / 2 + 108), X = Math.abs(x - w / 2) / (w * 0.6), Y = Math.abs(y - h / 2 - (q.k % 2 ? 26 : -20) + decale(q, 74)) / (h * 0.94); return courbe(CHUTE, Math.pow(X ** 2.6 + Y ** 2, 1 / 2.2)) * 1.02; };

// d'après holo 0,55 s
/* « You » géant, rempli de lumière */
const Un = () => (<Blanc><Forme dessine={(c) => { police(c, 640); c.fillText("Vous", 960, 765); }} f={(x, y) => 0.8 + 0.3 * Math.sin(x / 175 - y / 330 + 1.9) + 0.2 * Math.sin(y / 105 + x / 420 + 2.2) - 0.75 * doux(1250, 1640, x) * doux(430, 700, y)} bord={(x, y) => 0.5 + 0.1 * Math.sin(x / 150 + y / 90)} fonte={(x, y) => 0.9 * doux(1430, 1620, x) + 0.9 * (1 - doux(300, 470, x)) * (1 - doux(300, 520, y))} flou={19} /></Blanc>);
// d'après holo 1,05 s
/* « You built », blanc sur l'éclat plissé */
const Deux = () => (<Blanc><Peinture w={1920} h={1080} f={eclat} /><Titre m={["Vous vendez."]} couleur="#fff" graisse={600} /></Blanc>);
// d'après holo 1,95 s
/* « something » dans la pastille */
const Trois = () => (<Blanc><div style={{ position: "absolute", left: 420, top: 405, width: 1080, height: 270, borderRadius: 140, overflow: "hidden" }}><Peinture w={1080} h={270} f={goutte(1080, 270)} ry={0.5} /></div><Titre m={["Vous achetez."]} couleur="#fff" graisse={600} /></Blanc>);
// d'après holo 3,4 s
/* « A business », le téléphone et les tuiles sur le grand dégradé plissé */
const mur = (x: number, y: number) => { const q = pli(x, 250, 1.35), X = (q.x - 960) / 960, d = y / 1080; return 1.03 - 1.08 * doux(0.02, 0.98, d - 0.17 * X * X + 0.085 + decale(q, 0.045)); };
const Quatre = () => (<Blanc><Peinture w={1920} h={1080} f={mur} /><Titre m={["Votre entreprise avance."]} y={92} couleur="#fff" graisse={600} />
  <Objet n="tuile-warehouse" x={650} y={330} t={150} flou={1.5} /><Objet n="tuile-receipt-text" x={1290} y={345} t={140} flou={1.5} r={8} />
  <div style={{ position: "absolute", inset: 0, perspective: 1500, perspectiveOrigin: "50% 30%" }}><Telephone transform="translate(702px,236px) rotateX(24deg) scale(1.06)" ombre="0 60px 120px rgba(20,40,90,.5)"><Accueil /></Telephone></div>
  <Objet n="tuile-package" x={395} y={520} t={236} /><Objet n="tuile-truck" x={1500} y={530} t={226} /><Objet n="tuile-shopping-cart" x={572} y={800} t={264} r={-6} /><Objet n="tuile-store" x={1362} y={770} t={206} r={4} /><Objet n="tuile-clipboard-check" x={1622} y={850} t={250} />
  <Objet n="symbole-chute" x={235} y={880} t={430} flou={5} /><Objet n="symbole-envol" x={1812} y={300} t={250} flou={4} /></Blanc>);
// d'après lovable 7,25 s, à la place de holo 5,9 s (les images éparses autour de la phrase)
/* Huit cartes qui ne se parlent pas ; ce sont elles qui se rangent au plan 21 */
const Cinq = () => (<Blanc><Eparses /><Titre m={["Tout est dispersé."]} x={684} y={494} taille={76} /></Blanc>);
// d'après holo 7,6 s
/* « Now » géant, orangé en haut, blanc en bas */
const Six = () => (<Blanc><Forme dessine={(c) => { police(c, 560); c.fillText("Un seul", 960, 735); }} f={(x, y) => 1.1 - 1.25 * doux(0.28, 1.02, (y - 330) / 420 + 0.1 * Math.sin(x / 130)) + 0.06 * Math.sin(x / 70)} fonte={(x, y) => 0.95 * doux(1500, 1700, x) * doux(380, 700, y)} flou={19} bord={(x, y) => 0.44 + 0.16 * (1 - doux(330, 560, y)) + 0.05 * Math.sin(x / 90)} /></Blanc>);
// d'après holo 9,4 s
/* la boule et les villes : ici, le même endroit et tout ce qui s'y trouve */
const Sept = () => { const l: [string, string, number, number, number, number][] = [["Ventes", "", 838, 425, 34, 1], ["Relances", "6", 1452, 540, 32, 1], ["Devis", "", 486, 205, 25, 0.95], ["Achats", "", 1300, 172, 25, 0.9], ["Clients", "", 326, 484, 28, 0.95], ["Stock", "", 1000, 222, 23, 0.9], ["Livraisons", "", 1500, 186, 27, 0.85], ["Banque", "", 488, 566, 22, 0.8], ["Factures", "14", 762, 572, 24, 0.95], ["Comptabilité", "", 1560, 712, 26, 0.9], ["Documents", "", 640, 890, 23, 0.8], ["TVA", "", 1010, 906, 24, 0.9], ["Planning", "", 1276, 938, 23, 0.8], ["Fournisseurs", "", 1370, 768, 21, 0.75]];
  return (<Blanc><Boule cx={960} cy={540} r={388} tour={0.35} />{l.map(([n, v, x, y, t, o]) => <span key={n} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: t * 0.36, background: "rgba(105,113,128,.44)", color: "#fff", borderRadius: 40, padding: `${t * 0.36}px ${t * 0.62}px ${t * 0.42}px ${v ? t * 0.36 : t * 0.62}px`, fontFamily: OUTFIT, fontSize: t, fontWeight: 500, whiteSpace: "nowrap", opacity: o, lineHeight: 1 }}>{v ? <span style={{ background: "#fff", color: N.encre, borderRadius: 30, minWidth: t * 1.28, height: t * 1.28, display: "grid", placeItems: "center", fontSize: t * 0.86, fontWeight: 600 }}>{v}</span> : null}{n}</span>)}</Blanc>); };
// d'après holo 11,2 s
/* le nom, seul, petit, au centre */
const Marque: React.FC<{ t?: number }> = ({ t = 104 }) => <div style={{ display: "flex", alignItems: "center", gap: t * 0.2, fontFamily: OUTFIT, fontWeight: 600, fontSize: t, letterSpacing: "-0.045em", color: N.encre, lineHeight: 1 }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: t * 0.98, height: t * 0.98 }} />Omega</div>;
const Huit = () => (<Blanc><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}><Marque /></div></Blanc>);
// d'après holo 12,6 s
/* la recherche tapée, en très gros plan, dans la lumière */
const bain = (x: number, y: number) => { const q = pli(x, 122.5, 1.06), X = (q.x - 700) / 1420, Y = (y - 560) / 980; return 0.92 - 0.72 * doux(0.2, 1.05, Math.sqrt(X * X + Y * Y) + 0.1 * Math.sin(y / 250 + 1.2) * doux(200, 1500, x) - 0.05 * Math.cos(x / 300)); };
const Neuf = () => (<AbsoluteFill><Peinture w={1920} h={1080} f={bain} /><div style={{ position: "absolute", left: 366, top: 296, width: 1900, height: 488, borderRadius: 250, border: "2.5px solid rgba(255,255,255,.5)", background: "linear-gradient(90deg,rgba(255,255,255,.1),rgba(255,255,255,.2))" }} /><Search size={128} strokeWidth={1.9} color="#fff" style={{ position: "absolute", left: 512, top: 476 }} /><div style={{ position: "absolute", left: 706, top: 432, fontFamily: OUTFIT, fontWeight: 400, fontSize: 184, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1.18, whiteSpace: "nowrap", display: "flex", alignItems: "center" }}>Lemaire<span style={{ width: 7, height: 196, background: "#fff", marginLeft: 14 }} /></div></AbsoluteFill>);
// d'après holo 14,4 s
/* la mascotte et le champ : ici le symbole en volume et le devis trouvé */
const Dix = () => (<Blanc><Peinture w={1920} h={1080} f={(x, y) => { const s = 0.5 + 0.5 * Math.cos((y - 200) / 62.5), X = (x - 960) / (800 + 210 * s * s), Y = (y - 540) / 830; return 0.95 - 0.97 * doux(0.2, 1.02, Math.sqrt(X * X + Y * Y)); }} rx={0.5} ry={0.5} /><Objet n="symbole-envol" x={960} y={545} t={1230} />
  <div style={{ position: "absolute", left: 560, top: 476, width: 800, height: 136, borderRadius: 80, background: "rgba(255,255,255,.34)", backdropFilter: "blur(26px)", border: "2px solid rgba(255,255,255,.75)", boxShadow: "0 30px 70px rgba(20,40,90,.22)" }} /><div style={{ position: "absolute", left: 612, top: 476, height: 136, display: "flex", alignItems: "center", fontFamily: OUTFIT, fontSize: 50, fontWeight: 500, letterSpacing: "-0.025em", color: N.encre, whiteSpace: "nowrap" }}>Devis D-0312, accepté</div><div style={{ position: "absolute", left: 1244, top: 494, width: 100, height: 100, borderRadius: 60, background: "linear-gradient(170deg,#6ea9f3,#3672e2)", display: "grid", placeItems: "center" }}><ArrowUp size={52} color="#fff" strokeWidth={2.4} /></div></Blanc>);

// d'après holo 16,0 s et 19,0 s
/* la liste à gauche, un mot actif avec sa pastille ; à droite, la plaque de lumière et l'écran */
const Point: React.FC<{ t?: number }> = ({ t = 58 }) => <span style={{ width: t, height: t, borderRadius: t, background: "radial-gradient(circle at 42% 40%,#3672e2 0%,#5f9cf0 52%,#a9ccf8 100%)", filter: "blur(1.2px)", flex: "none" }} />;
const Liste: React.FC<{ actif: number }> = ({ actif }) => <div style={{ position: "absolute", left: 200, top: 540 - 4 * 62, fontFamily: OUTFIT, fontWeight: 400, fontSize: 84, letterSpacing: "-0.035em", lineHeight: "124px", color: "#c8c6cb", whiteSpace: "nowrap" }}>{["Ventes", "Achats", "Stock", "Comptabilité"].map((m, i) => <div key={m} style={{ display: "flex", alignItems: "center", gap: 26, color: i === actif ? N.encre : undefined, fontWeight: i === actif ? 500 : 400 }}>{i === actif ? <Point t={50} /> : null}{m}</div>)}</div>;
const plaque = (sens: number) => (x: number, y: number) => { const w = 880, h = 940, r = 110, dx = Math.max(r - x, x - w + r, 0), dy = Math.max(r - y, y - h + r, 0), bord = Math.min(x, w - x, y, h - y, r - Math.hypot(dx, dy)), v = sens ? doux(-0.22, 0.82, (0.68 * x) / w + (0.42 * y) / h) : doux(0.12, 1, y / h); return borne((v * 1.05 + 0.1 * Math.sin(x / 190 + y / 260)) * (0.42 + 0.58 * doux(0, 120, bord)) * (sens ? 1 : doux(-0.1, 0.5, y / h))); };
const Cadre: React.FC<{ sens: number; children: React.ReactNode }> = ({ sens, children }) => <div style={{ position: "absolute", left: 960, top: 70, width: 880, height: 940, borderRadius: 110, overflow: "hidden" }}><Peinture w={880} h={940} f={plaque(sens)} rx={0.5} ry={0.5} />{children}</div>;
const Onze = () => (<Blanc><Liste actif={0} /><Cadre sens={0}><div style={{ position: "absolute", left: 84, right: 84, top: 78, bottom: 78, borderRadius: 58, background: "rgba(255,255,255,.3)", border: "1.5px solid rgba(255,255,255,.65)" }} /><div style={{ position: "absolute", left: 104, right: 104, top: 98, bottom: 98, borderRadius: 42, background: "#fff", boxShadow: "0 20px 50px rgba(20,40,90,.12)" }} /><CarteDevis x={104} y={98} k={0.921} plus nu /></Cadre></Blanc>);
// d'après notion 12,4 s : à gauche on accepte, à droite la liste attend
const fond = (x: number, y: number) => { const q = pli(x, 245, 1.1); return 0.62 * doux(0.15, 1.5, 1.42 - Math.hypot((q.x - 180) / 1500, (y - 1120) / 980)) * (0.94 + 0.06 * Math.cos(q.u * 6)); };
const Douze = () => (<Blanc><Peinture w={1920} h={1080} f={fond} /><FenetreDevis x={283} y={190} /><FenetrePieces x={1404} /></Blanc>);
// d'après notion 14,6 s : la liste passe devant, la facture vient de s'y écrire
const Treize = () => (<Blanc><Peinture w={1920} h={1080} f={fond} /><FenetreDevis x={158} y={190} /><FenetrePieces x={528} neuf /></Blanc>);
const Quatorze = () => (<Blanc><Liste actif={3} /><Cadre sens={1}><div style={{ position: "absolute", left: 62, right: 62, top: 92, bottom: 92, borderRadius: 52, background: "rgba(255,255,255,.26)", border: "1.5px solid rgba(255,255,255,.55)" }} /><div style={{ position: "absolute", left: 80, right: 80, top: 110, display: "flex", flexDirection: "column", gap: 13 }}>{COMPTES.map(([n, q, f], i) => <div key={n} style={{ ...txt, height: 133, borderRadius: 32, background: "#fff", display: "flex", alignItems: "center", gap: 24, padding: "0 32px 0 20px" }}><span style={{ width: 122, height: 94, borderRadius: 24, background: i ? "#f1f2f5" : K.pale, color: i ? N.encre : K.bleu, display: "grid", placeItems: "center", flex: "none", fontSize: 26, fontWeight: 700 }}>{n}</span><span style={{ flex: 1, fontSize: 32, fontWeight: 650, letterSpacing: "-0.03em" }}>{q}</span><span style={{ fontSize: 28, color: N.gris, fontWeight: 500 }}>{f}</span></div>)}</div></Cadre></Blanc>);
// d'après northline 5,4 s : le bouton, le menu, la ligne survolée
const Quinze = () => (<Blanc><Barre k={1} /><Toile x={638} y={34} w={1400} h={1160}><MenuNouveau x={51} y={49} /></Toile><div style={{ position: "absolute", inset: 0, clipPath: "inset(34px 0 0 638px)" }}><CarteDevis x={1118} y={377} /><div style={{ position: "absolute", left: 1690, top: 520 }}><Objet n="tuile-receipt-text" x={150} y={150} t={400} r={6} /></div><MenuNouveau x={689} y={83} /></div><Curseur x={1196} y={462} t={56} /></Blanc>);
// d'après northline 8,2 s : la caméra recule, la facture est reliée au devis
const Seize = () => (<Blanc><Barre k={0.83} dy={-118} /><Toile x={500} y={-40} w={1326} h={1180}><span /></Toile><div style={{ ...txt, position: "absolute", left: 1836, top: 60, width: 400, height: 1100, borderRadius: 40, background: "#f5f4f8" }} /><CarteDevis x={876} y={48} k={0.782} /><Objet n="tuile-receipt-text" x={1500} y={196} t={330} r={6} />
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><path d="M849 742V676H1160M1160 676V622" fill="none" stroke="#2a5fc8" strokeWidth={3.4} strokeDasharray="7 8" /><path d="M1147 628L1160 604L1173 628Z" fill="#2a5fc8" /></svg><span style={{ ...txt, position: "absolute", left: 1160, top: 676, transform: "translate(-50%,-50%)", background: "#fff", borderRadius: 30, padding: "9px 22px", fontSize: 25, fontWeight: 600, boxShadow: "0 8px 22px rgba(40,60,150,.18)" }}>Vient du devis</span><CarteFacture x={571} y={742} /><Curseur x={1052} y={556} /></Blanc>);
// d'après holo 22,8 s
/* « Autopilot » et son interrupteur, au milieu d'un mur d'images */
const DixSept = () => { const t = 330, p: [number, number][] = [[-24, 30], [268, -150], [606, -96], [944, -160], [1282, -104], [1614, 22], [-84, 368], [1660, 360], [-24, 706], [286, 812], [624, 858], [962, 806], [1300, 852], [1622, 700]];
  return (<Blanc>{p.map(([x, y], i) => <Carre key={i} x={x} y={y} w={t} r={34}>{AFFICHES[i]}</Carre>)}<Titre m={["Tout est à jour", { el: <span style={{ width: 150, height: 76, borderRadius: 50, background: "#4a86ea", display: "block", position: "relative", marginLeft: 8, top: 5 }}><span style={{ position: "absolute", right: 7, top: 7, width: 62, height: 62, borderRadius: 40, background: "#fff", boxShadow: "0 3px 8px rgba(20,60,30,.2)" }} /></span> }]} /></Blanc>); };
// d'après holo 24,3 s et 25,3 s
/* « All Day », « All Night » : l'écran au milieu d'une grande image à coins ronds. Ici la vallée, de jour puis de nuit */
const Paysage: React.FC<{ nuit?: boolean; pres?: boolean; children: React.ReactNode }> = ({ nuit, pres, children }) => <Blanc><div style={{ position: "absolute", left: 44, top: 44, right: 44, bottom: 44, borderRadius: 76, overflow: "hidden", background: "#0b1230" }}><Img src={staticFile("decor/vallee-plein.webp")} style={{ position: "absolute", left: "-3%", top: "-3%", width: "106%", height: "106%", objectFit: "cover", transform: pres ? "scale(-1.55,1.55)" : undefined, transformOrigin: "50% 88%", filter: nuit ? "brightness(.38) saturate(.7) contrast(1.14)" : "saturate(1.04)" }} />{nuit ? <AbsoluteFill style={{ background: "radial-gradient(46% 58% at 50% 46%,rgba(130,175,240,.24),rgba(10,30,70,.42) 66%,rgba(4,12,32,.7))" }} /> : null}{children}</div></Blanc>;
const Ecran: React.FC<{ icone: LucideIcon; c: string; nuit?: boolean; children: React.ReactNode }> = ({ icone: I, c, nuit, children }) => <div style={{ position: "absolute", left: 916 - 372, top: 496 - 220, width: 744, height: 440, borderRadius: 44, padding: 12, background: "rgba(255,255,255,.34)", backdropFilter: "blur(14px)", border: "1.5px solid rgba(255,255,255,.6)", boxShadow: nuit ? "0 0 160px rgba(190,215,250,.42)" : "0 50px 110px rgba(20,40,60,.3)" }}><div style={{ width: "100%", height: "100%", borderRadius: 33, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontFamily: OUTFIT, fontSize: 78, fontWeight: 500, letterSpacing: "-0.035em", color: N.encre }}>{children}<I size={74} strokeWidth={1.9} color={c} fill={c} /></div></div>;
const DixHuit = () => <Paysage><Ecran icone={Sun} c="#0a0a0a">Le jour</Ecran></Paysage>;
const DixNeuf = () => <Paysage nuit><Ecran nuit icone={Moon} c="#0a0a0a">La nuit</Ecran></Paysage>;
// d'après holo 26,9 s
/* la liste qui défile sur la droite, en arc, une ligne active */
const Vingt = () => { const l = ["Un client dit oui.", "Le devis est accepté.", "La livraison est créée.", "La facture est prête.", "Le stock est à jour.", "L'écriture est passée.", "La journée continue."];
  return (<Blanc>{l.map((t, i) => { const d = i - 3, a = Math.abs(d); return <div key={t} style={{ position: "absolute", left: 940 + 13 * a * a + 5 * a, top: 540 + d * 152 - 55, display: "flex", alignItems: "center", fontFamily: OUTFIT, fontSize: 84, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: "110px", color: ["#08080a", "#8b8890", "#c6c4ca", "#d6d4d9"][a], whiteSpace: "nowrap" }}>{d === 0 ? <span style={{ position: "absolute", left: -98, display: "flex" }}><Point t={62} /></span> : null}{t}</div>; })}</Blanc>); };
// d'après lovable 9,3 s, à la place de holo 29,5 s (la mosaïque)
/* Les huit cartes du plan 5, rangées */
const VingtEtUn = () => <Blanc><Tableau /></Blanc>;
// d'après holo 30,9 s
/* « Generating » et une vignette */
const VingtDeux = () => (<Blanc><Titre m={["Omega relie tout", { el: <span style={{ width: 116, height: 116, borderRadius: 26, overflow: "hidden", position: "relative", display: "block", marginLeft: 10 }}><Peinture w={116} h={116} f={(x, y) => 1.05 - 0.75 * doux(0, 1.2, (x * 0.5 + y) / 116)} ry={1} /><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: 22, top: 22, width: 72, height: 72 }} /></span> }]} /></Blanc>);
// d'après holo 33,4 s
/* de grandes images qui flottent autour de celle du centre : ici les écrans du logiciel */
const Pose: React.FC<{ x: number; y: number; w: number; h: number; f: (x: number, y: number) => number; children: React.ReactNode }> = ({ x, y, w, h, f, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 56, overflow: "hidden" }}><Peinture w={w} h={h} f={f} rx={0.5} ry={0.5} /><div style={{ position: "absolute", left: 38, right: 38, top: 38, bottom: 38, borderRadius: 32, background: "#fff", padding: "32px 34px", boxShadow: "0 18px 46px rgba(20,40,90,.14)", overflow: "hidden" }}>{children}</div></div>;
const VingtTrois = () => (<Blanc>
  <Pose x={660} y={182} w={600} h={700} f={(x, y) => 1.03 - 0.34 * doux(0, 1, y / 764) - 0.12 * Math.sin(x / 200)}><CarteDevis x={-4} y={0} k={0.728} plus nu /></Pose>
  <Pose x={-196} y={372} w={640} h={520} f={(x, y) => 0.3 + 0.24 * (y / 560) + 0.05 * Math.sin(x / 150)}><Courbe h={444} /></Pose>
  <Pose x={1476} y={250} w={560} h={640} f={(x, y) => 0.52 + 0.24 * (y / 730)}><AFaire /></Pose>
  <Carre x={250} y={-160} w={330} r={44}>{AFFICHES[9]}</Carre><Carre x={1370} y={-196} w={330} r={44}>{AFFICHES[1]}</Carre><Carre x={470} y={1000} w={330} r={44}>{AFFICHES[10]}</Carre><Carre x={1290} y={960} w={330} r={44}>{AFFICHES[3]}</Carre>
</Blanc>);
// d'après holo 36,6 s
/* le téléphone posé au milieu de la grande image */
const VingtQuatre = () => (<Paysage pres><div style={{ position: "absolute", inset: 0, perspective: 2600 }}><Telephone transform="translate(658px,-22px) rotateX(10deg) scale(.9)" ombre="0 60px 120px rgba(10,40,30,.55)"><Accueil /></Telephone></div></Paysage>);
// d'après holo 38,9 s
/* trois mots et deux petits personnages glissés entre eux : ici le symbole en volume et la vignette */
const VingtCinq = () => (<Blanc><Titre m={["Tout", { el: <span style={{ width: 124, height: 100, position: "relative", display: "block" }}><Img src={img("symbole-face")} style={{ position: "absolute", left: -22, top: -32, width: 168, filter: "grayscale(1) brightness(1.12) drop-shadow(0 9px 11px rgba(20,40,90,.26))" }} /></span> }, "au même", { el: <span style={{ width: 138, height: 100, position: "relative", display: "block" }}><Img src={img("tuile-package")} style={{ position: "absolute", left: -10, top: -30, width: 160, filter: "brightness(1.12) drop-shadow(0 9px 11px rgba(20,40,90,.24))" }} /></span> }, "endroit."]} /></Blanc>);
// d'après holo 40,5 s
/* le nombre géant devant l'escalier de lumière : ici le solde publié */
const VingtSix = () => { const h = [872, 760, 646, 530, 420, 318, 214], X = (i: number) => 52 + i * 292; return (<Blanc><div style={{ position: "absolute", inset: 0, overflow: "hidden" }}><Forme w={2160} h={1300} style={{ left: -120 }} dessine={(c) => h.forEach((y, i) => { const x = X(i), r = 36; c.beginPath(); c.moveTo(x - 8, 1400); c.lineTo(x + 10, y + r); c.quadraticCurveTo(x + 12, y, x + 12 + r, y); c.lineTo(x + 246 - r, y); c.quadraticCurveTo(x + 246, y, x + 248, y + r); c.lineTo(x + 270, 1400); c.fill(); })} f={(x, y) => { const i = borne(Math.floor((x - 40) / 292), 0, 6); return 0.26 + 0.5 * doux(0, 1, (y - h[i] - 20) / 820); }} flou={26} halo={17} fonte={() => 1} bord={() => 0.18} /></div><div style={{ position: "absolute", left: 190, top: 196, fontFamily: OUTFIT, color: "#000", lineHeight: 1 }}><div style={{ fontSize: 84, fontWeight: 500, letterSpacing: "-0.035em", marginLeft: 12 }}>En banque</div><div style={{ fontSize: 292, fontWeight: 700, letterSpacing: "-0.05em", marginTop: 6, whiteSpace: "nowrap" }}>54 210,36 €</div></div></Blanc>); };
// d'après holo 42,5 s
/* l'adresse, seule */
const VingtSept = () => (<Blanc><Titre m={["omegaai.fr"]} taille={80} /></Blanc>);

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf, Dix, Onze, Douze, Treize, Quatorze, Quinze, Seize, DixSept, DixHuit, DixNeuf, Vingt, VingtEtUn, VingtDeux, VingtTrois, VingtQuatre, VingtCinq, VingtSix, VingtSept];
export const DUREE_CADRES2 = T * P.length;
export const Cadres2: React.FC = () => <AbsoluteFill><AvecCharte charte="ref1">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
