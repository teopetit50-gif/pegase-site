import React from "react";
import { AbsoluteFill } from "remotion";
import { Decor } from "../../kit/Decor";
import { Clair, Depart, Rond } from "../extrait/base";
import { doux, FAUX, Grand, L, VRAI } from "../fauxrib/base";
import { RETARD } from "../film/pieces";
import { main, vient } from "../travail/base";
import { ALERTE, BANDE, Bande1, BOUTON, caseDe, caseDebout, Compte, Courriel, DANS_MAIL, DATE, DEBOUT, DITS, entreCar, Facture, FEN, FicheD, FicheF, LOGO, MAIL, melange, MONTANT, Paiements, PAPIER, PIECE, R, RANGS, Releve, Rib, RIB, RIBD, TAPE, TEL, TELB, Telephone, TEXTE } from "./objets";
import { arrive, Bascule, Boite, borne, Carte, Dans, entre2, Fleche, HA, LA, LO, mele, MX, NOIR, O, Onde, Pastille, Phrase, saute, Sort, taille, TITRE, useI, X0, Y0 } from "./outils";

/**
 * FILM 6 EN HAUTEUR (1080 × 1920), « CE N'EST PAS VOTRE FOURNISSEUR ». Mêmes phrases, même histoire, mêmes instants que ../fauxrib3 ; seules la place et la taille changent.
 * LA VRAIE EST TOUJOURS EN HAUT, LA FAUSSE TOUJOURS EN BAS : on compare de haut en bas, du début à la fin.
 * LA PAGE NE SE VIDE JAMAIS : une carte change de taille et de contenu, le RIB passe de l'une à l'autre.
 * LE CADRE EN TIRETS EST LE GUIDE : noir quand c'est vous, orange quand c'est Omega. Il ne passe jamais sur une phrase.
 */
export const F = { une: 0, meme: 84, rib: 162, pas: 252, pile: 330, qui: 384, omega: 450, fiche: 525, releve: 612, aucun: 684, suspend: 738, appelez: 873, reponse: 951, fausse: 1005, quand: 1077, logo: 1148, appel: 1198, fin: 1260 };
/** `p` = la hauteur qu'on voit du papier ; `dy` = de combien son en-tête descend, pour se centrer dans la bande visible d'une facture pliée. */
type Vue = { x: number; y: number; k: number; p?: number; dy?: number };
const vers = (a: Vue, b: Vue, p: number): Vue => ({ x: entre2(a.x, b.x, p), y: entre2(a.y, b.y, p), k: entre2(a.k, b.k, p), p: entre2(a.p ?? PAPIER.h, b.p ?? PAPIER.h, p), dy: entre2(a.dy ?? 0, b.dy ?? 0, p) });
const papier = (v: Vue): Boite => ({ x: v.x, y: v.y, l: PAPIER.l * v.k, h: (v.p ?? PAPIER.h) * v.k, r: 18 * v.k });
const Papier: React.FC<{ v: Vue; qui?: string; de?: number; vite?: number; o?: number; corps?: number; tete?: number; children?: React.ReactNode }> = ({ v, qui, de, vite, o, corps, tete, children }) => <Carte b={papier(v)} o={o}><Dans b={{ x: v.x, y: v.y + (v.dy ?? 0) * v.k }} k={v.k}><Facture qui={qui} de={de} v={vite} corps={corps} tete={tete} /></Dans>{children}</Carte>;
const mots = (s: string, D: number[]) => s.split(" ").map((m, k) => [m, D[k]] as [string, number]);
/** Un endroit : un ou deux rectangles [x0, y0, x1, y1], en coordonnées de la scène. */
type Rect = [number, number, number, number];
type Zone = Rect[];
const lieu = (v: Vue, [a, b, c, d]: number[]): Rect => [v.x + a * v.k, v.y + b * v.k, v.x + c * v.k, v.y + d * v.k];

/* ── 1, 2, 3 · deux factures, l'une au-dessus de l'autre ; elles se ressemblent ; le RIB ── */
const ECART = 64, G: Vue = { x: X0, y: Y0, k: 1 }, D: Vue = { x: X0, y: Y0 + PAPIER.h + ECART, k: 1 }, MILIEU = D.y - ECART / 2;
/** Les deux RIB en gros plan : la même ligne, mais ses quatre derniers chiffres prennent presque toute la largeur. */
const HAUT: Rib = { x: X0, y: Y0, l: LO, h: 252, c: 32, cf: 150, r: 28, p: 34 }, BAS: Rib = { ...HAUT, y: Y0 + 252 + 112 }, ENTRE = BAS.y - 56;
const VA = F.rib + 6, CHIFFRE = (k: number) => F.rib + 34 + k * 10, ORANGE = F.rib + 79;
/** La bande derrière les chiffres comparés : FR76, puis les quatre derniers, un par un. Elle glisse, puisqu'elle passe sous les lettres. */
const comparee = (t: number): Bande1 | undefined => { if (t < F.rib + 22 || t >= ORANGE) return undefined; let [x, z] = entreCar(HAUT, 0, 4); x -= 9; z += 9;
  for (const k of [0, 1, 2, 3]) { const [c, e] = entreCar(HAUT, 15 + k, 16 + k), p = saute(t, k ? CHIFFRE(k) : CHIFFRE(0) - 4, k ? 6 : 10); x = entre2(x, c, p); z = entre2(z, e, p); }
  return { x, l: z - x, o: borne((t - F.rib - 21.5) / 2) * (1 - borne((t - ORANGE + 2) / 2)) }; };
