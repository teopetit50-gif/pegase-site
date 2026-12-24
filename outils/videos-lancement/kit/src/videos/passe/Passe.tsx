import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Morceau, Vue } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, Clair, Curseur, Depart, ENCRE, O } from "../extrait/base";
import { Appel } from "../film/final";
import { mele, PlanI, RETARD, useI } from "../film/pieces";
import { clic, glisse, Horloge, main, monte, useT, voyage, Vue as V } from "../travail/base";
import { Avatar, BOUTON, caseR, CHAMP, Champ, COQUE, CREME, DOUX, EnTete, FILET, GRIS, heure, Mo, N, nb, Omega, PALE, Phrase, Pied, Plaque, Point, R, va } from "./objets";

/**
 * FILM 10, « IL A VOTRE MOT DE PASSE », version 4. Une horloge, `t`, en images à 30 i/s depuis le début.
 * Un seul monde du début à la fin : chaque objet devient le suivant, et travaille tant qu'il est là. Le découpage est dans decoupages/10-mot-de-passe.md.
 * Le curseur est toujours le voleur. Le rond orange est toujours Omega.
 * « Pas trop près » : tout le film est dessiné en 1280 × 720, puis montré à TAILLE, centré. Une carte fait 58 % de la largeur, un bouton en gros plan 44 %.
 */
export const Q = {
  recul: 34, points: 42, nuit: 50, dort: 82, touches: [102, 111, 120], quelquun: 129, plonge: 170, bon: 184, clic: 199, six: 205, chaque: 219, elle: 306, non: 368, liste: 452, message: 532, hugo: 602, ferme: 628, retour: 656,
  matin: 732, frappe2: 752, points2: 782, suite2: [801, 804, 807], appui2: 813, cases2: 817, chiffres2: 836, bouton2: 858, fenetre: 870, entiere: 910, replie: 968, lettres: 992, appel: 1062, fin: 1132,
};
export const IMAGES = Q.fin;
const CA: R = { x: 140, y: 126, l: 1000, h: 564, r: 46 }, dans = (b: R, dx = CA.x, dy = CA.y): R => ({ ...b, x: b.x + dx, y: b.y + dy });
/** Un trajet doux de `de`, en `n` images. */
const pas = (t: number, de: number, n: number) => { const p = borne((t - de) / n); return p * p * p * (10 - 15 * p + 6 * p * p); };
const chute = (t: number, de: number) => 860 * Math.pow(borne((t - de) / 12), 2.3);

