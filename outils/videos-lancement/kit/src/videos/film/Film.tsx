import React from "react";
import { AbsoluteFill } from "remotion";
import { Depart } from "../extrait/base";
import { Chaine, Fin, Relie, Reunit, Tout } from "../extrait/Extrait";
import { Nom, Voici } from "../extrait/ouverture";
import { Celui, Quel, Reste, Signe } from "./debut";
import { Appel, Equipes, Plusieurs, Promesse, Societes } from "./final";
import { RETARD } from "./pieces";
import { FilmAchats, FilmStock, FilmVentes, NeSaisissez, Vingt2 } from "./produit";

/** LE FILM ENTIER, calqué plan par plan sur la référence : 1 560 images à 30 i/s, 52 s. */
export const IMAGES = 1560;
export const Film: React.FC = () => <Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#000" }}>
  <Signe /><Reste /><Quel />
  <Voici /><Celui /><Nom /><Reunit /><Chaine /><Tout /><Relie /><Fin a={376} />
  <NeSaisissez /><FilmVentes /><FilmStock /><FilmAchats /><Vingt2 />
  <Plusieurs /><Societes /><Equipes /><Promesse /><Appel />
</AbsoluteFill></Depart.Provider>;
