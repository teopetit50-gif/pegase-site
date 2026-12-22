import { Check, ChevronLeft, ChevronRight, Clock3, FileText, FolderOpen, Landmark, Mail, Paperclip, ReceiptEuro, Search } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Initiales } from "../kit/Cartes";
import { Mots, Morceau } from "../kit/Mots";
import { Curseur, Pilule, Tuile } from "../kit/Objets";
import { AvecCharte, Plan, useCharte } from "../kit/theme";
import { Toile } from "../kit/Toile";
import { Feuille, M, Scene } from "../kit/Verre";
import { ombre, PAPIER } from "./omega-6/outils";

/**
 * VIDÉO 6, « Le 31 au soir » : les huit images fixes. Phrase au centre, une carte de logiciel dessous, univers clair et pastel de Dayflow.
 * Textes : HISTOIRES.md, film 6. Chiffres : ceux du site (facture 8841 de Papeteries Dumas, 1 032,48 € ; relevé à 9 lignes sur 12).
 * Décembre 2026 : le 1er est un mardi, le 4 un vendredi, le 31 un jeudi.
 */
const T = 80, ENCRE = "#2a2422", DOUX = "#85766e", PALE = "#a79a93", OR = "#fc6428", FIG = "'Figtree', sans-serif";
const SERIF: React.CSSProperties = { fontFamily: "'Instrument Serif', serif", fontWeight: 400, letterSpacing: "-0.025em", lineHeight: 1 };
const t = (s: number, w = 500, c = ENCRE): React.CSSProperties => ({ fontSize: s, fontWeight: w, color: c, letterSpacing: "-0.022em", whiteSpace: "nowrap", lineHeight: 1.15 });

