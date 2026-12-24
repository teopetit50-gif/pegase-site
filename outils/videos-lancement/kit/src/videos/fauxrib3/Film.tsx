import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart, Rond } from "../extrait/base";
import { Bande, Cadre, Case, caseDe, DATE, doux, Etape, FAUX, Grand, L, lieu, ligne, LOGO, melange, MONTANT, suis, TEL, VRAI } from "../fauxrib/base";
import { RETARD } from "../film/pieces";
import { main, vient } from "../travail/base";
import { ALERTE, BANDE, Bande1, Compte, Courriel, DANS_MAIL, entreCar, Facture, FEN, FicheF, MAIL, Paiements, PIECE, R, RANGS, Releve, TAPE, TELB, TELK, Telephone, TEXTE } from "./objets";
import { arrive, Bascule, Boite, borne, Carte, Dans, entre2, Fleche, mele, NOIR, O, Onde, Pastille, Phrase, saute, Sort, taille, TITRE, useI } from "./outils";

/**
 * FILM 6, VERSION 3, « CE N'EST PAS VOTRE FOURNISSEUR ». Le découpage est dans decoupages/6.md.
 * LA PAGE NE SE VIDE JAMAIS : une carte change de taille et de contenu, le RIB passe de l'une à l'autre.
 * LES TAILLES (REGLES.md § 0, « Pas trop près ») : toute la scène est à 78 %, centrée ; aucun objet ne dépasse 65 % de la largeur ni de la hauteur.
 * LE CADRE EN TIRETS EST LE GUIDE : noir quand c'est vous, orange quand c'est Omega. Il ne passe jamais sur une phrase.
 */
export const F = { une: 0, meme: 84, rib: 162, pas: 252, pile: 330, qui: 384, omega: 450, fiche: 525, releve: 612, aucun: 684, suspend: 738, appelez: 873, reponse: 951, fausse: 1005, quand: 1077, logo: 1148, appel: 1198, fin: 1260 };
/** `p` = la hauteur qu'on voit du papier ; dans la pile, une facture est pliée sous son en-tête. */
type Vue = { x: number; y: number; k: number; p?: number };
const vers = (a: Vue, b: Vue, p: number): Vue => ({ x: entre2(a.x, b.x, p), y: entre2(a.y, b.y, p), k: entre2(a.k, b.k, p), p: entre2(a.p ?? 590, b.p ?? 590, p) });
/** Une facture pliée : la hauteur qu'on en voit, et de combien son en-tête remonte pour se centrer dans la bande visible. */
const PLIEE = { p: 109, dy: 19 };
const papier = (v: Vue): Boite => ({ x: v.x, y: v.y, l: 460 * v.k, h: (v.p ?? 590) * v.k, r: 13 * v.k });
const Papier: React.FC<{ v: Vue; qui?: string; de?: number; vite?: number; o?: number; corps?: number; tete?: number }> = ({ v, qui, de, vite, o, corps, tete }) => <Carte b={papier(v)} o={o}><Dans b={{ x: v.x, y: v.y - (PLIEE.dy * (590 - (v.p ?? 590))) / (590 - PLIEE.p) }} k={v.k}><Facture qui={qui} de={de} v={vite} corps={corps} tete={tete} /></Dans></Carte>;
const mots = (s: string, D: number[]) => s.split(" ").map((m, k) => [m, D[k]] as [string, number]);

/* ── 1, 2, 3 · deux factures ; elles se ressemblent ; le RIB ── */
/** Le cadre autour du RIB, juste sous le mot « RIB ». */
const RIB = [28, 498.5, 432, 567.5];
const G: Vue = { x: 150, y: 112, k: 1 }, D: Vue = { x: 670, y: 112, k: 1 };
const HAUT: Case = { x: 148, y: 112, l: 984, h: 236, c: 100, r: 28, p: 82 }, BAS: Case = { ...HAUT, y: 432 }, ENTRE = 390;
const VA = F.rib + 6, CHIFFRE = (k: number) => F.rib + 34 + k * 10, ORANGE = F.rib + 79;
/** La bande derrière les chiffres comparés : FR76, puis les quatre derniers, un par un. Elle glisse, puisqu'elle passe sous les lettres. */
const comparee = (t: number): Bande1 | undefined => { if (t < F.rib + 22 || t >= ORANGE) return undefined; let [x, z] = entreCar(HAUT, 0, 4); x -= 14; z += 14;
  for (const k of [0, 1, 2, 3]) { const [c, e] = entreCar(HAUT, 15 + k, 16 + k), p = saute(t, k ? CHIFFRE(k) : CHIFFRE(0) - 4, k ? 6 : 10); x = entre2(x, c, p); z = entre2(z, e, p); }
  return { x, l: z - x, o: borne((t - F.rib - 21.5) / 2) * (1 - borne((t - ORANGE + 2) / 2)) }; };
