import { FileText, MessageSquare, Moon, Send, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { AvecCharte, GEANT, INTER, PIXEL, Plan } from "../../kit/theme";
import { abs, Badge, Bloc, Clairiere, Dans, Fleche, Grain, Mot, N, Onde, Paysage, Points, Titre, titre, Tuile } from "./Pieces";
import { Accord, Agents, Avis, Bulles, Fiche, Lue, Prepare, Total } from "./Cartes";
import { Atelier, Blanc, Bleu, Depot, Feuille, Tableau } from "./Exemples";

/**
 * FILM 10, « Du travail en moins » : le travail préparé pendant la nuit, validé le matin.
 * Chaque plan part d'un plan précis, noté devant : la référence 3 de playbook-gtm, ou un exemple d'EXEMPLES.md. Le paysage éteint de la référence devient 22 h, son paysage clair 6 h.
 * Tailles de texte mesurées sur elle : 58 px au-dessus d'une interface, 84 px sur un paysage. Jamais plus.
 * Données : écran « Agents · Cette nuit » publié sur omegaai.fr (29 éléments, quatre agents, de 22 h à 6 h).
 */
const T = 60, blanc = "#ffffff", ombre = "0 3px 16px rgba(20,32,52,.28)";
const Voile: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const Deux: React.FC<{ y: number; t?: number; c?: string; pas?: number; children: [React.ReactNode, React.ReactNode] }> = ({ y, t = 84, c = blanc, pas = 1.12, children }) => <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: y, fontSize: t, color: c, textAlign: "center" }}>{children.map((l, i) => <div key={i} style={{ height: t * pas, display: "flex", alignItems: "center", justifyContent: "center", textShadow: c === blanc ? ombre : undefined }}>{l}</div>)}</div>;

// d'après playbook 3, 1,5 s
const C1 = () => (<><Paysage nom="nuit" trame />
  <svg width="1920" height="1080" style={{ position: "absolute" }}><path d="M-10,466 C520,440 1120,372 1500,196 C1660,122 1800,48 1930,-14" fill="none" stroke="#fff" strokeWidth="9" opacity=".18" /><path d="M-10,466 C520,440 1120,372 1500,196 C1660,122 1800,48 1930,-14" fill="none" stroke="#fff" strokeWidth="2.6" opacity=".92" /><circle cx="1500" cy="196" r="26" fill="#fff" opacity=".2" /><circle cx="1500" cy="196" r="9" fill="#fff" /></svg>
  <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 174, textAlign: "center", fontSize: 58, color: blanc, textShadow: ombre }}>Vos équipes sont rentrées. Il est</div>
  <div style={{ ...GEANT, position: "absolute", left: 0, right: 0, top: 218, textAlign: "center", fontSize: 346, color: blanc, whiteSpace: "nowrap", textShadow: "0 6px 26px rgba(20,32,52,.25)" }}>22 h 00</div></>);
// d'après playbook 3, 4,3 s
const C2 = () => (<><Paysage nom="nuit" flou={9} zoom={1.06} dy={150} bleu="soir" /><Points o={0.4} />
  <Deux y={360} pas={1.27}>{["Et il reste encore", <>tout ça<span style={{ width: 336, height: 122, borderRadius: 61, border: "9px solid #fff", boxSizing: "border-box", overflow: "hidden", margin: "0 20px 0 22px", display: "flex", gap: 7, alignItems: "center", justifyContent: "center", background: "#dfe4ec", boxShadow: "0 10px 26px rgba(20,32,52,.28)", position: "relative" }}><span style={{ display: "flex", gap: 12, filter: "url(#file)" }}>{[0, 2, 3].map((n) => <Fiche key={n} n={n} w={206} nu />)}</span><AbsoluteFill style={{ borderRadius: 52, boxShadow: "inset 0 5px 14px rgba(20,32,52,.35)" }} /></span>à traiter.</>]}</Deux>
  <svg width="0" height="0"><filter id="file" x="-10%" width="120%"><feGaussianBlur stdDeviation="3.4 0" /></filter></svg></>);
