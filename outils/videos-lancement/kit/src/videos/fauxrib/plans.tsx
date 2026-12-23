import { Check, Phone } from "lucide-react";
import React from "react";
import { BOITES, Vue } from "../../kit/omega";
import { arrive, borne, GRIS, O, Rond, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, PlanI, Recul, useI } from "../film/pieces";
import { entre, fuit, glisse, monte, vient } from "../travail/base";
import { Bande, Cadre, Case, caseDe, DATE, entre2, ESPACE, Etape, F, FAUX, Fiche, FOURNISSEURS, finDe, Grand, L, lieu, ligne, LOGO, melange, MONTANT, NOIR, Ombre, Papier, PAPIER, PARTOUT, Pose, Rib, RIB, saute, suis, TEL, Telephone, Titre, VRAI } from "./base";

/* ── Les places : la première image et la dernière sont la même ── */
const G = { x: 171, y: 138, k: 0.9 }, D = { x: 695, y: 138, k: 0.9 }, SEUL = { x: 706, y: 65, k: 1 };
const HAUT: Case = { x: 210, y: 274, l: 860, h: 116, c: 68, r: 26, p: 151 }, BAS: Case = { ...HAUT, y: 436 };
const Facture: React.FC<{ v: typeof G; o?: number; rib?: boolean; fin?: string; orange?: number }> = ({ v, o, ...r }) => <Pose {...v} {...PAPIER} o={o}><Papier {...r} /></Pose>;

