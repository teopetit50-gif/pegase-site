import { CalendarDays, Check, FileText, Mail, MessageSquare, Moon, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { AvecCharte, GEANT, INTER, PIXEL, Plan } from "../../kit/theme";
import { abs, Badge, Bloc, Clairiere, Dans, Fleche, Grain, Mot, N, Onde, Paysage, Points, Titre, titre, Tuile } from "./Pieces";
import { Fiche } from "./Cartes";
import { Courbe, Devis, Echange, Ecran, Etiquette, Eventail, Fenetre, Lue, Mini, Panneau, Sources, V } from "./Ecrans";

/**
 * FILM 10, « Du travail en moins » : le travail préparé pendant la nuit, validé le matin.
 * Calqué sur playbook 3 seul, plan par plan (`recherche/qui-copie-quoi.md`). La seconde copiée est notée devant chaque plan. Son paysage éteint devient 22 h, son paysage clair 6 h.
 * Tailles, places et nombre de lignes relevés sur elle au pixel.
 * Données : écran « Agents · Cette nuit » publié sur omegaai.fr (29 éléments, quatre agents, de 22 h à 6 h).
 */
const T = 60, blanc = "#ffffff", ombre = "0 3px 16px rgba(20,32,52,.28)";
const Voile: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const Deux: React.FC<{ y: number; t?: number; c?: string; pas?: number; children: [React.ReactNode, React.ReactNode] }> = ({ y, t = 84, c = blanc, pas = 1.12, children }) => <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: y, fontSize: t, color: c, textAlign: "center" }}>{children.map((l, i) => <div key={i} style={{ height: t * pas, display: "flex", alignItems: "center", justifyContent: "center", textShadow: c === blanc ? ombre : undefined }}>{l}</div>)}</div>;

// d'après playbook 3, 1,5 s
const C1 = () => (<><Paysage nom="nuit" trame />
  <svg width="1920" height="1080" style={{ position: "absolute" }}><path d="M-10,752 C520,742 1160,716 1500,596 C1690,528 1826,392 1930,206" fill="none" stroke="#fff" strokeWidth="9" opacity=".18" /><path d="M-10,752 C520,742 1160,716 1500,596 C1690,528 1826,392 1930,206" fill="none" stroke="#fff" strokeWidth="2.6" opacity=".92" /><circle cx="1500" cy="596" r="26" fill="#fff" opacity=".2" /><circle cx="1500" cy="596" r="9" fill="#fff" /></svg>
  <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 174, textAlign: "center", fontSize: 58, color: blanc, textShadow: ombre }}>Vos équipes sont rentrées. Il est</div>
  <div style={{ ...GEANT, position: "absolute", left: 0, right: 0, top: 218, textAlign: "center", fontSize: 346, color: blanc, whiteSpace: "nowrap", textShadow: "0 6px 26px rgba(20,32,52,.25)" }}>22 h 00</div></>);
// d'après playbook 3, 4,3 s
const C2 = () => (<><Paysage nom="nuit" flou={9} zoom={1.06} dy={150} /><Points o={0.4} />
  <Deux y={360} pas={1.27}>{["Et il reste encore", <>tout ça<span style={{ width: 336, height: 122, borderRadius: 61, border: "9px solid #fff", boxSizing: "border-box", overflow: "hidden", margin: "0 20px 0 22px", display: "flex", gap: 7, alignItems: "center", justifyContent: "center", background: "#dfe4ec", boxShadow: "0 10px 26px rgba(20,32,52,.28)", position: "relative" }}><span style={{ display: "flex", gap: 12, filter: "url(#file)" }}>{[0, 2, 3].map((n) => <Fiche key={n} n={n} w={206} nu />)}</span><AbsoluteFill style={{ borderRadius: 52, boxShadow: "inset 0 5px 14px rgba(20,32,52,.35)" }} /></span>à traiter.</>]}</Deux>
  <svg width="0" height="0"><filter id="file" x="-10%" width="120%"><feGaussianBlur stdDeviation="3.4 0" /></filter></svg></>);
