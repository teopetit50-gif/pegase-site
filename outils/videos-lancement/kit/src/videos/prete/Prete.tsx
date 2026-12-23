import React from "react";
import { AbsoluteFill } from "remotion";
import { appui, Carte, chemin, Ecran, Etat, Etiquette, Forme, Guide, mele, passe, plonge, Titres, trajet } from "../../kit/Suite";
import { arrive, borne, Clair, Curseur, Depart, O, Plan, Rond } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge, useT } from "../travail/base";
import { BULLE, Bulle, Coche, DH, DL, Doc, En, ENCRE, EQUIPE, F, GAUCHE, GRANDE, GRIS, Ini, INSTALLE, MESSAGE, Mot, PAUL, PRES, pt, Remi, ROND, ROND2, RYTHME, T, Tape } from "./base";

/** FILM 3 « Votre équipe est prête. », version 2. */
export const IMAGES = T.fin;
const N = 9999;

/* ── 1. Un logiciel quelconque s'installe : du gris, aucune marque. ── */
const PAS: [string, number][] = [["Les postes sont à jour.", 16], ["Les comptes sont créés.", 34], ["Les données sont reprises.", 54]];
const Installation: React.FC<{ f: Forme; t: number }> = ({ f, t }) => { const v = 41 + 21 * arrive(t, 2, 14) + 19 * arrive(t, 20, 14) + 19 * arrive(t, 39, 15), dy = -INSTALLE.h * passe(t, T.message); return <En f={f} dy={dy}>
  <Mot x={40} y={52} c={21} t={GRIS}>Installation</Mot><Mot x={37} y={122} c={86} g={560}><span style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-.05em" }}>{Math.round(v)}</span><span style={{ fontSize: 44, marginLeft: 10, color: GRIS, alignSelf: "flex-end", marginBottom: 12 }}>%</span></Mot>
  <i style={{ position: "absolute", left: 40, top: 196, width: 820, height: 16, borderRadius: 8, background: "#eceded" }} /><i style={{ position: "absolute", left: 40, top: 196, width: 820, height: 16, borderRadius: 8, background: "#5d6166", clipPath: `inset(0 ${820 * (1 - v / 100)}px 0 0 round 8px)` }} />
  {PAS.map(([x, de], k) => <React.Fragment key={x}><i style={{ position: "absolute", left: 40, top: 246 + k * 80, width: 820, height: 1, background: "#eeeff0" }} /><div style={{ position: "absolute", left: 40, top: 246 + k * 80, height: 80, display: "flex", alignItems: "center", gap: 18, fontSize: 25, color: t >= de ? ENCRE : "#a7aaae" }}><Coche t={t} de={de} r={15} c="#5d6166" />{x}</div></React.Fragment>)}
</En>; };

/* ── 2. Le message à envoyer, dans ce même logiciel gris. ── */
const LIGNES = ["Bonjour Madame Roux,", "Nous pouvons passer lundi 23 novembre à 10\u00a0h", "pour prendre les mesures de la salle de réunion."];
const Message: React.FC<{ f: Forme; t: number }> = ({ f, t }) => { let n = 0; const vise = borne((t - 134) / 3) * (1 - borne((t - 154) / 3)); return <En f={f} dy={INSTALLE.h * (1 - passe(t, T.message))} o={1 - borne((t - T.question) / 4)}>
  <Mot x={40} y={56} c={23} g={560}><Ini r={22} t="RL" c="#7b4f5c" style={{ marginRight: 16 }} />Rémi Lambert</Mot><Mot x={40} y={56} c={19} t={GRIS}><span style={{ width: 820, textAlign: "right" }}>À Anne-Marie Roux</span></Mot>
  <i style={{ position: "absolute", left: 40, top: 104, width: 820, height: 1, background: "#eaebec" }} />
  {LIGNES.map((l, k) => { const de = T.ecrit + n * 0.36; n += l.length + 2; return <Mot key={l} x={40} y={156 + k * 45} c={28}><Tape t={t} de={de} pas={0.36} v={l} barre={2.6} reste={k === 2} avant={k ? 0 : 2} /></Mot>; })}
  <div style={{ position: "absolute", left: 592, top: 344, width: 268, height: 70, borderRadius: 12, background: "#e9eaec", boxShadow: `inset 0 0 0 ${1.5 + vise}px ${vise > 0 ? "#a9adb2" : "#d6d8da"}`, display: "grid", placeItems: "center", fontSize: 25, fontWeight: 520, color: "#5d6166" }}>Envoyer la réponse</div>
</En>; };

