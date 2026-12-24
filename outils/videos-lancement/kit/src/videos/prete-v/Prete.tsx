import React from "react";
import { AbsoluteFill } from "remotion";
import { Decor } from "../../kit/Decor";
import { appui, chemin, Etat, Forme, Guide, mele, passe, trajet } from "../../kit/Suite";
import { arrive, borne, Clair, Curseur, Depart, O, Plan, Rond } from "../extrait/base";
import { RETARD } from "../film/pieces";
import { Horloge, useT } from "../travail/base";
import { ALICE, Alice, BARRE, Bulle, BULLE, Carte, Coche, Couche, DEFILE, DH, Doc, En, ENCRE, EQUIPE, etat, F, GRANDE, GRIS, Ini, INSTALLE, L, LIGNE, Mot, MX, Nom, PAS, Paul, PAUL, Phrase, pt, Remi, ROND, RYTHME, SIGNE, T, Tape, VISE, X, Y } from "./base";
import { Appel, Clique, Promesse } from "./fin";

/** FILM 3 « Votre équipe est prête. », EN HAUTEUR : 1080 × 1920. Mêmes phrases, mêmes instants, mêmes trajets que `../prete/Prete.tsx`. */
const N = 9999, B = 36;

/* ── 1. Un logiciel quelconque s'installe : du gris, aucune marque. ── */
const PAS_FAITS: [string, number][] = [["Les postes sont à jour.", 16], ["Les comptes sont créés.", 34], ["Les données sont reprises.", 54]], LB = L - 2 * B;
const Installation: React.FC<{ f: Forme; t: number }> = ({ f, t }) => { const v = 41 + 21 * arrive(t, 2, 14) + 19 * arrive(t, 20, 14) + 19 * arrive(t, 39, 15); return <En f={f} dy={-INSTALLE.h * passe(t, T.message)}>
  <Mot x={B} y={52} c={26} t={GRIS}>Installation</Mot><Mot x={B - 5} y={146} c={124} g={560}><span style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-.05em" }}>{Math.round(v)}</span><span style={{ fontSize: 60, marginLeft: 12, color: GRIS, alignSelf: "flex-end", marginBottom: 20 }}>%</span></Mot>
  <i style={{ position: "absolute", left: B, top: 236, width: LB, height: 20, borderRadius: 10, background: "#eceded" }} /><i style={{ position: "absolute", left: B, top: 236, width: LB, height: 20, borderRadius: 10, background: "#5d6166", clipPath: `inset(0 ${LB * (1 - v / 100)}px 0 0 round 10px)` }} />
  {PAS_FAITS.map(([x, de], k) => <React.Fragment key={x}>{k > 0 && <i style={{ position: "absolute", left: B, top: 280 + k * 86, width: LB, height: 1, background: "#e6e7e9" }} />}<div style={{ position: "absolute", left: B, top: 280 + k * 86, height: 86, display: "flex", alignItems: "center", gap: 20, fontSize: 32, color: t >= de ? ENCRE : "#8f9297" }}><Coche t={t} de={de} r={19} c="#5d6166" />{x}</div></React.Fragment>)}
</En>; };

/* ── 2. Le message à envoyer, dans ce même logiciel gris. ── */
const LIGNES = ["Bonjour Madame Roux,", "Nous pouvons passer", "lundi 23 novembre à 10\u00a0h", "pour prendre les mesures", "de la salle de réunion."], ENVOI = { y: 438, h: 82 };
const Message: React.FC<{ f: Forme; t: number }> = ({ f, t }) => { let n = 0; const vise = borne((t - 134) / 3) * (1 - borne((t - 154) / 3)); return <En f={f} dy={INSTALLE.h * (1 - passe(t, T.message))} o={1 - borne((t - T.question) / 3)}>
  <div style={{ position: "absolute", left: B, top: 30 }}><Ini r={34} t="RL" c="#7b4f5c" /></div><Mot x={B + 88} y={48} c={29} g={560}>Rémi Lambert</Mot><Mot x={B + 88} y={82} c={23} t={GRIS}>À Anne-Marie Roux</Mot>
  <i style={{ position: "absolute", left: B, top: 122, width: LB, height: 1, background: "#e6e7e9" }} />
  {LIGNES.map((l, k) => { const de = T.ecrit + n * 0.36; n += l.length + 1; return <Mot key={l} x={B} y={170 + k * 53} c={38}><Tape t={t} de={de} pas={0.36} v={l} barre={3.4} reste={k === LIGNES.length - 1} avant={k ? 0 : 2} /></Mot>; })}
  <div style={{ position: "absolute", left: B, top: ENVOI.y, width: LB, height: ENVOI.h, borderRadius: 16, background: "#e9eaec", boxShadow: `inset 0 0 0 ${1.5 + vise}px ${vise > 0 ? "#a9adb2" : "#d6d8da"}`, display: "grid", placeItems: "center", fontSize: 32, fontWeight: 520, color: "#5d6166" }}>Envoyer la réponse</div>
</En>; };

