import React from "react";
import { ArrowUp, Boxes, FileText, Inbox, Landmark, Moon } from "lucide-react";
import { alpha, E, INTER, mix } from "../../kit/theme";
import { boite, borne, bosse, devoile, impulsion, lin, Ligne, mesurer, nait, piste, q, useT } from "./base";
import { cadre } from "./cadre";
import { CHAMP, ENCRE, Main, OMBRE_CARTE, ROUGE, Saisie, Tuile3, VOILE } from "./objets";

const T = 105, S = { taille: T, graisse: 600, chasse: -0.053, police: INTER }, A = "Demandez.", B = "Il s’en charge.", DEMANDE = "Prépare la journée de demain.";

/** 13,9–16,05 s : « Demandez. » se tape, « Il s'en charge. » naît en rouge. */
export const TitreDemande: React.FC = () => {
  const t = useT(); if (t < 13.86 || t > 16.08) return null;
  const a = mesurer(A, S).w + T * 0.2, b = mesurer(B, S).w, x0 = 960 - (a + b) / 2, n = t < 13.95 ? 0 : ((t - 13.94) / 0.26) * A.length, k = q(t, 15.92, 16.05, E.doux);
  return (<div style={{ position: "absolute", inset: 0, opacity: 1 - k, transform: `translateY(${-10 * q(t, 15.3, 15.95, E.doux)}px) scale(${1 + 0.007 * (t - 14)})`, transformOrigin: "960px 150px" }}>
    <Saisie x={x0} base={181} texte={A} n={n} taille={T} graisse={600} chasse={-0.053} traitVisible={t < 14.24} epais={3} />
    <Ligne x={x0 + a} base={181} texte={B} {...S} couleur={ROUGE} lettre={nait(t, [14.58, 14.67, 14.76], 0.22)} />
  </div>);
};

/** 13,45–16,45 s : le formulaire s'est aplati en barre de demande. */
export const Barre: React.FC<{ efface: number }> = ({ efface }) => {
  const t = useT(), b = cadre(t), w = b[2] - b[0], h = b[3] - b[1], z = w / 1322, n = t < 14.26 ? 0 : ((t - 14.26) / 1.2) * DEMANDE.length, rose = q(t, 13.6, 14, E.doux) * (1 - q(t, 16.1, 16.4, E.doux));
  const e = (d: number): React.CSSProperties => { const u = q(t, d, d + 0.22); return { opacity: u, transform: `translateY(${(1 - u) * 14}px)`, filter: u < 0.95 ? `blur(${(1 - u) * 6}px)` : undefined }; };
  const clic = bosse(t, 15.76, 15.94), eclat = impulsion(t, 15.86, 0.07, 0.17), [mx, my] = piste(t, [[15.42, 1650, 1000], [15.52, 1600, 880], [15.7, 1546, 716], [15.95, 1544, 712], [16.05, 1548, 724]]), mo = q(t, 15.44, 15.52, lin) * (1 - q(t, 15.96, 16.05, lin)), bout = t < 15.965;
  const c = 84 * z * (1 - 0.08 * clic), R = mix(80, 240, q(t, 15.86, 16.1)), ecart = t < 14 ? (h - 390 * z) / 2 : 0;
  return (<>
    {t < 13.505 ? null : <div style={{ ...boite(b), background: "#fff", boxShadow: `0 30px 80px ${alpha(ROUGE, 0.11 * rose)}, 0 40px 90px rgba(46,40,34,${mix(0.1, 0.05, rose)}), 0 8px 22px ${alpha(ROUGE, 0.06 * rose)}, 0 0 0 2px ${alpha(ROUGE, 0.13 * rose)}` }} />}
    <div style={{ ...boite(b), overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, ...(efface > 0 ? { maskImage: `linear-gradient(90deg,#000 ${mix(106, -8, efface) - 3.5}%,transparent ${mix(106, -8, efface) + 1}%)` } : {}) }}>
        <div style={{ position: "absolute", left: 0, top: ecart, transformOrigin: "0 0", transform: `scale(${z})` }}>
          <div style={{ position: "absolute", left: 54, top: 56, ...e(13.455) }}><div style={{ height: 58, borderRadius: 30, background: VOILE, display: "flex", alignItems: "center", gap: 12, padding: "0 20px 0 10px", fontFamily: INTER, fontWeight: 600, fontSize: 30, letterSpacing: "-0.035em", color: ROUGE }}><Tuile3 c={40} halo={0} />Omega</div></div>
          <Saisie x={258} base={102} texte={DEMANDE} n={n} taille={47} graisse={500} chasse={-0.035} trait={ROUGE} epais={2.5} traitVisible={t > 14.22 && (t < 15.5 || Math.floor((t - 15.5) * 3.4) % 2 === 1)} />
        </div>
        <div style={{ position: "absolute", left: 0, top: h - ecart, transformOrigin: "0 0", transform: `scale(${z})` }}>
          <div style={{ position: "absolute", left: 44, top: -113, display: "flex", gap: 15, whiteSpace: "nowrap", ...e(13.455) }}>
            {[<><Moon key="i" size={27} color={ROUGE} strokeWidth={2.4} />Cette nuit</>, <><span key="k" style={{ display: "flex", gap: 7 }}>{[<Landmark key="1" size={18} />, <Inbox key="2" size={18} />, <FileText key="3" size={18} />, <Boxes key="4" size={18} />].map((x, i) => <span key={i} style={{ width: 30, height: 30, borderRadius: 9, background: [ENCRE, ROUGE, "#3a3634", "#8f1022"][i], color: "#fff", display: "grid", placeItems: "center" }}>{x}</span>)}</span>+ 3 sources</>].map((x, i) => <div key={i} style={{ height: 66, borderRadius: 34, background: CHAMP, display: "flex", alignItems: "center", gap: 12, padding: "0 26px 0 22px", fontFamily: INTER, fontWeight: 500, fontSize: 26, letterSpacing: "-0.02em", color: "#5e5a55" }}>{x}</div>)}
          </div>
        </div>
      </div>
    </div>
    {eclat > 0.01 ? <div style={{ position: "absolute", left: b[2] - 86 * z - R, top: b[3] - 80 * z - R, width: 2 * R, height: 2 * R, background: `radial-gradient(closest-side,${alpha(ROUGE, 0.55)},${alpha(ROUGE, 0.18)} 45%,${alpha(ROUGE, 0)})`, opacity: eclat * 0.85 }} /> : null}
    {bout ? <div style={{ position: "absolute", left: b[2] - 86 * z - c / 2, top: b[3] - ecart - 80 * z - c / 2, ...e(13.455) }}><div style={{ width: c, height: c, borderRadius: c / 2, background: "radial-gradient(90% 110% at 50% 35%,#e5203b,#cd0f26)", display: "grid", placeItems: "center", color: "#fff", boxShadow: `0 10px 26px ${alpha(ROUGE, 0.34)}` }}><ArrowUp size={38 * z} strokeWidth={2.9} /></div></div> : null}
    <Main x={mx} y={my} o={mo} appui={clic} />
  </>);
};
void borne; void devoile;