/** Tout ce qui n'est pas dans le cadre passe au second plan : une seule zone travaille à la fois. Le voile a la forme du papier, percé à la place du cadre. */
const Voile: React.FC<{ id: string; o: number; b: Boite[]; net?: Zone }> = ({ id, o, b, net }) => { const t = useI(); if (o <= 0) return null; const Z = (net ? [{ z: net, w: 1 }] : zones(t)).filter((q) => q.w > 0);
  return <svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={LA} height={HA}><rect width={LA} height={HA} fill="#fff" />{Z.flatMap(({ z, w }, k) => z.map(([x0, y0, x1, y1], j) => <rect key={`${k}-${j}`} x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#000" fillOpacity={w} />))}</mask></defs>
    <g mask={`url(#${id})`}>{b.map((f, k) => <rect key={k} x={f.x + 1} y={f.y + 1} width={f.l - 2} height={f.h - 2} rx={f.r - 1} fill="#fff" fillOpacity={o} />)}</g></svg>; };
const Deux: React.FC = () => { const t = useI(); if (t >= F.pas + 14) return null;
  const bas = 5.4 * vient(t, -4), z = 0.84 + 0.16 * saute(t, 45, 14), p = saute(t, VA, 15), bande = comparee(t), q = saute(t, F.pas, 15), lus = [0, 1, 2, 3].filter((k) => t >= CHIFFRE(k) + 6).length, vu = (v: Vue): Vue => ({ x: MX + (v.x - MX) * z, y: MILIEU + (v.y - MILIEU) * z + bas, k: z }), g = vu(G), d = vu(D), haut = melange(caseDe(g.x, g.y, z), HAUT, p), x76 = entreCar(HAUT, 0, 4);
  return <>{t < VA + 4 && [G, D].map((v, k) => <Papier key={k} v={vu(v)} de={k} corps={1 - borne((t - VA + 3) / 3)} o={1 - borne((t - VA) / 4)} />)}
    {bande && <i style={{ position: "absolute", left: bande.x, top: HAUT.y + HAUT.h, width: bande.l, height: BAS.y - HAUT.y - HAUT.h, background: BANDE, opacity: bande.o }} />}
    <Compte b={haut} bande={bande} fin={VRAI} de={TAPE} o={t < TAPE - 3 ? 0 : 1 - borne((t - F.pas + 3) / 3)} />
    {t < F.pas && <Compte b={melange(caseDe(d.x, d.y, z), BAS, p)} bande={bande} fin={FAUX} de={TAPE + 1} lus={lus} orange={borne((t - ORANGE) / 1.6)} o={t < TAPE - 3 ? 0 : 1 - q} />}
    <Voile id="v1" o={0.66 * borne((t - F.meme - 1) / 5) * (1 - borne((t - VA + 4) / 3))} b={[papier(G), papier(D)]} />
    {[0, 1, 2].map((k) => <Pastille key={k} x={MX + (k - 1) * 66} y={MILIEU} r={24} de={F.meme + [14, 36, 58][k]} a={VA - 4} signe="egal" />)}
    <Pastille x={(x76[0] + x76[1]) / 2} y={ENTRE} r={30} de={F.rib + 28} a={F.pas - 6} signe="egal" c={NOIR} fond="#e6e2dd" />
    {[0, 1, 2, 3].map((k) => { const [x, w] = entreCar(HAUT, 15 + k, 16 + k); return <Pastille key={k} x={(x + w) / 2} y={ENTRE} r={33} de={CHIFFRE(k) + 6} a={F.pas - 6} signe="diff" />; })}</>; };

/* ── 4 · la ligne orange redevient une ligne du mail ; il se referme sur sa pièce jointe, la facture pliée ── */
/** La pile : cinq factures pliées, serrées ; puis elles s'écartent, et chacune laisse voir son RIB. */
const PY = (k: number) => Y0 + 4 + 114 * k, POSE: Vue = { x: X0, y: PY(2), k: 1, p: 144, dy: 5 }, QY = (k: number) => Y0 + 147 * k, OUVERTE = { p: 137, dy: -13 };
const PLIE = F.pile - 3, enBoite = (c: Rib): Boite => ({ x: c.x, y: c.y, l: c.l, h: c.h, r: c.r }), PJ = F.pas + 48;
const Mail: React.FC = () => { const t = useI(); if (t < F.pas || t >= PLIE + 17) return null; const q = saute(t, F.pas, 15);
  return <><Carte b={taille(t, [{ t: 0, b: enBoite(BAS) }, { t: F.pas, d: 13, b: MAIL }, { t: PLIE, d: 16, b: papier(POSE) }])}><Sort a={PLIE}><Courriel de={F.pas + 12} /></Sort></Carte><Sort a={PLIE}><Compte b={melange(BAS, DANS_MAIL, q)} fin={FAUX} orange={1} /></Sort></>; };

/* ── 5, 6, 7, 8 · la pile ; vous passez devant ; Omega les compare tous ; la mauvaise s'ouvre ── */
const QUI = ["SCI des Quais", "Papeteries Dumas", "Loca Pro", "Axelia", "Net Service"], FINS = ["5518", "3302", FAUX, "7740", "1186"], TOMBE = [F.pile + 9, F.pile + 10, 0, F.pile + 11, F.pile + 12];
/** La case du RIB, au bas d'une facture entrouverte. */
const ETIQ = (k: number): Rib => ({ x: X0 + 32, y: QY(k) + 83, l: 560, h: 44, c: 31, cf: 31, r: 11, p: 18 }), PASSE = (k: number) => F.omega + 5 + k * 9;
const COURSE: [number, number, number, number][] = [[0, 0, 560, 1340], [F.pile + 20, F.pile + 33, 446, PY(0) + 62], ...[1, 2, 3, 4].map((k) => [F.pile + 33 + k * 5 - 5, F.pile + 33 + k * 5, 446, PY(k) + 62] as [number, number, number, number]), [F.qui + 2, F.qui + 23, 480, QY(0) + 105], ...[1, 2, 3, 4].map((k) => [F.qui + 25 + k * 6 - 6, F.qui + 24 + k * 6, 480, QY(k) + 105] as [number, number, number, number]), [F.qui + 51, F.qui + 64, 700, 1350]];
const Pile: React.FC = () => { const t = useI(); if (t < PJ - 1 || t >= F.releve + 1) return null;
  const e = arrive(t, PJ, 10), pj: Vue = { ...PIECE, y: PIECE.y + (1 - e) * 26, p: 112, dy: 4 }, ouvre = saute(t, F.fiche, 15), seul = 1 - borne((t - F.fiche + 3) / 4), parti = 1 - borne((t - F.releve + 4) / 4), ecrit = (k: number) => F.qui + 14 + k * 2, large = (k: number) => saute(t, F.qui + 2 + k * 0.8, 14);
  const place = (k: number): Vue => vers({ ...POSE, y: PY(k) }, { ...POSE, ...OUVERTE, y: QY(k) }, large(k));
  let v = vers(pj, POSE, saute(t, PLIE, 16)); if (t >= F.qui) v = place(2); v = vers(v, D, ouvre);
  const { x: cx, y: cy } = main(t, COURSE), souris = t > F.pile + 20 && t < F.qui + 64, sur = (k: number) => (souris ? borne(1.5 - Math.abs(cy - PY(k) - 62) / 57) : 0), dansPile = 1 - borne((t - F.qui) / 5), teinte = (k: number) => (souris ? borne(1.5 - Math.abs(cy - QY(k) - 105) / 73) : 0) * borne((t - F.qui - 18) / 4);
  const autre = (k: number): Vue => { const w = place(k); const loin = vient(t, TOMBE[k]); return { ...w, x: w.x + 12 * sur(k) * dansPile - (k < 2 ? 3.8 * loin : 0), y: w.y + (k < 2 ? 0 : 5.2 * loin) }; };
  /* la case entre par le bas de sa facture, qui s'ouvre */
  const ligne = (k: number) => { const p = saute(t, F.qui + 5 + k * 2, 13); return p <= 0 || t >= F.fiche + (k === 2 ? 0 : 2) ? null : <Compte b={{ ...ETIQ(k), y: place(k).y + 83 + 60 * (1 - p) }} fin={FINS[k]} fond={mele16("#f2f0ed", "#dfdbd5", teinte(k))} de={ecrit(k)} v={3} orange={k === 2 ? borne((t - PASSE(2) - 4) / 1.6) : 0} />; };
  const une = (k: number) => t >= TOMBE[k] && t < F.fiche + 2 && <Papier key={k} v={autre(k)} qui={QUI[k]} corps={0} o={seul}>{ligne(k)}</Papier>;
  return <>
    {[0, 1].map(une)}
    <FicheOuverte />
    <Mail />
    <div style={{ position: "absolute", left: 0, top: 0, opacity: parti }}>
    <Papier v={{ ...v, x: v.x + 12 * sur(2) * dansPile }} o={borne((t - PJ + 0.6) / 3)} corps={t < F.fiche ? 0 : 1} tete={-1e4} de={t < F.fiche ? undefined : F.fiche + 10} vite={5}>{ligne(2)}</Papier>
    {[3, 4].map(une)}
    {t >= F.fiche && <Compte b={melange(ETIQ(2), caseDe(D.x, D.y), saute(t, F.fiche + 1, 15))} fin={FAUX} orange={1} />}
    {QUI.map((_, k) => <Pastille key={k} x={X0 + 566} y={QY(k) + 105} r={16.5} de={PASSE(k) + 5} a={F.fiche - 3} signe={k === 2 ? "diff" : "coche"} c={k === 2 ? O : NOIR} fond={k === 2 ? "#ffffff" : "#d9d4cd"} />)}
    <Voile id="v2" o={0.6 * borne((t - F.fiche - 62) / 7)} b={[papier(D)]} net={[lieu(D, RIB)]} /></div>
    <Pastille x={X0 + 32 + 22 + 6.98 * 46} y={MILIEU} r={28} de={F.fiche + 70} a={F.releve - 4} signe="diff" />
    {souris && <Fleche x={cx} y={cy} k={1.35} />}</>; };

/* ── 8, 9, 10, 11, 12, 13, 14 · la même carte : la fiche, le relevé, la fenêtre, l'alerte, la fiche, la vraie facture ── */
const WS = LO / FEN.l, W = { s: WS, x: X0, y: Y0 }, WG = { s: WS, x: X0, y: Y0 - RANGS[1] * WS }, VOIT = F.suspend + 36, GROS = F.suspend + 68;
const RB: Boite = { x: R.x, y: R.y, l: R.l, h: R.h, r: 18 }, WB: Boite = { x: W.x, y: W.y, l: LO, h: FEN.h * WS, r: 15 }, AB: Boite = { x: X0, y: Y0, l: LO, h: (FEN.h - RANGS[1]) * WS, r: 18 };
const FB: Boite = { ...papier(G), r: 24 }, GD = { x: X0, y: Y0 }, GB: Boite = { ...GD, ...DEBOUT, r: 26 }, CENTRE: Vue = { x: X0, y: 580 - PAPIER.h / 2, k: 1 };
const RK = 1.25, LOIN: Vue = { x: R.x, y: R.y, k: 1 }, HAUTR: Vue = { x: R.x - 7, y: R.y + 20, k: RK }, BASR: Vue = { ...HAUTR, y: R.y - ((R.r0 - R.y + 13 * R.pas) * RK + 46 - R.h) };
const LUE = (k: number) => F.releve + 17 + k * 3.5, MONTEE = F.aucun + 14, DESCEND = F.aucun + 32, PAIRE = (k: number) => F.appelez + 32 + k * 5, APPEL = F.appelez + 60, PRIS = F.reponse + 3, SORT = F.fausse + 34, RECENTRE = F.fausse + 37, PLONGE = F.quand - 15;
/** La vraie facture se referme sur sa ligne de RIB, au milieu : c'est elle qui entre dans la dernière phrase. */
const PRES: Vue = { k: 1.06, x: MX - 312 * 1.06, y: 580 - 279 * 1.06 }, PRESB: Boite = { x: X0, y: 580 - 51, l: LO, h: 102, r: 24 };
const FicheOuverte: React.FC = () => { const t = useI(); return t < F.fiche + 12 || t >= F.releve ? null : <Carte b={taille(t, [{ t: 0, b: { ...FB, y: D.y - 40 } }, { t: F.fiche + 12, d: 15, b: FB }])} fond="#f5f4f2"><DansFiche a={F.releve - 3} /></Carte>; };
const DansFiche: React.FC<{ a: number }> = ({ a }) => { const t = useI(); return <Sort a={a}><Dans b={G}><FicheF de={F.fiche + 23} pas={4.4} /></Dans><Compte b={caseDe(G.x, G.y)} fin={VRAI} fond="#ffffff" de={F.fiche + 47} v={1.5} o={borne((t - F.fiche - 22) / 3)} /></Sort>; };
/** Dans l'alerte, les mots lus : une bande derrière eux. Du blanc à 36 % : le fond s'éclaircit, le texte blanc reste blanc. */
const SURLIGNE: [number, number][] = [[GROS + 18, GROS + 29], [GROS + 31, GROS + 43], [GROS + 45, F.appelez - 5]];
/** Le relevé défile : ses lignes entrent et sortent en fondu aux deux bords de la carte, jamais coupées net. */
const Fondus: React.FC<{ y: number }> = ({ y }) => { const t = useI(), o = borne((t - F.aucun) / 3) * (1 - borne((t - F.suspend + 3) / 3)), f = (haut: number, sens: string, v: number) => v <= 0 ? null : <i style={{ position: "absolute", left: R.x + 2, top: haut, width: R.l - 4, height: 30, background: `linear-gradient(${sens}, #fff 45%, rgba(255,255,255,0))`, opacity: v }} />; return <>{f(R.y - 2, "to bottom", o * borne((R.y - y) / 24))}{f(R.y + R.h - 28, "to top", o * borne((y + ((R.r0 - R.y + 13 * R.pas) * RK) - R.y - R.h) / 24))}</>; };
const Une: React.FC = () => { const t = useI(); if (t < F.releve || t >= F.quand + 3) return null;
  const w = { s: WS, x: X0, y: entre2(W.y, WG.y, saute(t, GROS, 17)) }, rv = vers(vers(vers(LOIN, BASR, saute(t, F.aucun, 15)), HAUTR, doux(t, MONTEE, 16)), BASR, doux(t, DESCEND, 16)), c = entre2(gros(BASR, 12)[0][1], gros(HAUTR, 0)[0][1], doux(t, MONTEE, 16)), vers2 = saute(t, F.appelez, 15), blanche = borne((t - F.fausse) / 4), v = vers(vers(G, CENTRE, saute(t, RECENTRE, 14)), PRES, saute(t, PLONGE, 13));
  const b = taille(t, [{ t: 0, b: FB }, { t: F.releve - 1, d: 11, b: RB }, { t: F.suspend, d: 15, b: WB }, { t: GROS, d: 17, b: AB }, { t: F.appelez, d: 13, b: GB }, { t: F.fausse + 2, d: 8, b: papier(G) }]), fond = t < F.suspend ? mele("#f5f4f2", "#ffffff", (t - F.releve) / 6) : mele("#ffffff", "#f5f4f2", vers2 * (1 - blanche));
  return <Carte o={1 - borne((t - F.quand + 1) / 4)} b={t < RECENTRE ? b : taille(t, [{ t: 0, b: papier(vers(G, CENTRE, saute(t, RECENTRE, 14))) }, { t: PLONGE, d: 13, b: PRESB }])} fond={fond}>
    {t < F.releve + 5 && <DansFiche a={F.releve - 3} />}
    {t < F.suspend + 4 && <Sort a={F.suspend - 3}><Dans b={{ x: rv.x - R.x * rv.k, y: rv.y - R.y * rv.k }} k={rv.k}><Releve pres={borne((t - F.aucun + 4) / 3)} serre={saute(t, F.aucun, 15)} de={F.releve + 7} treize={F.aucun} compte={MOIS12.filter((k) => t >= LUE(k) + 3).length} lu={(k) => (t - LUE(k) - 2.6) / 3} eteint={(k) => (t < MONTEE ? 0 : t >= MONTEE + 16 ? 1 : borne((rv.y + (R.r0 - R.y + (k + 0.5) * R.pas) * rv.k - c) / (R.pas * rv.k)))} /></Dans></Sort>}
    {t >= F.aucun && t < F.suspend && <Fondus y={rv.y} />}
    {t >= F.suspend && t < F.appelez + 4 && <Sort a={F.appelez - 3}><Dans b={w} k={w.s}><Paiements de={F.suspend + 2} alerte={VOIT} />{SURLIGNE.map(([de, a], k) => t < de || t >= a + 2 ? null : <i key={de} style={{ position: "absolute", left: DITS[k].x - 2, top: DITS[k].y - 1.6, width: DITS[k].l + 4, height: DITS[k].h + 3.4, borderRadius: 4, background: "#fff", opacity: 0.36 * borne((t - de + 0.5) / 2) * (1 - borne((t - a) / 2)) }} />)}</Dans></Sort>}
    {t >= GROS && t < GROS + 18 && <i style={{ position: "absolute", left: X0 + 2, top: Y0 - 2, width: LO - 4, height: 47, background: "linear-gradient(to bottom, #fff 15%, rgba(255,255,255,0))", opacity: borne((t - GROS) / 2) * (1 - borne((t - GROS - 12) / 5)) }} />}
    {t >= F.appelez && t < F.fausse + 4 && <Sort a={F.fausse - 1} dy={0}><Dans b={GD}><FicheD de={F.appelez + 4} pas={2.6} lus={[0, 1, 2, 3, 4].filter((k) => t >= PAIRE(k)).length} /></Dans></Sort>}
    {t >= F.fausse && t < PLONGE + 4 && <Dans b={v} k={v.k}><Facture tete={F.fausse + 10} de={t < F.fausse + 27 ? F.fausse + 10 : undefined} v={6} corps={1 - borne((t - PLONGE + 1) / 3)} o={1 - borne((t - PLONGE + 1) / 3)} /></Dans>}
    {t >= F.appelez && <Compte b={melange(caseDebout(X0, Y0), caseDe(v.x, v.y, v.k), saute(t, F.fausse + 2, 8))} fin={VRAI} fond={mele16("#ffffff", "#f5f4f2", blanche)} de={F.appelez + 23} v={2.4} o={t < F.appelez + 22 ? 0 : 1} />}
  </Carte>; };
const MOIS12 = Array.from({ length: 12 }, (_, k) => k);
const Tel: React.FC = () => { const t = useI(); if (t < F.appelez + 5 || t >= F.quand) return null;
  const y = 1040 * (1 - saute(t, F.appelez + 5, 13)), q = borne((t - F.fausse + 1) / 3), dx = 860 * saute(t, SORT, 14), b = taille(t, [{ t: 0, b: TELB }, { t: F.fausse - 1, d: 7, b: { ...TELB, y: D.y, h: PAPIER.h, r: 18 } }, { t: F.fausse + 7, d: 9, b: papier(D) }]), f = caseDe(D.x, D.y);
  return <><Carte b={{ ...b, x: b.x + dx, y: b.y + y }}>
    {q < 1 && <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${y}px)` }}><Telephone n={[0, 1, 2, 3, 4].filter((k) => t >= PAIRE(k)).length} appel={APPEL} pris={PRIS} o={1 - q} /></div>}
    {t >= F.fausse && <><Dans b={{ x: D.x + dx, y: D.y }}><Facture tete={F.fausse + 14} de={t < F.fausse + 30 ? F.fausse + 13 : undefined} v={6} corps={1 - borne((t - SORT + 1) / 3)} /></Dans><Compte b={{ ...f, x: f.x + dx }} fin={FAUX} de={F.fausse + 16} v={3} o={t < F.fausse + 16 ? 0 : 1} orange={borne((t - F.fausse - 25) / 1.6)} /></>}
  </Carte>{t < PRIS && [0, 9, 18].map((k) => <Onde key={k} x={BOUTON.x} y={BOUTON.y} de={APPEL + 1 + k} r0={BOUTON.r} r1={BOUTON.r * 2.1} d={16} c={NOIR} />)}</>; };

/* ── 15, 16 · la vraie facture tient dans la phrase ; ses chiffres changent ; l'étiquette devient le logo ── */
/** Quatre lignes : « Quand un RIB / [•••• 4471] change, / rien ne part / sans vous. » Le milieu du bloc est à 580. */
const C = 84, EC = 0.2 * C, LIG = (k: number) => 580 + (k - 1.5) * 108, LE = 300, CE = 64;
type Mot = { m: string; x: number; l: number };
const rangee = (M: [string, number][], c: number, jeu = 0): Mot[] => { let x = MX - (M.reduce((s, m) => s + m[1] * c, 0) + (M.length - 1) * (0.2 * c + jeu)) / 2; return M.map(([m, l]) => { const r = { m, x, l: l * c }; x += l * c + 0.2 * c + jeu; return r; }); };
const L1 = rangee([["Quand", 2.805], ["un", 1.067], ["RIB", 1.465]], C), L3 = rangee([["rien", 1.549], ["ne", 1.045], ["part", 1.711]], C), L4 = rangee([["sans", 1.996], ["vous.", 2.162]], C);
const LARG2 = LE + 20 + 3.275 * C, ETI: Rib = { x: MX - LARG2 / 2, y: LIG(1) - 46, l: LE, h: 92, r: 22, c: CE, cf: CE, p: 24 }, CHANGE = ETI.x + LE + 20;
const VOUS: Zone = [[L4[0].x - 16, LIG(3) - 42, L4[1].x + L4[1].l + 14, LIG(3) + 54]];
const LC = 112, LR = 50, LL = 2 * LR + 24 + L["Omega"] * LC, LX = MX - LL / 2, LY = 476, CI = 48, IY = [726, 796], INV = [rangee([["Réservez", 3.893], ["votre", 2.163], ["appel", 2.336], ["offert", 2.284]], CI), rangee([["sur", 1.342], ["omegaai.fr", 4.408]], CI, 0)], POINT = INV[1][1].x + INV[1][1].l;
const Fin: React.FC = () => { const t = useI(); if (t < F.quand - 1) return null;
  const A = F.quand, B = F.logo, Z = F.appel, q = saute(t, A - 1, 14), P = caseDe(PRES.x, PRES.y, PRES.k), e = melange(P, ETI, q), orange = borne((t - A - 33) / 2), rx = entre2(P.x + P.p, ETI.x + 24 - 4.227 * CE, q);
  const LOG: Boite = { x: LX, y: LY - LR, l: 2 * LR, h: 2 * LR, r: LR }, [vx, vy, vz, vw] = VOUS[0], f = taille(t, [{ t: 0, b: { x: vx, y: vy, l: vz - vx, h: vw - vy, r: 4 } }, { t: B, d: 12, b: { x: 110, y: 330, l: 500, h: 500, r: 46 } }, { t: B + 11, d: 14, b: LOG }]), rr = Math.min(f.h, f.l) / 2;
  const CLIC = Z + 37, clic = borne((t - CLIC) / 1.6), ec = 9 * arrive(t, CLIC, 5), s = INV[1][1], SITE: Boite = { x: s.x - 11, y: IY[1] - 34, l: s.l + 22, h: 70, r: 17 }, { x: cx, y: cy } = main(t, [[0, 0, 690, 1340], [Z + 16, Z + 35, SITE.x + SITE.l * 0.7, IY[1] + 30]]);
  return <>
    {L1.map((m, k) => <Grand key={m.m} x={m.x} y={LIG(0)} c={C} dy={0.3} de={A + [7, 9, 11][k]} a={B - 3}>{m.m}</Grand>)}<Grand x={CHANGE} y={LIG(1)} c={C} dy={0.3} de={A + 17} a={B - 3}>change,</Grand>
    {[...L3, ...L4].map((m, k) => <Grand key={m.m} x={m.x} y={LIG(k < 3 ? 2 : 3)} c={C} dy={0.3} de={A + 31 + k * 3.2} a={k > 2 ? B + 2 : B - 3}>{m.m}</Grand>)}
    {t < B + 9 && <Carte b={{ x: e.x, y: e.y, l: e.l, h: e.h, r: e.r }} fond={mele("#f5f4f2", O, orange)} ombre={0} filet={0} o={1 - borne((t - B + 3) / 5)}>
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${rx}px,${e.y + e.h / 2}px) scale(${e.c / 66})`, color: mele(NOIR, "#ffffff", orange) }}><div style={{ position: "absolute", left: 0, top: 0, transform: "translateY(-50%)", fontSize: 66, fontWeight: 550, letterSpacing: "-.01em", lineHeight: 1.2, whiteSpace: "pre", fontVariantNumeric: "tabular-nums", display: "flex", alignItems: "center" }}><span style={{ opacity: 1 - borne((t - A + 1) / 3) }}>{TEXTE.slice(0, 10)}</span><span>{TEXTE.slice(10)}</span><Bascule a={VRAI} b={FAUX} de={A + 23} pas={2.4} d={10} /></div></div>
    </Carte>}
    {t >= B && <Carte b={f} fond={O} ombre={0} filet={0} o={borne((t - B + 0.4) / 1.6)} />}
    {t >= B + 1 && <div style={{ position: "absolute", left: f.x + f.l / 2 - rr, top: f.y + f.h / 2 - rr, opacity: borne((t - B - 1) / 2) }}><Rond r={rr} signe="#fff" fond={O} /></div>}
    {t >= B + 23 && <Grand x={LX + 2 * LR + 24} y={LY} c={LC} dy={0.3} de={B + 24}>Omega</Grand>}
    {t >= B && <Rang y={602} c={44} g={9.5} de={B + 31} pas={2.4} s="Le logiciel qui fait le travail." />}
    {t >= Z && <><i style={{ position: "absolute", left: SITE.x, top: SITE.y, width: SITE.l, height: SITE.h, borderRadius: SITE.r, background: O, opacity: clic, transform: `scale(${1 - 0.05 * (arrive(t, CLIC, 2) - arrive(t, CLIC + 2, 6))})` }} />
      {[...INV[0], ...INV[1]].map((m, k) => <Grand key={k} x={m.x - (k === 4 ? ec : 0)} y={IY[k < 4 ? 0 : 1]} c={CI} dy={0.4} de={Z + k * 2.3} couleur={k === 5 ? mele(NOIR, "#ffffff", clic) : NOIR}>{m.m}</Grand>)}<Grand x={POINT + ec} y={IY[1]} c={CI} dy={0.4} de={Z + 13.8}>.</Grand>
      <Fleche x={cx} y={cy} k={1.45 - 0.12 * (arrive(t, CLIC - 1, 2) - arrive(t, CLIC + 2, 5))} o={borne((t - Z - 16) / 2)} /></>}
  </>; };
