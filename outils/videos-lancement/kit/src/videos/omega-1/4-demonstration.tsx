import React from "react";
import { AbsoluteFill } from "remotion";
import { FileText, Mail, Package, Warehouse } from "lucide-react";
import { Tuile } from "../../kit/Objets";
import { CARTE } from "../../kit/theme";
import { alpha, Bulle, Carte, E, entre, Entre, Etape, flou, lin, mesure, mix, ombrePilule, Phrase, Pointeur, pr, puis, Roule, sort, suit, TitrePilule, useT } from "./commun";
import { BW, CarteBanque, CarteDocs, CarteMails, CarteStock, CarteVentes, MW, POINT_FIN, surCourbe, SW, VW } from "./cartes";
import { fenetre, MONTE, panneau, PETITE, PointeurMacro } from "./3-revelation";

/** Bord extérieur du liseré, relevé tous les dixièmes : gauche, droite, haut, bas. La même carte change de forme et de contenu. */
const CADRE = [[17.0, 979, 1435, 351, 662], [17.1, 569, 1285, 290, 773], [17.2, 378, 1214, 263, 822], [17.3, 318, 1196, 254, 838], [17.4, 298, 1188, 249, 843], [17.6, 287, 1179, 241, 837], [18.2, 281, 1181, 241, 841], [18.68, 275, 1183, 243, 846], [18.8, 277, 1186, 243, 852], [18.9, 290, 1168, 240, 884], [19.0, 307, 1145, 234, 916], [19.1, 338, 1114, 220, 962], [19.2, 366, 1092, 209, 999], [19.35, 370, 1096, 200, 996], [19.7, 368, 1107, 190, 990], [20.1, 368, 1118, 175, 986], [20.3, 364, 1118, 170, 986], [20.42, 363, 1116, 170, 982], [20.5, 362, 1109, 173, 963], [20.6, 354, 1086, 184, 912], [20.7, 346, 1070, 194, 872], [20.8, 343, 1062, 200, 856], [21.0, 337, 1063, 203, 862], [21.2, 334, 1064, 205, 871], [21.7, 330, 1062, 194, 863], [22.2, 322, 1064, 185, 861], [22.3, 356, 1088, 186, 876], [22.4, 413, 1109, 190, 905], [22.5, 506, 1158, 193, 944], [22.6, 583, 1203, 196, 976], [22.7, 640, 1236, 197, 994], [22.8, 670, 1254, 198, 1002], [23.0, 694, 1269, 198, 1005], [23.8, 690, 1270, 196, 1008]];
const ARRIERE = [[22.2, 322, 1064, 185, 861], [22.3, 312, 1010, 194, 872], [22.4, 294, 905, 211, 882], [22.5, 256, 790, 236, 892], [22.6, 224, 704, 260, 899], [22.7, 202, 654, 274, 900], [22.8, 190, 628, 281, 900], [23.0, 181, 611, 285, 899], [23.8, 178, 612, 284, 902]];
const LIS = 19;
/** Le texte et les cartes s'effacent ensemble vers le papier. */
const FIN = 23.78;

export const Demonstration: React.FC = () => {
  const t = useT(), s = 1 - suit(t, [[23.95, 1], [24.1, 0.92], [24.2, 0.62], [24.3, 0.3], [24.4, 0.1], [24.5, 0]])[0];
  return (<AbsoluteFill style={{ filter: flou(suit(t, [[FIN - 0.05, 0], [23.9, 6], [24.0, 11], [24.1, 14], [24.4, 18]])[0]), opacity: 1 - s }}>
    <Entre de={16.75} a={25}><Cartes /></Entre>
    <Titres />
    <Entre de={14.35} a={16}><PointeurMacro /></Entre>
    <Entre de={17.45} a={24.4}><Pointeur taille={53} de={17.5} a={23.75} tenus={[[19.62, 20.36], [21.14, 22.08], [22.84, 23.8]]} rAnneau={44} cles={[[17.5, 962, 690], [17.6, 945, 590], [17.75, 952, 578], [17.95, 968, 566], [18.2, 984, 557], [18.45, 1066, 543], [18.6, 1096, 539], [18.7, 1086, 528], [18.8, 1028, 488], [18.9, 880, 428], [19.0, 722, 383], [19.1, 624, 383], [19.2, 566, 392], [19.4, 534, 397], [19.66, 520, 396], [20.3, 524, 398], [20.5, 530, 394], [20.8, 518, 411], [20.95, 610, 540], [21.08, 730, 690], [21.16, 771, 714], [22.2, 772, 726], [22.4, 783, 705], [22.6, 926, 673], [22.75, 938, 676], [23.0, 937, 671], [23.8, 940, 676]]} /></Entre>
  </AbsoluteFill>);
};