// d'après playbook 3, 7,4 s
const C3 = () => (<><Paysage nom="nuit" flou={13} zoom={1.12} dy={190} bleu="soir" /><Points o={0.36} />
  <div style={{ ...abs(-400, 368, 2070, 378), borderRadius: 86, background: "linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.44))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.55), 0 30px 70px rgba(20,32,52,.2)", backdropFilter: "blur(20px)" }}><div style={{ ...abs(33, 32, 2004, 218), borderRadius: 60, background: "#fafbfe", boxShadow: "0 3px 12px rgba(20,32,52,.06)" }} /></div>
  <div style={{ ...titre, position: "absolute", right: 1920 - 1010, top: 468, fontSize: 79, fontWeight: 500 }}>Préparez le travail de demain matin</div>
  <div style={{ ...titre, ...abs(1196, 437, 396, 145), borderRadius: 34, background: "linear-gradient(180deg,#33343b,#25262b)", color: "#fff", display: "grid", placeItems: "center", fontSize: 55, boxShadow: "0 10px 22px rgba(20,24,34,.25)" }}>Confier</div>
  <div style={{ ...titre, position: "absolute", right: 1920 - 1452, top: 660, display: "flex", gap: 58, fontSize: 42, fontWeight: 500, color: "#4a4e55" }}>{([[MessageSquare, "Demandes"], [FileText, "Factures"], [UserRoundCheck, "Clients"]] as const).map(([I, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 14 }}><I size={38} strokeWidth={2} />{t}</span>)}</div><Fleche x={1540} y={678} t={86} /></>);
// d'après playbook 3, 9,0 s
const C4 = () => (<><Paysage nom="nuit" flou={26} zoom={1.3} dy={230} bleu="soir" /><Points o={0.24} />
  {([[1640, -92, 420, 7], [1330, -60, 400, 3.5], [1150, 78, 392, 0], [1010, 228, 400, 0], [880, 384, 430, 0], [770, 560, 420, 0], [610, 716, 430, 0], [420, 868, 450, 2.5], [60, 930, 480, 7]] as const).map(([x, y, w, f], i) => <Fiche key={i} n={[3, 2, 5, 1, 0, 4, 2, 3, 1][i]} x={x} y={y} w={w} flou={f} bleu={i === 4} />)}
  <div style={{ ...titre, position: "absolute", left: 122, top: 150, fontSize: 84, color: blanc, textShadow: ombre }}>Vous dormez,<div style={{ fontFamily: PIXEL, fontWeight: 400, fontSize: 66, letterSpacing: "-0.045em", marginTop: 26 }}>le travail avance</div></div></>);
