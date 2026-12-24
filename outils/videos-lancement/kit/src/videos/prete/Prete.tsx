import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { appui, Carte, chemin, Ecran, Etat, Forme, Guide, mele, passe, Titres, trajet } from "../../kit/Suite";
import { arrive, borne, Clair, Curseur, Depart, O, Plan, Rond } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge, useT } from "../travail/base";
import { BARRE, BULLE, Bulle, Coche, DEPRES, DH, DL, Doc, En, ENCRE, EQUIPE, ETAPES, F, GAUCHE, GRANDE, GRIS, Ini, INSTALLE, LIT, MESSAGE, Mot, Nom, PAUL, PRES, pt, Remi, ROND, ROND2, RYTHME, T, TAILLE, TAILLE_FIN, Tape, VIEUX, VISE } from "./base";

/** FILM 3 « Votre équipe est prête. », version 2. */
export const IMAGES = T.fin;
const N = 9999;

/* ── 1. Un logiciel quelconque s'installe : du gris, aucune marque. ── */
const PAS: [string, number][] = [["Les postes sont à jour.", 16], ["Les comptes sont créés.", 34], ["Les données sont reprises.", 54]];
const Installation: React.FC<{ f: Forme; t: number }> = ({ f, t }) => { const v = 41 + 21 * arrive(t, 2, 14) + 19 * arrive(t, 20, 14) + 19 * arrive(t, 39, 15), dy = -INSTALLE.h * passe(t, T.message); return <En f={f} dy={dy} k={VIEUX}>
  <Mot x={40} y={52} c={21} t={GRIS}>Installation</Mot><Mot x={37} y={122} c={86} g={560}><span style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-.05em" }}>{Math.round(v)}</span><span style={{ fontSize: 44, marginLeft: 10, color: GRIS, alignSelf: "flex-end", marginBottom: 12 }}>%</span></Mot>
  <i style={{ position: "absolute", left: 40, top: 196, width: 820, height: 16, borderRadius: 8, background: "#eceded" }} /><i style={{ position: "absolute", left: 40, top: 196, width: 820, height: 16, borderRadius: 8, background: "#5d6166", clipPath: `inset(0 ${820 * (1 - v / 100)}px 0 0 round 8px)` }} />
  {PAS.map(([x, de], k) => <React.Fragment key={x}><i style={{ position: "absolute", left: 40, top: 246 + k * 80, width: 820, height: 1, background: "#eeeff0" }} /><div style={{ position: "absolute", left: 40, top: 246 + k * 80, height: 80, display: "flex", alignItems: "center", gap: 18, fontSize: 25, color: t >= de ? ENCRE : "#a7aaae" }}><Coche t={t} de={de} r={15} c="#5d6166" />{x}</div></React.Fragment>)}
</En>; };

/* ── 2. Le message à envoyer, dans ce même logiciel gris. ── */
const LIGNES = ["Bonjour Madame Roux,", "Nous pouvons passer lundi 23 novembre à 10\u00a0h", "pour prendre les mesures de la salle de réunion."];
const Message: React.FC<{ f: Forme; t: number }> = ({ f, t }) => { let n = 0; const vise = borne((t - 134) / 3) * (1 - borne((t - 154) / 3)); return <En f={f} k={VIEUX} dy={INSTALLE.h * (1 - passe(t, T.message))} o={1 - borne((t - T.question) / 3)}>
  <Mot x={40} y={56} c={23} g={560}><Ini r={22} t="RL" c="#7b4f5c" style={{ marginRight: 16 }} />Rémi Lambert</Mot><Mot x={40} y={56} c={19} t={GRIS}><span style={{ width: 820, textAlign: "right" }}>À Anne-Marie Roux</span></Mot>
  <i style={{ position: "absolute", left: 40, top: 104, width: 820, height: 1, background: "#eaebec" }} />
  {LIGNES.map((l, k) => { const de = T.ecrit + n * 0.36; n += l.length + 2; return <Mot key={l} x={40} y={156 + k * 45} c={28}><Tape t={t} de={de} pas={0.36} v={l} barre={2.6} reste={k === 2} avant={k ? 0 : 2} /></Mot>; })}
  <div style={{ position: "absolute", left: 592, top: 344, width: 268, height: 70, borderRadius: 12, background: "#e9eaec", boxShadow: `inset 0 0 0 ${1.5 + vise}px ${vise > 0 ? "#a9adb2" : "#d6d8da"}`, display: "grid", placeItems: "center", fontSize: 25, fontWeight: 520, color: "#5d6166" }}>Envoyer la réponse</div>
</En>; };