/** Le ciel : très flou, presque blanc sous la phrase. `plaques` : grandes feuilles de couleur posées derrière la carte. */
const Ciel: React.FC<{ art?: number; force?: number; plaques?: Feuille[] }> = ({ art = 10, force = 0.4, plaques = [] }) => {
  const scene = React.useCallback((): Scene => ({ cam: { x: 0, y: 0, dist: 2400 }, fond: { papier: PAPIER, ciel: [art, force, 0.6], lum: 0.7 }, soleil: { force: 0.12, x: 0.52, y: 0.62, t: 2, k: 1.5 }, feuilles: plaques }), [art, force, plaques]);
  return <Toile scene={scene} />;
};
const Titre: React.FC<{ m: Morceau[]; y?: number; taille?: number }> = ({ m, y = 66, taille = 92 }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}><Mots de={0} taille={taille} couleur={ENCRE} morceaux={m} chasse={-0.042} interligne={1.12} /></div>;
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
/** La carte de la référence : papier pâle un peu translucide, filet saumon, ombre courte et chaude. */
const Carte: React.FC<{ w?: number; h?: number; p?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ w = 1160, h, p = "40px 44px 44px", children, style }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", padding: p, borderRadius: 30, position: "relative", fontFamily: FIG, color: ENCRE, fontFeatureSettings: '"tnum" 1', background: "linear-gradient(180deg, rgba(255,253,251,.94), rgba(252,247,244,.9))", backdropFilter: "blur(30px)", boxShadow: "inset 0 0 0 2px rgba(247,176,146,.5), inset 0 2px 0 rgba(255,255,255,.9), 0 3px 8px rgba(120,62,36,.06), 0 40px 80px -26px rgba(120,62,36,.26)", ...style }}>{children}</div>
);
/** Les quatre teintes des lignes : fond, bord, barre. */
const TEINTES = { orange: ["#ffeee4", "#fbd3bd", "#fc6428"], rose: ["#fdeaf0", "#f8cddb", "#ec6a95"], bleu: ["#ebf0fe", "#cddafb", "#5c7ff0"], ciel: ["#e6f5fb", "#c3e5f3", "#45b3da"], lilas: ["#f2ecfd", "#dccffa", "#9a7af0"], pale: ["rgba(255,255,255,.72)", "#efe5df", "#d9cbc3"] } as const;
const Ligne: React.FC<{ ton: keyof typeof TEINTES; h?: number; leve?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ ton, h = 106, leve, children, style }) => {
  const [f, b, c] = TEINTES[ton];
  return <div style={{ height: h, boxSizing: "border-box", borderRadius: 14, display: "flex", alignItems: "center", gap: 24, padding: "0 30px 0 36px", position: "relative", overflow: "hidden", background: f, boxShadow: `inset 0 0 0 1.5px ${b}${leve ? ", 0 26px 46px -18px rgba(214,84,28,.42), 0 4px 10px rgba(214,84,28,.1)" : ", 0 3px 5px -2px rgba(90,60,50,.12)"}`, ...style }}><span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 9, background: c }} />{children}</div>;
};
const Deux: React.FC<{ a: React.ReactNode; b: React.ReactNode; fort?: number; c?: string }> = ({ a, b, fort = 620, c = ENCRE }) => <div style={{ flex: 1, minWidth: 0 }}><div style={t(35, fort, c)}>{a}</div><div style={{ ...t(28, 480, c === ENCRE ? DOUX : PALE), marginTop: 5 }}>{b}</div></div>;
const Rond: React.FC<{ ok?: boolean; taille?: number; c?: string }> = ({ ok, taille = 46, c = OR }) => ok
  ? <span style={{ width: taille, height: taille, borderRadius: 99, background: `linear-gradient(180deg, ${c}d8, ${c})`, display: "grid", placeItems: "center", flexShrink: 0, boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.4)" }}><Check size={taille * 0.58} color="#fff" strokeWidth={3.4} /></span>
  : <span style={{ width: taille, height: taille, borderRadius: 99, boxSizing: "border-box", border: "3px solid #dccabf", background: "rgba(255,255,255,.7)", flexShrink: 0 }} />;
const Etiquette: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <span style={{ display: "inline-flex", alignItems: "center", gap: 12, height: 54, padding: "0 22px 0 18px", borderRadius: 14, background: "#fff", boxShadow: "0 0 0 1.5px #f0e6e0, 0 2px 4px rgba(90,60,50,.06)", ...t(28, 540) }}><i style={{ width: 13, height: 13, borderRadius: 9, background: c }} />{children}</span>;
const Icone: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <span style={{ color: c, display: "grid", placeItems: "center", width: 52, flexShrink: 0 }}>{children}</span>;

/** L'agenda du mois. Avant : tout attend le 31. Après : chaque jour a rangé ses pièces. */
const PIECES = [2, 1, 3, 2, 0, 0, 1, 2, 2, 1, 3, 0, 0, 2, 1, 2, 3, 1, 0, 0, 2, 2, 1, 1, 0, 0, 0, 2, 1, 2, 3], CT = ["#fc8a57", "#f08fb0", "#8ea6f6", "#74c8e6"];
const Agenda: React.FC<{ fait?: boolean }> = ({ fait }) => {
  const cases = Array.from({ length: 35 }, (_, i) => i - 0), LC = 153, HC = 88;
  return <Carte p="34px 44px 40px">
    <div style={{ display: "flex", alignItems: "center", gap: 20, height: 64 }}>
      <span style={{ display: "flex", color: DOUX }}><ChevronLeft size={38} strokeWidth={2} /><ChevronRight size={38} strokeWidth={2} /></span><span style={{ ...SERIF, fontSize: 66 }}>Décembre</span>
      <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 14, height: 62, padding: "0 26px 0 20px", borderRadius: 40, background: "#fff", boxShadow: "0 0 0 1.5px #f0e6e0, 0 8px 18px -8px rgba(90,60,50,.25)", ...t(36, 620) }}><Clock3 size={32} strokeWidth={2.4} color={fait ? "#38a06a" : OR} />{fait ? "18 h 05" : "20 h 40"}</span>
    </div>
    <div style={{ display: "flex", margin: "16px 0 8px" }}>{["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."].map((j) => <span key={j} style={{ width: LC, paddingLeft: 18, boxSizing: "border-box", ...t(26, 480, DOUX) }}>{j}</span>)}</div>
    <div style={{ position: "relative", height: 5 * HC }}>{cases.map((i) => {
      const n = i, hors = n < 1 || n > 31, col = i % 7, week = col > 4, noel = n === 25; if (n === 31) return null;
      const jour = hors ? (n < 1 ? 30 : n - 31) : n, k = hors || week || noel ? 0 : PIECES[n - 1];
      return <div key={i} style={{ position: "absolute", left: col * LC, top: Math.floor(i / 7) * HC, width: LC, height: HC, boxSizing: "border-box", padding: "13px 18px" }}>
        <span style={t(31, 560, hors ? "#e0d5ce" : week || noel ? "#b8aaa2" : ENCRE)}>{jour}</span>
        <span style={{ position: "absolute", left: 18, bottom: 15, display: "flex", gap: 7 }}>{Array.from({ length: k }, (_, j) => <i key={j} style={{ width: 26, height: 9, borderRadius: 6, background: fait ? CT[(n + j) % 4] : n === 4 && j === 0 ? OR : "#eadfd8" }} />)}</span>
        {fait && k ? <Check size={29} strokeWidth={3} color="#38a06a" style={{ position: "absolute", left: 66, top: 15 }} /> : null}
      </div>; })}
      {[1, 2, 3, 4].map((l) => <i key={l} style={{ position: "absolute", left: 0, right: 0, top: l * HC, height: 1.5, background: "#f1e7e0" }} />)}
      {/* le 31, posé au-dessus du mois */}
      <div style={{ position: "absolute", left: 3 * LC - 5, top: 4 * HC + 9, width: 2 * LC + 8, height: 106, borderRadius: 22, boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", gap: 20, background: fait ? "linear-gradient(180deg,#ffffff,#fff7f2)" : "linear-gradient(180deg,#ff8d57,#fb5f22)", boxShadow: fait ? "0 0 0 3px #fbc4a8, 0 26px 44px -16px rgba(120,62,36,.4)" : "0 0 0 5px rgba(255,255,255,.95), 0 0 0 9px rgba(252,100,40,.5), 0 30px 50px -14px rgba(214,84,28,.6), inset 0 2px 0 rgba(255,255,255,.35)", color: fait ? ENCRE : "#fff" }}>
        <span style={{ fontSize: 68, fontWeight: 620, letterSpacing: "-0.045em", lineHeight: 1, fontFeatureSettings: '"tnum" 0, "pnum" 1' }}>31</span><span style={{ flex: 1 }}><span style={{ display: "block", ...t(30, 620, "inherit") }}>Clôture</span><span style={{ display: "block", marginTop: 3, ...t(27, 500, "inherit"), opacity: 0.86 }}>{fait ? "terminée" : "en cours"}</span></span>{fait ? <Rond ok taille={44} c="#38a06a" /> : null}
      </div>
    </div>
  </Carte>;
};
const Un = () => <><Ciel art={14} force={0.3} /><Titre y={48} m={["Le 31 au soir, chez vous,\nquelqu’un reste tard."]} taille={90} /><Centre y={296}><Agenda /></Centre></>;
const Sept = () => <><Ciel art={16} force={0.62} /><Titre y={48} m={["Le 31 au soir, chez vous,\nil n’y a plus personne."]} taille={90} /><Centre y={296}><Agenda fait /></Centre></>;

/** 2. Il a bien un nom. Il n'a pas la facture. */
const LIEUX = [["Factures d’achat", ReceiptEuro, "#fc6428"], ["Notes de frais", FileText, "#5c7ff0"], ["Dossiers partagés", FolderOpen, "#ec6a95"]] as const;
const DeuxI = () => <><Ciel art={10} force={0.42} /><Titre m={["Il cherche une facture."]} /><Centre y={236}><Carte p="44px 44px 40px">
  <div style={{ height: 118, borderRadius: 22, background: "#fff", display: "flex", alignItems: "center", gap: 24, padding: "0 34px", boxShadow: "0 0 0 3px #fc8a57, 0 0 0 10px rgba(252,100,40,.1), 0 14px 26px -14px rgba(214,84,28,.35)" }}><Search size={46} color={OR} strokeWidth={2.5} /><span style={t(50, 600)}>Papeteries Dumas</span><i style={{ width: 4, height: 58, borderRadius: 3, background: OR, marginLeft: -14 }} /></div>
  <div style={{ display: "flex", gap: 16, margin: "28px 0 26px" }}><Etiquette c={OR}>Facture</Etiquette><Etiquette c="#8ea6f6">Décembre</Etiquette><Etiquette c="#f08fb0">1 032,48 €</Etiquette></div>
  {LIEUX.map(([n, I, c]) => <div key={n} style={{ height: 104, display: "flex", alignItems: "center", gap: 22, borderTop: "1.5px solid #f0e5de", padding: "0 10px" }}><Icone c={c}><I size={42} strokeWidth={2} /></Icone><span style={{ flex: 1, ...t(36, 580) }}>{n}</span><span style={t(32, 480, PALE)}>Aucun résultat</span></div>)}
</Carte></Centre></>;

/** 3. La pièce était là, le 4, parmi les autres. */
const MAILS = [["Atelier Bertin", "Re : votre devis", "8 h 02", 0], ["Papeteries Dumas", "Votre facture de décembre", "8 h 12", 1], ["Roux Conseil", "Notre rendez-vous de lundi", "9 h 20", 3], ["Menuiserie Roux", "Merci pour la livraison", "9 h 47", 2]] as const;
const TroisI = () => <><Ciel art={10} force={0.42} /><Titre y={48} taille={90} m={["Elle est arrivée le 4, par mail.\n", { t: "Personne ne l’a vue.", couleur: "#a5968e" }]} /><Centre y={300}><Carte p="34px 40px 40px">
  <div style={{ display: "flex", alignItems: "center", gap: 20, height: 62, marginBottom: 20, padding: "0 6px" }}><Mail size={42} strokeWidth={2} color={DOUX} /><span style={{ ...SERIF, fontSize: 60 }}>Boîte de réception</span><span style={{ marginLeft: "auto", ...t(30, 500, DOUX) }}>Vendredi 4 décembre</span></div>
  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{MAILS.map(([n, o, h, k], i) => { const lu = i !== 1; return <Ligne key={n} ton={lu ? "pale" : "orange"} h={lu ? 108 : 124} leve={!lu}><Initiales nom={n} taille={62} k={k} rond /><Deux a={n} b={o} fort={lu ? 500 : 680} c={lu ? "#8d7f78" : ENCRE} />{lu ? null : <span style={{ display: "inline-flex", alignItems: "center", gap: 12, height: 60, padding: "0 22px 0 18px", borderRadius: 16, background: "#fff", boxShadow: "0 0 0 1.5px #fbd3bd, 0 4px 8px -3px rgba(214,84,28,.2)", ...t(28, 560) }}><Paperclip size={29} color={OR} strokeWidth={2.4} />facture-8841.pdf</span>}<span style={{ width: 96, textAlign: "right", ...t(28, 480, lu ? PALE : DOUX) }}>{h}</span><i style={{ width: 18, height: 18, borderRadius: 9, background: lu ? "transparent" : OR, flexShrink: 0 }} /></Ligne>; })}</div>
</Carte></Centre></>;

/** 4. Sans texte : les jours repassent, du 31 au 4. Chaque feuille dépasse de la suivante et porte son jour. */
const SEM = ["Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche", "Lundi"], HF = 424, BAS = -250;
const recul = (k: number) => ({ y: BAS + 74 * k - 1.35 * k * k, z: -k * 92 });
const Quatre = () => {
  const N = 14, plaques = React.useMemo(() => Array.from({ length: N }, (_, i) => { const k = N - i, { y, z } = recul(k); return { m: M.t(0, y, z), l: 1240, h: HF, r: 30, e: 7, art: [3, 8, 2, 9, 5, 1, 7][k % 7], artA: 1, voile: 0.16 + k * 0.03, corps: 0.96, givre: 8, lisere: 1, ombre: ombre(0.24, 0.5) } as Feuille; }), []);
  return <><Ciel art={10} force={0.42} plaques={plaques} />
    {[1, 2, 3, 4, 5, 6].map((k) => { const { y, z } = recul(k), e = 2400 / (2400 - z), haut = 540 - (y + HF / 2) * e; return <div key={k} style={{ position: "absolute", left: 960 - 620 * e + 48 * e, top: haut + 13 * e, ...SERIF, fontSize: 46 * e * (1 - k * 0.03), color: ENCRE, opacity: 0.86 - k * 0.1 }}>{SEM[(3 + k) % 7]} {4 + k}</div>; })}
    <Centre y={540 - BAS - HF / 2}><Carte w={1240} h={HF} p="46px 52px">
      <div style={{ display: "flex", alignItems: "center", marginBottom: 36 }}><span style={{ ...SERIF, fontSize: 92 }}>Vendredi 4</span><span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 14, ...t(32, 540, DOUX) }}><Mail size={36} strokeWidth={2} />1 mail non lu</span></div>
      <Ligne ton="orange" h={168} leve style={{ padding: "0 40px 0 46px", gap: 30 }}><Initiales nom="Papeteries Dumas" taille={88} k={1} rond /><div style={{ flex: 1 }}><div style={t(46, 670)}>Papeteries Dumas</div><div style={{ ...t(34, 480, DOUX), marginTop: 7 }}>Votre facture de décembre</div></div><span style={t(36, 540, DOUX)}>8 h 12</span><i style={{ width: 22, height: 22, borderRadius: 11, background: OR }} /></Ligne>
    </Carte></Centre></>;
};

