import React from "react";
import { AbsoluteFill } from "remotion";
import { BOITES, Fenetre, Vue } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { SYMBOLE } from "../../kit/symbole";
import { arrive, borne, Clair, Curseur, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { PlanI, Recul, RETARD, useI } from "../film/pieces";
import { clic, entre, fuit, Horloge, main, monte, vient } from "../travail/base";
import { camera, Cote, F, KO, LARGE, LIGNE, LOG, N, OMEGA, OME, ONGLET, OR, surO, Titre } from "./base";
import { CHOIX, Commande, COURRIEL, Courriel, Logiciel, MENU_ACHATS, va } from "./logiciel";

/** LE FILM « Gardez votre logiciel. » : quatorze ans, une facture, et le même logiciel le lendemain. */
export const IMAGES = F.fin;
const B = (n: string) => BOITES["saisie-" + n], L = B("0").l, H = B("0").h;
/** Un morceau d'un autre état de la fenêtre, à sa place exacte. */
const Zone: React.FC<{ nom: string; z: [number, number, number, number]; o?: number; dy?: number }> = ({ nom, z: [x, y, l, h], o = 1, dy = 0 }) => <Vue nom={nom} o={o} style={{ clipPath: `inset(${y}px ${L - x - l}px ${H - y - h}px ${x}px)`, transform: dy ? `translateY(${dy}px)` : undefined }} />;

/* ── Les instants du travail d'Omega ── */
const PREND = F.lit + 12, LU = [30, 35, 40, 45, 50].map((d) => F.lit + d), FAIT = F.lit + 56, VU = F.compare + 56, OUVRE = F.attend + 6, C = F.confirme + 25, ETAPES = [C + 2, C + 13, C + 22, C + 31], ECRIT = F.dedans + 28, ECRITURE = 40;
const BLOC = B("bloc"), COUPE = 519, CHUTE = B("o4").y - B("r4").y;

/** La fenêtre d'Omega, dans l'état où son travail en est. */
const Omega: React.FC<{ t: number }> = ({ t }) => {
  const fini = ETAPES.reduce((n, d, k) => (t >= d ? k + 4 : n), 0), o = (d: number) => borne((t - d) / 1.6), p = va(t, OUVRE, OUVRE + 10), ouvre = t > OUVRE && p < 1;
  const nom = fini ? "saisie-" + (fini - (o(ETAPES[fini - 4]) < 1 ? 1 : 0)) : t >= OUVRE + 10 ? "saisie-3" : t >= VU + 1.6 ? "saisie-2" : t >= FAIT + 1.6 ? "saisie-1" : "saisie-0", lit = t >= PREND && t < FAIT + 1.6;
  return <Fenetre nom={nom} {...OME} etats={fini ? [["saisie-" + fini, o(ETAPES[fini - 4])]] : t >= VU && t < VU + 1.6 ? [["saisie-2", o(VU)]] : []}>
    {lit && <><Zone nom="saisie-1" z={[20, 10, 560, 38]} o={o(PREND + 2)} /><Zone nom="saisie-1" z={[466, 58, L - 466, H - 60]} o={borne((t - PREND - 6) / 2)} />
      {t > PREND + 6 && LU.map((d, k) => { const b = B("v" + (k + 1)); return <i key={k} style={{ position: "absolute", left: b.x - 3, top: b.y, width: b.l + 6, height: b.h, background: "#fff", opacity: borne((t - PREND - 6) / 2) * (1 - borne((t - d) / 3)) }} />; })}
      <Vue nom="saisie-1" o={o(FAIT)} /></>}
    {ouvre && <><i style={{ position: "absolute", left: 18, top: BLOC.y - 1, width: COUPE - 18, height: 340, background: "#fff" }} /><Zone nom="saisie-3" z={[0, B("o4").y, COUPE, H - B("o4").y]} dy={-CHUTE * (1 - p)} /><Zone nom="saisie-3" z={[0, BLOC.y - 1, COUPE, 1 + BLOC.h - CHUTE * (1 - p)]} /><Zone nom="saisie-3" z={[COUPE, 58, L - COUPE, H - 60]} o={borne((t - OUVRE) / 5)} /></>}
  </Fenetre>;
};

/** Le courriel arrive sur la fenêtre d'Omega ; quand elle le lit, il se resserre en « Extrait de la facture ». */
const Arrivee: React.FC<{ t: number }> = ({ t }) => {
  if (t < F.arrive + 4 || t >= PREND + 11) return null; const q = va(t, PREND, PREND + 9), E = B("extrait"), m = (a: number, b: number) => a + (b - a) * q, l = m(COURRIEL.l, E.l * OME.s), h = m(COURRIEL.h, E.h * OME.s), r = m(12, 6);
  return <div style={{ position: "absolute", left: m(COURRIEL.x, OME.x + E.x * OME.s), top: m(COURRIEL.y, OME.y + E.y * OME.s), width: l, height: h, transform: `translateX(${(vient(t, F.arrive + 4) / 205) * 400}px)`, opacity: 1 - borne((t - PREND - 8) / 2.5) }}>
    <Ombre l={l} h={h} dy={16} flou={34} retrait={12} c="58,46,34" o={0.3} /><div style={{ position: "absolute", inset: 0, borderRadius: r, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.08), 0 2px 5px rgba(40,34,28,.06)", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: COURRIEL.l, height: COURRIEL.h }}><Courriel o={1 - borne((t - PREND) / 4)} /></div></div></div>;
};

/** L'onglet d'Omega, sur le bord droit du logiciel. Il ne s'en va plus. */
const Onglet: React.FC<{ t: number }> = ({ t }) => { const e = arrive(t, F.cote, 9); return t < F.cote ? null : <div style={{ position: "absolute", left: ONGLET.x - 1, top: ONGLET.y, width: ONGLET.l, height: ONGLET.h, transformOrigin: "0 50%", transform: `scaleX(${e})`, borderRadius: "0 9px 9px 0", background: "#fff", border: "1px solid #c3c8cd", borderLeft: "none", boxSizing: "border-box", boxShadow: "2px 3px 7px rgba(48,44,40,.1)", display: "grid", placeItems: "center" }}><svg viewBox="40 40 432 432" width={16} height={16}><path d={SYMBOLE} fill="#f37433" fillRule="evenodd" /></svg></div>; };

/** La commande vient se poser à côté de l'extrait ; deux bandes relient ce qui est pareil. */
const Compare: React.FC<{ t: number }> = ({ t }) => {
  if (t < F.compare || t > F.attend + 6) return null; const x = -(vient(t, F.compare + 1) / 205) * 760 + (monte(t, F.attend + 6) / 116) * 760, part = 1 - borne((t - F.attend + 10) / 5), [, y3] = surO(0, B("v3").y + 9), [, y5] = surO(0, B("v5").y + 9), [xe] = surO(B("extrait").x + 26, 0), fin = surO(B("v5").x + B("v5").l + 6, 0)[0];
  return <><div style={{ position: "absolute", inset: 0, transform: `translateX(${x}px)` }}><Commande x={448} y={y3 - 104.7} /></div>
    {[[y3, 27], [y5, 40]].map(([y, d]) => { const e = va(t, F.compare + d, F.compare + d + 9); return e > 0 && part > 0 ? <i key={y} style={{ position: "absolute", left: 455, top: y - 13, width: (fin - 455) * e, height: 26, borderRadius: 6, background: "rgba(243,116,51,.17)", opacity: part, display: xe ? undefined : "none" }} /> : null; })}</>;
};

export const Scene: React.FC = () => {
  const t = useI(), Z = F.logo; if (t < 0 || t >= Z) return null; const { v, p, de, vers } = camera(t), hors = (c: typeof LARGE) => { const a = de === c ? 1 : 0, b = vers === c ? 1 : 0; return a + (b - a) * Math.min(1, p); }, hL = hors(OMEGA), hO = hors(LIGNE);
  const sort = vient(t, F.cote + 6) / 205, rentre = -monte(t, F.demain + 19) / 116, tiroir = Math.min(1, Math.max(sort, rentre)), m = main(t, [[0, 0, 470, 790], [F.coeur - 2, F.coeur + 18, MENU_ACHATS.x, MENU_ACHATS.y], [F.coeur + 25, F.coeur + 33, CHOIX.x, CHOIX.y], [F.coeur + 46, F.coeur + 66, 470, 790]]);
  const [bx, by] = surO(B("bouton").x + 96, B("bouton").y + 21), g = main(t, [[0, 0, 640, 800], [F.confirme - 2, C - 3, bx, by], [C + 10, C + 30, 640, 800]]), menu = t < F.coeur + 21 || t >= F.coeur + 40 ? 0 : t < F.coeur + 31 ? 1 : 2, plein = va(t, ECRIT, ECRIT + ECRITURE), trait = t >= F.recopie + 18 && t < F.lit - 4 && (t - F.recopie - 18) % 28 < 16;
  return <PlanI de={0} a={Z}><Recul s={fuit(t, Z)}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s})` }}><div style={{ position: "absolute", inset: 0, transformOrigin: `${LOG.x + LOG.l / 2}px ${LOG.y + LOG.h / 2}px`, transform: `scale(${1 + 0.1 * entre(t, 0)})` }}>
      {hL < 1 && <div style={{ transform: `translateX(${-150 * hL}px)` }}><Logiciel menu={menu} saisie={t >= F.coeur + 40 && plein < 1} trait={trait} plein={plein} chaud={1 - borne((t - ECRIT - ECRITURE - 4) / 12)} /></div>}
      {hO < 1 && tiroir < 1 && t >= F.cote + 6 && <div style={{ position: "absolute", left: LOG.x + LOG.l, top: -400, width: 1600, height: 1600, overflow: "hidden", transform: `translateX(${70 * hO}px)` }}><div style={{ position: "absolute", left: -LOG.x - LOG.l, top: 400, transform: `translateX(${-(OME.s * L + 60) * tiroir}px)` }}><Omega t={t} /></div></div>}
      {hL < 1 && <div style={{ transform: `translateX(${-150 * hL}px)` }}><Onglet t={t} /></div>}
      {hO < 1 && <div style={{ transform: `translateX(${70 * hO}px)` }}><Arrivee t={t} /></div>}
    </div></div>
    <Compare t={t} />
    <Cote de={F.ans + 5} a={F.coeur - 3} lignes={[["Ce logiciel", 0, N], ["a quatorze ans.", 9, OR]]} />
    <Cote de={F.coeur + 3} a={F.gardez - 3} lignes={[["Alice le connaît", 0, N], ["par cœur.", 12, OR]]} />
    <Cote de={F.gardez + 3} a={F.cote - 1} lignes={[["Gardez-le.", 0, OR]]} t={66} />
    <Titre de={F.cote + 4} a={F.arrive - 3} mots={[["Omega", 0], ["s’installe", 3]]} cle="à côté." q={9} />
    <Titre de={F.arrive + 3} a={F.recopie - 3} mots={[["Une", 0], ["facture", 2.4]]} cle="arrive." q={6} />
    <Titre de={F.recopie + 3} a={F.lit - 3} mots={[["D’habitude,", 0], ["Alice", 6]]} cle="la recopie." q={11} />
    <Titre de={F.lit + 5} a={F.compare - 3} mots={[["Omega", 0]]} cle="la lit." q={5} />
    <Titre de={F.compare + 3} a={F.attend - 3} mots={[["Il", 0], ["la", 2.4], ["compare", 5]]} cle="à la commande." q={9} />
    <Titre de={F.attend + 3} a={F.confirme - 3} mots={[["Puis", 0], ["il", 2.6], ["attend", 5]]} cle="Alice." q={10} />
    <Titre de={F.confirme + 3} a={F.dedans - 3} mots={[["Alice", 0]]} cle="confirme." q={5} />
    <Titre de={F.dedans + 7} a={F.personne - 3} mots={[["La", 0], ["facture", 1.8], ["est", 4]]} cle="dans son logiciel." q={6} pas={2.2} />
    <Titre de={F.personne + 3} a={F.demain - 2} mots={[["Personne", 0], ["ne", 4]]} cle="l’a recopiée." q={7} />
    <Cote de={F.demain + 20} a={F.quatorze - 3} lignes={[["Demain, Alice", 0, N], ["ouvrira le même.", 11, OR]]} />
    <Cote de={F.quatorze + 3} a={Z + 20} gris={F.quinze} lignes={[["Il a quatorze ans.", 0, N], ["Il en aura quinze.", F.quinze - F.quatorze + 1, OR]]} />
    {m.y < 780 && t < F.gardez && <Curseur x={m.x} y={m.y} k={0.56 - 0.08 * (clic(t, F.coeur + 20) + clic(t, F.coeur + 38))} />}
    {g.y < 790 && t > F.confirme - 3 && t < F.dedans && <Curseur x={g.x} y={g.y} k={0.66 - 0.09 * clic(t, C)} />}
  </Recul></PlanI>;
};

export const Garder: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Scene />
  <Horloge i={(t) => t - F.logo + 1396}><Promesse lignes={[[["Gardez", 1416.6], ["votre", 1423.4]], [["logiciel.", 1432]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