/* ── 7 à 11. Ce que chacun valide : la carte sort de derrière la fenêtre, attend à droite, puis devient la carte de la personne. ── */
const X = [40, 448, 856], BAS = 352, CARTE = (k: number) => F(X[k], BAS, 384, 220, 18), RANG = (k: number) => F(866, 198 + k * (DH + 14), DL, DH, 14);
const NAIT = [T.sort + 16, T.confirme + 42, T.paie + 38];
/** D'abord de côté, puis vers le bas : aucune carte ne passe sur une autre. */
const docF = (t: number, k: number) => { const a = CARTE(k), r = RANG(k), p = passe(t, T.prets + 3), q = passe(t, T.prets + 10), n = passe(t, NAIT[k]); return { ...mele({ ...r, x: r.x - (1 - n) * 430 }, a, q), x: r.x - (1 - n) * 430 + (a.x - r.x) * p }; };
const Attente: React.FC<{ t: number }> = ({ t }) => <>{[0, 1, 2].map((k) => { if (t < NAIT[k] || t >= T.envois + 4) return null; const f = docF(t, k), n = NAIT[k]; return <Carte key={k} f={f} o={1 - borne((t - T.envois + 1) / 4)}>
  {t < T.prets + 23 && <Doc f={f} t={t} k={k} dates={T.valide + 5} nom={borne((t - n - 10.5) / 4) * (1 - borne((t - T.prets - 17) / 4))} detail={borne((t - n - 14) / 4) * (1 - borne((t - T.prets) / 3))} />}{t >= T.prets && <Personne f={f} t={t} k={k} />}</Carte>; })}</>;
const Personne: React.FC<{ f: Forme; t: number; k: number }> = ({ f, t, k }) => { const q = EQUIPE[k], de = T.prets + 28 + k * 7; return <Etat t={t} de={T.prets + 21} a={N}><En f={f}>
  <Ini r={40} t={q.ini} c={q.teinte} style={{ position: "absolute", left: 192 - 40, top: 26 }} /><div style={{ position: "absolute", left: 192 + 15, top: 26 + 48, borderRadius: 20, background: "#fff", padding: 3.5 }}><Coche t={t} de={de} r={16} c={ENCRE} /></div>
  {[[q.nom, 139, 26, 560, ENCRE], [q.metier, 172, 19.5, 400, GRIS]].map(([x, y, c, g, h]) => <div key={x as string} style={{ position: "absolute", left: 0, width: 384, top: (y as number) - 20, height: 40, display: "grid", placeItems: "center", fontSize: c, fontWeight: g, color: h as string }}>{x}</div>)}</En></Etat>; };

/* ── 13. Les envois sont ouverts : trois lignes sortent de l'étiquette et partent, l'une après l'autre. ── */
const Avion: React.FC<{ o: number }> = ({ o }) => <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={ENCRE} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: 24, top: 18, opacity: o }}><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
const Partent: React.FC<{ t: number }> = ({ t }) => t < T.part || t > T.reponse + 12 ? null : <>{EQUIPE.map((q, k) => { const de = T.part + 27 + k * 8, p = passe(t, de), n = passe(t, T.part + 1 + k), f = F(300 - 60 * n + 1320 * p, 360 + (k * 79 - 24) * n, 680 + 120 * n, 70, 16), lu = borne((t - T.part - 9 - k * 1.5) / 4); return p >= 0.99 ? null : <Carte key={q.ini} f={f}><En f={f} o={lu}><Ini r={22} t={q.ini} c={q.teinte} style={{ position: "absolute", left: 20, top: 13 }} /><Mot x={84} y={35} c={24} g={540}>{q.doc}</Mot><Mot x={456} y={35} c={19} t={GRIS}><span style={{ width: 264, textAlign: "right" }}>{q.sous}</span></Mot><Avion o={borne((t - T.part - 15 - k * 2) / 3)} /></En></Carte>; })}</>;