/** 5. Le mail devient une ligne du 4. */
const Plaque: React.FC<{ art: number; h: number; y: number; w?: number }> = ({ art, h, y, w = 1290 }) => { const pl = React.useMemo(() => [{ m: M.t(0, 540 - y - h / 2, -4), l: w, h, r: 54, e: 8, art, artA: 1, voile: 0.12, corps: 0.96, givre: 10, lisere: 1, ombre: ombre(0.22, 0.9) } as Feuille], [art, h, y, w]); return <Ciel art={16} force={0.45} plaques={pl} />; };
const JOUR = [["8 h", "orange", "Facture 8841", "Papeteries Dumas · rangée dans Achats", "1 032,48 €"], ["9 h", "bleu", "Virement reçu", "Roux Conseil · facture F-2049", "3 860,40 €"], ["10 h", "lilas", "Facture F-2044", "Lemaire SAS · envoyée", "684,00 €"]] as const;
const Cinq = () => <><Plaque art={12} y={208} h={717} /><Titre m={[{ el: <Pilule h={114} halo={0.5} style={{ fontSize: 86, padding: "0 36px 0 18px", marginRight: 6, color: ENCRE }}><Tuile taille={78} />Omega</Pilule>, poids: 4 }, "l’a lue le 4. Et rangée le 4."]} y={50} /><Centre y={268}><Carte p="38px 44px 44px">
  <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 26 }}><span style={{ ...SERIF, fontSize: 66 }}>Vendredi 4 décembre</span><span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 12, ...t(30, 560, "#2f8f5c") }}><Check size={32} strokeWidth={3} />Rien à saisir</span></div>
  {JOUR.map(([h, ton, a, b, m], i) => <div key={a} style={{ position: "relative", paddingLeft: 96, marginTop: i ? 14 : 0 }}><span style={{ position: "absolute", left: 0, top: 4, ...t(28, 480, DOUX) }}>{h}</span><i style={{ position: "absolute", left: 96, right: 0, top: -7, height: 1.5, background: "#f0e5de", display: i ? undefined : "none" }} /><Ligne ton={ton} h={i ? 124 : 148} leve={!i} style={i ? undefined : { marginRight: -10, marginLeft: -10 }}><Icone c={TEINTES[ton][2]}>{i === 1 ? <Landmark size={44} strokeWidth={2} /> : <FileText size={44} strokeWidth={2} />}</Icone><Deux a={a} b={b} fort={i ? 600 : 680} /><span style={t(38, 600)}>{m}</span><Rond ok c={i ? "#c9b9b0" : OR} /></Ligne></div>)}