// d'après playbook 3, 7,4 s
const C3 = () => (<><Paysage nom="nuit" flou={13} zoom={1.12} dy={190} /><Points o={0.36} />
  <div style={{ ...abs(-400, 368, 2070, 378), borderRadius: 86, background: "linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.44))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.55), 0 30px 70px rgba(20,32,52,.2)", backdropFilter: "blur(20px)" }}><div style={{ ...abs(33, 32, 2004, 218), borderRadius: 60, background: "#fafbfe", boxShadow: "0 3px 12px rgba(20,32,52,.06)" }} /></div>
  <div style={{ ...titre, position: "absolute", right: 1920 - 1010, top: 468, fontSize: 79, fontWeight: 500 }}>Préparez le travail de demain matin</div>
  <div style={{ ...titre, ...abs(1196, 437, 396, 145), borderRadius: 34, background: "linear-gradient(180deg,#33343b,#25262b)", color: "#fff", display: "grid", placeItems: "center", fontSize: 55, boxShadow: "0 10px 22px rgba(20,24,34,.25)" }}>Confier</div>
  <div style={{ ...titre, position: "absolute", right: 1920 - 1452, top: 660, display: "flex", gap: 58, fontSize: 42, fontWeight: 500, color: "#4a4e55" }}>{([[MessageSquare, "Demandes"], [FileText, "Factures"], [UserRoundCheck, "Clients"]] as const).map(([I, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 14 }}><I size={38} strokeWidth={2} />{t}</span>)}</div><Fleche x={1540} y={678} t={86} /></>);
// d'après playbook 3, 9,0 s
const C4 = () => (<><Paysage nom="nuit" flou={26} zoom={1.3} dy={230} /><Points o={0.24} /><Echange />
  {([[1690, -70, 330, "devis", 7, -16], [1424, -92, 300, "courbe", 6, -10], [1150, -84, 288, "liste", 2.4, 0], [1003, 62, 294, "bord", 0, 0], [898, 212, 309, "facture", 0, 0], [819, 372, 322, "liste", 0, 0], [742, 536, 331, "nuit", 0, 0], [656, 696, 338, "messages", 0, 0], [539, 852, 346, "nuit", 0, 0], [348, 880, 344, "devis", 3.5, 0], [64, 812, 330, "courbe", 6, 8], [-226, 716, 340, "bord", 9, 14]] as const).map(([x, y, w, n, f, r], i) => <Mini key={i} x={x} y={y} w={w} n={n} flou={f} a={r} />)}
  <div style={{ ...titre, position: "absolute", left: 122, top: 153, fontSize: 84, color: blanc, textShadow: ombre }}>Vous dormez,<div style={{ fontFamily: PIXEL, fontWeight: 400, fontSize: 74, letterSpacing: "-0.045em", marginTop: 22 }}>tout avance</div></div></>);
// d'après playbook 3, 10,5 s
const ROUE = [UserRoundCheck, MessageSquare, FileText, Mail, UserRoundCheck, MessageSquare];
const C5 = () => (<AbsoluteFill style={{ background: "#fcfcfe" }}><div style={{ ...abs(420, 400, 560, 420), borderRadius: "50%", background: "rgba(80,150,250,.13)", filter: "blur(90px)" }} /><div style={{ ...abs(1000, 300, 640, 460), borderRadius: "50%", background: "rgba(80,150,250,.1)", filter: "blur(100px)" }} /><Grain />
  <Deux y={64} t={70} c={N.encre} pas={1.11}>{["Tout sera prêt", <><Mot>à votre arrivée.</Mot><Bloc t={70} /></>]}</Deux>
  <div style={{ ...abs(672, 520, 756, 158), borderRadius: 46, background: "linear-gradient(90deg,rgba(236,243,255,.95),rgba(248,250,255,.96) 40%,rgba(236,243,255,.95))", boxShadow: "inset 0 0 0 1.5px #fff, 0 26px 56px rgba(60,80,140,.18), 0 3px 10px rgba(60,80,140,.08)" }}><span style={{ ...abs(163, 0, 2, 158), background: "rgba(255,255,255,.9)" }} /><Moon size={60} strokeWidth={1.7} color="#8b929c" style={{ position: "absolute", left: 52, top: 49 }} /><span style={{ ...abs(134, 76, 92, 5), backgroundImage: "radial-gradient(circle at 2.500px 2.500px,#7aa6f5 0 1.700px,transparent 2.200px)", backgroundSize: "9px 5px" }} /><span style={{ ...abs(160, 73, 11, 11), borderRadius: 9, background: N.vif, boxShadow: "0 0 12px rgba(47,116,245,.7)" }} /><div style={{ ...titre, ...abs(382, 52), fontSize: 54, fontWeight: 600 }}>Factures lues</div></div>
  {ROUE.map((I, i) => { const k = Math.abs(i - 2), t = k ? 104 : 114; return <span key={i} style={{ ...abs(960 - t / 2, 598 - t / 2 + (i - 2) * 149, t, t), borderRadius: t, background: "#fff", display: "grid", placeItems: "center", opacity: [1, 0.86, 0.5, 0.25][k], filter: k ? `blur(${[0, 0.8, 2.4, 4][k]}px)` : undefined, boxShadow: "0 12px 28px rgba(50,70,120,.18)" }}><I size={t * 0.47} strokeWidth={2.1} color={k ? "#8b929c" : N.vif} /></span>; })}</AbsoluteFill>);