/* 1, 2, 3 · deux factures ; on compare ; le RIB */
const RIB_VA = F.rib + 13, ORANGE = F.rib + 66;
const Devinette: React.FC = () => {
  const t = useI(), A = F.une, Z = F.pas; if (t >= Z + 24) return null;
  const e = entre(t, A - 3), p = saute(t, RIB_VA + 5, 17), pv = saute(t, RIB_VA, 13), range = (a: Case, b: Case): Case => ({ ...melange(a, b, p), y: entre2(a.y, b.y, pv) }), s = 1 - borne((t - RIB_VA - 1) / 4), q = glisse(t, Z), fini = borne((t - Z) / 5), faux = melange(range(caseDe(D.x, D.y, D.k), BAS), caseDe(SEUL.x, SEUL.y, SEUL.k), q);
  return <PlanI de={A - 1} a={F.pile}>
    <Recul s={1 + 0.1 * e} dy={150 * e}>{s > 0 && <><Facture v={G} o={s} rib={t < F.rib} /><Facture v={D} o={s} rib={t < F.rib} fin={FAUX} /></>}</Recul>
    {t >= F.rib && t < Z + 5 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${-30 * fini * fini}px)` }}><Rib b={range(caseDe(G.x, G.y, G.k), HAUT)} fin={VRAI} o={1 - fini} /></div>}
    {t >= Z && <Facture v={SEUL} o={borne((t - Z - 8) / 4)} rib={false} />}
    {t >= F.rib && <Rib b={faux} fin={FAUX} orange={borne((t - ORANGE) / 1.6)} />}
    <Titre de={A} a={F.meme} mots={[["Une", 1], ["de", 3], ["ces", 5], ["deux", 7], ["factures", 9], ["est", 12], ["fausse.", 14]]} />
    <Titre de={F.meme + 5} a={F.rib} mots={[["Même", 0], ["logo,", 2.5], ["même", 21], ["date,", 23.5], ["même", 42], ["montant.", 44.5]]} />
    <Titre de={F.rib + 5} a={Z} mots={[["Regardez", 0], ["le", 4], ["RIB.", 6]]} />
  </PlanI>;
};
/* 4 · la fausse, seule */
const Pas: React.FC = () => { const t = useI(), A = F.pas, Z = F.pile, C = 66; if (t < Z - 72 || t >= Z + 26) return null; return <>
  {t >= A && t < Z && <PlanI de={A + 24} a={Z}><Facture v={SEUL} rib={false} /><Rib b={caseDe(SEUL.x, SEUL.y, SEUL.k)} fin={FAUX} orange={1} /></PlanI>}
  <Cale><Phrases x={84} y={286} c={C} a={Z} lignes={[[["Ce", A + 8], ["n’est", A + 10], ["pas", A + 12.5]], [["votre", A + 17], ["fournisseur.", A + 20]]]} orange={1} /></Cale></>; };
/** Même échelle et même calage que les plans, pour ce qui se pose par-dessus deux plans. */
const Cale: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "scale(1.5) rotate(0.02deg)", transformOrigin: "0 0", fontFamily: "Geist", textRendering: "geometricPrecision" }}>{children}</div>;
/** Une ou deux lignes à gauche d'un papier. */
const Phrases: React.FC<{ x: number; y: number; c: number; a: number; lignes: [string, number][][]; orange?: number }> = ({ x, y, c, a, lignes, orange = -1 }) => { const t = useI(), s = borne((t - a) / 5); return s >= 1 ? null : <div style={{ position: "absolute", left: x, top: y, fontSize: c, ...TITRE, lineHeight: 1.12, color: NOIR, opacity: 1 - s, transform: `translateY(${-c * 0.42 * s * s}px)` }}>{lignes.map((l, j) => <div key={j} style={{ display: "flex", gap: ".2em", color: j === orange ? O : NOIR }}>{l.map(([m, d], k) => <M key={k} de={d} dy={c * 0.4}>{m}</M>)}</div>)}</div>; };

/* 5 · elle glisse dans la pile : les autres la recouvrent, l'orange disparaît dessous */
const PK = 1.25, PX = 352.5, PY = (k: number) => 128 + 110 * k;
const Pile: React.FC = () => {
  const t = useI(), A = F.pile, Z = F.qui; if (t < A || t >= Z) return null;
  const p = glisse(t, A), v = { x: entre2(SEUL.x, PX, p), y: entre2(SEUL.y, PY(2), p), k: entre2(1, PK, p) }, DE = [A + 3, A + 6, 0, A + 6, A + 10];
  return <PlanI de={A} a={Z}><div style={{ position: "absolute", inset: 0, transform: `translateY(${-monte(t, Z) * 5.6}px)` }}>
    {Object.keys(FOURNISSEURS).map((n, k) => { const v2 = k === 2 ? v : { x: PX, y: PY(k) + 3.2 * vient(t, DE[k]), k: PK }; return k !== 2 && t < DE[k] ? null : <Facture key={n} v={v2} {...(k === 2 ? { fin: FAUX, orange: 1 } : {})} {...{ de: n }} />; })}</div>
    <Titre de={A + 8} a={Z - 8} mots={[["Et", 0], ["sa", 2], ["facture", 4], ["est", 8], ["dans", 10], ["votre", 12.5], ["pile.", 15.5]]} /></PlanI>;
};

/* 6, 7 · « qui » est remplacé, dans le cadre, par Omega */
const C = 66, QUI = ligne(["Chez", "vous,", "qui", "compare", "les", "RIB ?"], C, [2, 2]), Q = QUI[2], ENQ: Bande = { y: 316, h: 88, xs: [[Q.x - 13, Q.x + Q.l + 13]] };
const LO = 50 + 12 + L["Omega,"] * C, SUITE = ["lui,", "les", "compare", "tous."], LS = SUITE.map((m) => L[m] * C), X0 = 640 - (LO + 28 + LS.reduce((a, b) => a + b, 0) + 3 * ESPACE * C) / 2, OM: Bande = { y: 316, h: 88, xs: [[X0 - 15, X0 + LO + 14]] };
const Signature: React.FC<{ c: number; r: number; v?: string }> = ({ c, r, v = "" }) => <span style={{ display: "flex", alignItems: "center", gap: r * 0.48, fontSize: c, ...TITRE, color: NOIR }}><Rond r={r} signe="#fff" />{`Omega${v}`}</span>;
/** Ce que le cadre contient : le premier contenu sort par le haut, le second entre par le bas. */
const Roule: React.FC<{ b: Bande; p: number; un: React.ReactNode; deux: React.ReactNode }> = ({ b, p, un, deux }) => { const [x, w] = b.xs[0], pose: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }; return <div style={{ position: "absolute", left: x, top: b.y, width: w - x, height: b.h, overflow: "hidden" }}>{p < 1 && <div style={{ ...pose, transform: `translateY(${-p * b.h}px)` }}>{un}</div>}{p > 0 && <div style={{ ...pose, transform: `translateY(${(1 - p) * b.h}px)` }}>{deux}</div>}</div>; };
const Qui: React.FC = () => {
  const t = useI(), A = F.qui, B = F.omega, Z = F.fiche; let x = X0 + LO + 28;
  return <PlanI de={A} a={Z + 6}>
    {QUI.map((m, k) => k === 2 && t >= B ? null : <Grand key={k} x={m.x} y={360} c={C} de={A + [2, 4.5, 8, 11, 15, 17][k]} a={B}>{m.m}</Grand>)}
    {t >= B && t < Z && <Roule b={cadre(t)} p={saute(t, B + 1, 15)} un={<span style={{ fontSize: C, ...TITRE, color: NOIR }}>qui</span>} deux={<Signature c={C} r={25} v="," />} />}
    {SUITE.map((m, k) => { const X = x; x += LS[k] + ESPACE * C; return <Grand key={m} x={X} y={360} c={C} dy={0.14} de={B + 14 + [0, 5, 7.5, 12][k]} a={Z}>{m}</Grand>; })}
    {t >= Z && <div style={{ position: "absolute", left: X0, top: 316, height: 88, display: "flex", alignItems: "center", opacity: 1 - borne((t - Z) / 4) }}><Signature c={C} r={25} v="," /></div>}
  </PlanI>;
};

/* 8, 9, 10 · la fiche, puis les douze mois : un relevé en papier, rien d'autre */
const NON = F.fiche + 50, R = { x: 300, y: 132, l: 680, h: 548, r0: 198, pas: 36 }, MOIS = ["décembre 2025", "janvier 2026", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre"], PASSE = (k: number) => F.releve + 24 + k * 4.4, TREIZE = F.aucun + 3;
const rang = (k: number): Bande => ({ y: R.r0 + k * R.pas, h: R.pas, xs: [[R.x + 16, R.x + R.l - 16]] });
const Enquete: React.FC = () => {
  const t = useI(), A = F.fiche, B = F.releve, Z = F.suspend; if (t < A || t >= Z + 24) return null;
  const pan = 1280 * glisse(t, B), n = arrive(t, NON, 6), sort = glisse(t, Z - 4) * 760;
  return <Voile de={A} a={Z + 20}>
    {pan < 1280 && <div style={{ position: "absolute", inset: 0, transform: `translate(${-pan}px,${3.2 * vient(t, A + 2)}px)` }}><Facture v={G} fin={FAUX} orange={borne((t - NON) / 1.6)} /><Pose {...D} {...PAPIER}><Fiche /></Pose>
      {t > NON && <div style={{ position: "absolute", left: 640 - 31, top: caseDe(0, G.y, 0.9).y + 22.5 - 31, width: 62, height: 62, borderRadius: 31, background: O, display: "grid", placeItems: "center", opacity: borne((t - NON) / 1.6), transform: `translateY(${-46 * (1 - n)}px)` }}><svg width={34} height={34} viewBox="0 0 34 34"><path d="M6 12.5H28M6 21.5H28M22.5 4.5L11.5 29.5" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" /></svg></div>}</div>}
    {pan > 0 && <div style={{ position: "absolute", inset: 0, transform: `translate(${1280 - pan}px,${-sort}px)` }}>
      <div style={{ position: "absolute", left: R.x, top: R.y, width: R.l, height: R.h }}><Ombre l={R.l} h={R.h} /><i style={{ position: "absolute", inset: 0, borderRadius: 8, background: "#fff", boxShadow: "0 0 0 1px rgba(40,30,20,.11)" }} /></div>
      <T x={R.x + 34} y={166} t={24} g={650} e={-0.04}>Paiements à Loca Pro</T><T x={R.x + R.l - 34} y={166} t={17.6} c={GRIS} a="d">12 derniers mois</T>
      {MOIS.map((m, k) => <Ligne key={m} k={k} m={m} fin={VRAI} de={PASSE(k) + 2.2} />)}
      {t > TREIZE + 5 && <Ligne k={12} m="décembre" fin={FAUX} />}
    </div>}
    <Titre de={A + 10} a={B} mots={[["Il", 0], ["ouvre", 2], ["la", 5], ["fiche", 7], ["du", 10], ["fournisseur.", 12]]} />
    <Titre de={B + 8} a={F.aucun} mots={[["Il", 0], ["relit", 2], ["douze", 5], ["mois", 8], ["de", 10.5], ["paiements.", 12.5]]} />
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-sort}px)` }}><Titre de={F.aucun + 6} a={Z + 20} mots={[["Pas", 0], ["un", 2.5], ["seul", 5], ["vers", 8], ["ce", 10], ["compte.", 12]]} /></div>
  </Voile>;
};
const Ligne: React.FC<{ k: number; m: string; fin: string; de?: number }> = ({ k, m, fin, de = 1e6 }) => { const t = useI(), y = R.r0 + (k + 0.5) * R.pas, faux = fin === FAUX; return <>
  {k > 0 && <i style={{ position: "absolute", left: R.x + 34, top: y - R.pas / 2, width: R.l - 68, height: 1, background: "#efedea" }} />}
  <T x={R.x + 34} y={y} t={18.6} c="#4d4b49">{m}</T><T x={R.x + 382} y={y} t={18.6} g={500} a="d" style={{ fontVariantNumeric: "tabular-nums" }}>2 140,00 €</T>
  {faux && <i style={{ position: "absolute", left: R.x + 440, top: y - 14.5, width: 128, height: 29, borderRadius: 7, background: O }} />}
  <T x={R.x + 450} y={y} t={18.6} g={faux ? 600 : 500} c={faux ? "#fff" : NOIR} style={{ fontVariantNumeric: "tabular-nums" }}>•••• {fin}</T>
  {t > de && <Check size={20} strokeWidth={2.7} color={NOIR} style={{ position: "absolute", left: R.x + R.l - 64, top: y - 10, opacity: borne((t - de) / 1.2) }} />}</>; };

