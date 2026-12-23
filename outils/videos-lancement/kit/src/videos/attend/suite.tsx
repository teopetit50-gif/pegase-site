import React from "react";
import { BOITES, Vue } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { arrive, borne, Curseur, O } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { clic, entre, fuit, main, monte, vient } from "../travail/base";
import { COUPE, Couleur, F, Ligne, NOIR } from "./base";

/* ── 4 : « Et il s'arrête. » La musique se coupe sur le dernier mot ; à partir de là, plus rien ne se déplace ── */
export const Arrete: React.FC = () => <PlanI de={F.arrete} a={F.bouton}><Ligne y={360} c={62} fige fin={F.bouton - 1} mots={[["Et", F.arrete + 2], ["il", F.arrete + 7], ["s’arrête.", COUPE]]} /></PlanI>;
/* ── 6, 7 : toujours en silence, toujours sur place ── */
export const Panne: React.FC = () => { const A = F.panne; return <PlanI de={A} a={F.adam}><Ligne y={360} c={62} fige fin={F.adam - 1} mots={[["Ce", A + 2], ["n’est", A + 6], ["pas", A + 10], ["une", A + 14], ["panne.", A + 18]]} /></PlanI>; };
export const AttendAdam: React.FC = () => { const A = F.adam; return <PlanI de={A} a={F.lire}><Ligne y={360} c={62} fige fin={F.lire - 1} mots={[["Il", A + 2], ["attend", A + 6.5], [<Couleur key="a">Adam.</Couleur>, A + 14]]} /></PlanI>; };

/* ── 11 : la comptabilité attend toujours votre accord ── */
export const Compta: React.FC = () => { const t = useI(), A = F.compta, Z = F.seuil; return <PlanI de={A} a={Z}><Recul s={1 + 0.42 * entre(t, A)} dy={monte(t, Z)}>
  <Ligne y={326} c={58} mots={[["La", A + 1], ["comptabilité", A + 4]]} /><Ligne y={394} c={58} mots={[["attend", A + 11], ["toujours", A + 15], ["votre", A + 20], ["accord.", A + 23.5]]} /></Recul></PlanI>; };

/* ── 12, 13, 14 : une ligne, un rond qu'on règle. À gauche il agit, à droite il attend ── */
const X0 = 200, X1 = 1080, XM = 640, YL = 420, EP = 6;
export const Seuil: React.FC = () => {
  const t = useI(), A = F.seuil, B = F.dessous, C = F.dessus, Z = F.journal; if (t < A || t >= Z) return null;
  const PRISE = A + 31, LACHE = A + 53, n = borne((t - PRISE - 2) / (LACHE - PRISE - 4)), q = n * n * n * (10 - 15 * n + 6 * n * n), x = X0 + 90 + (XM - X0 - 90) * q, tenu = arrive(t, PRISE, 5) - arrive(t, LACHE, 7), plein = arrive(t, B + 8, 19);
  const m0 = main(t, [[0, 0, 470, 790], [A + 10, PRISE - 1, X0 + 93, YL + 4], [LACHE + 5, LACHE + 22, 830, 790]]), mx = t > PRISE - 1 && t < LACHE + 5 ? x + 3 : m0.x + (t >= LACHE + 5 ? XM - X0 - 90 : 0) * (t >= LACHE + 5 ? 1 - borne((t - LACHE - 5) / 17) : 0);
  return <PlanI de={A} a={Z}><Recul s={1} dy={vient(t, A) + monte(t, Z)}>
    <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={X0} y={YL - EP / 2} width={X1 - X0} height={EP} rx={EP / 2} fill="#e4e4e7" />
      {t > B + 8 && <rect x={X0} y={YL - EP / 2} width={XM - X0} height={EP} rx={EP / 2} fill={O} style={{ clipPath: `inset(0 ${(1 - plein) * 100}% 0 0)` }} />}
      <g transform={`translate(${x},${YL}) scale(${1 + 0.14 * tenu})`}><circle r={18} cy={3.5} fill="rgba(30,25,20,.09)" /><circle r={16} fill="#fff" stroke={NOIR} strokeWidth={4} /></g>
    </svg>
    <Ligne y={262} c={52} fin={B} mots={[["Pour", A + 3], ["le", A + 6], ["reste,", A + 8.5], ["vous", A + 14], ["fixez", A + 17], ["un", A + 20], ["seuil.", A + 22.5]]} />
    <Ligne x={(X0 + XM) / 2} y={318} c={46} fin={C} mots={[["En", B + 2], ["dessous,", B + 5], ["il", B + 10], ["agit.", B + 12.5]]} />
    <Ligne x={(XM + X1) / 2} y={318} c={46} mots={[["Au-dessus,", C + 2], ["il", C + 8], ["attend.", C + 10.5]]} />
  </Recul>{t > A + 9 && t < LACHE + 23 && <Curseur x={mx} y={m0.y} k={0.6 - 0.05 * tenu} />}</PlanI>;
};

/* ── 15 : une ligne de journal, celle de la colonne « Activité » de l'accueil ── */
const J = BOITES["attend-journal"], SJ = 2.7, LJ = 588, HJ = 132;
export const Journal: React.FC = () => { const t = useI(), A = F.journal, Z = F.vous; if (t < A || t >= Z) return null; const d = A + 26; return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
  <Ligne y={262} c={52} mots={[["Le", A + 1], ["journal", A + 3.5], ["garde", A + 7.5], ["qui", A + 11], ["a", A + 13.5], ["dit", A + 15.5], ["oui.", A + 18]]} />
  <div style={{ position: "absolute", left: 640 - LJ / 2, top: 366, width: LJ, height: HJ, opacity: borne((t - d) / 4), transform: `translateY(${vient(t, d) * 0.4}px)` }}><Ombre l={LJ} h={HJ} dy={22} flou={52} retrait={18} c="48,38,28" o={0.2} /><i style={{ position: "absolute", inset: 0, borderRadius: 18, background: "#fff", boxShadow: "0 0 0 1px rgba(20,18,16,.09), 0 2px 5px rgba(40,34,28,.05)" }} />
    <div style={{ position: "absolute", left: 42, top: HJ / 2 - (J.h * SJ) / 2 + 1, width: J.l, height: J.h, transformOrigin: "0 0", transform: `scale(${SJ})` }}><Vue nom="attend-journal" style={{ clipPath: "none" }} /></div></div>
</Recul></PlanI>; };

/* ── 16 : « Quand il s'arrête, c'est à vous. » ── */
export const AVous: React.FC = () => { const t = useI(), A = F.vous, Z = F.logo; return <PlanI de={A} a={Z}><Recul s={(1 + 0.42 * entre(t, A)) * fuit(t, Z)}><Ligne y={360} c={62} mots={[["Quand", A + 1], ["il", A + 5], ["s’arrête,", A + 7.5], ["c’est", A + 18], ["à", A + 21.5], [<Couleur key="v">vous.</Couleur>, A + 24]]} /></Recul></PlanI>; };