</Carte></Centre></>;

/** 6. Neuf lignes faites, trois qui attendent un accord. */
const RESTE = [["bleu", "Lemaire SAS", "Facture F-2044", "+ 684,00 €"], ["orange", "Carburant", "Note de frais", "− 86,40 €"], ["rose", "Loyer dépôt", "Aucune pièce", "− 2 300,00 €"]] as const;
const SixI = () => <><Plaque art={5} y={196} h={770} /><Titre m={["Le 31, il reste trois lignes à valider."]} /><Centre y={256}><Carte p="38px 44px 44px">
  <div style={{ display: "flex", alignItems: "center", marginBottom: 28 }}><span style={{ ...SERIF, fontSize: 66 }}>Relevé de décembre</span><span style={{ marginLeft: "auto", ...t(32, 540, DOUX) }}><b style={{ fontWeight: 680, color: ENCRE }}>9</b> lignes sur 12</span></div>
  <div style={{ display: "flex", justifyContent: "space-between", padding: "0 2px 32px" }}>{Array.from({ length: 12 }, (_, i) => <Rond key={i} ok={i < 9} taille={62} />)}</div>
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>{RESTE.map(([ton, a, b, m], i) => <Ligne key={a} ton={ton} h={118} leve={!i}><Deux a={a} b={b} fort={640} /><span style={t(38, 600)}>{m}</span>{i ? <Rond /> : <span style={{ height: 66, padding: "0 32px", borderRadius: 40, display: "grid", placeItems: "center", background: "linear-gradient(180deg,#ff8d57,#fb5f22)", boxShadow: "inset 0 2px 0 rgba(255,255,255,.4), 0 12px 20px -8px rgba(214,84,28,.6)", ...t(32, 640, "#fff") }}>Valider</span>}</Ligne>)}</div>
</Carte></Centre><Curseur taille={54} cles={[{ f: 0, x: 1432, y: 566 }]} /></>;

