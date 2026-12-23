import { ChevronDown, Mic, Phone, Plus, Printer, RefreshCw, Save, Search, Video } from "lucide-react";
import React from "react";
import { arrive, borne, ENCRE, GRIS, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Aube, Etiquette } from "../film/debut";
import { M, PlanI, Recul, useI } from "../film/pieces";
import { piste } from "../film/suit";
import { Deux, entre, fuit, glisse, monte } from "../travail/base";
import { G, Saisie, surgit } from "./base";

const PHRASE: React.CSSProperties = { fontSize: 66, fontWeight: 500, letterSpacing: "-.055em", lineHeight: 1.2, whiteSpace: "nowrap", color: "#111214" };
const CENTRE: React.CSSProperties = { position: "absolute", left: 0, width: 1280, top: 300, height: 120, display: "flex", alignItems: "center", justifyContent: "center", ...PHRASE };

/* ── 1 · « Vous posez une question. » ── */
export const Pose: React.FC = () => { const t = useI(); return <PlanI de={G.pose} a={G.collegue}><Recul s={1 + 0.42 * entre(t, 0)} dy={monte(t, G.collegue)}><div style={{ ...CENTRE, gap: 14 }}><M de={1} dy={26}>Vous</M><M de={5} dy={26}>posez</M><M de={9} dy={26}>une</M><M de={12.4} dy={26}>question.</M></div></Recul></PlanI>; };

/* ── La messagerie du bureau : pas Omega, et elle n'en a pas l'air ── */
const LC = 520, HC = 604;
const Bulle: React.FC<{ y: number; h: number; de: number; moi?: boolean; heure: string; lignes: string[] }> = ({ y, h, de, moi, heure, lignes }) => { const t = useI(), { o, e } = surgit(t, de); return o <= 0 ? null : (
  <div style={{ position: "absolute", left: 28, top: y, width: LC - 56, height: h, opacity: o, transformOrigin: moi ? "100% 100%" : "0 100%", transform: `translateY(${(1 - e) * 16}px) scale(${0.92 + 0.08 * e})` }}>
    <div style={{ position: "absolute", [moi ? "right" : "left"]: 0, top: 0, height: h - 24, padding: "0 22px", borderRadius: 21, [moi ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: 6, background: moi ? "#f77332" : "#f3f0ed", color: moi ? "#fffaf0" : ENCRE, display: "flex", flexDirection: "column", justifyContent: "center", fontSize: 24, fontWeight: 480, letterSpacing: "-.025em", lineHeight: 1.26, whiteSpace: "nowrap" }}>{lignes.map((l) => <span key={l}>{l}</span>)}</div>
    <T x={moi ? LC - 58 : 4} y={h - 10} t={12.8} c="#a29d98" a={moi ? "d" : "g"}>{heure}</T>
  </div>); };
/** Quelqu'un écrit : trois points. */
const Ecrit: React.FC<{ y: number; de: number; a: number }> = ({ y, de, a }) => { const t = useI(); return t < de || t >= a ? null : <div style={{ position: "absolute", left: 28, top: y, width: 78, height: 46, borderRadius: 21, borderBottomLeftRadius: 6, background: "#f3f0ed", opacity: borne((t - de) / 2) }}>{[0, 1, 2].map((k) => <i key={k} style={{ position: "absolute", left: 21 + k * 14, top: 19, width: 8, height: 8, borderRadius: 4, background: "#9c9691", opacity: 0.4 + 0.6 * Math.max(0, Math.sin((t - de) * 0.42 - k * 0.9)) }} />)}</div>; };
/** Trois messages, et l'heure à laquelle ils tombent. */
const Messagerie: React.FC<{ d: [number, number, number]; ecrit: [number, number][] }> = ({ d, ecrit }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: HC, borderRadius: 22, background: "#fff", color: ENCRE, boxShadow: "0 0 0 1px rgba(40,30,20,.08), 0 40px 90px -40px rgba(70,40,18,.32)" }}>
    <span style={{ position: "absolute", left: 28, top: 21, width: 44, height: 44, borderRadius: 22, background: "#efebe7", color: "#6d6863", display: "grid", placeItems: "center", fontSize: 15, fontWeight: 600 }}>RL</span><i style={{ position: "absolute", left: 60, top: 53, width: 12, height: 12, borderRadius: 6, background: "#b9b4ae", boxShadow: "0 0 0 2.5px #fff" }} />
    <T x={86} y={34} t={17} g={600}>Rémi Lambert</T><T x={86} y={55} t={13.2} c={GRIS}>Suivi des projets</T><Phone size={18} strokeWidth={1.8} color="#8b8680" style={{ position: "absolute", left: 428, top: 34 }} /><Video size={20} strokeWidth={1.8} color="#8b8680" style={{ position: "absolute", left: 468, top: 33 }} />
    <i style={{ position: "absolute", left: 0, top: 86, width: LC, height: 1, background: "#f0ece7" }} />
    <Bulle y={108} h={108} de={d[0]} moi heure="8 h 42" lignes={["Quand livre-t-on", "Roux Conseil ?"]} /><Bulle y={228} h={108} de={d[1]} heure="8 h 51" lignes={["Je regarde", "et je vous dis."]} /><Bulle y={404} h={76} de={d[2]} heure="11 h 58" lignes={["Jeudi, je crois."]} />
    {ecrit.map(([a, b], k) => <Ecrit key={k} y={b === d[2] ? 404 : 228} de={a} a={b} />)}
    <div style={{ position: "absolute", left: 28, top: 530, width: LC - 56, height: 48, borderRadius: 24, boxShadow: "inset 0 0 0 1px #ebe6e1" }}><Plus size={18} strokeWidth={1.8} color="#a29d98" style={{ position: "absolute", left: 16, top: 15 }} /><T x={46} y={23.5} t={15} c="#a9a49f">Message</T><Mic size={17} strokeWidth={1.8} color="#a29d98" style={{ position: "absolute", right: 18, top: 15 }} /></div>
  </div>
);