/* ── Sous la fenêtre : une ligne (qui travaille, l'état des envois), puis ce que chacun valide, l'un sous l'autre. ── */
const carte = (t: number) => trajet(t, [[0, INSTALLE], [T.question, BULLE], [T.ferme, ROND], [T.ouvre, GRANDE], [T.plonge, BARRE], [T.sort, GRANDE], [T.alice, ALICE], [T.paul, PAUL]]);
const ligneY = (f: Forme) => f.y + f.h + 12, pileY = (f: Forme) => ligneY(f) + LIGNE + 10;
const PERS = (k: number) => F(X, 408 + k * 176, L, 160, 22), NAIT = [T.sort + 16, T.confirme + 42, T.paie + 38];
/** Chaque carte sort de derrière la fenêtre et descend prendre sa place dans la pile ; à la fin, la pile remonte et devient l'équipe. */
const docF = (t: number, k: number, f: Forme) => { const y0 = f.y + f.h - DH - 8, y = pileY(f) + k * PAS; return mele(F(X, y0 + (y - y0) * passe(t, NAIT[k]), L, DH, 18), PERS(k), passe(t, T.prets + 6)); };
const Attente: React.FC<{ t: number; f: Forme }> = ({ t, f: c }) => <>{[2, 1, 0].map((k) => { if (t < NAIT[k] || t >= T.envois + 5) return null; const f = docF(t, k, c), n = NAIT[k]; return <Carte key={k} f={f} o={1 - borne((t - T.envois + 1) / 5)} ombre={borne((t - n) / 8)}>
  {t < T.prets + 11 && <Doc f={f} t={t} k={k} dates={T.valide + 5} nom={borne((t - n - 10.5) / 4) * (1 - borne((t - T.prets - 6) / 4))} detail={borne((t - n - 13) / 4) * (1 - borne((t - T.prets) / 3))} />}{t >= T.prets && <Personne f={f} t={t} k={k} />}</Carte>; })}</>;
const Personne: React.FC<{ f: Forme; t: number; k: number }> = ({ f, t, k }) => { const q = EQUIPE[k]; return <Etat t={t} de={T.prets + 13} a={N}><En f={f}>
  <Ini r={46} t={q.ini} c={q.teinte} style={{ position: "absolute", left: 30, top: 34 }} /><Mot x={150} y={62} c={37} g={560}>{q.nom}</Mot><Mot x={150} y={104} c={26} t={GRIS}>{q.metier}</Mot>
  <div style={{ position: "absolute", left: 520, top: 52 }}><Coche t={t} de={T.prets + 28 + k * 7} r={28} c={ENCRE} /></div></En></Etat>; };

/* ── Les envois sont ouverts : trois lignes sortent de l'étiquette et partent, l'une après l'autre. ── */
const Partent: React.FC<{ t: number; e: Forme }> = ({ t, e }) => t < T.part || t > T.reponse + 12 ? null : <>{[2, 1, 0].map((k) => { const q = EQUIPE[k], p = passe(t, T.part + 27 + k * 8), n = passe(t, T.part + 1 + k), y0 = e.y + e.h / 2 - 60, f = F(X + 30 * (1 - n) + 820 * p, y0 + (408 + k * 134 - y0) * n, L - 60 * (1 - n), 120, 20); return p >= 0.99 ? null : <Carte key={q.ini} f={f} ombre={borne((t - T.part - 1) / 8)}><En f={f} o={borne((t - T.part - 11 - k * 1.5) / 4)}>
  <Ini r={34} t={q.ini} c={q.teinte} style={{ position: "absolute", left: 24, top: 26 }} /><Mot x={114} y={45} c={29} g={560}>{q.doc}</Mot><Mot x={114} y={80} c={22} t={GRIS}>{q.sous}</Mot>
  <svg width={42} height={42} viewBox="0 0 24 24" fill="none" stroke={ENCRE} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 540, top: 39, opacity: borne((t - T.part - 15 - k * 2) / 3) }}><path d="M4 12h15M13 6l6 6-6 6" /></svg></En></Carte>; })}</>;

