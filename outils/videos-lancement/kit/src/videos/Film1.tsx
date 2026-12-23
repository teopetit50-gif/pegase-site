import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte, Plan } from "../kit/theme";
import { Chaque, D_BANQUE, D_CARTE, D_CHAQUE, D_DEVIS, D_PIECE, D_RECOPIER, D_REUNIT, D_SAISIE, D_VIREMENT, DuDevis, EnBanque, Piece, Recopier, Reunit, Saisie, UneCarte, Virement } from "./film1/jour";
import { D_FIN, D_NOM, D_PORTE, D_QUESTION, LaFin, LaPorte, LeNom, Question } from "./film1/nuit";

/**
 * FILM 1 : TOUT AU MÊME ENDROIT. La vidéo suivie est Spark (motionstash.io/home/spark.mp4) ; quelques gestes viennent d'attio, northline, hercules et mercury (EXEMPLES.md). Le modèle et son instant sont écrits devant chaque morceau.
 * Vingt-neuf plans, treize morceaux : à l'intérieur d'un morceau, un même objet change de forme et rien n'est coupé ; entre deux morceaux, coupe nette en plein élan. Découpage : decoupages/1.md.
 * Données : components/gestion/visuels.tsx, déjà publiées sur omegaai.fr. Aucun autre chiffre.
 */
export const MORCEAUX: [React.FC, number, string][] = [[Question, D_QUESTION, "1 à 5"], [LeNom, D_NOM, "6 à 8"], [Reunit, D_REUNIT, "9 et 10"], [DuDevis, D_DEVIS, "11 et 13"], [Chaque, D_CHAQUE, "14 et 15"], [Saisie, D_SAISIE, "16"], [Recopier, D_RECOPIER, "17"], [Piece, D_PIECE, "18 et 19"], [EnBanque, D_BANQUE, "20 et 21"], [UneCarte, D_CARTE, "22 à 30"], [Virement, D_VIREMENT, "31"], [LaPorte, D_PORTE, "32 et 33"], [LaFin, D_FIN, "34"]];
export const DUREE_FILM1 = MORCEAUX.reduce((s, m) => s + m[1], 0);
export const Film1: React.FC = () => { let t = 0; return <AbsoluteFill style={{ background: "#000" }}><AvecCharte charte="ref4">{MORCEAUX.map(([X, d, n]) => { const de = t; t += d; return <Plan key={n} de={de} duree={d} nom={n}><X /></Plan>; })}</AvecCharte></AbsoluteFill>; };
