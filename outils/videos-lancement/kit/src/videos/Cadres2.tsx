import { Droplet, FileText, Monitor, Warehouse } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { base, Bouton, Etat, Feuille, Initiales, MENTION, OMBRE, Puce, TITRE, Ton } from "../kit/Cartes";
import { Mots, Morceau } from "../kit/Mots";
import { Curseur, Pilule, Tuile } from "../kit/Objets";
import { Papier } from "../kit/Scene";
import { alpha, AvecCharte, C, INTER, melange, Plan, useCharte } from "../kit/theme";

/**
 * FILM 2, « Il nous en reste combien ? » : une image posée par ligne de HISTOIRES.md, plus la signature. Construit sur l'étalon.
 * Univers de la référence 5 : touches serrées, papier rosé, rouge laqué. L'article et ses 12 unités sont ceux de la démonstration publiée (CE-N01).
 */
const T = 80;
const inter: React.CSSProperties = { fontFamily: INTER, letterSpacing: "-0.02em", fontFeatureSettings: '"tnum" 0' };
/** Mélange de deux couleurs [r, v, b], puis d'une troisième. */
const teinte = (x: number[], y: number[], t: number, z: number[] = x, u = 0) => `rgb(${x.map((v, i) => { const m = v + (y[i] - v) * t; return (m + (z[i] - m) * u).toFixed(1); }).join(",")})`;
const Titre: React.FC<{ m: Morceau[]; y?: number; taille?: number }> = ({ m, y = 84, taille = 96 }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}><Mots de={0} taille={taille} interligne={1.18} morceaux={m} /></div>;
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>{children}</div>;
/** Le mot dans sa pastille blanche, avec l'icône de la carte qu'il désigne. */
const Mot: React.FC<{ h?: number; icone: React.ReactNode; children: React.ReactNode }> = ({ h = 116, icone, children }) => <Pilule h={h} halo={0.35} style={{ marginLeft: h * 0.09, fontSize: h * 0.76, gap: h * 0.17, padding: `0 ${h * 0.34}px 0 ${h * 0.18}px` }}>{icone}{children}</Pilule>;

/** Touches serrées, relevées sur la référence 5 : pas de 121 px, côté 106, rayon 21, creux #efedec. La lumière passe par plaques, jamais uniforme. */
const Clavier: React.FC<{ rose?: [number, number, number] }> = ({ rose }) => {
  const PAS = 121, COTE = 106, out: React.ReactNode[] = [];
  for (let i = -1; i < 17; i++) for (let j = -1; j < 10; j++) {
    const x = i * PAS + 56, y = j * PAS + 4, u = 0.5 + 0.28 * Math.sin(i * 0.62 + j * 0.41 + 0.6) + 0.22 * Math.sin(i * 0.35 - j * 0.83 + 2.1), n = Math.min(1, Math.max(0, u + 0.14 * Math.sin(i * 12.9 + j * 78.2))) ** 2;
    const r = rose ? Math.exp(-(((x + 53 - rose[0]) ** 2 + (y + 53 - rose[1]) ** 2) / rose[2] ** 2)) * (0.55 + 0.45 * Math.sin(i * 7.1 + j * 3.7)) : 0;
    out.push(<div key={`${i},${j}`} style={{ position: "absolute", left: x, top: y, width: COTE, height: COTE, borderRadius: 21, background: teinte([242, 240, 238], [251, 251, 249], n, [208, 0, 44], 0.05 * Math.max(0, r)), boxShadow: `2px 4px 9px rgba(96,76,72,${0.07 + 0.09 * n}), 0 0 3px rgba(255,255,255,${0.3 + 0.5 * n}), inset 0 1px 2px rgba(255,255,255,${0.3 + 0.6 * n})` }} />);
  }
  return <Papier fond="#efedec"><AbsoluteFill style={{ background: "#efedec" }} />{out}</Papier>;
};