/* ── L'étiquette « Envois fermés » : un simple texte. Le mot roule quand on ouvre ; puis elle devient la réponse de la cliente. ── */
const PETITE = F(866, 130, 206, 54, 27), LARGE = F(400, 182, 480, 124, 62), SEULE = F(271, 301, 738, 190, 95);
const Envois: React.FC<{ t: number }> = ({ t }) => { if (t < T.sort + 7) return null; const f = trajet(t, [[0, { ...PETITE, x: 600 }], [T.sort + 8, PETITE], [T.prets + 11, LARGE], [T.envois, SEULE], [T.part, LARGE], [T.reponse, BULLE], [T.replie, ROND2]]), s = trajet(t, [[0, { c: 24 }], [T.prets + 11, { c: 56 }], [T.envois, { c: 86 }], [T.part, { c: 56 }]]).c, p = arrive(t, T.ouvrir + 2, 9), blanc = borne((t - T.reponse) / 4);
  return <Carte f={f} fond={t >= T.replie + 13 ? O : p > 0.5 ? `rgb(${254 + blanc},${246 + 9 * blanc},${240 + 15 * blanc})` : "#fff"}>
    <Etat t={t} de={T.sort + 17} a={T.reponse + 3}><div style={{ position: "absolute", left: 0, top: 0, width: f.l, height: f.h, transform: `translate(${f.x}px,${f.y}px)`, fontSize: 56, fontWeight: 540, letterSpacing: "-.04em", color: ENCRE, whiteSpace: "nowrap" }}><div style={{ position: "absolute", left: "50%", top: "50%", display: "flex", gap: 14, transform: `translate(-50%,-50%) scale(${s / 56})` }}><span>Envois</span>
      <span style={{ position: "relative", display: "inline-block", width: 184, height: 68, clipPath: "inset(-2px -10px -2px -4px)" }}><span style={{ position: "absolute", left: 0, top: 0, color: "#8b8d90", transform: `translateY(${-78 * p}px)` }}>fermés</span><span style={{ position: "absolute", left: 0, top: 0, color: "#e2622a", opacity: p > 0 ? 1 : 0, transform: `translateY(${78 * (1 - p)}px)` }}>ouverts</span></span></div></div></Etat>
    {t >= T.reponse + 3 && <Bulle f={f} t={t} de={T.reponse} ferme={T.replie} ini="AR" c="#4a6078" v="Parfait, à jeudi. Merci, Rémi." pas={0.8} />}
  </Carte>; };

const PHRASES: [number, string | null, number?][] = [[-5, "Votre nouveau logiciel est installé.", 100], [T.message, "Rémi n’ose pas cliquer.", 100], [T.question - 2, null], [T.ferme + 1, "Chez *Omega,* on commence par Rémi."], [T.dossiers, "Il s’entraîne sur vos vrais *dossiers.*"], [T.plonge, null], [T.plonge + 9, "Il *clique.*", 188], [T.sort + 1, null], [T.rien, "Rien ne *part.*"], [T.erreur, "Il se trompe\u00a0?"], [T.corrige - 4, "Il *recommence.*"], [T.alice, "Alice s’entraîne *aussi.*"], [T.paul, "Paul *aussi.*"], [T.prets, null], [T.prets + 6, "Ils sont *prêts.*", 130], [T.envois, null], [T.envois + 9, "Nous ouvrons les *envois.*", 249], [T.part + 1, null], [T.part + 7, "Cette fois, ça *part.*", 130], [T.reponse + 12, null]];

