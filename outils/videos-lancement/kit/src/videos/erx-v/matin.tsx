import React from "react";
import { surScene } from "../../kit/omega";
import { Curseur, O } from "../extrait/base";
import { useI } from "../film/pieces";
import { clic, glisse, main, voyage, Vue } from "../travail/base";
import { arrive, borne, Cadre, Coche, Dessous, entreZones, Photo, Zone } from "./base";
import { AUTOUR, ECART, Facade, fenetre, HF, IMMEUBLE, LF, SUIVIE, ETEINT } from "./facade";
import { store } from "./ou";
import { Loupe } from "./petits";
import { BAS, BT, BT_BAS, CADRE, CARTE, CASES, FEN, HF_, LA, OUVERTE_H, PRES, rectDe, WF } from "./places";
import { CLIC, F, FAIT, PAS1, PAS2 } from "./temps";

/* ── LE MATIN. La pile se replie en carte, la fenêtre de la page d'accueil s'ouvre derrière elle. On s'approche de la carte, on dit oui, on revient sur le résultat. ── */
const ENTIERE: Zone = [0, 0, WF, HF_], PILE: Zone = [38, 3, WF - 38, 462], SEULE: Zone = [CARTE.x + 0.6, CARTE.y + 0.6, CARTE.x + CARTE.l - 0.6, CARTE.y + OUVERTE_H - 0.6];
/** La fenêtre repliée dans celle des bureaux, qui a les mêmes proportions : son échelle, et la vue des bureaux d'où elle paraît encore là où elle était. */
const REPLI = 0.2, [WX, WY] = fenetre(SUIVIE), DX = WX + LF / 2 - (WF / 2) * REPLI, DY = WY + HF / 2 - (HF_ / 2) * REPLI, S0 = FEN.s / REPLI, DEPART: Vue = { s: S0, x: FEN.x - DX * S0, y: FEN.y - DY * S0 };
/** 0 : la fenêtre entière. 1 : la carte seule, ouverte, sur toute la largeur. */
const pres = (t: number) => glisse(t, F.oui - 3) - glisse(t, F.suit - 4);
/** Où est la fenêtre d'Omega. */
export const fenetreA = (t: number): Vue => t < F.suit - 4 ? voyage(glisse(t, F.oui - 3), FEN, PRES) : voyage(glisse(t, F.suit - 4), PRES, FEN);
const eteint = (t: number, k: number) => k === SUIVIE ? 0 : store(t, F.soir + 18 + 1.1 * ECART * ETEINT.indexOf(k));
/** La carte de la page d'accueil : fermée, elle ne montre que sa phrase et son bouton ; ouverte, ses champs. Ils se découvrent un à un : le bas du cadre et le bouton descendent ensemble, sans jamais passer sur un texte. */
const PIED = 72;
export const Carte: React.FC<{ q: number; bouton: number }> = ({ q, bouton }) => { const h = CARTE.h + (OUVERTE_H - CARTE.h) * q; return <div style={{ position: "absolute", left: CARTE.x, top: CARTE.y, width: CARTE.l, height: h, borderRadius: 6, overflow: "hidden", background: "#fff" }}>
  {q < 0.03 && <Photo nom="carte-close" />}
  <div style={{ position: "absolute", inset: 0, opacity: borne(q / 0.03) }}><div style={{ position: "absolute", left: 0, top: 0, width: CARTE.l, height: h - PIED, overflow: "hidden", background: "#fff" }}><Photo nom="carte-ouverte" /></div>
    <div style={{ position: "absolute", left: 0, top: h - PIED, width: CARTE.l, height: PIED, overflow: "hidden", background: "#fff" }}><Photo nom="carte-ouverte" y={PIED - OUVERTE_H} /></div></div>
  <Photo nom={`carte-bouton-${bouton}`} x={BT.x} y={BT.y + (BT_BAS - BT.y) * q} /><i style={{ position: "absolute", inset: 0, borderRadius: 6, boxShadow: "inset 0 0 0 1px #e5e5e5" }} /></div>; };
