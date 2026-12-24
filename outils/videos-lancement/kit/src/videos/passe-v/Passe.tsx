import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, Clair, Curseur, Depart, ENCRE, O } from "../extrait/base";
import { mele, PlanI, RETARD, useI } from "../film/pieces";
import { IMAGES, Q } from "../passe/Passe";
import { clic, glisse, Horloge, main, monte, useT, voyage, Vue as V } from "../travail/base";
import { Appel, Morceau, Vue } from "./ecran";
import { Avatar, BOUTON, caseJ, caseM, caseR, CHAMP, Champ, COQUE, CREME, DOUX, EnTete, FILET, GRIS, HC, heure, LC, Mo, nb, Omega, PALE, Phrase, Pied, Plaque, Point, R, va } from "./objets";

/**
 * FILM 10, « IL A VOTRE MOT DE PASSE », EN HAUTEUR (Reel, 1080 × 1920). La même histoire que `passe/`, aux mêmes instants : l'horloge `Q` est celle de la version large.
 * La scène fait 720 × 1280, agrandie 1,5 fois. Marges de 48 ; la phrase à 224 (deux lignes : 174 et 231) ; l'objet entre 286 et 1026 (REGLES.md, § 10).
 * Le curseur est toujours le voleur. Le rond orange est toujours Omega.
 */
export { IMAGES };
const LA = 720, HA = 1280, MX = LA / 2, MILIEU = 580;
const CA: R = { x: 48, y: 286, l: LC, h: HC, r: 44 }, dans = (b: R, dx = CA.x, dy = CA.y): R => ({ ...b, x: b.x + dx, y: b.y + dy });
/** Un trajet doux de `de`, en `n` images. */
const pas = (t: number, de: number, n: number) => { const p = borne((t - de) / n); return p * p * p * (10 - 15 * p + 6 * p * p); };
const chute = (t: number, de: number) => 1120 * Math.pow(borne((t - de) / 12), 2.3);

/* ── La caméra de la nuit : le champ de tout près, la carte, le bouton de tout près, la carte ── */
const autour = (x: number, y: number, s: number, X: number, Y: number): V => ({ s, x: X - x * s, y: Y - y * s });
/* Au début, le champ est seul au milieu ; la carte s'ouvre autour. Plus tard la carte ne bouge pas : c'est son bouton qui grandit dedans. */
const CHAMP_SEUL = autour(LC / 2, CHAMP.y + CHAMP.h / 2, 624 / CHAMP.l, MX, MILIEU), POSEE: V = { s: 1, x: CA.x, y: CA.y }, LOUPE = 552 / BOUTON.l, YB = CA.y + 392, BOUTON_PRES = autour(BOUTON.x + BOUTON.l / 2, BOUTON.y + BOUTON.h / 2, LOUPE, MX, YB);
const cam = (t: number): V => t < Q.plonge ? voyage(glisse(t, Q.recul), CHAMP_SEUL, POSEE) : voyage(glisse(t, Q.plonge) - glisse(t, Q.six), POSEE, BOUTON_PRES);
/** Ce que le bouton va recouvrir s'efface avant qu'il grandisse. */
const autourDuBouton = (t: number) => t < Q.six ? 1 - borne((t - Q.plonge - 1) / 5) : borne((glisse(t, Q.six) - 0.75) / 0.2);
const COTE = 830, cote = (t: number) => -COTE * (glisse(t, Q.elle) - glisse(t, Q.non));

/* ── Les six cases : elles sortent d'un bouton, et deviennent autre chose ── */
type Coins = [number, number, number, number];
const part = (p: R, k: number): [R, Coins] => [{ x: p.x + (k * p.l) / 6, y: p.y, l: p.l / 6 + (k < 5 ? 2 : 0), h: p.h, r: 0 }, [0, 0, 0, 0]];
/** Le contour du bouton pendant qu'il se coupe ou se referme : un morceau est plus étroit que l'arrondi, c'est donc l'ensemble qu'on arrondit. */
const Bouts: React.FC<{ b: R; vif: boolean; children: React.ReactNode }> = ({ b, vif, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, clipPath: vif ? `inset(${b.y}px ${LA - b.x - b.l}px ${HA - b.y - b.h}px ${b.x}px round ${b.r}px)` : undefined }}>{children}</div>;
const Case: React.FC<{ b: R; c: Coins; fond: string; bord?: number; vif?: boolean; dx?: number; children?: React.ReactNode }> = ({ b, c, fond, bord = 0, vif, dx = 0, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, borderRadius: c.map((x) => `${Math.max(0, x)}px`).join(" "), background: fond, transform: `translate(${b.x + dx}px,${b.y}px)`, boxShadow: bord > 0 ? `inset 0 0 0 ${vif ? 3 : 1.8}px ${vif ? ENCRE : FILET}` : undefined, overflow: "hidden" }}>{children}</div>;
const melange = (p: number, a: [R, Coins], b: [R, Coins]): [R, Coins] => [va(p, a[0], b[0]), a[1].map((x, i) => nb(p, x, b[1][i])) as Coins];
/** Le même trajet, en deux temps : la hauteur d'abord, la largeur deux images plus tard. Les cases du matin ne passent pas sur le nom d'Omega. */
const enDeux = (pv: number, ph: number, a: R, b: R): R => ({ x: nb(ph, a.x, b.x), l: nb(ph, a.l, b.l), y: nb(pv, a.y, b.y), h: nb(pv, a.h, b.h), r: nb(pv, a.r, b.r) });
const rond = (b: R): [R, Coins] => [b, [b.r, b.r, b.r, b.r]];
const ECART = caseR(1).x - caseR(0).x - caseR(0).l;
const RANG: R = { ...dans(caseR(0)), l: caseR(5).x + caseR(5).l - caseR(0).x }, RANGJ: R = { ...RANG, y: CA.y + caseJ(0).y };
/** Le chiffre d'une case : son corps, et le milieu de la case. */
const CH = 76, CX = caseR(0).l / 2, CY = caseR(0).h / 2;