const mele16 = (a: string, b: string, k: number) => { const p = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `#${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * borne(k)).toString(16).padStart(2, "0")).join("")}`; };
const Rang: React.FC<{ y: number; c: number; g: number; de: number; pas: number; s: string }> = ({ y, c, g, de, pas, s }) => { const t = useI(); return <div style={{ position: "absolute", left: 0, width: LA, top: y - 40, height: 80, display: "flex", alignItems: "center", justifyContent: "center", gap: g, fontSize: c, ...TITRE, color: "#4b4a48", whiteSpace: "nowrap" }}>{s.split(" ").map((m, k) => <span key={k} style={{ opacity: borne((t - de - k * pas + 0.5) / 3), transform: `translateY(${(1 - arrive(t, de + k * pas, 8)) * c * 0.45}px)` }}>{m}</span>)}</div>; };

/* ── LE TRAJET DU CADRE ── `sort` = l'image où il s'efface ; `noir` : c'est vous. */
const deux = (z: number[]): Zone => [lieu(G, z), lieu(D, z)];
const autour = (b: Boite, m: number): Zone => [[b.x - m, b.y - m, b.x + b.l + m, b.y + b.h + m]];
const gros = (v: Vue, k: number): Zone => [[R.x + 14, v.y + (R.r0 - R.y + k * R.pas) * v.k, R.x + R.l - 14, v.y + (R.r0 - R.y + (k + 1) * R.pas) * v.k]];
const rang = (k: number): Zone => [[R.x + 14, R.r0 + k * R.pas, R.x + R.l - 14, R.r0 + (k + 1) * R.pas]], etiq = (k: number): Zone => autour(enBoite(ETIQ(k)), 5);
const dansW = (v: { s: number; x: number; y: number }, x0: number, y0: number, x1: number, y1: number): Zone => [[v.x + x0 * v.s, v.y + y0 * v.s, v.x + x1 * v.s, v.y + y1 * v.s]], al = (v: typeof W, m: number) => dansW(v, ALERTE.x - m, ALERTE.y - m, ALERTE.x + ALERTE.l + m, ALERTE.y + ALERTE.h + m);
/** Un arrêt du guide. Par défaut il s'éteint où il est et s'allume là-bas : LE CADRE NE PASSE SUR AUCUN TEXTE, même en mouvement.
 *  `net` : la case d'à côté, il y saute en une image. `suit` : il accompagne un objet qui bouge, collé à ses bords. */
