import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte } from "../kit/theme";
import { Attente } from "./omega-5/Attente";
import { Acte } from "./omega-5/base5";
import { Envol, JOUR, Monde, Question } from "./omega-5/Monde";
import { Fin, Ouverture } from "./omega-5/Mur";

/** Vidéo 5, « Réglé sur vous ». 36,2 s. Une plaque n'entre pas dans un mur de fenêtres toutes pareilles ; à la fin, la tuile y entre exactement. */
export const DUREE_5 = 1086;
export const Omega5: React.FC = () => (<AvecCharte charte="ref5"><AbsoluteFill style={{ background: "#f6f4f2" }}>
  <Acte de={6.42} a={31.12} nom="Un seul monde"><Monde /></Acte>
  <Acte de={0} a={7.9} nom="Le mur"><Ouverture /></Acte>
  <Acte de={6.3} a={7.9} nom="La question"><Question /></Acte>
  <Acte de={30.95} a={36.2} nom="À sa place"><Fin /></Acte>
  <Acte de={JOUR} a={31.3} nom="La tuile s’envole"><Envol /></Acte>
  <Attente />
</AbsoluteFill></AvecCharte>);