/** Les essais du voleur : l'instant du premier chiffre, le temps entre deux chiffres, le code tenté. */
const ESSAIS = [{ d: 236, p: 3, n: "410729" }, { d: 274, p: 2.4, n: "835516" }, { d: 391, p: 2.1, n: "206843" }].map((e) => ({ ...e, non: e.d + 5 * e.p + 4 }));
const NOMS = [["Maya", "M"], ["Hugo", "H"], ["Adam", "A"], ["Paul", "P"], ["Rémi", "R"]];
/** La liste des accès : la hauteur de chaque ligne, dans la carte entière (g = 0) puis serrée au-dessus du message (g = 1). Le rond d'Omega a sa colonne, à gauche des noms. */
const LIGNE = (k: number, g = 0) => nb(g, 150 + 110 * k, 54 + 70 * k), GX = 56, GR = 30, AX = 142, AR = 36;

const Voleur: React.FC = () => {
  const t = useI(); if (t >= Q.liste + 24) return null;
  const v = cam(t), vc = voyage(glisse(t, Q.recul), CHAMP_SEUL, POSEE), g = glisse(t, Q.recul), corps = borne((g - 0.9) / 0.09), code = t >= Q.six, dx = cote(t), sort = borne((t - Q.liste) / 4), pied = 1 - borne((t - ESSAIS[0].non + 7) / 6);
  const minutes = nb(1 - Math.pow(1 - borne((t - Q.recul - 9) / 52), 2.2), 19 * 60 + 2, 27 * 60 + 12), vif = t >= Q.touches[2] + 5 && !code;
  const essai = ESSAIS.filter((e) => t >= e.d - 3).pop(), n = essai && t < essai.non ? Math.floor((t - essai.d) / essai.p) + 1 : 0, u = essai ? t - essai.non : -1, secoue = u >= 0 && u < 10 ? 10 * Math.sin(u * 1.9) * Math.exp(-u / 3.2) : 0;
  const P: R = { x: MX - (BOUTON.l * LOUPE) / 2, y: YB - (BOUTON.h * LOUPE) / 2, l: BOUTON.l * LOUPE, h: BOUTON.h * LOUPE, r: BOUTON.r * LOUPE }, seul = autourDuBouton(t);
  const S0: R = { x: CHAMP_SEUL.x + (CHAMP.x + 6) * CHAMP_SEUL.s, y: CHAMP_SEUL.y + (CHAMP.y + 6) * CHAMP_SEUL.s, l: (CHAMP.l - 12) * CHAMP_SEUL.s, h: (CHAMP.h - 12) * CHAMP_SEUL.s, r: 32 };
  /* le curseur : il va cliquer, tente ses codes, puis s'en va */
  const y0 = CA.y + caseR(0).y + 112, cx = (k: number) => CA.x + caseR(k).x + CX + 2, m = main(t, [[0, 0, 780, 1420], [132, 158, CA.x + 482, CA.y + 616], [Q.chaque, 232, cx(0), y0], [236, 254, cx(5), y0], [262, 272, cx(0), y0], [274, 289, cx(5), y0], [296, 306, cx(0), y0], [391, 404, cx(5), y0], [420, 448, 800, 900]]), [mx, my] = [v.x + (m.x - CA.x) * v.s, v.y + (m.y - CA.y) * v.s];
  return <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, transform: `translateX(${dx}px)` }}>
    {t >= Q.recul && t < Q.liste + 4 && <Plaque b={va(g, S0, CA)} marge={12 * g + 0.01} o={borne(g / 0.04)}><EnTete minutes={minutes} o={corps * (1 - sort)} />
      <Pied vif={vif} o={corps * seul * (code ? pied : 1)} ob={0} /></Plaque>}
    <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: HC, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}>
      {!code && <Pied vif={vif} appui={clic(t, Q.clic)} o={0} ob={corps} />}
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: LC, height: HC, transformOrigin: "0 0", transform: `translate(${vc.x}px,${vc.y}px) scale(${vc.s})` }}>
      {!code && <Champ o={seul} frappe={1} pas={1} points={Q.points} pasPoint={1.15} suite={Q.touches} vague={134} />}
    </div>
    {code && ESSAIS.map((e, k) => { const f = e.non + 3; if (t < f || sort >= 1) return null; const p = arrive(t, f, 9), S = dans({ x: 36, y: 374 + k * 91, l: 552, h: 79, r: 24 }), b = va(p, { ...S, y: S.y + 44 }, S); return <div key={k} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, borderRadius: b.r, background: DOUX, boxShadow: `inset 0 0 0 1.6px ${FILET}`, opacity: borne((t - f + 0.5) / 2) * (1 - sort), transform: `translate(${b.x}px,${b.y}px)` }}><Mo x={28} y={39} t={42} g={500} c={GRIS} e={0} style={{ fontVariantNumeric: "tabular-nums" }}>{`${e.n.slice(0, 3)} ${e.n.slice(3)}`}</Mo><Mo x={b.l - 28} y={39} t={36} g={600} a={1}>Refusé</Mo></div>; })}
    {code && <Bouts b={va(glisse(t, Q.six), P, RANG)} vif={glisse(t, Q.six) < 1}>{Array.from({ length: 6 }, (_, k) => {
      const p = glisse(t, Q.six), q = glisse(t, Q.liste + (k < 5 ? 1.5 + k * 0.7 : 0)), C = rond(dans(caseR(k))), but: [R, Coins] = k < 5 ? rond({ x: CA.x + AX - AR, y: CA.y + LIGNE(k) - AR, l: 2 * AR, h: 2 * AR, r: AR }) : rond({ x: CA.x + GX - GR, y: CA.y + LIGNE(0) - GR, l: 2 * GR, h: 2 * GR, r: GR });
      const [b, c] = q > 0 ? melange(q, C, but) : melange(p, part(P, k), C), fond = q > 0 ? mele(DOUX, k < 5 ? "#e9e4dd" : O, k < 5 ? (q - 0.3) / 0.5 : (t - Q.liste) / 4) : mele(O, DOUX, (p - 0.45) / 0.4);
      return <Case key={k} b={b} c={c} fond={fond} bord={q > (k < 5 ? 0.1 : 0) ? 0 : borne((p - 0.8) / 0.1)} vif={p >= 1 && k === Math.min(5, n)} dx={secoue}>
        {q <= 0.1 && n > k && essai && <Mo x={CX} y={CY} t={CH * (0.7 + 0.3 * arrive(t, essai.d + k * essai.p, 4))} a={0.5} e={0}>{essai.n[k]}</Mo>}
        {q <= 0.1 && u >= 0 && u < 8 && essai && <Mo x={CX} y={CY + 8 * Math.pow(u, 1.45)} t={CH} a={0.5} e={0} c={GRIS} o={1 - borne((u - 1) / 6)}>{essai.n[k]}</Mo>}
        {q > 0.5 && k === 5 && <Omega x={b.l / 2} y={b.h / 2} r={b.l / 2} o={borne((q - 0.5) / 0.2)} />}
        {q > 0.6 && k < 5 && <Mo x={b.l / 2} y={b.h / 2 - AR * 0.02} t={AR * 0.88} g={600} a={0.5} c="#5d5852" e={-0.02} o={borne((q - 0.7) / 0.25)}>{NOMS[k][1]}</Mo>}
      </Case>; })}</Bouts>}
    {code && t < Q.six + 3 && <Mo x={MX} y={YB - 0.7 - 2 * LOUPE} t={40 * LOUPE} g={600} a={0.5} c={CREME} o={1 - (t - Q.six) / 3}>Continuer</Mo>}
    {t > 131 && mx < 790 && t < Q.liste && <Curseur x={mx} y={my} k={0.72 * (1 + (v.s - 1) * 0.52) * (1 - 0.1 * clic(t, Q.clic))} />}
  </div>;
};
/** Le même code, chez Maya, en deux rangs de trois : les chiffres tournent et s'arrêtent un à un. */
const CODE = "482057";
const ChezMaya: React.FC = () => {
  const t = useI(); if (t < Q.elle || t >= Q.non + 22) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, transform: `translateX(${COTE + cote(t)}px)` }}><Plaque b={CA}><EnTete minutes={3 * 60 + 12} />
    {[...CODE].map((c, k) => { const fin = Q.elle + 22 + k * 6, p = 1 - Math.pow(1 - borne((t - Q.elle) / (fin - Q.elle)), 2), z = +c - (1 - p) * (9 + 3 * k), b = Math.floor(z), C = caseM(k); return <Case key={k} b={C} c={[C.r, C.r, C.r, C.r]} fond={O}>{[b, b + 1].map((d) => <Mo key={d} x={C.l / 2} y={C.h / 2 + (d - z) * 200} t={152} a={0.5} e={0} c={CREME}>{((d % 10) + 10) % 10}</Mo>)}</Case>; })}
  </Plaque></div>;
};

