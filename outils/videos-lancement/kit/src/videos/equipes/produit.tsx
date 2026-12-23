import React from "react";
import { BOITES, centre, Morceau, surScene } from "../../kit/omega";
import { arrive, borne, Curseur } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { clic, Deux, entre, fuit, glisse, main, voyage } from "../travail/base";
import { Courriel, F, Haut, Posee } from "./base";

/* ── Le même message, avec Omega : la fenêtre « Demande client » de la page d'accueil ──
      Trois repos : la fenêtre entière, le lundi des trois agendas, la réponse. Puis la fenêtre entière : Alice relit, Alice valide. */
const LOIN = { s: 1.12, x: 169.6, y: 122 }, AGENDA = { s: 2.35, x: 607, y: -520 }, REPONSE = { s: 2.1, x: 556, y: 18 };
/** Un voile blanc qui ne laisse voir que la partie dont on parle. */
const Voile: React.FC<{ o: number; bas: number; droite: number }> = ({ o, bas, droite }) => o <= 0 ? null : <div style={{ position: "absolute", inset: -2, opacity: o }}>
  <i style={{ position: "absolute", left: 0, top: 0, width: 640, height: 724, background: "linear-gradient(90deg,#fff 84%,rgba(255,255,255,0) 90%)" }} />
  <i style={{ position: "absolute", left: 0, top: 0, width: 1284, height: 190, background: "linear-gradient(180deg,#fff 72%,rgba(255,255,255,0))" }} />
  <i style={{ position: "absolute", left: 0, top: 0, width: 1284, height: 900, transform: `translateY(${bas}px)`, background: "linear-gradient(180deg,rgba(255,255,255,0),#fff 26px)" }} />
  <i style={{ position: "absolute", left: 1206, top: 0, width: 78, height: 724, opacity: droite, background: "linear-gradient(90deg,rgba(255,255,255,0),#fff 62%)" }} /></div>;
export const Meme: React.FC = () => {
  const t = useI(), A = F.meme, Z = F.suivi; if (t < A || t >= Z) return null;
  const p = glisse(t, A + 70), e = entre(t, A), n = BOITES["rdv-note"], [dx, dy] = surScene(LOIN, n.x + n.l / 2, n.y + n.h / 2 - 14), s = Math.pow(0.6, p) * (1 + 0.3 * e), cx = 916 + (dx - 916) * p, cy = 360 + (dy - 360) * p;
  const arr = entre(t, A + 79), vu = borne((t - A - 79) / 3.4), q1 = glisse(t, A + 140), q2 = glisse(t, A + 246), q3 = glisse(t, A + 322), v = voyage(q3, voyage(q2, voyage(q1, LOIN, AGENDA), REPONSE), LOIN), pres = q1 * (1 - q3);
  const L = [A + 166, A + 177, A + 188], LIEU = A + 207, REP = A + 274, C = A + 404, envoi = C + 3, b = BOITES["rdv-bouton"], c = centre("rdv-bouton"), [bx, by] = surScene(LOIN, c[0] + 30, c[1] + 6), m = main(t, [[0, 0, 1200, 800], [A + 376, A + 400, bx, by], [C + 12, C + 34, 1230, 800]]);
  const agenda = t >= LIEU ? "rdv-j4" : t >= L[2] ? "rdv-j3" : t >= L[1] ? "rdv-j2" : t >= L[0] ? "rdv-j1" : null;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    {vu > 0 && <div style={{ opacity: vu, transformOrigin: `${dx}px ${dy}px`, position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `scale(${1 + 0.34 * arr})` }}><Posee nom="rdv-0" {...v} ombre={1 - pres}>
      {agenda && <Morceau nom={agenda} />}{t >= REP && <Morceau nom="rdv-reponse" />}{t >= envoi && <Morceau nom="rdv-envoyee" />}
      <i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: 5, background: "#fff", opacity: 0.2 * clic(t, C) }} />
    </Posee></div>}
    <Voile o={pres} bas={492 + 84 * q2} droite={1 - q2} />
    {t < A + 95 && <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 420, transformOrigin: "260px 210px", transform: `translate(${cx - 260}px,${cy - 210 + 90 * e}px) scale(${s})`, opacity: borne((t - A + 0.6) / 2.6) * (1 - borne((t - A - 91) / 3)) }}><Courriel /></div>}
    <Deux de={A + 4} a={A + 70} x={84} y={286} t={66} un="Le même client" deux="vous écrit." retard={9} />
    <Haut de={A + 98} a={A + 139} mots={[["Omega", 0], ["lit", 4], ["la", 6.5], ["demande.", 8.5]]} />
    <Deux de={A + 158} a={A + 200} x={64} y={296} t={57} un="Il vérifie" deux="les agendas." />
    <Deux de={A + 205} a={A + 245} x={64} y={296} t={57} un="Maya est libre" deux="lundi à 10 h." />
    <Deux de={A + 262} a={A + 321} x={64} y={296} t={57} un="Il rédige" deux="la réponse." />
    <Haut de={A + 340} a={A + 384} mots={[["Alice", 0], ["relit.", 4]]} /><Haut de={A + 390} a={Z + 20} mots={[["Alice", 0]]} cle="valide." q={5} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, C)} />}
  </Recul></PlanI>;
};

/* ── Tout le reste se range seul, dans la fiche du client : la fenêtre entière, puis la colonne « Activité » ── */
const FICHE = { s: 0.86, x: 113, y: 18.2 }, PRES = { s: 2, x: -1156, y: -812 };
export const Suivi: React.FC = () => {
  const t = useI(), A = F.suivi, Z = F.rien; if (t < A || t >= Z) return null;
  const q = glisse(t, A + 48), v = voyage(q, FICHE, PRES), SUITE = [A + 74, A + 114, A + 154];
  return <PlanI de={A} a={Z}><Recul s={(1 + 0.4 * entre(t, A)) * fuit(t, Z)}>
    <Posee nom="suivi" {...v} ombre={1 - q}><Morceau nom="suivi-a1" /><Morceau nom="suivi-a2" />{SUITE.map((d, k) => <Morceau key={k} nom={`suivi-a${k + 3}`} o={borne((t - d) / 5)} dy={(1 - arrive(t, d, 10)) * 9} />)}</Posee>
    {q > 0 && <i style={{ position: "absolute", left: -600, top: -400, width: 1216, height: 1520, opacity: q, background: `linear-gradient(90deg,#fff ${66 + 32.4 * q}%,rgba(255,255,255,0))` }} />}
    {q > 0 && <i style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 78, opacity: q, background: "linear-gradient(180deg,#fff 76%,rgba(255,255,255,0))" }} />}
    <Deux de={A + 68} a={A + 107} x={64} y={296} t={57} un="La réponse" deux="est partie." />
    <Deux de={A + 112} a={A + 147} x={64} y={296} t={57} un="Le rendez-vous" deux="est noté." />
    <Deux de={A + 152} a={Z + 20} x={64} y={296} t={57} un="La fiche" deux="est à jour." />
  </Recul></PlanI>;
};