export const Scene: React.FC = () => {
  const t = useT(), b = Math.max(T.alice, t);
  const f = trajet(t, [[0, INSTALLE], [T.message, MESSAGE], [T.question, BULLE], [T.ferme, ROND], [T.ouvre, GRANDE], [T.plonge, BARRE], [T.sort, GAUCHE], [T.corrige, LIT], [T.corrige + 42, GAUCHE], [T.confirme + 5, ETAPES], [T.paul, PAUL]]);
  const ouv = passe(t, T.ouvre), H1 = GAUCHE.h, sA = passe(t, T.alice), sP = passe(t, T.paul);
  /* Alice : la fenêtre entière, puis ses étapes, une fois et demie, sans l'extrait. Paul : le tableau, de la colonne Facture au bouton, puis la fenêtre entière. Aucun texte n'est coupé. */
  const zA = passe(t, T.confirme + 5), al = mele(F(40, 130, 790, 0, 0), DEPRES, zA), zP = passe(t, T.paie + 24), pa = mele(F(40 - 194 * 0.8916, 130 - 112 * 0.8916, 1080 * 0.8916, 0, 0), F(40, 130, 790, 0, 0), zP);
  const gros = (v: Forme, de: number, a: number) => mele({ ...f, h: 0, r: 0 }, v, passe(t, de) * (1 - passe(t, a))), vR = t < T.corrige ? gros(VISE, T.plonge, T.sort) : gros(PRES, T.corrige, T.corrige + 42);
  const [bx, by] = pt(GRANDE, 756, 477.5), bg = pt(GAUCHE, 800, 488), au = pt(GAUCHE, 176, 486);
  /* la flèche : hors de l'image, c'est au-delà de 1500 ou de 850, la scène est réduite */
  const cur = chemin(t, [[0, 0, 1560, 900], [116, 136, 958, 538], [150, 168, 1091, 638], [182, 196, 1560, 900], [366, 386, bx + 40, by + 36], [T.plonge + 2, T.plonge + 14, 930, 600], [T.clic - 14, T.clic - 2, 846, 456], [T.sort - 1, T.sort + 8, 1010, 660], [T.sort + 8, T.sort + 20, bg[0], bg[1]], [T.erreur + 3, T.erreur + 15, 500, 556], [T.erreur + 12, T.autres - 2, au[0], au[1]], [T.autres + 9, T.autres + 19, 690, 546], [T.autres + 15, T.autres + 24, 864, 556], [T.autres + 24, T.autres + 36, 850, 480], [T.valide - 16, T.valide - 2, bg[0], bg[1]], [T.alice + 14, T.confirme - 2, 250, 436], [T.confirme + 6, T.confirme + 18, 806, 630], [T.paul + 14, T.paie - 2, 760, 603], [T.paie + 8, T.paie + 24, 852, 676], [T.envois - 20, T.envois - 3, 985, 300], [T.envois + 6, T.envois + 17, 965, 452], [T.envois + 13, T.ouvrir - 2, 858, 456], [T.part + 2, T.part + 14, 1560, 214]]);
  const cl = [T.clic, T.autres, T.valide, T.confirme, T.paie, T.ouvrir].reduce((s, c) => s + appui(t, c), 0), taille = 1 + 0.7 * passe(t, T.plonge) * (1 - passe(t, T.sort)) + 0.3 * passe(t, T.envois) * (1 - passe(t, T.part));
  const retenu = <><Attente t={t} /><Envois t={t} /></>, bord = f.x + f.l;
  return <Plan de={-N} a={N}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "640px 360px", transform: `scale(${TAILLE})` }}>
      {/* un fond fixe, plus grand que tout ce qui sort de l'image : sans lui, le navigateur redessine les textes un quart de pixel plus loin quand la flèche entre */}
      <i style={{ position: "absolute", left: -800, top: -400, width: 3400, height: 1600, background: "rgba(255,255,255,.004)" }} />
      {/* la carte, du début à la fin */}
      {t < T.prets + 8 && <Carte f={f} o={1 - borne((t - T.prets - 3) / 4)} fond={t >= T.ferme + 13 && t < T.ouvre + 16 ? melange(O, ouv) : "#fff"}>
        {t < T.message + 17 && <Installation f={f} t={t} />}
        {t >= T.message && t < T.question + 3 && <Message f={{ ...f, x: MESSAGE.x, y: MESSAGE.y }} t={t} />}
        {t >= T.question + 3 && t < T.ouvre + 8 && <Bulle f={f} t={t} de={T.question} ferme={T.ferme} ini="RL" c="#7b4f5c" v={"Et si ça part chez le client\u00a0?"} pas={0.95} o={1 - borne((t - T.ouvre - 2) / 3)} />}
        {t >= T.ouvre + 5 && t < T.alice + 17 && <div style={{ position: "absolute", inset: 0, opacity: borne((t - T.ouvre - 8) / 4), transform: `translateY(${-H1 * sA}px)` }}><Remi f={vR} t={t} /></div>}
        {t >= T.alice && t < T.paul + 17 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${H1 * (1 - sA) - PAUL.h * sP}px)` }}><Ecran f={al} t={b} etats={[[0, "facture-0"], [T.confirme + 1, "facture-1"], [T.confirme + 18, "facture-2"], [T.confirme + 27, "facture-3"], [T.confirme + 36, "facture-4"]]} /></div>}
        {t >= T.paul && t < T.prets + 5 && <div style={{ position: "absolute", inset: 0, opacity: 1 - borne((t - T.prets) / 4), clipPath: `inset(${PAUL.y}px ${1280 - PAUL.x - PAUL.l}px ${720 - PAUL.y - PAUL.h}px ${PAUL.x}px)`, transform: `translateY(${PAUL.h * (1 - sP)}px)` }}><Ecran f={pa} t={t} etats={[[0, "eq-g0"], [T.paie + 1, "eq-g1"], [T.paie + 9, "eq-g2"], [T.paie + 17, "eq-g3"]]} /></div>}
      </Carte>}
      {/* ce qui attend sort du bord droit de la fenêtre : rien ne passe sur ses textes */}
      <div style={{ position: "absolute", inset: 0, clipPath: t < T.prets ? `inset(-300px -600px -300px ${bord + 0.6}px)` : undefined }}><Partent t={t} />{retenu}</div>
      {/* le guide va de ligne en ligne */}
      <Guide t={t} de={RYTHME.creneau - 6} a={366} c={28} K={[[0, 0, 158, pt(GRANDE, 0, 377)[1]], [304, 312, 158, pt(GRANDE, 0, 142)[1]], [320, 324, 158, pt(GRANDE, 0, 160)[1]], [336, 340, 158, pt(GRANDE, 0, 178)[1]], [353, 357, 158, pt(GRANDE, 0, 196)[1]]]} />
      <Guide t={t} de={T.confirme + 10} a={T.paul} c={26} K={[[0, 0, 22, 421], [T.confirme + 20, T.confirme + 26, 22, 491], [T.confirme + 29, T.confirme + 35, 22, 563]]} />
      <Guide t={t} de={T.paul + 20} a={T.paie + 26} c={26} K={[[0, 0, 22, 305], [T.paie + 2, T.paie + 8, 22, 344], [T.paie + 10, T.paie + 16, 22, 422]]} />
      {/* qui travaille */}
      <Nom t={t} de={T.ouvre + 24} a={T.plonge - 10} x={962} y={232} noms={[[0, "Rémi Lambert, commercial"]]} />
      <Nom t={t} de={T.sort + 16} a={T.prets + 6} x={f.x + f.l / 2 - 136} y={f.y + f.h + 41} noms={[[0, "Rémi Lambert, commercial"], [T.alice, "Alice Morel, comptable"], [T.paul, "Paul Girard, dirigeant"]]} />
      <Curseur x={cur[0]} y={cur[1]} k={(1 - 0.14 * cl) * 0.78 * taille} />
      {t >= T.replie + 13 && <div style={{ position: "absolute", left: 640 - 196, top: 360 - 196, transform: `scale(${(54 + ((196 * TAILLE_FIN) / TAILLE - 54) * arrive(t, T.replie + 12.4, 8)) / 196})` }}><Rond r={196} signe="#fff" /></div>}
      {/* la phrase, toujours au même écart de l'objet : les deux font un bloc au milieu de l'image */}
      {PHRASES.map(([de, x, y], k) => x && <Titres key={k} t={t} y={y} liste={[[de, x], [PHRASES[k + 1][0], null]]} />)}
    </div>
  </Plan>;
};
const melange = (c: string, p: number) => { const k = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return `rgb(${k.map((v) => Math.round(v + (255 - v) * borne(p * 1.3))).join(",")})`; };

/** Sur la fin commune, la flèche clique, puis s'en va : c'est au spectateur. L'adresse reste posée jusqu'à la dernière image, celle qu'on voit quand la vidéo s'arrête. */
const TIENT = 1533;
const Clique: React.FC<{ t: number }> = ({ t }) => { const A = T.appel, [x, y] = chemin(t, [[0, 0, 1330, 800], [A + 20, A + 38, 640 + 110 * TAILLE_FIN, 360 + 17 * TAILLE_FIN], [A + 58, A + 76, 1330, 800]]); return t < A ? null : <Plan de={-N} a={N} fond="transparent"><Curseur x={x} y={y} k={0.62 * (1 - 0.14 * appui(t, A + 41))} /></Plan>; };
export const Prete: React.FC = () => { const t = useT(); return <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor />
  {t < T.logo ? <Scene /> : <><Horloge i={(x) => { const i = x - T.logo + 1396; const j = i < 1456 ? i : i + 8; return Math.min(j, TIENT); }}><Promesse lignes={[[["On", 1416.6], ["ouvre", 1420], ["quand", 1424]], [["votre", 1429], ["équipe", 1433], ["est", 1437], ["prête.", 1441]]]} loin={TAILLE_FIN} /><Appel loin={TAILLE_FIN} /></Horloge><Clique t={t} /></>}
</AbsoluteFill></Depart.Provider></Clair.Provider>; };