// d'après playbook 3, 12,6 s
const C6 = () => (<><Paysage nom="nuit" flou={34} zoom={1.25} dy={215} /><Voile c="linear-gradient(180deg,rgba(9,28,82,.55),rgba(9,28,82,.36))" />
  {Array.from({ length: 70 }, (_, i) => { const y = 252 - 200 * random(`y${i}`) ** 1.5, e = 1 - (252 - y) / 235, x = 960 + 62 * (random(`x${i}`) - 0.5) * e; return <span key={i} style={{ ...abs(Math.round(x / 7) * 7, Math.round(y / 7) * 7, 6, 6), background: i % 3 ? "#5b97ff" : "#a9c9ff", opacity: 0.9 * e * e }} />; })}
  <div style={{ ...abs(790, 210, 340, 340), borderRadius: "50%", background: "rgba(64,130,255,.55)", filter: "blur(60px)" }} />
  <div style={{ position: "absolute", left: 846, top: 262, transform: "perspective(900px) rotateX(14deg) rotateY(-9deg) rotate(-4deg)" }}><div style={{ position: "relative", width: 228, height: 228, borderRadius: 50, background: "#1744ad", transform: "translate(5px,9px)" }} /><Tuile t={228} style={{ position: "absolute", left: 0, top: 0, boxShadow: "inset 0 5px 7px rgba(255,255,255,.55), inset 0 -8px 14px rgba(12,46,140,.45), 0 0 60px rgba(70,136,255,.6)" }} /><div style={{ ...abs(0, 0, 228, 116), borderRadius: "50px 50px 120px 120px / 50px 50px 40px 40px", background: "linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.03))" }} /></div></>);
// d'après playbook 3, 14,4 s
const Anneaux = () => { const o: React.ReactNode[] = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 100; i++) { const x = 252 + i * 14.16, y = 262 + j * 14.16, dx = (x - 960) / 640, dy = (y - 540) / 252, r = Math.hypot(dx, dy), a = Math.abs(dx) / Math.max(r, 0.01), v = Math.exp(-(((r - 0.9) / 0.13) ** 2)) * Math.min(1, Math.max(0, (a - 0.22) / 0.5)); if (v > 0.07) o.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={5.7 * Math.sqrt(v)} fill="#2a6cf0" opacity={0.22 + 0.6 * v} />); } return <svg width="1920" height="1080" style={{ position: "absolute" }}>{o}</svg>; };
const C7 = () => (<><Paysage nom="matin" trame /><Anneaux />
  <div style={{ ...titre, ...abs(556, 442, 808, 194), borderRadius: 97, background: "linear-gradient(180deg,rgba(255,255,255,.68),rgba(248,250,244,.56))", backdropFilter: "blur(20px) saturate(1.2)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.75), 0 26px 60px rgba(40,60,50,.2)", display: "flex", alignItems: "center", justifyContent: "center", gap: 32, fontSize: 122 }}><Tuile t={120} />Omega<Badge t={54}>6 h</Badge></div></>);