/** Tout ce qui n'est pas dans le cadre passe au second plan : une seule zone travaille à la fois. */
const Voile: React.FC<{ o: number; b: Boite[]; net?: Bande }> = ({ o, b, net }) => { const t = useI(); if (o <= 0) return null;
  const Z = (net ? [{ b: net, w: 1 }] : zones(t)).filter((z) => z.w > 0).sort((p, q) => p.b.y - q.b.y);
  return <>{b.map((f, k) => { const S: [number, number, number][] = []; let y = Math.round(f.y); for (const z of Z) { const h = Math.max(y, Math.round(z.b.y)), c = Math.max(h, Math.round(z.b.y + z.b.h)); S.push([y, h, o], [h, c, o * (1 - z.w)]); y = c; } S.push([y, Math.round(f.y + f.h) - 1, o]);
    return <React.Fragment key={k}>{S.map(([h, c, v], j) => c - h < 1 || v <= 0 ? null : <i key={j} style={{ position: "absolute", left: f.x + 1, top: h, width: f.l - 2, height: c - h, background: "#fff", opacity: v, borderRadius: j === 0 ? `${f.r}px ${f.r}px 0 0` : j === S.length - 1 ? `0 0 ${f.r}px ${f.r}px` : 0 }} />)}</React.Fragment>; })}</>; };
const Deux: React.FC = () => { const t = useI(); if (t >= F.pas + 14) return null;
  const bas = 4.4 * vient(t, -4), z = 0.84 + 0.16 * saute(t, 45, 14), p = saute(t, VA, 15), bande = comparee(t), q = saute(t, F.pas, 15), lus = [0, 1, 2, 3].filter((k) => t >= CHIFFRE(k) + 6).length, vu = (v: Vue): Vue => ({ x: 640 + (v.x - 640) * z, y: 112 + bas, k: z }), g = vu(G), d = vu(D), haut = melange(caseDe(g.x, g.y, z), HAUT, p);
  return <>{t < VA + 4 && [G, D].map((v, k) => <Papier key={k} v={{ ...vu(v), y: 112 + bas }} de={k} corps={1 - borne((t - VA + 3) / 3)} o={1 - borne((t - VA) / 4)} />)}
    {bande && <i style={{ position: "absolute", left: bande.x, top: HAUT.y + HAUT.h, width: bande.l, height: BAS.y - HAUT.y - HAUT.h, background: BANDE, opacity: bande.o }} />}
    <Compte b={haut} bande={bande} fin={VRAI} de={TAPE} o={t < TAPE - 3 ? 0 : 1 - borne((t - F.pas + 3) / 3)} />
    {t < F.pas && <Compte b={melange(caseDe(d.x, d.y, z), BAS, p)} bande={bande} fin={FAUX} de={TAPE + 1} lus={lus} orange={borne((t - ORANGE) / 1.6)} o={t < TAPE - 3 ? 0 : 1 - q} />}
    <Voile o={0.66 * borne((t - F.meme - 1) / 5) * (1 - borne((t - VA + 4) / 3))} b={[papier(G), papier(D)]} />
    {[LOGO, DATE, MONTANT].map((z, k) => <Pastille key={k} x={640} y={112 + (z[1] + z[3]) / 2} de={F.meme + [14, 36, 58][k]} a={VA - 4} signe="egal" />)}
    <Pastille x={(entreCar(HAUT, 0, 4)[0] + entreCar(HAUT, 0, 4)[1]) / 2} y={ENTRE} r={27} de={F.rib + 28} a={F.pas - 6} signe="egal" c={NOIR} fond="#e6e2dd" />
    {[0, 1, 2, 3].map((k) => { const [x, w] = entreCar(HAUT, 15 + k, 16 + k); return <Pastille key={k} x={(x + w) / 2} y={ENTRE} r={27} de={CHIFFRE(k) + 6} a={F.pas - 6} signe="diff" />; })}</>; };

/* ── 4 · la ligne orange redevient une ligne du mail ; il se referme sur sa pièce jointe ── */
const PK = 1.3, PY = (k: number) => 112 + 112 * k, PM = 56, POSE: Vue = { x: 640 - 230 * PK, y: PY(2), k: PK, p: PLIEE.p }, RANGE: Vue = { ...POSE, x: 110 };
const PLIE = F.pile - 3, enBoite = (c: Case): Boite => ({ x: c.x, y: c.y, l: c.l, h: c.h, r: c.r }), PJ = F.pas + 48;
const Mail: React.FC = () => { const t = useI(); if (t < F.pas || t >= PLIE + 17) return null; const q = saute(t, F.pas, 15);
  return <><Carte b={taille(t, [{ t: 0, b: enBoite(BAS) }, { t: F.pas, d: 13, b: MAIL }, { t: PLIE, d: 16, b: papier(POSE) }])}><Sort a={PLIE}><Courriel de={F.pas + 12} /></Sort></Carte><Sort a={PLIE}><Compte b={melange(BAS, DANS_MAIL, q)} fin={FAUX} orange={1} /></Sort></>; };