/* ---------- Les cartes ---------- */
const boite = (g: number[]) => ({ x: g[0], y: g[2], w: g[1] - g[0], h: g[3] - g[2] });
const Cartes: React.FC = () => { const t = useT();
  if (t < 17.02) { /* la petite carte du panneau s'en détache et grandit */
    const p = panneau(t), a = [p.g + PETITE.x * p.k, p.g + (PETITE.x + PETITE.w) * p.k, p.h + PETITE.y * p.k, p.h + (PETITE.y + PETITE.h) * p.k], u = suit(t, [[16.75, 0], [16.8, 0.02], [16.9, 0.13], [17.02, 0.42]])[0], b = [588, 1266, 309, 754].map((v, i) => mix(a[i], v, u)), k = (b[1] - b[0]) / VW;
    return <div style={{ position: "absolute", left: b[0], top: b[2], width: b[1] - b[0], height: b[3] - b[2], borderRadius: 12, overflow: "hidden", background: "#fff", boxShadow: `0 ${20 * u}px ${60 * u}px rgba(20,30,40,.22)` }}><div style={{ transform: `scale(${k})`, transformOrigin: "0 0" }}><CarteVentes v={MONTE} /></div></div>;
  }
  const g = boite(suit(t, CADRE)), kv = (g.w - 2 * LIS) / VW, ov = 1 - pr(t, 18.6, 18.74, lin), os = 1 - pr(t, 20.24, 20.4, lin), ob = 1 - pr(t, 22.38, 22.5, lin), om = pr(t, 22.4, 22.52, lin);
  const [x18, a18] = [suit(t, [[17.95, 665], [18.2, 682], [18.45, 764], [18.6, 792]])[0], pr(t, 18.02, 18.14, lin)], fin = pr(t, 17.62, 17.9);
  const mq: number[] = [suit(t, [[19.95, 211], [20.12, 288]])[0], pr(t, 19.52, 19.66, lin), 322];
  const plan = (largeur: number, o: number, n: React.ReactNode) => (o > 0.01 ? <div style={{ position: "absolute", left: -LIS, top: -LIS, width: largeur, height: 1000, transform: `scale(${g.w / largeur})`, transformOrigin: "0 0", opacity: o, filter: flou((1 - o) * 6) }}>{n}</div> : null);
  return (<>
    {t > 22.2 ? (() => { const b = boite(suit(t, ARRIERE)), v = pr(t, 22.5, 22.9, lin); return <Carte {...b} lis={mix(19, 16, v)} flou={v * 1.1} style={{ filter: flou(v * 1.1) }}><div style={{ position: "absolute", left: -17, top: -17, width: MW, height: 1000, transform: `scale(${b.w / MW})`, transformOrigin: "0 0", opacity: mix(1, 0.86, v) }}><CarteDocs de={22.05} /></div></Carte>; })() : null}
    <Carte {...g} lis={LIS} verre={pr(t, 17.1, 17.3, lin)}>
      {ov > 0 && t < 18.8 ? <div style={{ transform: `scale(${kv})`, transformOrigin: "0 0", filter: flou((1 - ov) * 7) }}><CarteVentes v={MONTE} o={ov}>
        <svg width={860} height={562} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {a18 > 0 ? <><line x1={x18} x2={x18} y1={surCourbe(x18)} y2={472} stroke="#d9707f" strokeWidth="2.5" strokeDasharray="6 5" opacity={a18} /><circle cx={x18} cy={surCourbe(x18)} r="11" fill="#e3243f" stroke="#fff" strokeWidth="4" opacity={a18} /></> : null}
          <circle cx={POINT_FIN[0]} cy={POINT_FIN[1]} r={(26 + 7 * Math.sin(t * 7)) * fin} fill="rgba(227,36,63,.05)" stroke="rgba(227,36,63,.4)" strokeWidth="2.5" opacity={fin} /><circle cx={POINT_FIN[0]} cy={POINT_FIN[1]} r={9.5 * fin} fill="#e3243f" /></svg></CarteVentes></div> : null}
      {t > 18.7 && t < 20.6 ? plan(SW, os, <CarteStock de={18.68} marque={mq} />) : null}
      {t > 20.26 && t < 22.6 ? plan(BW, ob, <CarteBanque de={20.28} />) : null}
      {t > 22.38 ? plan(MW, om, <CarteMails de={22.4} onglet={suit(t, [[22.42, 1], [22.7, 1.7], [22.85, 2]])[0]} />) : null}
    </Carte>
    <Bulle de={17.7} a={18.56} x={1245} y={391} w={458} h={109} titre="Une seule saisie." texte={["Le stock et la comptabilité suivent."]} />
    <Bulle de={19.52} a={20.2} x={1146} y={suit(t, [[19.7, 318], [20.4, 306]])[0]} w={516} h={109} titre="La commande fournisseur est prête." texte={["200 cartouches, 10 ramettes, 150 classeurs."]} />
    <Bulle de={20.94} a={21.96} x={suit(t, [[21, 1139], [22, 1139]])[0]} y={suit(t, [[21.1, 387], [22, 384]])[0]} w={510} h={109} titre={<span style={{ display: "inline-flex", alignItems: "center" }}>Il reste&nbsp;<Roule v={(q) => 12 - 9 * pr(q, 21.12, 21.66, E.doux)} n={2} taille={27} couleur="#d5243f" graisse={600} />&nbsp;lignes à regarder.</span>} texte={["Omega a déjà préparé deux propositions."]} />
    <Bulle de={22.72} x={1341} y={522} w={412} h={104} taille={27} titre={<>La réponse est déjà prête.<br />Vous n’avez qu’à la relire.</>} />
  </>); };

