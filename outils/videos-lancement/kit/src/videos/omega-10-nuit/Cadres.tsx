import { Bot, CalendarCheck, Check, FileText, Globe, Mail, MessageSquare, Moon, Send, UserRoundCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { AvecCharte, CHIFFRE, GEANT, PIXEL, Plan } from "../../kit/theme";
import { abs, AGENTS, Badge, Bloc, Bulle, Cadre, Clairiere, Courbe, Dans, Demande, ECHANGES, Fleche, Grain, Icone, Lecture, Mot, N, Onde, Partage, Paysage, Points, Titre, titre, TRANCHES, Tuile } from "./Pieces";
import { Logiciel, Petite, ui } from "./Fenetres";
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
const C2 = () => (<><Paysage nom="nuit" flou={9} zoom={1.06} dy={150} /><Points o={0.4} />
  <Deux y={360} pas={1.27}>{["Et il reste encore", <>tout ça<span style={{ width: 336, height: 122, borderRadius: 61, border: "9px solid #fff", boxSizing: "border-box", overflow: "hidden", margin: "0 20px 0 22px", display: "flex", gap: 7, alignItems: "center", justifyContent: "center", background: "#dfe4ec", boxShadow: "0 10px 26px rgba(20,32,52,.28)", position: "relative" }}><span style={{ display: "flex", gap: 8, filter: "url(#file)" }}><Petite genre="releve" w={142} nu /><Petite genre="facture" w={142} nu /><Petite genre="reponse" w={142} nu /></span><AbsoluteFill style={{ borderRadius: 52, boxShadow: "inset 0 5px 14px rgba(20,32,52,.35)" }} /></span>à traiter.</>]}</Deux>
  <svg width="0" height="0"><filter id="file" x="-10%" width="120%"><feGaussianBlur stdDeviation="3.4 0" /></filter></svg></>);
// d'après playbook 3, 7,4 s
const C3 = () => (<><Paysage nom="nuit" flou={13} zoom={1.12} dy={190} /><Points o={0.36} />
  <div style={{ ...abs(-400, 368, 2070, 378), borderRadius: 86, background: "linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.44))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.55), 0 30px 70px rgba(20,32,52,.2)", backdropFilter: "blur(20px)" }}><div style={{ ...abs(33, 32, 2004, 218), borderRadius: 60, background: "#f8f8f6", boxShadow: "0 3px 12px rgba(20,32,52,.06)" }} /></div>
  <div style={{ ...titre, position: "absolute", right: 1920 - 1010, top: 468, fontSize: 79, fontWeight: 500 }}>Préparez le travail de demain matin</div>
  <div style={{ ...titre, ...abs(1196, 437, 396, 145), borderRadius: 34, background: "linear-gradient(180deg,#33343b,#25262b)", color: "#fff", display: "grid", placeItems: "center", fontSize: 55, boxShadow: "0 10px 22px rgba(20,24,34,.25)" }}>Confier</div>
  <div style={{ ...titre, position: "absolute", right: 1920 - 1452, top: 660, display: "flex", gap: 58, fontSize: 42, fontWeight: 500, color: "#4a4e55" }}>{([[MessageSquare, "Demandes"], [FileText, "Factures"], [UserRoundCheck, "Clients"]] as const).map(([I, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 14 }}><I size={38} strokeWidth={2} />{t}</span>)}</div><Fleche x={1540} y={678} t={86} /></>);
// d'après playbook 3, 9,0 s
const C4 = () => (<><Paysage nom="nuit" flou={26} zoom={1.3} dy={230} /><Points o={0.24} />
  <Petite genre="stock" x={1700} y={-96} w={330} flou={7} /><Petite genre="reponse" x={1420} y={-116} w={318} flou={4} /><Petite genre="commande" x={1140} y={-50} w={306} />
  <Petite genre="releve" x={1000} y={66} w={300} /><Petite genre="facture" x={896} y={214} w={312} /><Petite genre="reponse" x={816} y={376} w={324} /><Petite genre="nuit" x={738} y={538} w={336} /><Petite genre="commande" x={650} y={698} w={350} /><Petite genre="releve" x={532} y={862} w={366} />
  <Petite genre="stock" x={320} y={868} w={400} flou={3.5} /><Petite genre="facture" x={30} y={808} w={420} flou={6} /><Petite genre="reponse" x={-250} y={716} w={440} flou={9} />
  <div style={{ ...titre, position: "absolute", left: 122, top: 150, fontSize: 84, color: blanc, textShadow: ombre }}>Vous dormez,<div style={{ fontFamily: PIXEL, fontWeight: 400, fontSize: 66, letterSpacing: "-0.045em", marginTop: 26 }}>le travail avance</div></div></>);
// d'après playbook 3, 10,5 s
const ROUE = [[UserRoundCheck, "#12a594"], [MessageSquare, "#5e9bf6"], [FileText, "#ffffff"], [Send, "#8b7bf0"], [UserRoundCheck, "#12a594"], [MessageSquare, "#5e9bf6"]] as const;
const C5 = () => (<AbsoluteFill style={{ background: "#fcfcfe" }}><div style={{ ...abs(420, 400, 560, 420), borderRadius: "50%", background: "rgba(80,150,250,.13)", filter: "blur(90px)" }} /><div style={{ ...abs(1000, 300, 640, 460), borderRadius: "50%", background: "rgba(120,110,240,.11)", filter: "blur(100px)" }} /><Grain />
  <Deux y={64} t={70} c={N.encre} pas={1.11}>{["Tout sera prêt", <><Mot>à votre arrivée.</Mot><Bloc t={70} /></>]}</Deux>
  <div style={{ ...abs(672, 520, 756, 158), borderRadius: 46, background: "linear-gradient(90deg,rgba(236,243,255,.95),rgba(248,250,255,.96) 40%,rgba(238,238,252,.95))", boxShadow: "inset 0 0 0 1.5px #fff, 0 26px 56px rgba(60,80,140,.18), 0 3px 10px rgba(60,80,140,.08)" }}><span style={{ ...abs(163, 0, 2, 158), background: "rgba(255,255,255,.9)" }} /><Bot size={66} strokeWidth={1.7} style={{ position: "absolute", left: 52, top: 45 }} /><span style={{ ...abs(134, 76, 92, 5), backgroundImage: "radial-gradient(circle at 2.500px 2.500px,#7aa6f5 0 1.700px,transparent 2.200px)", backgroundSize: "9px 5px" }} /><span style={{ ...abs(160, 73, 11, 11), borderRadius: 9, background: N.vif, boxShadow: "0 0 12px rgba(47,116,245,.7)" }} /><div style={{ ...titre, ...abs(382, 52), fontSize: 54, fontWeight: 600 }}>Factures lues</div></div>
  {ROUE.map(([I, c], i) => { const k = Math.abs(i - 2), t = k ? 104 : 114; return <span key={i} style={{ ...abs(960 - t / 2, 598 - t / 2 + (i - 2) * 149, t, t), borderRadius: t, background: k ? c : "#fff", display: "grid", placeItems: "center", opacity: [1, 0.72, 0.34, 0.16][k], filter: k ? `blur(${[0, 0.8, 2.4, 4][k]}px)` : undefined, boxShadow: "0 12px 28px rgba(50,70,120,.18)" }}><I size={t * 0.47} strokeWidth={2.1} color={k ? "#fff" : N.vif} /></span>; })}</AbsoluteFill>);
// d'après playbook 3, 12,6 s
const C6 = () => (<><Paysage nom="nuit" flou={34} zoom={1.25} dy={215} /><Voile c="linear-gradient(180deg,rgba(24,34,58,.52),rgba(24,34,58,.34))" />
  {Array.from({ length: 70 }, (_, i) => { const y = 252 - 200 * random(`y${i}`) ** 1.5, e = 1 - (252 - y) / 235, x = 960 + 62 * (random(`x${i}`) - 0.5) * e; return <span key={i} style={{ ...abs(Math.round(x / 7) * 7, Math.round(y / 7) * 7, 6, 6), background: i % 3 ? "#5b97ff" : "#a9c9ff", opacity: 0.9 * e * e }} />; })}
  <div style={{ ...abs(790, 210, 340, 340), borderRadius: "50%", background: "rgba(64,130,255,.55)", filter: "blur(60px)" }} />
  <div style={{ position: "absolute", left: 846, top: 262, transform: "perspective(900px) rotateX(14deg) rotateY(-9deg) rotate(-4deg)" }}><div style={{ position: "relative", width: 228, height: 228, borderRadius: 50, background: "#1744ad", transform: "translate(5px,9px)" }} /><Tuile t={228} style={{ position: "absolute", left: 0, top: 0, boxShadow: "inset 0 5px 7px rgba(255,255,255,.55), inset 0 -8px 14px rgba(12,46,140,.45), 0 0 60px rgba(70,136,255,.6)" }} /><div style={{ ...abs(0, 0, 228, 116), borderRadius: "50px 50px 120px 120px / 50px 50px 40px 40px", background: "linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.03))" }} /></div></>);
// d'après playbook 3, 14,4 s
const Anneaux = () => { const o: React.ReactNode[] = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 100; i++) { const x = 252 + i * 14.16, y = 262 + j * 14.16, dx = (x - 960) / 640, dy = (y - 540) / 252, r = Math.hypot(dx, dy), a = Math.abs(dx) / Math.max(r, 0.01), v = Math.exp(-(((r - 0.9) / 0.13) ** 2)) * Math.min(1, Math.max(0, (a - 0.22) / 0.5)); if (v > 0.07) o.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={5.7 * Math.sqrt(v)} fill="#2a6cf0" opacity={0.22 + 0.6 * v} />); } return <svg width="1920" height="1080" style={{ position: "absolute" }}>{o}</svg>; };
const C7 = () => (<><Paysage nom="matin" trame /><Anneaux />
  <div style={{ ...titre, ...abs(556, 442, 808, 194), borderRadius: 97, background: "linear-gradient(180deg,rgba(255,255,255,.68),rgba(248,250,244,.56))", backdropFilter: "blur(20px) saturate(1.2)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.75), 0 26px 60px rgba(40,60,50,.2)", display: "flex", alignItems: "center", justifyContent: "center", gap: 32, fontSize: 122 }}><Tuile t={120} />Omega<Badge t={54}>6 h</Badge></div></>);