/* ── 5, 6, 7, 8 · la pile ; vous passez devant ; Omega les compare tous ; la mauvaise s'ouvre ── */
const QUI = ["SCI des Quais", "Papeteries Dumas", "Loca Pro", "Axelia", "Net Service"], FINS = ["5518", "3302", FAUX, "7740", "1186"], TOMBE = [F.pile + 9, F.pile + 10, 0, F.pile + 11, F.pile + 12];
const ETIQ = (k: number): Case => ({ x: 738, y: PY(k) + PM - 40, l: 372, h: 80, c: 40, r: 16, p: 22 }), PASSE = (k: number) => F.omega + 5 + k * 9;
const COURSE: [number, number, number, number][] = [[0, 0, 1190, 880], [F.pile + 20, F.pile + 33, 896, PY(0) + PM], ...[1, 2, 3, 4].map((k) => [F.pile + 33 + k * 5 - 5, F.pile + 33 + k * 5, 896, PY(k) + PM] as [number, number, number, number]), [F.qui + 2, F.qui + 13, 1180, 400], [F.qui + 11, F.qui + 23, 1097, PY(0) + PM], ...[1, 2, 3, 4].map((k) => [F.qui + 25 + k * 6 - 6, F.qui + 24 + k * 6, 1097, PY(k) + PM] as [number, number, number, number]), [F.qui + 51, F.qui + 64, 1250, 880]];
const Pile: React.FC = () => { const t = useI(); if (t < PJ - 1 || t >= F.releve + 1) return null;
  const e = arrive(t, PJ, 10), pj = { ...PIECE, y: PIECE.y + (1 - e) * 70 }, ouvre = saute(t, F.fiche, 15), seul = 1 - borne((t - F.fiche + 3) / 4), parti = 1 - borne((t - F.releve + 4) / 4), ecrit = (k: number) => F.qui + 14 + k * 2, corps = t < F.fiche ? 1 - borne((t - PLIE) / 3) : 1;
  let v = vers(pj, POSE, saute(t, PLIE, 16)); v = vers(v, RANGE, saute(t, F.qui + 2, 14)); v = vers(v, G, ouvre);
  const { x: cx, y: cy } = main(t, COURSE), souris = t > F.pile + 20 && t < F.qui + 64, sur = (k: number) => (souris ? borne(1.5 - Math.abs(cy - PY(k) - PM) / 56) : 0), dansPile = 1 - borne((t - F.qui) / 5), teinte = (k: number) => sur(k) * borne((t - F.qui - 18) / 4);
  const autre = (k: number): Vue => ({ x: v.x * (t < F.fiche ? 1 : 0) + (t < F.fiche ? 0 : RANGE.x) + 16 * sur(k) * dansPile, y: PY(k) + 3.7 * vient(t, TOMBE[k]), k: PK, p: POSE.p });
  return <>
    {t < F.fiche + 2 && QUI.map((_, k) => { if (k === 2) return null; const p = saute(t, F.qui + 5 + k * 2, 13); return p <= 0 ? null : <React.Fragment key={k}><Compte b={{ ...ETIQ(k), x: ETIQ(k).x - 390 * (1 - p) }} fin={FINS[k]} fond={mele16("#f2f0ed", "#dfdbd5", teinte(k))} de={ecrit(k)} v={3} o={seul} /></React.Fragment>; })}
    {t < F.fiche && t > F.qui + 9 && <Compte b={{ ...ETIQ(2), x: ETIQ(2).x - 390 * (1 - saute(t, F.qui + 9, 13)) }} fin={FAUX} orange={borne((t - PASSE(2) - 4) / 1.6)} fond={mele16("#f2f0ed", "#dfdbd5", teinte(2))} de={ecrit(2)} v={3} />}
    {[0, 1].map((k) => t >= TOMBE[k] && t < F.fiche + 2 && <Papier key={k} v={autre(k)} qui={QUI[k]} corps={0} o={seul} />)}
    <FicheOuverte />
    <Mail />
    <Papier v={{ ...v, x: v.x + 16 * sur(2) * dansPile }} o={borne((t - PJ + 0.6) / 3) * parti} corps={corps} tete={-1e4} de={t < F.fiche ? undefined : F.fiche + 10} vite={5} />
    {t < PLIE + 3 && <Compte b={caseDe(v.x, v.y, v.k)} fin={FAUX} o={borne((t - PJ + 0.6) / 3) * corps} />}
    {[3, 4].map((k) => t >= TOMBE[k] && t < F.fiche + 2 && <Papier key={k} v={autre(k)} qui={QUI[k]} corps={0} o={seul} />)}
    {t >= F.fiche && <Compte b={melange(ETIQ(2), caseDe(G.x, G.y, 1), saute(t, F.fiche + 3, 15))} fin={FAUX} orange={1} o={parti} />}
    {QUI.map((_, k) => <Pastille key={k} x={1160} y={PY(k) + PM} r={25} de={PASSE(k) + 5} a={F.fiche - 3} signe={k === 2 ? "diff" : "coche"} c={k === 2 ? "#ffffff" : NOIR} fond={k === 2 ? NOIR : "#e6e2dd"} />)}
    <Voile o={0.6 * borne((t - F.fiche - 62) / 7) * parti} b={[papier(G)]} net={une(G, RIB)} />
    <Pastille x={640} y={645} r={32} de={F.fiche + 70} a={F.releve - 4} signe="diff" />
    {souris && <Fleche x={cx} y={cy} k={1.25} />}</>; };