/* ---------- Les titres, d'une seule pilule ---------- */
const TT = 59, OMEGA = <><Tuile taille={49} eclat={0} /><span>Omega</span></>;
const wOmega = 238;
const Jeton: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <div style={{ width: 47, height: 47, borderRadius: 13, background: c, color: "#fff", display: "grid", placeItems: "center", flexShrink: 0 }}>{children}</div>;
const Trait: React.FC = () => { const t = useT(), u = pr(t, 17.36, 17.7, E.doux), p = [[0, 30], [16, 27], [30, 24], [42, 18], [54, 13], [66, 3]], x = 66 * u, q: string[] = []; for (let k = 0; k <= x; k += 2) q.push(`${k} ${suit(k, p)[0].toFixed(1)}`); return <svg width="70" height="36" style={{ overflow: "visible" }}><path d={`M${q.join(" L")}`} fill="none" stroke="#ee453a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>; };
const W_M = 196, W_D = 296;
const GT = { graisse: 650, chasse: -0.053 };
const Titres: React.FC = () => { const t = useT(), vos = mesure("Vos", GT).w * TT, etVos = mesure("et vos", GT).w * TT, g = 0.24 * TT;
  const ombre = "0 3px 16px rgba(20,40,55,.22)";
  const etapes: Etape[] = [
    { de: 14.74, avant: "Cette nuit,", apres: "a travaillé.", w: wOmega, contenu: OMEGA },
    { de: 15.86, apres: "fait le travail.", w: wOmega, contenu: OMEGA, garde: true },
    { de: 17.14, avant: "Vos ventes :", apres: "ce mois-ci.", w: 322, contenu: <><Trait /><span style={{ display: "inline-flex", alignItems: "center" }}><Roule v={(q) => Math.floor((128400 * pr(q, 17.34, 17.86, (x) => 1 - (1 - x) ** 2.2)) / 1000)} n={3} taille={40} pas={0.6} /><span style={{ width: 8 }} /><Roule v={(q) => Math.floor(128400 * pr(q, 17.34, 17.86, (x) => 1 - (1 - x) ** 2.2)) % 1000} zeros n={3} taille={40} pas={0.6} />&nbsp;€</span></> },
    { de: 18.62, avant: "Votre stock :", apres: "sous les yeux.", w: 256, contenu: <><Jeton c="#111113"><Warehouse size={27} /></Jeton><span>2 dépôts</span></> },
    { de: 20.24, avant: "Votre banque :", apres: "rapprochées.", w: 320, contenu: <span>9 lignes sur 12</span> },
    { de: 21.88, apres: "aussi.", w: W_D, contenu: <><Jeton c="#111113"><FileText size={27} /></Jeton><span>documents</span></>, bloc: { w: vos + g + W_M + g + etVos, rendu: (x0, de) => { const u = pr(t, de + 0.1, de + 0.46), xp = x0 + vos + g; return (<>
      <Phrase txt="Vos" x={x0} y={125} taille={TT} {...GT} ombre={ombre} anim={entre(t, de + 0.12, { cad: 0.014, d: 0.34 })} /><Phrase txt="et vos" x={xp + W_M + g} y={125} taille={TT} {...GT} ombre={ombre} anim={entre(t, de + 0.24, { cad: 0.014, d: 0.34 })} />
      <div style={{ position: "absolute", left: mix(xp + 160, xp, u), top: 86, width: W_M, height: 76, borderRadius: 38, background: "#fff", boxShadow: ombrePilule, display: "flex", alignItems: "center", justifyContent: "center", gap: 13, fontFamily: "'Geist'", fontWeight: 600, fontSize: TT * 0.68, letterSpacing: "-0.04em", color: "#101012", opacity: Math.min(1, u * 1.6), transform: `scale(${mix(0.6, 1, u)})`, filter: flou((1 - u) * 6) }}><Jeton c="#ee3d33"><Mail size={27} /></Jeton><span>mails</span></div></>); } } },
  ];
  const f = fenetre(t), coupe = t < 15.98, y = 126;
  if (t < 15.3) return <TitrePilule etapes={etapes} y={y} taille={TT} couleur="#101012" />;
  return (<>{coupe ? <AbsoluteFill style={{ clipPath: `polygon(${Math.max(-10, f.g)}px ${f.h}px,${f.d}px ${f.h}px,${f.d}px 1090px,${Math.max(-10, f.g)}px 1090px)` }}><TitrePilule etapes={etapes} y={y} taille={TT} couleur="#101012" /></AbsoluteFill> : null}
    <AbsoluteFill style={{ clipPath: coupe ? `polygon(-10px -10px,1930px -10px,1930px 1090px,${f.d}px 1090px,${f.d}px ${Math.max(-10, f.h)}px,-10px ${Math.max(-10, f.h)}px)` : undefined }}><TitrePilule etapes={etapes} y={y} taille={TT} /></AbsoluteFill></>); };
export { alpha, CARTE, puis, sort, Package };