/** Les deux endroits. Une icône, une teinte, un nom : les mêmes dans la phrase, sur la carte et dans la discussion. */
const LIEU = { depot: { ton: "ambre" as Ton, Icone: Warehouse, titre: "Stock du dépôt", sous: "Compté sur place", quand: "Ce matin, 8 h", n: 12 }, bureau: { ton: "bleu" as Ton, Icone: Monitor, titre: "Stock du bureau", sous: "Relevé à l’écran", quand: "Vendredi, 17 h", n: 15 } };
type Lieu = keyof typeof LIEU;
const Icone: React.FC<{ lieu: Lieu; taille?: number }> = ({ lieu, taille = 70 }) => { const l = LIEU[lieu]; return <Puce taille={taille} ton={l.ton}><l.Icone size={taille * 0.54} strokeWidth={2.2} /></Puce>; };

/** Quinze places, comme quinze touches. Pleine : l'article est là. Pointillée : la place est vide. Rouge : l'écart. */
const Places: React.FC<{ n: number; ecart?: number; c?: number }> = ({ n, ecart = 0, c = 52 }) => { const a = useCharte().accent; return (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(5, ${c}px)`, gap: c * 0.22 }}>{Array.from({ length: 15 }, (_, i) => { const plein = i < n, rouge = plein && i >= n - ecart; return <span key={i} style={{ width: c, height: c, boxSizing: "border-box", borderRadius: c * 0.27, ...(plein ? { background: rouge ? `linear-gradient(180deg,${melange(a, "#ffffff", 0.2)},${a})` : "linear-gradient(180deg,#414147,#18181b)", boxShadow: `inset 0 1.5px 0 rgba(255,255,255,.26), 0 ${c * 0.14}px ${c * 0.24}px -${c * 0.08}px ${rouge ? alpha(a, 0.55) : "rgba(20,20,26,.42)"}` } : { background: "#f8f7f5", border: "2.5px dashed #d6d4d1" }) }} />; })}</div>); };

const Article: React.FC<{ children?: React.ReactNode; h?: number }> = ({ children, h = 88 }) => <div style={{ height: h, borderRadius: 20, background: "#f5f4f2", display: "flex", alignItems: "center", gap: 20, padding: "0 24px 0 18px" }}><Puce taille={h * 0.62} ton="noir"><Droplet size={h * 0.34} strokeWidth={2.3} fill="#fff" /></Puce><span style={{ flex: 1, fontSize: 30, fontWeight: 600, letterSpacing: "-0.024em" }}>Cartouche d’encre noire</span>{children ?? <span style={{ fontSize: 25, fontWeight: 500, color: C.gris }}>CE-N01</span>}</div>;
/** LA carte du film : un article, un endroit, un nombre. `k` : échelle. */
const Stock: React.FC<{ lieu?: Lieu; k?: number; n?: number; ecart?: number; chiffre?: React.ReactNode; unite?: React.ReactNode; tete?: React.ReactNode; quand?: React.ReactNode; places?: React.ReactNode; style?: React.CSSProperties }> = ({ lieu = "depot", k = 1, n, ecart, chiffre, unite = "en stock", tete, quand, places, style }) => { const l = LIEU[lieu], v = n ?? l.n; return (
  <div style={{ zoom: k }}><Feuille w={820} style={{ ...inter, padding: "36px 40px 40px", ...style }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22, height: 74, marginBottom: 28 }}>{tete ?? <><Icone lieu={lieu} /><div style={{ flex: 1 }}><div style={{ fontSize: 36, ...TITRE }}>{l.titre}</div><div style={{ fontSize: 25, color: C.gris, marginTop: 5 }}>{l.sous}</div></div></>}{quand ?? <Etat ton="gris" taille={24}>{l.quand}</Etat>}</div>
    <Article />
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 34, height: 180, paddingRight: 6 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}><span style={{ fontSize: 216, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: "180px" }}>{chiffre ?? v}</span><span style={{ fontSize: 29, fontWeight: 500, color: C.gris }}>{unite}</span></div>
      {places ?? <Places n={v} ecart={ecart} />}
    </div>
  </Feuille></div>); };

/** La question. La bulle remplace les guillemets ; l'article cité au-dessus dit de quoi on parle. */
const Question: React.FC<{ y?: number; pied: React.ReactNode }> = ({ y = 330, pied }) => { const a = useCharte().accent; return (
  <Centre y={y}><div style={{ ...base, ...inter, position: "relative" }}>
    <div style={{ background: "#fff", borderRadius: "76px 76px 22px 76px", padding: "44px 78px 54px 66px", boxShadow: `${OMBRE.carte}, 0 30px 90px -20px ${alpha(a, 0.16)}` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 16, height: 66, padding: "0 28px 0 11px", borderRadius: 22, background: "#f5f4f2", fontSize: 29, fontWeight: 600, color: C.gris2 }}><Puce taille={46} ton="noir"><Droplet size={25} fill="#fff" /></Puce>Cartouche d’encre noire</div>
      <div style={{ marginTop: 26, marginLeft: 6 }}><Mots de={0} taille={112} interligne={1.1} aligne="left" morceaux={["Il nous en reste combien\u00a0?"]} /></div>
    </div>
    <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 14, marginTop: 26, paddingRight: 16, fontSize: 31, fontWeight: 500, color: "#77757b" }}>{pied}</div>
  </div></Centre>); };

/** Le devis. Même carte au début et à la fin : seuls changent le nombre et ce qui l'attend. */
const Devis: React.FC<{ numero: string; etat: React.ReactNode; n: number; dispo?: boolean; children: React.ReactNode }> = ({ numero, etat, n, dispo, children }) => (
  <Feuille w={1100} style={{ ...inter, padding: "44px 50px 46px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 26, marginBottom: 34 }}><Puce taille={84} ton="rouge"><FileText size={45} strokeWidth={2.1} /></Puce><div style={{ flex: 1 }}><div style={{ fontSize: 44, ...TITRE }}>Devis {numero}</div><div style={{ fontSize: 29, color: C.gris, marginTop: 6 }}>Roux Conseil</div></div>{etat}</div>
    <div style={{ height: 148, borderRadius: 26, background: "#f5f4f2", display: "flex", alignItems: "center", gap: 26, padding: "0 40px 0 28px" }}><Puce taille={80} ton="noir"><Droplet size={43} fill="#fff" /></Puce><div style={{ flex: 1 }}><div style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.026em" }}>Cartouche d’encre noire</div><div style={{ fontSize: 27, color: C.gris, marginTop: 5 }}>CE-N01</div></div>{dispo ? <Etat taille={28}>Disponible</Etat> : null}<span style={{ fontSize: 116, fontWeight: 600, letterSpacing: "-0.06em", lineHeight: 1, marginLeft: 14 }}>{n}</span></div>
    {children}
  </Feuille>);
const Signature = () => { const a = useCharte().accent; return <svg width="430" height="150" viewBox="0 0 430 150" fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}><path strokeWidth="5.5" d="M40 118C52 84 66 46 74 14c2-8 9-7 7 2C73 52 62 88 58 122M66 70c22-12 44-12 46-34 2-18-22-20-34-6M84 66c14 14 22 40 42 46 16 4 22-26 34-26 10 0-2 28 10 28 14 0 12-28 22-28 8 0-2 26 8 26 12 0 14-24 24-26 6 0 2 22 14 22 22 0 50-26 142-44" /><path strokeWidth="4" d="M66 142C150 126 250 122 338 128" /></svg>; };

const Un = () => (<><Clavier rose={[960, 620, 560]} /><Question pied="Vous, 10 h 40" /></>);
const Deux = () => (<><Clavier /><Titre m={["«\u00a0Douze\u00a0», dit le", { el: <Mot icone={<Icone lieu="depot" taille={80} />}>dépôt.</Mot>, poids: 4 }]} /><Centre y={300}><Stock lieu="depot" k={1.28} /></Centre></>);
const Paire: React.FC<{ y: number; g?: React.ReactNode; d?: React.ReactNode }> = ({ y, g, d }) => <Centre y={y}><div style={{ display: "flex", gap: 48 }}>{g ?? <Stock lieu="depot" />}{d ?? <Stock lieu="bureau" />}</div></Centre>;
const Trois = () => (<><Clavier /><Titre m={["«\u00a0Quinze\u00a0», dit le", { el: <Mot icone={<Icone lieu="bureau" taille={80} />}>bureau.</Mot>, poids: 4 }]} /><Paire y={356} /></>);
const Quatre = () => (<><Clavier rose={[1240, 520, 620]} /><Titre y={62} taille={88} m={["Et vous venez d’en promettre quatorze\nà un client."]} />
  <Centre y={320}><Devis numero="D-0318" n={14} etat={<Etat taille={31}>Signé</Etat>}>
    <div style={{ marginTop: 30, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 10px 0 6px" }}><div><div style={{ fontSize: 22, ...MENTION }}>Bon pour accord</div><div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 20 }}><Initiales nom="Hélène Roux" taille={62} k={3} rond /><div><div style={{ fontSize: 31, fontWeight: 600, letterSpacing: "-0.024em" }}>Hélène Roux</div><div style={{ fontSize: 26, color: C.gris, marginTop: 3 }}>10 h 42</div></div></div></div><Signature /></div>
  </Devis></Centre></>);
const Cinq = () => (<><Clavier /><Titre y={62} taille={88} m={[{ t: "Personne ne ment.\n", couleur: "#9d9ba0" }, "Personne ne regarde au même endroit."]} />
  <Paire y={356} d={<Stock lieu="bureau" ecart={3} />} /><Curseur taille={64} cles={[{ f: 0, x: 1742, y: 446 }]} /></>);
/** Le passage muet : la carte du bureau recouvre celle du dépôt, son nombre roule de 15 à 12. */
const Six = () => { const a = useCharte().accent, W = 0.6; return (<><Clavier rose={[760, 540, 520]} />
  <div style={{ position: "absolute", left: 236, top: 226 }}><Stock lieu="depot" k={1.25} unite={null} /></div>
  <div style={{ position: "absolute", left: 690, top: 276 }}><Stock lieu="bureau" k={1.25} style={{ boxShadow: "0 0 0 1px rgba(24,24,32,.05), -50px 50px 110px -20px rgba(24,24,32,.34), 0 4px 10px rgba(24,24,32,.05)" }} chiffre={<span style={{ display: "inline-flex" }}>1<span style={{ position: "relative", display: "inline-block", width: `${W}em`, height: 180, overflow: "hidden", verticalAlign: "bottom", maskImage: "linear-gradient(180deg,transparent,#000 26%,#000 74%,transparent)" }}>{[["3", -98], ["2", 74]].map(([d, y]) => <span key={d} style={{ position: "absolute", left: 0, top: y as number, filter: "url(#roule)" }}>{d}</span>)}</span></span>} places={<Places n={14} ecart={2} />} /></div>
  <svg width="0" height="0"><filter id="roule" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="0 7" /></filter></svg>
  <div style={{ position: "absolute", left: 690 - 74, top: 616 }}><Tuile taille={116} eclat={1.2} style={{ boxShadow: `0 0 0 10px #fff, 0 26px 60px ${alpha(a, 0.42)}` }} /></div></>); };
const Sept = () => (<><Clavier /><Titre y={62} taille={88} m={["Avec", { el: <span style={{ display: "inline-flex", alignItems: "center", marginRight: -14 }}><Mot h={106} icone={<Tuile taille={72} />}>Omega</Mot><span style={{ marginLeft: 3 }}>,</span></span>, poids: 5 }, " le dépôt et le bureau\nvoient la même chose."]} />
  <Centre y={330}><Stock k={1.22} tete={<div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14 }}>{(["depot", "bureau"] as const).map((l) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 14, height: 70, padding: "0 26px 0 11px", borderRadius: 24, background: "#fff", boxShadow: OMBRE.case, fontSize: 31, ...TITRE }}><Icone lieu={l} taille={48} />{l === "depot" ? "Dépôt" : "Bureau"}</span>)}</div>} quand={<Etat taille={25}>À l’instant</Etat>} /></Centre></>);