/* ── 8, 9, 10, 11, 12, 13, 14 · la même carte : la fiche, le relevé, la fenêtre, l'alerte, la fiche, la vraie facture ── */
const W = { s: 1, x: 220, y: 112 }, GS = 1.26, WG = { s: GS, x: 640 - 420 * GS, y: 112 - RANGS[0] * GS }, VOIT = F.suspend + 36, GROS = F.suspend + 68;
const RB: Boite = { x: R.x, y: R.y, l: R.l, h: R.h, r: 16 }, WB: Boite = { x: W.x, y: W.y, l: FEN.l * W.s, h: FEN.h * W.s, r: 11 }, AB: Boite = { x: WG.x, y: 112, l: FEN.l * GS, h: (FEN.h - RANGS[0]) * GS, r: 16 };
const FB: Boite = { ...papier(D), r: 24 }, GB: Boite = { ...papier(G), r: 24 }, CENTRE: Vue = { x: 410, y: 112, k: 1 };
const LOIN: Vue = { x: R.x, y: R.y, k: 1 }, BASR: Vue = { x: 157, y: 112 - 225 * 1.5, k: 1.5 }, HAUTR: Vue = { ...BASR, y: 112 };
const LUE = (k: number) => F.releve + 17 + k * 3.5, MONTEE = F.aucun + 14, DESCEND = F.aucun + 32, PAIRE = (k: number) => F.appelez + 32 + k * 5, APPEL = F.appelez + 60, PRIS = F.reponse + 3, SORT = F.fausse + 34, RECENTRE = F.fausse + 37, PLONGE = F.quand - 15, PRES: Vue = { k: 1.5, x: 640 - 230 * 1.5, y: 112 - 190 * 1.5 }, PRESB: Boite = { x: PRES.x, y: 112, l: 690, h: 590, r: 20 };
const FicheOuverte: React.FC = () => { const t = useI(); return t < F.fiche + 12 || t >= F.releve ? null : <Carte b={taille(t, [{ t: 0, b: { ...GB, x: G.x + 40 } }, { t: F.fiche + 12, d: 15, b: FB }])} fond="#f5f4f2"><DansFiche a={F.releve - 3} /></Carte>; };
const DansFiche: React.FC<{ a: number }> = ({ a }) => <Sort a={a}><Dans b={D}><FicheF de={F.fiche + 23} pas={4.4} /></Dans><Compte b={caseDe(D.x, D.y, 1)} fin={VRAI} fond="#ffffff" de={F.fiche + 47} v={1.5} /></Sort>;
/** Dans l'alerte, les mots lus : une bande derrière eux, en coordonnées de la fenêtre. Du blanc à 36 % : le fond s'éclaircit, le texte blanc reste blanc. */
const SURLIGNE: [number, number, number, number][] = [[GROS + 31, GROS + 43, 37.6, 340.4], [GROS + 45, F.appelez - 5, 582.6, 692.5]];
/** Le relevé défile : ses lignes entrent et sortent en fondu aux deux bords de la carte, jamais coupées net. */
const Fondus: React.FC<{ y: number }> = ({ y }) => { const t = useI(), o = borne((t - F.aucun) / 3) * (1 - borne((t - F.suspend + 3) / 3)), f = (haut: number, sens: string, v: number) => v <= 0 ? null : <i style={{ position: "absolute", left: R.x + 2, top: haut, width: R.l - 4, height: 28, background: `linear-gradient(${sens}, #fff, rgba(255,255,255,0))`, opacity: v }} />; return <>{f(R.y + 1, "to bottom", o * borne((R.y - y) / 24))}{f(R.y + R.h - 29, "to top", o)}</>; };
const Une: React.FC = () => { const t = useI(); if (t < F.releve || t >= F.quand + 3) return null;
  const p = saute(t, GROS, 17), rv = vers(vers(vers(LOIN, BASR, saute(t, F.aucun, 15)), HAUTR, doux(t, MONTEE, 16)), BASR, doux(t, DESCEND, 16)), w = { s: entre2(W.s, GS, p), x: entre2(W.x, WG.x, p), y: entre2(W.y, WG.y, p) }, c = entre2(gros(BASR, 12).y, gros(HAUTR, 0).y, doux(t, MONTEE, 16)), vers2 = saute(t, F.appelez, 15), blanche = borne((t - F.fausse) / 4), v = vers(vers(G, CENTRE, saute(t, RECENTRE, 14)), PRES, saute(t, PLONGE, 13));
  const b = taille(t, [{ t: 0, b: FB }, { t: F.releve - 1, d: 11, b: RB }, { t: F.suspend, d: 15, b: WB }, { t: GROS, d: 17, b: AB }, { t: F.appelez, d: 13, b: GB }, { t: F.fausse, d: 8, b: papier(G) }]), fond = t < F.suspend ? mele("#f5f4f2", "#ffffff", (t - F.releve) / 6) : mele("#ffffff", "#f5f4f2", vers2 * (1 - blanche));
  return <Carte o={1 - borne((t - F.quand + 1) / 4)} b={t < RECENTRE ? b : taille(t, [{ t: 0, b: papier(vers(G, CENTRE, saute(t, RECENTRE, 14))) }, { t: PLONGE, d: 13, b: PRESB }])} fond={fond}>
    {t < F.releve + 5 && <DansFiche a={F.releve - 3} />}
    {t < F.suspend + 4 && <Sort a={F.suspend - 3}><Dans b={{ x: rv.x - R.x * rv.k, y: rv.y - R.y * rv.k }} k={rv.k}><Releve pres={borne((t - F.aucun + 4) / 3)} serre={saute(t, F.aucun, 15)} de={F.releve + 7} treize={F.aucun} compte={MOIS12.filter((k) => t >= LUE(k) + 3).length} lu={(k) => (t - LUE(k) - 2.6) / 3} eteint={(k) => (t < MONTEE ? 0 : t >= MONTEE + 16 ? 1 : borne((rv.y + (R.r0 - R.y + (k + 0.5) * R.pas) * rv.k - c) / (R.pas * rv.k)))} /></Dans></Sort>}
    {t >= F.aucun && t < F.suspend && <Fondus y={rv.y} />}
    {t >= F.suspend && t < F.appelez + 4 && <Sort a={F.appelez - 3}><Dans b={w} k={w.s}><Paiements de={F.suspend + 2} alerte={VOIT} />{SURLIGNE.map(([de, a, x, z]) => t < de || t >= a + 2 ? null : <i key={de} style={{ position: "absolute", left: x, top: 454.6, width: z - x, height: 18, borderRadius: 4, background: "#fff", opacity: 0.36 * borne((t - de + 0.5) / 2) * (1 - borne((t - a) / 2)) }} />)}</Dans></Sort>}
    {t >= F.appelez && t < F.fausse + 4 && <Sort a={F.fausse - 1} dy={0}><Dans b={G}><FicheF de={F.appelez + 4} pas={2.6} lus={[0, 1, 2, 3, 4].filter((k) => t >= PAIRE(k)).length} /></Dans></Sort>}
    {t >= F.fausse && <Dans b={v} k={v.k}><Facture tete={F.fausse + 4} de={t < F.fausse + 25 ? F.fausse + 4 : undefined} v={5} /></Dans>}
    {t >= F.appelez && <Compte b={caseDe(v.x, v.y, v.k)} fin={VRAI} fond={mele16("#ffffff", "#f5f4f2", blanche)} de={F.appelez + 23} v={2.4} o={t < F.appelez + 22 ? 0 : 1} />}
  </Carte>; };
