import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge } from "../travail/base";
import { F, Tape } from "./base";
import { Clique, Dernier, Envois, Fenetre, Fermes, Gris, Tous, Videos } from "./objets";

/** FILM 3 « Votre équipe est prête. » Le texte et ses sources : decoupages/3-equipe-prete.md. */
export const IMAGES = F.fin;
const POSE_ADRESSE = 1533;
export const Prete: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Tape de={F.installe} a={F.ose} lignes={["Votre nouveau logiciel est installé."]} />
  <Tape de={F.ose} a={F.gris} lignes={["Rémi n’ose pas cliquer."]} /><Gris />
  <Tape de={F.part} a={F.chez} lignes={["«\u00a0Et si ça part chez le client\u00a0?\u00a0»"]} />
  <Tape de={F.chez} a={F.videos} lignes={["Chez [Omega], on commence par Rémi."]} />
  <Tape de={F.videos} a={F.metiers} lignes={["Il reçoit les vidéos [de son métier.]"]} /><Videos />
  <Tape de={F.dossiers} a={F.fenetre} lignes={["Il s’entraîne sur [vos vrais dossiers.]"]} /><Fenetre />
  <Tape de={F.clique} a={F.bouton} lignes={["Il clique."]} /><Clique />
  <Tape de={F.rien} a={F.fermes} lignes={["[Rien ne part.]"]} t={76} pas={0.9} /><Fermes />
  <Tape de={F.droit} a={F.blanc} lignes={["Il a le droit [de se tromper.]"]} />
  <Tape de={F.pret} a={F.ouvrons} lignes={["Rémi est [prêt.]"]} />
  <Tape de={F.ouvrons} a={F.envois} lignes={["Nous ouvrons [les envois.]"]} /><Envois />
  <Tape de={F.encore} a={F.dernier} lignes={["Rémi clique."]} /><Dernier />
  <Tape de={F.cette} a={F.prepare} lignes={["Cette fois, [la réponse part.]"]} />
  <Tape de={F.prepare} a={F.tous} lignes={["Un logiciel s’installe.", "Une équipe [se prépare.]"]} pause={10} /><Tous />
  <Horloge i={(t) => { const i = t - F.logo + 1396; return i < POSE_ADRESSE ? i : i < POSE_ADRESSE + 22 ? POSE_ADRESSE : i - 22; }}><Promesse lignes={[[["On", 1416.6], ["ouvre", 1420], ["quand", 1424]], [["votre", 1429], ["équipe", 1433], ["est", 1437], ["prête.", 1441]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