/* ── 7 à 11. Ce que chacun valide : du bouton à l'attente, puis dans la carte de la personne. ── */
const X = [40, 448, 856], CARTE = (k: number) => F(X[k], 134, 384, 220, 18), RANG = (k: number) => F(866, 202 + k * (DH + 14), DL, DH, 14);
const NAIT = [T.sort + 16, T.confirme + 42, T.paie + 38], SOURCE = [F(700, 566, 100, 27, 10), F(120, 540, 100, 27, 10), F(690, 594, 100, 27, 10)];
const docF = (t: number, k: number) => trajet(t, [[0, SOURCE[k]], [NAIT[k], RANG(k)], [T.prets + 4 + k, F(X[k] + 5, 196, DL, DH, 14)]]);
const Personne: React.FC<{ f: Forme; t: number; k: number }> = ({ f, t, k }) => { const q = EQUIPE[k], de = T.prets + 20 + k * 7; return <Etat t={t} de={T.prets + (k ? 12 + k : 8)} a={N}><En f={f}>
  <Ini r={40} t={q.ini} c={q.teinte} style={{ position: "absolute", left: 192 - 40, top: 26 }} /><div style={{ position: "absolute", left: 192 + 15, top: 26 + 48, borderRadius: 20, background: "#fff", padding: 3.5 }}><Coche t={t} de={de} r={16} /></div>
  {[[q.nom, 139, 26, 560, ENCRE], [q.metier, 172, 19.5, 400, GRIS]].map(([x, y, c, g, h]) => <div key={x as string} style={{ position: "absolute", left: 0, width: 384, top: (y as number) - 20, height: 40, display: "grid", placeItems: "center", fontSize: c, fontWeight: g, color: h as string }}>{x}</div>)}</En></Etat>; };

/* ── 13. Les envois sont ouverts : les trois partent, l'un après l'autre. ── */
const Avion: React.FC<{ o: number }> = ({ o }) => <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={O} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: 24, top: 18, opacity: o }}><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
const Partent: React.FC<{ t: number }> = ({ t }) => t < T.part || t > T.reponse + 12 ? null : <>{EQUIPE.map((q, k) => { const de = T.part + 21 + k * 8, p = passe(t, de), x = 240 + 1120 * p, y = 130 + k * 79; return p >= 0.99 ? null : <Carte key={q.ini} f={F(x, y, 800, 70, 16)}><En f={F(x, y, 800, 70, 16)}><Ini r={22} t={q.ini} c={q.teinte} style={{ position: "absolute", left: 20, top: 13 }} /><Mot x={84} y={35} c={24} g={540}>{q.doc}</Mot><Mot x={456} y={35} c={19} t={GRIS}><span style={{ width: 264, textAlign: "right" }}>{q.sous}</span></Mot><Avion o={borne((t - T.part - 10 - k * 2) / 3)} /></En></Carte>; })}</>;