/* 11 · la vraie fenêtre de l'accueil : la ligne Loca Pro, l'alerte, puis l'alerte en gros plan */
const W = { s: 0.93, x: 249.4, y: 134 }, WB = BOITES.paiements, AL = { x: 16.9, y: 392.8, l: 806.4, h: 185.4 }, ALERTE = F.suspend + 36, GROS = F.suspend + 82, GS = 1.4;
const surW = (x: number, y: number) => [W.x + x * W.s, W.y + y * W.s];
const alerte = (p: number) => { const s = entre2(W.s, GS, p), [ax, ay] = surW(AL.x, AL.y); return { s, x: entre2(ax, 640 - AL.l * GS / 2, p), y: entre2(ay, 408 - AL.h * GS / 2, p) }; };
const autour = (p: number): Bande => { const a = alerte(p), m = entre2(7, 14, p); return { y: a.y - m, h: AL.h * a.s + 2 * m, xs: [[a.x - m, a.x + AL.l * a.s + m]] }; };
const Suspend: React.FC = () => {
  const t = useI(), A = F.suspend, Z = F.appelez; if (t < A - 6 || t >= Z + 20) return null;
  const arr = (1 - glisse(t, A - 4)) * 760, p = glisse(t, GROS), a = alerte(p), vu = borne((t - ALERTE) / 1.8), reste = 1 - borne((t - GROS - 6) / 4);
  return <Voile de={A - 6} a={Z + 11}><div style={{ position: "absolute", inset: 0, transform: `translateY(${arr + monte(t, Z + 10) * 7.5}px)` }}>
    {reste > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: WB.l, height: WB.h, borderRadius: 11, background: "#fff", transformOrigin: "0 0", transform: `translate(${W.x}px,${W.y}px) scale(${W.s})`, opacity: reste }}><Ombre l={840} h={595} /><i style={{ position: "absolute", inset: 0, borderRadius: 11, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.1)" }} /><Vue nom="paiements" /><i style={{ position: "absolute", left: 6, top: 388, width: 828, height: 196, background: "#fff" }} /></div>}
    {vu > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: AL.l, height: AL.h, overflow: "hidden", borderRadius: 7, opacity: vu, transformOrigin: "0 0", transform: `translate(${a.x}px,${a.y}px) scale(${a.s})` }}><div style={{ position: "absolute", left: -AL.x, top: -AL.y, width: WB.l, height: WB.h }}><Vue nom="paiements" /></div></div>}
    <Titre de={A + 8} a={Z + 20} mots={[["Il", 0], ["suspend", 2], ["le", 6], ["paiement", 8], ["et", ALERTE - A + 4], ["il", ALERTE - A + 6], ["vous", ALERTE - A + 8], ["prévient.", ALERTE - A + 11]]} /></div>
  </Voile>;
};
/** Un plan sans fond : il passe par-dessus celui qui part. */
const Voile: React.FC<{ de: number; a: number; children: React.ReactNode }> = ({ de, a, children }) => { const t = useI(); return t < de || t >= a ? null : <Cale>{children}</Cale>; };