type Arret = { t: number; d?: number; net?: boolean; suit?: boolean; doux?: boolean; b: Zone };
type Trajet = { de: number; sort: number; noir?: boolean; E: Arret[] };
const ETEINT = 2, gonfle = (z: Zone, m: number): Zone => z.map(([a, b, c, d]) => [a - m, b - m, c + m, d + m]);
const entreZ = (a: Zone, b: Zone, p: number): Zone => b.map((r, k) => r.map((v, i) => entre2((a[k] ?? a[a.length - 1])[i], v, p)) as Rect);
const guide = ({ de, E }: Trajet, t: number): { b: Zone; o: number } => {
  let b = E[0].b, o = 1, m = 4 * (1 - arrive(t, de, 6));
  for (const e of E.slice(1)) { if (t < e.t) break; const q = t - e.t;
    if (e.net) { b = e.b; o = 1; m = 0; } else if (e.suit) { b = entreZ(b, e.b, e.doux ? doux(t, e.t, e.d ?? 12) : saute(t, e.t, e.d)); m = 0; } else if (q < ETEINT) o = 1 - q / ETEINT; else { b = e.b; o = borne((q - ETEINT + 0.5) / 2); m = 4 * (1 - arrive(q, ETEINT, 6)); } }
  return { b: gonfle(b, m), o }; };