/** `dessous` : le début, quand la fenêtre s'ouvre derrière la pile. */
export const Matin: React.FC<{ dessous?: boolean }> = ({ dessous = false }) => {
  const t = useI(), D = F.parti, Z = F.soir; if (t < D || t > Z + 26 || dessous !== t < D + 23) return null;
  const g = glisse(t, D), r = glisse(t, Z), vf = voyage(r, DEPART, IMMEUBLE), c = rectDe(r, CADRE, AUTOUR);
  const v: Vue = r > 0 ? { s: REPLI * vf.s, x: vf.x + DX * vf.s, y: vf.y + DY * vf.s } : fenetreA(t), fini = t > CLIC + 3, q = pres(t), z = t < F.oui - 4 ? entreZones(borne(g * 1.04), PILE, ENTIERE) : entreZones(q, ENTIERE, SEULE), blanc = borne((q - 0.5) / 0.3);
  const nom = `facture-${t > FAIT[2] ? 6 : t > FAIT[1] ? 5 : t > FAIT[0] ? 4 : fini ? 3 : t > PAS2 ? 2 : t > PAS1 ? 1 : 0}`;
  const scene = <>
    {r > 0 && <Facade v={vf} store={(k) => eteint(t, k)} blanche={[SUIVIE, 1]} />}
    {r < 1 && <div style={{ position: "absolute", inset: 0, opacity: borne((t - D) / 5) }}><Cadre nom={nom} nue={blanc >= 1} pose={r <= 0 && (q <= 0 || q >= 1)} v={v} z={z} r={12 * Math.min(1, v.s / FEN.s)}>
      {/* La phrase de la carte change et son bouton paraît : l'ancienne s'efface, la nouvelle s'écrit. */}
      {t > PAS2 - 4 && t < PAS2 + 7 && [[18, 53, CARTE.l - 36, 20], [10, 90, CARTE.l - 20, 44]].map(([x, y, l, h]) => <i key={y} style={{ position: "absolute", left: CARTE.x + x, top: CARTE.y + y, width: l, height: h, background: `rgba(255,255,255,${t <= PAS2 ? borne((t - PAS2 + 4) / 3.5) : 1 - borne((t - PAS2) / 6)})` }} />)}
      {/* Avant qu'il ne reste que la carte, la fenêtre passe au blanc : aucun morceau de sa liste au-dessus. */}
      {blanc > 0 && <i style={{ position: "absolute", left: 0, top: 0, width: WF, height: HF_ + 200, background: `rgba(255,255,255,${blanc})` }} />}
      {q > 0 && <Carte q={q} bouton={fini ? 1 : 0} />}
      {[PAS1, PAS2, CLIC + 3, ...FAIT].map((d, k) => <Coche key={k} de={d} x={CASES[k][0] - 10} y={CASES[k][1] - 10} />)}
      <i style={{ position: "absolute", left: CARTE.x + BT.x, top: CARTE.y + BT.y + (BT_BAS - BT.y) * q, width: BT.l, height: BT.h, borderRadius: 6, background: "#000", opacity: 0.24 * clic(t, CLIC) }} />
    </Cadre></div>}
    {r > 0 && r < 1 && <Facade v={vf} store={() => 0} blanche={[SUIVIE, 0]} seule orange={[SUIVIE, borne((r - 0.72) / 0.2)]} />}
  </>;
  // Elle se replie dans l'immeuble, vue dans son cadre : il s'ouvre jusqu'à ce qu'on voie le toit et le trottoir.
  return r > 0 ? <>{r < 0.5 && <Dessous {...c} o={1 - borne(r * 3)} />}<Loupe r={c} rond={12} trait={1 - borne((r - 0.8) / 0.15)}>{scene}</Loupe></> : scene;
};
/** « Ce soir, à 22 h, il recommence. » Les mêmes bureaux, la même heure. Tout s'éteint, sauf une fenêtre. */
export const Soir: React.FC<{ v?: Vue; tiroir?: [number, number] }> = ({ v = IMMEUBLE, tiroir }) => { const t = useI(); return <Facade v={v} store={(k) => eteint(t, k)} orange={[SUIVIE, 1]} tiroir={tiroir} />; };

/* ── Le curseur : il entre par le bas à droite, va au bouton, clique, repart. Il est attaché au bouton pendant qu'on s'en approche. ── */
const VERS = (q: number): [number, number] => [CARTE.x + BT.x + BT.l - 9, CARTE.y + BT.y + 25 + (BT_BAS - BT.y) * q];
export const Main: React.FC = () => {
  const t = useI(), A = PAS2 + 14; if (t < A || t > F.suit + 24) return null;
  const v = fenetreA(t), [bx, by] = surScene(FEN, ...VERS(0)), [vx, vy] = surScene(v, ...VERS(pres(t))), e = main(t, [[0, 0, 700, 1330], [A, A + 24, bx, by]]), p = main(t, [[0, 0, 0, 0], [F.suit + 2, F.suit + 22, 420, 560]]), k = 0.84 * Math.pow(v.s / FEN.s, 0.55) - 0.08 * clic(t, CLIC), a = arrive(t, CLIC + 1, 13);
  return <>{t > CLIC + 1 && a < 1 && <svg width={LA} height={BAS} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><circle cx={vx} cy={vy} r={18 + 70 * a} fill={O} fillOpacity={0.16 * (1 - a)} stroke={O} strokeWidth={5 * (1 - a) + 0.5} opacity={1 - a} /></svg>}
    <Curseur x={t < F.oui - 3 ? e.x : vx + p.x} y={t < F.oui - 3 ? e.y : vy + p.y} k={k} /></>;
};