/* 12, 13 · c'est la personne qui appelle, avec son téléphone */
const FT = { x: 214, y: 138, k: 0.9 }, TP = { x: 812, y: 138, k: 1.06 };
const Appelle: React.FC = () => {
  const t = useI(), A = F.appelez, B = F.reponse, Z = F.fausse; if (t < A || t >= Z) return null;
  return <><Voile de={A} a={B}><div style={{ position: "absolute", inset: 0, transform: `translateY(${monte(t, B) * 7}px)` }}>
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${3.4 * vient(t, A + 7)}px)` }}><Pose {...FT} {...PAPIER}><Fiche /></Pose></div>
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${3.4 * vient(t, A + 14)}px)` }}><Pose {...TP} l={236} h={500}><Telephone /></Pose></div>
    <Titre de={A + 12} a={B + 20} mots={[["Vous", 0], ["appelez", 2.5], ["le", 6], ["numéro", 8], ["que", 12], ["vous", 14], ["avez", 16.5], ["déjà.", 19]]} /></div></Voile>
    <Voile de={B} a={Z}><div style={{ position: "absolute", left: 0, width: 1280, top: 258, display: "flex", justifyContent: "center", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 500, letterSpacing: "-.02em", color: "#6f6d69", opacity: borne((t - B - 1) / 4) * (1 - borne((t - Z + 5) / 4)) }}><Phone size={21} strokeWidth={2} />Loca Pro</div>
      <div style={{ position: "absolute", left: 0, width: 1280, top: 315, height: 90, display: "flex", alignItems: "center", justifyContent: "center", gap: 13, fontSize: C, ...TITRE, color: NOIR, opacity: 1 - borne((t - Z + 5) / 4), transform: `translateY(${-26 * borne((t - Z + 5) / 5) ** 2}px)` }}>{([["« On", 3], ["n’a", 5.5], ["pas", 8], ["changé", 11], ["de", 15], ["compte. »", 17]] as [string, number][]).map(([m, d]) => <M key={m} de={B + d} dy={27}>{m}</M>)}</div></Voile></>;
};

