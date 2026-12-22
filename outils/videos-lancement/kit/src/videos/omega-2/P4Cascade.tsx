import React from "react";
import { E, mix, PIXEL } from "../../kit/theme";
import { courbe, entre, Frappe, lin, lisse, Mobile, q, useT } from "./outils";
import { MiniFenetre, NB } from "./Fenetres";

/** 8,0 → 9,75 s. Douze fenêtres en cascade le long d'un S : la diagonale est nette, les deux bouts s'aplatissent et se perdent dans le flou. */
const bosse = (u: number) => lisse(-3.1, -1.5, u) * (1 - lisse(3.3, 4.9, u));
const CHEMIN = (() => { const S: Record<number, [number, number]> = {}, d = (u: number): [number, number] => { const b = bosse(u); return [b * 82 + (1 - b) * (u < 0 ? 262 : 185), -160 * b + (1 - b) * (u < 0 ? 26 : -14)]; }; S[0] = [925, 735]; for (let i = 0; i < 1400; i++) { const [dx, dy] = d(i / 100); S[i + 1] = [S[i][0] + dx / 100, S[i][1] + dy / 100]; } for (let i = 0; i > -1600; i--) { const [dx, dy] = d(i / 100); S[i - 1] = [S[i][0] - dx / 100, S[i][1] - dy / 100]; } return S; })();
const lieu = (u: number) => { const i = Math.max(-1599, Math.min(1399, Math.round(u * 100))); return CHEMIN[i]; };
const avance = (t: number) => courbe(t, [[7.95, -7.6], [8.1, -3.1], [8.2, -1.1], [8.3, -0.24], [8.5, 0.3], [8.8, 1.0], [9.1, 1.85], [9.4, 2.85], [9.6, 3.9], [9.8, 5.4]]);

/** instant où la fenêtre i sort du bouton « Chercher » : elles partent une à une, la file remonte la diagonale */
const DEPART: [number, number][] = [[-10, 7.95], [-9, 7.962], [-5, 8.03], [-2.4, 8.09], [-1, 8.13], [1.2, 8.19], [3.4, 8.26], [6, 8.35], [9.8, 8.46], [13, 8.54]];

export const P4Cascade: React.FC = () => {
  const t = useT(); if (!entre(t, 7.95, 9.8)) return null;
  const pap = q(t, 9.12, 9.8, E.doux);
  return (<div style={{ position: "absolute", inset: 0 }}>
    {Array.from({ length: 24 }).map((_, k) => { const i = 13 - k, u0 = i - avance(t), d = courbe(i, DEPART); if (u0 < -7 || u0 > 9.5 || t <= d) return null;
      return <Mobile key={i} w={320} h={235} k={0.17} pose={(s) => { const u = i - avance(s), [x, y] = lieu(u), bas = Math.max(0, -u - 1.8), haut = Math.max(0, u - 4), a = q(s, d, d + 0.2, E.doux), m = q(d, 7.95, 8.19, lin), sx = mix(1140, 1380, m), sy = mix(660, 392, m); return { x: mix(sx, x, a), y: mix(sy, y, a), s: mix(0.6, 1 + Math.min(0.42, bas * 0.13), a), flou: Math.min(13, bas * 5) + Math.min(9, haut * 3.4) + (1 - a) * 10, rz: 0, o: q(s, d, d + 0.07, lin) }; }}><MiniFenetre n={i + NB * 2} /></Mobile>; })}
    <Frappe taille={84} aligne="left" interligne={1.12} style={{ position: "absolute", left: 122, top: 147, textShadow: "0 3px 18px rgba(24,40,64,.16)" }} polices={[undefined, PIXEL]} decale={[0, 2]} lignes={[
      [{ t: "Vous", de: 8.02 }, { t: "cherchez", de: 8.12 }, { t: "partout.", de: 8.26 }],
      [{ t: "Personne", de: 8.36 }, { t: "ne", de: 8.6 }, { t: "sait.", de: 8.68 }],
    ]} />
    {pap > 0 ? <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${1640 - 500 * pap}px ${400 + 120 * pap}px, #f7f7f9 ${pap * 1500 - 420}px, rgba(247,247,249,.93) ${pap * 1500 - 180}px, rgba(247,247,249,.5) ${pap * 1650 + 40}px, rgba(247,247,249,0) ${pap * 1900 + 260}px)`, opacity: q(t, 9.12, 9.3, E.doux) }} /> : null}
  </div>);
};