const Ouvert: React.FC<{ z?: number; volet?: number }> = ({ z = 1, volet }) => <div style={{ position: "absolute", left: 340, top: 210, transform: `scale(${z})`, transformOrigin: "100% 0" }}><Logiciel volet={volet} /></div>;
// d'après playbook 3, 16,0 s
const C8 = () => (<><Clairiere /><Titre>Le matin, vous ouvrez Omega</Titre><Ouvert /><Fleche x={1322} y={1046} t={42} /></>);
// d'après playbook 3, 17,0 s
const C9 = () => (<><Clairiere /><Ouvert z={7.7} /><Voile c="linear-gradient(180deg,#e9eef2 0,#e9eef2 190px,rgba(233,238,242,0) 209px)" /><Titre>Un clic sur<Dans icone={<Icone i={Moon} />}>Cette nuit</Dans></Titre><Onde x={1128} y={674} r={181} fort /><Fleche x={1160} y={712} t={110} /></>);
// d'après playbook 3, 18,8 s
const C10 = () => (<><Clairiere /><Titre><Dans icone={<Tuile t={50} style={{ boxShadow: "none" }} />}>Omega</Dans>a préparé<Dans icone={<Icone i={Check} />}>29 éléments</Dans></Titre><Ouvert volet={1} /><Fleche x={1470} y={362} t={50} /></>);
// d'après playbook 3, 21,0 s
const C11 = () => (<><Clairiere /><Titre><Badge t={26}>22 h – 6 h</Badge>Le travail, heure par heure</Titre><Cadre x={330} y={247} w={828} h={598}><Courbe /></Cadre><Onde x={604} y={786} r={62} fort /><Fleche x={842} y={622} t={50} /><Bulle x={1250} y={634}>29 éléments · <Mot>avant 6 h</Mot></Bulle></>);
// d'après playbook 3, 23,2 s
const C12 = () => (<><Clairiere /><Titre>Vos factures, déjà lues</Titre><Cadre x={470} y={205} w={808} h={740}><Lecture /></Cadre><Onde x={866} y={372} r={46} /><Fleche x={878} y={384} t={50} /><Bulle x={1310} y={519}><Mot>12 factures</Mot> lues</Bulle></>);
// d'après playbook 3, 25,2 s
const C13 = () => (<><Clairiere /><Titre><Badge t={26}>4 agents</Badge>Chacun a fait sa part</Titre><Cadre x={301} y={301} w={886} h={482}><Partage /></Cadre><Onde x={806} y={538} r={58} /><Fleche x={818} y={572} t={50} /><Bulle x={1240} y={538}><Mot>8 messages</Mot> rédigés</Bulle></>);
// d'après playbook 3, 27,2 s
const C14 = () => (<><Clairiere /><Titre>Chaque réponse est rédigée<Dans><span style={{ display: "flex", gap: 9, margin: "0 -10px" }}><Icone i={Mail} t={46} fond="#111316" /><Icone i={MessageSquare} t={46} /><Icone i={Globe} t={46} fond="#12a594" /></span></Dans></Titre>
  <Cadre x={304} y={236} w={446} h={648} tour={-5.2} bord={13}><div style={{ transform: "scale(.945)", transformOrigin: "0 0" }}><Demande e={ECHANGES[0]} /></div></Cadre><Cadre x={1171} y={236} w={446} h={648} tour={5.2} bord={13}><div style={{ transform: "scale(.945)", transformOrigin: "0 0" }}><Demande e={ECHANGES[2]} /></div></Cadre><Cadre x={724} y={202} w={473} h={684}><Demande e={ECHANGES[1]} chiffres /></Cadre>
  <Onde x={1060} y={828} r={57} /><Fleche x={1074} y={836} t={52} /><Bulle x={1240} y={906}><Mot>3 réponses</Mot> · prêtes à partir</Bulle></>);
