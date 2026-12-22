import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain } from "../kit/Scene";
import { AvecCharte, E, mix } from "../kit/theme";
import { Attente } from "./omega-2/Attente";
import { CARTE_NAIT, Centre, decoupe, IMPACT, OmbreCarte, OUI } from "./omega-2/Centre";
import { camera } from "./omega-2/fil";
import { Fin, Phrases, REPLI, styleFenetre } from "./omega-2/Fin";
import { Ouverture, REUNION, vueDebut } from "./omega-2/Ouverture";
import { q, useT } from "./omega-2/outils";
import { Paysage2 } from "./omega-2/Vallee";
import { Voyage } from "./omega-2/Voyage";

/** Vidéo 2 : « Tout au même endroit ». Chaque moment se règle en secondes absolues ; le découpage est dans decoupages/2.md. */
export const DUREE2 = 37.8;
/** Le même paysage de la réunion des morceaux jusqu'à la fin : net, puis flou sous les cartes, puis net. */
const Fond: React.FC = () => {
  const t = useT(), v = camera(Math.max(CARTE_NAIT, t)), v0 = camera(CARTE_NAIT), f = q(t, OUI - 0.1, OUI + 0.7, E.doux) * (1 - q(t, REPLI[0], REPLI[1] + 0.5, E.doux)), fin = q(t, REPLI[0], REPLI[1] + 0.9, E.doux), d = vueDebut(t);
  return <Paysage2 vue={{ px: mix(-(v.x - v0.x) * 0.02, 190, fin), py: mix(-(v.y - v0.y) * 0.03, 96, fin), zoom: d.zoom + 0.012 * q(t, REPLI[1], 38, (x) => x) + 0.014 * q(t, IMPACT - 0.04, IMPACT + 0.12, E.doux) * (1 - q(t, IMPACT + 0.12, IMPACT + 1, E.doux)), trace: Math.round((1 - f) * 50) / 50, chemin: q(t, 34.7, 36.3, E.milieu) }} flou={17 * f} voile={0.55 * f} />;
};
const Film: React.FC = () => {
  const t = useT();
  return (<AbsoluteFill style={{ background: "#f7f7f9", overflow: "hidden" }}>
    {t < REUNION[1] ? <Ouverture /> : <Fond />}
    <OmbreCarte />
    {t >= CARTE_NAIT && t < REPLI[0] + 0.55 ? <AbsoluteFill style={{ clipPath: decoupe(t), ...styleFenetre(t) }}><Voyage /></AbsoluteFill> : null}
    <Attente />
    <Centre /><Phrases /><Fin />
    <Grain force={0.03} />
  </AbsoluteFill>);
};
export const Omega2: React.FC = () => <AvecCharte charte="ref3"><Film /></AvecCharte>;