/* ── La liste des accès, votre message, la réponse d'Omega : la carte se serre en haut, la seconde sort par-dessous ── */
const LG: R = { x: 48, y: 286, l: 624, h: 388, r: 40 }, MV: R = { x: 48, y: 690, l: 624, h: 290, r: 40 }, MO: R = MV, GRAND = CA, AXS = 128, ARS = 26;
const rangee = (k: number): R => ({ x: LG.x + 20, y: LG.y + LIGNE(k, 1) - 33, l: LG.l - 40, h: 66, r: 20 });
const VISITE = [Q.liste + 24, Q.liste + 32, Q.liste + 39, Q.liste + 46, Q.liste + 53], REVIENT = Q.liste + 62, COCHE = [Q.retour + 34, 0, Q.retour + 41, Q.retour + 48, Q.retour + 55], ENVOI = Q.message + 54;
const TEXTE = ["On a volé", "le téléphone de Hugo."];
/** « Ouvert » roule vers le haut, « Coupé » monte à sa place, lettre après lettre, en partant du rond d'Omega. */
const Statut: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t: c }) => {
  const t = useI(), d = Q.ferme + 7, mot = (m: string, vient: boolean) => <Mo x={x} y={y} t={c} a={1} g={vient ? 600 : 500} c={vient ? O : GRIS} style={{ clipPath: t < d + 22 ? "inset(6% -4% 0 -4%)" : undefined }}>{[...m].map((l, k) => { const q = arrive(t, d + (m.length - 1 - k) * 1.3 + (vient ? 2 : 0), 9); return <span key={k} style={{ display: "inline-block", transform: `translateY(${(vient ? 1 - q : -q) * 118}%)` }}>{l}</span>; })}</Mo>;
  return <>{t < d + 20 && mot("Ouvert", false)}{t >= d && mot("Coupé", true)}</>;
};
const Liste: React.FC = () => {
  const t = useI(); if (t < Q.liste + 4 || t >= Q.matin + 14) return null;
  /* une fois l'accès de Hugo fermé, le rond a quitté sa colonne : les noms se recalent à gauche, pendant que la liste est cachée */
  const g = glisse(t, Q.message), L = va(g, CA, LG), ch = chute(t, Q.matin), coupe = t >= Q.ferme + 10, choisi = borne((t - REVIENT - 7) / 3), ax = t >= Q.ferme ? 66 : nb(g, AX, AXS), ar = nb(g, AR, ARS), li = (k: number) => LIGNE(k, g), hl = nb(g, 98, 66);
  const p = glisse(t, Q.hugo) - glisse(t, Q.retour), H = va(p, { ...rangee(1) }, GRAND), f = glisse(t, Q.ferme), droite = L.l - nb(g, 48, 42);
  const fond = t < Q.ferme ? 1 - borne((t - Q.hugo + 1) / 5) : borne((t - Q.retour - 16.5) / 4);
  /* le statut de Hugo, en grand : le rond d'Omega passe par le haut de la carte, se pose à côté du mot, appuie, et le mot change */
  const monteR = glisse(t, Q.hugo - 6), poseR = glisse(t, Q.hugo + 12), appuie = clic(t, Q.ferme + 4), HAUT_R = GRAND.y + 78, XR = GRAND.x + 526, YR = GRAND.y + 444;
  /* le rond d'Omega : au retour, il descend d'abord, puis va à gauche, pour ne pas passer sur « Coupé » */
  const suit = VISITE.slice(1).reduce((y, d, k) => y + 110 * pas(t, d - 6, 6), LIGNE(0)) - 330 * pas(t, REVIENT, 9), va1 = glisse(t, Q.hugo + 4), va2 = glisse(t, Q.retour), va3 = glisse(t, Q.retour + 5), gx = nb(va3, nb(va1, CA.x + nb(g, GX, 54), XR), MO.x + 66), gy = nb(pas(t, Q.retour, 10), nb(poseR, nb(monteR, CA.y + (g > 0 ? li(1) : suit), HAUT_R), YR), MO.y + 68) + 90 * Math.sin(Math.PI * pas(t, Q.retour, 22)), gr = nb(va2, nb(va1, nb(g, GR, 24), 50), 34) * (1 - 0.16 * appuie);
  const mv = glisse(t, Q.message + 4), env = glisse(t, ENVOI), M = va(env, va(mv, { x: L.x + 40, y: L.y + L.h - 200, l: 544, h: 180, r: 40 }, MV), { ...MV, h: 266 }), lettres = Math.floor((t - Q.message - 19) / 0.95), mo = glisse(t, Q.retour + 9), MR = va(mo, { x: gx - 32, y: gy - 32, l: 64, h: 64, r: 32 }, MO);
  const mess = t >= Q.message + 4 && t < Q.ferme && <Plaque b={M} marge={10} o={fond}>
      <Avatar x={66} y={70} r={32} i="V" o={borne((mv - 0.75) / 0.2)} fond={ENCRE} c="#fff" /><Mo x={114} y={69} t={31} g={600} o={borne((mv - 0.75) / 0.2)}>Vous</Mo>
      {TEXTE.map((l, k) => { const deja = k ? TEXTE[0].length : 0, n = Math.max(0, Math.min(l.length, lettres - deja)); return n > 0 && <Mo key={k} x={38} y={152 + k * 58} t={51} g={500}>{l.slice(0, n)}</Mo>; })}
      {env < 0.9 && <div style={{ position: "absolute", left: M.l - 98, top: 38, width: 62, height: 62, borderRadius: 31, background: lettres >= 30 ? ENCRE : "#e3ded7", display: "grid", placeItems: "center", opacity: borne((mv - 0.8) / 0.2) * (1 - borne((env - 0.2) / 0.4)), transform: `scale(${1 - 0.14 * clic(t, ENVOI - 4)})` }}><svg width={29} height={29} viewBox="0 0 28 28"><path d="M14 23 V6 M6.5 13 L14 5.5 L21.5 13" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
      {env > 0.6 && <Mo x={M.l - 40} y={69} t={27} g={400} a={1} c={GRIS} e={-0.015} o={borne((env - 0.6) / 0.3)}>Envoyé</Mo>}
    </Plaque>;
  return <><div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, transform: `translateY(${ch}px)` }}>
    {mess}
    <Plaque b={L} o={fond}>
      <Mo x={48} y={58} t={27} g={400} c={GRIS} e={-0.012} o={borne((t - Q.liste - 6) / 4) * (1 - borne((t - Q.message) / 6))}>Les accès de votre entreprise</Mo>
      <i style={{ position: "absolute", left: 20, top: li(1) - hl / 2, width: L.l - 40, height: hl, borderRadius: nb(g, 26, 20), background: COQUE, opacity: choisi }} />
      {NOMS.map(([nom, i], k) => { const e = arrive(t, Q.liste + 17 + k * 1.6, 9), o = borne((t - Q.liste - 17 - k * 1.6) / 3), non = coupe && k === 1, vu = borne((t - VISITE[k]) / 2.5), oc = COCHE[k] ? borne((t - COCHE[k]) / 2) : 0; if (k === 0 && t >= Q.matin) return null; return <React.Fragment key={k}>
        {k > 0 && <i style={{ position: "absolute", left: ax - ar, top: li(k) - nb(g, 55.7, 35.7), width: L.l - (ax - ar) - (L.l - droite), height: 1.4, background: "#ece7e0", opacity: o * (k === 1 || k === 2 ? 1 - choisi : 1) }} />}
        {oc > 0 && t < COCHE[k] + 11 && <i style={{ position: "absolute", left: 20, top: li(k) - 33, width: L.l - 40, height: 66, borderRadius: 20, background: DOUX, opacity: oc * (1 - borne((t - COCHE[k] - 5) / 6)) }} />}
        {t >= Q.liste + 24 && <Avatar x={ax} y={li(k)} r={ar} i={i} c={non ? PALE : undefined} />}
        <Mo x={ax + ar + nb(g, 24, 16)} y={li(k) + (1 - e) * 16} t={nb(g, 44, 34)} g={600} o={o} c={non ? PALE : ENCRE}>{nom}</Mo>
        <Mo x={droite} y={li(k) + (1 - arrive(t, VISITE[k], 8)) * 14} t={nb(g, 36, 30)} a={1} g={non ? 600 : 500} c={non ? O : GRIS} o={vu}>{non ? "Coupé" : "Ouvert"}</Mo></React.Fragment>; })}
    </Plaque>
    {mo > 0 && <Plaque b={MR} marge={10 * mo + 0.01} o={borne(mo * 8)}>
      <Mo x={114} y={67} t={31} g={600} o={borne((mo - 0.75) / 0.2)}>Omega</Mo><Mo x={MR.l - 40} y={67} t={27} g={400} a={1} c={GRIS} e={-0.015} o={borne((mo - 0.75) / 0.2)}>à l’instant</Mo>
      {["Accès de Hugo coupé", "Les autres comptes", "restent ouverts."].map((l, k) => { const d = Q.retour + 24 + k * 4; return <Mo key={k} x={38} y={[142, 200, 243][k] + (1 - arrive(t, d, 8)) * 18} t={k ? 36 : 50} g={k ? 400 : 600} c={k ? GRIS : ENCRE} o={borne((t - d) / 2.5)}>{l}</Mo>; })}
    </Plaque>}
    {(p > 0 || (t >= Q.hugo - 1 && t < Q.ferme)) && <Plaque b={H} marge={12 * p + 0.01} ombre={0.3 * borne(p * 2)} dedans={mele(COQUE, "#ffffff", p * 2.5)}>
      <Avatar x={nb(p, ax - 20, 118)} y={nb(p, 33, 226)} r={nb(p, ARS, 72)} i="H" c={mele("#5d5852", PALE, f)} />
      <Mo x={nb(p, ax - 20 + ARS + 16, 214)} y={nb(p, 33, 226)} t={nb(p, 34, 96)} g={600} c={mele(ENCRE, PALE, f)}>Hugo</Mo>
      <Statut x={nb(p, H.l - 22, 446)} y={nb(p, 33, 444)} t={nb(p, 30, 134)} />
    </Plaque>}
    {t >= Q.liste + 24 && <Omega x={gx} y={gy} r={gr} />}
  </div></>;
};

