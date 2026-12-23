import React from "react";
import { surScene } from "../../kit/omega";
import { Curseur, O } from "../extrait/base";
import { useI } from "../film/pieces";
import { clic, glisse, main, voyage, Vue } from "../travail/base";
import { arrive, borne, Cadre, Coche, Dessous, entreZones, Zone } from "./base";
import { AUTOUR, Facade, fenetre, HF, IMMEUBLE, LF, SUIVIE, ETEINT } from "./facade";
import { Carte } from "./lecture";
import { store } from "./ou";
import { Loupe } from "./petits";
import { BOUTON, CADRE, CARTE, FEN, PILE_C, PRES, rectDe } from "./places";
import { CLIC, F, FAIT, PAS1, PAS2 } from "./temps";

/* ── LE MATIN. La pile devient la carte, la fenêtre de la page d'accueil s'ouvre autour. On plonge sur le bouton, on dit oui, on ressort sur le résultat. ── */
const ENTIERE: Zone = [0, 0, 840, 510.5], SEULE: Zone = [CARTE.x + 1.7, CARTE.y + 2.3, CARTE.x + CARTE.l - 1.7, CARTE.y + CARTE.h - 3];
/** La fenêtre repliée dans celle des bureaux : son échelle, et la vue des bureaux d'où elle paraît encore là où elle était. */
const REPLI = 0.1333, [WX, WY] = fenetre(SUIVIE), DX = WX + LF / 2 - 420 * REPLI, DY = WY + HF / 2 - 255 * REPLI, S0 = FEN.s / REPLI, DEPART: Vue = { s: S0, x: FEN.x - DX * S0, y: FEN.y - DY * S0 };
const plonge = (t: number) => glisse(t, F.oui - 3);
/** Où est la fenêtre d'Omega. */
export const fenetreA = (t: number): Vue => { const g = glisse(t, F.parti); return t < F.oui - 4 ? { s: FEN.s, x: FEN.x + (PILE_C.x - PILE_C.versX) * (1 - g), y: FEN.y + (PILE_C.y - PILE_C.versY) * (1 - g) } : t < F.suit - 4 ? voyage(plonge(t), FEN, PRES) : voyage(glisse(t, F.suit - 4), PRES, FEN); };
const eteint = (t: number, k: number) => k === SUIVIE ? 0 : store(t, F.soir + 18 + 1.1 * ETEINT.indexOf(k));
export const Matin: React.FC = () => {
  const t = useI(), D = F.parti, Z = F.soir; if (t < D || t > Z + 26) return null;
  const g = glisse(t, D), r = glisse(t, Z), vf = voyage(r, DEPART, IMMEUBLE), c = rectDe(r, CADRE, AUTOUR);
  const v: Vue = r > 0 ? { s: REPLI * vf.s, x: vf.x + DX * vf.s, y: vf.y + DY * vf.s } : fenetreA(t), fini = t > CLIC + 3, q = t < F.oui - 4 ? 0 : plonge(t) - glisse(t, F.suit - 4), z = t < F.oui - 4 ? entreZones(borne(g * 1.04), SEULE, ENTIERE) : entreZones(q, ENTIERE, SEULE), blanc = borne((q - 0.5) / 0.3);
  const scene = <>
    {r > 0 && <Facade v={vf} store={(k) => eteint(t, k)} blanche={[SUIVIE, 1]} />}
    {r < 1 && <div style={{ position: "absolute", inset: 0, opacity: borne((t - D - 3) / 3) }}><Cadre nom="dumas-lit" nue={blanc >= 1} v={v} z={z} r={12 * Math.min(1, v.s / FEN.s)} etats={[["dumas-1", t > PAS1], ["facture-0", t > PAS2], ["facture-1", fini], ["facture-2", t > FAIT[0]], ["facture-3", t > FAIT[1]], ["facture-4", t > FAIT[2]]]}>
      {/* Avant qu'il ne reste que la carte, la fenêtre passe au blanc : aucune bande de son bandeau à côté. */}
      {blanc > 0 && <i style={{ position: "absolute", inset: 0, background: `rgba(255,255,255,${blanc})` }} />}
      <div style={{ position: "absolute", left: CARTE.x, top: CARTE.y, width: CARTE.l, height: CARTE.h }}><Carte nom={t <= PAS2 ? "carte-lue" : fini ? "carte-1" : "carte-0"} /></div>
      <Coche de={PAS1} x={33} y={73} /><Coche de={PAS2} x={33} y={124} /><Coche de={CLIC + 3} x={50} y={175} />{FAIT.map((d, k) => <Coche key={d} de={d} x={33} y={357 + 51 * k} />)}
      <i style={{ position: "absolute", left: BOUTON.gx, top: BOUTON.gy, width: BOUTON.l, height: BOUTON.h, borderRadius: 6, background: "#000", opacity: 0.24 * clic(t, CLIC) }} />
    </Cadre></div>}
    {r > 0 && r < 1 && <Facade v={vf} store={() => 0} blanche={[SUIVIE, 0]} seule orange={[SUIVIE, borne((r - 0.72) / 0.2)]} />}
  </>;
  // Elle se replie dans l'immeuble, vue dans son cadre : il s'ouvre jusqu'à ce qu'on voie le toit et le trottoir.
  return r > 0 ? <>{r < 0.5 && <Dessous {...c} o={1 - borne(r * 3)} />}<Loupe r={c} rond={12} trait={1 - borne((r - 0.8) / 0.15)}>{scene}</Loupe></> : scene;
};
/** « Ce soir, à 22 h, il recommence. » Les mêmes bureaux, la même heure. Tout s'éteint, sauf une fenêtre. */
export const Soir: React.FC<{ v?: Vue; tiroir?: [number, number] }> = ({ v = IMMEUBLE, tiroir }) => { const t = useI(); return <Facade v={v} store={(k) => eteint(t, k)} orange={[SUIVIE, 1]} tiroir={tiroir} />; };

/* ── Le curseur : il entre, va au bouton, clique, repart. Il est attaché à la fenêtre pendant qu'on s'en approche. ── */
const VERS: [number, number] = [BOUTON.x + 46, BOUTON.y + 6];
export const Main: React.FC = () => {
  const t = useI(), A = PAS2 + 14; if (t < A || t > F.suit + 24) return null;
  const v = fenetreA(t), [bx, by] = surScene(FEN, ...VERS), [vx, vy] = surScene(v, ...VERS), e = main(t, [[0, 0, 1240, 900], [A, A + 24, bx, by]]), p = main(t, [[0, 0, 0, 0], [F.suit + 2, F.suit + 22, 330, 300]]), k = 0.74 * Math.pow(v.s / FEN.s, 0.55) - 0.08 * clic(t, CLIC), a = arrive(t, CLIC + 1, 13);
  return <>{t > CLIC + 1 && a < 1 && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><circle cx={vx} cy={vy} r={18 + 70 * a} fill={O} fillOpacity={0.16 * (1 - a)} stroke={O} strokeWidth={5 * (1 - a) + 0.5} opacity={1 - a} /></svg>}
    <Curseur x={t < F.oui - 3 ? e.x : vx + p.x} y={t < F.oui - 3 ? e.y : vy + p.y} k={k} /></>;
};