// d'après playbook 3, 10,5 s
const ROUE = [UserRoundCheck, MessageSquare, FileText, Send, UserRoundCheck, MessageSquare];
const C5 = () => (<AbsoluteFill style={{ background: "#fcfcfe" }}><div style={{ ...abs(420, 400, 560, 420), borderRadius: "50%", background: "rgba(80,150,250,.13)", filter: "blur(90px)" }} /><div style={{ ...abs(1000, 300, 640, 460), borderRadius: "50%", background: "rgba(80,150,250,.1)", filter: "blur(100px)" }} /><Grain />
  <Deux y={64} t={70} c={N.encre} pas={1.11}>{["Tout sera prêt", <><Mot>à votre arrivée.</Mot><Bloc t={70} /></>]}</Deux>
  <div style={{ ...abs(672, 520, 756, 158), borderRadius: 46, background: "linear-gradient(90deg,rgba(236,243,255,.95),rgba(248,250,255,.96) 40%,rgba(236,243,255,.95))", boxShadow: "inset 0 0 0 1.5px #fff, 0 26px 56px rgba(60,80,140,.18), 0 3px 10px rgba(60,80,140,.08)" }}><span style={{ ...abs(163, 0, 2, 158), background: "rgba(255,255,255,.9)" }} /><Moon size={60} strokeWidth={1.7} color="#8b929c" style={{ position: "absolute", left: 52, top: 49 }} /><span style={{ ...abs(134, 76, 92, 5), backgroundImage: "radial-gradient(circle at 2.500px 2.500px,#7aa6f5 0 1.700px,transparent 2.200px)", backgroundSize: "9px 5px" }} /><span style={{ ...abs(160, 73, 11, 11), borderRadius: 9, background: N.vif, boxShadow: "0 0 12px rgba(47,116,245,.7)" }} /><div style={{ ...titre, ...abs(382, 52), fontSize: 54, fontWeight: 600 }}>Factures lues</div></div>
  {ROUE.map((I, i) => { const k = Math.abs(i - 2), t = k ? 104 : 114; return <span key={i} style={{ ...abs(960 - t / 2, 598 - t / 2 + (i - 2) * 149, t, t), borderRadius: t, background: "#fff", display: "grid", placeItems: "center", opacity: [1, 0.86, 0.5, 0.25][k], filter: k ? `blur(${[0, 0.8, 2.4, 4][k]}px)` : undefined, boxShadow: "0 12px 28px rgba(50,70,120,.18)" }}><I size={t * 0.47} strokeWidth={2.1} color={k ? "#8b929c" : N.vif} /></span>; })}</AbsoluteFill>);
// d'après playbook 3, 12,6 s
const C6 = () => (<><Paysage nom="nuit" flou={34} zoom={1.25} dy={215} bleu="soir" /><Voile c="linear-gradient(180deg,rgba(9,28,82,.55),rgba(9,28,82,.36))" />
  {Array.from({ length: 70 }, (_, i) => { const y = 252 - 200 * random(`y${i}`) ** 1.5, e = 1 - (252 - y) / 235, x = 960 + 62 * (random(`x${i}`) - 0.5) * e; return <span key={i} style={{ ...abs(Math.round(x / 7) * 7, Math.round(y / 7) * 7, 6, 6), background: i % 3 ? "#5b97ff" : "#a9c9ff", opacity: 0.9 * e * e }} />; })}
  <div style={{ ...abs(790, 210, 340, 340), borderRadius: "50%", background: "rgba(64,130,255,.55)", filter: "blur(60px)" }} />
  <div style={{ position: "absolute", left: 846, top: 262, transform: "perspective(900px) rotateX(14deg) rotateY(-9deg) rotate(-4deg)" }}><div style={{ position: "relative", width: 228, height: 228, borderRadius: 50, background: "#1744ad", transform: "translate(5px,9px)" }} /><Tuile t={228} style={{ position: "absolute", left: 0, top: 0, boxShadow: "inset 0 5px 7px rgba(255,255,255,.55), inset 0 -8px 14px rgba(12,46,140,.45), 0 0 60px rgba(70,136,255,.6)" }} /><div style={{ ...abs(0, 0, 228, 116), borderRadius: "50px 50px 120px 120px / 50px 50px 40px 40px", background: "linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.03))" }} /></div></>);
// d'après playbook 3, 14,4 s
const Anneaux = () => { const o: React.ReactNode[] = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 100; i++) { const x = 252 + i * 14.16, y = 262 + j * 14.16, dx = (x - 960) / 640, dy = (y - 540) / 252, r = Math.hypot(dx, dy), a = Math.abs(dx) / Math.max(r, 0.01), v = Math.exp(-(((r - 0.9) / 0.13) ** 2)) * Math.min(1, Math.max(0, (a - 0.22) / 0.5)); if (v > 0.07) o.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={5.7 * Math.sqrt(v)} fill="#2a6cf0" opacity={0.22 + 0.6 * v} />); } return <svg width="1920" height="1080" style={{ position: "absolute" }}>{o}</svg>; };
const C7 = () => (<><Paysage nom="matin" trame /><Anneaux />
  <div style={{ ...titre, ...abs(556, 442, 808, 194), borderRadius: 97, background: "linear-gradient(180deg,rgba(255,255,255,.68),rgba(248,250,244,.56))", backdropFilter: "blur(20px) saturate(1.2)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.75), 0 26px 60px rgba(40,60,50,.2)", display: "flex", alignItems: "center", justifyContent: "center", gap: 32, fontSize: 122 }}><Tuile t={120} />Omega<Badge t={54}>6 h</Badge></div></>);