/* ── L'étiquette « Envois fermés » : un simple texte. Le mot roule quand on ouvre ; puis elle devient la réponse de la cliente. ── */
const PETITE = F(866, 130, 206, 54, 27), LARGE = F(400, 452, 480, 124, 62);
const Envois: React.FC<{ t: number }> = ({ t }) => { if (t < T.sort + 4) return null; const f = trajet(t, [[0, { ...PETITE, x: 1290 }], [T.sort + 5, PETITE], [T.prets, LARGE], [T.reponse, BULLE], [T.replie, ROND2]]), s = trajet(t, [[0, { c: 24 }], [T.prets, { c: 56 }]]).c, p = arrive(t, T.ouvrir + 2, 9), blanc = borne((t - T.reponse) / 4);
  return <Carte f={f} fond={t >= T.replie + 13 ? O : p > 0.5 ? `rgb(${254 + blanc},${246 + 9 * blanc},${240 + 15 * blanc})` : "#fff"}>
    <Etat t={t} de={-N} a={T.reponse + 3}><div style={{ position: "absolute", left: 0, top: 0, width: f.l, height: f.h, transform: `translate(${f.x}px,${f.y}px)`, fontSize: 56, fontWeight: 540, letterSpacing: "-.04em", color: ENCRE, whiteSpace: "nowrap" }}><div style={{ position: "absolute", left: "50%", top: "50%", display: "flex", gap: 14, transform: `translate(-50%,-50%) scale(${s / 56})` }}><span>Envois</span>
      <span style={{ position: "relative", display: "inline-block", width: 184, height: 68, clipPath: "inset(-2px -10px -2px -4px)" }}><span style={{ position: "absolute", left: 0, top: 0, color: "#8b8d90", transform: `translateY(${-78 * p}px)` }}>fermés</span><span style={{ position: "absolute", left: 0, top: 0, color: "#e2622a", opacity: p > 0 ? 1 : 0, transform: `translateY(${78 * (1 - p)}px)` }}>ouverts</span></span></div></div></Etat>
    {t >= T.reponse + 5 && <Bulle f={f} t={t} de={T.reponse} ferme={T.replie} ini="AR" c="#4a6078" v="Parfait, à jeudi. Merci, Rémi." pas={0.8} />}
  </Carte>; };