/* ── L'étiquette « Envois fermés » : un simple texte. Le mot roule quand on ouvre ; puis elle devient la réponse de la cliente. ── */
const LARGE = F(X, Y, L, 104, 52), SEULE = F(X, 516, L, 204, 102);
const etiquette = (t: number, c: Forme) => { const PETITE = F(412, ligneY(c), 260, LIGNE, LIGNE / 2), ROND2 = F(MX - 58, SIGNE.y - 58, 116, 116, 58); return trajet(t, [[0, { ...PETITE, y: c.y + c.h - LIGNE - 10 }], [T.sort + 8, PETITE], [T.prets + 2, LARGE], [T.envois, SEULE], [T.part, LARGE], [T.reponse, BULLE], [T.replie, ROND2]]); };
const Envois: React.FC<{ t: number; c: Forme }> = ({ t, c }) => { if (t < T.sort + 7) return null;
  const f = etiquette(t, c), s = trajet(t, [[0, { c: 24 }], [T.prets + 2, { c: 58 }], [T.envois, { c: 84 }], [T.part, { c: 58 }]]).c, p = arrive(t, T.ouvrir + 2, 9), blanc = borne((t - T.reponse) / 4);
  return <Carte f={f} fond={t >= T.replie + 13 ? O : p > 0.5 ? `rgb(${254 + blanc},${246 + 9 * blanc},${240 + 15 * blanc})` : "#fff"}>
    <Etat t={t} de={T.sort + 17} a={T.reponse + 3}><div style={{ position: "absolute", left: 0, top: 0, width: f.l, height: f.h, transform: `translate(${f.x}px,${f.y}px)`, fontSize: 56, fontWeight: 540, letterSpacing: "-.04em", color: ENCRE, whiteSpace: "nowrap" }}><div style={{ position: "absolute", left: "50%", top: "50%", display: "flex", gap: 14, transform: `translate(-50%,-50%) scale(${s / 56})` }}><span>Envois</span>
      <span style={{ position: "relative", display: "inline-block", width: 184, height: 68, clipPath: "inset(-2px -10px -2px -4px)" }}><span style={{ position: "absolute", left: 0, top: 0, color: "#7f8286", transform: `translateY(${-78 * p}px)` }}>fermés</span><span style={{ position: "absolute", left: 0, top: 0, color: "#e2622a", opacity: p > 0 ? 1 : 0, transform: `translateY(${78 * (1 - p)}px)` }}>ouverts</span></span></div></div></Etat>
    {t >= T.reponse + 3 && <Bulle f={f} t={t} de={T.reponse} ferme={T.replie} ini="AR" c="#4a6078" v={["Parfait, à jeudi.", "Merci, Rémi."]} pas={0.8} />}
  </Carte>; };

/** [départ, phrase, hauteur, corps]. `|` : deux rangs. */
const PHRASES: [number, string | null, number?, number?][] = [[-5, "Votre nouveau logiciel|est installé."], [T.message, "Rémi n’ose pas cliquer."], [T.question - 2, null], [T.ferme + 1, "Chez *Omega,*|on commence par Rémi."], [T.dossiers, "Il s’entraîne|sur vos vrais *dossiers.*"], [T.plonge, null], [T.plonge + 9, "Il *clique.*", 456, 58], [T.sort + 1, null], [T.rien, "Rien ne *part.*"], [T.erreur, "Il se trompe\u00a0?"], [T.corrige - 4, "Il *recommence.*"], [T.alice, "Alice s’entraîne *aussi.*"], [T.paul, "Paul *aussi.*"], [T.prets, null], [T.prets + 6, "Ils sont *prêts.*"], [T.envois, null], [T.envois + 9, "Nous ouvrons les *envois.*", 452, 56], [T.part + 1, null], [T.part + 7, "Cette fois, ça *part.*"], [T.reponse + 12, null]];