// d'après playbook 3, 16,0 s
const C8 = () => (<><Clairiere /><Titre>Le matin, vous ouvrez Omega</Titre><Avis x={370} y={400} /></>);
// d'après playbook 3, 17,0 s
const C9 = () => (<><Clairiere /><div style={{ position: "absolute", inset: 0, transform: "scale(3.1)", transformOrigin: "1500px 470px" }}><Avis x={370} y={400} pres /></div><Voile c="linear-gradient(180deg,#f1f5fc 0,#f1f5fc 186px,rgba(241,245,252,0) 224px)" /><Titre>Un clic suffit</Titre><Onde x={1180} y={572} r={196} fort /><Fleche x={1254} y={652} t={120} /></>);
// d'après playbook 3, 18,8 s
const C10 = () => (<><Clairiere /><Titre><Dans icone={<Tuile t={50} style={{ boxShadow: "none" }} />}>Omega</Dans>a préparé <Mot>29 éléments</Mot></Titre><Prepare x={500} y={262} /></>);
// d'après playbook 3, 21,0 s
const C11 = () => (<><Clairiere /><Titre>Le travail, heure par heure</Titre><Total x={480} y={236} /></>);
// d'après playbook 3, 23,2 s
const C12 = () => (<><Clairiere /><Titre>Vos factures, déjà lues</Titre><Lue x={480} y={300} /></>);
// d'après playbook 3, 25,2 s
const C13 = () => (<><Clairiere /><Titre>Chacun a fait sa part</Titre><div style={{ position: "absolute", left: 0, right: 0, top: 236, display: "grid", placeItems: "center" }}><Agents R={462} /></div></>);
// d'après playbook 3, 27,2 s
const C14 = () => (<><Clairiere /><Titre>Chaque réponse est rédigée</Titre><Bulles x={332} y={380} k={1.12} q="Avez-vous 24 cartouches d’encre noire ?" r="Bonjour, voici notre devis D-0314." /></>);
// d'après playbook 3, 29,0 s
const C15 = () => (<><Clairiere /><Titre>Rien ne part <Mot>sans vous</Mot></Titre><Accord x={420} y={344} /><Fleche x={1396} y={634} t={64} /></>);
// d'après playbook 3, 31,0 s
const NOEUDS: [string, number, number, number, 1 | -1][] = [["12 factures", 214, 380, 372, -1], ["8 messages", 158, 724, 384, -1], ["3 réponses", 1352, 380, 362, 1], ["6 relances", 1398, 724, 356, 1]];
const C16 = () => (<><Clairiere /><Titre y={114} t={62}><span>Tout est prêt. Vous <Mot>validez.</Mot></span></Titre>
  <svg width="1920" height="1080" style={{ position: "absolute" }}><defs><filter id="lu" x="-400%" y="-400%" width="900%" height="900%"><feGaussianBlur stdDeviation="9" /></filter></defs>{NOEUDS.map(([n, x, y, w, s], i) => { const x1 = s < 0 ? x + w - 6 : x + 6, x0 = 960 + s * 284, y0 = 540 + Math.sign(y - 552) * 62, d = `M${x0},${y0} C${x0 + s * 70},${y0 + (y - y0) * 0.62} ${x1 - s * 120},${y} ${x1},${y}`; return <g key={n} fill="none"><path d={d} stroke="#8ea6d4" strokeWidth="2.6" opacity=".8" />{[0.5 + (i % 3) * 0.1, 0.9].map((u) => <g key={u}><path d={d} pathLength={1} stroke="#2f74f5" strokeWidth="6.5" strokeLinecap="round" strokeDasharray=".17 2" strokeDashoffset={0.17 - u} opacity=".9" /><path d={d} pathLength={1} stroke="#5b93fa" strokeWidth="36" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-u} filter="url(#lu)" opacity=".5" /><path d={d} pathLength={1} stroke="#2263e6" strokeWidth="16" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-u} /><path d={d} pathLength={1} stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-u} /></g>)}</g>; })}</svg>
  {NOEUDS.map(([n, x, y, w]) => <div key={n} style={{ ...titre, ...abs(x, y - 62, w, 124), borderRadius: 62, background: "linear-gradient(180deg,#fff,#fafbfc)", boxShadow: "0 14px 34px rgba(40,52,70,.13), 0 1px 4px rgba(40,52,70,.08)", display: "grid", placeItems: "center", fontSize: 48, color: "#5d626b" }}>{n}</div>)}
  <div style={{ ...titre, ...abs(656, 455, 608, 170), borderRadius: 85, background: "#fff", boxShadow: "0 24px 60px rgba(47,116,245,.30), 0 2px 8px rgba(47,116,245,.12)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, fontSize: 78 }}><Tuile t={106} />Omega<Badge t={38}>29</Badge></div></>);
// d'après playbook 3, 33,3 s
const C17 = () => (<><Paysage nom="jour" trame /><Deux y={196} c={N.encre} pas={1.1}>{["La nuit, Omega prépare.", <>Le matin, vous validez.<Bloc t={84} c={N.encre} /></>]}</Deux></>);
// d'après playbook 3, 36,0 s
const C18 = () => (<><Paysage nom="jour" trame dy={-26} /><div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 300, height: 110, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontSize: 96 }}><Tuile t={92} />Omega</div>
  <div style={{ ...titre, ...abs(607, 480, 706, 138), borderRadius: 69, background: "linear-gradient(180deg,#4585f8,#2a6cf0)", boxShadow: "inset 0 0 0 2px rgba(255,255,255,.4), inset 0 3px 10px rgba(255,255,255,.25), 0 22px 46px rgba(30,70,150,.3)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, fontSize: 51 }}>Réserver un audit<span style={{ width: 3, height: 68, background: "rgba(255,255,255,.85)" }} />Offert</div>
  <div style={{ ...titre, position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", fontSize: 38, fontWeight: 600, letterSpacing: "-0.03em", color: "#fff", textShadow: "0 2px 12px rgba(16,40,30,.55)" }}>omegaai.fr</div></>);

// d'après tables 2,2 s
const E1 = () => <Bleu />;
// d'après tables 6,1 s
const E2 = () => <Blanc />;
// d'après tables 7,5 s
const E3 = () => <Blanc reste />;
// d'après ramp 3,1 s
const E4 = () => <Depot />;
// d'après ramp 5,6 s
const E5 = () => <Feuille />;
// d'après northline 0,7 s
const E6 = () => <Atelier />;
// d'après northline 2,95 s
const E7 = () => <Atelier plein />;
// d'après ramp 30,5 s
const E8 = () => <Tableau />;
// d'après ramp 31,6 s
const E9 = () => <Tableau z={2.4} x={-2820} y={-718} />;

/** L'ordre du film : la vidéo suivie garde la colonne, les exemples s'y insèrent. */
const P = [C1, C2, E1, E2, E3, C3, E4, E5, E6, E7, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, E8, E9, C16, C17, C18];
export const DUREE_NUIT = T * P.length;
export const Cadres10: React.FC = () => <AbsoluteFill style={{ fontFamily: INTER, letterSpacing: "-0.018em", color: N.encre, whiteSpace: "nowrap", lineHeight: 1.2, fontWeight: 500 }}><AvecCharte charte="nuit">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