const TRAJETS: Trajet[] = [
  { de: F.meme + 1, sort: VA - 4, noir: true, E: [{ t: 0, b: deux(LOGO) }, { t: F.meme + 24, b: deux(DATE) }, { t: F.meme + 46, b: deux(MONTANT) }, { t: F.rib - 4, b: deux(RIB) }] },
  { de: ORANGE, sort: F.pas - 3, noir: true, E: [{ t: 0, b: autour(enBoite(BAS), 11) }] },
  { de: F.omega + 2, sort: F.releve - 5, E: [{ t: 0, b: etiq(0) }, ...[1, 2, 3, 4].map((k) => ({ t: PASSE(k), net: true, b: etiq(k) })), { t: PASSE(4) + 12, b: etiq(2) }, { t: F.fiche + 1, d: 15, suit: true, b: [lieu(D, RIB)] }, { t: F.fiche + 60, b: deux(RIB) }] },
  { de: F.releve + 11, sort: F.aucun - 5, E: [{ t: 0, b: rang(0) }, ...MOIS12.slice(1).map((k) => ({ t: LUE(k), net: true, b: rang(k) }))] },
  { de: DESCEND + 13, sort: F.suspend - 5, E: [{ t: 0, b: gros(HAUTR, 12) }, { t: DESCEND, d: 16, suit: true, doux: true, b: gros(BASR, 12) }] },
  { de: F.suspend + 17, sort: GROS + 17, E: [{ t: 0, b: dansW(W, 8, RANGS[1] + 1, FEN.l - 8, RANGS[2] - 1) }, { t: VOIT + 2, b: al(W, 6) }, { t: GROS, d: 17, suit: true, b: al(WG, 6) }] },
  { de: F.appelez + 24, sort: F.fausse - 5, noir: true, E: [{ t: 0, b: [lieu({ ...GD, k: 1 }, TEL)] }, { t: F.reponse + 18, b: [lieu({ ...GD, k: 1 }, RIBD)] }] },
  { de: F.fausse + 23, sort: SORT - 2, E: [{ t: 0, b: autour(papier(D), 0) }] },
  { de: F.quand + 47, sort: F.logo - 1, E: [{ t: 0, b: VOUS }] },
];
const trajet = (t: number) => TRAJETS.find((x) => t >= x.de && t < x.sort + 3);
/** Les endroits que le guide montre, et combien : d'un arrêt au suivant, le voile change en fondu. */
const zones = (t: number): { z: Zone; w: number }[] => { const s = trajet(t); if (!s) return []; const p = (k: number) => (k === 0 ? 1 : k >= s.E.length ? 0 : borne((t - s.E[k].t) / 5)); return s.E.map((e, k) => ({ z: e.b, w: p(k) * (1 - p(k + 1)) })); };
/** Le cadre : quatre côtés en tirets, quatre poignées. */
const Cadre: React.FC<{ z: Zone; o: number; vif: number }> = ({ z, o, vif }) => { if (o <= 0) return null; const c = vif ? O : NOIR, demi = (a: number, b: number, d: number, e: number, k: string) => { const m = (a + d) / 2, n = (b + e) / 2; return <path key={k} d={`M${a} ${b}L${m} ${n}M${d} ${e}L${m} ${n}`} fill="none" stroke={c} strokeWidth={2.1} strokeDasharray="7.5 5.5" />; };
  return <svg width={LA} height={HA} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>{z.map(([a, b, d, e], k) => <g key={k}>{demi(a, b, d, b, "h")}{demi(a, e, d, e, "b")}{demi(a, b, a, e, "g")}{demi(d, b, d, e, "d")}{[[a, b], [d, b], [a, e], [d, e]].map(([X, Y], j) => <rect key={j} x={X - 4.6} y={Y - 4.6} width={9.2} height={9.2} rx={2} fill="#fff" stroke={c} strokeWidth={2.1} />)}</g>)}</svg>; };