const MOIS12 = Array.from({ length: 12 }, (_, k) => k);
const Tel: React.FC = () => { const t = useI(); if (t < F.appelez + 5 || t >= F.quand) return null;
  const y = 780 * (1 - saute(t, F.appelez + 5, 13)), q = borne((t - F.fausse + 1) / 3), dx = 850 * saute(t, SORT, 14), b = taille(t, [{ t: 0, b: TELB }, { t: F.fausse, d: 14, b: papier(D) }]), c = TELB.x + TELB.l / 2;
  return <><Carte b={{ ...b, x: b.x + dx, y: b.y + y }}>
    {q < 1 && <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${y}px)` }}><Telephone n={[0, 1, 2, 3, 4].filter((k) => t >= PAIRE(k)).length} appel={APPEL} pris={PRIS} o={1 - q} /></div>}
    {t >= F.fausse && <><Dans b={{ x: D.x + dx, y: D.y }}><Facture tete={F.fausse + 8} de={t < F.fausse + 27 ? F.fausse + 9 : undefined} v={5.5} corps={1 - borne((t - SORT + 1) / 3)} /></Dans><Compte b={{ ...caseDe(D.x, D.y, 1), x: caseDe(D.x, D.y, 1).x + dx }} fin={FAUX} de={F.fausse + 16} v={3} o={t < F.fausse + 16 ? 0 : 1} orange={borne((t - F.fausse - 25) / 1.6)} /></>}
  </Carte>{t < PRIS && [0, 9, 18].map((k) => <Onde key={k} x={c} y={TELB.y + 516 * TELK} de={APPEL + 1 + k} r0={48 * TELK} r1={104 * TELK} d={16} c={NOIR} />)}</>; };

/* ── 15, 16 · la vraie facture tient dans la phrase ; ses chiffres changent ; l'étiquette devient le logo ── */
const C = 72, EC = 0.2 * C, LE = 266, MOT1 = [["Quand", 2.805, 7], ["un", 1.067, 9], ["RIB", 1.465, 11], ["change,", 3.275, 17]] as [string, number, number][], LARG = MOT1.reduce((s, m) => s + m[1] * C, 0) + 2 * EC + LE + 2 * 19;
const X1 = MOT1.map((_, k) => 640 - LARG / 2 + MOT1.slice(0, k).reduce((s, m) => s + m[1] * C, 0) + (k < 3 ? k * EC : 2 * EC + LE + 38)), ETI: Boite = { x: X1[2] + 1.465 * C + 19, y: 280, l: LE, h: 82, r: 20 };
const M2 = ligne(["rien", "ne", "part", "sans", "vous."], C, [3, 4]), VOUS: Bande = { y: 384, h: 94, xs: [[M2[3].x - 14, M2[4].x + M2[4].l + 12]] };
const LC = 112, LR = 50, LL = 2 * LR + 24 + L["Omega"] * LC, LX = 640 - LL / 2, LY = 238, IY = 512, CE = 55, CI = 54, INV = [["Réservez", 3.893], ["votre", 2.162], ["appel", 2.336], ["offert", 2.284], ["sur", 1.342], ["omegaai.fr", 4.408], [".", 0.1]] as [string, number][];
const Fin: React.FC = () => { const t = useI(); if (t < F.quand - 1) return null;
  const A = F.quand, B = F.logo, Z = F.appel, q = saute(t, A - 1, 14), P = caseDe(PRES.x, PRES.y, PRES.k), e: Case = { ...melange(P, { ...ETI, c: CE, p: 24 }, q) }, orange = borne((t - A - 33) / 2), rx = entre2(P.x + P.p, ETI.x + 24 - 4.227 * CE, q);
  const LO: Boite = { x: LX, y: LY - LR, l: 2 * LR, h: 2 * LR, r: LR }, f = taille(t, [{ t: 0, b: { x: VOUS.xs[0][0], y: VOUS.y, l: VOUS.xs[0][1] - VOUS.xs[0][0], h: VOUS.h, r: 4 } }, { t: B, d: 12, b: { x: 192, y: 108, l: 896, h: 504, r: 44 } }, { t: B + 11, d: 14, b: LO }]), rr = Math.min(f.h, f.l) / 2;
  const CLIC = Z + 37, clic = borne((t - CLIC) / 1.6), ec = 9 * arrive(t, CLIC, 5), esp = 0.2 * CI, ou = INV.map(([, l]) => l * CI); let x = 640 - (ou.reduce((a, c) => a + c, 0) + 5 * esp) / 2; const X = ou.map((l, k) => { const r = x; x += l + (k < 5 ? esp : 0); return r; });
  const SITE: Boite = { x: X[5] - 10, y: IY - 36, l: ou[5] + 20, h: 74, r: 17 }, K: [number, number, number, number][] = [[0, 0, 1240, 880], [Z + 16, Z + 35, SITE.x + SITE.l * 0.6, IY + 31]], { x: cx, y: cy } = main(t, K);
  return <>
    {MOT1.map(([m, , d], k) => <Grand key={m} x={X1[k]} y={321} c={C} dy={0.3} de={A + d} a={B - 3}>{m}</Grand>)}{M2.map((m, k) => <Grand key={k} x={m.x} y={431} c={C} dy={0.3} de={A + 31 + k * 3.2} a={k > 2 ? B + 2 : B - 3}>{m.m}</Grand>)}
    {t < B + 9 && <Carte b={{ x: e.x, y: e.y, l: e.l, h: e.h, r: e.r }} fond={mele("#f5f4f2", O, orange)} ombre={0} filet={0} o={1 - borne((t - B + 3) / 5)}>
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${rx}px,${e.y + e.h / 2}px) scale(${e.c / 66})`, color: mele(NOIR, "#ffffff", orange) }}><div style={{ position: "absolute", left: 0, top: 0, transform: "translateY(-50%)", fontSize: 66, fontWeight: 550, letterSpacing: "-.01em", lineHeight: 1.2, whiteSpace: "pre", fontVariantNumeric: "tabular-nums", display: "flex", alignItems: "center" }}><span style={{ opacity: 1 - borne((t - A + 1) / 3) }}>{TEXTE.slice(0, 10)}</span><span>{TEXTE.slice(10)}</span><Bascule a={VRAI} b={FAUX} de={A + 23} pas={2.4} d={10} /></div></div>
    </Carte>}
    {t >= B && <Carte b={f} fond={O} ombre={0} filet={0} o={borne((t - B + 0.4) / 1.6)} />}
    {t >= B + 1 && <div style={{ position: "absolute", left: f.x + f.l / 2 - rr, top: f.y + f.h / 2 - rr, opacity: borne((t - B - 1) / 2) }}><Rond r={rr} signe="#fff" fond={O} /></div>}
    {t >= B + 23 && <Grand x={LX + 2 * LR + 24} y={LY} c={LC} dy={0.3} de={B + 24}>Omega</Grand>}
    {t >= B && <Rang y={LY + 112} c={46} g={10} de={B + 31} pas={2.4} s="Le logiciel qui fait le travail." />}
    {t >= Z && <><i style={{ position: "absolute", left: SITE.x, top: SITE.y, width: SITE.l, height: SITE.h, borderRadius: SITE.r, background: O, opacity: clic, transform: `scale(${1 - 0.05 * (arrive(t, CLIC, 2) - arrive(t, CLIC + 2, 6))})` }} />
      {INV.map(([m], k) => <Grand key={k} x={X[k] + (k < 5 ? -ec : k > 5 ? ec : 0)} y={IY} c={CI} dy={0.4} de={Z + k * 2.3} couleur={k === 5 ? mele(NOIR, "#ffffff", clic) : NOIR}>{m}</Grand>)}
      <Fleche x={cx} y={cy} k={1.35 - 0.12 * (arrive(t, CLIC - 1, 2) - arrive(t, CLIC + 2, 5))} o={borne((t - Z - 16) / 2)} /></>}
  </>; };