/* ── Le matin : la ligne de Maya s'ouvre en carte, puis le bouton en fenêtre ── */
const PILULE: R = { x: MX - 195, y: CA.y + 328 - 75, l: 390, h: 150, r: 75 }, SE = 1.5, FEN: R = { x: 48, y: 286, l: 416 * SE, h: 740, r: 20 }, CHAMP_FIN: R = { x: 48, y: MILIEU - 60, l: 624, h: 120, r: 40 };
const Matin: React.FC = () => {
  const t = useI(); if (t < Q.matin || t >= Q.fenetre + 3) return null;
  const p = glisse(t, Q.matin), rf = glisse(t, Q.bouton2), b = rf > 0 ? va(rf, CA, { ...PILULE, x: PILULE.x + 8, y: PILULE.y + 8, l: PILULE.l - 16, h: PILULE.h - 16, r: 62 }) : va(p, rangee(0), CA), code = t >= Q.cases2, s = 1 - borne((t - Q.bouton2) / 3), c = borne((p - 0.7) / 0.25) * s;
  const m = nb(1 - Math.pow(1 - borne((t - Q.matin - 10) / 38), 2.2), 3 * 60 + 12, 8 * 60 + 30), n = Math.floor((t - Q.chiffres2) / 3), vif = t >= Q.suite2[2] + 2, monteC = (1 - arrive(t, Q.matin + 12, 10)) * 70, oc = borne((t - Q.matin - 12) / 3);
  const U = va(rf, RANGJ, PILULE), ej = ECART * (1 - borne(rf * 1.6)), lj = (U.l - 5 * ej) / 6, rj = RANG.r * (1 - borne(rf * 1.9)), ferme = (k: number): [R, Coins] => [{ x: U.x + k * (lj + ej), y: U.y, l: lj + (ej < 1 && k < 5 ? 2 : 0), h: U.h, r: 0 }, [rj, rj, rj, rj]];
  return <><Plaque b={b} marge={12 * p + 0.01} o={1 - borne((rf - 0.75) / 0.2)}>
    <Avatar x={nb(p, 46, 76)} y={nb(p, 33, 92)} r={nb(p, ARS, 36)} i="M" o={s} /><Mo x={nb(p, 46 + ARS + 16, 130)} y={nb(p, 33, 76)} t={nb(p, 34, 36)} g={600} o={s}>Maya</Mo><Mo x={130} y={112} t={23} g={400} c={GRIS} e={-0.012} o={c}>Comptable</Mo>
    <Mo x={b.l - 22} y={33} t={30} a={1} c={GRIS} o={1 - borne((p - 0.05) / 0.2)}>Ouvert</Mo><Mo x={b.l - 40} y={93} t={60} g={500} a={1} e={-0.045} o={c} style={{ fontVariantNumeric: "tabular-nums" }}>{heure(m)}</Mo>
    <div style={{ position: "absolute", inset: 0, borderRadius: b.r, clipPath: `inset(0 round ${b.r}px)` }}><div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: `translateY(${monteC}px) scale(${b.l / CA.l})`, opacity: oc }}>{t < Q.cases2 + 3 && <Champ o={1 - borne((t - Q.cases2 + 1) / 3)} frappe={Q.frappe2} pas={0.86} points={Q.points2} pasPoint={0.6} suite={Q.suite2} />}<Pied vif={vif} appui={clic(t, Q.appui2)} o={s} ob={code ? 0 : 1} /></div></div>
  </Plaque>
    {code && t < Q.fenetre && <Bouts b={rf > 0 ? U : enDeux(glisse(t, Q.cases2 - 2), glisse(t, Q.cases2), dans(BOUTON), RANGJ)} vif={rf > 0 || glisse(t, Q.cases2 - 2) < 1}>{[...CODE].map((ch, k) => { const q = glisse(t, Q.cases2 - 2), C = rond(dans(caseJ(k))), D = part(dans(BOUTON), k), [bb, cc] = rf > 0 ? ferme(k) : [enDeux(q, glisse(t, Q.cases2), D[0], C[0]), melange(q, D, C)[1]] as [R, Coins], bon = n >= k; return <Case key={k} b={bb} c={cc} fond={bon ? O : mele(O, DOUX, (q - 0.45) / 0.4)} bord={bon ? 0 : borne((q - 0.8) / 0.1)} vif={q >= 1 && k === n + 1}>{bon && rf < 0.15 && <Mo x={CX} y={CY} t={CH * (0.7 + 0.3 * arrive(t, Q.chiffres2 + k * 3, 4))} a={0.5} e={0} c={CREME}>{ch}</Mo>}</Case>; })}</Bouts>}
  </>;
};
/** La fenêtre, en version téléphone : Maya y est nommée en haut. À l'instant où la version large recule, la page défile jusqu'à l'activité, puis suit les lignes qui arrivent. Le haut de la fenêtre (89 points) reste en place. */
const HAUT_F = 89, DEFILE = 229, FOND = 401;
const Ouverte: React.FC = () => {
  const t = useI(); if (t < Q.fenetre || t >= Q.appel) return null;
  const o = glisse(t, Q.fenetre), e = glisse(t, Q.entiere), r = glisse(t, Q.replie), H = r > 0 ? va(r, FEN, CHAMP_FIN) : va(o, va(glisse(t, Q.bouton2), RANGJ, PILULE), FEN), champ = borne((r - 0.45) / 0.35), sortie = borne((t - Q.lettres - 3) / 5);
  const LIG = [1, 2, 3, 4, 5, 6].map((k) => Q.entiere + 13 + k * 5.4), suit = DEFILE * e + (FOND - DEFILE) * pas(t, LIG[2] + 1, 18), anneau = arrive(t, Q.fenetre + 21, 8), an = borne((t - Q.fenetre - 21) / 2) * (1 - borne((t - Q.entiere) / 4));
  return <><div style={{ position: "absolute", left: 0, top: 0, width: H.l, height: H.h, transform: `translate(${H.x}px,${H.y}px)`, opacity: 1 - sortie }}>
    <Ombre l={H.l} h={H.h} dy={34} flou={80} retrait={36} c="60,42,26" o={0.3 * borne((t - Q.fenetre) / 5)} />
    <div style={{ position: "absolute", inset: 0, borderRadius: H.r, overflow: "hidden", background: "#fff" }}>
      {champ < 1 && <div style={{ position: "absolute", left: 0, top: 0, width: 416, height: FEN.h / SE, transformOrigin: "0 0", transform: `translate(${FEN.x - H.x}px,${FEN.y - H.y}px) scale(${SE})` }}>
        <div style={{ position: "absolute", left: 0, top: HAUT_F, width: 416, height: FEN.h / SE - HAUT_F, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-HAUT_F - suit}px)` }}><Vue />{[1, 2].map((k) => <Morceau key={k} nom={`v${k}`} o={borne((t - Q.fenetre - 15 - 3 * k) / 3)} dy={(1 - arrive(t, Q.fenetre + 15 + 3 * k, 9)) * 22} />)}{LIG.map((d, k) => <Morceau key={k} nom={`a${k + 1}`} o={borne((t - d) / 3)} dy={(1 - arrive(t, d, 9)) * 26} />)}</div></div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 416, height: HAUT_F, overflow: "hidden" }}><Vue /></div>
        {an > 0 && <i style={{ position: "absolute", left: 8, top: 47, width: 104, height: 37, borderRadius: 11, boxShadow: `0 0 0 2px ${O}`, opacity: an, transformOrigin: "20% 50%", transform: `scale(${1.5 - 0.5 * anneau})` }} />}</div>}
      {o < 1 && <i style={{ position: "absolute", inset: 0, background: O, opacity: 1 - borne((o - 0.35) / 0.35) }} />}
      {champ > 0 && <i style={{ position: "absolute", inset: 0, background: DOUX, opacity: champ }} />}
    </div><i style={{ position: "absolute", inset: 0, borderRadius: H.r, boxShadow: champ > 0.5 ? `inset 0 0 0 2.8px ${ENCRE}` : "0 0 0 1px rgba(20,18,16,.1)", opacity: champ > 0.5 ? (champ - 0.5) * 2 : 1 - champ }} /></div>
    <Fin /></>;
};
/* ── Les points redeviennent des lettres ── */
const L1 = "Un mot de passe volé", L2 = "ne suffit pas pour entrer.", TF = 61.5, PASF = 15.1;
const X1 = [0, 0.639, 1.175, 1.363, 2.18, 2.685, 3.04, 3.228, 3.771, 4.292, 4.48, 5.034, 5.537, 6.009, 6.481, 7.002, 7.19, 7.668, 8.196, 8.416, 8.937], X2 = [0, 0.524, 1.045, 1.233, 1.705, 2.216, 2.521, 2.843, 3.007, 3.362, 3.55, 4.105, 4.607, 5.089, 5.277, 5.82, 6.343, 6.874, 7.213, 7.401, 7.912, 8.41, 8.77, 9.069, 9.58, 9.861, 10.019];
const SIGNES = [[L1, X1, MILIEU - 37], [L2, X2, MILIEU + 37]].flatMap(([l, x, y], ligne) => [...(l as string)].map((c, k) => ({ c, ligne, x: MX + ((x as number[])[k] - (x as number[])[(l as string).length] / 2) * TF, m: MX + (((x as number[])[k] + (x as number[])[k + 1]) / 2 + 0.027 - (x as number[])[(l as string).length] / 2) * TF, y: y as number })).filter((s) => s.c !== " "));
/** Le point du champ d'où part chaque signe : ceux de la première ligne sont pris à intervalles réguliers, la seconde ligne prend les autres. */
const HAUT = Array.from({ length: 16 }, (_, k) => Math.round((k * 35.4) / 15)), BAS = SIGNES.map((_, i) => i).filter((i) => !HAUT.includes(i)), PLACE = [...HAUT, ...BAS];
const Fin: React.FC = () => {
  const t = useI(); if (t < Q.replie + 9) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${monte(t, Q.appel)}px)` }}>{SIGNES.map((s, j) => { const point = j === SIGNES.length - 1, d = point ? Q.lettres + 35 : Q.lettres + (s.ligne ? 17 + (j - 16) * 0.75 : j * 0.75), x0 = MX + (PLACE[j] - (SIGNES.length - 1) / 2) * PASF, p = arrive(t, d, 8), a = Q.replie + 10 + PLACE[j] * 0.22;
    if (t < a) return null; if (point) return <Point key={j} x={nb(p, x0, s.m)} y={nb(p, MILIEU, s.y + TF * 0.315)} c={O} r={5.8} k={arrive(t, a, 5)} />;
    return t < d + 4.5 ? <Point key={j} x={nb(p, x0, s.m)} y={nb(p, MILIEU, s.y)} r={5.8} k={arrive(t, a, 5) * (1 + 0.5 * p)} /> : <span key={j} style={{ position: "absolute", left: 0, top: 0, fontSize: TF, fontWeight: 500, lineHeight: 1, letterSpacing: "-.055em", transform: `translate(${s.x}px,${s.y - TF * 0.48 + (nb(p, MILIEU, s.y) - s.y)}px)` }}>{s.c}</span>; })}</div>;
};
const Phrases: React.FC = () => <>
  <Phrase de={Q.nuit} a={Q.quelquun - 4} quand={[0, 3, 6, 9, 12, 15].map((x) => Q.nuit + x).concat(Q.dort, Q.dort + 5)}>Il est 3 h du matin. Elle dort.</Phrase>
  <Phrase de={Q.quelquun} a={Q.plonge - 1}>Quelqu’un a son mot de passe.</Phrase><Phrase de={Q.bon} a={Q.six + 4}>C’est le bon.</Phrase>
  <Phrase de={Q.chaque + 3} a={Q.elle + 3}>À chaque connexion,|@Omega demande un code.</Phrase><Phrase de={Q.elle + 7} a={Q.non + 3}>Ce code, c’est elle qui l’a.</Phrase><Phrase de={Q.non + 7} a={Q.liste + 2} pas={3.4}>Il n’entre pas.</Phrase>
  <Phrase de={Q.liste + 6} a={Q.message + 1}>Et si on vole|le téléphone de Hugo&nbsp;?</Phrase><Phrase de={Q.message + 5} a={Q.hugo - 2}>Vous nous prévenez.</Phrase><Phrase de={Q.hugo + 3} a={Q.matin}>Nous fermons son accès.</Phrase>
  <Phrase de={Q.matin + 4} a={Q.cases2 + 1} pas={3}>8 h 30.</Phrase><Phrase de={Q.cases2 + 5} a={Q.fenetre + 3} pas={3}>C’est bien elle.</Phrase><Phrase de={Q.fenetre + 9} a={Q.replie + 3} pas={4}>Elle entre.</Phrase>
</>;
const Corps: React.FC = () => { useT(); return <>
  <PlanI de={0} a={Q.appel}><Liste /><Voleur /><ChezMaya /><Matin /><Ouverte /><Phrases /></PlanI>
  <Horloge i={(t) => t - Q.appel + 1490}><Appel /></Horloge>
</>; };
export const PasseV: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><Corps /></AbsoluteFill></Depart.Provider></Clair.Provider>;
