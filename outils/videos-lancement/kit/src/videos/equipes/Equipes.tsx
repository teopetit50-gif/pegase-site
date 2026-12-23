import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Nom, Voici } from "../extrait/ouverture";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Dit, Horloge } from "../travail/base";
import { F } from "./base";
import { Agendas, Ecrit, Matinee, Message, Recopie, Tout } from "./debut";
import { Meme, Suivi } from "./produit";

/** FILM 3 « Vos équipes, déchargées ». Même langage que le film modèle ; un seul fil, une demande de rendez-vous. */
export const IMAGES = F.fin;
const POSE_LOGO = 47, POSE_ADRESSE = 1533;
export const Equipes: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Ecrit /><Message />
  <Dit de={F.cherche} a={F.agendas} mots={[["Alice", F.cherche + 1], ["cherche", F.cherche + 5]]} cle="une date." q={F.cherche + 13} vientBas part="recule" />
  <Agendas /><Recopie /><Matinee /><Tout />
  <Dit de={F.charge} a={F.voici} mots={[["Et", F.charge + 1], ["si", F.charge + 4], ["votre", F.charge + 7], ["logiciel", F.charge + 11]]} cle="s’en chargeait ?" q={F.charge + 20} part="recule" />
  <Horloge i={(t) => { const n = t - F.voici - 9; return RETARD + (n < POSE_LOGO ? n : n < POSE_LOGO + 10 ? POSE_LOGO : n - 10); }}><Voici /><Nom /></Horloge>
  <Meme /><Suivi />
  <Dit de={F.rien} a={F.clients} mots={[["Alice", F.rien + 1], ["n’a", F.rien + 5]]} cle="rien recopié." q={F.rien + 11} t={72} />
  <Dit de={F.clients} a={F.reste} mots={[["Vos", F.clients + 1], ["équipes", F.clients + 4], ["s’occupent", F.clients + 8]]} cle="de vos clients." q={F.clients + 17} t={64} vientBas />
  <Dit de={F.reste} a={F.logo} mots={[["Omega", F.reste + 1], ["s’occupe", F.reste + 5]]} cle="du reste." q={F.reste + 13} t={64} vientBas part="recule" />
  <Horloge i={(t) => { const i = t - F.logo + 1396; return i < POSE_ADRESSE ? i : i < POSE_ADRESSE + 22 ? POSE_ADRESSE : i - 22; }}><Promesse lignes={[[["Le", 1416.6], ["logiciel", 1420.6], ["qui", 1426]], [["décharge", 1431], ["vos", 1436], ["équipes.", 1440]]]} /><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