const mele16 = (a: string, b: string, k: number) => { const p = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `#${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * borne(k)).toString(16).padStart(2, "0")).join("")}`; };
const Rang: React.FC<{ y: number; c: number; g: number; de: number; pas: number; s: string }> = ({ y, c, g, de, pas, s }) => { const t = useI(); return <div style={{ position: "absolute", left: 0, width: 1280, top: y - 40, height: 80, display: "flex", alignItems: "center", justifyContent: "center", gap: g, fontSize: c, ...TITRE, letterSpacing: "-.045em", color: "#4b4a48" }}>{s.split(" ").map((m, k) => <span key={k} style={{ opacity: borne((t - de - k * pas + 0.5) / 3), transform: `translateY(${(1 - arrive(t, de + k * pas, 8)) * c * 0.45}px)` }}>{m}</span>)}</div>; };

/* ── LE TRAJET DU CADRE ── `sort` = l'image où il s'efface ; `noir` : c'est vous. */
const deux = (z: number[]): Bande => { const a = lieu(G, z), b = lieu(D, z); return { y: a.y, h: a.h, xs: [a.x, b.x] }; }, une = (v: Vue, z: number[]): Bande => { const a = lieu(v, z); return { y: a.y, h: a.h, xs: [a.x] }; };
const autour = (b: Boite, m: number): Bande => ({ y: b.y - m, h: b.h + 2 * m, xs: [[b.x - m, b.x + b.l + m]] });
const gros = (v: Vue, k: number): Bande => ({ y: v.y + (R.r0 - R.y + k * R.pas) * v.k, h: R.pas * v.k, xs: [[R.x + 20, R.x + R.l - 20]] });
const rang = (k: number): Bande => ({ y: R.r0 + k * R.pas, h: R.pas, xs: [[R.x + 20, R.x + R.l - 20]] }), etiq = (k: number): Bande => autour(enBoite(ETIQ(k)), 11);
const dansW = (v: { s: number; x: number; y: number }, x0: number, y0: number, x1: number, y1: number): Bande => ({ y: v.y + y0 * v.s, h: (y1 - y0) * v.s, xs: [[v.x + x0 * v.s, v.x + x1 * v.s]] }), al = (v: typeof W, m: number) => dansW(v, ALERTE.x - m, ALERTE.y - m, ALERTE.x + ALERTE.l + m, ALERTE.y + ALERTE.h + m);
/** Un arrêt du guide. Par défaut il s'éteint où il est et s'allume là-bas : LE CADRE NE PASSE SUR AUCUN TEXTE, même en mouvement.
 *  `net` : la case d'à côté, il y saute en une image. `suit` : il accompagne un objet qui bouge, collé à ses bords. */