export const Scene: React.FC = () => {
  const t = useT(), f = carte(t), ouv = passe(t, T.ouvre), sA = passe(t, T.alice), sP = passe(t, T.paul);
  const vR = mele({ ...f, h: 0, r: 0 }, VISE, passe(t, T.plonge) * (1 - passe(t, T.sort))), dy = DEFILE[0] + (DEFILE[1] - DEFILE[0]) * passe(t, T.confirme + 5);
  const bg = pt(424, 401), au = pt(172, 400), co = pt(236, 350, DEFILE[0]), pa = pt(374, 254), HORS: [number, number] = [800, 1360];
  /* la flèche entre et sort par le bas à droite */
  const cur = chemin(t, [[0, 0, ...HORS], [116, 136, 566, 786], [150, 168, 640, 900], [182, 196, ...HORS], [366, 386, bg[0] - 14, bg[1] + 28], [T.plonge + 2, T.plonge + 14, 640, 770], [T.clic - 14, T.clic - 2, 560, 658], [T.sort - 1, T.sort + 8, 650, 800], [T.sort + 8, T.sort + 20, ...bg], [T.erreur, T.erreur + 10, 640, 766], [T.erreur + 6, T.erreur + 18, 420, 766], [T.erreur + 13, T.autres - 1, ...au], [T.autres + 8, T.autres + 20, 420, 766], [T.autres + 15, T.autres + 32, 648, 766], [T.valide - 16, T.valide - 2, ...bg], [T.alice, T.alice + 14, 606, 664], [T.alice + 12, T.confirme - 2, ...co], [T.confirme + 6, T.confirme + 18, 590, 640], [T.paul + 14, T.paie - 2, ...pa], [T.paie + 10, T.paie + 24, 800, 690], [T.prets, T.prets + 10, ...HORS], [T.envois + 1, T.envois + 15, 640, 860], [T.envois + 12, T.ouvrir - 2, 604, 686], [T.part + 2, T.part + 14, ...HORS]]);
  const cl = [T.clic, T.autres, T.valide, T.confirme, T.paie, T.ouvrir].reduce((s, c) => s + appui(t, c), 0), taille = 0.74 + 0.5 * passe(t, T.plonge) * (1 - passe(t, T.sort)) + 0.3 * passe(t, T.envois) * (1 - passe(t, T.part));
  const attend = <><Attente t={t} f={PILE(t, f)} /><Envois t={t} c={PILE(t, f)} /></>, qui = <Nom t={t} de={T.sort + 16} a={T.prets + 6} x={X} y={ligneY(f)} noms={[[0, "Rémi Lambert, commercial"], [T.alice, "Alice Morel, comptable"], [T.paul, "Paul Girard, dirigeant"]]} />;
  const g = (x: number, y: number): [number, number] => [x, y], gy = (y: number, d = 0) => pt(0, y, d)[1];
  const feuilles = <>
    {/* ce qui attend sort de derrière la fenêtre, et reste dessous tant qu'elle est là */}
    {t < T.prets && attend}
    {/* la carte, du début à la fin */}
    {t < T.prets + 8 && <Carte f={f} o={1 - borne((t - T.prets - 1) / 6)} fond={t >= T.ferme + 13 && t < T.ouvre + 16 ? melange(O, ouv) : "#fff"}>
      {t < T.message + 17 && <Installation f={f} t={t} />}
      {t >= T.message && t < T.question + 3 && <Message f={{ ...f, x: INSTALLE.x, y: INSTALLE.y }} t={t} />}
      {t >= T.question + 3 && t < T.ouvre + 8 && <Bulle f={f} t={t} de={T.question} ferme={T.ferme} ini="RL" c="#7b4f5c" v={["Et si ça part", "chez le client\u00a0?"]} pas={0.95} o={1 - borne((t - T.ouvre - 2) / 3)} />}
      {t >= T.ouvre + 5 && t < T.alice + 17 && <div style={{ position: "absolute", inset: 0, opacity: borne((t - T.ouvre - 8) / 4), transform: `translateY(${-GRANDE.h * sA}px)` }}><Remi f={vR} t={t} /></div>}
      {t >= T.alice && t < T.paul + 17 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${GRANDE.h * (1 - sA) - ALICE.h * sP}px)` }}><Alice dy={dy} nom={etat(t, [[0, "vb-0"], [T.confirme + 1, "vb-1"], [T.confirme + 18, "vb-2"], [T.confirme + 27, "vb-3"], [T.confirme + 36, "vb-4"]])} /></div>}
      {t >= T.paul && <div style={{ position: "absolute", inset: 0, transform: `translateY(${ALICE.h * (1 - sP)}px)` }}><Paul nom={etat(t, [[0, "vc-0"], [T.paie + 1, "vc-1"], [T.paie + 9, "vc-2"], [T.paie + 17, "vc-3"]])} /></div>}
    </Carte>}
    <Partent t={t} e={etiquette(t, f)} />
    {t >= T.prets && attend}
    {/* qui travaille */}
    <Nom t={t} de={T.ouvre + 24} a={T.plonge - 10} x={X} y={ligneY(GRANDE)} noms={[[0, "Rémi Lambert, commercial"]]} />{qui}
  </>;
  return <Plan de={-N} a={N}><div style={{ position: "absolute", left: 0, top: 0, width: 720, height: 1280, overflow: "hidden", willChange: "transform" }}>
    {/* un seul calque, aux bords fixes, avec un fond : sinon le navigateur redessine tous les textes un quart de pixel plus loin dès qu'une carte naît, finit d'apparaître ou sort de l'image */}
    <i style={{ position: "absolute", left: 0, top: 0, width: 720, height: 1280, background: "rgba(255,255,255,.004)" }} />
    <Couche.Provider value="ombres">{feuilles}</Couche.Provider>{feuilles}
    {/* le guide va de ligne en ligne */}
    <Guide t={t} de={RYTHME.creneau - 6} a={366} c={30} K={[[0, 0, ...g(X, gy(325))], [304, 312, ...g(X, gy(141))], [320, 324, ...g(X, gy(163))], [336, 340, ...g(X, gy(185))], [353, 357, ...g(X, gy(207))]]} />
    <Guide t={t} de={T.confirme + 10} a={T.paul} c={30} K={[[0, 0, ...g(X, gy(397.5, DEFILE[1]))], [T.confirme + 20, T.confirme + 26, ...g(X, gy(448.5, DEFILE[1]))], [T.confirme + 29, T.confirme + 35, ...g(X, gy(499.5, DEFILE[1]))]]} />
    <Guide t={t} de={T.paul + 20} a={T.paie + 26} c={30} K={[[0, 0, ...g(X, gy(68))], [T.paie + 2, T.paie + 8, ...g(X, gy(112))], [T.paie + 10, T.paie + 16, ...g(X, gy(156))]]} />
    <Curseur x={cur[0]} y={cur[1]} k={(1 - 0.14 * cl) * taille} />
    {t >= T.replie + 13 && <div style={{ position: "absolute", left: MX - 196, top: SIGNE.y - 196, transform: `scale(${(58 + (196 - 58) * arrive(t, T.replie + 12.4, 8)) / 196})` }}><Rond r={196} signe="#fff" /></div>}
    {PHRASES.map(([de, x, y, c], k) => x && <Phrase key={k} t={t} de={de} a={PHRASES[k + 1][0]} texte={x} y={y} c={c} />)}
  </div></Plan>;
};
/** La pile suit le bas de la fenêtre ; pendant le gros plan, elle n'existe pas encore. */
const PILE = (t: number, f: Forme) => (t < T.sort + 16 ? GRANDE : f);
const melange = (c: string, p: number) => { const k = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return `rgb(${k.map((v) => Math.round(v + (255 - v) * borne(p * 1.3))).join(",")})`; };

const TIENT = 1533;
export const PreteV: React.FC = () => { const t = useT(); return <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />
  {t < T.logo ? <Scene /> : <><Horloge i={(x) => { const i = x - T.logo + 1396, j = i < 1456 ? i : i + 8; return Math.min(j, TIENT); }}><Promesse /><Appel /></Horloge><Clique t={t} /></>}
</AbsoluteFill></Depart.Provider></Clair.Provider>; };