// d'après playbook 3, 16,0 s : la fenêtre entière, 1282 × 765
const FEN = { x: 319, y: 212, k: 1.25 };
const C8 = () => (<><Clairiere /><Titre y={121}>Le matin, vous ouvrez Omega</Titre><Echange /><Fenetre {...FEN} /><Fleche x={1330} y={1064} t={44} /></>);
// d'après playbook 3, 17,0 s : le même écran, 7 fois plus grand, sur le bouton du film
const C9 = () => (<><Clairiere /><Echange /><Fenetre x={-5585} y={240} k={7} /><Titre>Un clic sur <Dans icone={<Tuile t={50} style={{ boxShadow: "none" }} />}>Omega</Dans></Titre><Onde x={1114} y={688} r={183} fort /><Fleche x={1160} y={722} t={112} /></>);
// d'après playbook 3, 18,8 s : le panneau ouvert dans la fenêtre
const C10 = () => (<><Clairiere /><Titre><Dans icone={<Tuile t={50} style={{ boxShadow: "none" }} />}>Omega</Dans>a préparé <Dans icone={<span style={{ width: 50, height: 50, borderRadius: 11, background: "linear-gradient(180deg,#223a72,#0f2150)", display: "grid", placeItems: "center" }}><Moon size={29} color="#fff" strokeWidth={2.1} /></span>}>29 éléments</Dans></Titre><Echange /><Fenetre {...FEN}><Panneau x={760} y={84} w={248} h={520} /></Fenetre><Fleche x={1462} y={352} t={48} /></>);
/** La pastille des titres : « NUIT » quand Omega travaille, « MATIN » quand vous validez. */
const Moment: React.FC<{ children: string }> = ({ children }) => <Badge t={25}>{children}</Badge>;
// d'après playbook 3, 21,0 s
const C11 = () => (<><Clairiere /><Titre y={121}><Moment>NUIT</Moment>Le travail, heure par heure</Titre><Ecran x={331} y={246} w={829} h={598}><Courbe /></Ecran><Onde x={600} y={784} r={46} /><Fleche x={842} y={614} t={44} /><Etiquette x={1250} y={632}>12 factures · <V>17 messages</V></Etiquette></>);
// d'après playbook 3, 23,2 s : la facture lue, le total surligné
const C12 = () => (<><Clairiere /><Titre y={121}>Vos factures sont lues</Titre><Ecran x={470} y={205} w={808} h={742}><Lue /></Ecran><Onde x={1000} y={628} r={44} /><Fleche x={1010} y={646} t={48} /><Etiquette x={1310} y={628}><V>2 496,00 €</V> à régler</Etiquette></>);
// d'après playbook 3, 25,2 s
const C13 = () => (<><Clairiere /><Titre y={121}><Moment>NUIT</Moment>Chacun a fait sa part</Titre><Ecran x={301} y={301} w={886} h={482} m={10}><Sources /></Ecran><Onde x={842} y={530} r={56} /><Fleche x={856} y={556} t={52} /><Etiquette x={1238} y={530}><V>8 messages</V> rédigés</Etiquette></>);
// d'après playbook 3, 27,2 s
const C14 = () => (<><Clairiere /><Titre>Chaque réponse est rédigée<span style={{ height: 74, borderRadius: 37, background: "#fff", padding: "0 14px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 8px 22px rgba(40,52,70,.12), 0 1px 3px rgba(40,52,70,.08)" }}>{([[Mail, N.vif, "#fff"], [MessageSquare, "#17306b", "#fff"], [UserRoundCheck, "#dfeafe", N.accent]] as const).map(([I, f, c]) => <span key={f} style={{ width: 48, height: 48, borderRadius: 11, background: f, display: "grid", placeItems: "center" }}><I size={28} strokeWidth={2.2} color={c} /></span>)}</span></Titre><Eventail /><Onde x={866} y={808} r={56} /><Fleche x={886} y={790} t={52} /><Etiquette x={1240} y={890}><V>17</V> messages rédigés</Etiquette></>);
// d'après playbook 3, 29,2 s
const C15 = () => (<><Clairiere /><Titre><Moment>MATIN</Moment>Rien ne part sans<Dans icone={<span style={{ width: 50, height: 50, borderRadius: 11, background: "#e4edff", display: "grid", placeItems: "center" }}><Check size={32} strokeWidth={3} color={N.vif} /></span>}>votre accord</Dans></Titre><Ecran x={650} y={186} w={525} h={858} m={14}><Devis /></Ecran><Onde x={1064} y={977} r={54} /><Fleche x={1092} y={992} t={50} /><Etiquette x={1230} y={977}>Vous validez, <V>il part</V></Etiquette></>);
// d'après playbook 3, 31,2 s : le nom au centre, six pilules à deux lignes
const NOEUDS: [string, string, number, number, number, 1 | -1][] = [["Factures", "12 lues", 240, 254, 300, -1], ["Messages", "17 rédigés", 162, 498, 312, -1], ["Devis", "D-0314", 242, 741, 268, -1], ["Commandes", "BC-0119", 1486, 254, 338, 1], ["Livraisons", "BL-0871", 1452, 498, 318, 1], ["Ventes", "F-2053", 1477, 741, 284, 1]];
const C16 = () => (<><Clairiere /><Titre y={114} t={66}><span>Tout est prêt. Vous validez.<Bloc t={66} /></span></Titre>
  <svg width="1920" height="1080" style={{ position: "absolute" }}>{NOEUDS.map(([n, , x, y, w, s], i) => { const x1 = s < 0 ? x + w - 4 : x + 4, y1 = y + 54, r = i % 3, x0 = r === 1 ? 960 + s * 306 : 960 + s * 272, y0 = r === 1 ? 541 : r ? 614 : 468; return <path key={n} d={`M${x1},${y1} C${x1 - s * 78},${y1} ${x0 + s * 44},${y0 + (r === 1 ? 0 : r ? 68 : -68)} ${x0},${y0}`} fill="none" stroke="#6f97ea" strokeWidth="3" />; })}</svg>
  {NOEUDS.map(([n, d, x, y, w]) => <div key={n} style={{ ...titre, ...abs(x, y, w, 109), borderRadius: 55, background: "#fff", boxShadow: "0 16px 34px rgba(40,52,70,.12), 0 1px 4px rgba(40,52,70,.07)", display: "flex", alignItems: "center", gap: 21, paddingLeft: 18 }}><span style={{ width: 74, height: 74, borderRadius: 74, background: "rgba(47,116,245,.11)", display: "grid", placeItems: "center" }}><i style={{ width: 20, height: 20, borderRadius: 20, background: N.vif }} /></span><span><div style={{ fontSize: 36 }}>{n}</div><div style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.025em", color: N.gris, marginTop: 6 }}>{d}</div></span></div>)}
  <div style={{ ...abs(608, 441, 704, 196), borderRadius: 98, border: "2.5px solid rgba(47,116,245,.5)", boxShadow: "0 0 26px rgba(47,116,245,.3), inset 0 0 26px rgba(47,116,245,.22)" }} />
  <div style={{ ...titre, ...abs(648, 451, 624, 176), borderRadius: 88, background: "#fff", boxShadow: "0 26px 56px rgba(47,116,245,.32), 0 0 34px rgba(47,116,245,.2)", display: "flex", alignItems: "center", justifyContent: "center", gap: 28, fontSize: 82 }}><Tuile t={108} />Omega<Badge t={38}>ERX</Badge></div></>);
// d'après playbook 3, 33,3 s
const C17 = () => (<><Paysage nom="jour" trame /><Deux y={196} c={N.encre} pas={1.1}>{["La nuit, Omega prépare.", <>Le matin, vous validez.<Bloc t={84} c={N.encre} /></>]}</Deux></>);
// d'après playbook 3, 36,0 s
const C18 = () => (<><Paysage nom="jour" trame dy={-26} /><div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 302, height: 110, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, fontSize: 100 }}><Tuile t={93} />Omega<Badge t={45}>ERX</Badge></div>
  <div style={{ ...titre, ...abs(631, 480, 658, 139), borderRadius: 70, background: "linear-gradient(180deg,#4585f8,#2a6cf0)", boxShadow: "inset 0 0 0 2.5px rgba(255,255,255,.45), inset 0 3px 10px rgba(255,255,255,.25), 0 22px 46px rgba(30,70,150,.3)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 21, fontSize: 47, fontWeight: 500 }}><CalendarDays size={40} strokeWidth={2.2} style={{ marginRight: -4 }} />Réserver un appel<i style={{ width: 3, height: 66, borderRadius: 3, background: "rgba(255,255,255,.75)" }} />Offert</div>
  <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", fontSize: 44, fontWeight: 500, letterSpacing: "-0.035em" }}>omegaai.fr</div></>);

/** L'ordre de playbook 3, d'un bout à l'autre : dix-huit plans, rien d'autre. */
const P = [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18];
export const DUREE_NUIT = T * P.length;
export const Cadres10: React.FC = () => <AbsoluteFill style={{ fontFamily: INTER, letterSpacing: "-0.018em", color: N.encre, whiteSpace: "nowrap", lineHeight: 1.2, fontWeight: 500 }}><AvecCharte charte="nuit">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