type Arret = { t: number; d?: number; net?: boolean; suit?: boolean; doux?: boolean; b: Bande };
type Trajet = { de: number; sort: number; noir?: boolean; E: Arret[] };
const ETEINT = 2, gonfle = (b: Bande, m: number): Bande => ({ y: b.y - m, h: b.h + 2 * m, xs: b.xs.map(([x, w]) => [x - m, w + m]) });
const guide = ({ de, E }: Trajet, t: number): { b: Bande; o: number } => {
  let b = E[0].b, o = 1, m = 8 * (1 - arrive(t, de, 6));
  for (const e of E.slice(1)) { if (t < e.t) break; const q = t - e.t;
    if (e.net) { b = e.b; o = 1; m = 0; } else if (e.suit) { b = suis(t, [{ t: 0, b }, e]); m = 0; } else if (q < ETEINT) o = 1 - q / ETEINT; else { b = e.b; o = borne((q - ETEINT + 0.5) / 2); m = 8 * (1 - arrive(q, ETEINT, 6)); } }
  return { b: gonfle(b, m), o }; };
const TRAJETS: Trajet[] = [
  { de: F.meme + 1, sort: VA - 4, noir: true, E: [{ t: 0, b: deux(LOGO) }, { t: F.meme + 24, b: deux(DATE) }, { t: F.meme + 46, b: deux(MONTANT) }, { t: F.rib - 4, b: deux(RIB) }] },
  { de: ORANGE, sort: F.pas - 3, noir: true, E: [{ t: 0, b: autour(enBoite(BAS), 12) }] },
  { de: F.omega + 2, sort: F.releve - 5, E: [{ t: 0, b: etiq(0) }, ...[1, 2, 3, 4].map((k) => ({ t: PASSE(k), net: true, b: etiq(k) })), { t: PASSE(4) + 12, b: etiq(2) }, { t: F.fiche + 3, d: 15, suit: true, b: une(G, RIB) }, { t: F.fiche + 60, b: deux(RIB) }] },
  { de: F.releve + 11, sort: F.aucun - 5, E: [{ t: 0, b: rang(0) }, ...MOIS12.slice(1).map((k) => ({ t: LUE(k), net: true, b: rang(k) }))] },
  { de: DESCEND + 13, sort: F.suspend - 5, E: [{ t: 0, b: gros(HAUTR, 12) }, { t: DESCEND, d: 16, suit: true, doux: true, b: gros(BASR, 12) }] },
  { de: F.suspend + 17, sort: GROS + 29, E: [{ t: 0, b: dansW(W, 8, RANGS[2] + 1, 832, RANGS[3] - 1) }, { t: VOIT + 2, b: al(W, 6) }, { t: GROS, d: 17, suit: true, b: al(WG, 5) }, { t: GROS + 18, b: dansW(WG, 37, 411.5, 203, 439.5) }] },
  { de: F.appelez + 24, sort: F.fausse - 5, noir: true, E: [{ t: 0, b: une(G, TEL) }, { t: F.reponse + 18, b: une(G, RIB) }] },
  { de: F.fausse + 23, sort: SORT - 2, E: [{ t: 0, b: autour(papier(D), 0) }] },
  { de: F.quand + 47, sort: F.logo - 1, E: [{ t: 0, b: VOUS }] },
];
const trajet = (t: number) => TRAJETS.find((x) => t >= x.de && t < x.sort + 3);
/** Les endroits que le guide montre, et combien : d'un arrêt au suivant, le voile change en fondu. */
const zones = (t: number): { b: Bande; w: number }[] => { const s = trajet(t); if (!s) return []; const p = (k: number) => (k === 0 ? 1 : k >= s.E.length ? 0 : borne((t - s.E[k].t) / 5)); return s.E.map((e, k) => ({ b: e.b, w: p(k) * (1 - p(k + 1)) })); };
const Guide: React.FC = () => { const t = useI(), s = trajet(t); if (!s) return null; const g = guide(s, t), dedans = t >= GROS + 18 + ETEINT && t < F.appelez ? 1 : 0; return <Cadre b={g.b} vif={s.noir ? 0 : 1} blanc={dedans} file={0} o={g.o * borne((t - s.de + 0.5) / 2) * (1 - borne((t - s.sort) / 3))} />; };