/** 8. La signature. */
const Huit = () => { const a = useCharte(); return <><Ciel art={16} force={0.75} />
  <Centre y={262}><div style={{ display: "flex", alignItems: "center", gap: 42, fontFamily: a.titre, fontWeight: 620, fontSize: 208, letterSpacing: "-0.05em", lineHeight: 1, color: ENCRE }}><Tuile taille={194} />Omega</div></Centre>
  <Titre y={516} taille={70} m={["Le logiciel qui travaille pour vous."]} />
  <Centre y={676}><Pilule h={112} halo={0.7} style={{ fontSize: 45, gap: 24, padding: "0 46px 0 26px", color: ENCRE }}><Tuile taille={66} eclat={0.2} />Réserver un appel<span style={{ width: 2, height: 44, background: "#eadfd8" }} /><span style={{ color: OR }}>Offert</span></Pilule></Centre>
  <Centre y={828}><span style={{ fontFamily: a.titre, ...t(33, 500, DOUX) }}>omegaai.fr</span></Centre>
  <Curseur type="main" taille={58} cles={[{ f: 0, x: 1312, y: 758 }]} /></>; };

const P = [Un, DeuxI, TroisI, Quatre, Cinq, SixI, Sept, Huit];
export const DUREE_CADRES_6 = T * P.length;
export const Cadres6: React.FC = () => <AbsoluteFill style={{ background: "#f8f6f4" }}><AvecCharte charte="ref6">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
