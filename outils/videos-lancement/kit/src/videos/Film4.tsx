import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, teint } from "../kit/Nuit";
import { AvecCharte } from "../kit/theme";
import { Quatorze, Quinze, SeizeVingtUn } from "./film-4/devis";
import { Dix, DouzeTreize, Huit, Neuf, Onze, Sept, Six } from "./film-4/donnees";
import { VingtDeuxTrois, VingtQuatreCinq, VingtSixSept } from "./film-4/fin";
import { D, Fond } from "./film-4/monde";
import { Deux, TroisQuatre, Un } from "./film-4/ouverture";

/** VIDÉO 4 · « Il comprend votre entreprise. » Mise en scène calquée sur Evey, en bleu nuit. Règles : REGLES.md. Découpage : decoupages/4-v3-nuit.md. */
export const DUREE_FILM4 = D.fin;
export const Film4: React.FC = () => <AbsoluteFill style={{ background: teint("#07090f"), overflow: "hidden" }}><AvecCharte charte="ref1">
  <Fond /><Un /><Deux /><TroisQuatre /><Six /><Sept /><Huit /><Neuf /><Dix /><Onze /><DouzeTreize /><Quatorze /><Quinze /><SeizeVingtUn /><VingtDeuxTrois /><VingtQuatreCinq /><VingtSixSept /><Grain /></AvecCharte></AbsoluteFill>;