export const Scene: React.FC = () => {
  const t = useT(), b = Math.max(T.alice, t);
  const f = trajet(t, [[0, INSTALLE], [T.message, MESSAGE], [T.question, BULLE], [T.ferme, ROND], [T.ouvre, GRANDE], [T.sort, GAUCHE], [T.paul, PAUL], [T.prets, CARTE(0)]]);
  const ouv = passe(t, T.ouvre), H1 = GAUCHE.h, sA = passe(t, T.alice), sP = passe(t, T.paul);
  /* Alice : la fenêtre entière, puis de près sur les étapes. Paul : de près sur le bouton, puis la fenêtre entière. */
  const zA = passe(t, T.confirme + 5), al = mele(F(40, 130, 790, 0, 0), F(30, 130 - 240, 1185, 0, 0), zA), zP = passe(t, T.paie + 24), pa = mele(F(40 - 473 * 1.3, 130 - 270 * 1.3, 1080 * 1.3, 0, 0), F(40, 130, 790, 0, 0), zP);
  const vR = t < T.corrige ? f : mele(f, { ...PRES, h: f.h, r: f.r }, passe(t, T.corrige) * (1 - passe(t, T.corrige + 42)));
  const [bx, by] = pt(GRANDE, 756, 477.5), bg = pt(GAUCHE, 800, 488), au = pt(GAUCHE, 168, 486);
  const cur = chemin(t, [[0, 0, 1330, 800], [116, 136, 986, 552], [150, 168, 1130, 660], [182, 194, 1340, 800], [368, 369, 1300, 780], [372, 392, bx + 40, by + 36], [T.clic - 14, T.clic - 2, bx + 44, by + 11], [T.sort + 2, T.sort + 16, bg[0], bg[1]], [T.erreur + 4, T.autres - 2, au[0], au[1]], [T.corrige + 2, T.corrige + 14, 852, 664], [T.valide - 16, T.valide - 2, bg[0], bg[1]], [T.alice + 14, T.confirme - 2, 250, 436], [T.confirme + 6, T.confirme + 18, 852, 664], [T.paul + 14, T.paie - 2, 742, 614], [T.paie + 8, T.paie + 24, 852, 676], [T.envois - 20, T.envois - 3, 786, 590], [T.envois + 12, T.ouvrir - 2, 772, 548], [T.part + 2, T.part + 14, 1330, 800]]);
  const cl = [T.clic, T.autres, T.valide, T.confirme, T.paie, T.ouvrir].reduce((s, c) => s + appui(t, c), 0), pres = (t >= T.plonge + 5 && t < T.sort + 6) || (t >= T.envois + 5 && t < T.part + 6);
  const cam: React.CSSProperties = t < T.rien + 40 ? plonge(t, T.plonge, T.sort, bx, by, 6.2) : plonge(t, T.envois, T.part, 640, 514, 2.5);
  return <Plan de={-N} a={N}>
    <div style={cam}>
      {/* la carte, du début à la fin */}
      {t < T.part && <Carte f={f} fond={t >= T.ferme + 13 && t < T.ouvre + 16 ? melange(O, ouv) : "#fff"}>
        {t < T.message + 17 && <Installation f={f} t={t} />}
        {t >= T.message && t < T.question + 5 && <Message f={{ ...f, x: MESSAGE.x, y: MESSAGE.y }} t={t} />}
        {t >= T.question + 5 && t < T.ouvre + 8 && <Bulle f={f} t={t} de={T.question} ferme={T.ferme} ini="RL" c="#7b4f5c" v={"Et si ça part chez le client\u00a0?"} pas={0.95} o={1 - borne((t - T.ouvre - 3) / 4)} />}
        {t >= T.ouvre + 5 && t < T.alice + 17 && <div style={{ position: "absolute", inset: 0, opacity: borne((t - T.ouvre - 5) / 4), transform: `translateY(${-H1 * sA}px)` }}><Remi f={vR} t={t} /></div>}
        {t >= T.alice && t < T.paul + 17 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${H1 * (1 - sA) - PAUL.h * sP}px)` }}><Ecran f={al} t={b} etats={[[0, "facture-0"], [T.confirme + 1, "facture-1"], [T.confirme + 18, "facture-2"], [T.confirme + 27, "facture-3"], [T.confirme + 36, "facture-4"]]} /></div>}
        {t >= T.paul && t < T.prets + 5 && <div style={{ position: "absolute", inset: 0, opacity: 1 - borne((t - T.prets) / 4), clipPath: `inset(${PAUL.y}px ${1280 - PAUL.x - PAUL.l}px ${720 - PAUL.y - PAUL.h}px ${PAUL.x}px)`, transform: `translateY(${PAUL.h * (1 - sP)}px)` }}><Ecran f={pa} t={t} etats={[[0, "eq-g0"], [T.paie + 1, "eq-g1"], [T.paie + 9, "eq-g2"], [T.paie + 17, "eq-g3"]]} /></div>}
        {t >= T.prets && <Personne f={f} t={t} k={0} />}
      </Carte>}
      {/* Alice et Paul : leur carte s'ouvre à la place de ce qu'ils ont validé */}
      {t >= T.prets + 4 && t < T.part && [1, 2].map((k) => { const c = trajet(t, [[0, RANG(k)], [T.prets + 4 + k, CARTE(k)]]); return <Carte key={k} f={c}><Personne f={c} t={t} k={k} /></Carte>; })}
      <Partent t={t} />
      {[0, 1, 2].map((k) => { const fin = borne((t - T.prets - k - 9) / 3); if (t < NAIT[k] || fin >= 1) return null; const d = docF(t, k); return <Carte key={k} f={d} ombre={0.7 * (1 - fin)} o={borne((t - NAIT[k] + 0.5) / 2.5) * (1 - fin)}><Doc f={d} t={t} k={k} dates={T.valide + 5} /></Carte>; })}
      <Envois t={t} />
      {/* le guide va de ligne en ligne */}
      <Guide t={t} de={RYTHME.creneau - 6} a={372} c={28} K={[[0, 0, 158, pt(GRANDE, 0, 377)[1]], [310, 318, 158, pt(GRANDE, 0, 142)[1]], [326, 330, 158, pt(GRANDE, 0, 160)[1]], [342, 346, 158, pt(GRANDE, 0, 178)[1]], [359, 363, 158, pt(GRANDE, 0, 196)[1]]]} />
      <Guide t={t} de={T.confirme + 10} a={T.paul} c={26} K={[[0, 0, 22, 408], [T.confirme + 20, T.confirme + 26, 22, 480], [T.confirme + 29, T.confirme + 35, 22, 552]]} />
      <Guide t={t} de={T.paul + 20} a={T.paie + 26} c={26} K={[[0, 0, 22, 179], [T.paie + 2, T.paie + 8, 22, 236], [T.paie + 10, T.paie + 16, 22, 350]]} />
      {/* qui travaille */}
      <Etiquette t={t} de={T.ouvre + 24} a={T.plonge - 2} x={962} y={232} l={272}>Rémi Lambert, commercial</Etiquette>
      <Etiquette t={t} de={T.sort + 14} a={T.alice + 4} x={62} y={646} l={272}>Rémi Lambert, commercial</Etiquette>
      <Etiquette t={t} de={T.alice + 8} a={T.paul + 4} x={62} y={646} l={258}>Alice Morel, comptable</Etiquette>
      <Etiquette t={t} de={T.paul + 10} a={T.prets + 2} x={62} y={682} l={250}>Paul Girard, dirigeant</Etiquette>
      <Curseur x={cur[0]} y={cur[1]} k={(1 - 0.14 * cl) * 0.78 * (pres ? 0.42 : 1)} />
      {t >= T.replie + 13 && <div style={{ position: "absolute", left: 640 - 196, top: 360 - 196, transform: `scale(${(54 + 142 * arrive(t, T.replie + 12.4, 8)) / 196})` }}><Rond r={196} signe="#fff" /></div>}
    </div>
    <Titres t={t} liste={[[-5, "Votre nouveau logiciel est installé."], [T.message, "Rémi n’ose pas cliquer."], [T.question - 2, null], [T.ferme + 6, "Chez *Omega,* on commence par Rémi."], [T.dossiers, "Il s’entraîne sur vos vrais *dossiers.*"], [T.plonge, null], [T.plonge + 7, "Il *clique.*"], [T.sort + 1, null], [T.rien, "Rien ne *part.*"], [T.erreur, "Il se trompe\u00a0?"], [T.corrige - 4, "Il *recommence.*"], [T.alice, "Alice s’entraîne *aussi.*"], [T.paul, "Paul *aussi.*"], [T.prets, "Ils sont *prêts.*"], [T.envois, null], [T.envois + 7, "Nous ouvrons les *envois.*"], [T.part + 1, null], [T.part + 7, "Cette fois, ça *part.*"], [T.reponse + 12, null]]} />
  </Plan>;
};
const melange = (c: string, p: number) => { const k = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return `rgb(${k.map((v) => Math.round(v + (255 - v) * borne(p * 1.3))).join(",")})`; };

/** Sur la fin commune, la flèche clique : c'est au spectateur. L'adresse tient 26 images de plus, le temps de la lire. */
const TIENT = 1533;
const Clique: React.FC<{ t: number }> = ({ t }) => { const A = T.appel, [x, y] = chemin(t, [[0, 0, 1330, 800], [A + 26, A + 46, 750, 377]]), o = 1 - borne((t - A - 72) / 14); return t < A || o <= 0 ? null : <Plan de={-N} a={N} fond="transparent"><div style={{ opacity: o }}><Curseur x={x} y={y} k={0.78 * (1 - 0.14 * appui(t, A + 49))} /></div></Plan>; };
export const Prete: React.FC = () => { const t = useT(); return <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  {t < T.logo ? <Scene /> : <><Horloge i={(x) => { const i = x - T.logo + 1396; return i < TIENT ? i : i < TIENT + 26 ? TIENT : i - 26; }}><Promesse lignes={[[["On", 1416.6], ["ouvre", 1420], ["quand", 1424]], [["votre", 1429], ["équipe", 1433], ["est", 1437], ["prête.", 1441]]]} /><Appel /></Horloge><Clique t={t} /></>}
</AbsoluteFill></Depart.Provider></Clair.Provider>; };
