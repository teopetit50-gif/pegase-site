import React from "react";
import { AbsoluteFill } from "remotion";
import { ListChecks, ShieldCheck } from "lucide-react";
import { alpha, E, INTER, melange, mix } from "../../kit/theme";
import { boite, borne, bosse, impulsion, lin, Ligne, mesurer, monte, piste, q, useT } from "./base";
import { cadre, phrase, poser } from "./cadre";
import { CHAMP, ENCRE, GRIS, Lisere, Main, OMBRE_CARTE, ROUGE, Saisie, Tuile3, TuileIcone } from "./objets";

const BASE = [441, 270, 1479, 906], T = 93, S = { taille: T, graisse: 600, chasse: -0.053, police: INTER };
const V1 = "Rapprocher la banque.", V2 = "Tout ce qui part chez un client.";

/** 11,35–13,95 s : « Vous lui donnez [vos règles]. », puis le titre est surligné et effacé comme un texte qu'on remplace. */
export const TitreRegles: React.FC = () => {
  const t = useT(), a = mesurer("Vous lui donnez", S).w, m = mesurer("vos règles.", S).w, ic = 80, P = m + ic + 22 + 24 + 44, e = 24, tot = a + e + P, x0 = 960 - tot / 2, n = q(t, 11.67, 11.87), y = piste(t, [[12.24, 0], [12.3, -3], [12.6, -25], [12.9, -49], [13.2, -54], [13.4, -57], [13.6, -60], [13.65, -61], [13.7, -56], [13.75, -42], [13.8, -23], [13.85, -4], [13.9, 0]])[0];
  const sel = q(t, 13.49, 13.67, E.doux), ote = q(t, 13.69, 13.92, E.doux), z = 1, dx0 = x0 - 14, dx1 = x0 + tot + 10;
  const g = mix(dx0, 425, ote), d = mix(mix(dx0, dx1, sel), 428, ote);
  if (t >= 13.92) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${y}px) scale(${z})`, transformOrigin: "960px 150px" }}>
            <div style={{ position: "absolute", inset: 0, maskImage: ote > 0 ? `linear-gradient(90deg,transparent ${g - 8}px,#000 ${g + 8}px,#000 ${d - 90}px,transparent ${d + 60 * (1 - ote)}px)` : undefined, opacity: 1 - q(t, 13.83, 13.89, lin) }}>
        <Ligne x={x0} base={181} texte="Vous lui donnez" {...S} lettre={monte(t, [11.4, 11.5, 11.6], T)} />
        {n > 0 ? <div style={{ position: "absolute", left: x0 + a + e, top: 84, width: P, height: 124, borderRadius: 62, background: "#fff", display: "flex", alignItems: "center", gap: 22, paddingLeft: 24, boxSizing: "border-box", opacity: borne(n * 1.6), transform: `translateY(${(1 - n) * 34}px) scale(${mix(0.86, 1, n)})`, filter: n < 0.95 ? `blur(${(1 - n) * 4}px)` : undefined, boxShadow: `0 18px 44px ${alpha(ROUGE, 0.13)}, 0 6px 18px rgba(46,40,34,.06)`, fontFamily: INTER, fontWeight: 600, fontSize: T, letterSpacing: "-0.053em", whiteSpace: "nowrap", color: ENCRE }}>
          <TuileIcone c={ic} fond="linear-gradient(180deg,#ff3a16,#fb2500)"><ListChecks size={50} strokeWidth={2.3} /></TuileIcone><span style={{ position: "relative", top: -3 }}>vos règles.</span></div> : null}
      </div>
      {sel > 0 ? <div style={{ position: "absolute", left: g, top: 84, width: Math.max(3, d - g), height: 106, background: "rgba(213,19,42,.2)", opacity: 1 - q(t, 13.8, 13.88, lin) }} /> : null}
    </div>
  );
};

const Champ: React.FC<{ y: number; h: number; nom: string; actif: number; pouls: number; children?: React.ReactNode }> = ({ y, h, nom, actif, pouls, children }) => (<>
  <div style={{ position: "absolute", left: 497, top: y - 40, fontFamily: INTER, fontWeight: 600, fontSize: 20, letterSpacing: "0.055em", color: GRIS }}>{nom}</div>
  <div style={{ position: "absolute", left: 497, top: y, width: 926, height: h, borderRadius: 18, background: CHAMP, boxShadow: pouls > 0.01 ? `0 0 0 ${4 + 9 * (1 - pouls)}px ${alpha(ROUGE, 0.16 * pouls)}` : undefined }} />
  <Lisere b={[497, y, 1423, y + h, 18]} u={actif > 0 ? 1 : 0} o={actif} epais={2.5} />
  {children}
</>);