const Huit = () => (<><Clavier rose={[960, 620, 560]} /><Question pied={<>Lu par<Icone lieu="depot" taille={46} /><Icone lieu="bureau" taille={46} /></>} /></>);
const Neuf = () => { const a = useCharte().accent; return (<><Clavier /><Titre m={["«\u00a0Douze\u00a0», disent les deux."]} />
  <Centre y={300}><Feuille w={1100} style={{ ...inter, padding: "46px 50px 50px" }}>
    <div style={{ display: "flex", justifyContent: "flex-end" }}><span style={{ background: a, color: "#fff", borderRadius: "34px 34px 10px 34px", padding: "25px 38px 27px", fontSize: 38, fontWeight: 600, letterSpacing: "-0.026em" }}>Il nous en reste combien ?</span></div>
    {(["depot", "bureau"] as const).map((l, i) => <div key={l} style={{ display: "flex", alignItems: "flex-end", gap: 24, marginTop: i ? 24 : 32, paddingRight: 150 }}><Icone lieu={l} taille={84} /><div style={{ flex: 1, background: "#f4f3f1", borderRadius: "40px 40px 40px 12px", padding: "24px 42px 26px 38px", display: "flex", alignItems: "center", gap: 30 }}><span style={{ fontSize: 124, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 0.96 }}>12</span><div style={{ flex: 1 }}><div style={{ fontSize: 34, ...TITRE }}>{l === "depot" ? "Dépôt" : "Bureau"}</div><div style={{ fontSize: 28, fontWeight: 500, color: C.gris, marginTop: 5 }}>en stock</div></div><Places n={12} c={31} /></div></div>)}
  </Feuille></Centre></>); };
