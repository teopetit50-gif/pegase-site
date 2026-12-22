import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { alpha, E, INTER, mix } from "../../kit/theme";
import { borne, bosse, flouH, flouV, impulsion, lin, Ligne, mesurer, monte, piste, q, useT } from "./base";
import { ENCRE, Main, ROUGE, Tuile3 } from "./objets";

/** 29,55–33,65 s : la tuile, le nom qui sort de derrière elle, la promesse, le bouton, l'adresse. */
export const Fin: React.FC = () => {
  const t = useT(), G = 216, nom = mesurer("Omega", { taille: G, graisse: 700, chasse: -0.05, police: INTER }).w, c1 = 207, e = 52, x0 = 960 - (c1 + e + nom) / 2, z = 1 + 0.0082 * Math.max(0, t - 30);
  const X = (k: number) => mix(960, x0 + c1 / 2, k), M = (k: number) => mix(1036 - nom, x0 + c1 + e, k);
  const [cx, cy, c, xn] = piste(t, [[29.6, X(0), 399, 154, M(0)], [29.65, X(0), 398, 154, M(0)], [29.683, X(0), 389, 154, M(0)], [29.75, X(0), 379, 154, M(0)], [29.783, X(0.026), 377, 156, M(0.048)], [29.817, X(0.085), 375, 162, M(0.163)], [29.85, X(0.19), 372, 169, M(0.3)], [29.883, X(0.333), 368, 181, M(0.476)], [29.917, X(0.48), 364, 192, M(0.625)], [29.95, X(0.628), 359, 201, M(0.75)], [29.983, X(0.756), 354, 206, M(0.856)], [30.017, X(0.856), 350, 207, M(0.925)], [30.05, X(0.923), 348, 207, M(0.97)], [30.083, X(0.974), 347, 207, M(0.992)], [30.2, X(1), 346.5, 207, M(1)]]);
  const ouvre = q(t, 29.62, 29.76), anneau = q(t, 29.63, 29.8, E.arrivee), vn = t > 29.75 && t < 30.1 ? 15 * Math.sin(Math.PI * borne((t - 29.75) / 0.35)) : 0;
  const rA = mix(70, 232, anneau), T = 64, y = 684, clic = 32.24, fait = q(t, clic + 0.008, clic + 0.095, E.doux), joie = q(t, clic + 0.04, clic + 0.72, E.recul), appui = bosse(t, clic - 0.1, clic + 0.1), eclat = impulsion(t, clic, 0.07, 0.35);
  const A = "Réserver un appel", B = "C’est réservé", st = { taille: 40, graisse: 600, chasse: -0.04, police: INTER }, wa = mesurer(A, st).w, wb = mesurer(B, st).w, H = 120, PA = 34 + 62 + 22 + 46 + 18 + wa + 30 + 2 + 26 + 40 + 36, PB = 34 + 62 + 22 + 46 + 18 + wb + 30 + 2 + 26 + 44 + 34;
  const larg = piste(t, [[30.76, 40, 40], [30.84, 108, 108], [30.91, 120, 118], [30.95, 210, H], [31.03, PA * 0.86, H], [31.1, PA * 1.02, H + 1], [31.22, PA, H], [clic, PA, H], [clic + 0.03, PA * 1.015, H + 2], [clic + 0.12, PB * 1.02, H + 1], [clic + 0.24, PB, H]]), dedans = q(t, 30.96, 31.09, E.doux), point = q(t, 30.74, 30.86), rougit = 1 - q(t, 30.8, 30.88, E.doux);
  const bal = q(t, 31.4, 31.82, E.doux);
  const [mx, my] = piste(t, [[31.16, 1420, 1110], [31.3, 1394, 1010], [31.6, 1322, 850], [31.85, 1262, 752], [32.1, 1212, 704], [32.3, 1206, 700], [32.7, 1212, 712]]), mo = q(t, 31.16, 31.24, lin) * (1 - q(t, 32.33, 32.39, lin));
  const url = mesurer("omegaai.fr", { taille: 60, graisse: 600, chasse: -0.045, police: INTER }).w, sous = q(t, 32.475, 32.62);
  return (
    <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "960px 500px" }}>
      {anneau > 0 && anneau < 1 ? <div style={{ position: "absolute", left: 960 - rA, top: 398 - rA, width: 2 * rA, height: 2 * rA, borderRadius: 999, border: `3px solid ${alpha(ROUGE, 0.3 * (1 - q(t, 29.66, 29.79, lin)))}`, boxSizing: "border-box" }} /> : null}
      {t > 29.76 ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, clipPath: t < 30.2 ? `inset(0 0 0 ${cx + c * 0.3}px)` : undefined }}><div style={{ position: "absolute", left: xn, top: 0, filter: flouH(vn * 0.3) }}><Ligne x={0} base={420} texte="Omega" taille={G} graisse={700} chasse={-0.05} /></div></div> : null}
      <div style={{ position: "absolute", left: cx - c / 2, top: cy - c / 2 }}><Tuile3 c={c} ouvre={ouvre} halo={1.1} penche={180 * joie} /></div>
      <Ligne x={960} ancre="c" base={569} texte="Les agents font le travail. Vous gardez la main." taille={T} chasse={-0.042} lettre={monte(t, 30.2, T, { pas: 0.042, lettre: 0.004 })} />
      {point > 0 ? <div style={{ position: "absolute", left: 960 - larg[0] / 2, top: y - larg[1] / 2, width: larg[0], height: larg[1], borderRadius: 70, background: "#fff", overflow: "hidden", transform: `scale(${point * (1 - 0.03 * appui)})`, boxShadow: `0 ${mix(18, 22, fait)}px ${mix(44, 54, fait)}px ${fait > 0 ? alpha(ROUGE, mix(0.1, 0.26, fait)) : "rgba(46,40,34,.12)"}, 0 5px 14px rgba(46,40,34,.07)` }}>
        {bal > 0 && bal < 1 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: mix(-300, PA, bal), width: 300, background: `linear-gradient(90deg,rgba(255,80,50,0),rgba(255,80,50,.2),rgba(255,80,50,0))` }} /> : null}
        <div style={{ position: "absolute", left: 0, top: 0, height: larg[1], opacity: dedans, fontFamily: INTER, fontWeight: 600, fontSize: 40, letterSpacing: "-0.04em", color: ENCRE, whiteSpace: "nowrap" }}>
          <CalendarDays size={44} strokeWidth={2.3} color={ROUGE} style={{ position: "absolute", left: 118, top: 38 }} />
          <div style={{ position: "absolute", left: 182, top: 0, height: H, width: Math.max(wa, wb) + 6, overflow: "hidden" }}>
            {fait < 1 ? <div style={{ position: "absolute", left: 0, top: 0, lineHeight: `${H - 3}px`, transform: `translateY(${-fait * 74}px)`, filter: flouV(Math.sin(Math.PI * fait) * 4), opacity: 1 - fait }}>{A}</div> : null}
            {fait > 0 ? <div style={{ position: "absolute", left: 0, top: 0, lineHeight: `${H - 3}px`, transform: `translateY(${(1 - fait) * 74}px)`, filter: flouV(Math.sin(Math.PI * fait) * 4), opacity: fait }}>{B}</div> : null}
          </div>
          <div style={{ position: "absolute", left: 182 + mix(wa, wb, fait) + 30, top: 37, width: 2, height: 46, background: "#eae7e2" }} />
          {fait < 1 ? <ArrowRight size={42} strokeWidth={2.7} color={ROUGE} style={{ position: "absolute", left: 182 + mix(wa, wb, fait) + 58, top: 39, opacity: 1 - fait, transform: `translateX(${fait * 34 + 3 * Math.sin(t * 7) * q(t, 31.3, 31.6)}px)` }} /> : null}
          {fait > 0 ? <div style={{ position: "absolute", left: 182 + mix(wa, wb, fait) + 58, top: 39, width: 43, height: 43, borderRadius: 30, background: ROUGE, display: "grid", placeItems: "center", color: "#fff", transform: `scale(${q(t, clic + 0.03, clic + 0.13)})` }}><svg width="27" height="27" viewBox="0 0 24 24"><path d="M5 12.800L10 17.500L19.200 7.200" fill="none" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${q(t, clic + 0.11, clic + 0.19, E.doux)} 2`} opacity={t > clic + 0.112 ? 1 : 0} /></svg></div> : null}
        </div>
        <div style={{ position: "absolute", left: larg[0] < PB * 0.9 ? Math.min(34, (larg[0] - 62) / 2) : 34, top: larg[1] / 2 - 31 }}><Tuile3 c={62} halo={0.4} penche={180 * joie} /></div>
        {rougit > 0 ? <AbsoluteFill style={{ background: ROUGE, opacity: rougit }} /> : null}
      </div> : null}
      {eclat > 0.01 ? <><div style={{ position: "absolute", left: 960 - larg[0] / 2, top: y - larg[1] / 2, width: larg[0], height: larg[1], borderRadius: 70, boxShadow: `inset 0 0 0 3px ${alpha(ROUGE, 0.85 * eclat)}, 0 0 0 ${16 * (1 - eclat)}px ${alpha(ROUGE, 0.1 * eclat)}` }} /></> : null}
      {t > 32.4 ? <Ligne x={960} ancre="c" base={844} texte="omegaai.fr" taille={60} chasse={-0.045} lettre={monte(t, 32.41, 60, { lettre: 0, duree: 0.16 })} /> : null}
      {sous > 0 ? <div style={{ position: "absolute", left: 960 - url / 2, top: 861, width: url * sous, height: 4, borderRadius: 3, background: ROUGE }} /> : null}
      {t > clic + 0.01 && t < clic + 0.15 ? <div style={{ position: "absolute", left: mx - 62, top: my - 62, width: 124, height: 124, borderRadius: 99, background: alpha(ROUGE, 0.07), border: `2px solid ${alpha(ROUGE, 0.32)}`, boxSizing: "border-box", transform: `scale(${mix(0.35, 1, q(t, clic + 0.01, clic + 0.13))})`, opacity: 1 - q(t, clic + 0.08, clic + 0.15, lin) }} /> : null}
      <Main x={mx} y={my} o={mo} appui={appui} c={62} />
    </AbsoluteFill>
  );
};