/** 11,3–13,95 s : la pilule est devenue formulaire. Deux règles, un bouton. */
export const Formulaire: React.FC = () => {
  const t = useT(), b = cadre(t), p0 = poser(b, BASE), e = (d: number) => { const u = q(t, d, d + 0.24); return { opacity: borne(u * 1.4), transform: `translateY(${(1 - u) * 24}px)`, filter: u < 0.95 ? `blur(${(1 - u) * 6}px)` : undefined } as React.CSSProperties; };
  const fin = q(t, 13.405, 13.48, E.doux), trace = q(t, 11.685, 11.905, E.doux), a1 = q(t, 11.9, 11.93, lin) * (1 - q(t, 12.42, 12.56, lin)), a2 = q(t, 12.42, 12.56, lin) * (1 - q(t, 13.4, 13.46, lin)), n1 = t < 11.98 ? 0 : ((t - 11.98) / 0.4) * V1.length, n2 = t < 12.46 ? 0 : ((t - 12.46) / 0.46) * V2.length;
  const survol = q(t, 13.16, 13.28, E.doux), clic = bosse(t, 13.26, 13.46), eclat = impulsion(t, 13.35, 0.05, 0.075), onde = q(t, 12.86, 13.12, E.doux);
  const [mx, my] = piste(t, [[13.0, 1470, 1010], [13.1, 1400, 916], [13.22, 1356, 838], [13.4, 1354, 836], [13.5, 1358, 842]]), mo = q(t, 13.02, 13.08, lin) * (1 - q(t, 13.45, 13.5, lin));
  // la tuile de la pilule vole jusqu'à l'en-tête du formulaire
  const g = phrase(), larg = 94 + mesurer("Omega", { taille: 74, graisse: 600, chasse: -0.05, police: INTER }).w, vol = q(t, 11.03, 11.24, E.doux), k = p0.s, x1 = b[0] + (497 + 30 - BASE[0]) * k, y1 = b[1] + (334 + 30 - BASE[1]) * k, x0v = g.x2 + g.a + g.e + (g.p2 - larg) / 2 + 36, off0 = x0v - (g.x2 + g.a + g.e), vx = b[0] + mix(off0, x1 - b[0], vol), dxt = (vx - x1) / k, vy = mix(446, y1, vol), vc = mix(72, 60 * k, vol);
  return (<>
    {t >= 11.2 ? <div style={{ ...boite(b), background: "#fff", boxShadow: OMBRE_CARTE, opacity: 1 }} /> : null}
    <div style={{ ...boite(b), overflow: "hidden", opacity: 1 - fin }}>
      <div style={{ position: "absolute", left: -b[0], top: -b[1], width: 1920, height: 1080 }}><div style={{ position: "absolute", inset: 0, ...p0 }}>
        <div>{vol >= 1 ? <div style={{ position: "absolute", left: 497, top: 334 }}><Tuile3 c={60} halo={0.7} /></div> : null}
          <div style={{ position: "absolute", left: 572 + dxt, top: 326, width: 500, height: 80, overflow: "hidden" }}><div style={{ position: "absolute", left: 5, top: 0, transform: `translateX(${-300 * (1 - q(t, 11.15, 11.34))}px)`, fontFamily: INTER, fontWeight: 600, fontSize: 38, letterSpacing: "-0.035em", lineHeight: "44px", color: ENCRE, whiteSpace: "nowrap" }}>Régler Omega</div>
          <div style={{ position: "absolute", left: 6, top: 45, whiteSpace: "nowrap", transform: `translateX(${-300 * (1 - q(t, 11.2, 11.42))}px)`, fontFamily: INTER, fontWeight: 500, fontSize: 25, letterSpacing: "-0.015em", lineHeight: "30px", color: GRIS }}>Réglages · Vos règles</div></div></div>
        <div style={e(11.42)}><Champ y={484} h={94} nom="CE QU’IL FAIT SEUL" actif={a1} pouls={q(t, 11.94, 11.98) * (1 - q(t, 11.98, 12.3, E.doux))}>
          {t < 11.98 ? <div style={{ position: "absolute", left: 603, top: 504, fontFamily: INTER, fontWeight: 500, fontSize: 41, letterSpacing: "-0.035em", lineHeight: "50px", color: "#b9b5ae" }}>Votre règle</div> : null}
          <div style={{ position: "absolute", left: 521, top: 504, transform: `scale(${q(t, 11.9, 12.12)})` }}><TuileIcone c={54}><ListChecks size={33} strokeWidth={2.4} /></TuileIcone></div>
          <Saisie x={597} base={545} texte={V1} n={n1} taille={41} graisse={500} chasse={-0.035} traitVisible={t > 11.74 && t < 12.44} /></Champ>
          <Lisere b={[497, 484, 1423, 578, 18]} u={trace} o={1 - q(t, 11.92, 11.96, lin)} depuis="bas" deux epais={2.5} /></div>
        <div style={e(11.46)}><Champ y={641} h={92} nom="CE QU’IL VOUS SOUMET" actif={a2} pouls={bosse(t, 12.44, 12.8) * 0.7}>
          {t < 12.44 ? <div style={{ position: "absolute", left: 525, top: 661, fontFamily: INTER, fontWeight: 500, fontSize: 41, letterSpacing: "-0.035em", lineHeight: "50px", color: "#b9b5ae" }}>Votre règle</div> : null}
          <div style={{ position: "absolute", left: 521, top: 660, transform: `scale(${q(t, 12.42, 12.62)})` }}><TuileIcone c={54} fond="linear-gradient(180deg,#2b2a2c,#121113)"><ShieldCheck size={33} strokeWidth={2.4} /></TuileIcone></div>
          <Saisie x={597} base={701} texte={V2} n={n2} taille={41} graisse={500} chasse={-0.035} traitVisible={t > 12.44 && t < 13.4} />
          {onde > 0 && onde < 1 ? <div style={{ position: "absolute", left: 597, top: 648, width: 760, height: 78, color: ROUGE, maskImage: `linear-gradient(90deg,transparent ${onde * 130 - 34}%,#000 ${onde * 130 - 17}%,transparent ${onde * 130}%)` }}><Ligne x={0} base={53} texte={V2} taille={41} graisse={500} chasse={-0.035} couleur={ROUGE} /></div> : null}</Champ></div>
        <div style={e(11.5)}><div style={{ position: "absolute", left: 962, top: 777, width: 186, height: 75, borderRadius: 40, background: "#efede9", display: "grid", placeItems: "center", fontFamily: INTER, fontWeight: 600, fontSize: 27, letterSpacing: "-0.025em", color: "#4a4743" }}>Annuler</div>
          <div style={{ position: "absolute", left: 1169, top: 777, width: 253, height: 75, borderRadius: 40, background: `radial-gradient(90% 130% at 50% 40%,${melange("#e0213a", "#f21d3a", survol)},#cf0f27)`, display: "grid", placeItems: "center", fontFamily: INTER, fontWeight: 600, fontSize: 28, letterSpacing: "-0.025em", color: "#fff", boxShadow: `0 12px 26px ${alpha(ROUGE, 0.28)}, 0 0 0 ${7 * survol}px ${alpha(ROUGE, 0.15 * survol)}, inset 0 1px 0 rgba(255,255,255,.3)`, transform: `scale(${1 - 0.05 * clic})` }}>Activer</div></div>
      </div></div>
    </div>
    {vol < 1 ? <div style={{ position: "absolute", left: vx - vc / 2, top: vy - vc / 2 }}><Tuile3 c={vc} halo={0.8} /></div> : null}
    {eclat > 0.01 ? <div style={{ position: "absolute", left: 1346 - 250, top: 823 - 250, width: 500, height: 500, background: `radial-gradient(closest-side,${alpha(ROUGE, 0.5)},${alpha(ROUGE, 0.16)} 42%,${alpha(ROUGE, 0)})`, opacity: eclat * 0.8 }} /> : null}
    <Main x={mx} y={my} o={mo} appui={clic} />
  </>);
};
void AbsoluteFill;