/* 14 · la première image revient ; la fausse sort de son cadre */
const PRIS = F.fausse + 38, SORT = F.fausse + 47, TOUR: Bande = { y: D.y - 13, h: PAPIER.h * D.k + 26, xs: [[D.x - 13, D.x + PAPIER.l * D.k + 13]] };
const Fausse: React.FC = () => {
  const t = useI(), A = F.fausse, Z = F.quand; if (t < A || t >= Z) return null; const e = entre(t, A - 1), d = 640 * glisse(t, SORT);
  return <PlanI de={A} a={Z}><Recul s={(1 + 0.1 * e)} dy={150 * e}><div style={{ position: "absolute", inset: 0, transform: `scale(${fuit(t, Z)})`, opacity: 1 - borne((t - Z + 5) / 4) }}><Facture v={G} /></div>{d < 640 && <div style={{ position: "absolute", inset: 0, transform: `translateX(${d}px)` }}><Facture v={D} fin={FAUX} orange={borne((t - PRIS) / 1.6)} /></div>}</Recul>
    <Titre de={A + 3} a={Z - 5} mots={[["La", 0], ["fausse", 2], ["ne", 6], ["sera", 8], ["pas", 11], ["payée.", 13]]} /></PlanI>;
};

/* 15, 16, 17 · la phrase, le logo, le rendez-vous : le cadre se pose sur les derniers mots, puis sur Omega, puis sur l'adresse */
const Q1 = ["Quand", "un", "RIB", "change,"], Q2 = ligne(["rien", "ne", "part", "sans", "vous."], C, [3, 4]), VOUS: Bande = { y: 362, h: 86, xs: [[Q2[3].x - 13, Q2[4].x + Q2[4].l + 11]] };
const LC = 88, LR = 40, LL = 2 * LR + LR * 0.48 + L["Omega"] * LC, LOGO_B: Bande = { y: 244, h: 128, xs: [[640 - LL / 2 - 26, 640 + LL / 2 + 26]] };
const SUR = ligne(["sur", "omegaai.fr."], C, [1, 1]), SITE: Bande = { y: 362, h: 86, xs: [[SUR[1].x - 13, SUR[1].x + SUR[1].l + 11]] };
const Fin: React.FC = () => {
  const t = useI(), A = F.quand, B = F.logo, Z = F.appel;
  const haut = (mots: string[], de: number, a: number, pas: number) => <div style={{ position: "absolute", left: 0, width: 1280, top: 275, height: 80, display: "flex", alignItems: "center", justifyContent: "center", gap: ESPACE * C, fontSize: C, ...TITRE, color: NOIR, opacity: 1 - borne((t - a) / 5), transform: `translateY(${-28 * borne((t - a) / 5) ** 2}px)` }}>{mots.map((m, k) => <M key={m} de={de + k * pas} dy={9}>{m}</M>)}</div>;
  return <PlanI de={A} a={F.fin}>
    {t < B + 6 && <>{haut(Q1, A + 7, B, 3)}{Q2.map((m, k) => k > 2 && t >= B ? null : <Grand key={k} x={m.x} y={405} c={C} dy={0.14} de={A + 20 + k * 3} a={B}>{m.m}</Grand>)}</>}
    {t >= B && t < Z && <><Roule b={cadre(t)} p={saute(t, B + 1, 15)} un={<span style={{ fontSize: C, ...TITRE, color: NOIR, display: "flex", gap: ESPACE * C }}><span>sans</span><span>vous.</span></span>} deux={<Signature c={LC} r={LR} />} /></>}
    {t >= B && t < Z + 6 && <div style={{ position: "absolute", left: 0, width: 1280, top: 412, height: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, fontSize: 40, ...TITRE, letterSpacing: "-.045em", color: "#4b4a48", opacity: 1 - borne((t - Z) / 5) }}>{["Le", "logiciel", "qui", "fait", "le", "travail."].map((m, k) => <M key={k} de={B + 14 + k * 2.6} dy={17}>{m}</M>)}</div>}
    {t >= Z && <><Roule b={cadre(t)} p={saute(t, Z, 14)} un={<Signature c={LC} r={LR} />} deux={<span style={{ fontSize: C, ...TITRE, color: NOIR }}>omegaai.fr.</span>} />{haut(["Réservez", "votre", "appel", "offert"], Z + 12, 1e6, 2.6)}<Grand x={SUR[0].x} y={405} c={C} dy={0.14} de={Z + 22}>sur</Grand></>}
  </PlanI>;
};