const Dix = () => (<><Clavier /><Titre m={["Vous en promettez douze."]} />
  <Centre y={300}><Devis numero="D-0319" n={12} dispo etat={<Etat ton="gris" taille={31}>Prêt</Etat>}><div style={{ display: "flex", justifyContent: "flex-end", gap: 22, marginTop: 40 }}><Bouton h={88} style={{ background: "#f0efec", boxShadow: "none", borderRadius: 48, color: C.gris2, padding: "0 46px" }}>Enregistrer</Bouton><Bouton h={88} principal style={{ borderRadius: 48, padding: "0 52px" }}>Envoyer au client</Bouton></div></Devis></Centre>
  <Curseur type="main" taille={66} cles={[{ f: 0, x: 1398, y: 712 }]} /></>);
const Fin = () => { const a = useCharte(); return (<><Papier />
  <Centre y={268}><div style={{ display: "flex", alignItems: "center", gap: 44, fontFamily: a.titre, fontWeight: 600, fontSize: 208, letterSpacing: "-0.055em", lineHeight: 1 }}><Tuile taille={196} />Omega</div></Centre>
  <Titre y={514} taille={72} m={["Le logiciel qui travaille pour vous."]} />
  <Centre y={676}><Pilule h={112} halo={0.7} style={{ fontSize: 46, gap: 24, padding: "0 46px 0 26px" }}><Tuile taille={66} eclat={0.2} />Réserver un appel<span style={{ width: 2, height: 44, background: "#dedde1" }} /><span style={{ color: a.accent }}>Offert</span></Pilule></Centre>
  <Centre y={826}><span style={{ fontFamily: a.titre, fontSize: 32, color: C.gris, letterSpacing: "-0.02em" }}>omegaai.fr</span></Centre>
  <Curseur type="main" taille={58} cles={[{ f: 0, x: 1310, y: 756 }]} /></>); };

const P = [Un, Deux, Trois, Quatre, Cinq, Six, Sept, Huit, Neuf, Dix, Fin];
export const DUREE_CADRES2 = T * P.length;
export const Cadres2: React.FC = () => <AbsoluteFill><AvecCharte charte="ref5">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
