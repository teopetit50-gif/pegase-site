import React from "react";
import { AbsoluteFill } from "remotion";
import { Lumiere, Phrase } from "../kit/Pose";
import { AvecCharte, CARTE, E, melange, mix, p, Plan, useF } from "../kit/theme";

/**
 * Le niveau de calme attendu : un fond, un objet, une phrase. Une feuille signée devient une ligne de relevé.
 * L'objet est le même du début à la fin ; la phrase reste à sa place.
 */
export const DUREE_POSE = 300;
const encre = "#1b1b1d", sourd = "#8d8b88";

const Feuille: React.FC = () => {
  const f = useF(), t = p(f, 118, 34, E.recul), l = mix(620, 1180, t), h = mix(700, 128, t), y = mix(150, 392, t);
  const signe = p(f, 34, 26, E.doux), avant = 1 - p(f, 116, 12, E.doux), apres = p(f, 134, 12, E.doux);
  return (
    <div style={{ position: "absolute", left: 960 - l / 2, top: y, width: l, height: h, borderRadius: mix(5, 22, t), overflow: "hidden", fontFamily: CARTE, color: encre,
      background: "linear-gradient(168deg,#ffffff 0%,#fefdfb 55%,#f8f6f2 100%)",
      boxShadow: "0 1px 0 #fff inset, 0 0 0 .5px rgba(60,55,48,.10), 0 2px 3px rgba(60,55,48,.05), 0 18px 30px -12px rgba(60,55,48,.13), 0 70px 90px -40px rgba(60,55,48,.20)" }}>
      <AbsoluteFill style={{ opacity: avant, padding: "64px 66px" }}>
        <div style={{ fontSize: 46, fontWeight: 600, letterSpacing: "-.02em" }}>Devis D-0312</div>
        <div style={{ fontSize: 27, color: sourd, marginTop: 8 }}>Lemaire SAS</div>
        <div style={{ position: "absolute", left: 66, right: 66, top: 306, height: 1, background: "rgba(60,55,48,.14)" }} />
        <div style={{ position: "absolute", left: 66, right: 66, top: 366 }}>
          <span style={{ fontSize: 27, color: sourd }}>Total</span>
        </div>
        <svg width="330" height="170" viewBox="0 0 330 170" style={{ position: "absolute", right: 60, bottom: 62 }}>
          <path d="M12 118 C34 70 58 22 66 34 C74 48 40 124 50 126 C62 128 84 58 96 62 C106 66 84 122 96 122 C110 122 122 74 134 78 C144 82 126 118 138 118 C160 118 176 84 196 90 C214 96 190 122 210 120 C244 116 276 96 316 92" fill="none" stroke="#23358c" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - signe} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: apres, flexDirection: "row", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px" }}>
        <span style={{ fontSize: 38, fontWeight: 500 }}>Virement Lemaire SAS</span>
      </AbsoluteFill>
      {/* le montant ne quitte jamais l'écran : c'est lui qui fait le lien entre les deux états */}
      <div style={{ position: "absolute", right: mix(66, 48, t), top: mix(330, 30, t), height: 68, lineHeight: "68px", fontSize: mix(62, 46, t), fontWeight: 600, letterSpacing: "-.022em", color: melange(encre, "#1c7a48", apres) }}><span style={{ opacity: apres }}>+</span>2 150,00 €</div>
    </div>
  );
};

export const DemoPose: React.FC = () => (
  <AvecCharte charte="ref2">
    <Lumiere nom="matin">
      <Plan duree={218}><Feuille /><Phrase de={10} a={104} texte="Votre client signe." /><Phrase de={146} a={206} texte="Le règlement se range seul." /></Plan>
      <Plan de={218} duree={82}><Phrase de={4} a={200} place="centre" texte="Personne n’a rien ressaisi." /></Plan>
    </Lumiere>
  </AvecCharte>
);