const Guide: React.FC = () => { const t = useI(), s = trajet(t); if (!s) return null; const g = guide(s, t); return <Cadre z={g.b} vif={s.noir ? 0 : 1} o={g.o * borne((t - s.de + 0.5) / 2) * (1 - borne((t - s.sort) / 3))} />; };

/* ── Les phrases ── */
const Phrases: React.FC = () => <>
  <Phrase de={F.une - 2} a={F.meme} coupe={5} mots={mots("Une de ces deux factures est fausse.", [0, 2, 4, 6, 9, 14, 16])} />
  <Phrase de={F.meme - 1} a={F.rib} coupe={4} mots={mots("Même logo, même date, même montant.", [0, 2.5, 24, 26.5, 46, 48.5])} />
  <Phrase de={F.rib - 1} a={F.pas} mots={mots("Regardez le RIB.", [0, 4, 6])} />
  <Phrase de={F.pas - 1} a={F.pile} mots={mots("Ce n’est pas votre fournisseur.", [0, 2, 5, 9, 12])} />
  <Phrase de={F.pile - 1} a={F.qui} mots={mots("Et sa facture est dans votre pile.", [0, 2, 4, 8, 10, 12, 15])} />
  <Phrase de={F.qui - 1} a={F.omega} mots={mots("Chez vous, qui compare les RIB\u00a0?", [0, 2.5, 6, 9, 13, 15])} />
  <Phrase de={F.omega - 1} a={F.fiche} mots={mots("Omega, lui, les compare tous.", [0, 5, 9, 11, 15])} />
  <Phrase de={F.fiche - 1} a={F.releve} mots={mots("Il ouvre la fiche du fournisseur.", [0, 2, 5, 7, 10, 12])} />
  <Phrase de={F.releve - 1} a={F.aucun} mots={mots("Il relit douze mois de paiements.", [0, 2, 5, 8, 10.5, 12.5])} />
  <Phrase de={F.aucun - 1} a={F.suspend} mots={mots("Pas un seul vers ce compte.", [0, 2.5, 5, 8, 10, 12])} />
  <Phrase de={F.suspend - 1} a={F.appelez} coupe={4} mots={mots("Il suspend le paiement et il vous prévient.", [0, 2, 6, 8, 38, 40, 42, 45])} />
  <Phrase de={F.appelez - 1} a={F.reponse} coupe={4} mots={mots("Vous appelez le numéro que vous avez déjà.", [0, 2.5, 6, 8, 12, 14, 16.5, 19])} />
  <Phrase de={F.reponse - 1} a={F.fausse} mots={mots("«\u00a0On n’a pas changé de compte.\u00a0»", [0, 3, 6, 9, 13, 15])} />
  <Phrase de={F.fausse - 1} a={PLONGE + 1} mots={mots("La fausse ne sera pas payée.", [0, 2, 6, 8, 11, 13])} />
</>;

/** Pas de micro-rotation ici, contrairement aux autres films : tournées, les couches que le navigateur découpe selon ce qui s'anime ne se recalent pas au même endroit, et un texte posé saute d'une fraction de pixel. */
const Tout: React.FC = () => { const t = useI(); return <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, transform: "scale(1.5)", transformOrigin: "0 0", fontFamily: "Geist", textRendering: "geometricPrecision" }}>
  <Deux />{t < PJ - 1 && <Mail />}<Pile /><Une /><Voile id="v3" o={0.6 * borne((t - F.fiche - 62) / 7) * (1 - borne((t - F.releve + 2) / 3))} b={[FB]} net={[lieu(G, RIB)]} /><Tel />
  <Pastille x={X0 + 266} y={Y0 + 474} r={17} de={F.reponse + 29} a={F.fausse - 1} signe="coche" /><Pastille x={X0 + 556} y={CENTRE.y + 279} r={23} de={F.fausse + 47} a={PLONGE - 1} signe="coche" />
  <Fin /><Guide /><Phrases /></div>; };
export const IMAGES_FAUXRIB3V = F.fin;
export const FauxRib3V: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><Tout /></AbsoluteFill></Depart.Provider></Clair.Provider>;