// d'après playbook 3, 29,0 s
const Accord = () => (<div style={{ ...abs(0, 0, 491, 824), padding: "16px 22px", fontSize: 20 }}>
  <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 27, fontWeight: 600 }}><Icone i={CalendarCheck} t={40} />À valider ce matin</div>
  <div style={{ display: "flex", margin: "10px 0 0", borderBottom: `2px solid ${N.filet}`, fontSize: 21.5 }}>{["Éléments", "La nuit"].map((t, i) => <span key={t} style={{ flex: 1, textAlign: "center", padding: "7px 0 13px", fontWeight: i ? 600 : 500, color: i ? N.encre : N.clair, borderBottom: i ? `4px solid ${N.accent}` : undefined, marginBottom: -3 }}>{t}</span>)}</div>
  <div style={{ fontSize: 21.5, fontWeight: 600, margin: "17px 0 11px" }}>Prêts à 6 h</div>
  <div style={{ display: "flex", gap: 13 }}>{[["29", "éléments", "à valider"], ["4", "agents", "au travail"], ["0", "envoi", "sans vous"]].map(([a, b, c]) => <div key={b} style={{ flex: 1, height: 104, boxSizing: "border-box", borderRadius: 23, border: "2px solid #e3e6ec", background: "linear-gradient(170deg,#fbfcfe,#eff2f8)", padding: "12px 14px", fontSize: 17.5, color: "#4b5058", lineHeight: 1.12 }}><div style={{ fontFamily: CHIFFRE, fontSize: 30, color: N.encre, fontWeight: 500 }}>{a}</div>{b}<br />{c}</div>)}</div>
  <div style={{ fontSize: 21.5, fontWeight: 600, margin: "19px 0 0" }}>Par tranche de deux heures</div>
  <div style={{ display: "flex", height: 178, alignItems: "flex-end" }}>{TRANCHES.map(([t, n], i) => <div key={t} style={{ flex: 1, textAlign: "center", fontSize: 16.5 }}><div style={{ color: N.encre, marginBottom: 6 }}>{n}</div><div style={{ width: 46, height: n * 8.2, margin: "0 auto 9px", borderRadius: 6, background: i === 2 ? N.accent : "#a9c6fb" }} /><div style={{ color: "#5d626a", fontSize: 15.5 }}>{t}</div></div>)}</div>
  <div style={{ fontSize: 21.5, fontWeight: 600, margin: "21px 0 12px" }}>Répartition</div>
  <div style={{ display: "flex", height: 12, borderRadius: 7, overflow: "hidden" }}>{[41, 28, 21, 10].map((v, i) => <span key={v} style={{ width: `${v}%`, background: [N.accent, "#5b93fa", "#a3c3fb", "#d3e2fd"][i] }} />)}</div>
  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 9, fontSize: 16.8, color: "#5d626a" }}>{[["41 %", "factures"], ["28 %", "messages"], ["21 %", "relances"], ["10 %", "réponses"]].map(([a, b]) => <span key={b} style={{ letterSpacing: "-0.025em" }}><b style={{ color: N.encre, fontWeight: 600 }}>{a}</b> {b}</span>)}</div>
  <div style={{ fontSize: 21.5, fontWeight: 600, margin: "20px 0 6px" }}>Agents</div>
  {[AGENTS[0], AGENTS[1], AGENTS[3]].map((a) => <div key={a.nom} style={{ height: 33, display: "flex", alignItems: "center", gap: 14, fontSize: 18.5 }}><a.icone size={21} color={N.vif} /><span style={{ flex: 1 }}>{a.nom}</span><span style={{ width: 132, height: 8, borderRadius: 5, background: "#e9ebef" }}><span style={{ display: "block", width: `${(a.n / 12) * 100}%`, height: 8, borderRadius: 5, background: N.accent }} /></span><span style={{ width: 52, textAlign: "right" }}>{a.n}</span></div>)}
  <div style={{ ...abs(22, 757, 447, 50), borderRadius: 13, background: "#e6efff", display: "flex", alignItems: "center", padding: "0 18px", fontSize: 19, fontWeight: 600 }}><span style={{ flex: 1 }}>Rien n’est parti</span><span style={{ color: N.accent }}>Vous décidez</span></div>