/* ── La caméra de la nuit : le champ de tout près, la carte, le bouton de tout près, la carte ── */
const autour = (x: number, y: number, s: number, X: number, Y: number): V => ({ s, x: X - x * s, y: Y - y * s });
const TAILLE = 0.74, MILIEU = 368;
/** Toute la scène, à la même taille du début à la fin. MILIEU : le milieu du bloc que font la phrase et la carte. */
const Cadre: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${640 - 640 * TAILLE}px,${360 - MILIEU * TAILLE}px) scale(${TAILLE})` }}>{children}</div>;
/* Au début, le champ est seul au milieu ; la carte s'ouvre autour. Plus tard la carte ne bouge pas : c'est son bouton qui grandit dedans. */
const CHAMP_SEUL = autour(500, 235, 0.95, 640, MILIEU), POSEE: V = { s: 1, x: CA.x, y: CA.y }, LOUPE = 760 / BOUTON.l, YB = 461, BOUTON_PRES = autour(806, 444, LOUPE, 640, YB);
const cam = (t: number): V => t < Q.plonge ? voyage(glisse(t, Q.recul), CHAMP_SEUL, POSEE) : voyage(glisse(t, Q.plonge) - glisse(t, Q.six), POSEE, BOUTON_PRES);
/** Ce que le bouton va recouvrir s'efface avant qu'il grandisse. */
const autourDuBouton = (t: number) => t < Q.six ? 1 - borne((t - Q.plonge - 1) / 5) : borne((glisse(t, Q.six) - 0.75) / 0.2);
const cote = (t: number) => -COTE * (glisse(t, Q.elle) - glisse(t, Q.non)), COTE = 1440;

/* ── Les six cases : elles sortent d'un bouton, et deviennent autre chose ── */
type Coins = [number, number, number, number];
const part = (p: R, k: number): [R, Coins] => [{ x: p.x + (k * p.l) / 6, y: p.y, l: p.l / 6 + (k < 5 ? 2 : 0), h: p.h, r: 0 }, [0, 0, 0, 0]];
/** Le contour du bouton pendant qu'il se coupe ou se referme : un morceau est plus étroit que l'arrondi, c'est donc l'ensemble qu'on arrondit. */
const Bouts: React.FC<{ b: R; vif: boolean; children: React.ReactNode }> = ({ b, vif, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, clipPath: vif ? `inset(${b.y}px ${1280 - b.x - b.l}px ${720 - b.y - b.h}px ${b.x}px round ${b.r}px)` : undefined }}>{children}</div>;
const Case: React.FC<{ b: R; c: Coins; fond: string; bord?: number; vif?: boolean; dx?: number; children?: React.ReactNode }> = ({ b, c, fond, bord = 0, vif, dx = 0, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, borderRadius: c.map((x) => `${Math.max(0, x)}px`).join(" "), background: fond, transform: `translate(${b.x + dx}px,${b.y}px)`, boxShadow: bord > 0 ? `inset 0 0 0 ${vif ? 3.4 : 2}px ${vif ? ENCRE : FILET}` : undefined, overflow: "hidden" }}>{children}</div>;
const melange = (p: number, a: [R, Coins], b: [R, Coins]): [R, Coins] => [va(p, a[0], b[0]), a[1].map((x, i) => nb(p, x, b[1][i])) as Coins];
const rond = (b: R): [R, Coins] => [b, [b.r, b.r, b.r, b.r]];
const ECART = caseR(1).x - caseR(0).x - caseR(0).l;
const RANG: R = { ...dans(caseR(0)), l: caseR(5).x + caseR(5).l - caseR(0).x };

/** Les essais du voleur : l'instant du premier chiffre, le temps entre deux chiffres, le code tenté. */
const ESSAIS = [{ d: 236, p: 3, n: "410729" }, { d: 274, p: 2.4, n: "835516" }, { d: 391, p: 2.1, n: "206843" }].map((e) => ({ ...e, non: e.d + 5 * e.p + 4 }));
const LIGNE = (k: number) => 118 + 92 * k, NOMS = [["Maya", "M"], ["Hugo", "H"], ["Adam", "A"], ["Paul", "P"], ["Rémi", "R"]];
const GX = 86, GR = 34;

const Voleur: React.FC = () => {
  const t = useI(); if (t >= Q.liste + 24) return null;
  const v = cam(t), vc = voyage(glisse(t, Q.recul), CHAMP_SEUL, POSEE), g = glisse(t, Q.recul), corps = borne((g - 0.9) / 0.09), code = t >= Q.six, dx = cote(t), sort = borne((t - Q.liste) / 4), pied = 1 - borne((t - ESSAIS[0].non + 7) / 6);
  const minutes = nb(1 - Math.pow(1 - borne((t - Q.recul - 9) / 52), 2.2), 19 * 60 + 2, 27 * 60 + 12), vif = t >= Q.touches[2] + 5 && !code;
  const essai = ESSAIS.filter((e) => t >= e.d - 3).pop(), n = essai && t < essai.non ? Math.floor((t - essai.d) / essai.p) + 1 : 0, u = essai ? t - essai.non : -1, secoue = u >= 0 && u < 10 ? 13 * Math.sin(u * 1.9) * Math.exp(-u / 3.2) : 0;
  const P: R = { x: 640 - 380, y: YB - 56 * LOUPE, l: 760, h: 112 * LOUPE, r: 56 * LOUPE }, seul = autourDuBouton(t);
  const S0: R = { x: CHAMP_SEUL.x + (CHAMP.x + 6) * CHAMP_SEUL.s, y: CHAMP_SEUL.y + (CHAMP.y + 6) * CHAMP_SEUL.s, l: (CHAMP.l - 12) * CHAMP_SEUL.s, h: (CHAMP.h - 12) * CHAMP_SEUL.s, r: 32 };
  /* le curseur : il va cliquer, tente ses codes, puis s'en va */
  const y0 = CA.y + 178 + 142, cx = (k: number) => CA.x + 48 + k * 154.4 + 74, m = main(t, [[0, 0, 1600, 900], [132, 158, CA.x + 846, CA.y + 478], [Q.chaque, 232, cx(0), y0], [236, 254, cx(5), y0], [262, 272, cx(0), y0], [274, 289, cx(5), y0], [296, 306, cx(0), y0], [391, 404, cx(5), y0], [420, 448, 1620, 900]]), [mx, my] = [v.x + (m.x - CA.x) * v.s, v.y + (m.y - CA.y) * v.s];
  return <div style={{ position: "absolute", inset: 0, transform: `translateX(${dx}px)` }}>
    {t >= Q.recul && t < Q.liste + 4 && <Plaque b={va(g, S0, CA)} marge={12 * g + 0.01} o={borne(g / 0.04)}><EnTete minutes={minutes} o={corps * (1 - sort)} />
      <Pied vif={vif} o={corps * seul * (code ? pied : 1)} ob={0} /></Plaque>}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 564, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
      {!code && <Pied vif={vif} appui={clic(t, Q.clic)} o={0} ob={corps} />}
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 564, transformOrigin: "0 0", transform: `translate(${vc.x}px,${vc.y}px) scale(${vc.s})` }}>
      {!code && <Champ o={seul} frappe={1} pas={1} points={Q.points} pasPoint={1.15} suite={Q.touches} vague={134} />}
    </div>
    {code && ESSAIS.map((e, k) => { const f = e.non + 3; if (t < f || sort >= 1) return null; const p = arrive(t, f, 9), S = dans({ x: 48 + k * 309, y: 394, l: 286, h: 106, r: 30 }), b = va(p, { ...S, y: S.y + 44 }, S); return <div key={k} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, borderRadius: b.r, background: DOUX, boxShadow: `inset 0 0 0 1.6px ${FILET}`, opacity: borne((t - f + 0.5) / 2) * (1 - sort), transform: `translate(${b.x}px,${b.y}px)` }}><Mo x={b.l / 2} y={36} t={32} g={500} a={0.5} c={GRIS} e={0} style={{ fontVariantNumeric: "tabular-nums" }}>{`${e.n.slice(0, 3)} ${e.n.slice(3)}`}</Mo><Mo x={b.l / 2} y={74} t={25} g={600} a={0.5}>Refusé</Mo></div>; })}
    {code && <Bouts b={va(glisse(t, Q.six), P, RANG)} vif={glisse(t, Q.six) < 1}>{Array.from({ length: 6 }, (_, k) => {
      const p = glisse(t, Q.six), q = glisse(t, Q.liste + (k < 5 ? 1.5 + k * 0.7 : 0)), C = rond(dans(caseR(k))), but: [R, Coins] = k < 5 ? rond({ x: CA.x + 92 - 32, y: CA.y + LIGNE(k) - 32, l: 64, h: 64, r: 32 }) : rond({ x: GX - GR, y: CA.y + LIGNE(0) - GR, l: 2 * GR, h: 2 * GR, r: GR });
      const [b, c] = q > 0 ? melange(q, C, but) : melange(p, part(P, k), C), fond = q > 0 ? mele(DOUX, k < 5 ? "#e9e4dd" : O, k < 5 ? (q - 0.3) / 0.5 : (t - Q.liste) / 4) : mele(O, DOUX, (p - 0.45) / 0.4);
      return <Case key={k} b={b} c={c} fond={fond} bord={q > (k < 5 ? 0.1 : 0) ? 0 : borne((p - 0.8) / 0.1)} vif={p >= 1 && k === Math.min(5, n)} dx={secoue}>
        {q <= 0.1 && n > k && essai && <Mo x={66} y={85} t={86 * (0.7 + 0.3 * arrive(t, essai.d + k * essai.p, 4))} a={0.5} e={0}>{essai.n[k]}</Mo>}
        {q <= 0.1 && u >= 0 && u < 8 && essai && <Mo x={66} y={85 + 9 * Math.pow(u, 1.45)} t={86} a={0.5} e={0} c={GRIS} o={1 - borne((u - 1) / 6)}>{essai.n[k]}</Mo>}
        {q > 0.5 && k === 5 && <Omega x={b.l / 2} y={b.h / 2} r={b.l / 2} o={borne((q - 0.5) / 0.2)} />}
        {q > 0.6 && k < 5 && <Mo x={b.l / 2} y={b.h / 2 - 0.6} t={28.2} g={600} a={0.5} c="#5d5852" e={-0.02} o={borne((q - 0.7) / 0.25)}>{NOMS[k][1]}</Mo>}
      </Case>; })}</Bouts>}
    {code && t < Q.six + 3 && <Mo x={640} y={YB - 0.7 - 1.9 * LOUPE} t={38 * LOUPE} g={600} a={0.5} c={CREME} o={1 - (t - Q.six) / 3}>Continuer</Mo>}
    {t > 131 && mx < 1560 && t < Q.liste && <Curseur x={mx} y={my} k={0.74 * (1 + (v.s - 1) * 0.52) * (1 - 0.1 * clic(t, Q.clic))} />}
  </div>;
};
/** Le même code, chez Maya : les chiffres tournent et s'arrêtent un à un. */
const CODE = "482057";
const ChezMaya: React.FC = () => {
  const t = useI(); if (t < Q.elle || t >= Q.non + 22) return null;
  return <div style={{ position: "absolute", inset: 0, transform: `translateX(${COTE + cote(t)}px)` }}><Plaque b={CA}><EnTete minutes={3 * 60 + 12} />
    {[...CODE].map((c, k) => { const fin = Q.elle + 22 + k * 6, p = 1 - Math.pow(1 - borne((t - Q.elle) / (fin - Q.elle)), 2), z = +c - (1 - p) * (9 + 3 * k), b = Math.floor(z); return <Case key={k} b={{ ...caseR(k), h: 330 }} c={[34, 34, 34, 34]} fond={O}>{[b, b + 1].map((d) => <Mo key={d} x={66} y={165 + (d - z) * 210} t={118} a={0.5} e={0} c={CREME}>{((d % 10) + 10) % 10}</Mo>)}</Case>; })}
  </Plaque></div>;
};

/* ── La liste des accès, votre message, la réponse d'Omega ── */
const LG: R = { x: 104, y: 126, l: 540, h: 564, r: 46 }, MV: R = { x: 668, y: 126, l: 556, h: 270, r: 40 }, MO: R = { x: 668, y: 394, l: 556, h: 296, r: 40 }, GRAND = CA;
const rangee = (k: number): R => ({ x: LG.x + 24, y: LG.y + LIGNE(k) - 42, l: LG.l - 48, h: 84, r: 24 });
const VISITE = [Q.liste + 24, Q.liste + 32, Q.liste + 39, Q.liste + 46, Q.liste + 53], REVIENT = Q.liste + 62, COCHE = [Q.retour + 34, 0, Q.retour + 41, Q.retour + 48, Q.retour + 55], ENVOI = Q.message + 54;
const TEXTE = ["On a volé", "le téléphone de Hugo."];
/** « Ouvert » roule vers le haut, « Coupé » monte à sa place, lettre après lettre, en partant du rond d'Omega. */
const Statut: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t: c }) => {
  const t = useI(), d = Q.ferme + 7, mot = (m: string, vient: boolean) => <Mo x={x} y={y} t={c} a={1} g={vient ? 600 : 500} c={vient ? O : GRIS} style={{ clipPath: t < d + 22 ? "inset(6% -4% 0 -4%)" : undefined }}>{[...m].map((l, k) => { const q = arrive(t, d + (m.length - 1 - k) * 1.3 + (vient ? 2 : 0), 9); return <span key={k} style={{ display: "inline-block", transform: `translateY(${(vient ? 1 - q : -q) * 118}%)` }}>{l}</span>; })}</Mo>;
  return <>{t < d + 20 && mot("Ouvert", false)}{t >= d && mot("Coupé", true)}</>;
};
const Liste: React.FC = () => {
  const t = useI(); if (t < Q.liste + 4 || t >= Q.matin + 14) return null;
  const g = glisse(t, Q.message), L = va(g, CA, LG), ch = chute(t, Q.matin), coupe = t >= Q.ferme + 10, choisi = borne((t - REVIENT - 7) / 3), ax = nb(g, 92, 74);
  const p = glisse(t, Q.hugo) - glisse(t, Q.retour), H = va(p, { ...rangee(1) }, GRAND), f = glisse(t, Q.ferme), droite = L.l - nb(g, 60, 48);
  const fond = t < Q.ferme ? 1 - borne((t - Q.hugo + 1) / 5) : borne((t - Q.retour - 15) / 5);
  /* le statut de Hugo, en grand : le rond d'Omega passe par le haut de la carte, se pose à côté du mot, appuie, et le mot change */
  const monteR = glisse(t, Q.hugo - 6), poseR = glisse(t, Q.hugo + 12), appuie = clic(t, Q.ferme + 4), HAUT_R = GRAND.y + 92, XR = GRAND.x + 909, YR = GRAND.y + 282;
  /* le rond d'Omega */
  const suit = VISITE.slice(1).reduce((y, d, k) => y + 92 * pas(t, d - 6, 6), LIGNE(0)) - 276 * pas(t, REVIENT, 9), va1 = glisse(t, Q.hugo + 4), va2 = glisse(t, Q.retour), gx = nb(va2, nb(va1, nb(g, GX, 54), XR), MO.x + 66), gy = nb(va2, nb(poseR, nb(monteR, CA.y + suit, HAUT_R), YR), MO.y + 68), gr = nb(va2, nb(va1, GR, 43), 34) * (1 - 0.16 * appuie);
  const mv = glisse(t, Q.message + 4), env = glisse(t, ENVOI), M = va(env, va(mv, { x: L.x + L.l - 330, y: L.y + 30, l: 300, h: 180, r: 40 }, MV), { ...MV, h: 244 }), lettres = Math.floor((t - Q.message - 19) / 0.95), mo = glisse(t, Q.retour + 9), MR = va(mo, { x: gx - 32, y: gy - 32, l: 64, h: 64, r: 32 }, MO);
  const mess = t >= Q.message + 4 && <Plaque b={M} marge={10} o={fond}>
      <Avatar x={62} y={66} r={30} i="V" o={borne((mv - 0.75) / 0.2)} fond={ENCRE} c="#fff" /><Mo x={108} y={65} t={27} g={600} o={borne((mv - 0.75) / 0.2)}>Vous</Mo>
      {TEXTE.map((l, k) => { const deja = k ? TEXTE[0].length : 0, n = Math.max(0, Math.min(l.length, lettres - deja)); return n > 0 && <Mo key={k} x={36} y={140 + k * 50} t={43} g={500}>{l.slice(0, n)}</Mo>; })}
      {env < 0.9 && <div style={{ position: "absolute", left: M.l - 92, top: 34, width: 60, height: 60, borderRadius: 30, background: lettres >= 30 ? ENCRE : "#e3ded7", display: "grid", placeItems: "center", opacity: borne((mv - 0.8) / 0.2) * (1 - borne((env - 0.2) / 0.4)), transform: `scale(${1 - 0.14 * clic(t, ENVOI - 4)})` }}><svg width={28} height={28} viewBox="0 0 28 28"><path d="M14 23 V6 M6.5 13 L14 5.5 L21.5 13" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
      {env > 0.6 && <Mo x={M.l - 36} y={65} t={24} g={400} a={1} c={GRIS} e={-0.015} o={borne((env - 0.6) / 0.3)}>Envoyé</Mo>}
    </Plaque>;
  return <><div style={{ position: "absolute", inset: 0, transform: `translateY(${ch}px)` }}>
    {mess}
    <Plaque b={L} o={fond}>
      <Mo x={nb(g, 60, 44)} y={50} t={24} g={400} c={GRIS} e={-0.012} o={borne((t - Q.liste - 6) / 4)}>Les accès de votre entreprise</Mo>
      <i style={{ position: "absolute", left: 24, top: LIGNE(1) - 42, width: L.l - 48, height: 84, borderRadius: 24, background: COQUE, opacity: choisi }} />
      {NOMS.map(([nom, i], k) => { const e = arrive(t, Q.liste + 17 + k * 1.6, 9), o = borne((t - Q.liste - 17 - k * 1.6) / 3), non = coupe && k === 1, vu = borne((t - VISITE[k]) / 2.5), oc = COCHE[k] ? borne((t - COCHE[k]) / 2) : 0; if (k === 0 && t >= Q.matin) return null; return <React.Fragment key={k}>
        {k > 0 && k < 5 && <i style={{ position: "absolute", left: ax - 32, top: LIGNE(k) - 46, width: L.l - 2 * (ax - 32), height: 1.4, background: "#ece7e0", opacity: o * (k === 1 || k === 2 ? 1 - choisi : 1) }} />}
        {oc > 0 && t < COCHE[k] + 11 && <i style={{ position: "absolute", left: 24, top: LIGNE(k) - 42, width: L.l - 48, height: 84, borderRadius: 24, background: DOUX, opacity: oc * (1 - borne((t - COCHE[k] - 5) / 6)) }} />}
        {t >= Q.liste + 24 && <Avatar x={ax} y={LIGNE(k)} r={32} i={i} c={non ? PALE : undefined} />}
        <Mo x={ax + 54} y={LIGNE(k) + (1 - e) * 16} t={37} g={600} o={o} c={non ? PALE : ENCRE}>{nom}</Mo>
        <Mo x={droite} y={LIGNE(k) + (1 - arrive(t, VISITE[k], 8)) * 14} t={31} a={1} g={non ? 600 : 500} c={non ? O : GRIS} o={vu}>{non ? "Coupé" : "Ouvert"}</Mo></React.Fragment>; })}
    </Plaque>
    {mo > 0 && <Plaque b={MR} marge={10 * mo + 0.01} o={borne(mo * 8)}>
      <Mo x={112} y={67} t={29} g={600} o={borne((mo - 0.75) / 0.2)}>Omega</Mo><Mo x={MR.l - 36} y={67} t={24} g={400} a={1} c={GRIS} e={-0.015} o={borne((mo - 0.75) / 0.2)}>à l’instant</Mo>
      {["Accès de Hugo coupé", "Les autres comptes", "restent ouverts."].map((l, k) => { const d = Q.retour + 24 + k * 4; return <Mo key={k} x={36} y={[146, 202, 242][k] + (1 - arrive(t, d, 8)) * 18} t={k ? 32 : 43} g={k ? 400 : 600} c={k ? GRIS : ENCRE} o={borne((t - d) / 2.5)}>{l}</Mo>; })}
    </Plaque>}
    {(p > 0 || (t >= Q.hugo - 1 && t < Q.ferme)) && <Plaque b={H} marge={12 * p + 0.01} ombre={0.3 * borne(p * 2)} dedans={mele(COQUE, "#ffffff", p * 2.5)}>
      <Avatar x={nb(p, 50, 125)} y={nb(p, 42, 282)} r={nb(p, 32, 77)} i="H" c={mele("#5d5852", PALE, f)} />
      <Mo x={nb(p, 104, 229)} y={nb(p, 42, 282)} t={nb(p, 37, 94)} g={600} c={mele(ENCRE, PALE, f)}>Hugo</Mo>
      <Statut x={H.l - nb(p, 24, 173)} y={nb(p, 42, 282)} t={nb(p, 31, 89)} />
    </Plaque>}
    {t >= Q.liste + 24 && <Omega x={gx} y={gy} r={gr} />}
  </div></>;
};

/* ── Le matin : la ligne de Maya s'ouvre en carte, puis le bouton en fenêtre ── */
const PILULE: R = { x: 640 - 190, y: 406 - 70, l: 380, h: 140, r: 70 }, SE = 0.77, SP = (1226 * SE) / 884, ENTIERE: R = { x: 640 - 613 * SE, y: CA.y, l: 1226 * SE, h: 792.92 * SE, r: 9 }, PRES: R = { ...ENTIERE, h: 554.9 * SP, r: 12 }, CHAMP_FIN: R = { x: 640 - 430, y: 298, l: 860, h: 130, r: 44 };
/** De près, on voit les 884 premiers points de large et les 554,9 derniers de haut : la coupe tombe entre deux colonnes, sur aucun texte. */
const VP: V = { s: SP, x: PRES.x, y: PRES.y + PRES.h - 792.92 * SP }, VE: V = { s: SE, x: ENTIERE.x, y: ENTIERE.y };
const Matin: React.FC = () => {
  const t = useI(); if (t < Q.matin || t >= Q.fenetre + 3) return null;
  const p = glisse(t, Q.matin), rf = glisse(t, Q.bouton2), b = rf > 0 ? va(rf, CA, { ...PILULE, x: PILULE.x + 8, y: PILULE.y + 8, l: PILULE.l - 16, h: PILULE.h - 16, r: 62 }) : va(p, rangee(0), CA), code = t >= Q.cases2, s = 1 - borne((t - Q.bouton2) / 3), c = borne((p - 0.7) / 0.25) * s;
  const m = nb(1 - Math.pow(1 - borne((t - Q.matin - 10) / 38), 2.2), 3 * 60 + 12, 8 * 60 + 30), n = Math.floor((t - Q.chiffres2) / 3), vif = t >= Q.suite2[2] + 2, monteC = (1 - arrive(t, Q.matin + 12, 10)) * 70, oc = borne((t - Q.matin - 12) / 3);
  const U = va(rf, RANG, PILULE), ej = ECART * (1 - borne(rf * 1.6)), lj = (U.l - 5 * ej) / 6, rj = RANG.r * (1 - borne(rf * 1.9)), ferme = (k: number): [R, Coins] => [{ x: U.x + k * (lj + ej), y: U.y, l: lj + (ej < 1 && k < 5 ? 2 : 0), h: U.h, r: 0 }, [rj, rj, rj, rj]];
  return <><Plaque b={b} marge={12 * p + 0.01} o={1 - borne((rf - 0.75) / 0.2)}>
    <Avatar x={nb(p, 50, 84)} y={nb(p, 42, 84)} r={nb(p, 32, 34)} i="M" o={s} /><Mo x={nb(p, 104, 134)} y={nb(p, 42, 69)} t={nb(p, 37, 33)} g={600} o={s}>Maya</Mo><Mo x={134} y={103} t={22} g={400} c={GRIS} e={-0.012} o={c}>Comptable</Mo>
    <Mo x={b.l - 24} y={42} t={31} a={1} c={GRIS} o={1 - borne((p - 0.05) / 0.2)}>Ouvert</Mo><Mo x={b.l - 52} y={85} t={56} g={500} a={1} e={-0.045} o={c} style={{ fontVariantNumeric: "tabular-nums" }}>{heure(m)}</Mo>
    <div style={{ position: "absolute", inset: 0, borderRadius: b.r, clipPath: `inset(0 round ${b.r}px)` }}><div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: `translateY(${monteC}px) scale(${b.l / CA.l})`, opacity: oc }}>{t < Q.cases2 + 3 && <Champ o={1 - borne((t - Q.cases2 + 1) / 3)} frappe={Q.frappe2} pas={0.86} points={Q.points2} pasPoint={0.6} suite={Q.suite2} />}<Pied vif={vif} appui={clic(t, Q.appui2)} o={s} ob={code ? 0 : 1} /></div></div>
  </Plaque>
    {code && t < Q.fenetre && <Bouts b={rf > 0 ? U : va(glisse(t, Q.cases2 - 2), dans(BOUTON), RANG)} vif={rf > 0 || glisse(t, Q.cases2 - 2) < 1}>{[...CODE].map((ch, k) => { const q = glisse(t, Q.cases2 - 2), C = rond(dans(caseR(k))), [bb, cc] = rf > 0 ? ferme(k) : melange(q, part(dans(BOUTON), k), C), bon = n >= k; return <Case key={k} b={bb} c={cc} fond={bon ? O : mele(O, DOUX, (q - 0.45) / 0.4)} bord={bon ? 0 : borne((q - 0.8) / 0.1)} vif={q >= 1 && k === n + 1}>{bon && rf < 0.15 && <Mo x={66} y={85} t={86 * (0.7 + 0.3 * arrive(t, Q.chiffres2 + k * 3, 4))} a={0.5} e={0} c={CREME}>{ch}</Mo>}</Case>; })}</Bouts>}
  </>;
};
const Ouverte: React.FC = () => {
  const t = useI(); if (t < Q.fenetre || t >= Q.appel) return null;
  const o = glisse(t, Q.fenetre), e = glisse(t, Q.entiere), r = glisse(t, Q.replie), H = r > 0 ? va(r, ENTIERE, CHAMP_FIN) : e > 0 ? va(e, PRES, ENTIERE) : va(o, va(glisse(t, Q.bouton2), RANG, PILULE), PRES), w = voyage(e, VP, VE), champ = borne((r - 0.45) / 0.35), sortie = borne((t - Q.lettres - 3) / 5);
  const LIG = [1, 2, 3, 4, 5, 6].map((k) => Q.entiere + 13 + k * 5.4), anneau = arrive(t, Q.fenetre + 21, 8), an = borne((t - Q.fenetre - 21) / 2) * (1 - borne((t - Q.entiere) / 4));
  return <><div style={{ position: "absolute", left: 0, top: 0, width: H.l, height: H.h, transform: `translate(${H.x}px,${H.y}px)`, opacity: 1 - sortie }}>
    <Ombre l={H.l} h={H.h} dy={34} flou={80} retrait={36} c="60,42,26" o={0.3 * borne((t - Q.fenetre) / 5)} />
    <div style={{ position: "absolute", inset: 0, borderRadius: H.r, overflow: "hidden", background: "#fff" }}>
      {champ < 1 && <div style={{ position: "absolute", left: 0, top: 0, width: 1226, height: 792.92, transformOrigin: "0 0", transform: `translate(${w.x - H.x}px,${w.y - H.y}px) scale(${w.s})` }}><Vue nom="fiche" /><Vue nom="fiche-maya" style={{ clipPath: "inset(736.6px 1012px 0.7px 0.7px round 0 0 0 11px)" }} />
        <Morceau nom="fiche-devis" o={borne((t - Q.fenetre - 18) / 3)} dy={(1 - arrive(t, Q.fenetre + 18, 9)) * 22} />{LIG.map((d, k) => <Morceau key={k} nom={`fiche-a${k + 1}`} o={borne((t - d) / 3)} dy={(1 - arrive(t, d, 9)) * 26} />)}
        {an > 0 && <i style={{ position: "absolute", left: 7, top: 740.6, width: 201, height: 46, borderRadius: 12, boxShadow: `0 0 0 2.4px ${O}`, opacity: an, transformOrigin: "20% 50%", transform: `scale(${1.5 - 0.5 * anneau})` }} />}</div>}
      {o < 1 && <i style={{ position: "absolute", inset: 0, background: O, opacity: 1 - borne((o - 0.35) / 0.35) }} />}
      {champ > 0 && <i style={{ position: "absolute", inset: 0, background: DOUX, opacity: champ }} />}
    </div><i style={{ position: "absolute", inset: 0, borderRadius: H.r, boxShadow: champ > 0.5 ? `inset 0 0 0 3.2px ${ENCRE}` : "0 0 0 1px rgba(20,18,16,.1)", opacity: champ > 0.5 ? (champ - 0.5) * 2 : 1 - champ }} /></div>
    <Fin /></>;
};
/* ── Les points redeviennent des lettres ── */
const L1 = "Un mot de passe volé", L2 = "ne suffit pas pour entrer.", TF = 84;
const X1 = [0, 0.639, 1.175, 1.363, 2.18, 2.685, 3.04, 3.228, 3.771, 4.292, 4.48, 5.034, 5.537, 6.009, 6.481, 7.002, 7.19, 7.668, 8.196, 8.416, 8.937], X2 = [0, 0.524, 1.045, 1.233, 1.705, 2.216, 2.521, 2.843, 3.007, 3.362, 3.55, 4.105, 4.607, 5.089, 5.277, 5.82, 6.343, 6.874, 7.213, 7.401, 7.912, 8.41, 8.77, 9.069, 9.58, 9.861, 10.019];
const SIGNES = [[L1, X1, 304], [L2, X2, 402]].flatMap(([l, x, y], ligne) => [...(l as string)].map((c, k) => ({ c, ligne, x: 640 + ((x as number[])[k] - (x as number[])[(l as string).length] / 2) * TF, m: 640 + (((x as number[])[k] + (x as number[])[k + 1]) / 2 + 0.027 - (x as number[])[(l as string).length] / 2) * TF, y: y as number })).filter((s) => s.c !== " "));
/** Le point du champ d'où part chaque signe : ceux de la première ligne sont pris à intervalles réguliers, la seconde ligne prend les autres. */
const HAUT = Array.from({ length: 16 }, (_, k) => Math.round((k * 35.4) / 15)), BAS = SIGNES.map((_, i) => i).filter((i) => !HAUT.includes(i)), PLACE = [...HAUT, ...BAS];
const Fin: React.FC = () => {
  const t = useI(); if (t < Q.replie + 9) return null;
  return <div style={{ position: "absolute", inset: 0, transform: `translateY(${monte(t, Q.appel)}px)` }}>{SIGNES.map((s, j) => { const point = j === SIGNES.length - 1, d = point ? Q.lettres + 35 : Q.lettres + (s.ligne ? 17 + (j - 16) * 0.75 : j * 0.75), x0 = 640 + (PLACE[j] - (SIGNES.length - 1) / 2) * 20.4, p = arrive(t, d, 8), a = Q.replie + 10 + PLACE[j] * 0.22;
    if (t < a) return null; if (point) return <Point key={j} x={nb(p, x0, s.m)} y={nb(p, 363, s.y + TF * 0.315)} c={O} r={8} k={arrive(t, a, 5)} />;
    return t < d + 4.5 ? <Point key={j} x={nb(p, x0, s.m)} y={nb(p, 363, s.y)} k={arrive(t, a, 5) * (1 + 0.5 * p)} /> : <span key={j} style={{ position: "absolute", left: 0, top: 0, fontSize: TF, fontWeight: 500, lineHeight: 1, letterSpacing: "-.055em", transform: `translate(${s.x}px,${s.y - TF * 0.48 + (nb(p, 363, s.y) - s.y)}px)` }}>{s.c}</span>; })}</div>;
};
const Phrases: React.FC = () => <>
  <Phrase de={Q.nuit} a={Q.quelquun - 4} quand={[0, 3, 6, 9, 12, 15].map((x) => Q.nuit + x).concat(Q.dort, Q.dort + 5)}>Il est 3 h du matin. Elle dort.</Phrase>
  <Phrase de={Q.quelquun} a={Q.plonge - 1}>Quelqu’un a son mot de passe.</Phrase><Phrase de={Q.bon} a={Q.six + 4}>C’est le bon.</Phrase>
  <Phrase de={Q.chaque + 3} a={Q.elle + 3}>À chaque connexion, @Omega demande un code.</Phrase><Phrase de={Q.elle + 7} a={Q.non + 3}>Ce code, c’est elle qui l’a.</Phrase><Phrase de={Q.non + 7} a={Q.liste + 2} pas={3.4}>Il n’entre pas.</Phrase>
  <Phrase de={Q.liste + 6} a={Q.message + 1}>Et si on vole le téléphone de Hugo&nbsp;?</Phrase><Phrase de={Q.message + 5} a={Q.hugo - 2}>Vous nous prévenez.</Phrase><Phrase de={Q.hugo + 3} a={Q.matin}>Nous fermons son accès.</Phrase>
  <Phrase de={Q.matin + 4} a={Q.cases2 + 1} pas={3}>8 h 30.</Phrase><Phrase de={Q.cases2 + 5} a={Q.fenetre + 3} pas={3}>C’est bien elle.</Phrase><Phrase de={Q.fenetre + 9} a={Q.replie + 3} pas={4}>Elle entre.</Phrase>
</>;
const Corps: React.FC = () => { useT(); return <>
  <PlanI de={0} a={Q.appel}><Cadre><Liste /><Voleur /><ChezMaya /><Matin /><Ouverte /><Phrases /></Cadre></PlanI>
  <Horloge i={(t) => t - Q.appel + 1490}><AbsoluteFill style={{ transform: `scale(${TAILLE})` }}><Appel /></AbsoluteFill></Horloge>
</>; };
export const Passe: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><Corps /></AbsoluteFill></Depart.Provider></Clair.Provider>;