/* ── Les phrases ── */
const Phrases: React.FC = () => <>
  <Phrase de={F.une - 2} a={F.meme} mots={mots("Une de ces deux factures est fausse.", [0, 2, 4, 6, 9, 14, 16])} />
  <Phrase de={F.meme - 1} a={F.rib} mots={mots("Même logo, même date, même montant.", [0, 2.5, 24, 26.5, 46, 48.5])} />
  <Phrase de={F.rib - 1} a={F.pas} mots={mots("Regardez le RIB.", [0, 4, 6])} />
  <Phrase de={F.pas - 1} a={F.pile} mots={mots("Ce n’est pas votre fournisseur.", [0, 2, 5, 9, 12])} />
  <Phrase de={F.pile - 1} a={F.qui} mots={mots("Et sa facture est dans votre pile.", [0, 2, 4, 8, 10, 12, 15])} />
  <Phrase de={F.qui - 1} a={F.omega} mots={mots("Chez vous, qui compare les RIB\u00a0?", [0, 2.5, 6, 9, 13, 15])} />
  <Phrase de={F.omega - 1} a={F.fiche} mots={mots("Omega, lui, les compare tous.", [0, 5, 9, 11, 15])} />
  <Phrase de={F.fiche - 1} a={F.releve} mots={mots("Il ouvre la fiche du fournisseur.", [0, 2, 5, 7, 10, 12])} />
  <Phrase de={F.releve - 1} a={F.aucun} mots={mots("Il relit douze mois de paiements.", [0, 2, 5, 8, 10.5, 12.5])} />
  <Phrase de={F.aucun - 1} a={F.suspend} mots={mots("Pas un seul vers ce compte.", [0, 2.5, 5, 8, 10, 12])} />
  <Phrase de={F.suspend - 1} a={F.appelez} mots={mots("Il suspend le paiement et il vous prévient.", [0, 2, 6, 8, 38, 40, 42, 45])} />
  <Phrase de={F.appelez - 1} a={F.reponse} mots={mots("Vous appelez le numéro que vous avez déjà.", [0, 2.5, 6, 8, 12, 14, 16.5, 19])} />
  <Phrase de={F.reponse - 1} a={F.fausse} mots={mots("«\u00a0On n’a pas changé de compte.\u00a0»", [0, 3, 6, 9, 13, 15])} />
  <Phrase de={F.fausse - 1} a={PLONGE + 1} mots={mots("La fausse ne sera pas payée.", [0, 2, 6, 8, 11, 13])} />
</>;

/** La phrase et son objet vont de 45 à 702 : le milieu, 373,5, tombe au milieu de l'image. */
const ECH = 0.78;
/** Pas de micro-rotation ici, contrairement aux autres films : tournées, les couches que le navigateur découpe selon ce qui s'anime ne se recalent pas au même endroit, et un texte posé saute d'une fraction de pixel. */
const Tout: React.FC = () => { const t = useI(); return <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translate(${1.5 * 640 * (1 - ECH)}px,${1.5 * (360 - 373.5 * ECH)}px) scale(${1.5 * ECH})`, transformOrigin: "0 0", fontFamily: "Geist", textRendering: "geometricPrecision" }}>
  <Deux />{t < PJ - 1 && <Mail />}<Pile /><Une /><Voile o={0.6 * borne((t - F.fiche - 62) / 7) * (1 - borne((t - F.releve + 2) / 3))} b={[FB]} net={une(G, RIB)} /><Tel />
  <Pastille x={574} y={645} r={23} de={F.reponse + 29} a={F.fausse - 1} signe="coche" /><Pastille x={CENTRE.x + 424} y={645} r={27} de={F.fausse + 47} a={PLONGE - 1} signe="coche" />
  <Fin /><Guide /><Phrases /></div>; };
export const IMAGES_FAUXRIB3 = F.fin;
export const FauxRib3: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><Tout /></AbsoluteFill></Depart.Provider></Clair.Provider>;