/* ── LE TRAJET DU CADRE, du premier plan au dernier ── */
const deux = (z: number[]): Bande => { const a = lieu(G, z), b = lieu(D, z); return { y: a.y, h: a.h, xs: [a.x, b.x] }; }, une = (v: typeof G, z: number[]): Bande => { const a = lieu(v, z); return { y: a.y, h: a.h, xs: [a.x] }; };
const chiffres = finDe(HAUT), M0 = 13;
const FINS: Bande = { y: HAUT.y - 16, h: BAS.y + BAS.h - HAUT.y + 32, xs: [[chiffres[0] - 9, chiffres[1] + 13]] }, LIGNE: Bande = { y: BAS.y - 13, h: BAS.h + 26, xs: [[BAS.x - 13, BAS.x + BAS.l + 13]] };
const FEUILLES = deux([-M0, -M0, PAPIER.l + M0, PAPIER.h + M0]), FEUILLE: Bande = { y: R.y - M0, h: R.h + 2 * M0, xs: [[R.x - M0, R.x + R.l + M0]] };
const LOCA: Bande = { y: W.y + 242.3 * W.s, h: 44 * W.s, xs: [[W.x + 7 * W.s, W.x + 833 * W.s]] };
/** Chaque trajet naît autour d'un objet entier et s'éteint sur place : LE CADRE NE PASSE JAMAIS SUR UNE PHRASE. `sort` = l'image où il commence à s'effacer. */
const TRAJETS: { de: number; sort: number; E: Etape[] }[] = [
  { de: F.meme - 2, sort: RIB_VA + 2, E: [{ t: 0, b: FEUILLES }, { t: F.meme + 3, d: 12, b: deux(LOGO) }, { t: F.meme + 24, d: 10, b: deux(DATE) }, { t: F.meme + 45, d: 11, b: deux(MONTANT) }, { t: F.rib + 1, d: 11, b: deux(RIB) }] },
  { de: F.rib + 50, sort: F.pile, E: [{ t: 0, b: { ...FINS, xs: LIGNE.xs } }, { t: F.rib + 50, d: 13, b: FINS }, { t: F.pas - 11, d: 10, b: LIGNE }, { t: F.pas, d: 21, b: une(SEUL, RIB) }] },
  { de: F.qui + 24, sort: F.releve, E: [{ t: 0, b: { y: 200, h: 320, xs: ENQ.xs } }, { t: F.qui + 24, d: 14, b: ENQ }, { t: F.omega, d: 21, b: OM }, { t: F.fiche, d: 22, b: une(G, RIB) }, { t: F.fiche + 34, d: 13, b: deux(RIB) }] },
  { de: F.releve + 13, sort: F.appelez - 10, E: [{ t: 0, b: FEUILLE }, { t: F.releve + 14, d: 12, b: rang(0) }, ...MOIS.slice(1).map((_, k) => ({ t: PASSE(k + 1), d: 4.2, b: rang(k + 1) })), { t: TREIZE, d: 9, b: rang(12) }, { t: F.suspend - 4, d: 21, b: LOCA }, { t: ALERTE - 1, d: 12, b: autour(0) }, { t: GROS, d: 21, b: autour(1) }] },
  { de: F.appelez + 20, sort: F.reponse - 17, E: [{ t: 0, b: une(FT, [-M0, -M0, PAPIER.l + M0, PAPIER.h + M0]) }, { t: F.appelez + 21, d: 13, b: une(FT, TEL) }] },
  { de: F.fausse + 24, sort: F.fin + 9, E: [{ t: 0, b: { ...TOUR, xs: [[G.x - 13, TOUR.xs[0][1]]] } }, { t: F.fausse + 24, d: 14, b: TOUR }, { t: F.quand - 7, d: 17, b: VOUS }, { t: F.logo, d: 21, b: LOGO_B }, { t: F.appel, d: 17, b: SITE }] },
];
const trajet = (t: number) => TRAJETS.find((x) => t >= x.de && t < x.sort + 4);
export function cadre(t: number): Bande { const s = trajet(t); return s ? suis(t, s.E) : PARTOUT; }
/** Noir quand c'est vous qui cherchez, orange quand c'est Omega. */
const Enqueteur: React.FC = () => { const t = useI(), s = trajet(t); if (!s) return null; const vif = t < F.releve ? borne((t - F.omega - 9) / 2) : t < F.appelez + 10 || t > F.reponse ? 1 : 0; return <Cale><Cadre b={suis(t, s.E)} vif={vif} o={borne((t - s.de + 0.5) / 3) * (1 - borne((t - s.sort) / 4))} /></Cale>; };

export const Plans: React.FC = () => <><Devinette /><Pile /><Pas /><Qui /><Enquete /><Suspend /><Appelle /><Fausse /><Fin /><Enqueteur /></>;