</div>);
const C15 = () => (<><Clairiere /><Titre>Rien ne part<Dans icone={<Icone i={Check} />}>sans vous</Dans></Titre><Cadre x={650} y={185} w={527} h={860}><Accord /></Cadre><Onde x={1106} y={281} r={57} /><Fleche x={1150} y={318} t={54} /><Bulle x={1230} y={335}>Un clic pour <Mot>valider</Mot>, un pour <Mot>corriger</Mot></Bulle></>);
// d'après playbook 3, 31,0 s
const NOEUDS: [string, string, number, number, number, 1 | -1][] = [["Factures", "12 lues", 245, 311, 300, -1], ["Demandes", "3 réponses", 151, 552, 296, -1], ["Clients inactifs", "8 messages", 208, 793, 366, -1], ["La nuit", "de 22 h à 6 h", 1483, 311, 300, 1], ["À valider", "29 éléments", 1470, 552, 310, 1], ["Relances", "6 écrites", 1473, 793, 300, 1]];
const C16 = () => (<><Clairiere /><Titre y={114} t={62}><span>Tout est prêt. Vous <Mot>validez.</Mot></span></Titre>
  <svg width="1920" height="1080" style={{ position: "absolute" }}><defs><filter id="lu" x="-400%" y="-400%" width="900%" height="900%"><feGaussianBlur stdDeviation="9" /></filter></defs>{NOEUDS.map(([n, , x, y, w, s], i) => { const x1 = s < 0 ? x + w - 6 : x + 6, x0 = 960 + s * 284, y0 = 540 + Math.sign(y - 552) * 62, d = `M${x0},${y0} C${x0 + s * 70},${y0 + (y - y0) * 0.62} ${x1 - s * 120},${y} ${x1},${y}`; return <g key={n} fill="none"><path d={d} stroke="#8ea6d4" strokeWidth="2.6" opacity=".8" />{[0.5 + (i % 3) * 0.1, 0.9].map((u) => <g key={u}><path d={d} pathLength={1} stroke="#2f74f5" strokeWidth="6.5" strokeLinecap="round" strokeDasharray=".17 2" strokeDashoffset={0.17 - u} opacity=".9" /><path d={d} pathLength={1} stroke="#5b93fa" strokeWidth="36" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-u} filter="url(#lu)" opacity=".5" /><path d={d} pathLength={1} stroke="#2263e6" strokeWidth="16" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-u} /><path d={d} pathLength={1} stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray=".001 2" strokeDashoffset={-u} /></g>)}</g>; })}</svg>
  {NOEUDS.map(([n, d, x, y, w]) => <div key={n} style={{ ...titre, ...abs(x, y - 54, w, 108), borderRadius: 54, background: "linear-gradient(180deg,#fff,#fafbfc)", boxShadow: "0 14px 34px rgba(40,52,70,.13), 0 1px 4px rgba(40,52,70,.08)", display: "flex", alignItems: "center", gap: 23, padding: "0 16px", fontSize: 35 }}><span style={{ width: 74, height: 74, borderRadius: 74, background: "#e3edff", display: "grid", placeItems: "center", flex: "none" }}><span style={{ width: 19, height: 19, borderRadius: 19, background: N.vif }} /></span><span>{n}<div style={{ fontSize: 26, fontWeight: 500, color: "#80858d", letterSpacing: "-0.025em", marginTop: 5 }}>{d}</div></span></div>)}
  <div style={{ ...titre, ...abs(656, 455, 608, 170), borderRadius: 85, background: "#fff", boxShadow: "0 24px 60px rgba(47,116,245,.30), 0 2px 8px rgba(47,116,245,.12)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, fontSize: 78 }}><Tuile t={106} />Omega<Badge t={38}>29</Badge></div></>);
// d'après playbook 3, 33,3 s
const VERT = "#173a2c";
const C17 = () => (<><Paysage nom="jour" trame /><Deux y={196} c={VERT} pas={1.1}>{["La nuit, Omega prépare.", <>Le matin, vous validez.<Bloc t={84} c={VERT} /></>]}</Deux></>);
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
const E9 = () => <Tableau z={3.02} x={-3160} y={-1610} />;

/** L'ordre du film : la vidéo suivie garde la colonne, les exemples s'y insèrent. */
const P = [C1, C2, E1, E2, E3, C3, E4, E5, E6, E7, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, E8, E9, C16, C17, C18];
export const DUREE_NUIT = T * P.length;
export const Cadres10: React.FC = () => <AbsoluteFill style={ui}><AvecCharte charte="ref3">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