/* ── 2 · La question part à un collègue. Il s'arrête. ── */
const XC = 920;
export const Collegue: React.FC = () => {
  const t = useI(), A = G.collegue, Z = G.cherche; if (t < A || t >= Z) return null;
  const x = 640 + (XC - 640) * glisse(t, A + 54);
  return <PlanI de={A} a={Z}><Recul s={(1 + 0.42 * entre(t, A)) * fuit(t, Z)}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x - LC / 2}px,${360 - HC / 2}px)`, opacity: borne((t - A + 0.6) / 2.6) }}><Messagerie d={[A + 12, A + 46, 9999]} ecrit={[[A + 30, A + 46]]} /></div>
    <Deux de={A + 64} a={Z + 20} x={84} y={286} t={62} un="Quelqu’un arrête" deux="ce qu’il fait." retard={7} />
  </Recul></PlanI>;
};

/* ── 3 · Il cherche : trois endroits, trois écrans qui ne se parlent pas ── */
const LE = 1003, HE = 571, SURLIGNE: React.CSSProperties = { background: "#fff4ec", boxShadow: "inset 0 0 0 1.6px #f0905a" };
const COURRIERS: [string, string, string][] = [["Papeteries Dumas", "Re : commande Roux Conseil", "10 nov."], ["Anne-Marie Roux", "Date de livraison ?", "9 nov."], ["Dépôt", "Planning de la semaine", "6 nov."], ["Papeteries Dumas", "Confirmation de commande", "2 nov."], ["Anne-Marie Roux", "Devis signé", "28 oct."], ["Alice Morel", "Roux Conseil, point projet", "27 oct."], ["Route Express", "Créneaux de livraison", "23 oct."]];
const Courrier: React.FC<{ de: number }> = ({ de }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LE, height: HE, background: "#fff", color: ENCRE, overflow: "hidden" }}>
    <span style={{ position: "absolute", left: 0, top: 0, width: LE, height: 64, background: "#fbf9f7", borderBottom: "1px solid #ece7e1" }} /><T x={26} y={32} t={19} g={600} e={-0.02}>Boîte de réception</T><T x={208} y={33} t={14} c="#94755f" g={500}>214 non lus</T>
    <span style={{ position: "absolute", left: 640, top: 14, width: 338, height: 37, borderRadius: 9, background: "#fff", boxShadow: "inset 0 0 0 1px #e6e0da" }}><Search size={15} color="#8f8a85" style={{ position: "absolute", left: 13, top: 11 }} /><Saisie x={38} y={18.5} t={15.5} de={de} v="roux conseil" /></span>
    <i style={{ position: "absolute", left: 382, top: 64, width: 1, height: 507, background: "#ece7e1" }} />
    {COURRIERS.map(([q, s, d], k) => <div key={k} style={{ position: "absolute", left: 0, top: 65 + k * 73, width: 382, height: 73, borderBottom: "1px solid #f1ede8", ...(k ? {} : SURLIGNE) }}><T x={26} y={26} t={15.4} g={600} c={k ? "#3c3936" : ENCRE}>{q}</T><T x={358} y={26} t={13} c="#a09b96" a="d">{d}</T><T x={26} y={49} t={14.4} c="#77726d">{s}</T></div>)}
    <T x={420} y={112} t={25} g={600} e={-0.03}>Re : commande Roux Conseil</T><T x={420} y={145} t={14.4} c="#8b8680">Papeteries Dumas, à Rémi Lambert</T><i style={{ position: "absolute", left: 420, top: 172, width: 540, height: 1, background: "#f0ece7" }} />
    {["Bonjour,", "Les articles sont partis.", "Pour le jour de livraison,", "voyez avec votre dépôt."].map((l, k) => <T key={l} x={420} y={[206, 244, 282, 310][k]} t={18.5} c="#3f3c39">{l}</T>)}
  </div>
);
const COLS: [string, number][] = [["Client", 214], ["Devis", 122], ["Articles", 110], ["Dépôt", 120], ["Livraison", 190], ["Transporteur", 207]];
const LIGNES: (string | 0)[][] = [["Lemaire SAS", "D-0309", "38", "Nord", "18 nov.", "Route Express"], ["Atelier Bertin", "D-0307", "60", "Sud", "17 nov.", "Route Express"], ["Garage Perrin", "D-0305", "8", "Nord", 0, 0], ["Cabinet Vasseur", "D-0304", "24", "Nord", "13 nov.", "Loca Pro"], ["Imprimerie Colin", "D-0302", "90", "Sud", "12 nov.", "Route Express"], ["Maison Leroux", "D-0301", "12", "Sud", 0, 0], ["Fleurs Dumont", "D-0298", "6", "Nord", "10 nov.", "Loca Pro"], ["Transports Girard", "D-0296", "140", "Nord", "9 nov.", "Loca Pro"], ["Studio Nadal", "D-0295", "6", "Sud", "9 nov.", "Route Express"], ["Hôtel du Parc", "D-0290", "48", "Nord", "4 nov.", "Route Express"], ["Boulangerie Petit", "D-0288", "15", "Sud", "3 nov.", "Loca Pro"]];
const Tableau: React.FC<{ de: number }> = ({ de }) => { const X = COLS.reduce<number[]>((a, [, l], k) => [...a, a[k] + l], [40]), H = 34, t = useI(), vu = t >= de + 11; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: LE, height: HE, background: "#fbf9f7", color: ENCRE, overflow: "hidden" }}>
    <T x={24} y={29} t={18} g={600}>Planning du dépôt</T><T x={190} y={29.5} t={14} c="#94755f" g={500}>version 7</T><span style={{ position: "absolute", left: 726, top: 12, width: 253, height: 34, borderRadius: 8, background: "#fff", boxShadow: "inset 0 0 0 1px #e6e0da" }}><Search size={14} color="#8f8a85" style={{ position: "absolute", left: 12, top: 10 }} /><Saisie x={35} y={17} t={15} de={de} v="roux conseil" /></span>
    <span style={{ position: "absolute", left: 0, top: 58, width: LE, height: 28, background: "#f4f0eb", borderTop: "1px solid #ece7e1" }}>{COLS.map((_, k) => <T key={k} x={(X[k] + X[k + 1]) / 2} y={14} t={11.5} c="#8f8983" a="c">{"ABCDEF"[k]}</T>)}</span>
    <span style={{ position: "absolute", left: 0, top: 86, width: 40, height: 457, background: "#f4f0eb" }} /><span style={{ position: "absolute", left: 40, top: 86, width: 963, height: 457, background: "#fff" }} />
    {vu && <span style={{ position: "absolute", left: 40, top: 86 + H, width: 963, height: H, ...SURLIGNE }} />}
    {Array.from({ length: 14 }, (_, r) => <React.Fragment key={r}><i style={{ position: "absolute", left: 0, top: 86 + r * H, width: LE, height: 1, background: "#ece7e1" }} />{r < 13 && <T x={20} y={86 + H / 2 + r * H} t={11.4} c="#a29d97" a="c">{r + 1}</T>}</React.Fragment>)}
    {X.map((x, k) => <i key={k} style={{ position: "absolute", left: x, top: 58, width: 1, height: 485, background: "#ece7e1" }} />)}
    {COLS.map(([c], k) => <T key={c} x={X[k] + 12} y={86 + H / 2} t={14} g={650}>{c}</T>)}
    {["Roux Conseil", "D-0312", "18", "Nord", "à confirmer ?", ""].map((v, k) => <T key={k} x={X[k] + 12} y={86 + H * 1.5} t={14.4} g={vu ? 550 : 450} c={vu && k === 4 ? "#d9642a" : "#2c2a28"}>{v}</T>)}
    {LIGNES.map((L, r) => L.map((v, k) => v ? <T key={`${r}${k}`} x={X[k] + 12} y={86 + H * (2.5 + r)} t={14} c={k ? "#5b5854" : "#2c2a28"} g={k ? 400 : 450}>{v}</T> : null))}
    <span style={{ position: "absolute", left: 0, top: 543, width: LE, height: 28, background: "#f4f0eb", borderTop: "1px solid #e6e0d9" }}><i style={{ position: "absolute", left: 40, top: 0, width: 104, height: 28, background: "#fff" }} />{["Novembre", "Octobre", "Septembre"].map((m, k) => <T key={m} x={92 + k * 96} y={14} t={12} a="c" g={k ? 450 : 600} c={k ? "#8f8983" : ENCRE}>{m}</T>)}</span>
  </div>); };
/** Un logiciel d'il y a vingt ans : des boutons, des cases, un résultat à moitié. */
const Case: React.FC<{ x: number; y: number; l: number; nom: string; v?: string; children?: React.ReactNode }> = ({ x, y, l, nom, v, children }) => <><T x={x} y={y} t={13.4} c="#6b665f">{nom}</T><span style={{ position: "absolute", left: x, top: y + 13, width: l, height: 32, background: "#fff", boxShadow: "inset 0 0 0 1px #cfc8bf" }}>{v && <T x={10} y={16} t={14.6} c="#4b4741">{v}</T>}{children}</span></>;
const Ancien: React.FC<{ de: number }> = ({ de }) => { const t = useI(), vu = t >= de + 14, XA = [24, 130, 520, 640, 800]; return (
  <div style={{ position: "absolute", left: 0, top: 0, width: LE, height: HE, background: "#f1ede7", color: ENCRE, overflow: "hidden" }}>
    <span style={{ position: "absolute", left: 0, top: 0, width: LE, height: 42, background: "#e6e0d8", borderBottom: "1px solid #d3ccc2" }} /><T x={24} y={21} t={15} g={600} c="#4b4741">Gestion de stock 4.2 — Consultation des sorties</T><T x={LE - 24} y={21} t={14} a="d" c="#8d867d">—　□　×</T>
    <span style={{ position: "absolute", left: 0, top: 43, width: LE, height: 52, borderBottom: "1px solid #dbd4ca" }}>{[Save, Printer, RefreshCw, Search].map((I, k) => <span key={k} style={{ position: "absolute", left: 24 + k * 46, top: 9, width: 38, height: 34, background: "#f8f5f0", boxShadow: "inset 0 0 0 1px #cfc8bf", display: "grid", placeItems: "center" }}><I size={16} strokeWidth={1.7} color="#6b665f" /></span>)}{["Fichier", "Édition", "Stock", "Éditions", "Outils", "Aide"].map((m, k) => <T key={m} x={240 + k * 82} y={26} t={14} c="#5f5a53">{m}</T>)}</span>
    <Case x={24} y={122} l={360} nom="Client"><Saisie x={10} y={16} t={15.4} de={de} v="ROUX CONSEIL" /></Case><Case x={410} y={122} l={170} nom="Dépôt" v="NORD"><ChevronDown size={15} color="#6b665f" style={{ position: "absolute", right: 9, top: 9 }} /></Case><Case x={606} y={122} l={170} nom="Du" v="01/11/2026" /><Case x={802} y={122} l={177} nom="Au" v="30/11/2026" />
    <span style={{ position: "absolute", left: 24, top: 194, width: 955, height: 312, background: "#fff", boxShadow: "inset 0 0 0 1px #cfc8bf" }} /><span style={{ position: "absolute", left: 25, top: 195, width: 953, height: 36, background: "#e9e4dc" }} />
    {["Code", "Désignation", "Quantité", "Sortie", "Livraison"].map((c, k) => <T key={c} x={XA[k] + 14} y={213} t={13.6} g={600} c="#5f5a53">{c}</T>)}
    {vu && [["BUR-040", "BUREAU REGLABLE", "6", "PREVUE", "SEM. 48"], ["CHA-112", "CHAISE DE REUNION", "8", "PREVUE", "SEM. 48"], ["CAI-007", "CAISSON A TIROIRS", "4", "PREVUE", "SEM. 48"]].map((L, r) => <React.Fragment key={r}>{!r && <span style={{ position: "absolute", left: 25, top: 231, width: 953, height: 40, ...SURLIGNE }} />}<i style={{ position: "absolute", left: 25, top: 271 + r * 40, width: 953, height: 1, background: "#ece7e0" }} />{L.map((v, k) => <T key={k} x={XA[k] + 14} y={251 + r * 40} t={14.6} c={k === 4 && !r ? "#d9642a" : "#3f3c38"} g={k === 4 && !r ? 600 : 420}>{v}</T>)}</React.Fragment>)}
    <span style={{ position: "absolute", left: 0, top: 530, width: LE, height: 41, background: "#e6e0d8", borderTop: "1px solid #d3ccc2" }}><T x={24} y={20} t={13.4} c="#6b665f">{vu ? "3 lignes trouvées. Jour de livraison non renseigné." : "Prêt"}</T></span>
  </div>); };
/** Trois écrans sur une même table ; la caméra passe de l'un à l'autre et s'arrête net sur chacun. À l'arrêt, un seul est visible. */
const DE = 1180;
export const Cherche: React.FC = () => {
  const t = useI(), T0 = G.cherche, Z = G.crois; if (t < T0 || t >= Z) return null;
  const A = T0 + 38, C = T0 + 80, s = (1 + 0.44 * entre(t, T0)) * fuit(t, Z), monde = -DE * (glisse(t, A) + glisse(t, C));
  const mot = (d: number) => ({ k: piste(t, [[d, 0.2], [d + 2, 0.34], [d + 3.5, 0.6], [d + 5, 0.85], [d + 7, 0.97], [d + 10, 1], [d + 14, 1]]), o: borne((t - d - 0.5) / 2) });
  const Ecran = ({ n, d, m, x = LE / 2, children }: { n: number; d: number; m: string; x?: number; children: React.ReactNode }) => <div style={{ position: "absolute", left: 640 + n * DE - LE / 2, top: 360 - HE / 2, width: LE, height: HE }}><i style={{ position: "absolute", inset: 0, borderRadius: 24, boxShadow: "0 0 0 1px rgba(60,40,25,.1), 0 2px 6px rgba(70,45,25,.05), 0 44px 90px -40px rgba(70,45,25,.36)" }} /><div style={{ position: "absolute", inset: 0, clipPath: "inset(0 round 24px)" }}>{children}<Aube de={d - 3} cx={26} cy={66} duree={10} /></div><Etiquette x={x} y={HE / 2 + 92} t={38} {...mot(d)}>{m}</Etiquette></div>;
  return <PlanI de={T0} a={Z}><Recul s={s}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateX(${monde}px)` }}>
    {t < A + 22 && Ecran({ n: 0, d: T0 + 6, m: "Dans ses mails.", x: 692, children: <Courrier de={T0 + 4} /> })}
    {t > A + 1 && t < C + 22 && Ecran({ n: 1, d: A + 9, m: "Dans un tableau.", children: <Tableau de={A + 9} /> })}
    {t > C + 1 && Ecran({ n: 2, d: C + 9, m: "Dans un autre logiciel.", children: <Ancien de={C + 9} /> })}
  </div></Recul></PlanI>;
};

/* ── 4 · Trois heures plus tard : « Jeudi, je crois. » ── */
export const Crois: React.FC = () => {
  const t = useI(), A = G.crois, Z = G.si; if (t < A || t >= Z) return null;
  return <PlanI de={A} a={Z}><Recul s={1 + 0.3 * entre(t, A)} dy={monte(t, Z)}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${XC - LC / 2}px,${360 - HC / 2}px)`, opacity: borne((t - A + 0.6) / 2.6) }}><Messagerie d={[-99, -99, A + 36]} ecrit={[[A + 16, A + 36]]} /></div>
    <Deux de={A + 5} a={Z + 20} x={84} y={286} t={57} un="Trois heures plus tard," deux="« je crois »." retard={38} />
  </Recul></PlanI>;
};

/* ── 5 · « Et si vous demandiez au logiciel ? » ── */
export const Si: React.FC = () => { const t = useI(), a = G.si, e = arrive(t, a + 18, 9); return <PlanI de={a} a={G.voici}><Recul s={(1 + 0.42 * entre(t, a)) * fuit(t, G.voici)}>
  <div style={{ ...CENTRE, ...TITRE, fontSize: 66, gap: 18 }}><span style={{ display: "flex", gap: 13 }}>{["Et", "si", "vous", "demandiez"].map((m, k) => <M key={m} de={a + 1 + k * 3.8} dy={26}>{m}</M>)}</span><span style={{ display: "inline-flex", alignItems: "center", height: 73, padding: "0 25px", borderRadius: 10, background: "#f77332", color: "#fffaf0", fontSize: 44, fontWeight: 600, letterSpacing: "-.055em", opacity: borne((t - a - 18 + 0.4) / 1.8), transform: `translateX(${(1 - e) * 30}px) scale(${0.84 + 0.16 * e})`, transformOrigin: "0 50%" }}>au logiciel ?</span></div></Recul></PlanI>; };
